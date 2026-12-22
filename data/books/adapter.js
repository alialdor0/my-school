// يحوّل كتب الصيغة الجديدة (ثلاثة ملفات: دروس، اختبارات، ملازم) إلى صيغة الكتاب التي تقرؤها الشاشات.
// كل درس في الملف يصير باباً في التطبيق (نطاق صفحاته لا يتداخل مع غيره)، وكل صيغة سؤال تصير سؤالاً كتابياً
// يقيّم الطالب نفسه فيه بعد رؤية الإجابة (free)، لأن إجابات الامتحان متعددة الفروع ولا تصلح للتصحيح الحرفي.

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
    steps: list(l.steps).map((s) => ({ title: s.title, body: s.body, eg: s.example, mistake: s.mistake, check: checkOf(s.check) })),
    workedExamples: list(l.workedExamples).map(workedOf),
    realWorld: life && life.question ? life : undefined,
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
  if (e.type === 'choice') return { ...base, type: 'mcq', options: e.options, answer: e.answer };
  if (e.type === 'blank') return { ...base, type: 'fill', answer: e.answer, accepted: list(e.accepted) };
  if (e.type === 'tf') return { ...base, type: 'tf', answer: e.answer };
  return null;
}

const KEYS = ['A', 'B', 'C'];

export function buildBook({ id, subject, title, lessons, exams, notes }) {
  const units = list(lessons.chapters);
  const unitOf = (l) => units.find((u) => u.id === l.id.split('-')[0]);
  const tests = list(exams.tests);
  const chapters = lessons.lessons.map((l) => {
    const note = list(notes.summaries).find((s) => (s.lessonId || s.id) === l.id);
    return {
      id: l.id, semester: l.part || lessons.part || 1, title: l.title, pages: l.pages,
      summary: summaryOf(l, note, notes.tables),
      lesson: { welcome: l.intro, topics: [topicOf(l)] },
    };
  });
  const bank = {}; // "topic/slot/key" ← السؤال
  const questions = [];
  lessons.lessons.forEach((l) => {
    list(l.exercises).forEach((e, i) => { const q = exerciseQuestion(`${id}-${l.id}-ex${i + 1}`, e, l.pages); if (q) questions.push(q); });
    tests.filter((t) => t.topicId === l.id).forEach((t) => t.slots.forEach((s) => s.variants.forEach((v, i) => {
      const q = writtenQuestion(`${id}-${s.id}-v${i + 1}`, v, s.marks, l.pages);
      bank[`${s.id}/${v.key}`] = q;
      questions.push(q);
    })));
  });

  const exam = (monthId, monthTitle, topics, forms) => {
    const marks = forms[0].reduce((n, q) => n + q.points, 0);
    return {
      id: monthId, title: monthTitle, semester: 1, durationMinutes: 30, totalMarks: marks, passMark: Math.ceil(marks / 2), topics,
      forms: forms.map((qs, i) => ({
        key: KEYS[i], title: `النموذج ${['الأول', 'الثاني', 'الثالث'][i]}`,
        questions: qs.map((q) => ({ ...q, id: `${q.id}-${monthId}${KEYS[i]}` })),
      })),
    };
  };

  let monthlyExams = [];
  if (units.length) {
    // امتحان لكل وحدة: سؤال واحد من كل درس، وثلاثة نماذج.
    monthlyExams = units.map((u) => {
      const mine = lessons.lessons.filter((l) => unitOf(l) === u);
      const forms = [0, 1, 2].map((r) => mine.map((l) => {
        const t = tests.find((x) => x.topicId === l.id);
        if (!t) return null;
        const s = t.slots[r % t.slots.length];
        const v = s.variants[r % s.variants.length];
        return { ...bank[`${s.id}/${v.key}`], topicId: l.id };
      }).filter(Boolean));
      return exam(`month-${u.id}`, `امتحان ${u.title}`, mine.map((l) => l.id), forms);
    });
  } else {
    // بلا وحدات: نماذج كل اختبار كما هي في ملفه.
    monthlyExams = tests.filter((t) => list(t.models).length).map((t) => exam(
      `month-${t.topicId}`, `امتحان ${t.title}`, [t.topicId],
      t.models.slice(0, 3).map((m) => t.slots.map((s) => ({ ...bank[`${s.id}/${m.pick[s.id]}`], topicId: t.topicId }))),
    ));
  }

  // keepWritten: لا تُحوَّل أسئلة هذا الكتاب الكتابية إلى «تركيب».
  return { id, subject, title, chapters, questions, monthlyExams, keepWritten: true };
}
