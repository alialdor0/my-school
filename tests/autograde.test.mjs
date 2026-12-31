import test from 'node:test';
import assert from 'node:assert/strict';
import { AUTO_PASS, answerKeyboard, isNumericAnswer, judgeAnswer, looseWord, normalizeDigits, numberValue } from '../utils/arabic.js';
import { numberHintStep, writingHintStep } from '../utils/hints.js';
import { writtenFeedback } from '../utils/biboSays.js';
import { gradeQuestion, isComplete } from '../utils/exam.js';
import { helpLines } from '../utils/biboHelp.js';

const MODEL = 'الماء مادة سائلة لا لون لها ولا طعم';

test('الأرقام: كشف الجواب الرقمي ولوحة المفاتيح المناسبة', () => {
  ['1948', '١٩٤٨', '3.5', '٣٫٥', '-4', '45%'].forEach((x) => assert.equal(isNumericAnswer(x), true, x));
  ['1948 م', 'خمسة', '', '12 كم', 'ab1'].forEach((x) => assert.equal(isNumericAnswer(x), false, x));
  assert.equal(answerKeyboard('1948'), 'number-pad');
  assert.equal(answerKeyboard('3.5'), 'decimal-pad');
  assert.equal(answerKeyboard('-2'), 'numbers-and-punctuation');
  assert.equal(answerKeyboard('خمسة'), 'default');
  assert.equal(answerKeyboard('5', ['ثلاثة']), 'default');                  // بديل نصي مقبول: لوحة الكتابة
  assert.equal(answerKeyboard('5', ['٥']), 'number-pad');
  assert.equal(answerKeyboard('', []), 'default');
  assert.equal(normalizeDigits('١٢٣۴'), '1234');
  assert.equal(numberValue('٣٫٥'), 3.5); assert.equal(numberValue('abc'), null);
});

test('التصحيح التلقائي عند 80٪: صح إن كتب النموذج، وخطأ إن كتب قليلاً أو شيئاً مختلفاً', () => {
  assert.equal(AUTO_PASS, 0.8);
  assert.equal(judgeAnswer(MODEL, MODEL).pass, true);
  assert.equal(judgeAnswer('الماء مادة سائله لا لون لها ولا طعم', MODEL).pass, true);      // ة/ه لا تضر
  assert.equal(judgeAnswer('  الماء  مادة سائلة، لا لون لها ولا طعم.  ', MODEL).pass, true);
  const half = judgeAnswer('الماء سائل لا لون له', MODEL);
  assert.equal(half.pass, false); assert.ok(half.similarity < 0.8);
  assert.deepEqual(half.missing.slice(0, 2), ['مادة', 'طعم']);   // «سائل» تقابل «سائلة»
  assert.equal(judgeAnswer('', MODEL).pass, false);
  assert.equal(judgeAnswer('الثورة الفرنسية قامت عام 1789', MODEL).pass, false);
  // كلمة زائدة واحدة على نموذج طويل لا تُسقط الإجابة
  assert.equal(judgeAnswer(`${MODEL} جداً`, MODEL).pass, true);
  // أن يكتب النموذج مبعثراً الكلمات لا يضر لأن المقارنة بالكلمات
  assert.equal(judgeAnswer('لا لون لها ولا طعم الماء مادة سائلة', MODEL).pass, true);
});

test('الأرقام داخل النص تُحتسب كلمات، وإجابة الرقم تُقارن بقيمتها', () => {
  const m = 'يقع بين دائرتي عرض 2 جنوباً و37 شمالاً';
  assert.equal(judgeAnswer(m, m).pass, true);
  assert.equal(judgeAnswer('يقع بين دائرتي عرض ٢ جنوباً و٣٧ شمالاً', m).pass, true);      // أرقام هندية
  assert.equal(judgeAnswer('يقع بين دائرتي عرض جنوباً وشمالاً', m).pass, false);          // غاب الرقمان
  assert.equal(judgeAnswer('٤٥٠٠', '4500').pass, true);
  assert.equal(judgeAnswer('4500', '٤٥٠٠').pass, true);
  assert.equal(judgeAnswer('4501', '4500').pass, false);
  assert.equal(judgeAnswer('أربعة آلاف', '4500').pass, false);
  assert.equal(judgeAnswer('3.50', '3.5').pass, true);
  assert.equal(judgeAnswer('٣٫٥', '3.5').pass, true);
  assert.equal(looseWord('الأرضَ'), 'الارض');
});

test('الاكتمال والدرجة: يكتمل السؤال بعد «أرسل إجابتي» ويُحتسب صحيحاً أو خاطئاً', () => {
  const q = { id: 's1', type: 'self', text: 'ما الماء؟', model: MODEL };
  assert.equal(isComplete(q, { text: MODEL }), false);                                      // لم يرسل بعد
  const ok = { text: MODEL, submitted: true, shown: true, orig: MODEL, rate: 1 };
  const bad = { text: 'x', submitted: true, shown: true, orig: 'x', rate: 0 };
  assert.equal(isComplete(q, ok), true); assert.equal(isComplete(q, bad), true);
  assert.equal(gradeQuestion(q, ok), 1); assert.equal(gradeQuestion(q, bad), 0);
  assert.ok(Math.abs(gradeQuestion(q, { ...ok, hints: 2 }) - 0.9) < 1e-9);                  // الخصم يبقى
  assert.equal(gradeQuestion(q, { ...ok, filled: true }), 0.5);
  const free = { id: 'e1', type: 'self', kind: 'essay', free: true, text: 'اكتب', model: MODEL, min: 3 };
  assert.equal(isComplete(free, { text: 'كلمة واحدة' }), false);                            // الحرة بتقييمها الذاتي كما كانت
});

test('صح أم خطأ: يكفي الحكم ولا يُطلب التصحيح', () => {
  const t = { id: 't1', type: 'tfx', text: 'ع', answer: false, fix: MODEL };
  assert.equal(gradeQuestion(t, { v: false }), 1);
  assert.equal(gradeQuestion(t, { v: true }), 0);
  assert.equal(isComplete(t, { v: false }), true);
  assert.equal(isComplete(t, {}), false);
});

test('تلميحات الأرقام متدرجة ولا تكتب الرقم', () => {
  const q = { pageRef: 9 };
  assert.equal(numberHintStep(q, '1948', 0).kind, 'where');
  assert.match(numberHintStep(q, '1948', 1).line, /4 خانات/);
  assert.match(numberHintStep(q, '1948', 2).line, /«1»/);
  assert.equal(numberHintStep(q, '1948', 3), null);
  assert.match(numberHintStep({}, '٥', 0).line, /خانة/);
  assert.equal(numberHintStep({}, '٥', 1), null);                                           // خانة واحدة: لا «أول خانة»
  assert.equal(writingHintStep(q, '', '1948', 0).kind, 'where');                            // يختار سلّم الأرقام تلقائياً
  const f = { type: 'fill', pageRef: 3, answer: '٣٠٠', text: 'ك' };
  assert.match(helpLines(f, 2)[1], /رقم من 3 خانات.*«3»/);
});

test('تعليق بيبو بعد التصحيح التلقائي', () => {
  const pass = writtenFeedback({ pass: true, similarity: 0.92 });
  assert.match(pass, /92٪/);
  const bad = writtenFeedback({ pass: false, similarity: 0.45, missing: ['مادة', 'سائلة'], pageRef: 12 });
  assert.match(bad, /45٪ فقط، والمطلوب 80٪/); assert.match(bad, /مادة، سائلة/); assert.match(bad, /صفحة 12/);
  assert.match(writtenFeedback({ pass: false, similarity: 0.1, kind: 'number', model: '1948', pageRef: 4 }), /الرقم الصحيح هو 1948.*صفحة 4/);
  assert.match(writtenFeedback({ pass: true, similarity: 1, kind: 'number' }), /الرقم صحيح/);
  assert.match(writtenFeedback({ pass: true, similarity: 0.9, helps: 1 }), /استعنت بي/);
});
