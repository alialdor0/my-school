import test from 'node:test';
import assert from 'node:assert/strict';
import { LEGACY_KEY, META_KEY, createCache, loadSharded, saveSharded, shardKey } from '../utils/shardedStore.js';

const mkStore = (init = {}) => {
  const m = new Map(Object.entries(init)); const log = []; let failAt = -1; let n = 0;
  return { m, log, failOnWrite(k) { failAt = n + k; },
    get: async (k) => (m.has(k) ? m.get(k) : null),
    set: async (k, v) => { if (n++ === failAt) { failAt = -1; throw new Error('disk full'); } log.push(['set', k]); m.set(k, v); },
    remove: async (k) => { log.push(['rm', k]); m.delete(k); } };
};
const prof = (name, extra = {}) => ({ user: { name }, gradeId: 'p5', gems: 3, inv: { owned: [], equipped: {}, log: [] }, progress: {}, ...extra });
const legacyState = () => ({ activeId: 'a', profiles: { a: prof('علي'), b: prof('سارة') }, settings: { darkMode: true } });
const strip = (s) => JSON.parse(JSON.stringify(s));

test('تخزين فارغ: لا حالة', async () => {
  const r = await loadSharded(mkStore());
  assert.equal(r.source, 'none'); assert.equal(r.raw, null);
});

test('ترحيل من v2: القديم يبقى، والجديد يُكتب ويُتحقق منه', async () => {
  const st = mkStore({ [LEGACY_KEY]: JSON.stringify(legacyState()) }); const cache = createCache();
  const r = await loadSharded(st, cache);
  assert.equal(r.source, 'v2'); assert.deepEqual(r.raw.activeId, 'a');
  const m = await saveSharded(st, strip(r.raw), cache);
  assert.ok(st.m.has(LEGACY_KEY), 'القديم لم يُحذف');
  assert.ok(st.m.has(shardKey('a')) && st.m.has(shardKey('b')));
  assert.equal(JSON.parse(st.m.get(META_KEY)).verified, true);
  assert.ok(m.maxChars > 0 && m.totalChars >= m.maxChars);
});

test('الحفظ التالي يكتب الطالب الذي تغيّر فقط', async () => {
  const st = mkStore({ [LEGACY_KEY]: JSON.stringify(legacyState()) }); const cache = createCache();
  const s = strip((await loadSharded(st, cache)).raw); await saveSharded(st, s, cache);
  st.log.length = 0;
  s.profiles.a.gems = 99; await saveSharded(st, s, cache);
  assert.deepEqual(st.log, [['set', shardKey('a')]]);
  st.log.length = 0; await saveSharded(st, s, cache);
  assert.deepEqual(st.log, [], 'بلا تغيير: بلا كتابة');
});

test('التحميل من v3 يعيد الحالة نفسها ولا يحذف القديم في أول مرة', async () => {
  const st = mkStore({ [LEGACY_KEY]: JSON.stringify(legacyState()) }); const c1 = createCache();
  const s = strip((await loadSharded(st, c1)).raw); await saveSharded(st, s, c1);
  const c2 = createCache(); const r = await loadSharded(st, c2);
  assert.equal(r.source, 'v3'); assert.deepEqual(r.raw.profiles, s.profiles); assert.equal(r.raw.activeId, 'a');
  assert.ok(st.m.has(LEGACY_KEY), 'تحميل واحد لا يكفي لحذف القديم');
  const r2 = await loadSharded(st, createCache());
  assert.equal(r2.warnings.length, 0);
  assert.ok(!st.m.has(LEGACY_KEY), 'بعد تحميلين نظيفين يُحذف القديم');
});

test('لا يُحذف القديم قبل التحقق (verified)', async () => {
  const st = mkStore({ [LEGACY_KEY]: JSON.stringify(legacyState()),
    [META_KEY]: JSON.stringify({ v: 3, activeId: 'a', ids: ['a', 'b'], hydrations: 5, verified: false }),
    [shardKey('a')]: JSON.stringify(prof('علي')), [shardKey('b')]: JSON.stringify(prof('سارة')) });
  await loadSharded(st, createCache());
  assert.ok(st.m.has(LEGACY_KEY));
});

test('حذف طالب يحذف مفتاحه', async () => {
  const st = mkStore({ [LEGACY_KEY]: JSON.stringify(legacyState()) }); const cache = createCache();
  const s = strip((await loadSharded(st, cache)).raw); await saveSharded(st, s, cache);
  delete s.profiles.b; s.activeId = 'a'; await saveSharded(st, s, cache);
  assert.ok(!st.m.has(shardKey('b')) && st.m.has(shardKey('a')));
  assert.deepEqual(JSON.parse(st.m.get(META_KEY)).ids, ['a']);
});

test('مفتاح طالب تالف: يُستعاد من النسخة القديمة إن وُجدت، ويبقى القديم', async () => {
  const st = mkStore({ [LEGACY_KEY]: JSON.stringify(legacyState()),
    [META_KEY]: JSON.stringify({ v: 3, activeId: 'a', ids: ['a', 'b'], hydrations: 4, verified: true }),
    [shardKey('a')]: JSON.stringify(prof('علي')), [shardKey('b')]: '{تالف' });
  const r = await loadSharded(st, createCache());
  assert.deepEqual(r.warnings, [{ id: 'b', kind: 'restored-from-v2' }]);
  assert.equal(r.raw.profiles.b.user.name, 'سارة');
  assert.ok(st.m.has(LEGACY_KEY), 'مع تحذير لا يُحذف القديم');
});

test('مفتاح تالف بلا نسخة قديمة: يُبلَّغ عنه ولا يوقف الباقي', async () => {
  const st = mkStore({ [META_KEY]: JSON.stringify({ v: 3, activeId: 'a', ids: ['a', 'b'], hydrations: 0, verified: true }),
    [shardKey('a')]: JSON.stringify(prof('علي')) });
  const r = await loadSharded(st, createCache());
  assert.deepEqual(r.warnings, [{ id: 'b', kind: 'lost' }]); assert.ok(r.raw.profiles.a && !r.raw.profiles.b);
});

test('فشل كتابة في المنتصف ثم إعادة المحاولة: الحالة النهائية سليمة', async () => {
  const st = mkStore(); const cache = createCache();
  const s = { activeId: 'a', profiles: { a: prof('علي'), b: prof('سارة') }, settings: {} };
  st.failOnWrite(1); // تفشل الكتابة الثانية
  await assert.rejects(() => saveSharded(st, s, cache));
  await saveSharded(st, s, cache);
  const r = await loadSharded(st, createCache());
  assert.deepEqual(r.raw.profiles, s.profiles);
});

test('الحجم الأقصى = أكبر طالب لا المجموع', async () => {
  const st = mkStore(); const cache = createCache();
  const big = prof('كبير', { progress: { p5: { notes: 'س'.repeat(5000) } } });
  const m = await saveSharded(st, { activeId: 'a', profiles: { a: big, b: prof('صغير') }, settings: {} }, cache);
  assert.equal(m.maxChars, JSON.stringify(big).length); assert.ok(m.totalChars > m.maxChars);
});
