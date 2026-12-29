import test from 'node:test';
import assert from 'node:assert/strict';
import { checkAssemble, convertWritten, guideFeedback, guideInstruction, lockedIds, makeAssemble, pickedTexts, shuffleStable, toAssemble } from '../utils/assemble.js';
import { eliminatedFor, helpLines, helpSteps, revealedFor } from '../utils/biboHelp.js';
import { answerText, correctText, gradeExam, gradeQuestion, isAnswered } from '../utils/exam.js';

const idsFor = (q, texts) => { const used = new Set(); return texts.map((t) => { const p = q.pool.find((x) => x.t === t && !used.has(x.id)); used.add(p.id); return p.id; }); };

test('الإكمال الرقمي يصير تركيب أرقام مع أرقام زائدة', () => {
  const q = toAssemble({ id: 'a', type: 'fill', text: '1 مليار = ___ مليون', answer: '1000', pageRef: 8 });
  assert.equal(q.type, 'assemble'); assert.equal(q.mode, 'digits');
  assert.deepEqual(q.parts, ['1', '0', '0', '0']);
  assert.ok(q.pool.length > q.parts.length);
  assert.equal(q.answerText, '1000');
});

test('الكلمة الإنكليزية تصير حروفاً، والجملة العربية كلمات', () => {
  const w = toAssemble({ id: 'b', type: 'fill', text: 'ترجم', answer: 'Book', pageRef: 1 });
  assert.equal(w.mode, 'letters'); assert.deepEqual(w.parts, ['b', 'o', 'o', 'k']);
  const s = toAssemble({ id: 'c', type: 'self', text: 'كوّن', model: 'يحب علي الدراسة كثيراً.', pageRef: 1 });
  assert.equal(s.mode, 'words'); assert.equal(s.parts.length, 4);
  const ar = toAssemble({ id: 'd', type: 'fill', text: 'عاصمة العراق', answer: 'بغداد', pageRef: 1 });
  assert.equal(ar.mode, 'letters');
});

test('الخلط ثابت ولا يطابق الترتيب الصحيح', () => {
  const a = shuffleStable(['أ', 'ب', 'ج', 'د'], 'x'); const b = shuffleStable(['أ', 'ب', 'ج', 'د'], 'x');
  assert.deepEqual(a, b);
  assert.notDeepEqual(a.map((p) => p.t), ['أ', 'ب', 'ج', 'د']);
});

test('التصحيح: صحيح وخاطئ وجزئي', () => {
  const q = toAssemble({ id: 'c', type: 'self', text: 'كوّن', model: 'يحب علي الدراسة كثيراً', pageRef: 1 });
  const ok = idsFor(q, q.parts);
  assert.equal(gradeQuestion(q, ok), 1);
  assert.equal(gradeQuestion(q, [...ok].reverse()), 0);
  assert.equal(gradeQuestion(q, ok.slice(0, 2)), 0);
  assert.equal(isAnswered([]), false);
  const r = checkAssemble(q, [ok[0], ok[1], ok[3], ok[2]]);
  assert.equal(r.prefix, 2); assert.equal(r.ok, false);
  assert.match(guideFeedback(q, r), /أول 2 كلمة/);
  assert.equal(correctText(q), 'يحب علي الدراسة كثيراً');
  assert.equal(answerText(q, ok), 'يحب علي الدراسة كثيراً');
});

test('مساعدة بيبو: تكشف قطعاً مقفلة والأولى مجانية ثم 10٪', () => {
  const q = toAssemble({ id: 'c', type: 'self', text: 'كوّن', model: 'يحب علي الدراسة كثيراً', pageRef: 5 });
  assert.deepEqual(helpSteps(q).map((s) => s.kind), ['where', 'reveal', 'reveal']);
  assert.equal(revealedFor(q, 1), 0); assert.equal(revealedFor(q, 2), 1); assert.equal(revealedFor(q, 9), 2);
  assert.deepEqual(eliminatedFor(q, 3), []);
  assert.match(helpLines(q, 3, {})[2], /أول قطعتين/);
  assert.equal(lockedIds(q, 2).length, 2);
  const ok = idsFor(q, q.parts);
  const exam = { questions: [q] };
  assert.equal(gradeExam(exam, { [q.id]: ok }).percent, 100);
  assert.equal(gradeExam(exam, { [q.id]: ok, __helps: { [q.id]: 2 } }).percent, 90);
});

test('التحويل التلقائي يترك الإجابات الطويلة والأنواع الأخرى', () => {
  const long = { id: 'l', type: 'self', text: 'عرّف', model: 'كلمة '.repeat(40).trim(), pageRef: 1 };
  const mcq = { id: 'm', type: 'mcq', text: 'س', options: ['أ', 'ب'], answer: 0 };
  const r = convertWritten([long, mcq, { id: 'f', type: 'fill', text: 'س', answer: '42', pageRef: 1 }]);
  assert.equal(r.converted, 1); assert.deepEqual(r.left, ['l']);
  assert.equal(r.questions[1], mcq);
});

test('تعليمات بيبو بصيغة المخاطب', () => {
  const q = makeAssemble({ id: 'z', text: 'س' }, 'letters', ['a', 'b', 'c'], []);
  assert.match(guideInstruction({ ...q, meaning: 'كتاب' }), /اضغط/);
  assert.deepEqual(pickedTexts(q, idsFor(q, ['a', 'b'])), ['a', 'b']);
});

test('المطلوب من السؤال: الافتراضي وq.task وأنماط التركيب', async () => {
  const { taskOf } = await import('../utils/exam.js');
  assert.match(taskOf({ type: 'mcq' }), /الإجابة الصحيحة/);
  assert.equal(taskOf({ type: 'mcq', task: 'ضع is أو are' }), 'ضع is أو are');
  assert.match(taskOf({ type: 'assemble', mode: 'letters' }), /الحروف/);
  assert.match(taskOf({ type: 'assemble', mode: 'digits' }), /الأرقام/);
  assert.match(taskOf({ type: 'self', model: 'x' }), /أرسل إجابتي/);              // كتابية تُصحَّح تلقائياً
  assert.match(taskOf({ type: 'self', free: true }), /قيّم نفسك/);                  // المقال بتقييم الطالب
  assert.match(taskOf({ type: 'tfx' }), /صحيحة أم خاطئة/);
  assert.match(taskOf({ type: 'fill', answer: '١٩٤٨' }), /اكتب العدد/);
  assert.match(taskOf({ type: 'fill', answer: 'الماء' }), /أكمل الفراغ/);
});
