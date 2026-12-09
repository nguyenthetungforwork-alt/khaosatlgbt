// Dùng chung: Upstash Redis qua REST. Vercel → Storage → Upstash for Redis sẽ tự thêm KV_REST_API_URL / KV_REST_API_TOKEN.
const crypto = require('crypto');
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const RESP = 'lgbt:resp';   // hash: id phiếu -> JSON
const VISIT = 'lgbt:visit'; // hash: id thiết bị -> JSON
// Mật khẩu quản trị: mã nguồn chỉ giữ mã băm scrypt (không giữ mật khẩu gốc).
// Đặt biến môi trường ADMIN_KEY trên Vercel để dùng mật khẩu khác.
const ADMIN_SALT = '2e7e571ed421f3239d7c913b25bda3e6';
const ADMIN_HASH = '2f65c44a962310a50de8a5f6632d134171c3c3dcda49ffe744ae95c97522f6e8';

// Muối băm IP lấy từ khoá bí mật của kho (không nằm trong mã nguồn), để không ai dò ngược được IP từ mã băm.
const SALT = process.env.HASH_SALT || crypto.createHash('sha256').update('lgbt-ip|' + REDIS_TOKEN).digest('hex');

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
    ipHash: ip ? crypto.createHash('sha256').update(ip + SALT).digest('hex').slice(0, 16) : '',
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

function isAdmin(key) {
  key = String(key || '');
  if (!key || key.length > 200) return false;
  if (process.env.ADMIN_KEY) return same(key, process.env.ADMIN_KEY);
  const h = crypto.scryptSync(key, ADMIN_SALT, 32, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }).toString('hex');
  return same(h, ADMIN_HASH);
}

// Chặn gửi từ trang web khác (form ẩn, CSRF): yêu cầu JSON và cùng nguồn gốc với trang khảo sát.
function badRequestSource(req) {
  const h = req.headers || {};
  if (!/^application\/json\b/i.test(String(h['content-type'] || ''))) return true;
  const origin = String(h.origin || '');
  if (!origin) return false; // công cụ không phải trình duyệt; vẫn bị giới hạn tần suất
  try { return new URL(origin).host !== String(h['x-forwarded-host'] || h.host || ''); } catch (e) { return true; }
}

// Phiên quản trị: sau khi nhập đúng mật khẩu, máy chủ cấp mã phiên ký HMAC, hết hạn sau 2 giờ.
// Trình duyệt chỉ giữ mã phiên (không giữ mật khẩu). Đổi mật khẩu thì mọi phiên cũ mất hiệu lực.
const TOKEN_TTL = 2 * 3600 * 1000;
const TOKEN_SECRET = crypto.createHash('sha256').update('lgbt-admin-token|' + (process.env.ADMIN_KEY || ADMIN_HASH) + '|' + REDIS_TOKEN).digest();
function makeToken() {
  const exp = Date.now() + TOKEN_TTL;
  return { token: exp + '.' + crypto.createHmac('sha256', TOKEN_SECRET).update(String(exp)).digest('hex'), exp };
}
function validToken(t) {
  const m = /^(\d{13})\.([0-9a-f]{64})$/.exec(String(t || ''));
  if (!m || Number(m[1]) < Date.now()) return false;
  return same(m[2], crypto.createHmac('sha256', TOKEN_SECRET).update(m[1]).digest('hex'));
}

// Giới hạn số lần gọi theo mạng (mã băm IP) trong một khoảng thời gian. Lỗi kho thì cho qua.
async function overLimit(req, bucket, max, windowSec) {
  const id = geo(req).ipHash || 'none';
  const key = 'lgbt:rl:' + bucket + ':' + id;
  try {
    const n = await redis(['INCR', key]);
    if (n === 1) await redis(['EXPIRE', key, windowSec]);
    return n > max;
  } catch (e) { return false; }
}

module.exports = { hasRedis, redis, readBody, geo, cleanDevice, same, isAdmin, makeToken, validToken, overLimit, badRequestSource, ID_RE, str, RESP, VISIT };
