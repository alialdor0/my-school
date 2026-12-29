import test from 'node:test';
import assert from 'node:assert/strict';
import { append, meter, newPoint, starters, undoWord, wordBank } from '../utils/writeAids.js';
import { penaltyOf } from '../utils/hints.js';

test('أدوات الكتابة: بدايات، إضافة، حذف، ونقاط', () => {
  assert.ok(starters({ text: 'علّل: كذا' }, 'لأنه مهم').includes('لأنّ '));
  assert.deepEqual(starters({ text: 'Why?' }, 'Because it is')[0], 'Because ');
  assert.equal(append('هو', 'عظم'), 'هو عظم');
  assert.equal(append('', 'هو '), 'هو ');
  assert.equal(undoWord('هو عظم مثلث'), 'هو عظم ');
  assert.equal(newPoint(''), '1- ');
  assert.equal(newPoint('1- الدقة'), '1- الدقة\n2- ');
});

test('مقياس الطول وبنك الكلمات وخصمه', () => {
  assert.equal(meter('', 'عظم مثلث الشكل').feathers, 0);
  assert.equal(meter('عظم مثلث الشكل', 'عظم مثلث الشكل').feathers, 5);
  const bank = wordBank({ id: 'q' }, 'عظم مثلث الشكل، خلف القفص.');
  assert.deepEqual([...bank].sort(), ['الشكل', 'القفص', 'خلف', 'عظم', 'مثلث'].sort());
  assert.equal(wordBank({ id: 'q' }, '25'), null);
  assert.equal(penaltyOf({ bank: true }), 0.1);
});
