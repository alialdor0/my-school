import { FILLER } from './meaning';
// تصحيح الأسئلة وحساب الدرجات.
import { copyAccuracy, isNumericAnswer, minWords, sameQuantity, wordsOf, looseWord } from './arabic';
import { sameChoice } from './matchUi';
import { applyPenalty } from './hints';
import { checkAssemble, pickedTexts } from './assemble';
import { groupDigits } from './numfmt';
export const PASS_MARK = 50;
export const PRACTICE_PASS = 0.8;
// الأسئلة الكتابية: لا ينتقل الطالب إلى السؤال التالي قبل إكمال الإجابة.
export const GATED = ['self', 'tfx', 'pick'];
export const TYPE_LABEL = {
  fill: 'أكمل الفراغ', tf: 'صح أم خطأ', def: 'اختر التعريف الصحيح',
  mcq: 'اختر الإجابة الصحيحة', order: 'رتب كما يأتي', match: 'صِل بين العمودين',
  self: 'اكتب إجابتك ثم قارنها', assemble: 'ركّب الجواب من القطع', tfx: 'صح أم خطأ', pick: 'أجب عن المطلوب فقط',
};
// تسمية السؤال الكتابي بحسب نوعه (عرّف، علّل، أعرب...).
export const SELF_LABEL = { define: 'عرّف', why: 'علّل', list: 'اذكر', diff: 'ما الفرق', irab: 'أعرب', other: 'أجب', essay: 'اكتب موضوعاً (إنشاء)', happen: 'ماذا يحدث؟' };
// «المطلوب» من السؤال بجملة واضحة للطالب. q.task يتقدم على الافتراضي (مثلاً: «ضع is أو are في الفراغ»).
const TASK_DEFAULT = {
  mcq: 'اقرأ السؤال جيداً ثم اضغط على الإجابة الصحيحة (إجابة واحدة فقط).',
  def: 'اختر التعريف الصحيح من الخيارات.',
  tf: 'اقرأ العبارة ثم قرّر: هل هي صحيحة أم خاطئة؟',
  tfx: 'اقرأ العبارة ثم قرّر: هل هي صحيحة أم خاطئة؟',
  fill: 'أكمل الفراغ بالكلمة أو العدد المناسب.',
  order: 'رتّب العناصر بالترتيب الصحيح: اضغط عليها واحداً بعد الآخر.',
  match: 'صِل كل عنصر بما يناسبه من العمود الآخر.',
  self: 'أجب بكلماتك ثم قارن إجابتك بالنموذج وقيّم نفسك.',
  pick: 'أجب عن الفقرة المطلوبة فقط.',
};
const TASK_ASSEMBLE = {
  words: 'رتّب الكلمات المفرّقة لتكوّن جملة صحيحة: اضغط على كل كلمة بحسب موضعها.',
  letters: 'ركّب الكلمة من الحروف المفرّقة: اضغط على الحروف بالترتيب الصحيح.',
  digits: 'ركّب العدد من الأرقام: اضغط على الأرقام بالترتيب الصحيح، وانتبه فبعضها زائد.',
};
// الإجابة الكتابية (غير الحرة) تُصحَّح تلقائياً عند تطابق 80٪، والحرة (المقال) بتقييم الطالب نفسه. والجواب الرقمي يُكتب بلوحة أرقام.
const TASK_SELF_AUTO = 'اكتب إجابتك ثم اضغط «أرسل إجابتي»؛ درجتك بقدر تطابقها مع النموذج، ومن 80٪ فأكثر درجة كاملة.';
const TASK_FILL_NUMBER = 'اكتب العدد المناسب في الفراغ.';
export const taskOf = (q) => {
  if (q.task) return q.task;
  if (q.type === 'assemble') return TASK_ASSEMBLE[q.mode] || TASK_ASSEMBLE.words;
  if (q.type === 'self') return q.free ? TASK_DEFAULT.self : TASK_SELF_AUTO;
  if (q.type === 'fill' && isNumericAnswer(q.answer)) return TASK_FILL_NUMBER;
  return TASK_DEFAULT[q.type] || '';
};
export const typeLabel = (q) => (q.type === 'self' ? SELF_LABEL[q.kind] || TYPE_LABEL.self : TYPE_LABEL[q.type]);
export const qTitle = (q) => (q.type === 'def' ? `ما تعريف: ${q.term}؟` : q.text);

// توحيد الكتابة: حذف التشكيل والتطويل وتوحيد أشكال الألف.
// توحيد صيغة الإجابة قبل المقارنة: إزالة التشكيل وتوحيد الهمزات، وتحويل الأرقام العربية إلى لاتينية،
// وتوحيد علامة الناقص والفاصلة العشرية، وإهمال المسافات في الإجابات الرقمية (الرياضيات).
const norm = (s) => {
  let x = String(s || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[إأآٱ]/g, 'ا');
  x = x.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0));
  x = x.replace(/[\u2019\u2018]/g, "'").replace(/[\u201C\u201D]/g, '"');
  x = x.replace(/[\u2212\u2013\u2014\u2011]/g, '-').replace(/\u066B/g, '.').replace(/\u00D7/g, 'x').replace(/\s+/g, ' ').trim();
  if (!/[\u0600-\u06FF]/.test(x)) x = x.replace(/\s+/g, '').toLowerCase();
  return x;
};

export function isAnswered(a) {
  if (a === undefined || a === null) return false;
  if (typeof a === 'string') return a.trim().length > 0;
  if (Array.isArray(a)) return a.length > 0;
  if (typeof a === 'object') return Object.keys(a).length > 0;
  return true;
}

// يرجع نسبة الصحة من 0 إلى 1.
// الفراغ العربي: الكلمات المهمة نفسها دون «ال» وكلمات التمهيد. الصيغة تبقى كما هي لأنها قد تكون المطلوبة.
const blankKey = (s) => String(s || '').split(/\s+/).map(looseWord).filter((w) => w && !FILLER.has(w)).map((w) => w.replace(/^ال(?=.{2,})/, '')).join(' ');
const sameBlank = (a, x) => /[\u0621-\u064A]/.test(String(x)) && !/[0-9\u0660-\u0669]/.test(String(x)) && !!blankKey(x) && blankKey(a) === blankKey(x);

export function gradeQuestion(q, a) {
  if (!isAnswered(a)) return 0;
  // الاختبار الشفهي: ولي الأمر يقيّم الإجابة مباشرة (0 أو 0.5 أو 1) لأي نوع سؤال.
  if (a && typeof a === 'object' && !Array.isArray(a) && a.oral) return Math.max(0, Math.min(1, a.rate || 0));
  switch (q.type) {
    // أكمل الفراغ: مطابقة النص بعد التوحيد، وإن كان الجواب عدداً فبقيمته (7 000 = 7,000 = ٧٠٠٠، و«5 سم» تقبل 5).
    case 'fill': {
      const keys = [q.answer, ...(q.accepted || [])];
      return keys.some((x) => norm(x) === norm(a) || sameQuantity(a, x) === true || sameBlank(a, x)) ? 1 : 0;
    }
    case 'tf': return a === q.answer ? 1 : 0;
    case 'def':
    case 'mcq': return a === q.answer ? 1 : 0;
    case 'assemble': return Array.isArray(a) && checkAssemble(q, a).ok ? 1 : 0;
    // الترتيب والوصل يُقارنان بالنص: العنصران المتطابقان نصاً متساويان، فلا يخطئ الطالب بسبب تكرار النص
    case 'order': return a.length === q.items.length && a.every((v, i) => v === i || (q.items[v] !== undefined && sameChoice(q.items[v], q.items[i]))) ? 1 : 0;
    case 'match': return q.pairs.filter((p, i) => a[i] !== undefined && q.pairs[a[i]] && sameChoice(q.pairs[a[i]][1], p[1])).length / q.pairs.length;
    // سؤال كتابي: يقيّم الطالب إجابته بنفسه بعد رؤية الإجابة النموذجية.
    case 'self':
      return a.shown && typeof a.rate === 'number' ? applyPenalty(Math.max(0, Math.min(1, a.rate)), a) : 0;
    // صح أم خطأ: يكفي الحكم على العبارة، ولا يُطلب التصحيح ولا يُعرض.
    case 'tfx': return a.v === q.answer ? 1 : 0;
    // أجب عن (ن) فقط: تحسب أفضل (ن) إجابات.
    case 'pick': {
      const fr = q.items.map((it) => gradeQuestion(it, a[it.id])).sort((x, y) => y - x);
      return fr.slice(0, q.need).reduce((s, x) => s + x, 0) / q.need;
    }
    default: return 0;
  }
}

export function gradeExam(exam, answers) {
  let score = 0; let total = 0; const details = [];
  exam.questions.forEach((q) => {
    const helps = (answers && answers.__helps && answers.__helps[q.id]) || 0; // مساعدات بيبو لأسئلة التدريب (غير الكتابية)
    const pts = q.points || 1; const f = helps ? applyPenalty(gradeQuestion(q, answers[q.id]), { hints: helps }) : gradeQuestion(q, answers[q.id]);
    // السؤال الذي استبعده الطالب (غير داخل بالامتحان) تُحتسب درجته كاملة.
    const excluded = !!(answers && answers.__excl && answers.__excl[q.id]);
    const fraction = excluded ? 1 : f;
    total += pts; score += pts * fraction; details.push({ q, fraction, ...(excluded ? { excluded: true } : {}) });
  });
  return { score, total, percent: total ? Math.round((score / total) * 100) : 0, details };
}

// بعد تصحيح الأخطاء: الأسئلة المصحَّحة تأخذ درجتها كاملة ويُعاد حساب المجموع.
export function withFixed(result, ids) {
  const set = new Set(ids);
  const details = result.details.map((d) => (set.has(d.q.id) ? { ...d, fraction: 1, fixed: true } : d));
  const score = details.reduce((n, d) => n + (d.q.points || 1) * d.fraction, 0);
  return { ...result, details, score, percent: result.total ? Math.round((score / result.total) * 100) : 0 };
}

// هل صُحّح الخطأ؟ الإجابة التي كتبها بيبو لا تُحسب تصحيحاً.
export function isFixed(q, a) {
  if (!isAnswered(a) || (a && typeof a === 'object' && a.filled)) return false;
  return gradeQuestion(q, a && typeof a === 'object' && !Array.isArray(a) && (a.hints || a.bank) ? { ...a, hints: 0, bank: false } : a) === 1;
}

export function correctText(q) {
  if (q.type === 'fill') return q.answer;
  if (q.type === 'tf') return q.answer ? 'صح' : 'خطأ';
  if (q.type === 'def' || q.type === 'mcq') return q.options[q.answer];
  if (q.type === 'order') return q.items.join(' ← ');
  if (q.type === 'assemble') return q.mode === 'digits' ? groupDigits(q.answerText) : q.answerText;
  if (q.type === 'self') return q.model;
  if (q.type === 'tfx') return q.answer ? 'صح' : 'خطأ';
  if (q.type === 'pick') return q.items.map((it, i) => `${i + 1}) ${qTitle(it)} ${correctText(it)}`).join('\n');
  return q.pairs.map((p) => `${p[0]} = ${p[1]}`).join('، ');
}

export function answerText(q, a) {
  if (!isAnswered(a)) return 'لم تجب';
  if (a && typeof a === 'object' && !Array.isArray(a) && a.oral) return 'أجاب شفهياً';
  if (q.type === 'fill') return a;
  if (q.type === 'tf') return a ? 'صح' : 'خطأ';
  if (q.type === 'def' || q.type === 'mcq') return q.options[a];
  if (q.type === 'order') return a.map((i) => q.items[i]).join(' ← ');
  if (q.type === 'assemble') { const t = pickedTexts(q, a).join(q.mode === 'words' ? ' ' : ''); return q.mode === 'digits' ? groupDigits(t) : t; }
  if (q.type === 'self') return (a.oral ? 'أجاب شفهياً' : (a.orig !== undefined ? a.orig : a.text)) || 'لم تكتب إجابة';
  if (q.type === 'tfx') return a.v === true ? 'صح' : a.v === false ? 'خطأ' : 'لم تحدد';
  if (q.type === 'pick') {
    const done = q.items.filter((it) => isAnswered(a[it.id]));
    return done.length ? done.map((it) => `${qTitle(it)} ${answerText(it, a[it.id])}`).join('\n') : 'لم تجب';
  }
  return Object.keys(a).map((i) => `${q.pairs[i][0]} = ${q.pairs[a[i]][1]}`).join('، ');
}

// ترتيب عشوائي ثابت لكل سؤال (لا يتغير عند الرجوع إليه).
function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h += 0x6d2b79f5; let t = Math.imul(h ^ (h >>> 15), 1 | h); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function shuffledIndices(n, seedStr) {
  const r = seeded(String(seedStr)); const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  if (n > 1 && a.every((v, i) => v === i)) a.push(a.shift()); // لا نعرض الترتيب الصحيح كما هو
  return a;
}

export const fmtTime = (sec) => `${Math.floor(sec / 60)}:${String(Math.max(0, Math.round(sec) % 60)).padStart(2, '0')}`;

// تقرير الأبواب بعد الامتحان الوزاري: نسبة الصحة لكل باب، من الأضعف إلى الأقوى.
export function chapterReport(details) {
  const m = {};
  details.forEach(({ q, fraction }) => {
    if (!q.chapterTitle) return;
    const pts = q.points || 1;
    m[q.chapterTitle] = m[q.chapterTitle] || { title: q.chapterTitle, earned: 0, total: 0, qid: q.id };
    m[q.chapterTitle].earned += pts * fraction; m[q.chapterTitle].total += pts;
  });
  return Object.values(m).map((c) => ({ ...c, percent: Math.round((c.earned / c.total) * 100) })).sort((a, b) => a.percent - b.percent);
}
export const WEAK_BELOW = 60;

// إجابة الطالب الأولى: تُحفظ في orig عند ظهور النموذج، ثم يُستعمل حقل النص نفسه لنقل الإجابة النموذجية.
const own = (a) => (a.orig !== undefined ? a.orig : a.text);

// هل أكمل الطالب إجابة السؤال الكتابي (كتب إجابته ثم رأى النموذج وقيّم نفسه، أو تمرن على النموذج)؟
export function isComplete(q, a) {
  if (!GATED.includes(q.type)) return isAnswered(a);
  if (!a || typeof a !== 'object') return false;
  if (a.oral) return typeof a.rate === 'number';
  if (q.type === 'self') {
    // كتب إجابته، ثم ظهر النموذج، ثم كتب النموذج بدقة كافية (إلا الأسئلة الحرة)، ثم قيّم إجابته.
    if (a.oral) return typeof a.rate === 'number';
    if (a.filled) return true; // عبّأ الإجابة النموذجية: اكتمل السؤال وخُصم من درجته
    if (a.submitted) return typeof a.rate === 'number'; // أرسل إجابته فصُحّحت تلقائياً
    if (!q.free) return false;
    return wordsOf(own(a)).length >= (q.min || minWords(q.model)) && !!a.shown && (q.free || copyAccuracy(a.text, q.model) >= PRACTICE_PASS) && typeof a.rate === 'number';
  }
  if (q.type === 'tfx') return a.oral ? typeof a.rate === 'number' : a.v !== undefined;
  return q.items.filter((it) => isComplete(it, a[it.id])).length >= q.need;
}
