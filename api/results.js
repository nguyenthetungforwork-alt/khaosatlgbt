// Quản trị: GET trả toàn bộ phiếu (không kèm ảnh) và lượt truy cập; GET ?img=<id> trả ảnh của một phiếu; DELETE ?id= xoá một phiếu.
// Cần header x-admin-key. Sai mật khẩu quá 10 lần trong 15 phút thì tạm khoá theo mạng.
const { hasRedis, redis, isAdmin, makeToken, validToken, geo, ID_RE, RESP, VISIT, readBody, badRequestSource, str } = require('./_lib');

const FAIL_MAX = 10, FAIL_WINDOW = 900;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!hasRedis()) { res.status(503).json({ error: 'not_configured' }); return; }
  const failKey = 'lgbt:rl:adminfail:' + (geo(req).ipHash || 'none');
  // Phiên đã đăng nhập thì không bị khoá theo khi người khác cùng mạng nhập sai mật khẩu.
  const byToken = validToken(req.headers['x-admin-token']);
  let fails = 0;
  try { fails = Number(await redis(['GET', failKey])) || 0; } catch (e) { fails = 0; }
  if (!byToken && fails >= FAIL_MAX) { res.setHeader('Retry-After', String(FAIL_WINDOW)); res.status(429).json({ error: 'too_many_attempts' }); return; }
  if (!byToken && !isAdmin(req.headers['x-admin-key'])) {
    try { const n = await redis(['INCR', failKey]); if (n === 1) await redis(['EXPIRE', failKey, FAIL_WINDOW]); } catch (e) {}
    await new Promise(r => setTimeout(r, 700));
    res.status(401).json({ error: 'unauthorized' }); return;
  }
  const q = new URL(req.url, 'http://x').searchParams;
  const parse = list => (list || []).map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
  try {
    if (req.method === 'GET' && q.get('img')) {
      const id = q.get('img');
      if (!ID_RE.test(id)) { res.status(400).json({ error: 'bad_request' }); return; }
      const raw = await redis(['HGET', RESP, id]);
      let r = null; try { r = raw ? JSON.parse(raw) : null; } catch (e) { r = null; }
      res.status(200).json({ images: r && Array.isArray(r.images) ? r.images : [] });
    } else if (req.method === 'GET') {
      const [resp, visits] = await Promise.all([redis(['HVALS', RESP]), redis(['HVALS', VISIT])]);
      // Bỏ ảnh khỏi danh sách tổng để phản hồi luôn nhỏ (giới hạn 4,5 MB của Vercel); ảnh tải riêng khi xem.
      const responses = parse(resp).map(r => { const { images, ...rest } = r; rest.imgCount = Array.isArray(images) ? images.length : 0; return rest; });
      const out = { responses, visits: parse(visits) };
      if (!byToken) Object.assign(out, makeToken()); // đăng nhập bằng mật khẩu thì cấp mã phiên
      res.status(200).json(out);
    } else if (req.method === 'DELETE') {
      const id = String(q.get('id') || '');
      if (!ID_RE.test(id)) { res.status(400).json({ error: 'bad_request' }); return; }
      await redis(['HDEL', RESP, id]);
      res.status(200).json({ ok: true });
    } else if (req.method === 'POST') {
      // Quản trị viên xác nhận phiếu bị gắn cờ "đáng ngờ" là hợp lệ (hoặc bỏ xác nhận).
      // Chỉ thêm ghi chú kiểm tra; không sửa câu trả lời, thời gian, mã phiếu hay thông tin mạng.
      if (badRequestSource(req)) { res.status(403).json({ error: 'forbidden' }); return; }
      const d = readBody(req), rv = d && d.review;
      const ids = rv && Array.isArray(rv.ids) ? [...new Set(rv.ids.map(String))].filter(id => ID_RE.test(id)).slice(0, 1000) : [];
      const note = str(rv && rv.note, 300).trim();
      if (!ids.length || (rv.ok && !note)) { res.status(400).json({ error: 'bad_request' }); return; }
      const now = Date.now(); let n = 0;
      for (const id of ids) {
        const raw = await redis(['HGET', RESP, id]); if (!raw) continue;
        let r; try { r = JSON.parse(raw); } catch (e) { continue; }
        if (rv.ok) r.review = { ok: true, note, at: now }; else delete r.review;
        await redis(['HSET', RESP, id, JSON.stringify(r)]); n++;
      }
      res.status(200).json({ ok: true, updated: n });
    } else { res.setHeader('Allow', 'GET, DELETE, POST'); res.status(405).json({ error: 'method_not_allowed' }); }
  } catch (e) { console.error(e); res.status(502).json({ error: 'store_failed' }); }
};
