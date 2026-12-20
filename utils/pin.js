// تجزئة الأرقام السرية (قفل خصوصية بسيط وليس تشفيراً).
import { fromB64, pbkdf2, randomBytes, sha256, toB64, utf8 } from './crypto';
export const pinHash = (scope, pin) => toB64(sha256(utf8(`e-school-${scope}:${pin}`)));

// الصيغة الجديدة: p1$عدد-التكرارات$ملح-عشوائي$تجزئة (PBKDF2 بملح عشوائي لكل رقم). القديمة (تجزئة SHA-256 بملح ثابت) تُقبل،
// وتُرقّى تلقائياً إلى الجديدة عند أول دخول ناجح (checkPin يرجع upgrade). رقم من 4 خانات يظل ضعيفاً أمام من يملك الجهاز،
// والحماية الفعلية هي التعليق بعد المحاولات الخاطئة أدناه.
export const PIN_ITERATIONS = 10000;
const pinKdf = (scope, pin, salt, iter) => pbkdf2(utf8(`e-school-${scope}:${pin}`), salt, iter, 32);
const sameStr = (a, b) => { const x = String(a); const y = String(b); if (x.length !== y.length) return false; let d = 0; for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i); return d === 0; };
export const makePin = (scope, pin, iter = PIN_ITERATIONS) => { const salt = randomBytes(16); return `p1$${iter}$${toB64(salt)}$${toB64(pinKdf(scope, pin, salt, iter))}`; };
export function checkPin(scope, pin, stored) {
  const s = String(stored || '');
  if (!s) return { ok: false, upgrade: null };
  if (s.startsWith('p1$')) {
    const [, it, salt, hash] = s.split('$'); const iter = Number(it);
    if (!(iter >= 1000 && iter <= 1000000) || !salt || !hash) return { ok: false, upgrade: null };
    return { ok: sameStr(toB64(pinKdf(scope, pin, fromB64(salt), iter)), hash), upgrade: null };
  }
  const ok = sameStr(pinHash(scope, pin), s);
  return { ok, upgrade: ok ? makePin(scope, pin) : null };
}

// حماية من التخمين: خمس محاولات حرة، ثم تعليق يتضاعف (30 ثانية، 60، 120 ... حتى 15 دقيقة).
export const FREE_TRIES = 5;
export const MAX_LOCK_MS = 15 * 60 * 1000;
export const lockoutMs = (fails) => (fails < FREE_TRIES ? 0 : Math.min(MAX_LOCK_MS, 30000 * 2 ** (fails - FREE_TRIES)));
// الزمن المتبقي للتعليق. يُقصّ عند الحد الأقصى حتى لا يُعلّق التطبيق طويلاً إن غُيّرت ساعة الجهاز.
export const lockRemainingMs = (st, now = Date.now()) => (st && st.until > now ? Math.min(st.until - now, MAX_LOCK_MS) : 0);
export const nextFail = (st, now = Date.now()) => { const n = ((st && st.n) || 0) + 1; return { n, until: now + lockoutMs(n) }; };

// رقم سري اختياري لكل ملف طالب، محفوظ في إعدادات الجهاز بمفتاح هوية الطالب (انظر userKey في profiles.js).
// التجزئة لا تعتمد على المفتاح، فيمكن نقلها إذا عدّل الطالب اسمه.
export const studentPinHash = (pin) => pinHash('student', pin);
export const setPinFor = (pins, key, hash) => ({ ...(pins || {}), [key]: hash });
export const clearPinFor = (pins, key) => { const o = { ...(pins || {}) }; delete o[key]; return o; };
export const movePinFor = (pins, from, to) => {
  const p = pins || {};
  if (from === to || !p[from]) return p;
  return setPinFor(clearPinFor(p, from), to, p[from]);
};
