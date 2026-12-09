// Ghi nhận mỗi lượt truy cập: thiết bị, trình duyệt, khu vực gần đúng.
const { hasRedis, redis, readBody, geo, cleanDevice, ID_RE, str, VISIT } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); res.status(405).json({ error: 'method_not_allowed' }); return; }
  if (!hasRedis()) { res.status(503).json({ error: 'not_configured' }); return; }
  const d = readBody(req);
  if (!d || !ID_RE.test(String(d.vid || ''))) { res.status(400).json({ error: 'bad_request' }); return; }
  try {
    const now = Date.now();
    const old = await redis(['HGET', VISIT, d.vid]);
    let v = null; try { v = old ? JSON.parse(old) : null; } catch (e) { v = null; }
    if (v) { v.lastAt = now; v.count = (v.count || 1) + 1; v.device = cleanDevice(d.device); v.geo = geo(req); }
    else v = { vid: d.vid, firstAt: now, lastAt: now, count: 1, device: cleanDevice(d.device), geo: geo(req), referrer: str(d.referrer, 200) };
    await redis(['HSET', VISIT, d.vid, JSON.stringify(v)]);
    res.status(200).json({ ok: true });
  } catch (e) { console.error(e); res.status(502).json({ error: 'store_failed' }); }
};
