// Quản trị: GET trả toàn bộ phiếu và lượt truy cập; DELETE ?id= xoá một phiếu. Cần header x-admin-key.
const { hasRedis, redis, same, ID_RE, RESP, VISIT, ADMIN_KEY } = require('./_lib');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!same(req.headers['x-admin-key'] || '', ADMIN_KEY)) { await new Promise(r => setTimeout(r, 700)); res.status(401).json({ error: 'unauthorized' }); return; }
  if (!hasRedis()) { res.status(503).json({ error: 'not_configured' }); return; }
  const parse = list => (list || []).map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
  try {
    if (req.method === 'GET') {
      const [resp, visits] = await Promise.all([redis(['HVALS', RESP]), redis(['HVALS', VISIT])]);
      res.status(200).json({ responses: parse(resp), visits: parse(visits) });
    } else if (req.method === 'DELETE') {
      const id = String((req.query && req.query.id) || new URL(req.url, 'http://x').searchParams.get('id') || '');
      if (!ID_RE.test(id)) { res.status(400).json({ error: 'bad_request' }); return; }
      await redis(['HDEL', RESP, id]);
      res.status(200).json({ ok: true });
    } else { res.setHeader('Allow', 'GET, DELETE'); res.status(405).json({ error: 'method_not_allowed' }); }
  } catch (e) { console.error(e); res.status(502).json({ error: 'store_failed' }); }
};
