// أدوات تسهيل الكتابة: بدايات جمل، رموز، مقياس الإجابة، وبنك الكلمات. منطق صرف بلا واجهة.
import { isLatin, isNumericAnswer, wordsOf } from './arabic';
import { shuffledIndices } from './exam';

export const BANK_MIN = 3;
export const BANK_MAX = 20;
export const MATH_SYMBOLS = ['+', '−', '×', '÷', '=', '(', ')', '/', '²', '³', '√', 'π', '°', '<', '>'];
const GRAMMAR = ['فعل ', 'فاعل ', 'مفعول به ', 'مبتدأ ', 'خبر ', 'مرفوع ', 'منصوب ', 'مجرور ', 'وعلامته ', 'الضمة ', 'الفتحة ', 'الكسرة '];

// بدايات جمل بحسب صيغة السؤال. لا تحتوي شيئاً من الإجابة.
export function starters(q, model) {
  if (isLatin(model)) return ['Because ', 'It is ', 'They are '];
  const t = String((q && q.text) || '').replace(/[\u064B-\u0652]/g, '').trim();
  const kind = q && q.kind;
  if (kind === 'irab' || /^أعرب/.test(t)) return GRAMMAR;
  if (kind === 'why' || /^(علل|لماذا|ما سبب)/.test(t)) return ['لأنّ ', 'وذلك بسبب ', 'مما يؤدي إلى '];
  if (kind === 'define' || /^(عرف|ما المقصود|ما هو|ما هي)/.test(t)) return ['هو ', 'هي ', 'عبارة عن '];
  if (kind === 'diff' || /^(ما الفرق|قارن)/.test(t)) return ['الفرق أنّ ', 'أما ', 'بينما '];
  if (kind === 'happen' || /^ماذا يحدث/.test(t)) return ['يحدث أنّ ', 'مما يؤدي إلى '];
  return [];
}
export const isList = (q) => (q && q.kind === 'list') || /^(اذكر|عدد|عدّد)/.test(String((q && q.text) || ''));

export const append = (text, piece) => {
  const t = String(text || '');
  return !t || /\s$/.test(t) ? t + piece : `${t} ${piece}`;
};
export const newPoint = (text) => {
  const t = String(text || '').trimEnd();
  const n = t ? t.split('\n').length + 1 : 1;
  return t ? `${t}\n${n}- ` : '1- ';
};
export const undoWord = (text) => String(text || '').trimEnd().replace(/\S+$/, '');

// مقياس طول الإجابة: خمس ريشات. يقيس الطول وحده، لا الصحة.
export function meter(text, model) {
  const need = Math.max(1, wordsOf(model).length);
  const have = wordsOf(text).length;
  const feathers = have ? Math.max(1, Math.min(5, Math.floor((have / need) * 5))) : 0;
  const line = !have ? 'ابدأ بأول كلمة تتذكرها' : feathers <= 2 ? 'بداية جيدة، أكمل' : feathers <= 4 ? 'اقتربت من طول الإجابة' : 'طولها مناسب، راجعها ثم أرسلها';
  return { feathers, line };
}

// بنك الكلمات: كلمات النموذج مخلوطة بترتيب ثابت للسؤال الواحد. null إن كان لا يناسب.
export function wordBank(q, model) {
  if (isNumericAnswer(model)) return null;
  const words = String(model || '').split(/\s+/).map((w) => w.replace(/^[\s.،؛:!?؟()«»"-]+|[\s.،؛:!?؟()«»"-]+$/g, '')).filter((w) => w.length > 0 && !/^\d+$/.test(w));
  if (words.length < BANK_MIN || words.length > BANK_MAX) return null;
  return shuffledIndices(words.length, q.id).map((i) => words[i]);
}
