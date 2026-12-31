import test from 'node:test';
import assert from 'node:assert/strict';
import { legacyChapterMap, migrateGrade, migrateProgress } from '../utils/chapterMigration.js';
import { normalizeProfile } from '../utils/profiles.js';

test('خريطة الأبواب القديمة: كل فصل رياضيات قُسّم إلى دروسه (38 درساً في 7 فصول)', () => {
  const map = legacyChapterMap('m2');
  assert.deepEqual(Object.keys(map).filter((k) => k.startsWith('mth:')).sort(), ['mth:c1', 'mth:c2', 'mth:c3', 'mth:c4', 'mth:c5', 'mth:c6', 'mth:c7']);
  assert.deepEqual(map['mth:c1'], ['mth:c1-1', 'mth:c1-2', 'mth:c1-3', 'mth:c1-4', 'mth:c1-5']);
  assert.equal(Object.values(map).flat().filter((k) => k.startsWith('mth:')).length, 38);
  assert.equal(map['mth:c7'].length, 7);
  assert.ok(!('phy:c1' in map), 'بابٌ لم يُقسّم لا يُرحَّل');
});

test('ترحيل تقدم الطالب: الدروس المنجزة والمقروءة والنتائج الناجحة تنتقل إلى الدروس الجديدة', () => {
  const gp = {
    lessonsDone: { 'mth:c1': '2026-10-01', 'phy:c1': '2026-10-02' },
    doneChapters: { 'mth:c2': '2026-10-03' },
    reads: { 'mth:c2': 3 },
    results: [{ examId: 'm2-mth-c3', percent: 40, date: '2026-10-04' }, { examId: 'm2-mth-c3', percent: 70, date: '2026-10-05' }, { examId: 'm2-mth-c4', percent: 30, date: '2026-10-06' }],
  };
  const out = migrateGrade('m2', gp);
  assert.equal(out.lessonsDone['mth:c1-3'], '2026-10-01');
  assert.equal(out.lessonsDone['mth:c1'], '2026-10-01', 'المفتاح القديم يبقى');
  assert.equal(out.lessonsDone['phy:c1'], '2026-10-02');
  assert.equal(out.doneChapters['mth:c2-5'], '2026-10-03');
  assert.equal(out.reads['mth:c2-1'], 3);
  assert.equal(out.doneChapters['mth:c3-2'], '2026-10-05', 'نجاح اختبار الباب القديم يُحتسب إنجازاً');
  assert.equal(out.doneChapters['mth:c4-1'], undefined, 'نتيجة أقل من 50% لا تُحتسب');
});

test('الترحيل لا يغيّر ما أنجزه الطالب فعلاً في الدروس الجديدة ويمكن تكراره', () => {
  const gp = { lessonsDone: { 'mth:c1': 'قديم', 'mth:c1-2': 'جديد' } };
  const once = migrateGrade('m2', gp);
  assert.equal(once.lessonsDone['mth:c1-2'], 'جديد');
  assert.equal(once.lessonsDone['mth:c1-1'], 'قديم');
  assert.equal(migrateGrade('m2', once), once, 'التكرار لا يغيّر شيئاً');
});

test('تقدم بلا شيء يخص الأبواب القديمة يبقى كما هو، والطالب الجديد لا يتأثر', () => {
  const p = { m2: { reads: { 'phy:c1': 2 } } };
  assert.equal(migrateProgress(p), p);
  assert.deepEqual(migrateProgress({}), {});
  const prof = normalizeProfile({ user: { name: 'ع' }, progress: { m2: { lessonsDone: { 'mth:c5': 'x' } } } });
  assert.equal(prof.progress.m2.lessonsDone['mth:c5-6'], 'x');
});

test('روابط الملاحظات و«آخر ما فتحته» تتجه إلى أول درس في الباب القديم', () => {
  const gp = {
    notes: [{ key: 'n1', link: { bookId: 'mth', chapterId: 'c3', label: 'x' } }, { key: 'n2', link: { bookId: 'phy', chapterId: 'c1' } }, { key: 'n3' }],
    recent: [{ key: 's:mth:c6', kind: 'summary', bookId: 'mth', chapterId: 'c6' }, { key: 's:phy:c1', kind: 'summary', bookId: 'phy', chapterId: 'c1' }],
  };
  const out = migrateGrade('m2', gp);
  assert.equal(out.notes[0].link.chapterId, 'c3-1');
  assert.equal(out.notes[1].link.chapterId, 'c1');
  assert.equal(out.recent[0].chapterId, 'c6-1'); assert.equal(out.recent[0].key, 's:mth:c6-1');
  assert.equal(out.recent[1].key, 's:phy:c1');
  assert.equal(migrateGrade('m2', out), out);
});

test('أسئلة الباب المعاد كتابته: يُحذف سجلها القديم ويبقى ما عداها', () => {
  const gp = { errors: { 'mth-u1-5': { w: 2 }, 'mth-u2-5': { w: 1 }, 'mth-c1-1-p01': { w: 1 }, 'mth-month-01-a-q01': { w: 1 } }, seen: { 'mth-u1-9': 1, 'mth-u3-3': 1, 'bio-u1-1': 1 } };
  const out = migrateGrade('m2', gp);
  assert.ok(!('mth-u1-5' in out.errors) && 'mth-u2-5' in out.errors && 'mth-c1-1-p01' in out.errors && 'mth-month-01-a-q01' in out.errors);
  assert.ok(!('mth-u1-9' in out.seen) && 'mth-u3-3' in out.seen && 'bio-u1-1' in out.seen);
  assert.equal(migrateGrade('m2', out), out, 'التكرار لا يغيّر شيئاً');
  const clean = { errors: { 'mth-u2-5': { w: 1 } } };
  assert.equal(migrateGrade('m2', clean), clean);
});
