import { getBooks, chapterExam, semesterExam, monthlyExamsOf } from './books';

// كل الاختبارات المتاحة للصف: اختبار لكل باب، واختبار شامل لكل فصل دراسي، والامتحانات الشهرية المؤلَّفة.
export function getExams(gradeId) {
  const out = [];
  getBooks(gradeId).forEach((book) => {
    if (!book.chapterPool) {
      book.chapters.forEach((ch) => out.push(chapterExam(gradeId, book, ch)));
      [1, 2].forEach((s) => { const ex = semesterExam(gradeId, book, s); if (ex.questions.length) out.push(ex); });
    }
    monthlyExamsOf(gradeId, book).forEach((ex) => out.push(ex));
  });
  return out.filter((e) => e.questions.length);
}
