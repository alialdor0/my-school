import test from 'node:test';
import assert from 'node:assert/strict';
import { hasEnd, realWarmUp, stepChunks } from '../utils/lessons.js';

test('تقسيم الشرح إلى أجزاء دون ضياع نص', () => {
  const body = 'الجملة الأولى في الشرح هنا. الجملة الثانية تكمل الفكرة. الجملة الثالثة تضيف مثالاً. 1. بند قصير.\nسطر جديد مستقل.';
  const parts = stepChunks(body);
  assert.ok(parts.length >= 3);
  assert.equal(parts.join(' ').replace(/\s+/g, ' '), body.replace(/\s+/g, ' '));
  assert.ok(!parts.includes('1.'));
  assert.deepEqual(stepChunks(''), []);
});

test('التسخين العام يُخفى، وخاتمة الدرس لكل درس بخطوات', () => {
  const t = { learn: 'نستعمل المضارع للعادات.', warmUp: [{ text: 'ماذا تعرف عن موضوع الدرس؟', answer: 'x' }, { text: 'سؤال', answer: 'نستعمل المضارع للعادات' }, { text: 'ما الفعل؟', answer: 'حدث' }] };
  assert.deepEqual(realWarmUp(t).map((w) => w.text), ['ما الفعل؟']);
  assert.equal(hasEnd({ steps: [{}] }), true);
  assert.equal(hasEnd({ steps: [] }), false);
});
