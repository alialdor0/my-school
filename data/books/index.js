import { SAMPLE_BOOKS } from './sample';
import { AR1 } from './m2/m2-arabic-1';
import { AR2 } from './m2/m2-arabic-2';
import { ISL } from './m2/m2-islamic';
import { BIO } from './m2/m2-biology';
import { SOC } from './m2/m2-social';
import { PHY } from './m2/m2-physics';
import { MTH } from './m2/m2-math';
import { ENG } from './m2/m2-english';
import { ETH } from './m2/m2-ethics';
import { COMP } from './m2/m2-computer';
import { CHEM } from './m2/m2-chemistry';
import { P5_SOC } from './p5/p5-social';
import { P5_ISL } from './p5/p5-islamic';
import { P5_MATH } from './p5/p5-math';
import { P5_MEX } from './p5/p5-mathex';
import { P5_SCI } from './p5/p5-science';
import { P5_AR } from './p5/p5-arabic';
import { P5_EN } from './p5/p5-english';
import { P6_ISL } from './p6/p6-islamic';
import { P6_AR } from './p6/p6-arabic';
import { P6_MATH } from './p6/p6-math';
import { P6_MATHEX } from './p6/p6-mathex';
import { P6_SOC } from './p6/p6-social';
import { P6_EN } from './p6/p6-english';
import { P6_SCI } from './p6/p6-science';
import M1_AR_LESSONS from './m1/m1-arabic-lessons';
import M1_AR_EXAMS from './m1/m1-arabic-exams';
import M1_AR_NOTES from './m1/m1-arabic-notes';
import M1_AR_PRACTICE from './m1/m1-arabic-practice';
import M1_AR_UNIT_EXAMS from './m1/m1-arabic-unit-exams';
import M3_AR_LESSONS from './m3/m3-arabic-lessons';
import M3_AR_EXAMS from './m3/m3-arabic-exams';
import M3_AR_NOTES from './m3/m3-arabic-notes';
import { buildBook } from './adapter';
import { convertWritten } from '../../utils/assemble';

// كتب حقيقية لكل صف تُضاف هنا. الصفوف التي ليس لها كتب حقيقية تعرض الكتب التجريبية.
// كتب m2 وp6 ملف واحد مكتفٍ بنفسه (الملخصات والدروس والأسئلة داخله) يستورد أدوات الأسئلة من '../qhelp' فقط.
// الاستثناءان: كتاب الحاسوب COMP يستورد m2-computer-summaries، وكتب p5 تستورد p5-<المادة>-summaries من مجلدها.
// كل صف دالة تُستدعى عند أول طلب لكتبه فقط: مع تفعيل Metro للاستيراد الكسول (metro.config.js الاختياري) لا تُنفَّذ وحدات كتب الصفوف
// الأخرى عند فتح التطبيق. بدونه السلوك نفسه تماماً.
const REAL_BOOKS = {
  m1: () => [buildBook({ id: 'm1ar1', subject: 'اللغة العربية', title: 'اللغة العربية: الجزء الأول', lessons: M1_AR_LESSONS, exams: M1_AR_EXAMS, notes: M1_AR_NOTES, practice: M1_AR_PRACTICE, unitExams: M1_AR_UNIT_EXAMS })],
  m3: () => [buildBook({ id: 'm3ar1', subject: 'اللغة العربية', title: 'اللغة العربية: الجزء الأول', lessons: M3_AR_LESSONS, exams: M3_AR_EXAMS, notes: M3_AR_NOTES })],
  m2: () => [AR1, AR2, ISL, BIO, SOC, PHY, MTH, ENG, ETH, COMP, CHEM],
  p5: () => [P5_SOC, P5_ISL, P5_MATH, P5_MEX, P5_SCI, P5_AR, P5_EN],
  p6: () => [P6_SOC, P6_ISL, P6_MATH, P6_MATHEX, P6_SCI, P6_AR, P6_EN],
};

// الأسئلة الكتابية القصيرة (الإكمال والإجابات القصيرة) تتحول إلى «تركيب»: جملة مفرّقة أو حروف أو أرقام يركّبها الطالب.
// تُحوَّل مرة واحدة لكل صف وتُخزَّن، فتبقى المعرّفات والكائنات ثابتة. الإجابات الطويلة تبقى كما هي.
const CONVERTED = {};
export const getBooks = (gradeId) => {
  if (!CONVERTED[gradeId]) {
    CONVERTED[gradeId] = (REAL_BOOKS[gradeId] ? REAL_BOOKS[gradeId]() : SAMPLE_BOOKS).map((b) => (b.keepWritten ? b : { ...b, questions: convertWritten(b.questions).questions }));
  }
  return CONVERTED[gradeId];
};
export const isSampleContent = (gradeId) => !REAL_BOOKS[gradeId];

const inPages = (q, [from, to]) => q.pageRef >= from && q.pageRef <= to;

// اختبار صفحات باب واحد.
export function chapterExam(gradeId, book, ch) {
  return {
    id: `${gradeId}-${book.id}-${ch.id}`, title: `اختبار ${book.subject ? '' : `${book.title}: `}${ch.title}`, kind: 'pages', semester: ch.semester, subject: book.subject || book.title, bookTitle: book.title,
    // كتاب له اختبار قواعد موحد للوحدة: زر «اختبار الباب» لا يعرض غير القواعد.
    questions: book.chapterPool ? (book.chapterPool[ch.id] || []) : book.questions.filter((q) => inPages(q, ch.pages)),
  };
}

// الامتحانات الشهرية المؤلَّفة يدوياً في ملف الكتاب (book.monthlyExams): امتحان واحد لكل نموذج (A وB وC...).
// تُوسَم كل مسألة بعنوان الباب الذي تقيسه (chapterTitle) فيظهر في تقرير النتيجة أداء الطالب في كل موضوع.
export function monthlyExamsOf(gradeId, book) {
  const out = [];
  (book.monthlyExams || []).forEach((m) => m.forms.forEach((f) => {
    out.push({
      id: `${gradeId}-${book.id}-${m.id}-${f.key}`, title: `${m.title} • ${f.title}`, kind: 'monthly', semester: m.semester, subject: book.subject || book.title, bookTitle: book.title,
      durationMinutes: m.durationMinutes, totalMarks: m.totalMarks, passMark: m.passMark, topics: m.topics,
      questions: f.questions.map((q) => { const c = book.chapters.find((x) => x.id === q.topicId); return { ...q, chapterTitle: c ? c.title : '' }; }),
    });
  }));
  return out;
}

// اختبار الفصل الدراسي الكامل للكتاب.
export function semesterExam(gradeId, book, semester) {
  const chs = book.chapters.filter((c) => c.semester === semester);
  return {
    id: `${gradeId}-${book.id}-sem${semester}`, title: `اختبار ${book.title}: الفصل ${semester === 1 ? 'الأول' : 'الثاني'} الشامل`, kind: 'semester', semester, subject: book.subject || book.title, bookTitle: book.title,
    questions: book.questions.filter((q) => chs.some((c) => inPages(q, c.pages))),
  };
}
