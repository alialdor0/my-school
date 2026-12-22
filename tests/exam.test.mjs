import test from 'node:test';
import assert from 'node:assert/strict';
import { gradeQuestion, gradeExam, isComplete, correctText, isFixed, withFixed } from '../utils/exam.js';
import { copyAccuracy, isLatin } from '../utils/arabic.js';
import { OFFICIAL_KINDS, isOfficialExam, isOfficialKind, countsInAverage } from '../utils/examPolicy.js';

const fill = (answer, accepted = []) => ({ id: 'f', type: 'fill', text: 'x', answer, accepted });

test('التشكيل والهمزات لا تؤثران في إجابة الإكمال', () => {
  assert.equal(gradeQuestion(fill('أُحِبُّ'), 'احب'), 1);
  assert.equal(gradeQuestion(fill('إسلام'), 'اسلام'), 1);
  assert.equal(gradeQuestion(fill('آمن'), 'امن'), 1);
  assert.equal(gradeQuestion(fill('كتاب'), 'قلم'), 0);
});

test('الأرقام العربية واللاتينية متكافئة، ومعها علامة الناقص', () => {
  assert.equal(gradeQuestion(fill('15'), '١٥'), 1);
  assert.equal(gradeQuestion(fill('-3'), '−٣'), 1);
  assert.equal(gradeQuestion(fill('2.5'), '٢٫٥'), 1);
  assert.equal(gradeQuestion(fill('12 345'), '12345'), 1);
});

test('الإجابات البديلة المقبولة', () => {
  const q = fill('البصرة', ['بصرة', 'البصره']);
  assert.equal(gradeQuestion(q, 'بصرة'), 1);
  assert.equal(gradeQuestion(q, 'البصره'), 1);
  assert.equal(gradeQuestion(q, 'بغداد'), 0);
});

test('الإجابة الإنجليزية: لا فرق بين الحروف الكبيرة والصغيرة ولا بين أنواع الفاصلة العليا', () => {
  assert.equal(gradeQuestion(fill("weren't"), 'WEREN’T'), 1);
  assert.equal(gradeQuestion(fill('Swimming'), 'swimming'), 1);
  assert.ok(isLatin('This is a book.') && !isLatin('هذا كتاب'));
});

test('الاختيار من متعدد وصح وخطأ', () => {
  assert.equal(gradeQuestion({ type: 'mcq', options: ['a', 'b'], answer: 1 }, 1), 1);
  assert.equal(gradeQuestion({ type: 'mcq', options: ['a', 'b'], answer: 1 }, 0), 0);
  assert.equal(gradeQuestion({ type: 'tf', answer: false }, false), 1);
  assert.equal(gradeQuestion({ type: 'tf', answer: false }, true), 0);
});

test('الوصل جزئي، والترتيب كامل أو لا شيء', () => {
  const m = { type: 'match', pairs: [['أ', '1'], ['ب', '2'], ['ج', '3'], ['د', '4']] };
  assert.equal(gradeQuestion(m, [0, 1, 3, 2]), 0.5);
  assert.equal(gradeQuestion(m, [0, 1, 2, 3]), 1);
  const o = { type: 'order', items: ['x', 'y', 'z'] };
  assert.equal(gradeQuestion(o, [0, 1, 2]), 1);
  assert.equal(gradeQuestion(o, [1, 0, 2]), 0);
});

test('السؤال الكتابي self: يُصحَّح تلقائياً عند الإرسال، ويكتمل بعده فقط', () => {
  const q = { type: 'self', model: 'الفعل ما دل على حدث في زمن', text: 't' };
  assert.equal(gradeQuestion(q, { text: 'x', shown: false, rate: 1 }), 0);       // لم يرسل بعد
  assert.equal(gradeQuestion(q, { shown: true, rate: 0.5 }), 0.5);
  assert.equal(isComplete(q, { text: q.model }), false);
  assert.equal(isComplete(q, { text: q.model, submitted: true, shown: true, rate: 1 }), true);
  assert.equal(isComplete(q, { text: 'x', submitted: true, shown: true, rate: 0 }), true);
  assert.ok(copyAccuracy(q.model, q.model) === 1);
});

test('tfx: الحكم وحده يأخذ الدرجة', () => {
  const q = { type: 'tfx', answer: false, fix: 'الصواب' };
  assert.equal(gradeQuestion(q, { v: false }), 1);
  assert.equal(gradeQuestion(q, { v: true }), 0);
  assert.equal(gradeQuestion({ type: 'tfx', answer: true, fix: '' }, { v: true }), 1);
});

test('السؤال المستبعد يأخذ درجته كاملة، والتصحيح بعد النتيجة يعيد الحساب', () => {
  const q1 = { id: 'a', type: 'tf', answer: true, points: 2 }; const q2 = { id: 'b', type: 'tf', answer: true, points: 2 };
  const r = gradeExam({ questions: [q1, q2] }, { a: false, b: false, __excl: { a: true } });
  assert.equal(r.percent, 50);
  assert.equal(r.details[0].excluded, true);
  assert.equal(isFixed(q2, false), false);
  assert.equal(isFixed(q2, true), true);
  assert.equal(withFixed(r, ['b']).percent, 100);
});

test('pick: تُحسب أفضل (ن) إجابات فقط', () => {
  const q = { type: 'pick', need: 2, items: [
    { id: 'p1', type: 'tf', answer: true }, { id: 'p2', type: 'tf', answer: true }, { id: 'p3', type: 'tf', answer: true },
  ], points: 2 };
  assert.equal(gradeQuestion(q, { p1: true, p2: true, p3: false }), 1);
  assert.equal(gradeQuestion(q, { p1: true, p2: false, p3: false }), 0.5);
  assert.equal(gradeQuestion(q, {}), 0);
});

test('النسبة النهائية تراعي نقاط كل سؤال', () => {
  const exam = { questions: [
    { id: 'a', type: 'tf', answer: true, points: 1 },
    { id: 'b', type: 'tf', answer: true, points: 3 },
  ] };
  assert.equal(gradeExam(exam, { a: true, b: false }).percent, 25);
  assert.equal(gradeExam(exam, { a: false, b: true }).percent, 75);
  assert.equal(gradeExam(exam, { a: true, b: true }).percent, 100);
  assert.equal(gradeExam({ questions: [] }, {}).percent, 0);
});

test('الاختبار الشفهي: تقييم ولي الأمر يحدد الدرجة لأي نوع', () => {
  assert.equal(gradeQuestion({ type: 'mcq', options: ['a', 'b'], answer: 0 }, { oral: true, rate: 0.5 }), 0.5);
  assert.equal(gradeQuestion({ type: 'self', model: 'm' }, { oral: true, rate: 1 }), 1);
});

test('correctText يعرض الإجابة الصحيحة لكل نوع', () => {
  assert.equal(correctText({ type: 'tf', answer: true }), 'صح');
  assert.equal(correctText({ type: 'mcq', options: ['a', 'b'], answer: 1 }), 'b');
  assert.equal(correctText({ type: 'tfx', answer: false, fix: 'ص' }), 'خطأ');
});

test('سياسة الاختبار الرسمي موحدة', () => {
  assert.deepEqual([...OFFICIAL_KINDS].sort(), ['ministerial', 'pages', 'semester']);
  assert.ok(isOfficialKind('ministerial') && !isOfficialKind('custom') && !isOfficialKind('oral'));
  assert.ok(isOfficialExam({ kind: 'pages' }) && !isOfficialExam(null));
  assert.ok(countsInAverage({ kind: 'semester' }) && !countsInAverage({ kind: 'ministerial' }) && !countsInAverage({ kind: 'review' }));
});
