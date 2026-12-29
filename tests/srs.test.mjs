import test from 'node:test';
import assert from 'node:assert/strict';
import { dueCards, rateCard, dueInfo, INTERVALS } from '../utils/srs.js';
import { applyDetails, setMastered, errorStats } from '../utils/errors.js';

test('بطاقة جديدة مستحقة مع سبب واضح', () => {
  const n = { id: 'a', kind: 'card', title: 's', body: 'j' };
  const i = dueInfo(n, '2026-11-18');
  assert.equal(i.due, true);
  assert.match(i.reason, /جديدة/);
});

test('سبب الاستحقاق بعد مراجعة سابقة', () => {
  const n = { id: 'a', kind: 'card', srs: { box: 1, due: '2026-11-18', last: '2026-11-15', n: 2 } };
  const i = dueInfo(n, '2026-11-18');
  assert.equal(i.due, true);
  assert.match(i.reason, /3 أيام/);
  const late = dueInfo({ ...n, srs: { ...n.srs, due: '2026-11-15' } }, '2026-11-18');
  assert.match(late.reason, /متأخرة/);
  assert.equal(dueInfo({ ...n, srs: { ...n.srs, due: '2026-11-25' } }, '2026-11-18').due, false);
});

test('الجدولة: سهل يرفع المربع، لم أعرفها تعيده للصفر', () => {
  const n = { id: 'a', kind: 'card' };
  const e1 = rateCard(n, 'easy', new Date(2026, 10, 18));
  assert.equal(e1.srs.box, 1);
  assert.equal(e1.srs.due, '2026-11-21');
  assert.equal(rateCard(e1, 'again', new Date(2026, 10, 18)).srs.box, 0);
  assert.equal(INTERVALS[0], 1);
  assert.equal(dueCards([e1, n], '2026-11-18').length, 1);
});

test('مركز الأخطاء: الإتقان بعد السلّم المتباعد ومرة واحدة للجوهرة', () => {
  const q = { id: 'q1' };
  let r = applyDetails({}, [{ q, fraction: 0 }], '2026-01-01T00:00:00.000Z');
  assert.equal(errorStats(r.errors).open, 1);
  ['2026-01-01', '2026-01-02', '2026-01-05', '2026-01-12', '2026-01-26'].forEach((d) => { r = applyDetails(r.errors, [{ q, fraction: 1 }], `${d}T00:00:00.000Z`); });
  assert.equal(errorStats(r.errors).mastered, 0);
  r = applyDetails(r.errors, [{ q, fraction: 1 }], '2026-02-25T00:00:00.000Z');
  assert.equal(errorStats(r.errors).mastered, 1);
  assert.equal(r.gems, 1);
  const again = setMastered(r.errors, 'q1', true);
  assert.equal(again.gems, 0);
});
