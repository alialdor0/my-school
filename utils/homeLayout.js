// ترتيب أقسام الرئيسية وإخفاؤها. بطاقة «مهمتي الآن» ثابتة في الأعلى دائماً.
export const HOME_SECTIONS = [
  { key: 'goal', label: 'إنجازي اليوم' }, { key: 'recent', label: 'متابعة من حيث توقفت' }, { key: 'plan', label: 'خطة اليوم' },
  { key: 'subjects', label: 'موادي الدراسية' }, { key: 'tip', label: 'نصيحة اليوم' }, { key: 'oldnote', label: 'ملاحظة للمراجعة' },
  { key: 'classes', label: 'حصص اليوم' }, { key: 'homework', label: 'الواجبات والاختبارات' }, { key: 'tools', label: 'أدوات التعلم' }
];
export const DEFAULT_ORDER = HOME_SECTIONS.map((s) => s.key);
export const SIMPLE = ['quick', 'goal', 'subjects']; // الوضع البسيط: المهمة ثم أربعة اختصارات ثم إنجاز اليوم والمواد (الاختصارات لا تُرتَّب ولا تُخفى)
export const labelOf = (k) => (HOME_SECTIONS.find((s) => s.key === k) || { label: k }).label;
// يرجع الترتيب الكامل (مع إضافة الأقسام الجديدة إن لم تكن في ترتيب محفوظ قديم).
export function fullOrder(settings) {
  const saved = Array.isArray(settings.homeOrder) ? settings.homeOrder.filter((k) => DEFAULT_ORDER.includes(k)) : [];
  return [...saved, ...DEFAULT_ORDER.filter((k) => !saved.includes(k))];
}
export function visibleOrder(settings) {
  if (settings.simpleHome) return SIMPLE;
  const hidden = settings.homeHidden || {};
  return fullOrder(settings).filter((k) => !hidden[k]);
}
