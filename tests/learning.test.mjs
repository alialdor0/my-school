import test from 'node:test';
import assert from 'node:assert/strict';
import { writingHintStep } from '../utils/hints.js';
import { feedbackLine } from '../utils/biboSays.js';
import { improvementPlan } from '../utils/biboPlan.js';
import { MODE_INFO, modeLine, modeOf, modeSummary } from '../utils/examModes.js';
import { INTERVAL_DAYS, SESSION_SIZE, applyDetails, dueIds, dueLabel, sessionIds } from '../utils/errors.js';

const MODEL = 'الماء مادة سائلة لا لون لها';

test('تلميحات الكتابة متدرجة: أين أبحث ثم الحرف ثم الكلمة', () => {
  const q = { pageRef: 12 };
  const s0 = writingHintStep(q, '', MODEL, 0);
  assert.equal(s0.kind, 'where'); assert.match(s0.line, /صفحة 12/); assert.equal(s0.text, undefined);
  const s1 = writingHintStep(q, '', MODEL, 1);
  assert.equal(s1.kind, 'letter'); assert.match(s1.line, /«ا».*5 حروف/);
  const s2 = writingHintStep(q, '', MODEL, 2);
  assert.equal(s2.kind, 'word'); assert.equal(s2.word, 'الماء'); assert.equal(s2.text, 'الماء ');
  assert.equal(writingHintStep(q, 'الماء مادة سائلة لا لون لها', MODEL, 3), null);
});

test('بلا رقم صفحة: يبدأ بالحرف مباشرة، ولا يكشف الكلمة في أول تلميح', () => {
  const q = {};
  assert.equal(writingHintStep(q, '', MODEL, 0).kind, 'letter');
  assert.equal(writingHintStep(q, '', MODEL, 1).kind, 'word');
  assert.equal(writingHintStep(q, 'الماء ', MODEL, 1).word, 'مادة');
});

test('رسالة بيبو تربط الخطأ بسببه وبالخطوة التالية', () => {
  const bad = feedbackLine({ ok: false, seed: 'q1', chosen: 'ب', correct: 'ج', why: 'لأن كذا وكذا.', pageRef: 40, chapter: 'الباب الثاني' });
  assert.match(bad, /اخترت «ب» والصحيح «ج»/);
  assert.match(bad, /السبب: لأن كذا/);
  assert.match(bad, /راجع صفحة 40 \(الباب الثاني\)/);
  assert.match(feedbackLine({ ok: false, seed: 'q', correct: 'ج', answered: false }), /لم تُجب/);
  assert.match(feedbackLine({ ok: false, seed: 'q', correct: 'ج' }), /اقرأ الشرح/);
  assert.ok(feedbackLine({ ok: true, seed: 'q1' }).length > 5);
  assert.match(feedbackLine({ ok: true, seed: 'q1', helps: 2 }), /استعنت بي/);
  assert.ok(feedbackLine({ ok: false, seed: 'q', chosen: 'ط'.repeat(200), correct: 'ج' }).length < 260);
});

test('خطة بيبو بعد الاختبار تدور حول الخطوة التالية', () => {
  const low = improvementPlan({ percent: 30, wrongCount: 7, weakTitle: 'الباب الأول', canRescue: true });
  assert.equal(low.main.action, 'rescue');
  assert.deepEqual(low.steps.map((s) => s.action), ['errors', 'chapter', null]);
  const mid = improvementPlan({ percent: 60, wrongCount: 3, weakTitle: '', canRescue: false });
  assert.equal(mid.main.action, 'errors'); assert.match(mid.main.title, /\(3\)/);
  assert.equal(mid.steps.length, 2);
  const top = improvementPlan({ percent: 100, wrongCount: 0, weakTitle: '', canRescue: false });
  assert.equal(top.main.action, 'exit'); assert.equal(top.steps[0].action, 'exit');
  assert.ok(improvementPlan({ percent: 80, wrongCount: 1 }).say.includes('أحسنت'));
  assert.ok(improvementPlan({ percent: 10, wrongCount: 9 }).steps.length <= 3);
});

test('الفرق بين التدريب والاختبار الموقّت', () => {
  assert.equal(modeOf({ minutes: 30 }), 'timed'); assert.equal(modeOf({}), 'training'); assert.equal(modeOf(null), 'training');
  assert.match(modeLine({ minutes: 30 }), /بيبو صامت/);
  assert.match(modeLine({}), /بيبو يساعدك/);
  assert.match(modeSummary(), /تدريب.*موقّت/);
  assert.equal(MODE_INFO.training.points.length, 3);
});

const t0 = '2026-11-25T10:00:00.000Z';
const day = (n) => new Date(new Date(t0).getTime() + n * 86400000).toISOString();

test('تكرار متباعد: الخطأ مستحق فوراً، ثم سلّم متباعد حتى الإتقان', () => {
  const q = { id: 'a' };
  let { errors } = applyDetails({}, [{ q, fraction: 0 }], t0);
  assert.equal(errors.a.due, t0);
  let at = 0;
  INTERVAL_DAYS.forEach((d, i) => {
    ({ errors } = applyDetails(errors, [{ q, fraction: 1 }], day(at)));
    assert.equal(errors.a.r, i + 1); assert.equal(errors.a.m, false);
    assert.equal(errors.a.due, day(at + d));
    // الإجابة قبل الموعد لا تقدّم السؤال
    assert.equal(applyDetails(errors, [{ q, fraction: 1 }], day(at)).errors.a.r, i + 1);
    at += d;
  });
  assert.equal(dueLabel(errors.a, day(at - 2)), 'بعد يومين');
  ({ errors } = applyDetails(errors, [{ q, fraction: 1 }], day(at)));
  assert.equal(errors.a.m, true);
  assert.deepEqual(dueIds(errors, day(at + 90)), []);
});

test('جلسة قصيرة: الأقدم موعداً أولاً وبحد أقصى', () => {
  const errors = {};
  for (let i = 0; i < 9; i += 1) errors[`q${i}`] = { w: 1, r: 0, m: false, first: day(-9 + i), due: day(-9 + i) };
  errors.late = { w: 1, r: 1, m: false, first: day(-1), due: day(3) };
  errors.old = { w: 2, r: 0, m: false, first: day(-20) };            // بلا موعد: مستحق
  const ids = sessionIds(errors, t0);
  assert.equal(ids.length, SESSION_SIZE);
  assert.equal(ids[0], 'old');
  assert.ok(!ids.includes('late'));
  assert.equal(dueLabel({ due: day(1) }, t0), 'غداً');
  assert.equal(dueLabel({ due: day(5) }, t0), 'بعد 5 أيام');
  assert.equal(dueLabel({}, t0), 'اليوم');
});

test('خطة بيبو: الدرس خطوة رئيسية عند النتيجة الضعيفة فقط', () => {
  const weak = improvementPlan({ percent: 40, wrongCount: 6, weakTitle: 'ب', canRescue: true, lessonTitle: 'الأعداد الكبيرة' });
  assert.equal(weak.main.action, 'lesson'); assert.match(weak.main.title, /الأعداد الكبيرة.*خطوة بخطوة/);
  assert.equal(weak.steps[0].action, 'lesson'); assert.ok(weak.steps.length <= 3); assert.match(weak.say, /شرحاً من البداية/);
  const mid = improvementPlan({ percent: 70, wrongCount: 3, lessonTitle: 'الأعداد الكبيرة' });
  assert.equal(mid.main.action, 'errors'); assert.ok(!mid.steps.some((s) => s.action === 'lesson'));
  assert.equal(improvementPlan({ percent: 20, wrongCount: 8, canRescue: true }).main.action, 'rescue');   // بلا درس: كما كان
  assert.equal(improvementPlan({ percent: 20, wrongCount: 0, lessonTitle: 'x' }).main.action, 'exit');     // بلا أخطاء لا داعي للدرس
});
