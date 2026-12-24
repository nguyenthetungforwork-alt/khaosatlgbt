// Lưu phiếu theo từng lượt: mỗi lần bấm "Tiếp tục" lưu bản dở dang, lần gửi cuối đánh dấu hoàn thành. Sửa lại thì cập nhật đúng phiếu đó.
const { hasRedis, redis, readBody, geo, cleanDevice, overLimit, badRequestSource, ID_RE, str, RESP } = require('./_lib');
const SCHEMA = require('./_schema');
const crypto = require('crypto');

const MAX_RESPONSES = 15000; // chặn đầy kho miễn phí (Upstash Free 250 MB)
const NEW_PER_HOUR = 200;     // số phiếu mới tối đa mỗi giờ từ một mạng (mạng di động dùng chung IP cho nhiều người)
const SELLER = ['Người bán', 'Cả hai'];

// Chỉ giữ đáp án đúng kiểu và nằm trong danh sách lựa chọn của từng câu.
function cleanAnswers(input) {
  const out = {};
  for (const [k, q] of Object.entries(SCHEMA)) {
    const v = input[k];
    if (v === undefined || v === null || v === '') { /* bỏ trống */ }
    else if (q.t === 'single' || q.t === 'select') { if (typeof v === 'string' && q.o.includes(v)) out[k] = v; }
    else if (q.t === 'multi') { if (Array.isArray(v)) { const l = [...new Set(v.filter(x => typeof x === 'string' && q.o.includes(x)))]; if (l.length) out[k] = l; } }
    else if (q.t === 'scale') { if (Number.isInteger(v) && v >= 1 && v <= 5) out[k] = v; }
    else if (q.t === 'nps') { if (Number.isInteger(v) && v >= 0 && v <= 10) out[k] = v; }
    else if (typeof v === 'string' && v.trim()) out[k] = str(v.trim(), q.t === 'long' ? 4000 : 500);
    if (q.d && out[k] === q.d && typeof input[k + '_d'] === 'string' && input[k + '_d'].trim()) out[k + '_d'] = str(input[k + '_d'].trim(), 1500);
    if (q.note && out[k] !== undefined && typeof input[k + '_note'] === 'string' && input[k + '_note'].trim()) out[k + '_note'] = str(input[k + '_note'].trim(), 500);
  }
  return out;
}
// Phiếu "hoàn thành" phải có đủ các câu bắt buộc đang hiện với người đó.
const condOk = (w, a) => !w || w.some(g => g.every(([k, vs]) => [].concat(a[k] == null ? [] : a[k]).some(x => vs.includes(x))));
function missingRequired(a) {
  const miss = [];
  for (const [k, q] of Object.entries(SCHEMA)) {
    if (q.s === 'G' && !SELLER.includes(a.q1)) continue;
    if (!condOk(q.when, a)) continue; /* câu không hiện với người này thì không bắt buộc */
    if (a[k] === undefined) { if (!q.opt) miss.push(k); }
    else if (q.d && a[k] === q.d && a[k + '_d'] === undefined) miss.push(k + '_d');
    else if (q.note && !q.noteOpt && a[k + '_note'] === undefined) miss.push(k + '_note');
  }
  return miss;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); res.status(405).json({ error: 'method_not_allowed' }); return; }
  if (!hasRedis()) { res.status(503).json({ error: 'not_configured' }); return; }
  res.setHeader('Cache-Control', 'no-store');
  if (badRequestSource(req)) { res.status(403).json({ error: 'forbidden' }); return; }
  if (await overLimit(req, 'submit', 1500, 600)) { res.status(429).json({ error: 'rate_limited' }); return; }
  const d = readBody(req);
  if (!d || !ID_RE.test(String(d.id || ''))) { res.status(400).json({ error: 'bad_request' }); return; }
  // Người trả lời rút lại phiếu: chỉ người giữ mã phiếu (lưu trên máy họ) mới xoá được.
  if (d.status === 'withdraw') {
    try { await redis(['HDEL', RESP, d.id]); res.status(200).json({ ok: true }); }
    catch (e) { console.error(e); res.status(502).json({ error: 'store_failed' }); }
    return;
  }
  if (typeof d.answers !== 'object' || d.answers === null || Array.isArray(d.answers)) { res.status(400).json({ error: 'bad_request' }); return; }
  // Chỉ nhận phiếu khi người trả lời đã đồng ý Thoả thuận tham gia khảo sát.
  const c = d.consent && typeof d.consent === 'object' ? d.consent : {};
  const cv = Number(c.v), ca = Number(c.at);
  if (!Number.isInteger(cv) || cv < 1 || cv > 99 || !(ca > 0)) { res.status(428).json({ error: 'consent_required' }); return; }
  const answers = cleanAnswers(d.answers);
  /* bỏ câu trả lời của câu không hiện với người này (vd. chỉ dùng máy tính thì không lưu câu hỏi về điện thoại) */
  for (const [k, q] of Object.entries(SCHEMA)) if (answers[k] !== undefined && !condOk(q.when, answers)) { delete answers[k]; delete answers[k + '_d']; delete answers[k + '_note']; }
  if (d.status === 'complete') { const m = missingRequired(answers); if (m.length) { res.status(422).json({ error: 'incomplete', missing: m.slice(0, 10) }); return; } }
  try {
    const now = Date.now();
    const old = await redis(['HGET', RESP, d.id]);
    let r = null; try { r = old ? JSON.parse(old) : null; } catch (e) { r = null; }
    if (!r) {
      if (await overLimit(req, 'newresp', NEW_PER_HOUR, 3600)) { res.status(429).json({ error: 'rate_limited' }); return; }
      if (Number(await redis(['HLEN', RESP])) >= MAX_RESPONSES) { res.status(507).json({ error: 'full' }); return; }
    }
    const complete = d.status === 'complete';
    const started = Number(d.startedAt);
    r = r || { id: d.id, startedAt: started > now - 30 * 864e5 && started <= now ? started : now, edits: 0, images: [] };
    const final = complete && d.final === true;
    // gửi lại do mạng chập chờn (nội dung y hệt) thì không tính là một lần sửa
    const sum = crypto.createHash('sha256').update(JSON.stringify(answers)).digest('hex').slice(0, 16);
    if (final && r.status === 'complete' && r.finalSum !== sum) r.edits = (r.edits || 0) + 1;
    if (final) r.finalSum = sum;
    r.status = complete || r.status === 'complete' ? 'complete' : 'partial';
    r.updatedAt = now;
    r.reached = Math.max(Number(r.reached) || 0, Math.min(Number(d.reached) || 0, 20));
    r.answers = answers;
    r.vid = ID_RE.test(String(d.vid || '')) ? d.vid : r.vid || '';
    r.lang = ['vi', 'en', 'zh'].includes(d.lang) ? d.lang : (r.lang || 'vi');
    r.consentV = cv; r.consentAt = ca > 1.7e12 && ca <= now ? ca : now; // đồng hồ máy người dùng sai thì lấy giờ máy chủ
    r.device = cleanDevice(d.device);
    r.geo = geo(req);
    if (complete) {
      if (!r.completedAt) { r.completedAt = now; r.durationSec = Math.round((now - r.startedAt) / 1000); }
      if (final || !r.lastSubmitAt) r.lastSubmitAt = now;
      if (Array.isArray(d.images)) r.images = d.images.slice(0, 2).filter(s => typeof s === 'string' && s.startsWith('data:image/jpeg;base64,') && s.length < 160000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s));
    }
    const json = JSON.stringify(r);
    if (json.length > 900000) { res.status(413).json({ error: 'too_large' }); return; }
    await redis(['HSET', RESP, d.id, json]);
    res.status(200).json({ ok: true, status: r.status });
  } catch (e) { console.error(e); res.status(502).json({ error: 'store_failed' }); }
};
