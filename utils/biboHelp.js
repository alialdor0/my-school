// مساعدة بيبو المعلم في أسئلة التدريب. كل مساعدة تخصم 10٪ من درجة السؤال (بحد أقصى 50٪).
// نخزّن عدد المساعدات لكل سؤال فقط، ونعيد حساب ما ظهر منها، فيبقى المنطق صرفاً ويُختبر.
import { HINT_COST, lettersCount, penaltyOf } from './hints';
import { isFraction, isNumericAnswer, normalizeDigits } from './arabic';

// الأسئلة الكتابية (self وtfx) لها تلميحاتها الخاصة داخل الحقل، وpick تتكوّن من أسئلة فرعية.
export const HELP_TYPES = ['mcq', 'def', 'tf', 'fill', 'order', 'match', 'assemble'];
export const helpCostPct = Math.round(HINT_COST * 100);
export const helpPenaltyPct = (n) => Math.round(penaltyOf({ hints: n || 0 }) * 100);

// الحروف (دون المسافات والتشكيل والأرقام) لتلميح «بعض الحروف».
const lettersOf = (a) => Array.from(String(a || '')).filter((c) => /\p{L}/u.test(c));
// كلمة واحدة غير رقمية فيها 5 حروف فأكثر (وإلا كشفنا أكثرها).
const maskable = (a) => typeof a === 'string' && !/\s/.test(a.trim()) && !isNumericAnswer(a) && lettersOf(a).length >= 5;

// خطوات المساعدة المتاحة للسؤال بالترتيب: أين أبحث، ثم ما يناسب نوع السؤال، ثم «راجع القسم» من ملخص الباب.
// ctx.section: عنوان القسم المناسب في ملخص الباب إن عُرف، وخطوته دائماً الأخيرة فلا تتغير أرقام الخطوات الأخرى.
export function helpSteps(q, ctx = {}) {
  if (!q || !HELP_TYPES.includes(q.type)) return [];
  const steps = [];
  if (Number.isInteger(q.pageRef)) steps.push({ kind: 'where' });
  if ((q.type === 'mcq' || q.type === 'def') && Array.isArray(q.options)) {
    const k = Math.min(2, q.options.length - 2); // يبقى خياران على الأقل
    for (let i = 0; i < k; i += 1) steps.push({ kind: 'eliminate' });
  }
  if (q.type === 'fill' && typeof q.answer === 'string' && q.answer.trim()) {
    steps.push({ kind: 'letter' });
    if (maskable(q.answer)) steps.push({ kind: 'mask' });
  }
  // التركيب: يكشف بيبو القطعة الأولى ثم الثانية (ويبقى على الطالب قطعتان على الأقل).
  if (q.type === 'assemble' && Array.isArray(q.parts)) {
    const k = Math.min(2, q.parts.length - 2);
    for (let i = 0; i < k; i += 1) steps.push({ kind: 'reveal' });
  }
  // صح وخطأ: تلميح عن طريقة التفكير (كلمات مثل «كل» و«فقط» والنفي) دون كشف الجواب.
  if (q.type === 'tf') steps.push({ kind: 'think' });
  // الوصل: يصل بيبو زوجاً واحداً ثم زوجاً ثانياً (ويبقى زوجان على الأقل).
  if (q.type === 'match' && Array.isArray(q.pairs)) {
    const k = Math.min(2, q.pairs.length - 2);
    for (let i = 0; i < k; i += 1) steps.push({ kind: 'pair' });
  }
  // الترتيب: يذكر بيبو العنصر الأول ثم الثاني (ويبقى عنصران على الأقل).
  if (q.type === 'order' && Array.isArray(q.items)) {
    const k = Math.min(2, q.items.length - 2);
    for (let i = 0; i < k; i += 1) steps.push({ kind: 'next' });
  }
  if (ctx && ctx.section) steps.push({ kind: 'recall' });
  return steps;
}

// عدد القطع التي كشفها بيبو في سؤال التركيب بعد n مساعدة (تُوضع مقفلة في مكانها).
export const revealedFor = (q, n) => helpSteps(q).slice(0, n || 0).filter((s) => s.kind === 'reveal').length;

// أرقام الخيارات الخاطئة التي استبعدها بيبو بعد n مساعدة (تحديدية: أول الخيارات الخاطئة بالترتيب).
export function eliminatedFor(q, n) {
  const e = helpSteps(q).slice(0, n || 0).filter((s) => s.kind === 'eliminate').length;
  if (!e) return [];
  const wrong = q.options.map((_, i) => i).filter((i) => i !== q.answer);
  return wrong.slice(0, e);
}

export const letterHint = (answer) => {
  const chars = Array.from(String(answer || '').trim());
  return { first: chars[0] || '', len: chars.filter((c) => !/\s/.test(c)).length };
};

const ORD = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع'];
const hash = (s) => { let h = 0; String(s || '').split('').forEach((c) => { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return h; };

// بعض عناصر الترتيب جمل طويلة (الإعراب مثلاً): نذكر بدايتها فقط حتى لا يتحول التلميح إلى قراءة كاملة.
const clip = (t, max = 40) => { const x = String(t || '').replace(/\s+/g, ' ').trim(); if (x.length <= max) return x; const cut = x.slice(0, max); const i = cut.lastIndexOf(' '); return `${i > 12 ? cut.slice(0, i) : cut}…`; };

// كلمات في العبارة تستحق الانتباه: تعميم أو حصر أو نفي. نطابقها على النص بعد حذف التشكيل (دائماً = دائما).
const flat = (t) => String(t || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[،؛؟.,:;!?"'()«»\-–—]/g, ' ');
const TF_CUES = [
  [/(?:^|\s)(كل|جميع|كافة|always|every|all)(?=\s|$)/i, (w) => `انتبه إلى كلمة «${w}»: العبارة التي تعمّم على الجميع قد يكون لها استثناء، فتأكد مما في الكتاب.`],
  [/(?:^|\s)(دائما|أبدا|ابدا|مطلقا|never)(?=\s|$)/i, (w) => `كلمة «${w}» تجعل العبارة قوية جداً، فاسأل نفسك: هل يوجد استثناء؟`],
  [/(?:^|\s)(فقط|وحده|وحدها|الوحيد|الوحيدة|only)(?=\s|$)/i, (w) => `كلمة «${w}» تحصر المعنى في شيء واحد، فتأكد هل الكتاب يقول ذلك حقاً.`],
  [/(?:^|\s)(لا|ليس|ليست|لم|لن|غير|not|no)(?=\s|$)/i, (w) => `في العبارة نفي عند كلمة «${w}»، فاقرأها مرتين وانتبه إلى معنى النفي قبل أن تقرر.`],
];
const TF_GENERIC = [
  'اقرأ العبارة ببطء ثم اسأل نفسك: هل أتذكر هذه المعلومة من الدرس؟',
  'قارن العبارة بما قرأته في الكتاب، فإن بدا أن رقماً أو اسماً أو كلمة تبدّلت عن الأصل فهي خاطئة غالباً.',
  'ابحث عن كلمة قد تكون غيّرت المعنى، وفكّر: هل يوافق هذا ما تعلّمته؟',
];
export function thinkLine(q) {
  const t = ` ${flat(q && q.text)} `;
  for (const [re, make] of TF_CUES) { const m = t.match(re); if (m) return make(m[1]); }
  return TF_GENERIC[hash(q && q.id) % TF_GENERIC.length];
}

// بعض حروف الجواب (الثاني والرابع، وللطويل السادس أيضاً) بعد أن أعطى «letter» أول حرف وعدد الحروف.
export function maskLine(answer) {
  const ch = lettersOf(answer);
  const idx = [1, 3, 5].slice(0, ch.length >= 8 ? 3 : 2).filter((i) => i < ch.length);
  return `ومن حروفها: ${idx.map((i) => `الحرف ${ORD[i + 1]} «${ch[i]}»`).join('، و')}.`;
}

// الكسر: لا نكشف بسطه، ونذكر مقامه.
const fractionLine = (answer) => {
  const m = normalizeDigits(String(answer)).match(/(-?\d+)\s*\/\s*(\d+)/);
  return `الإجابة كسر${m ? ` مقامه «${m[2]}»` : ''}، اكتبه هكذا: البسط ثم خط مائل ثم المقام.`;
};

// نص بيبو لكل خطوة ظهرت. ctx: { chapter, section } عنوان الباب وعنوان القسم المناسب من ملخصه إن عُرفا.
export function stepLine(q, step, index, ctx = {}) {
  if (step.kind === 'where') return `ابحث في صفحة ${q.pageRef} من الكتاب${ctx.chapter ? `، باب «${ctx.chapter}»` : ''}، واقرأ الفقرة بتمهّل ثم أجب.`;
  if (step.kind === 'eliminate') {
    const left = q.options.length - eliminatedFor(q, index + 1).length;
    return `استبعدت لك خياراً خاطئاً. بقي ${left} خيارات.`;
  }
  if (step.kind === 'reveal') {
    const n = revealedFor(q, index + 1);
    const first = q.parts.slice(0, n).join(q.mode === 'words' ? ' ' : '');
    return n === 1 ? `وضعت لك القطعة الأولى: «${first}». أكمل أنت الباقي.` : `وضعت لك أول قطعتين: «${first}». أكمل أنت الباقي.`;
  }
  // ترتيب هذه الخطوة بين خطوات نوعها (الزوج الأول والثاني، العنصر الأول والثاني).
  const nth = helpSteps(q, ctx).slice(0, index).filter((s) => s.kind === step.kind).length;
  if (step.kind === 'think') return thinkLine(q);
  if (step.kind === 'mask') return maskLine(q.answer);
  if (step.kind === 'recall') return `راجع في ملخص الباب: «${ctx.section}»، ففيه ما تحتاجه.`;
  if (step.kind === 'pair') { const p = q.pairs[nth]; return `صِل «${p[0]}» بـ «${p[1]}»، ثم أكمل الباقي.`; }
  if (step.kind === 'next') return `العنصر ${ORD[nth + 1]} في الترتيب هو «${clip(q.items[nth])}». رتّب الباقي بعده.`;
  if (isFraction(q.answer)) return fractionLine(q.answer);
  if (isNumericAnswer(q.answer)) {
    const d = Array.from(normalizeDigits(String(q.answer)).replace(/[^0-9]/g, ''));
    return `الإجابة رقم من ${d.length} ${d.length === 1 ? 'خانة' : 'خانات'}${d.length > 1 ? ` ويبدأ بالخانة «${d[0]}»` : ''}.`;
  }
  const l = letterHint(q.answer);
  return `الإجابة تبدأ بحرف «${l.first}» وتتكون من ${lettersCount(l.len)}.`;
}

// ما الذي ستفعله المساعدة التالية، وكم تخصم. يُعرض قبل أن يقبلها الطالب.
const WHAT = { where: 'سأدلّك على صفحة الإجابة.', eliminate: 'سأحذف لك خياراً خاطئاً.', letter: 'سأعطيك أول حرف.', mask: 'سأعطيك بعض الحروف.', reveal: 'سأضع لك القطعة التالية.', think: 'سأعطيك طريقة للتفكير.', pair: 'سأصل لك زوجاً واحداً.', next: 'سأذكر لك العنصر التالي.', recall: 'سأدلّك على القسم المناسب من الملخص.' };
export function offerLine(steps, n) {
  const cost = helpPenaltyPct(n + 1) - helpPenaltyPct(n);
  return `${WHAT[(steps[n] || {}).kind] || 'سأساعدك.'}\n${cost ? `يُخصم ${cost}٪ من درجة هذا السؤال.` : 'مجانية، لا خصم.'}`;
}

// كل الأسطر التي ظهرت بعد n مساعدة، بالترتيب.
export const helpLines = (q, n, ctx) => helpSteps(q, ctx).slice(0, n || 0).map((s, i) => stepLine(q, s, i, ctx));

export const helpIntro = (steps) => (steps.length
  ? `المساعدة الأولى مجانية، وكل مساعدة بعدها تخصم ${helpCostPct}٪ من درجة السؤال.`
  : 'لا توجد مساعدة متاحة لهذا السؤال. اعتمد على ما تعلّمته.');
