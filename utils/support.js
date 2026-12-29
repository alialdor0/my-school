// الدعم والإبلاغ عن مشكلة. التقرير لا يتضمن اسم الطالب ولا إجاباته، بل الإصدار والنظام والصف فقط.
export const SUPPORT_EMAIL = ''; // اكتب بريد الدعم هنا. إن بقي فارغاً يُفتح الإبلاغ عبر قائمة المشاركة.

export const supportReport = ({ version, platform, gradeId }) => [
  'تقرير مشكلة من تطبيق Bibo Tutor',
  `الإصدار: ${version || '-'}`,
  `النظام: ${platform || '-'}`,
  `الصف: ${gradeId || '-'}`,
  '',
  'اكتب هنا وصف المشكلة وما كنت تفعله عندما ظهرت:',
  '',
  '(هذا التقرير لا يتضمن اسمك ولا إجاباتك.)',
].join('\n');

export const supportMailto = (body, to = SUPPORT_EMAIL) =>
  `mailto:${to}?subject=${encodeURIComponent('بلاغ عن مشكلة في تطبيق Bibo Tutor')}&body=${encodeURIComponent(body)}`;
