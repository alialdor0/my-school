import { SAMPLE_BOOKS } from './sample';
import { ISL } from './m2/m2-islamic';
import { BIO } from './m2/m2-biology';
import { SOC } from './m2/m2-social';
import { ETH } from './m2/m2-ethics';
import { COMP } from './m2/m2-computer';
import { P5_SOC } from './p5/p5-social';
import { P5_ISL } from './p5/p5-islamic';
import { P5_SCI } from './p5/p5-science';
import { P6_ISL } from './p6/p6-islamic';
import { P6_AR } from './p6/p6-arabic';
import { P6_MATH } from './p6/p6-math';
import { P6_MATHEX } from './p6/p6-mathex';
import { P6_SOC } from './p6/p6-social';
import { P6_EN } from './p6/p6-english';
import { P6_SCI } from './p6/p6-science';
import M1_AR_LESSONS from './m1/m1-arabic-lessons';
import M1_AR_EXAMS from './m1/m1-arabic-exams';
import M1_AR_NOTES from './m1/m1-arabic-notes';
import M1_EN_LESSONS from './m1/m1-english-lessons';
import M1_EN_EXAMS from './m1/m1-english-exams';
import M1_EN_NOTES from './m1/m1-english-notes';
import M1_CH_LESSONS from './m1/m1-chemistry-lessons';
import M1_CH_EXAMS from './m1/m1-chemistry-exams';
import M1_CH_NOTES from './m1/m1-chemistry-notes';
import M3_AR_LESSONS from './m3/m3-arabic-lessons';
import M3_AR_EXAMS from './m3/m3-arabic-exams';
import M3_AR_NOTES from './m3/m3-arabic-notes';
import M1_PH_LESSONS from './m1/m1-physics-lessons';
import M1_PH_EXAMS from './m1/m1-physics-exams';
import M1_PH_NOTES from './m1/m1-physics-notes';
import M3_CH_LESSONS from './m3/m3-chemistry-lessons';
import M3_CH_EXAMS from './m3/m3-chemistry-exams';
import M3_CH_NOTES from './m3/m3-chemistry-notes';
import M3_PH_LESSONS from './m3/m3-physics-lessons';
import M3_PH_EXAMS from './m3/m3-physics-exams';
import M3_PH_NOTES from './m3/m3-physics-notes';
import M3_MA_LESSONS from './m3/m3-math-lessons';
import M3_MA_EXAMS from './m3/m3-math-exams';
import M3_MA_NOTES from './m3/m3-math-notes';
import M1_MA_LESSONS from './m1/m1-math-lessons';
import M1_MA_EXAMS from './m1/m1-math-exams';
import M1_MA_NOTES from './m1/m1-math-notes';
import M3_BI_LESSONS from './m3/m3-biology-lessons';
import M3_BI_EXAMS from './m3/m3-biology-exams';
import M3_BI_NOTES from './m3/m3-biology-notes';
import M3_EN_LESSONS from './m3/m3-english-lessons';
import M3_EN_EXAMS from './m3/m3-english-exams';
import M3_EN_NOTES from './m3/m3-english-notes';
import M3_SO_LESSONS from './m3/m3-social-lessons';
import M3_SO_EXAMS from './m3/m3-social-exams';
import M3_SO_NOTES from './m3/m3-social-notes';
import M3_IS_LESSONS from './m3/m3-islamic-lessons';
import M3_IS_EXAMS from './m3/m3-islamic-exams';
import M3_IS_NOTES from './m3/m3-islamic-notes';
import M1_BI_LESSONS from './m1/m1-biology-lessons';
import M1_BI_EXAMS from './m1/m1-biology-exams';
import M1_BI_NOTES from './m1/m1-biology-notes';
import M1_SO_LESSONS from './m1/m1-social-lessons';
import M1_SO_EXAMS from './m1/m1-social-exams';
import M1_SO_NOTES from './m1/m1-social-notes';
import M1_CO_LESSONS from './m1/m1-computer-lessons';
import M1_CO_EXAMS from './m1/m1-computer-exams';
import M1_CO_NOTES from './m1/m1-computer-notes';
import M1_ET_LESSONS from './m1/m1-ethics-lessons';
import M1_ET_EXAMS from './m1/m1-ethics-exams';
import M1_ET_NOTES from './m1/m1-ethics-notes';
import M1_IS_LESSONS from './m1/m1-islamic-lessons';
import M1_IS_EXAMS from './m1/m1-islamic-exams';
import M1_IS_NOTES from './m1/m1-islamic-notes';
import H4_BI_LESSONS from './h4/h4-biology-lessons';
import H4_BI_EXAMS from './h4/h4-biology-exams';
import H4_BI_NOTES from './h4/h4-biology-notes';
import H4_PH_LESSONS from './h4/h4-physics-lessons';
import H4_PH_EXAMS from './h4/h4-physics-exams';
import H4_PH_NOTES from './h4/h4-physics-notes';
import H4_CH_LESSONS from './h4/h4-chemistry-lessons';
import H4_CH_EXAMS from './h4/h4-chemistry-exams';
import H4_CH_NOTES from './h4/h4-chemistry-notes';
import H4_SM_LESSONS from './h4/h4-scimath-lessons';
import H4_SM_EXAMS from './h4/h4-scimath-exams';
import H4_SM_NOTES from './h4/h4-scimath-notes';
import M2_AR_LESSONS from './m2/m2-arabic-lessons';
import M2_AR_EXAMS from './m2/m2-arabic-exams';
import M2_AR_NOTES from './m2/m2-arabic-notes';
import M2_MA_LESSONS from './m2/m2-math-lessons';
import M2_MA_EXAMS from './m2/m2-math-exams';
import M2_MA_NOTES from './m2/m2-math-notes';
import P5_EN_LESSONS from './p5/p5-english-lessons';
import P5_EN_EXAMS from './p5/p5-english-exams';
import P5_EN_NOTES from './p5/p5-english-notes';
import P5_MA_LESSONS from './p5/p5-math-lessons';
import P5_MA_EXAMS from './p5/p5-math-exams';
import P5_MA_NOTES from './p5/p5-math-notes';
import M2_PH_LESSONS from './m2/m2-physics-lessons';
import M2_PH_EXAMS from './m2/m2-physics-exams';
import M2_PH_NOTES from './m2/m2-physics-notes';
import M2_CH_LESSONS from './m2/m2-chemistry-lessons';
import M2_CH_EXAMS from './m2/m2-chemistry-exams';
import M2_CH_NOTES from './m2/m2-chemistry-notes';
import M2_EN_LESSONS from './m2/m2-english-lessons';
import M2_EN_EXAMS from './m2/m2-english-exams';
import M2_EN_NOTES from './m2/m2-english-notes';
import H4_CO_LESSONS from './h4/h4-computer-lessons';
import H4_CO_EXAMS from './h4/h4-computer-exams';
import H4_CO_NOTES from './h4/h4-computer-notes';
import H4_BA_LESSONS from './h4/h4-baath-lessons';
import H4_BA_EXAMS from './h4/h4-baath-exams';
import H4_BA_NOTES from './h4/h4-baath-notes';
import P5_AR_LESSONS from './p5/p5-arabic-lessons';
import P5_AR_EXAMS from './p5/p5-arabic-exams';
import P5_AR_NOTES from './p5/p5-arabic-notes';
import H4_GE_LESSONS from './h4/h4-geography-lessons';
import H4_GE_EXAMS from './h4/h4-geography-exams';
import H4_GE_NOTES from './h4/h4-geography-notes';
import H4_HI_LESSONS from './h4/h4-history-lessons';
import H4_HI_EXAMS from './h4/h4-history-exams';
import H4_HI_NOTES from './h4/h4-history-notes';
import H4_MA_LESSONS from './h4/h4-math-lessons';
import H4_MA_EXAMS from './h4/h4-math-exams';
import H4_MA_NOTES from './h4/h4-math-notes';
import H4_SO_LESSONS from './h4/h4-sociology-lessons';
import H4_SO_EXAMS from './h4/h4-sociology-exams';
import H4_SO_NOTES from './h4/h4-sociology-notes';
import H4_AR_LESSONS from './h4/h4-arabic-lessons';
import H4_AR_EXAMS from './h4/h4-arabic-exams';
import H4_AR_NOTES from './h4/h4-arabic-notes';
import H4_EN_LESSONS from './h4/h4-english-lessons';
import H4_EN_EXAMS from './h4/h4-english-exams';
import H4_EN_NOTES from './h4/h4-english-notes';
import H4_IS_LESSONS from './h4/h4-islamic-lessons';
import H4_IS_EXAMS from './h4/h4-islamic-exams';
import H4_IS_NOTES from './h4/h4-islamic-notes';
import { convertWritten } from '../../utils/assemble';

const list = (x) => (Array.isArray(x) ? x : []);
const clamp = (n, [from, to]) => Math.min(Math.max(Number(n) || from, from), to);

const sectionOf = (s) => ({ h: s.h || s.title, body: s.body || list(s.items).join('\n') });

function summaryOf(lesson, note, tables) {
  const n = note || {};
  return {
    intro: n.intro || lesson.intro || '',
    sections: list(n.sections).map(sectionOf),
    definitions: list(n.definitions).map((d) => ({ term: d.term, def: d.def || d.text })),
    tables: list(tables).filter((t) => t.lessonId === lesson.id),
  };
}

// الجواب الصحيح يجب أن يكون أول الخيارات (الشاشة تخلطها).
const checkOf = (c) => {
  if (!c) return undefined;
  const right = c.options[c.answer || 0];
  return { ask: c.ask, options: [right, ...c.options.filter((_, i) => i !== (c.answer || 0))], hint: c.hint };
};

const workedOf = (w, i) => ({
  title: w.title || `مثال ${i + 1}`,
  problem: w.problem,
  given: Array.isArray(w.given) ? w.given.join('، ') : w.given,
  required: w.required,
  steps: list(w.steps || w.solution).map((x) => ({ do: x.do || x.step, why: x.why })),
  answer: w.answer,
});

function topicOf(l) {
  const life = l.realWorld;
  return {
    n: 1,
    title: l.title,
    page: l.pages[0],
    learn: l.intro,
    idea: l.summary || l.conclusion || l.intro,
    examples: [],
    tip: typeof life === 'string' ? life : '',
    objectives: list(l.objectives),
    warmUp: list(l.warmUp).map((w) => ({ text: w.ask, answer: w.answer })),
    steps: list(l.steps).map((s) => ({ title: s.title, body: s.examTip ? `${s.body}\n${s.examTip}` : s.body, eg: s.example, mistake: s.mistake, check: checkOf(s.check) })),
    workedExamples: list(l.workedExamples).map(workedOf),
    realWorld: life && life.question ? life : undefined,
    guided: l.guided ? { text: 'تمارين لتثبيت الفكرة', steps: l.guided.map((g) => ({ ask: g.ask, options: g.options, hint: g.hint })) } : undefined,
    exitTicket: l.exitTicket ? { text: l.exitTicket.ask, expected: l.exitTicket.model } : undefined,
  };
}

function writtenQuestion(id, v, marks, pages) {
  const parts = list(v.parts);
  const named = parts.filter((p) => p.label && !/^الفرع /.test(p.label));
  const missing = named.filter((p) => !v.text.includes(p.label));
  return {
    id,
    type: 'self',
    kind: 'other',
    free: true,
    autoMatch: true, // الدرجة بنسبة تطابق الإجابة مع النموذج
    match: parts.map((p) => p.model || p.answer).join(' '),
    min: 1,
    points: marks,
    pageRef: clamp(v.source && v.source.page, pages),
    text: missing.length ? `${v.text}\n(${named.map((p) => p.label).join('، ')})` : v.text,
    ...(v.task ? { task: v.task } : {}),
    model: parts.map((p) => { const a = p.model || p.answer; return named.length ? `${p.label}: ${a}` : a; }).join('\n'),
    why: [...parts.map((p) => p.why).filter(Boolean), v.source && v.source.ref ? `المصدر: ${v.source.ref}` : ''].filter(Boolean).join('\n'),
  };
}

// تمارين الدرس المكتوبة داخله (اختيار، فراغ، صح وخطأ). التمارين الكتابية مكررة من ملف الاختبارات فلا تُعاد.
function exerciseQuestion(id, e, pages) {
  const base = { id, pageRef: clamp(e.page, pages), text: e.ask, points: e.marks || 1, why: e.solution, task: e.task };
  // خيار فارغ في البيانات لا يُعرض، ويبقى الجواب الصحيح في موضعه بعد الحذف.
  if (e.type === 'choice') {
    const options = e.options.filter((o) => String(o).trim());
    const answer = options.indexOf(e.options[e.answer]);
    return answer < 0 || options.length < 2 ? null : { ...base, type: 'mcq', options, answer };
  }
  if (e.type === 'blank') return { ...base, type: 'fill', answer: e.answer, accepted: list(e.accepted) };
  if (e.type === 'tf') return { ...base, type: 'tf', answer: e.answer };
  return null;
}

function extraQuestion(q, id) {
  const base = { id, pageRef: 1, text: q.text, why: q.why };
  if (q.type === 'written') return { ...base, type: 'self', kind: 'other', free: true, autoMatch: true, match: q.answers.join(' '), model: q.answers.join('\n'), min: 1, points: 2 };
  if (q.type === 'essay') return { ...base, type: 'self', kind: 'essay', free: true, model: q.model, min: 10, points: 10 };
  return { ...q, ...base, points: q.type === 'match' ? q.pairs.length : 1 };
}

// يحوّل كتاب الملفات الثلاثة (دروس، اختبارات، ملازم) إلى صيغة الشاشات.
// لكل وحدة اختبار واحد يضم كل نماذج أسئلتها، و«اختبار الباب» هو نفسه.
// secondFrom: أول صفحة من الفصل الدراسي الثاني، لكتاب لا تحمل دروسه رقم الفصل.
function buildBook({ id, subject, title, lessons, exams, notes, part = 1, secondFrom, allParts, topicChapters }) {
  // allParts: جزءا الكتاب في كتاب واحد. topicChapters: الدرس الذي له ملخص واختبار بلا خطوات (الأدب) يصير باباً.
  const semesterOf = (u) => u.semester || (secondFrom && u.pages[0] >= secondFrom ? 2 : (allParts ? u.part || 1 : part));
  const units = list(lessons.chapters).filter((u) => (u.part || 1) === part); // الجزء الثاني كتاب مستقل
  const order = (x) => (String(x.id).match(/\d+/g) || []).map(Number);
  let pool = lessons.lessons;
  if (topicChapters) {
    const partOfChapter = {};
    lessons.lessons.forEach((l) => { partOfChapter[order(l)[0]] = l.part || 1; });
    const have = new Set(lessons.lessons.map((l) => l.id));
    const noted = new Set(list(notes.summaries).map((x) => x.lessonId || x.id));
    const extraTopics = list(exams.tests).filter((t) => !have.has(t.topicId) && noted.has(t.topicId))
      .map((t) => ({ id: t.topicId, title: t.title, pages: t.pages, part: partOfChapter[order({ id: t.topicId })[0]] || 1, topicOnly: true }));
    pool = [...lessons.lessons, ...extraTopics].sort((a, b) => (order(a)[0] - order(b)[0]) || (order(a)[1] - order(b)[1]));
  }
  const items = units.length ? units : pool.filter((l) => allParts || (l.part || 1) === part).map((l) => ({ id: l.id, title: l.title, pages: l.pages, semester: l.semester, part: l.part, topicOnly: l.topicOnly }));
  const chapters = []; const questions = []; const monthlyExams = []; const chapterPool = {};
  items.forEach((u, n) => {
    const chId = `u${String(n + 1).padStart(2, '0')}`;
    const mine = lessons.lessons.filter((l) => (units.length ? l.id.split('-')[0] === u.id : l.id === u.id));
    let qs = [];
    if (exams.unitExams) {
      const ex = exams.unitExams.find((x) => x.unit === u.id);
      // الأسئلة الموضوعية المتنوعة أولاً (اختيار، صح وخطأ، فراغ، ربط، ترتيب) ثم الكتابية بترتيب مصادرها.
      const varied = list(ex && ex.varied).map((q, i) => ({ ...q, id: `${id}-${chId}-v${i + 1}`, points: q.type === 'match' ? q.pairs.length : 1, pageRef: u.pages[0] }));
      qs = list(ex && ex.questions).map((q, i) => ({
        id: `${id}-${chId}-q${i + 1}`, type: 'self', kind: 'other', free: true, autoMatch: true, match: q.answers.join(' '), min: 1,
        points: 2, pageRef: u.pages[0], text: q.text, model: q.answers.join('\n'), why: `المصدر: ${q.source}`,
      }));
      qs = [...varied, ...qs];
    } else {
      if (u.topicOnly) list(exams.tests).filter((t) => t.topicId === u.id).forEach((t) => t.slots.forEach((s) => s.variants.forEach((v, i) => qs.push(writtenQuestion(`${id}-${s.id}-v${i + 1}`, v, s.marks, u.pages)))));
      mine.forEach((l) => {
        list(l.exercises).forEach((e, i) => { const q = exerciseQuestion(`${id}-${l.id}-ex${i + 1}`, e, l.pages); if (q) qs.push(q); });
        list(exams.tests).filter((t) => t.topicId === l.id).forEach((t) => t.slots.forEach((s) => s.variants.forEach((v, i) => qs.push(writtenQuestion(`${id}-${s.id}-v${i + 1}`, v, s.marks, l.pages)))));
      });
    }
    questions.push(...qs);
    const sums = (u.topicOnly ? [u] : mine).map((l) => ({ l, s: summaryOf(l, list(notes.summaries).find((x) => (x.lessonId || x.id) === l.id), notes.tables) }));
    chapters.push({
      id: chId, semester: semesterOf(u), title: u.title, pages: u.pages,
      summary: {
        intro: sums.length ? sums[0].s.intro || (u.topicOnly ? u.title : '') : '',
        sections: sums.flatMap(({ l, s }) => s.sections.map((x) => ({ h: sums.length > 1 ? `${l.title} — ${x.h}` : x.h, body: x.body }))),
        definitions: sums.flatMap(({ s }) => s.definitions),
        tables: sums.flatMap(({ s }) => s.tables),
      },
      ...(mine.length || !u.topicOnly ? { lesson: { welcome: u.title, topics: mine.map((l, k) => ({ ...topicOf(l), n: k + 1 })) } } : {}),
    });
    const marks = qs.reduce((sum, q) => sum + q.points, 0);
    const exam = {
      id: `month-${id}-${chId}`, title: `اختبار ${u.title} (ص ${u.pages[0]}–${u.pages[1]})`, semester: semesterOf(u),
      durationMinutes: qs.length * 3, totalMarks: marks, passMark: Math.ceil(marks / 2), topics: [chId],
      forms: [{ key: 'A', title: '', questions: qs.map((q) => ({ ...q, topicId: chId })) }],
    };
    monthlyExams.push(exam);
    chapterPool[chId] = exam.forms[0].questions;
  });
  // اختبارات لا درس لها (مفردات وقراءة): اختبار قائم بعنوانه حتى لا تضيع أسئلته.
  const lessonIds = new Set(pool.map((l) => l.id));
  if (!exams.unitExams && part === 1) {
    // اختبار واحد لكل وحدة يجمع مفرداتها وقراءتها.
    const units = {};
    list(exams.tests).filter((t) => !lessonIds.has(t.topicId)).forEach((t) => { (units[t.unit || t.id] = units[t.unit || t.id] || []).push(t); });
    Object.entries(units).forEach(([unit, ts]) => {
      const pages = ts[0].pages || [1, 1];
      const qs = ts.flatMap((t) => t.slots.flatMap((s) => s.variants.map((v, i) => writtenQuestion(`${id}-${s.id}-v${i + 1}`, v, s.marks, t.pages || pages))));
      const marks = qs.reduce((sum, q) => sum + q.points, 0);
      monthlyExams.push({
        id: `month-${id}-unit-${unit}`, title: ts[0].unit ? `اختبار المفردات والقراءة (الوحدة ${unit})` : ts[0].title, semester: semesterOf({ pages }),
        durationMinutes: qs.length * 3, totalMarks: marks, passMark: Math.ceil(marks / 2), topics: [], forms: [{ key: 'A', title: '', questions: qs }],
      });
    });
  }
  // المطالعة والإنشاء (وفي الإنكليزي الإملاء أيضاً): اختبارات بعنوانها الخاص، بلا دروس ولا دمج مع القواعد.
  list(exams.extraExams).filter((x) => (x.part || 1) === part).forEach((x) => {
    const qs = x.items.map((q, i) => extraQuestion(q, `${id}-${x.id}-${i + 1}`));
    const marks = qs.reduce((sum, q) => sum + q.points, 0);
    monthlyExams.push({
      id: `month-${id}-${x.id}`, title: `اختبار ${x.title}`, semester: part, durationMinutes: x.items.length * 3,
      totalMarks: marks, passMark: Math.ceil(marks / 2), topics: [], forms: [{ key: 'A', title: '', questions: qs }],
    });
  });

  return { id, subject, title, chapters, questions, monthlyExams, chapterPool, keepWritten: true };
}

const M1_MORE = () => [
  ['m1is', 'التربية الإسلامية', 'القرآن الكريم والتربية الإسلامية', M1_IS_LESSONS, M1_IS_EXAMS, M1_IS_NOTES],
  ['m1co', 'الحاسوب', 'الحاسوب', M1_CO_LESSONS, M1_CO_EXAMS, M1_CO_NOTES],
  ['m1et', 'التربية الأخلاقية', 'التربية الأخلاقية', M1_ET_LESSONS, M1_ET_EXAMS, M1_ET_NOTES],
].flatMap(([id, subject, title, lessons, exams, notes]) => [1, 2].map((part) => buildBook({ id: `${id}${part}`, part, subject, title: `${title}: الجزء ${part === 1 ? 'الأول' : 'الثاني'}`, lessons, exams, notes })));

// الرابع الإعدادي فرعان. الكتب في مجلد واحد (data/books/h4)، وهذا السجل يحدد المشترك منها وخاصة كل فرع.
const H4_SHARED = () => [
  ...[1, 2].map((part) => buildBook({ id: `h4ar${part}`, part, subject: 'اللغة العربية', title: `اللغة العربية: الجزء ${part === 1 ? 'الأول' : 'الثاني'}`, lessons: H4_AR_LESSONS, exams: H4_AR_EXAMS, notes: H4_AR_NOTES })),
  buildBook({ id: 'h4en1', subject: 'اللغة الإنجليزية', title: 'English for Iraq: القواعد', lessons: H4_EN_LESSONS, exams: H4_EN_EXAMS, notes: H4_EN_NOTES }),
  buildBook({ id: 'h4is1', subject: 'التربية الإسلامية', title: 'القرآن الكريم والتربية الإسلامية', lessons: H4_IS_LESSONS, exams: H4_IS_EXAMS, notes: H4_IS_NOTES }),
  buildBook({ id: 'h4co1', subject: 'الحاسوب', title: 'الحاسوب', lessons: H4_CO_LESSONS, exams: H4_CO_EXAMS, notes: H4_CO_NOTES }),
  buildBook({ id: 'h4ba1', subject: 'جرائم البعث', title: 'جرائم نظام البعث', lessons: H4_BA_LESSONS, exams: H4_BA_EXAMS, notes: H4_BA_NOTES }),
];
// الأدبي: يبقى رمزه h4 حتى لا يفقد طلابه تقدمهم.
const H4_BOOKS = () => [
  ...H4_SHARED(),
  buildBook({ id: 'h4ma1', subject: 'الرياضيات', title: 'الرياضيات (الأدبي)', lessons: H4_MA_LESSONS, exams: H4_MA_EXAMS, notes: H4_MA_NOTES }),
  buildBook({ id: 'h4hi1', subject: 'التاريخ', title: 'تاريخ الحضارة', lessons: H4_HI_LESSONS, exams: H4_HI_EXAMS, notes: H4_HI_NOTES }),
  buildBook({ id: 'h4ge1', subject: 'الجغرافية', title: 'الجغرافية', lessons: H4_GE_LESSONS, exams: H4_GE_EXAMS, notes: H4_GE_NOTES }),
  buildBook({ id: 'h4so1', subject: 'علم الاجتماع', title: 'علم الاجتماع', lessons: H4_SO_LESSONS, exams: H4_SO_EXAMS, notes: H4_SO_NOTES }),
];
const H4_SCIENCE_BOOKS = () => [
  ...H4_SHARED(),
  buildBook({ id: 'h4sm1', subject: 'الرياضيات', title: 'الرياضيات (العلمي)', lessons: H4_SM_LESSONS, exams: H4_SM_EXAMS, notes: H4_SM_NOTES }),
  buildBook({ id: 'h4ph1', subject: 'الفيزياء', title: 'الفيزياء', lessons: H4_PH_LESSONS, exams: H4_PH_EXAMS, notes: H4_PH_NOTES }),
  buildBook({ id: 'h4ch1', subject: 'الكيمياء', title: 'الكيمياء', lessons: H4_CH_LESSONS, exams: H4_CH_EXAMS, notes: H4_CH_NOTES }),
  buildBook({ id: 'h4bi1', subject: 'الأحياء', title: 'الأحياء', lessons: H4_BI_LESSONS, exams: H4_BI_EXAMS, notes: H4_BI_NOTES }),
];

// الثاني المتوسط: العربي بجزأيه من الملفات الجديدة.
const M2_ARABIC = () => [1, 2].map((part) => buildBook({ id: `ar${part}`, part, subject: 'اللغة العربية', title: `اللغة العربية: الجزء ${part === 1 ? 'الأول' : 'الثاني'}`, lessons: M2_AR_LESSONS, exams: M2_AR_EXAMS, notes: M2_AR_NOTES, topicChapters: true }));

// رياضيات الثاني المتوسط: كتاب واحد من ملفات m2-math-*، ويدخله الجزء الثاني تلقائياً حين تُضاف دروسه (part: 2).
const M2_MATH = () => buildBook({ id: 'mth', subject: 'الرياضيات', title: 'الرياضيات', lessons: M2_MA_LESSONS, exams: M2_MA_EXAMS, notes: M2_MA_NOTES, allParts: true });

// الخامس الابتدائي: ملفات العربي الجديدة، بمعرّف الكتاب القديم.
const P5_ARABIC = () => buildBook({ id: 'p5-ar', subject: 'قواعد اللغة العربية', title: 'قواعد اللغة العربية', lessons: P5_AR_LESSONS, exams: P5_AR_EXAMS, notes: P5_AR_NOTES, secondFrom: 46 });

// رياضيات وإنكليزي الخامس من الملفات الجديدة، كل منهما كتاب واحد بفصلين.
const P5_MATHS = () => buildBook({ id: 'p5-math', subject: 'الرياضيات', title: 'الرياضيات', lessons: P5_MA_LESSONS, exams: P5_MA_EXAMS, notes: P5_MA_NOTES, allParts: true });
const P5_ENGLISH = () => buildBook({ id: 'p5-en', subject: 'اللغة الإنجليزية', title: 'اللغة الإنجليزية', lessons: P5_EN_LESSONS, exams: P5_EN_EXAMS, notes: P5_EN_NOTES, allParts: true });

// الثاني المتوسط: ملفات الفيزياء والإنكليزي والكيمياء الجديدة. تبقى معرّفات الكتب كما كانت.
const M2_PHY = () => buildBook({ id: 'phy', subject: 'الفيزياء', title: 'الفيزياء', lessons: M2_PH_LESSONS, exams: M2_PH_EXAMS, notes: M2_PH_NOTES, secondFrom: 45 });
const M2_CHEM = () => buildBook({ id: 'chem', subject: 'الكيمياء', title: 'الكيمياء', lessons: M2_CH_LESSONS, exams: M2_CH_EXAMS, notes: M2_CH_NOTES, secondFrom: 56 });
const M2_ENG = () => buildBook({ id: 'eng', subject: 'اللغة الإنجليزية', title: 'اللغة الإنجليزية: English for Iraq', lessons: M2_EN_LESSONS, exams: M2_EN_EXAMS, notes: M2_EN_NOTES, secondFrom: 47 });

// كتب حقيقية لكل صف تُضاف هنا. الصفوف التي ليس لها كتب حقيقية تعرض الكتب التجريبية.
// كتب m2 وp6 ملف واحد مكتفٍ بنفسه (الملخصات والدروس والأسئلة داخله) يستورد أدوات الأسئلة من '../qhelp' فقط.
// الاستثناءان: كتاب الحاسوب COMP يستورد m2-computer-summaries، وكتب p5 تستورد p5-<المادة>-summaries من مجلدها.
// كل صف دالة تُستدعى عند أول طلب لكتبه فقط: مع تفعيل Metro للاستيراد الكسول (metro.config.js الاختياري) لا تُنفَّذ وحدات كتب الصفوف
// الأخرى عند فتح التطبيق. بدونه السلوك نفسه تماماً.
const REAL_BOOKS = {
  h4: H4_BOOKS,
  m1: () => [1, 2].map((part) => buildBook({ id: `m1ar${part}`, part, subject: 'اللغة العربية', title: `اللغة العربية: الجزء ${part === 1 ? 'الأول' : 'الثاني'}`, lessons: M1_AR_LESSONS, exams: M1_AR_EXAMS, notes: M1_AR_NOTES })).concat(buildBook({ id: 'm1en1', subject: 'اللغة الإنجليزية', title: 'English for Iraq: القواعد', lessons: M1_EN_LESSONS, exams: M1_EN_EXAMS, notes: M1_EN_NOTES })).concat([1, 2].map((part) => buildBook({ id: `m1ch${part}`, part, subject: 'الكيمياء', title: `الكيمياء: الفصل الدراسي ${part === 1 ? 'الأول' : 'الثاني'}`, lessons: M1_CH_LESSONS, exams: M1_CH_EXAMS, notes: M1_CH_NOTES }))).concat(buildBook({ id: 'm1ph', subject: 'الفيزياء', title: 'الفيزياء', lessons: M1_PH_LESSONS, exams: M1_PH_EXAMS, notes: M1_PH_NOTES })).concat(buildBook({ id: 'm1ma', subject: 'الرياضيات', title: 'الرياضيات', lessons: M1_MA_LESSONS, exams: M1_MA_EXAMS, notes: M1_MA_NOTES })).concat([buildBook({ id: 'm1bi', subject: 'الأحياء', title: 'الأحياء', lessons: M1_BI_LESSONS, exams: M1_BI_EXAMS, notes: M1_BI_NOTES }), ...[1, 2].map((part) => buildBook({ id: `m1so${part}`, part, subject: 'الاجتماعيات', title: `الاجتماعيات: الجزء ${part === 1 ? 'الأول' : 'الثاني'}`, lessons: M1_SO_LESSONS, exams: M1_SO_EXAMS, notes: M1_SO_NOTES }))]).concat(M1_MORE()),
  m3: () => [buildBook({ id: 'm3is1', subject: 'التربية الإسلامية', title: 'القرآن الكريم والتربية الإسلامية', lessons: M3_IS_LESSONS, exams: M3_IS_EXAMS, notes: M3_IS_NOTES }), buildBook({ id: 'm3so1', subject: 'الاجتماعيات', title: 'الاجتماعيات', lessons: M3_SO_LESSONS, exams: M3_SO_EXAMS, notes: M3_SO_NOTES }), buildBook({ id: 'm3bi1', subject: 'الأحياء', title: 'الإنسان وصحته', lessons: M3_BI_LESSONS, exams: M3_BI_EXAMS, notes: M3_BI_NOTES }), buildBook({ id: 'm3ma1', subject: 'الرياضيات', title: 'الرياضيات', lessons: M3_MA_LESSONS, exams: M3_MA_EXAMS, notes: M3_MA_NOTES }), buildBook({ id: 'm3ph1', subject: 'الفيزياء', title: 'الفيزياء', lessons: M3_PH_LESSONS, exams: M3_PH_EXAMS, notes: M3_PH_NOTES }), buildBook({ id: 'm3ch1', subject: 'الكيمياء', title: 'الكيمياء', lessons: M3_CH_LESSONS, exams: M3_CH_EXAMS, notes: M3_CH_NOTES }), buildBook({ id: 'm3ar1', subject: 'اللغة العربية', title: 'اللغة العربية: الجزء الأول', lessons: M3_AR_LESSONS, exams: M3_AR_EXAMS, notes: M3_AR_NOTES }), buildBook({ id: 'm3en1', subject: 'اللغة الإنجليزية', title: 'English for Iraq: القواعد', lessons: M3_EN_LESSONS, exams: M3_EN_EXAMS, notes: M3_EN_NOTES })],
  h4s: H4_SCIENCE_BOOKS,
  m2: () => [...M2_ARABIC(), ISL, BIO, SOC, M2_PHY(), M2_MATH(), M2_ENG(), ETH, COMP, M2_CHEM()],
  p5: () => [P5_SOC, P5_ISL, P5_MATHS(), P5_SCI, P5_ARABIC(), P5_ENGLISH()],
  p6: () => [P6_SOC, P6_ISL, P6_MATH, P6_MATHEX, P6_SCI, P6_AR, P6_EN],
};

// الأسئلة الكتابية القصيرة (الإكمال والإجابات القصيرة) تتحول إلى «تركيب»: جملة مفرّقة أو حروف أو أرقام يركّبها الطالب.
// تُحوَّل مرة واحدة لكل صف وتُخزَّن، فتبقى المعرّفات والكائنات ثابتة. الإجابات الطويلة تبقى كما هي.
const CONVERTED = {};
export const getBooks = (gradeId) => {
  if (!CONVERTED[gradeId]) {
    CONVERTED[gradeId] = (REAL_BOOKS[gradeId] ? REAL_BOOKS[gradeId]() : SAMPLE_BOOKS).map((b) => (b.keepWritten ? b : { ...b, questions: convertWritten(b.questions).questions }));
  }
  return CONVERTED[gradeId];
};
export const isSampleContent = (gradeId) => !REAL_BOOKS[gradeId];

const inPages = (q, [from, to]) => q.pageRef >= from && q.pageRef <= to;

// اختبار صفحات باب واحد.
export function chapterExam(gradeId, book, ch) {
  return {
    id: `${gradeId}-${book.id}-${ch.id}`, title: `اختبار ${book.subject ? '' : `${book.title}: `}${ch.title}`, kind: 'pages', semester: ch.semester, subject: book.subject || book.title, bookTitle: book.title,
    // كتاب له اختبار قواعد موحد للوحدة: زر «اختبار الباب» لا يعرض غير القواعد.
    questions: book.chapterPool ? (book.chapterPool[ch.id] || []) : book.questions.filter((q) => inPages(q, ch.pages)),
  };
}

// الامتحانات الشهرية المؤلَّفة يدوياً في ملف الكتاب (book.monthlyExams): امتحان واحد لكل نموذج (A وB وC...).
// تُوسَم كل مسألة بعنوان الباب الذي تقيسه (chapterTitle) فيظهر في تقرير النتيجة أداء الطالب في كل موضوع.
export function monthlyExamsOf(gradeId, book) {
  const out = [];
  (book.monthlyExams || []).forEach((m) => m.forms.forEach((f) => {
    out.push({
      id: `${gradeId}-${book.id}-${m.id}-${f.key}`, title: f.title ? `${m.title} • ${f.title}` : m.title, kind: 'monthly', semester: m.semester, subject: book.subject || book.title, bookTitle: book.title,
      durationMinutes: m.durationMinutes, totalMarks: m.totalMarks, passMark: m.passMark, topics: m.topics,
      questions: f.questions.map((q) => { const c = book.chapters.find((x) => x.id === q.topicId); return { ...q, chapterTitle: c ? c.title : '' }; }),
    });
  }));
  return out;
}

// اختبار الفصل الدراسي الكامل للكتاب.
export function semesterExam(gradeId, book, semester) {
  const chs = book.chapters.filter((c) => c.semester === semester);
  return {
    id: `${gradeId}-${book.id}-sem${semester}`, title: `اختبار ${book.title}: الفصل ${semester === 1 ? 'الأول' : 'الثاني'} الشامل`, kind: 'semester', semester, subject: book.subject || book.title, bookTitle: book.title,
    questions: book.questions.filter((q) => chs.some((c) => inPages(q, c.pages))),
  };
}
