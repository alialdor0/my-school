// أندرويد يقرأ قيمة AsyncStorage الواحدة عبر نافذة حجمها نحو 2 ميغابايت؛ إن تجاوزتها قد تفشل القراءة وتضيع الحالة.
// كل بيانات الطلاب في مفتاح واحد، فنراقب حجمه وننبّه قبل بلوغ الخطر (الرسومات في المفكرة أكبر ما قد يضخّمه).
export const WARN_CHARS = 1500000;   // تنبيه: احفظ نسخة احتياطية الآن
export const LIMIT_CHARS = 1900000;  // خطر: قريب من الحد
export function sizeLevel(chars) {
  const n = Number(chars) || 0;
  return n >= LIMIT_CHARS ? 'danger' : n >= WARN_CHARS ? 'warn' : 'ok';
}
export const sizeLabel = (chars) => `${((Number(chars) || 0) / 1048576).toFixed(1)} ميغابايت`;
