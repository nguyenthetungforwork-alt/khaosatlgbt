// Vercel Serverless Function: nhận phiếu khảo sát và chuyển sang Google Sheet (qua Google Apps Script).
// Cần biến môi trường SHEET_WEBHOOK_URL = URL Web App của Apps Script (xem README).
module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); res.status(405).json({ error: 'method_not_allowed' }); return; }
  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) { res.status(503).json({ error: 'not_configured' }); return; }
  let data = req.body;
  if (typeof data === 'string') { try { data = JSON.parse(data); } catch (e) { data = null; } }
  if (!data || typeof data !== 'object' || typeof data.answers !== 'object') { res.status(400).json({ error: 'bad_request' }); return; }
  data.images = Array.isArray(data.images) ? data.images.slice(0, 2).filter(s => typeof s === 'string' && s.startsWith('data:image/jpeg;base64,') && s.length < 400000) : [];
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), redirect: 'follow' });
    if (!r.ok) throw new Error('upstream ' + r.status);
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'upstream_failed' });
  }
};
