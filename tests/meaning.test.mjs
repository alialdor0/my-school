import test from 'node:test';
import assert from 'node:assert/strict';
import { judgeAnswer } from '../utils/arabic.js';
import { gradeQuestion } from '../utils/exam.js';

const M = 'الماء مادة سائلة لا لون لها ولا طعم';
const pass = (typed, model) => judgeAnswer(typed, model).pass;

test('الإجابة الأطول من النموذج مقبولة', () => {
  assert.equal(pass(`الماء هو عبارة عن مادة سائلة شفافة نشربها كل يوم في حياتنا لا لون لها ولا طعم ولا رائحة وهي ضرورية للإنسان والحيوان`, M), true);
});

test('اختلاف صيغة الكلمة والمرادف مقبولان', () => {
  assert.equal(pass('يسبب التلوث أمراضا خطيرة للإنسان', 'يؤدي التلوث إلى أمراض خطيرة للإنسان'), true);
  assert.equal(pass('تحافظ الأشجار على التربة من الانجرافات', 'تحمي الأشجار التربة من الانجراف'), true);
  assert.equal(pass('ولد سنة 1977م في القاهرة', 'ولد في القاهرة سنة 1977'), true);
});

test('قلب المعنى أو الحشو لا يُقبل', () => {
  assert.equal(pass('العلاقة بين الضغط والحجم طردية', 'العلاقة بين الضغط والحجم عكسية'), false);
  assert.equal(pass('الماء ليس مادة سائلة له لون وطعم', 'الماء مادة سائلة شفافة'), false);
  assert.equal(pass('الحوت لا يتنفس بالرئتين', 'الحوت يتنفس بالرئتين'), false);
  assert.equal(pass('المعلمين', 'المعلمون'), false);
  const stuffed = 'شمس قمر نجم بحر نهر جبل وادي سهل صحراء غابة مطر ثلج ريح غيم برق رعد الأشجار التربة تحمي الانجراف';
  assert.equal(pass(stuffed, 'تحمي الأشجار التربة من الانجراف'), false);
});

test('أكمل الفراغ: «ال» وكلمة التمهيد لا تضران', () => {
  const q = { type: 'fill', answer: 'الفاعل' };
  assert.equal(gradeQuestion(q, 'فاعل'), 1);
  assert.equal(gradeQuestion(q, 'هو الفاعل'), 1);
  assert.equal(gradeQuestion(q, 'المفعول'), 0);
});
