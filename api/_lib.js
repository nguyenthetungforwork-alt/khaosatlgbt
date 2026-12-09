// Dùng chung: Upstash Redis qua REST. Vercel → Storage → Upstash for Redis sẽ tự thêm KV_REST_API_URL / KV_REST_API_TOKEN.
const crypto = require('crypto');
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const RESP = 'lgbt:resp';   // hash: id phiếu -> JSON
const VISIT = 'lgbt:visit'; // hash: id thiết bị -> JSON
// Mật khẩu quản trị: đặt biến môi trường ADMIN_KEY để thay mật khẩu mặc định.
const ADMIN_KEY = process.env.ADMIN_KEY || 'xoisankhoaimon';

const hasRedis = () => Boolean(REDIS_URL && REDIS_TOKEN);

async function redis(cmd) {
  const r = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + REDIS_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('redis ' + r.status + ' ' + (j.error || ''));
  return j.result;
}

function readBody(req) {
  let d = req.body;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { d = null; } }
  return d && typeof d === 'object' && !Array.isArray(d) ? d : null;
}

const ID_RE = /^[a-zA-Z0-9-]{8,64}$/;
const str = (v, n) => String(v == null ? '' : v).slice(0, n);

// Vị trí gần đúng từ Vercel (quốc gia / tỉnh / thành phố); không lưu địa chỉ IP gốc, chỉ lưu mã băm.
function geo(req) {
  const h = req.headers || {};
  const dec = v => { try { return decodeURIComponent(String(v || '')); } catch (e) { return String(v || ''); } };
  const ip = String(h['x-forwarded-for'] || h['x-real-ip'] || '').split(',')[0].trim();
  return {
    country: str(h['x-vercel-ip-country'], 8),
    region: str(dec(h['x-vercel-ip-country-region']), 60),
    city: str(dec(h['x-vercel-ip-city']), 80),
    ipHash: ip ? crypto.createHash('sha256').update(ip + (process.env.HASH_SALT || 'lgbt-khao-sat')).digest('hex').slice(0, 16) : '',
  };
}

function cleanDevice(d) {
  d = d && typeof d === 'object' ? d : {};
  const out = {};
  for (const k of ['ua', 'os', 'browser', 'type', 'screen', 'viewport', 'lang', 'langs', 'tz', 'net', 'referrer', 'theme']) out[k] = str(d[k], k === 'ua' ? 300 : 200);
  for (const k of ['dpr', 'touch', 'cores', 'mem']) out[k] = typeof d[k] === 'number' && isFinite(d[k]) ? d[k] : null;
  return out;
}

const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

module.exports = { hasRedis, redis, readBody, geo, cleanDevice, same, ID_RE, str, RESP, VISIT, ADMIN_KEY };
