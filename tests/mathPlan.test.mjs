import test from 'node:test';
import assert from 'node:assert/strict';
import { getBooks } from '../data/books/index.js';
import { getExams } from '../data/exams.js';
import { lookupQ } from '../utils/qindex.js';
import { gradeQuestion } from '../utils/exam.js';

const mth = () => getBooks('m2').find((b) => b.id === 'mth');
const ch1 = () => mth().chapters.filter((c) => c.id.startsWith('c1-'));

test('الفصل 1: سلسلة التعلم الكاملة في كل درس (مقدمة وأهداف وتسخين وخطوات وأمثلة محلولة وتقويم ختامي)', () => {
  assert.equal(ch1().length, 5);
  ch1().forEach((c) => {
    const t = c.lesson.topics[0];
    assert.ok(t.intro && t.intro.topic && t.intro.relation && t.intro.willLearn && t.intro.example, `${c.id}: مقدمة`);
    assert.ok(t.objectives.length >= 4 && t.objectives.every((o) => /^ي/.test(o)), `${c.id}: أهداف قابلة للقياس`);
    assert.ok(t.warmUp.length >= 2 && t.warmUp.every((w) => w.text && w.answer && w.purpose && w.review), `${c.id}: تسخين`);
    assert.ok(t.steps.length >= 4, `${c.id}: خطوات`);
    t.steps.forEach((s) => { assert.ok(s.stepId && s.body && s.eg && s.mistake && s.check && s.check.options.length >= 3 && s.practiceAfter.length >= 1, `${s.stepId}: حقول الخطوة`); });
    assert.ok(t.workedExamples.length >= 3, `${c.id}: أمثلة محلولة`);
    t.workedExamples.forEach((w) => { assert.ok(w.problem && w.given && w.required && w.answer && w.check && w.steps.length >= 2 && w.steps.every((x) => x.do && x.why), `${c.id}: مثال محلول مع سبب كل خطوة`); });
    assert.ok(t.guided.steps.length >= 4 && t.guided.steps.every((x) => x.ask && x.options.length >= 3 && x.hint), `${c.id}: تدريب موجّه`);
    assert.ok(t.realWorld.question && t.realWorld.solution && t.exitTicket.text && t.exitTicket.expected, `${c.id}: تطبيق حياتي وتقويم ختامي`);
    assert.ok(c.teacherNotes && c.teacherNotes.reviewStatus === 'draft', `${c.id}: حالة المراجعة صريحة`);
    assert.ok(c.requiredCoverage.length >= 4 && c.remediation && c.reviewSchedule.length >= 3 && c.learningPath.length >= 6, `${c.id}: إتقان وعلاج ومراجعة`);
  });
});

test('الفصل 1: كل سؤال يحمل مصدره وتغطيته وحله وردوده، وروابط الخطوات صحيحة', () => {
  const b = mth(); const qs = b.questions.filter((q) => /^mth-c1-/.test(q.id));
  assert.ok(qs.length >= 60);
  const stepIds = new Set(ch1().flatMap((c) => c.lesson.topics[0].steps.map((s) => s.stepId)));
  qs.forEach((q) => {
    assert.ok(q.topicId && q.coverage.length && ['easy', 'medium', 'hard'].includes(q.level) && q.skill, `${q.id}: بيانات التغطية`);
    assert.ok(q.source && q.source.curriculum === 'المنهج العراقي' && q.source.pages.length && q.source.questionStyle, `${q.id}: المصدر`);
    assert.ok(q.solution && q.solution.answer && q.solution.steps.length && q.solution.explanation && q.solution.commonMistake, `${q.id}: الحل`);
    assert.ok(q.feedback && q.feedback.correct && q.feedback.incorrect && q.feedback.reviewLessonId === q.topicId, `${q.id}: رد الفعل`);
    assert.ok(q.hints && q.hints.length >= 1, `${q.id}: تلميحات`);
    (q.misconceptions || []).forEach((m) => { assert.ok(m.answer && m.label && m.feedback && stepIds.has(m.stepId), `${q.id}: تصور خاطئ مرتبط بخطوة`); });
    if (q.type === 'fill' || q.type === 'assemble') assert.ok(q.answer, `${q.id}: إجابة`);
  });
  ch1().forEach((c) => c.lesson.topics[0].steps.forEach((s) => s.practiceAfter.forEach((id) => assert.ok(qs.some((q) => q.id === id), `${s.stepId}: تدريب بعد الخطوة ${id}`))));
  ch1().forEach((c) => c.requiredCoverage.forEach((cov) => assert.ok(qs.some((q) => q.topicId === c.id && q.coverage.includes(cov)), `${c.id}: لا سؤال يغطي «${cov}»`)));
});

test('أسئلة الإكمال في الامتحان الشهري تقبل الصيغ المكافئة الصحيحة وترفع الخاطئة', () => {
  const q = mth().monthlyExams[0].forms[0].questions.find((x) => x.id === 'mth-month-01-a-q10');
  assert.equal(q.type, 'fill');
  ['7.1 × 10⁻³', '7.1*10^-3', '7.1×10⁻³', '7.1 x 10^-3'].forEach((a) => assert.ok(gradeQuestion(q, a), a));
  assert.ok(!gradeQuestion(q, '7.1 × 10³'));
  assert.ok(!gradeQuestion(q, '71 × 10⁻⁴'));
  const f = mth().monthlyExams[0].forms[0].questions.find((x) => x.id === 'mth-month-01-a-q09');
  assert.ok(gradeQuestion(f, '2/3') && !gradeQuestion(f, '4/6') && !gradeQuestion(f, '5/6'));
});

test('الامتحان الشهري الأول: ثلاثة نماذج مؤلَّفة، 20 درجة لكل نموذج، وتوزيع الدرجات حسب الموضوع', () => {
  const m = mth().monthlyExams; assert.equal(m.length, 1);
  const ex = m[0]; assert.equal(ex.id, 'mth-month-01'); assert.deepEqual(ex.topics, ['c1-1', 'c1-2', 'c1-3']);
  assert.equal(ex.totalMarks, 20); assert.equal(ex.passMark, 10); assert.equal(ex.forms.length, 3);
  const all = new Set();
  ex.forms.forEach((f) => {
    assert.equal(f.questions.length, 12, f.id);
    assert.equal(f.questions.reduce((a, q) => a + q.marks, 0), 20, `${f.id}: مجموع الدرجات`);
    const by = {}; f.questions.forEach((q) => { by[q.topicId] = (by[q.topicId] || 0) + q.marks; });
    assert.deepEqual(by, { 'c1-1': 8, 'c1-2': 6, 'c1-3': 6 }, `${f.id}: الدرجات حسب الموضوع`);
    const types = f.questions.reduce((a, q) => { a[q.type] = (a[q.type] || 0) + 1; return a; }, {});
    assert.deepEqual(types, { mcq: 6, tfx: 2, fill: 3, self: 1 }, `${f.id}: أنواع الأسئلة`);
    f.questions.forEach((q) => {
      assert.ok(/^mth-month-01-[abc]-q\d{2}$/.test(q.id) && !all.has(q.id), q.id); all.add(q.id);
      assert.equal(q.points, q.marks); assert.ok(q.task && q.solution && q.feedback && q.coverage.length && q.source.questionStyle, q.id);
      if (q.type === 'self') assert.equal(q.rubric.reduce((a, r) => a + r.marks, 0), q.marks, `${q.id}: سلّم التصحيح`);
    });
  });
  // النماذج لا تتكرر أسئلتها
  const texts = ex.forms.flatMap((f) => f.questions.map((q) => q.text)); assert.equal(new Set(texts).size, texts.length);
});

test('الامتحانات الشهرية تظهر في قائمة الاختبارات، وأسئلتها قابلة للفهرسة لمركز الأخطاء دون دخولها في أسئلة الأبواب', () => {
  const list = getExams('m2').filter((e) => e.kind === 'monthly' && e.id.startsWith('m2-mth-'));
  assert.equal(list.length, 3);
  list.forEach((e) => {
    assert.ok(/^m2-mth-mth-month-01-[abc]$/.test(e.id) && e.durationMinutes === 45 && e.totalMarks === 20 && e.questions.length === 12);
    assert.ok(e.questions.every((q) => q.chapterTitle && /\(ص \d+–\d+\)$/.test(q.chapterTitle)), 'تقرير الموضوع');
  });
  const q = list[0].questions[0];
  assert.ok(lookupQ('m2', q.id) && lookupQ('m2', q.id).ch.id === q.topicId);
  const ch = mth().chapters.find((c) => c.id === 'c1-1');
  assert.ok(!getExams('m2').find((e) => e.id === 'm2-mth-c1-1').questions.some((x) => /month/.test(x.id)), 'لا تدخل أسئلة الامتحان في اختبار الباب');
  assert.ok(ch);
});

test('كتالوج أدوات الرياضيات: كل أداة مستعملة معرّفة، ولا أداة كاشفة للحل في الامتحان', () => {
  const b = mth(); const ids = new Set(b.toolsCatalog.map((t) => t.id));
  assert.ok(b.toolsCatalog.every((t) => t.title && t.purpose && t.howTo.length && t.availableIn.length && typeof t.allowedInExam === 'boolean'));
  b.chapters.forEach((c) => c.tools.forEach((t) => assert.ok(ids.has(t), `${c.id}: أداة غير معرّفة ${t}`)));
  b.monthlyExams.forEach((ex) => ex.toolsPolicy.allowed.forEach((t) => assert.ok(b.toolsCatalog.find((x) => x.id === t).allowedInExam)));
});
