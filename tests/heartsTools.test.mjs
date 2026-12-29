import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_HEARTS, REGEN_MS, changeHearts, heartsNow, isReviewExam, minutesToNext } from '../utils/hearts.js';
import { STARTER_TOOLS, TOOLS, addTool, erasable, spend, toolsOf } from '../utils/tools.js';
import { penaltyOf } from '../utils/hints.js';

test('القلوب: تنقص وتعود مع الوقت والمراجعة ولا تتجاوز الحد', () => {
  assert.equal(heartsNow(undefined, 0).n, MAX_HEARTS);
  let h = changeHearts(undefined, -5, 1000);
  assert.equal(heartsNow(h, 1000).n, 0);
  assert.equal(minutesToNext(h, 1000), 30);
  assert.equal(heartsNow(h, 1000 + REGEN_MS).n, 1);
  assert.equal(changeHearts(h, -1, 1000).n, 0);
  assert.equal(changeHearts(h, 99, 1000).n, MAX_HEARTS);
  assert.equal(isReviewExam({ review: true }), true);
  assert.equal(isReviewExam({ kind: 'month' }), false);
});

test('الأدوات تنفد بالاستعمال، والممحاة تُبقي خيارين، والمساعدة الأولى مجانية', () => {
  assert.deepEqual(toolsOf({}), STARTER_TOOLS);
  let t = { eraser: 1 };
  t = spend(t, 'eraser'); assert.equal(t.eraser, 0);
  assert.equal(spend(t, 'eraser').eraser, 0);
  assert.equal(addTool(t, TOOLS[1]).eraser, 5);
  const q = { type: 'mcq', options: ['a', 'b', 'c', 'd'], answer: 0 };
  assert.equal(erasable(q, []), 1);
  assert.equal(erasable(q, [1]), 2);
  assert.equal(erasable(q, [1, 2]), null);
  assert.equal(penaltyOf({ hints: 1 }), 0);
});
