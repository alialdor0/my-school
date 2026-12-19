import test from 'node:test';
import assert from 'node:assert/strict';
import { ensureLtrLayout, RELOAD_FLAG } from '../utils/rtl.js';

const mkI18n = (isRTL) => { const calls = []; return { calls, isRTL, allowRTL: (v) => calls.push(['allow', v]), forceRTL: (v) => calls.push(['force', v]) }; };
const mkStore = (init = {}) => { const m = { ...init }; return { m, loadJSON: async (k, d) => (k in m ? m[k] : d), saveJSON: async (k, v) => { m[k] = v; } }; };

test('بلا RTL: يضبط التفضيل ولا يعيد التحميل', async () => {
  const i = mkI18n(false); const st = mkStore(); let reloaded = 0;
  assert.equal(await ensureLtrLayout({ I18nManager: i, ...st, reload: async () => { reloaded++; } }), 'ok');
  assert.deepEqual(i.calls, [['allow', false], ['force', false]]); assert.equal(reloaded, 0);
});
test('RTL في هذه الجلسة: يعيد التحميل مرة واحدة ويحفظ العلامة', async () => {
  const i = mkI18n(true); const st = mkStore(); let reloaded = 0;
  assert.equal(await ensureLtrLayout({ I18nManager: i, ...st, reload: async () => { reloaded++; } }), 'reloaded');
  assert.equal(reloaded, 1); assert.equal(st.m[RELOAD_FLAG], true);
});
test('لا حلقة إعادة تحميل: بعد العلامة لا يعيد', async () => {
  const i = mkI18n(true); const st = mkStore({ [RELOAD_FLAG]: true }); let reloaded = 0;
  assert.equal(await ensureLtrLayout({ I18nManager: i, ...st, reload: async () => { reloaded++; } }), 'still-rtl');
  assert.equal(reloaded, 0);
});
test('فشل إعادة التحميل لا يوقف التطبيق', async () => {
  const i = mkI18n(true); const st = mkStore();
  assert.equal(await ensureLtrLayout({ I18nManager: i, ...st, reload: async () => { throw new Error('dev'); } }), 'still-rtl');
});
test('بلا I18nManager أو بفشل الضبط: يتجاوز بسلام', async () => {
  assert.equal(await ensureLtrLayout({}), 'skipped');
  const bad = { isRTL: false, allowRTL() { throw new Error('x'); }, forceRTL() {} };
  assert.equal(await ensureLtrLayout({ I18nManager: bad }), 'skipped');
});
