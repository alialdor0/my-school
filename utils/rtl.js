// تصميم التطبيق يرتّب الاتجاه العربي يدوياً (row-reverse + textAlign) فيفترض أن اتجاه التخطيط الأصلي من اليسار إلى اليمين.
// على أندرويد بلغة عربية يُفعَّل RTL الأصلي افتراضياً فينقلب ذلك الترتيب (وتتبادل الحواف اليمنى واليسرى).
// الحل: إيقاف RTL الأصلي. التفضيل يُحفظ ويسري عند التشغيل التالي، فإن كانت هذه الجلسة ما زالت RTL
// نُعيد تحميل التطبيق مرة واحدة فقط (علامة محفوظة تمنع أي تكرار).
export const RELOAD_FLAG = 'school:rtl-reloaded:v1';

export async function ensureLtrLayout({ I18nManager, loadJSON, saveJSON, reload }) {
  if (!I18nManager) return 'skipped';
  try { I18nManager.allowRTL(false); I18nManager.forceRTL(false); } catch (e) { return 'skipped'; }
  if (!I18nManager.isRTL) return 'ok';
  try {
    if (loadJSON && (await loadJSON(RELOAD_FLAG, false))) return 'still-rtl';
    if (saveJSON) await saveJSON(RELOAD_FLAG, true);
    if (reload) { await reload(); return 'reloaded'; }
  } catch (e) { /* لا نوقف التطبيق بسبب هذا الإصلاح */ }
  return 'still-rtl';
}

// إعادة تحميل التطبيق عبر expo-updates (يُستورد عند الحاجة فقط).
export const reloadApp = async () => { const Updates = require('expo-updates'); await Updates.reloadAsync(); };
