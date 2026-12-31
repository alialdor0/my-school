// مقارنة المعنى بلا إنترنت: صيغ الكلمة، مرادفات مدرسية شائعة، وحماية من قلب المعنى.
// المدخلات كلمات موحَّدة (بلا تشكيل، الهمزات ألف، التاء المربوطة هاء) كما تعطيها looseWord.
const isArabic = (w) => /^[\u0600-\u06FF]+$/.test(w);
const PREFIXES = ['وبال', 'وال', 'فال', 'بال', 'كال', 'لل', 'ال', 'و', 'ف', 'ب', 'ل'];
const SUFFIXES = ['هما', 'كما', 'هم', 'هن', 'كم', 'نا', 'ها', 'ات', 'ون', 'ين', 'ان', 'ه', 'ي', 'ا'];

// صور الكلمة: بلا السابقة، و(إن سُمح) بلا اللاحقة. تتطابق كلمتان إن اشتركتا في صورة.
export function forms(w, suffixes = true) {
  const out = new Set([w]);
  if (!isArabic(w)) return out;
  PREFIXES.forEach((p) => { if (w.startsWith(p) && w.length - p.length >= (p.length === 1 ? 4 : 2)) out.add(w.slice(p.length)); });
  if (suffixes) [...out].forEach((x) => SUFFIXES.forEach((s) => { if (x.endsWith(s) && x.length - s.length >= 3) out.add(x.slice(0, -s.length)); }));
  return out;
}
export const sameForm = (a, b, suffixes) => { const fa = forms(a, suffixes); return [...forms(b, suffixes)].some((x) => fa.has(x)); };

const SYNONYMS = [
  'يؤدي تؤدي يودي تودي يسبب تسبب', 'مهم مهمه ضروري ضروريه اساسي اساسيه', 'يحمي تحمي يحافظ تحافظ يقي تقي', 'يساعد تساعد يسهم تسهم يساهم تساهم',
  'يسمي تسمي يدعي تدعي', 'يزداد تزداد يزيد تزيد يرتفع ترتفع', 'يقل تقل ينقص تنقص ينخفض تنخفض', 'سبب عله',
  'يتكون تتكون يتالف تتالف', 'ينقسم تنقسم يقسم تقسم', 'سريع سريعه سرعه', 'كبير كبيره ضخم ضخمه',
].map((g) => g.split(' '));
export const synonyms = (a, b) => SYNONYMS.some((g) => g.some((x) => sameForm(a, x, false)) && g.some((x) => sameForm(b, x, false)));

// كلمات لا تحمل معنى الإجابة.
export const FILLER = new Set(('في من علي الي عن التي الذي الذين هو هي هما هم وهو وهي ما ان انه انها بان او ثم كان كانت هذا هذه ذلك تلك مع بين قد كل حيث لان لانه لانها بعد قبل عند الا اي يعني عباره وذلك بسبب كما ايضا جدا له لها لهم لهما به بها فيه فيها منه منها عنه عنها عليه عليها اليه '
  + 'the a an is are was were of to it they that this and or be').split(' '));

const NEGATION = new Set(['لا', 'ولا', 'ليس', 'ليست', 'لم', 'لن', 'غير', 'عدم', 'بدون', 'دون', 'بلا', 'عديم', 'عديمه', 'not', 'no', 'never']);
const OPPOSITES = [['طردي', 'عكسي'], ['طرديه', 'عكسيه'], ['يزداد', 'يقل'], ['تزداد', 'تقل'], ['يزيد', 'ينقص'], ['يرتفع', 'ينخفض'], ['اكبر', 'اصغر'], ['اكثر', 'اقل'],
  ['موجب', 'سالب'], ['موجبه', 'سالبه'], ['حامضي', 'قاعدي'], ['حامض', 'قاعده'], ['قبل', 'بعد'], ['داخل', 'خارج'], ['يمتص', 'يطلق'], ['increase', 'decrease'], ['before', 'after']];

// كلمة لا تحمل معنى، ولو سبقتها واو العطف (ولا، وفي، ومن).
export const isFiller = (w, stop) => stop.has(w) || FILLER.has(w) || (w.length > 2 && w.startsWith('و') && (stop.has(w.slice(1)) || FILLER.has(w.slice(1))));

// هل تقول إجابة الطالب عكس النموذج؟ all: كلمات كل منهما بترتيبها. isKey: كلمة من نقاط النموذج.
export function contradicts(typed, model, isKey) {
  const hasNo = (list) => list.some((w) => NEGATION.has(w));
  if (hasNo(model) && !hasNo(typed)) return true;
  if (!hasNo(model) && typed.some((w, i) => NEGATION.has(w) && typed[i + 1] && isKey(typed[i + 1]))) return true;
  const has = (list, x) => list.some((w) => sameForm(w, x, false));
  return OPPOSITES.some(([a, b]) => [[a, b], [b, a]].some(([m, o]) => has(model, m) && !has(model, o) && has(typed, o) && !has(typed, m)));
}
