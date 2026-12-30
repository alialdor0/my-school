import test from 'node:test';
import assert from 'node:assert/strict';
import { hasEnd, lessonBack, realWarmUp, stepChunks, withTryIt } from '../utils/lessons.js';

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

test('ترتيب الدرس: خطوات ثم «جرّب بنفسك»، ويُبنى التمرين من الفحص السريع عند غيابه', () => {
  const check = { ask: 'س', options: ['ص', 'خ'], hint: 'ت' };
  const t = { title: 'د', steps: [{ title: 'أ', check }, { title: 'ب' }] };
  const v = withTryIt(t);
  assert.deepEqual(v.guided.steps, [check]);
  assert.ok(v.steps.every((s) => !s.check));
  assert.ok(t.steps[0].check, 'البيانات لا تتغير');
  const own = { steps: [{ check }], guided: { steps: [check] } };
  assert.equal(withTryIt(own), own);
  const topics = [{ ...v, workedExamples: [{}] }];
  assert.deepEqual(lessonBack({ ti: 0, phase: 'guided', si: 0, topics }), { ti: 0, phase: 'steps', si: 1 });
  assert.deepEqual(lessonBack({ ti: 0, phase: 'worked', si: 0, topics }), { ti: 0, phase: 'guided', si: 0 });
});
