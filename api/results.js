// Trả toàn bộ phiếu cho quản trị viên. Cần biến môi trường ADMIN_KEY; gửi kèm header x-admin-key.
const crypto = require('crypto');
const { hasRedis, redis, LIST_KEY } = require('./_lib');

const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); res.status(405).json({ error: 'method_not_allowed' }); return; }
  const key = process.env.ADMIN_KEY;
  if (!key || !hasRedis()) { res.status(503).json({ error: 'not_configured', redis: hasRedis(), adminKey: Boolean(key) }); return; }
  if (!same(req.headers['x-admin-key'] || '', key)) { await new Promise(r => setTimeout(r, 600)); res.status(401).json({ error: 'unauthorized' }); return; }
  try {
    const list = await redis(['LRANGE', LIST_KEY, '0', '4999']) || [];
    const rows = list.map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
    res.status(200).json({ count: rows.length, rows });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'store_failed' });
  }
};
