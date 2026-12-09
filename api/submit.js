// Lưu phiếu theo từng lượt: mỗi lần bấm "Tiếp tục" lưu bản dở dang, lần gửi cuối đánh dấu hoàn thành. Sửa lại thì cập nhật đúng phiếu đó.
const { hasRedis, redis, readBody, geo, cleanDevice, overLimit, ID_RE, str, RESP } = require('./_lib');

const MAX_RESPONSES = 15000; // chặn đầy kho miễn phí (Upstash Free 250 MB)

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); res.status(405).json({ error: 'method_not_allowed' }); return; }
  if (!hasRedis()) { res.status(503).json({ error: 'not_configured' }); return; }
  res.setHeader('Cache-Control', 'no-store');
  if (await overLimit(req, 'submit', 600, 600)) { res.status(429).json({ error: 'rate_limited' }); return; }
  const d = readBody(req);
  if (!d || !ID_RE.test(String(d.id || ''))) { res.status(400).json({ error: 'bad_request' }); return; }
  // Người trả lời rút lại phiếu: chỉ người giữ mã phiếu (lưu trên máy họ) mới xoá được.
  if (d.status === 'withdraw') {
    try { await redis(['HDEL', RESP, d.id]); res.status(200).json({ ok: true }); }
    catch (e) { console.error(e); res.status(502).json({ error: 'store_failed' }); }
    return;
  }
  if (typeof d.answers !== 'object' || d.answers === null || Array.isArray(d.answers)) { res.status(400).json({ error: 'bad_request' }); return; }
  const answers = {};
  for (const [k, v] of Object.entries(d.answers).slice(0, 120)) {
    if (!/^(q\d{1,2}|age|born)(_d|_note)?$/.test(k)) continue; // chỉ nhận mã câu hỏi hợp lệ
    if (typeof v === 'number') { if (Number.isInteger(v) && v >= 0 && v <= 10) answers[k] = v; continue; }
    answers[k] = Array.isArray(v) ? v.slice(0, 20).map(x => str(x, 200)) : str(v, 4000);
  }
  try {
    const now = Date.now();
    const old = await redis(['HGET', RESP, d.id]);
    let r = null; try { r = old ? JSON.parse(old) : null; } catch (e) { r = null; }
    if (!r && Number(await redis(['HLEN', RESP])) >= MAX_RESPONSES) { res.status(507).json({ error: 'full' }); return; }
    const complete = d.status === 'complete';
    const started = Number(d.startedAt);
    r = r || { id: d.id, startedAt: started > now - 30 * 864e5 && started <= now ? started : now, edits: 0, images: [] };
    if (complete && r.status === 'complete') r.edits = (r.edits || 0) + 1;
    r.status = complete || r.status === 'complete' ? 'complete' : 'partial';
    r.updatedAt = now;
    r.reached = Math.max(Number(r.reached) || 0, Math.min(Number(d.reached) || 0, 20));
    r.answers = answers;
    r.vid = ID_RE.test(String(d.vid || '')) ? d.vid : r.vid || '';
    r.lang = ['vi', 'en', 'zh'].includes(d.lang) ? d.lang : (r.lang || 'vi');
    r.device = cleanDevice(d.device);
    r.geo = geo(req);
    if (complete) {
      r.completedAt = r.completedAt || now;
      r.lastSubmitAt = now;
      r.durationSec = Math.round((now - r.startedAt) / 1000);
      if (Array.isArray(d.images)) r.images = d.images.slice(0, 2).filter(s => typeof s === 'string' && s.startsWith('data:image/jpeg;base64,') && s.length < 160000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s));
    }
    const json = JSON.stringify(r);
    if (json.length > 900000) { res.status(413).json({ error: 'too_large' }); return; }
    await redis(['HSET', RESP, d.id, json]);
    res.status(200).json({ ok: true, status: r.status });
  } catch (e) { console.error(e); res.status(502).json({ error: 'store_failed' }); }
};
