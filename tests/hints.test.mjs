import test from 'node:test';
import assert from 'node:assert/strict';
import { FILL_PENALTY, MAX_PENALTY, applyPenalty, assistSummary, hintsExhausted, matchedPrefix, nextHint, penaltyOf } from '../utils/hints.js';
import { explainSpeech, answerSpeech } from '../utils/answerSpeech.js';
import { gradeQuestion, isComplete } from '../utils/exam.js';

const MODEL = 'الماء مادة سائلة لا لون لها';

test('التلميح يضيف الكلمة التالية ويكمل بعد ما أصاب فيه الطالب', () => {
  assert.deepEqual(nextHint('', MODEL), { word: 'الماء', text: 'الماء ' });
  assert.deepEqual(nextHint('الماء ', MODEL), { word: 'مادة', text: 'الماء مادة ' });
  assert.equal(nextHint('الماء مادة سائلة لا لون لها', MODEL), null);
  assert.equal(hintsExhausted('الماء مادة سائلة لا لون لها', MODEL), true);
});

test('كلمة خاطئة أو ناقصة في كتابة الطالب تُستبدل بالتلميح', () => {
  assert.equal(matchedPrefix('الماء سائل', MODEL), 1);
  assert.equal(nextHint('الماء سائل', MODEL).text, 'الماء مادة ');
});

test('الخصم: عشرة بالمئة لكل تلميح، ونصف الدرجة للتعبئة، ولا يتجاوز النصف', () => {
  assert.equal(penaltyOf({}), 0);
  assert.ok(Math.abs(penaltyOf({ hints: 3 }) - 0.3) < 1e-9);
  assert.equal(penaltyOf({ hints: 9 }), MAX_PENALTY);
  assert.equal(penaltyOf({ filled: true }), FILL_PENALTY);
  assert.equal(penaltyOf(null), 0);
  assert.ok(Math.abs(applyPenalty(1, { hints: 2 }) - 0.8) < 1e-9);
});

const q = { id: 's1', type: 'self', text: 'عرّف الماء', model: MODEL };

test('درجة السؤال الكتابي تُخصم بحسب التلميحات', () => {
  const base = { shown: true, orig: 'x y z', text: MODEL, rate: 1 };
  assert.equal(gradeQuestion(q, base), 1);
  assert.ok(Math.abs(gradeQuestion(q, { ...base, hints: 2 }) - 0.8) < 1e-9);
  assert.equal(gradeQuestion(q, { ...base, rate: 0.5, hints: 2 }) > 0.39, true);
});

test('تعبئة الإجابة تُكمل السؤال وتمنح نصف الدرجة فقط', () => {
  const a = { text: MODEL, orig: MODEL, shown: true, filled: true, rate: 1 };
  assert.equal(isComplete(q, a), true);
  assert.equal(gradeQuestion(q, a), 0.5);
});

test('صح أم خطأ: الدرجة على الحكم وحده', () => {
  const t = { id: 't1', type: 'tfx', text: 'عبارة', answer: false, fix: 'الصواب هنا' };
  assert.equal(gradeQuestion(t, { v: false }), 1);
});

test('ملخص الاستعانة في الاختبار', () => {
  const details = [{ q }, { q: { id: 'q2', type: 'mcq' } }, { q: { id: 'p', type: 'pick', need: 1, items: [{ id: 'i1', type: 'self' }] } }];
  const s = assistSummary(details, { s1: { hints: 2 }, p: { i1: { filled: true } } });
  assert.deepEqual(s, { questions: 2, hints: 2, filled: 1 });
});

test('نص الشرح المقروء لا يكرر سطر الإجابة الصحيحة', () => {
  const e = { right: 'الإجابة الصحيحة: س', idea: { title: 'فكرة', text: 'نص' }, ok: 'إجابتك صحيحة. أحسنت.' };
  assert.equal(explainSpeech(e), 'الشرح. الفكرة المرتبطة: فكرة. نص إجابتك صحيحة. أحسنت.');
  assert.equal(explainSpeech({ right: 'لأن كذا.' }), 'الشرح. لماذا هذه الإجابة؟ لأن كذا.');
  assert.equal(answerSpeech('الإجابة الصحيحة', 'س', null), 'الإجابة الصحيحة. س');
});
