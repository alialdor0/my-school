// التلميحات وتعبئة الإجابة في الأسئلة الكتابية، مع الخصم من درجة السؤال.
// القاعدة: كل تلميح (كلمة تالية من الإجابة النموذجية) يخصم 10٪، وتعبئة الإجابة كاملة تخصم 50٪،
// ولا يزيد الخصم عن 50٪ مهما كثرت التلميحات.
import { cleanWord, isFraction, isNumericAnswer, normalizeDigits } from './arabic';

export const HINT_COST = 0.1;
export const FILL_PENALTY = 0.5;
export const MAX_PENALTY = 0.5;

export const pieces = (s) => String(s || '').trim().split(/\s+/).filter(Boolean);
const same = (a, b) => cleanWord(a) === cleanWord(b);

// عدد الكلمات من بداية كتابة الطالب التي تطابق بداية النموذج.
export function matchedPrefix(typed, model) {
  const t = pieces(typed); const p = pieces(model); let k = 0;
  while (k < t.length && k < p.length && same(t[k], p[k])) k += 1;
  return k;
}
export const hintsExhausted = (typed, model) => matchedPrefix(typed, model) >= pieces(model).length;

// التلميح: يُبقي ما أصاب فيه الطالب من البداية، ويضيف الكلمة التالية من النموذج، ثم مسافة ليتابع الكتابة.
export function nextHint(typed, model) {
  const p = pieces(model); const k = matchedPrefix(typed, model);
  if (k >= p.length) return null;
  return { word: p[k], text: `${p.slice(0, k + 1).join(' ')} ` };
}

// بنك الكلمات يُخصم له ما يعادل تلميحين.
export const BANK_HINTS = 2;
export const penaltyOf = (a) => {
  if (!a || typeof a !== 'object') return 0;
  if (a.filled) return FILL_PENALTY;
  // المساعدة الأولى في كل سؤال مجانية.
  return Math.min(MAX_PENALTY, HINT_COST * Math.max(0, (a.hints || 0) + (a.bank ? BANK_HINTS : 0) - 1));
};
export const applyPenalty = (fraction, a) => fraction * (1 - penaltyOf(a));

// ملخص الاستعانة في اختبار كامل، لعرضه في النتيجة.
export function assistSummary(details, answers) {
  let hints = 0; let filled = 0; let questions = 0;
  const walk = (q, a) => {
    if (!a || typeof a !== 'object') return false;
    if (q.type === 'pick') return q.items.map((it) => walk(it, a[it.id])).some(Boolean);
    if (a.filled) { filled += 1; return true; }
    if (a.hints || a.bank) { hints += (a.hints || 0) + (a.bank ? BANK_HINTS : 0); return true; }
    return false;
  };
  const helps = (answers && answers.__helps) || {};
  details.forEach(({ q }) => {
    const h = helps[q.id] || 0;
    if (h) { hints += h; questions += 1; return; }
    if (walk(q, answers[q.id])) questions += 1;
  });
  return { questions, hints, filled };
}

export const lettersWord = (n) => (n >= 3 && n <= 10 ? 'حروف' : 'حرفاً');
// عدد الحروف بصيغة سليمة بعد «من»: حرف واحد، حرفين، 5 حروف، 12 حرفاً.
export const lettersCount = (n) => (n === 1 ? 'حرف واحد' : n === 2 ? 'حرفين' : `${n} ${lettersWord(n)}`);

// تلميحات الكتابة متدرجة ولا تكشف الحل سريعاً: أين أبحث (إن عُرفت الصفحة)، ثم أول حرف من الكلمة التالية، ثم الكلمة نفسها.
// n عدد التلميحات المستعملة قبل هذا الطلب. كل طلب يخصم 10٪ كما سبق.
export function writingHintStep(q, typed, model, n) {
  if (isNumericAnswer(model)) return isFraction(model) ? fractionHintStep(q, model, n) : numberHintStep(q, model, n);
  const p = pieces(model); const k = matchedPrefix(typed, model);
  if (k >= p.length) return null;
  const stage = q && Number.isInteger(q.pageRef) ? (n || 0) : (n || 0) + 1; // 0 أين أبحث، 1 الحرف، 2 فأكثر الكلمة
  if (stage === 0) return { kind: 'where', line: `ابحث في صفحة ${q.pageRef} من الكتاب، فالإجابة هناك. فكّر ثم اكتب ما تتذكره.` };
  if (stage === 1) {
    const chars = Array.from(p[k]).filter((c) => /[\p{L}\p{N}]/u.test(c));
    return { kind: 'letter', line: `الكلمة التالية تبدأ بحرف «${chars[0] || ''}» وتتكون من ${lettersCount(chars.length)}. حاول تخمينها.` };
  }
  const h = nextHint(typed, model);
  return { kind: 'word', text: h.text, word: h.word, line: `الكلمة التالية: «${h.word}». أكمل من عندك.` };
}

// الإجابة رقم: أين أبحث، ثم عدد خانات الرقم، ثم أول خانة. ولا يكتب الرقم عنه (للرقم زر «اكتب الإجابة»).
export function numberHintStep(q, model, n) {
  const digits = Array.from(normalizeDigits(String(model)).replace(/[^0-9]/g, ''));
  const stages = [];
  if (q && Number.isInteger(q.pageRef)) stages.push({ kind: 'where', line: `ابحث في صفحة ${q.pageRef} من الكتاب، فالرقم هناك.` });
  stages.push({ kind: 'digits', line: `الإجابة رقم من ${digits.length} ${digits.length === 1 ? 'خانة' : 'خانات'}.` });
  if (digits.length > 1) stages.push({ kind: 'first', line: `يبدأ الرقم بالخانة «${digits[0]}».` });
  return stages[n || 0] || null;
}

// الإجابة كسر: أين أبحث، ثم شكل الكتابة، ثم المقام (ويبقى البسط على الطالب).
export function fractionHintStep(q, model, n) {
  const m = normalizeDigits(String(model)).match(/(-?\d+)\s*\/\s*(\d+)/);
  const stages = [];
  if (q && Number.isInteger(q.pageRef)) stages.push({ kind: 'where', line: `ابحث في صفحة ${q.pageRef} من الكتاب، فالكسر هناك.` });
  stages.push({ kind: 'form', line: 'الإجابة كسر: عدد فوق عدد. اكتبه هكذا: البسط ثم خط مائل ثم المقام.' });
  if (m) stages.push({ kind: 'den', line: `مقام الكسر «${m[2]}». أوجد البسط.` });
  return stages[n || 0] || null;
}
