// Nhận phiếu khảo sát. Lưu vào Upstash Redis nếu đã nối (khuyên dùng), nếu không thì chuyển sang Google Sheet qua SHEET_WEBHOOK_URL.
const crypto = require('crypto');
const { hasRedis, redis, readBody, LIST_KEY } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); res.status(405).json({ error: 'method_not_allowed' }); return; }
  const data = readBody(req);
  if (!data || typeof data.answers !== 'object' || Array.isArray(data.answers)) { res.status(400).json({ error: 'bad_request' }); return; }
  const clean = {
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    localTime: String(data.localTime || '').slice(0, 40),
    tz: String(data.tz || '').slice(0, 60),
    screen: String(data.screen || '').slice(0, 20),
    answers: data.answers,
    images: Array.isArray(data.images) ? data.images.slice(0, 2).filter(s => typeof s === 'string' && s.startsWith('data:image/jpeg;base64,') && s.length < 400000) : [],
    v: 2,
  };
  const json = JSON.stringify(clean);
  if (json.length > 900000) { res.status(413).json({ error: 'too_large' }); return; }
  try {
    if (hasRedis()) {
      await redis(['LPUSH', LIST_KEY, json]);
    } else if (process.env.SHEET_WEBHOOK_URL) {
      const r = await fetch(process.env.SHEET_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: json, redirect: 'follow' });
      if (!r.ok) throw new Error('sheet ' + r.status);
    } else {
      res.status(503).json({ error: 'not_configured' }); return;
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'store_failed' });
  }
};
