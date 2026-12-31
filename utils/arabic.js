import { contradicts, isFiller, sameForm, synonyms } from './meaning';
// أدوات مقارنة كتابة الطالب بالإجابة النموذجية، كلمة كلمة.
// نتجاهل التشكيل وعلامات الترقيم، ونبقي الهمزات والتاء المربوطة كما هي لأنها من الإملاء.
const MARKS = /[\u064B-\u0652\u0670\u0640]/g;
const PUNCT = /[،؛؟.,:;!?"'’‘“”«»()[\]{}\-–—_…*﴿﴾/\\]/g;
const NUMERIC = /^[0-9\u0660-\u0669]+$/;

// الإنجليزية: لا تفرّق الكلمة بين الحروف الكبيرة والصغيرة (She = she).
export const cleanWord = (w) => String(w).replace(MARKS, '').replace(PUNCT, '').toLowerCase();

// هل النص إنجليزي في أغلبه؟ لتحديد اتجاه العرض وأداء القراءة الصوتية.
export const isLatin = (s) => {
  const t = String(s || '');
  const lat = (t.match(/[A-Za-z]/g) || []).length; const ar = (t.match(/[\u0600-\u06FF]/g) || []).length;
  return lat > 0 && lat > ar;
};

// كلمات النص: نحذف الأرقام والحرف الواحد (مثل أ، ب، ١) لأنها ترقيم لا إجابة.
export const wordsOf = (s) => String(s || '').split(/\s+/).map(cleanWord).filter((w) => w.length > 1 && !NUMERIC.test(w));

// أقل عدد كلمات يكتبه الطالب قبل أن تظهر له الإجابة النموذجية.
export const minWords = (model) => Math.min(3, Math.max(1, wordsOf(model).length));

const lastIsOpen = (raw) => raw !== '' && !/\s$/.test(raw);

// إجابة بالصياغة الحرة: الكلمة صحيحة إذا وردت في الإجابة النموذجية بأي موضع.
export function checkOwn(typed, model) {
  const set = new Set(wordsOf(model));
  const list = [...set];
  const raw = String(typed || '');
  const toks = wordsOf(raw);
  return toks.map((w, i) => {
    if (set.has(w)) return { w, s: 'ok' };
    if (i === toks.length - 1 && lastIsOpen(raw) && list.some((m) => m.startsWith(w))) return { w, s: 'typing' };
    return { w, s: 'bad' };
  });
}

// تمرين نسخ الإجابة النموذجية: الكلمة صحيحة إذا طابقت الكلمة التي في موضعها.
export function checkCopy(typed, model) {
  const m = wordsOf(model);
  const raw = String(typed || '');
  const toks = wordsOf(raw);
  return toks.map((w, i) => {
    const exp = m[i];
    if (exp === undefined) return { w, s: 'bad' };
    if (w === exp) return { w, s: 'ok' };
    if (i === toks.length - 1 && lastIsOpen(raw) && exp.startsWith(w)) return { w, s: 'typing' };
    return { w, s: 'bad' };
  });
}

// نسبة الكلمات التي كتبت صحيحة في موضعها من الإجابة النموذجية (من 0 إلى 1).
export function copyAccuracy(typed, model) {
  const m = wordsOf(model);
  if (!m.length) return 1;
  const t = wordsOf(typed);
  let ok = 0;
  m.forEach((w, i) => { if (t[i] === w) ok += 1; });
  return ok / m.length;
}

// ---------- التصحيح التلقائي للإجابات الكتابية ----------
// الإجابة تُعدّ صحيحة إذا ذكر الطالب 80٪ من كلمات النموذج المهمة (بعد توحيد الهمزات والتاء المربوطة والألف المقصورة
// والأرقام الهندية). الأرقام تُحتسب كلمات، فنقصها يخفض النسبة. وإن كان النموذج عدداً (أو عدداً مع وحدة) فالمقارنة بالقيمة.
// يُتسامح مع خطأ إملائي واحد في الكلمة العربية الطويلة (6 حروف فأكثر)، ومع «ال» التعريف (الماء = ماء).
export const AUTO_PASS = 0.8;
export const normalizeDigits = (s) => String(s || '')
  .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
  .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
  .replace(/\u066B/g, '.')
  .replace(/\u066C/g, ',');

export const looseWord = (w) => normalizeDigits(cleanWord(w)).replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
// كلمات المقارنة: نحذف الحرف الواحد (ترقيم مثل أ، ب) ونبقي الأرقام.
export const looseWordsOf = (s) => String(s || '').split(/\s+/).map(looseWord).filter((w) => w.length > 1 || /^[0-9]$/.test(w));

// ---------- الأعداد ----------
// يُقبل: 1948 و٣٫٥ و-4 و45% و7 000 000 000 و7,000,000,000 (آلاف بمسافة أو فاصلة) و4,25 (فاصلة عشرية) و1/2 (كسر).
const PLAIN = /^(-?)(\d+)(?:\.(\d+))?$/;
const GROUPED = /^(-?)(\d{1,3}(?:[ ,\u00A0\u202F]\d{3})+)(?:\.(\d+))?$/;
const DEC_COMMA = /^(-?)(\d+),(\d{1,2})$/;
const FRACTION = /^(-?)(\d+)\s*\/\s*(\d+)$/;
const cleanNum = (s) => normalizeDigits(String(s == null ? '' : s)).replace(/[\u2212\u2013\u2014]/g, '-').replace(/\u066A/g, '%').trim().replace(/\s*%$/, '');

// قيمة النص إن كان كله عدداً، وإلا null.
export function parseNumber(s) {
  const t = cleanNum(s);
  if (!t) return null;
  let m = t.match(PLAIN);
  if (m) return Number(`${m[1]}${m[2]}${m[3] ? `.${m[3]}` : ''}`);
  m = t.match(GROUPED);
  if (m) return Number(`${m[1]}${m[2].replace(/[ ,\u00A0\u202F]/g, '')}${m[3] ? `.${m[3]}` : ''}`);
  m = t.match(DEC_COMMA);
  if (m) return Number(`${m[1]}${m[2]}.${m[3]}`);
  m = t.match(FRACTION);
  if (m) { const b = Number(m[3]); return b ? Number(`${m[1]}${m[2]}`) / b : null; }
  return null;
}
export const isNumericAnswer = (s) => parseNumber(s) !== null;
export const numberValue = parseNumber;
export const isFraction = (s) => FRACTION.test(cleanNum(s));
const hasDecimals = (s) => { const t = cleanNum(s); return /\.\d/.test(t) || DEC_COMMA.test(t); };
// القيمتان تأتيان من نصين عشريين، فنكتفي بهامش للتقريب الحاسوبي فقط (7 000 000 000 تختلف عن 7 000 000 001).
const sameValue = (a, b) => Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(a), Math.abs(b));

// عدد متبوع بوحدة قصيرة (كلمة أو كلمتان) مثل «5 سم» أو «1948 م» أو «7 000 000 000 نسمة».
export function parseQuantity(s) {
  const toks = String(s == null ? '' : s).trim().split(/\s+/).filter(Boolean);
  for (let k = toks.length - 1; k >= 1; k -= 1) {
    const text = toks.slice(0, k).join(' ');
    const v = parseNumber(text);
    if (v === null) continue;
    const unit = toks.slice(k);
    if (unit.length > 2 || unit.some((w) => /[0-9\u0660-\u0669\u06F0-\u06F9]/.test(w) || !/^[\p{L}.°]+$/u.test(w))) return null;
    return { value: v, unit: unit.map(looseWord).filter(Boolean).join(' '), fraction: isFraction(text), key: cleanNum(text).replace(/\s+/g, '') };
  }
  return null;
}
const asQuantity = (s) => {
  const v = parseNumber(s);
  return v !== null ? { value: v, unit: '', fraction: isFraction(s), key: cleanNum(s).replace(/\s+/g, '') } : parseQuantity(s);
};

// يقارن ما كتبه الطالب بجواب نموذجي عددي (عدد صرف أو عدد مع وحدة). يرجع null إن لم يكن النموذج عدداً، وإلا true أو false.
// القيمة هي المعتبرة لا الشكل (7 000 = 7,000 = ٧٠٠٠). الكسر يُقارن بشكله، فـ 2/4 ليست 1/2 (الاختصار مطلوب).
// الوحدة اختيارية على الطالب، فإن كتبها وجب أن تطابق وحدة النموذج.
export function sameQuantity(typed, model) {
  const m = asQuantity(model);
  if (!m) return null;
  const t = asQuantity(typed);
  if (!t) return false;
  if (m.fraction || t.fraction) { if (!(m.fraction && t.fraction && m.key === t.key)) return false; } else if (!sameValue(m.value, t.value)) return false;
  return !(m.unit && t.unit && m.unit !== t.unit);
}

// لوحة المفاتيح المناسبة للحقل: أرقام فقط إن كانت كل الإجابات المقبولة أرقاماً، وإلا لوحة الكتابة.
export function answerKeyboard(...answers) {
  const list = answers.flat().filter((x) => x !== undefined && x !== null && String(x).trim() !== '');
  if (!list.length || !list.every(isNumericAnswer)) return 'default';
  if (list.some((x) => /-|\//.test(String(x)))) return 'numbers-and-punctuation';
  return list.some(hasDecimals) ? 'decimal-pad' : 'number-pad';
}

// تلميح لقارئ الشاشة بنوع الكتابة المطلوبة في حقل الإجابة (أرقام، إنجليزية، عربية).
export function answerHint(...answers) {
  const list = answers.flat().filter((x) => x !== undefined && x !== null && String(x).trim() !== '');
  if (list.length && list.every(isNumericAnswer)) return 'اكتب الإجابة بالأرقام';
  if (list.length && isLatin(list[0])) return 'اكتب الإجابة بالإنجليزية';
  return 'اكتب الإجابة بالعربية';
}

// ---------- التسامح الإملائي ----------
const isArabicWord = (w) => /^[\u0600-\u06FF]+$/.test(w);
// «الماء» و«ماء» كلمة واحدة.
const stripAl = (w) => (/^ال.{3,}$/.test(w) ? w.slice(2) : w);
// فرق حرف واحد: بدل حرف بحرف، أو حرف زائد أو ناقص، أو حرفان متجاوران تبادلا مكانيهما.
function oneEdit(a, b) {
  if (a === b) return true;
  const la = a.length; const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;
  let i = 0;
  while (i < la && i < lb && a[i] === b[i]) i += 1;
  if (la === lb) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}
// الكلمات العربية الطويلة فقط (6 حروف فأكثر)، فلا تُقبل كلمة قصيرة مختلفة المعنى (حار وجار)، ولا الإنجليزية لأن الإملاء فيها مقصود.
// «المعلمون» و«المعلمين» صيغتان لا خطأ إملائي: الإعراب مقصود.
const CASE_END = /(ون|ين|ان)$/;
const nearWord = (a, b) => !(CASE_END.test(a) && CASE_END.test(b) && a.slice(-2) !== b.slice(-2)) && a.length >= 6 && b.length >= 6 && isArabicWord(a) && isArabicWord(b) && oneEdit(a, b);

// كلمات مهمة لا نذكرها لبيبو على أنها «ناقصة».
const STOP = new Set(['في', 'من', 'على', 'الي', 'عن', 'التي', 'الذي', 'الذين', 'هو', 'هي', 'ما', 'ان', 'او', 'ثم', 'كان', 'كانت', 'هذا', 'هذه', 'ذلك', 'مع', 'بين', 'قد', 'لا', 'كل', 'حيث', 'لان', 'بعد', 'قبل', 'عند', 'الا']);

// يرجع { kind, pass, similarity (0..1), matched, missing: نقاط غابت (بصيغتها الأصلية), threshold, opposite }.
// الدرجة بقدر ما ذكره الطالب من كلمات النموذج المهمة، فلا تضره الإطالة، ويُقبل اختلاف صيغة الكلمة ومرادفها.
export function judgeAnswer(typed, model) {
  const raw = String(typed == null ? '' : typed).trim();
  const q = sameQuantity(raw, model);
  if (q !== null) return { kind: 'number', pass: q, similarity: q ? 1 : 0, matched: [], missing: [], threshold: 1 };
  // ما طابق النموذج حرفياً صحيح دائماً، ولو كان رموزاً أو حروفاً منفردة (∅، D و A).
  const exact = (s) => normalizeDigits(String(s || '')).replace(/[\u064B-\u0652\u0640\s.،؛؟!]/g, '').toLowerCase();
  if (raw && exact(raw) === exact(model)) return { kind: 'text', pass: true, similarity: 1, matched: [], missing: [], threshold: AUTO_PASS, opposite: false };
  // «1977م» ← «1977» و«م»
  const split = (s) => normalizeDigits(s).replace(/(\d)(?=\p{L})/gu, '$1 ').replace(/(\p{L})(?=\d)/gu, '$1 ');
  const tokens = (s) => split(String(s || '')).split(/\s+/).map(looseWord).filter(Boolean);
  const content = (list) => [...new Set(list.filter((w) => (w.length > 1 || /^\d$/.test(w)) && !isFiller(w, STOP)))];
  const all = tokens(model); const mine = tokens(raw);
  // نموذج كله كلمات شائعة (مثل «قبل»): نقارن كلماته كما هي.
  const mw = content(all).length ? content(all) : [...new Set(all.filter((w) => w.length > 1))];
  const tw = content(all).length ? content(mine) : [...new Set(mine.filter((w) => w.length > 1))];
  if (!mw.length) return { kind: 'text', pass: false, similarity: 0, matched: [], missing: [], threshold: AUTO_PASS };
  // الإجابة القصيرة جداً قد تكون الصيغة نفسها هي المطلوبة (المعلمون/المعلمين)، فلا تُقص لواحقها.
  const loose = mw.length > 2;
  const used = new Set(); const got = new Set();
  const take = (same) => mw.forEach((w) => {
    if (got.has(w)) return;
    const k = tw.findIndex((x, i) => !used.has(i) && same(x, w));
    if (k >= 0) { used.add(k); got.add(w); }
  });
  take((x, w) => x === w);
  take((x, w) => stripAl(x) === stripAl(w));
  take((x, w) => !/\d/.test(w) && sameForm(x, w, loose));
  take(synonyms);
  take(nearWord);
  let score = got.size / mw.length;
  const opposite = contradicts(mine, all, (x) => mw.some((w) => sameForm(x, w, true)));
  if (opposite) score = Math.min(score, 0.4);
  // سرد كلمات كثيرة لا صلة لها لا يصنع إجابة صحيحة.
  const extra = tw.length - used.size;
  if (extra > (mw.length <= 3 ? 6 : Math.max(10, mw.length * 3))) score = Math.min(score, 0.5);
  // العدد المطلوب لا يُستغنى عنه.
  const numberMissing = mw.some((w) => /^\d+$/.test(w) && !got.has(w));
  const seen = new Set(); const missing = []; const matched = [];
  split(String(model || '')).split(/\s+/).forEach((o) => {
    const l = looseWord(o);
    if (!mw.includes(l) || seen.has(l)) return;
    seen.add(l); (got.has(l) ? matched : missing).push(cleanWord(o));
  });
  return { kind: 'text', pass: score >= AUTO_PASS && !numberMissing, similarity: numberMissing ? Math.min(score, 0.7) : score, matched, missing: missing.slice(0, 5), threshold: AUTO_PASS, opposite };
}
