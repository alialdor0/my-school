// تشفير النسخ الاحتياطية بكلمة مرور، بلا أي مكتبة خارجية: PBKDF2-HMAC-SHA256 لاشتقاق المفتاح، وAES-256 بنمط CTR، وتوقيع HMAC-SHA256 للتحقق من الكلمة وسلامة البيانات.
const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);
const H0 = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
const W = new Uint32Array(64);
const rotr = (x, n) => (x >>> n) | (x << (32 - n));

function compress(st, b, o) {
  for (let i = 0; i < 16; i++) W[i] = (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3];
  for (let i = 16; i < 64; i++) {
    const a = W[i - 15]; const c = W[i - 2];
    W[i] = (W[i - 16] + (rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3)) + W[i - 7] + (rotr(c, 17) ^ rotr(c, 19) ^ (c >>> 10))) | 0;
  }
  let [a, bb, c, d, e, f, g, h] = st;
  for (let i = 0; i < 64; i++) {
    const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + W[i]) | 0;
    const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
    h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
  }
  st[0] = (st[0] + a) | 0; st[1] = (st[1] + bb) | 0; st[2] = (st[2] + c) | 0; st[3] = (st[3] + d) | 0;
  st[4] = (st[4] + e) | 0; st[5] = (st[5] + f) | 0; st[6] = (st[6] + g) | 0; st[7] = (st[7] + h) | 0;
}

// يكمل التجزئة من حالة ابتدائية (بعد prefixLen بايت سبق امتصاصها) على البيانات data.
function finish(state, prefixLen, data) {
  const st = state.slice(); const len = data.length;
  const full = len - (len % 64);
  for (let o = 0; o < full; o += 64) compress(st, data, o);
  const rest = len - full; const tail = new Uint8Array(rest + 9 <= 64 ? 64 : 128);
  tail.set(data.subarray(full)); tail[rest] = 0x80;
  const bits = (prefixLen + len) * 8; const hi = Math.floor(bits / 4294967296); const lo = bits >>> 0;
  const e = tail.length;
  tail[e - 8] = hi >>> 24; tail[e - 7] = hi >>> 16; tail[e - 6] = hi >>> 8; tail[e - 5] = hi;
  tail[e - 4] = lo >>> 24; tail[e - 3] = lo >>> 16; tail[e - 2] = lo >>> 8; tail[e - 1] = lo;
  for (let o = 0; o < e; o += 64) compress(st, tail, o);
  const out = new Uint8Array(32);
  for (let i = 0; i < 8; i++) { out[i * 4] = st[i] >>> 24; out[i * 4 + 1] = st[i] >>> 16; out[i * 4 + 2] = st[i] >>> 8; out[i * 4 + 3] = st[i]; }
  return out;
}
export const sha256 = (data) => finish(H0, 0, data);

function hmacStates(key) {
  let k = key; if (k.length > 64) k = sha256(k);
  const ip = new Uint8Array(64).fill(0x36); const op = new Uint8Array(64).fill(0x5c);
  for (let i = 0; i < k.length; i++) { ip[i] ^= k[i]; op[i] ^= k[i]; }
  const a = H0.slice(); const b = H0.slice(); compress(a, ip, 0); compress(b, op, 0);
  return { inner: a, outer: b };
}
const hmacWith = (s, msg) => finish(s.outer, 64, finish(s.inner, 64, msg));
export const hmacSha256 = (key, msg) => hmacWith(hmacStates(key), msg);

export function pbkdf2(password, salt, iterations, length) {
  const s = hmacStates(password); const out = new Uint8Array(length);
  for (let blk = 1, pos = 0; pos < length; blk++) {
    const m = new Uint8Array(salt.length + 4); m.set(salt); m[salt.length] = blk >>> 24; m[salt.length + 1] = blk >>> 16; m[salt.length + 2] = blk >>> 8; m[salt.length + 3] = blk;
    let u = hmacWith(s, m); const t = u.slice();
    for (let i = 1; i < iterations; i++) { u = hmacWith(s, u); for (let j = 0; j < 32; j++) t[j] ^= u[j]; }
    const n = Math.min(32, length - pos); out.set(t.subarray(0, n), pos); pos += n;
  }
  return out;
}

// ----- AES-256 -----
const SBOX = new Uint8Array(256);
(function init() {
  let p = 1; let q = 1;
  do {
    p = p ^ ((p << 1) & 0xff) ^ (p & 0x80 ? 0x1b : 0);
    q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 0xff; if (q & 0x80) q ^= 0x09;
    const x = q ^ ((q << 1) | (q >> 7)) ^ ((q << 2) | (q >> 6)) ^ ((q << 3) | (q >> 5)) ^ ((q << 4) | (q >> 4));
    SBOX[p] = (x ^ 0x63) & 0xff;
  } while (p !== 1);
  SBOX[0] = 0x63;
}());
const xt = (x) => ((x << 1) ^ (x & 0x80 ? 0x1b : 0)) & 0xff;

function expandKey(key) {
  const w = new Uint8Array(240); w.set(key);
  let rcon = 1;
  for (let i = 32; i < 240; i += 4) {
    let t0 = w[i - 4]; let t1 = w[i - 3]; let t2 = w[i - 2]; let t3 = w[i - 1];
    if (i % 32 === 0) { const x = t0; t0 = SBOX[t1] ^ rcon; t1 = SBOX[t2]; t2 = SBOX[t3]; t3 = SBOX[x]; rcon = xt(rcon); }
    else if (i % 32 === 16) { t0 = SBOX[t0]; t1 = SBOX[t1]; t2 = SBOX[t2]; t3 = SBOX[t3]; }
    w[i] = w[i - 32] ^ t0; w[i + 1] = w[i - 31] ^ t1; w[i + 2] = w[i - 30] ^ t2; w[i + 3] = w[i - 29] ^ t3;
  }
  return w;
}

function encryptBlock(w, input, out) {
  const s = new Uint8Array(16); for (let i = 0; i < 16; i++) s[i] = input[i] ^ w[i];
  const t = new Uint8Array(16);
  for (let r = 1; r <= 14; r++) {
    for (let i = 0; i < 16; i++) t[i] = SBOX[s[i]];
    // ShiftRows
    const u = new Uint8Array([t[0], t[5], t[10], t[15], t[4], t[9], t[14], t[3], t[8], t[13], t[2], t[7], t[12], t[1], t[6], t[11]]);
    if (r < 14) {
      for (let c = 0; c < 4; c++) {
        const a0 = u[c * 4]; const a1 = u[c * 4 + 1]; const a2 = u[c * 4 + 2]; const a3 = u[c * 4 + 3];
        const x = a0 ^ a1 ^ a2 ^ a3;
        s[c * 4] = a0 ^ x ^ xt(a0 ^ a1); s[c * 4 + 1] = a1 ^ x ^ xt(a1 ^ a2); s[c * 4 + 2] = a2 ^ x ^ xt(a2 ^ a3); s[c * 4 + 3] = a3 ^ x ^ xt(a3 ^ a0);
      }
    } else for (let i = 0; i < 16; i++) s[i] = u[i];
    for (let i = 0; i < 16; i++) s[i] ^= w[r * 16 + i];
  }
  for (let i = 0; i < 16; i++) out[i] = s[i];
}

export function aesCtr(key, iv, data) {
  const w = expandKey(key); const ctr = iv.slice(); const ks = new Uint8Array(16); const out = new Uint8Array(data.length);
  for (let o = 0; o < data.length; o += 16) {
    encryptBlock(w, ctr, ks);
    const n = Math.min(16, data.length - o);
    for (let i = 0; i < n; i++) out[o + i] = data[o + i] ^ ks[i];
    for (let i = 15; i >= 0; i--) { ctr[i] = (ctr[i] + 1) & 0xff; if (ctr[i] !== 0) break; }
  }
  return out;
}

// ----- ترميز النص -----
export function utf8(str) {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    let c = str.charCodeAt(i);
    if (c >= 0xd800 && c < 0xdc00 && i + 1 < str.length) { const d = str.charCodeAt(i + 1); if (d >= 0xdc00 && d < 0xe000) { c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00); i++; } }
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return new Uint8Array(out);
}
export function fromUtf8(b) {
  let s = '';
  for (let i = 0; i < b.length;) {
    const c = b[i++]; let cp;
    if (c < 0x80) cp = c;
    else if (c < 0xe0) cp = ((c & 31) << 6) | (b[i++] & 63);
    else if (c < 0xf0) { cp = ((c & 15) << 12) | ((b[i++] & 63) << 6); cp |= b[i++] & 63; }
    else { cp = ((c & 7) << 18) | ((b[i++] & 63) << 12); cp |= (b[i++] & 63) << 6; cp |= b[i++] & 63; }
    if (cp >= 0x10000) { cp -= 0x10000; s += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 1023)); } else s += String.fromCharCode(cp);
  }
  return s;
}
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
export function toB64(b) {
  let s = '';
  for (let i = 0; i < b.length; i += 3) {
    const n = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0);
    s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < b.length ? B64[(n >> 6) & 63] : '=') + (i + 2 < b.length ? B64[n & 63] : '=');
  }
  return s;
}
export function fromB64(str) {
  const clean = String(str).replace(/[^A-Za-z0-9+/]/g, ''); const out = [];
  for (let i = 0; i < clean.length; i += 4) {
    const a = B64.indexOf(clean[i]); const b = B64.indexOf(clean[i + 1]); const c = clean[i + 2] ? B64.indexOf(clean[i + 2]) : -1; const d = clean[i + 3] ? B64.indexOf(clean[i + 3]) : -1;
    out.push((a << 2) | (b >> 4)); if (c >= 0) out.push(((b & 15) << 4) | (c >> 2)); if (d >= 0) out.push(((c & 3) << 6) | d);
  }
  return new Uint8Array(out);
}

// مصدر العشوائية: crypto.getRandomValues إن وُجد في بيئة التشغيل. وإلا فبديل ليس CSPRNG حقيقياً:
// نخلط Math.random والزمن وعدّاداً ثم نمرّرها عبر SHA-256. يكفي للأملاح والمتجهات الابتدائية (يلزم تفردها لا سريتها)،
// لكن لعشوائية مشفّرة كاملة أضف حزمة expo-crypto لاحقاً.
let rndCounter = 0;
export function randomBytes(n) {
  const a = new Uint8Array(n);
  try { if (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.getRandomValues) { globalThis.crypto.getRandomValues(a); return a; } } catch (e) { /* نكمل بالبديل */ }
  for (let off = 0; off < n; off += 32) {
    const now = typeof performance !== 'undefined' && performance.now ? performance.now() : 0;
    const h = sha256(utf8(`${Math.random()}|${Math.random()}|${Date.now()}|${now}|${rndCounter++}`));
    a.set(h.subarray(0, Math.min(32, n - off)), off);
  }
  return a;
}

// الصيغتان: ESB1 (قديمة: عدد التكرارات ثابت في الكود) وESB2 (الحالية: عدد التكرارات داخل الرأس ويشمله التوقيع،
// فيمكن رفعه مستقبلاً دون كسر نسخ قديمة). فكّ ESB1 يبقى مدعوماً دائماً.
export const ENC_PREFIX = 'ESB1.';
export const ENC_PREFIX_2 = 'ESB2.';
export const ITERATIONS = 30000;
export const MIN_ITER = 1000;
export const MAX_ITER = 1000000; // سقف يمنع ملفاً خبيثاً من تجميد الجهاز بعدد تكرارات هائل
export const isEncrypted = (text) => { const s = String(text || '').trim(); return s.startsWith(ENC_PREFIX) || s.startsWith(ENC_PREFIX_2); };

function keys(password, salt, iter) {
  const k = pbkdf2(utf8(String(password)), salt, iter, 64);
  return { enc: k.slice(0, 32), mac: k.slice(32) };
}
const sameBytes = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0; };

// الصيغة الحالية ESB2: iter(4) + salt(16) + iv(16) + نص مشفر + توقيع(32) على كل ما سبق (الرأس معه).
export function encryptText(text, password, iter = ITERATIONS) {
  const salt = randomBytes(16); const iv = randomBytes(16); const k = keys(password, salt, iter);
  const ct = aesCtr(k.enc, iv, utf8(text));
  const body = new Uint8Array(36 + ct.length);
  body[0] = iter >>> 24; body[1] = iter >>> 16; body[2] = iter >>> 8; body[3] = iter;
  body.set(salt, 4); body.set(iv, 20); body.set(ct, 36);
  const mac = hmacSha256(k.mac, body);
  const all = new Uint8Array(body.length + 32); all.set(body); all.set(mac, body.length);
  return ENC_PREFIX_2 + toB64(all);
}

// الصيغة القديمة ESB1: salt(16) + iv(16) + نص مشفر + توقيع(32). أُبقيت للاختبار ولفكّ النسخ القديمة.
export function encryptTextV1(text, password, iter = ITERATIONS) {
  const salt = randomBytes(16); const iv = randomBytes(16); const k = keys(password, salt, iter);
  const ct = aesCtr(k.enc, iv, utf8(text));
  const body = new Uint8Array(32 + ct.length); body.set(salt); body.set(iv, 16); body.set(ct, 32);
  const mac = hmacSha256(k.mac, body);
  const all = new Uint8Array(body.length + 32); all.set(body); all.set(mac, body.length);
  return ENC_PREFIX + toB64(all);
}

// يرجع النص الأصلي، أو null إن كانت كلمة المرور خاطئة أو البيانات تالفة. المعامل iter للصيغة القديمة فقط.
export function decryptText(payload, password, iter = ITERATIONS) {
  try {
    const text = String(payload).trim();
    if (text.startsWith(ENC_PREFIX_2)) {
      const all = fromB64(text.slice(ENC_PREFIX_2.length));
      if (all.length < 36 + 32) return null;
      const it = ((all[0] << 24) | (all[1] << 16) | (all[2] << 8) | all[3]) >>> 0;
      if (it < MIN_ITER || it > MAX_ITER) return null;
      const body = all.slice(0, all.length - 32); const mac = all.slice(all.length - 32);
      const k = keys(password, body.slice(4, 20), it);
      if (!sameBytes(hmacSha256(k.mac, body), mac)) return null;
      return fromUtf8(aesCtr(k.enc, body.slice(20, 36), body.slice(36)));
    }
    const all = fromB64(text.slice(ENC_PREFIX.length));
    if (all.length < 64) return null;
    const body = all.slice(0, all.length - 32); const mac = all.slice(all.length - 32);
    const k = keys(password, body.slice(0, 16), iter);
    if (!sameBytes(hmacSha256(k.mac, body), mac)) return null;
    return fromUtf8(aesCtr(k.enc, body.slice(16, 32), body.slice(32)));
  } catch (e) { return null; }
}
