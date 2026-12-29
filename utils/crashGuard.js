// شبكة أمان ضد الإغلاق المفاجئ: في النسخة النهائية يُغلق التطبيق عند أي استثناء JS غير ملتقَط خارج الرسم (مثل دالة تُستدعى
// من زر). نلتقطه، ونعرض شاشة ودية بدل الإغلاق، ونحفظ تفاصيله ليشاركها الطالب فيُصلَح السبب.
import { loadJSON, saveJSON } from './storage';

export const LAST_ERROR_KEY = 'eschool.lastError';

export const describeError = (e) => ({
  at: new Date().toISOString(),
  message: String((e && e.message) || e || 'خطأ غير معروف').slice(0, 300),
  stack: String((e && e.stack) || '').split('\n').slice(0, 8).join('\n').slice(0, 1200),
});

export const errorReport = (info, version) => [
  'تقرير خطأ من تطبيق Bibo Tutor',
  `الإصدار: ${version || '-'}`,
  `الوقت: ${(info && info.at) || '-'}`,
  `الخطأ: ${(info && info.message) || '-'}`,
  '',
  (info && info.stack) || '',
].join('\n');

export async function saveLastError(e) {
  const info = describeError(e);
  try { await saveJSON(LAST_ERROR_KEY, info); } catch (err) {}
  return info;
}
export const loadLastError = () => loadJSON(LAST_ERROR_KEY, null);

// يستبدل معالج الأخطاء العام. يرجع دالة تعيد المعالج السابق.
export function installCrashGuard(onError) {
  const EU = global.ErrorUtils;
  if (!EU || typeof EU.setGlobalHandler !== 'function') return () => {};
  const prev = typeof EU.getGlobalHandler === 'function' ? EU.getGlobalHandler() : null;
  EU.setGlobalHandler((error, isFatal) => {
    try { onError(error, isFatal); } catch (e) { if (prev) prev(error, isFatal); }
  });
  return () => { try { if (prev) EU.setGlobalHandler(prev); } catch (e) {} };
}
