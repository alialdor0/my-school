import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { pickPretest, lessonOf } from '../utils/lessons.js';
import { subjectEmoji } from '../data/subjectStyle.js';
import { getBooks } from '../data/books/index.js';

const q = (id, type) => ({ id, type });

test('السؤالان التمهيديان: سهلان، متباعدان، ثابتان', () => {
  const pool = Array.from({ length: 20 }, (_, i) => q(`q${i}`, ['mcq', 'tf', 'def', 'fill', 'self'][i % 5]));
  const a = pickPretest(pool); const b = pickPretest(pool);
  assert.deepEqual(a.map((x) => x.id), b.map((x) => x.id));                     // لا عشوائية
  assert.equal(a.length, 2);
  assert.equal(new Set(a.map((x) => x.id)).size, 2);
  a.forEach((x) => assert.ok(['mcq', 'def', 'tf'].includes(x.type)));
  assert.deepEqual(pickPretest([q('x', 'mcq')]).map((x) => x.id), ['x']);       // سؤال وحيد
  assert.deepEqual(pickPretest([q('a', 'self'), q('b', 'fill'), q('c', 'order')]), []);   // لا سهل
  assert.deepEqual(pickPretest([]), []);
  assert.deepEqual(pickPretest(null), []);
  assert.equal(pickPretest([q('1', 'tf'), q('2', 'tf')]).length, 2);
});

test('التمهيد على أبواب الكتب الحقيقية: صحيح دائماً حين يوجد', () => {
  let withPre = 0; let chapters = 0;
  ['m2', 'p5'].forEach((g) => getBooks(g).forEach((b) => (b.chapters || []).forEach((ch) => {
    if (!lessonOf(ch)) return; chapters += 1;
    const [lo, hi] = ch.pages || [0, 0];
    const pre = pickPretest(b.questions.filter((x) => x.pageRef >= lo && x.pageRef <= hi));
    assert.ok(pre.length <= 2); if (pre.length) withPre += 1;
    pre.forEach((x) => assert.ok(['mcq', 'def', 'tf'].includes(x.type)));
  })));
  assert.ok(chapters > 20 && withPre / chapters > 0.7, `chapters=${chapters} withPre=${withPre}`);
});

test('أيقونة المادة', () => {
  const t = (n, e) => assert.equal(subjectEmoji(n), e, n);
  t('القرآن الكريم والتربية الإسلامية', '🕌'); t('قواعد اللغة العربية', '📖'); t('اللغة العربية', '📖');
  t('اللغة الإنجليزية', '🔤'); t('الرياضيات', '🔢'); t('تمرينات الرياضيات', '🔢'); t('العلوم', '🔬');
  t('علم الأحياء', '🧬'); t('الفيزياء', '⚛️'); t('الكيمياء', '⚗️'); t('الاجتماعيات', '🌍'); t('الحاسوب', '💻');
  t('التربية الأخلاقية', '🤝'); t('مادة جديدة', '📚'); t('', '📚'); t(null, '📚');
  // كل مواد الكتب الحقيقية لها أيقونة معروفة غير الافتراضية
  ['m2', 'p5'].forEach((g) => getBooks(g).forEach((b) => { if (!/^stub/.test(b.subject)) assert.notEqual(subjectEmoji(b.subject), '📚', b.subject); }));
});

// ---------- جاهزية المتاجر ----------
const png = (p) => { const b = fs.readFileSync(p); assert.equal(b.slice(1, 4).toString(), 'PNG', p); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), colorType: b[25] }; };
const app = JSON.parse(fs.readFileSync(new URL('../app.json', import.meta.url), 'utf8')).expo;
const root = new URL('../', import.meta.url).pathname;

test('app.json: أيقونة وشاشة افتتاحية وإعدادات المتاجر', () => {
  assert.match(app.version, /^\d+\.\d+\.\d+$/);
  assert.equal(app.ios.bundleIdentifier, app.android.package);
  assert.equal(app.ios.config.usesNonExemptEncryption, false);
  const icon = png(root + app.icon.replace('./', ''));
  assert.deepEqual([icon.w, icon.h], [1024, 1024]);
  assert.equal(icon.colorType, 2);                                             // RGB بلا شفافية: شرط أيقونة iOS
  const fg = png(root + app.android.adaptiveIcon.foregroundImage.replace('./', ''));
  assert.deepEqual([fg.w, fg.h], [1024, 1024]);
  assert.equal(fg.colorType, 6);                                               // شفافية للمقدمة
  assert.match(app.android.adaptiveIcon.backgroundColor, /^#[0-9A-Fa-f]{6}$/);
  const sp = png(root + app.splash.image.replace('./', ''));
  assert.ok(sp.w >= 512 && sp.h >= 512);
  assert.match(app.splash.backgroundColor, /^#[0-9A-Fa-f]{6}$/);
});

test('صفحات الخصوصية والشروط ثابتة وعربية', () => {
  ['index', 'privacy', 'terms'].forEach((n) => {
    const h = fs.readFileSync(`${root}docs/${n}.html`, 'utf8');
    assert.match(h, /<html lang="ar" dir="rtl">/); assert.doesNotMatch(h, /<script/i); assert.match(h, /<meta name="viewport"/);
  });
  const p = fs.readFileSync(`${root}docs/privacy.html`, 'utf8');
  assert.match(p, /<h1>/); assert.match(p, /<mark>\[اكتب بريد الدعم\]<\/mark>/);       // الحقول الناقصة ظاهرة بالأصفر
  assert.ok(fs.readFileSync(`${root}docs/terms.html`, 'utf8').includes('<ol>'));
});

test('نصوص المتاجر ضمن حدودها', () => {
  const t = fs.readFileSync(`${root}docs/STORE_LISTING.md`, 'utf8');
  const field = (label) => { const m = t.match(new RegExp(`\\*\\*${label}[^:]*:\\*\\*\\s*(.+)`)); assert.ok(m, label); return m[1].trim(); };
  assert.ok([...field('الاسم \\(حتى 30 حرفاً\\)')].length <= 30);
  assert.ok([...field('وصل قصير|وصف قصير')].length <= 80);
  assert.ok([...field('العنوان الفرعي \\(حتى 30\\)')].length <= 30);
  assert.ok([...field('نص ترويجي \\(حتى 170\\)')].length <= 170);
  assert.ok([...field('كلمات مفتاحية \\(حتى 100 حرف\\)')].length <= 100);
  const full = t.split('**وصف كامل:**')[1].split('**الفئة:**')[0];
  assert.ok(full.length < 4000);
});
