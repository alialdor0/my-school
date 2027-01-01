import test from 'node:test';
import assert from 'node:assert/strict';
import { getBooks } from '../data/books/index.js';
import { answerText, bookGuideHtml, coverBlocks, guideBlocks, guideHtml, guidePages, guideQuestions } from '../utils/studyGuide.js';

const mth = () => getBooks('m2').find((b) => b.id === 'mth');




test('جواب كل نوع سؤال', () => {
  assert.equal(answerText({ type: 'mcq', options: ['أ', 'ب'], answer: 1 }), 'ب');
  assert.equal(answerText({ type: 'tf', answer: true }), 'صحيحة');
  assert.equal(answerText({ type: 'tfx', answer: false, fix: 'س' }), 'خاطئة، والصواب: س');
  assert.equal(answerText({ type: 'assemble', answer: '13', answerText: '13' }), '13');
  assert.equal(answerText({ type: 'order', items: ['أ', 'ب'] }), '1) أ ← 2) ب');
  assert.equal(answerText({ type: 'match', pairs: [['س', 'ص']] }), 'س = ص');
});



