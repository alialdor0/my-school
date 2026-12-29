// بناء اختبارات جديدة من بنك الأسئلة: اختبار مخصص، مراجعة الأخطاء، أسئلة مشابهة، دفعة سريعة.
import { PASS_MARK } from './exam';
import { difficultyOf, lookupQ, qIndex, seenSet } from './qindex';
import { openErrorIds } from './errors';
import { isOfficialKind, baseExamId } from './examPolicy';

export const minutesForN = (n) => Math.max(3, Math.round(n * 1.5));

export function shuffle(arr, rng = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export const allQuestions = (gradeId) => Object.keys(qIndex(gradeId).byId).map((id) => qIndex(gradeId).byId[id]);

export function makeExam({ id, title, kind, subject, questions, minutes }) {
  return { id: id || `${kind}-${Date.now().toString(36)}`, title, kind, semester: 0, subject: subject || 'مراجعة', questions, ...(minutes ? { minutes } : {}) };
}

export function examFromIds(gradeId, ids, title, kind = 'review') {
  const qs = ids.map((id) => lookupQ(gradeId, id)).filter(Boolean).map((h) => h.q);
  const subjects = [...new Set(ids.map((id) => (lookupQ(gradeId, id) || {}).subject).filter(Boolean))];
  return makeExam({ title, kind, subject: subjects.length === 1 ? subjects[0] : 'مراجعة متنوعة', questions: qs });
}

// أسئلة مشابهة: من الأبواب نفسها ولم تكن من أخطاء الطالب، بنوع السؤال نفسه إن أمكن.
export function similarIds(gradeId, ids, n = 8) {
  const idx = qIndex(gradeId);
  const exclude = new Set(ids);
  const chapters = new Set(); const types = new Set();
  ids.forEach((id) => { const h = lookupQ(gradeId, id); if (h && h.ch) chapters.add(`${h.book.id}:${h.ch.id}`); if (h) types.add(h.q.type); });
  const pool = Object.keys(idx.byId).map((id) => idx.byId[id]).filter((h) => !exclude.has(h.q.id) && h.ch && chapters.has(`${h.book.id}:${h.ch.id}`));
  const same = shuffle(pool.filter((h) => types.has(h.q.type)));
  const rest = shuffle(pool.filter((h) => !types.has(h.q.type)));
  return [...same, ...rest].slice(0, n).map((h) => h.q.id);
}

// دفعة سريعة من أسئلة لم يحلها الطالب بعد (من مادة واحدة إن حددت).
export function unseenIds(gradeId, gp, n = 8, subject = null) {
  const seen = seenSet(gradeId, gp);
  let pool = allQuestions(gradeId).filter((h) => !seen.has(h.q.id) && (!subject || h.subject === subject));
  pool = pool.filter((h) => h.q.type !== 'pick');
  return shuffle(pool).slice(0, n).map((h) => h.q.id);
}

// الاختبار المخصص: opts = { subject, chapterKeys, count, difficulty, timer, source }
export function buildCustom(gradeId, gp, opts) {
  const { subject, chapterKeys = [], count = 10, difficulty = 'mixed', timer = false, source = 'all' } = opts;
  const seen = seenSet(gradeId, gp);
  const open = new Set(openErrorIds(gp.errors));
  let pool = allQuestions(gradeId).filter((h) => h.subject === subject);
  if (chapterKeys.length) pool = pool.filter((h) => h.ch && chapterKeys.includes(`${h.book.id}:${h.ch.id}`));
  if (difficulty !== 'mixed') pool = pool.filter((h) => difficultyOf(h.q) === difficulty);
  if (source === 'new') pool = pool.filter((h) => !seen.has(h.q.id));
  if (source === 'wrong') pool = pool.filter((h) => open.has(h.q.id));
  const picked = shuffle(pool).slice(0, count).map((h) => h.q);
  return { ok: picked.length > 0, available: pool.length, exam: makeExam({ title: `اختبار مخصص: ${subject}`, kind: 'custom', subject, questions: picked, minutes: timer ? minutesForN(picked.length) : 0 }) };
}

export const LOW_SCORE = 60;
export const isLow = (percent) => percent < LOW_SCORE;
export const passed = (percent) => percent >= PASS_MARK;

// نسخة من الاختبار بلا أسئلة كتابية. في الاختبارات الرسمية تُحتسب في المعدل والجواهر بدرجة عظمى 80 (partial)،
// ومعرّفها ثابت (…-nw) فتُجمع مع الاختبار الكامل كاختبار واحد. غير الرسمية تبقى كما هي.
export function withoutWriting(exam, gated) {
  const qs = exam.questions.filter((q) => !gated.includes(q.type));
  return { ...exam, id: `${baseExamId(exam.id)}-nw`, title: `${String(exam.title).replace(/ \(بدون كتابة\)$/, '')} (بدون كتابة)`, partial: isOfficialKind(exam.kind), questions: qs };
}

// اختبار تحدي: 10 أسئلة موقوتة تجمع أخطاءً لم تُتقن بعد وأسئلة أصعب من مواد مختلفة.
export function buildChallenge(gradeId, gp, n = 10) {
  const open = new Set(openErrorIds(gp.errors));
  const pool = allQuestions(gradeId).filter((h) => h.q.type !== 'pick');
  const fromErr = shuffle(pool.filter((h) => open.has(h.q.id))).slice(0, Math.floor(n / 2));
  const taken = new Set(fromErr.map((h) => h.q.id));
  const hard = shuffle(pool.filter((h) => !taken.has(h.q.id) && difficultyOf(h.q) !== 'easy')).slice(0, n - fromErr.length);
  const qs = shuffle([...fromErr, ...hard]).map((h) => h.q);
  return makeExam({ title: 'اختبار تحدي', kind: 'custom', subject: 'تحدي متنوع', questions: qs, minutes: Math.max(5, Math.round(qs.length * 1.2)) });
}

// تدريب مختلط: أسئلة من أبواب ومواد متفرقة بالتناوب (لا باب بعد باب)، لأن خلط الموضوعات يقوّي التذكّر أكثر من التكرار المتتالي.
// groups: { مفتاح الباب: [أسئلة بالترتيب المرغوب] } ، shuf: دالة خلط ترتيب الأبواب (تُمرَّر للاختبار).
// تدور على الأبواب بالتناوب وتأخذ سؤالاً من كل باب في كل دورة، وترتيب الأسئلة داخل الباب كما أعطيته.
export function interleaveQuestions(groups, n, shuf = shuffle) {
  const lists = shuf(Object.keys(groups)).map((k) => [...groups[k]]);
  const out = [];
  while (out.length < n && lists.some((l) => l.length)) {
    for (const l of lists) { if (out.length >= n) break; if (l.length) out.push(l.shift()); }
  }
  return out;
}
export function buildMixed(gradeId, gp, n = 10) {
  const seen = seenSet(gradeId, gp);
  const groups = {};
  allQuestions(gradeId).filter((h) => h.q.type !== 'pick' && h.ch).forEach((h) => { (groups[`${h.book.id}:${h.ch.id}`] = groups[`${h.book.id}:${h.ch.id}`] || []).push(h); });
  // الأسئلة التي لم يرها الطالب أولاً داخل كل باب
  Object.keys(groups).forEach((k) => { groups[k] = [...shuffle(groups[k].filter((h) => !seen.has(h.q.id))), ...shuffle(groups[k].filter((h) => seen.has(h.q.id)))]; });
  const picked = interleaveQuestions(groups, n);
  const subjects = new Set(picked.map((h) => h.subject));
  return makeExam({ title: 'تدريب مختلط', kind: 'custom', subject: subjects.size === 1 ? [...subjects][0] : 'تدريب مختلط', questions: picked.map((h) => h.q) });
}

