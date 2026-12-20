// حفظ كل طالب في مفتاح مستقل بدل مفتاح واحد لكل الطلاب.
// السبب: أندرويد قد يفشل في قراءة قيمة واحدة كبيرة (نحو 2 ميغابايت فأكثر)، فيضيع تقدم الجميع. بالتقسيم يبقى لكل طالب حدّه الخاص،
// ولا يُعاد كتابة إلا الطالب الذي تغيّر.
//
// الأمان في الترحيل (لا يضيع شيء):
//  1) المفتاح القديم school:state:v2 لا يُمسّ عند الترحيل، ويبقى نسخة احتياطية.
//  2) بعد أول حفظ كامل نقرأ كل شيء من جديد ونقارنه بما كتبناه؛ إن تطابق نضع verified=true.
//  3) لا يُحذف القديم إلا بعد أن يُحمَّل التطبيق من الصيغة الجديدة مرتين ناجحتين دون أي تحذير.
//  4) إن تلف مفتاح طالب في الصيغة الجديدة واستمر القديم فنستعيد الطالب منه.
export const META_KEY = 'school:state:v3:meta';
export const SHARD_PREFIX = 'school:state:v3:p:';
export const LEGACY_KEY = 'school:state:v2';
export const shardKey = (id) => `${SHARD_PREFIX}${id}`;

const parse = (text) => { try { return text ? JSON.parse(text) : null; } catch (e) { return null; } };
export const createCache = () => ({ shards: {}, meta: null, ids: [] });

// store: { get(key) -> نص أو null, set(key, نص), remove(key) }  كلها غير متزامنة.
export async function loadSharded(store, cache = createCache()) {
  const metaText = await store.get(META_KEY);
  const meta = parse(metaText);
  if (!meta || meta.v !== 3 || !Array.isArray(meta.ids)) {
    const legacy = parse(await store.get(LEGACY_KEY));
    return { raw: legacy, source: legacy ? 'v2' : 'none', warnings: [] };
  }
  const profiles = {}; const warnings = []; let legacy;
  for (const id of meta.ids) {
    const text = await store.get(shardKey(id));
    const p = parse(text);
    if (p) { profiles[id] = p; cache.shards[id] = text; continue; }
    if (legacy === undefined) legacy = parse(await store.get(LEGACY_KEY));
    const lp = legacy && legacy.profiles && legacy.profiles[id];
    if (lp) { profiles[id] = lp; warnings.push({ id, kind: 'restored-from-v2' }); } else warnings.push({ id, kind: 'lost' });
  }
  cache.meta = metaText; cache.ids = meta.ids.slice();
  const raw = { activeId: meta.activeId || null, profiles, settings: meta.settings };
  // عدّاد التحميلات الناجحة، وحذف النسخة القديمة بعد التحقق وتحميلين نظيفين.
  try {
    const hydrations = (meta.hydrations || 0) + 1;
    const next = JSON.stringify({ ...meta, hydrations });
    await store.set(META_KEY, next); cache.meta = next;
    if (meta.verified && hydrations >= 2 && !warnings.length) await store.remove(LEGACY_KEY);
  } catch (e) { /* غير حرج: يُعاد في التحميل التالي */ }
  return { raw, source: 'v3', warnings };
}

export async function saveSharded(store, state, cache) {
  const ids = Object.keys(state.profiles || {});
  let maxChars = 0; let totalChars = 0; let written = 0;
  const texts = {};
  for (const id of ids) {
    const text = JSON.stringify(state.profiles[id]); texts[id] = text;
    maxChars = Math.max(maxChars, text.length); totalChars += text.length;
    if (cache.shards[id] !== text) { await store.set(shardKey(id), text); cache.shards[id] = text; written++; }
  }
  const prev = parse(cache.meta) || {};
  const meta = { v: 3, activeId: state.activeId || null, ids, settings: state.settings, hydrations: prev.hydrations || 0, verified: !!prev.verified };
  let metaText = JSON.stringify(meta);
  if (metaText !== cache.meta) { await store.set(META_KEY, metaText); cache.meta = metaText; written++; }
  // تحقق من أول حفظ كامل: نقرأ ما كُتب ونقارنه قبل أن نعدّه موثوقاً (شرط حذف النسخة القديمة لاحقاً).
  if (!meta.verified) {
    let ok = (await store.get(META_KEY)) === cache.meta;
    for (const id of ids) { if (!ok) break; ok = (await store.get(shardKey(id))) === texts[id]; }
    if (ok) { metaText = JSON.stringify({ ...meta, verified: true }); await store.set(META_KEY, metaText); cache.meta = metaText; written++; }
  }
  for (const id of cache.ids) {
    if (!(id in texts)) { await store.remove(shardKey(id)); delete cache.shards[id]; written++; }
  }
  cache.ids = ids;
  return { maxChars, totalChars, written };
}
