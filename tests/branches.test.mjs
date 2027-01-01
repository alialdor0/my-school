import test from 'node:test';
import assert from 'node:assert/strict';
import { getBooks } from '../data/books/index.js';
import { findGrade } from '../data/stages.js';

const ids = (g) => getBooks(g).map((b) => b.id);

test('الرابع الإعدادي: المواد المشتركة في الفرعين، والخاصة في فرعها', () => {
  const shared = ['h4ar1', 'h4ar2', 'h4en1', 'h4is1', 'h4co1', 'h4ba1'];
  assert.deepEqual(ids('h4'), [...shared, 'h4ma1', 'h4hi1', 'h4ge1', 'h4so1']);
  assert.deepEqual(ids('h4s'), [...shared, 'h4sm1', 'h4ph1', 'h4ch1', 'h4bi1']);
  assert.equal(findGrade('h4s').grade.branch, 'scientific');
});

test('إنكليزي الثاني المتوسط: اختبارات المفردات والقراءة لا تضيع', () => {
  const eng = getBooks('m2').find((b) => b.id === 'eng');
  assert.equal(eng.chapters.length, 24);
  assert.equal(eng.monthlyExams.filter((e) => /المفردات/.test(e.title)).length, 8);
});

test('الملفات الجديدة للثاني المتوسط والخامس تحل محل القديمة، وتمارين رياضيات الخامس أزيلت', () => {
  assert.ok(!ids('p5').includes('p5-mex'));
  assert.equal(getBooks('p5').find((b) => b.id === 'p5-math').chapters.length, 22);
  assert.equal(getBooks('p5').find((b) => b.id === 'p5-en').chapters.length, 20);
  assert.deepEqual(['ar1', 'ar2', 'mth', 'mth2'].filter((x) => ids('m2').includes(x)), ['ar1', 'ar2', 'mth']);
});
