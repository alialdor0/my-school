import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_SHARE_PAGES, limitShare, BIG_EXPORT_PAGES, blocksOf, bookHtml, esc, hasAnyText, selectPages } from '../utils/bookExport.js';

test('اختيار الصفحات: صفحة، مدى بأرقام مطبوعة، كتاب كامل', () => {
  assert.deepEqual(selectPages({ scope: 'page', page: 5, count: 10 }), [5]);
  assert.deepEqual(selectPages({ scope: 'page', page: 0, count: 10 }), []);
  assert.deepEqual(selectPages({ scope: 'page', page: 11, count: 10 }), []);
  assert.deepEqual(selectPages({ scope: 'all', count: 4 }), [1, 2, 3, 4]);
  assert.deepEqual(selectPages({ scope: 'all', count: 0 }), []);
  // المدى بأرقام الصفحات المطبوعة: صفحة 3 مطبوعة = صفحة القارئ 5 حين يكون offset 2
  assert.deepEqual(selectPages({ scope: 'range', from: 3, to: 5, count: 20, offset: 2 }), [5, 6, 7]);
  assert.deepEqual(selectPages({ scope: 'range', from: 5, to: 3, count: 20, offset: 2 }), [5, 6, 7]);   // مقلوب
  assert.deepEqual(selectPages({ scope: 'range', from: 18, to: 99, count: 20 }), [18, 19, 20]);         // تُقص عند آخر الكتاب
  assert.deepEqual(selectPages({ scope: 'range', from: 50, to: 60, count: 20 }), []);                   // خارج الكتاب
  assert.deepEqual(selectPages({ scope: 'range', from: -5, to: 2, count: 20 }), [1, 2]);
  assert.deepEqual(selectPages({ scope: 'range', from: null, to: 3, count: 20 }), [1, 2, 3]);           // بلا «من»: من أول الكتاب
  assert.deepEqual(selectPages({ scope: 'range', from: 18, to: null, count: 20 }), [18, 19, 20]);      // بلا «إلى»: إلى آخره
  assert.deepEqual(selectPages({ scope: 'range', from: null, to: null, count: 20 }), []);
  assert.deepEqual(selectPages({ scope: 'range', from: NaN, to: undefined, count: 20 }), []);
});

test('تهريب HTML', () => {
  assert.equal(esc('<script>alert("x")</script> & "q"'), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &quot;q&quot;');
  assert.equal(esc(null), ''); assert.equal(esc(5), '5');
});

test('كتل الصفحة: من blocks أو من أسطر النص', () => {
  const book = { blocks: { 1: [['h', 'عنوان'], ['p', '   '], ['p', 'فقرة']] }, text: { 1: 'x', 2: 'سطر أول\n\nسطر ثان\n' } };
  assert.deepEqual(blocksOf(book, 1), [['h', 'عنوان'], ['p', 'فقرة']]);          // الفارغ يُحذف
  assert.deepEqual(blocksOf(book, 2), [['p', 'سطر أول'], ['p', 'سطر ثان']]);     // احتياطي من النص
  assert.deepEqual(blocksOf(book, 3), []);
  assert.deepEqual(blocksOf(null, 1), []);
});

const P = (label, blocks) => ({ label, blocks });
test('HTML الملف: RTL، أنواع الكتل، صفحة واحدة بلا غلاف', () => {
  const html = bookHtml({ title: 'العلوم', pages: [P('صفحة 12', [['h', 'عنوان الدرس'], ['p', 'فقرة عادية'], ['l', '١- بند'], ['n', 'ملاحظة'], ['d', 'نص داخل رسم']])], date: '8/12/2026' });
  assert.match(html, /^<!doctype html><html lang="ar" dir="rtl">/);
  assert.match(html, /<meta charset="utf-8">/);
  assert.match(html, /<h2 dir="auto">عنوان الدرس<\/h2>/);
  assert.match(html, /<p dir="auto">فقرة عادية<\/p>/);
  assert.match(html, /<p class="item" dir="auto">١- بند<\/p>/);
  assert.match(html, /<p class="note" dir="auto">ملاحظة<\/p>/);
  assert.match(html, /<p class="fig" dir="auto">نص داخل رسم<\/p>/);
  assert.match(html, /<div class="pn">العلوم • صفحة 12<\/div>/);
  assert.doesNotMatch(html, /class="cover"/);                                   // صفحة واحدة: بلا غلاف
  assert.match(html, /ليس الملف الأصلي/);                                        // تنبيه أنه نص مستخرج
  assert.equal((html.match(/<section class="page">/g) || []).length, 1);
});

test('HTML الملف: عدة صفحات بغلاف وفاصل صفحات وتهريب النص', () => {
  const html = bookHtml({ title: 'كتاب <أ> & ب', pages: [P('صفحة 1', [['p', 'أ<b>']]), P('صفحة 2', []), P('صفحة 3', [['p', 'ج']])], date: '8/12/2026' });
  assert.match(html, /<section class="cover"><h1>كتاب &lt;أ&gt; &amp; ب<\/h1>/);
  assert.match(html, /صفحة 1 إلى صفحة 3/); assert.match(html, /3 صفحة/); assert.match(html, /8\/12\/2026/);
  assert.equal((html.match(/<section class="page">/g) || []).length, 3);
  assert.match(html, /<div class="pn">صفحة 2<\/div><p class="empty">لا يوجد نص لهذه الصفحة\.<\/p>/);
  assert.match(html, /أ&lt;b&gt;/); assert.doesNotMatch(html, /<b>/);
  assert.match(html, /page-break-after: always/);
});

test('إنجليزي وعربي في الملف نفسه: كل فقرة باتجاهها (dir=auto)', () => {
  const html = bookHtml({ title: 'English', pages: [P('Page 1', [['p', 'The water cycle has four stages.'], ['p', 'مراحل دورة الماء أربع.']])] });
  assert.equal((html.match(/dir="auto"/g) || []).length, 2);
});

test('وجود نص وعتبة الملف الكبير', () => {
  assert.equal(hasAnyText([P('a', []), P('b', [['p', 'x']])]), true);
  assert.equal(hasAnyText([P('a', []), P('b', [])]), false);
  assert.equal(hasAnyText([]), false);
  assert.ok(BIG_EXPORT_PAGES >= 60 && BIG_EXPORT_PAGES <= 300);
});

test('كتاب كامل من 200 صفحة: HTML سليم وبحجم معقول', () => {
  const pages = Array.from({ length: 200 }, (_, i) => P(`صفحة ${i + 1}`, [['h', 'عنوان'], ...Array.from({ length: 8 }, (_, k) => ['p', `فقرة ${k} `.repeat(30)])]));
  const html = bookHtml({ title: 'كتاب', pages });
  assert.equal((html.match(/<section class="page">/g) || []).length, 200);
  assert.ok(html.length < 3_000_000, String(html.length));
});

test('limitShare: حتى الحد الأقصى يمر، وأكثر منه لا يُشارك شيء', () => {
  const ok = Array.from({ length: MAX_SHARE_PAGES }, (_, i) => i + 1);
  assert.deepEqual(limitShare(ok), { pages: ok, tooMany: false });
  const big = Array.from({ length: MAX_SHARE_PAGES + 1 }, (_, i) => i + 1);
  assert.deepEqual(limitShare(big), { pages: [], tooMany: true });
  assert.deepEqual(limitShare([]), { pages: [], tooMany: false });
  // كتاب كامل بنطاق «الكل» يتجاوز السقف دائماً
  assert.equal(limitShare(selectPages({ scope: 'all', count: 200 })).tooMany, true);
});
