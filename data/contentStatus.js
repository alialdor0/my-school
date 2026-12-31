// حالة اكتمال محتوى كل صف، حتى لا يظن الطالب أن كل الصفوف مكتملة.
import { isSampleContent } from './books';

export const VERIFIED = { state: 'verified', label: 'محتوى متحقق منه', note: 'كتب هذا الصف وأسئلتها وملخصاتها مكتملة.' };
export const PARTIAL = { state: 'partial', label: 'نسخة تجريبية غير مكتملة', note: 'أسئلة هذا الصف نماذج لعرض الشكل وليست من منهجه، وستُستبدل بأسئلة كتبه. لا تعتمد عليها في دراستك.' };

// الصفوف المتحقق منها صراحة. غيرها يُحدَّد بحسب وجود كتب فعلية أو نماذج تجريبية.
// الأول والثالث المتوسط والرابع الإعدادي: بعض المواد وما زالت مسودة.
export const DRAFT_ARABIC = { state: 'partial', label: 'بعض المواد، مسودة قيد المراجعة', note: 'المتوفر لهذا الصف بعض المواد فقط، ولم تُراجع بعد. راجع الإجابات مع كتابك ومدرسك.' };
export const DRAFT_SOME = { state: 'partial', label: 'بعض المواد ما زالت مسودة', note: 'الفيزياء والكيمياء والإنكليزي محدَّثة ولم تُراجع بعد. راجع الإجابات مع كتابك ومدرسك.' };
export const CONTENT_STATUS = { m1: DRAFT_ARABIC, m2: DRAFT_SOME, m3: DRAFT_ARABIC, h4: DRAFT_ARABIC, h4s: DRAFT_ARABIC };

export function contentStatusOf(gradeId) {
  if (CONTENT_STATUS[gradeId]) return CONTENT_STATUS[gradeId];
  return isSampleContent(gradeId) ? PARTIAL : VERIFIED;
}
export const isPartial = (gradeId) => contentStatusOf(gradeId).state === 'partial';
