// ملزمة الدرس: ملخص الباب (القاعدة والأمثلة والأخطاء الشائعة والتعريفات والقوانين والجداول) + أهم أسئلته الموسومة inGuide
// بأجوبتها وشروحها. تُبنى من بيانات الكتاب نفسها، وتُحوَّل إلى PDF بالمسار نفسه الذي يستعمله تصدير الكتاب (bookExport).
// منطق صرف يُختبر خارج الواجهة.
import { bookHtml } from './bookExport';

const clean = (s) => String(s == null ? '' : s).trim();

// الجواب الصحيح بنص قابل للقراءة، لكل أنواع الأسئلة (ومنها assemble المحوّل من fill).
export function answerText(q) {
  if (!q) return '';
  switch (q.type) {
    case 'mcq': return clean(q.options && q.options[q.answer]);
    case 'tf': return q.answer ? 'صحيحة' : 'خاطئة';
    case 'tfx': return q.answer ? 'صحيحة' : `خاطئة، والصواب: ${clean(q.fix)}`;
    case 'fill': return clean(q.answer);
    case 'assemble': return clean(q.answer || q.answerText);
    case 'order': return (q.items || []).map((x, i) => `${i + 1}) ${x}`).join(' ← ');
    case 'match': return (q.pairs || []).map((p) => `${p[0]} = ${p[1]}`).join('، ');
    case 'self': return clean(q.model);
    default: return clean(q.answer);
  }
}

// الأسئلة الموسومة inGuide ضمن صفحات الباب، بترتيبها في ملف البيانات.
export function guideQuestions(questions, chapter) {
  const [lo, hi] = chapter.pages;
  return (questions || []).filter((q) => q.inGuide && q.pageRef >= lo && q.pageRef <= hi);
}

const lines = (body) => clean(body).split('\n').map(clean).filter(Boolean);

// كتل صفحة الدرس: [نوع، نص] بأنواع bookExport (h عنوان، p فقرة، l بند، n ملاحظة).
// الملزمة ورقة مراجعة مركّزة وليست نسخة من الملخص: خلاصة ذهبية، ثم التعريفات والقوانين والجداول، ثم أمثلة محلولة بخطواتها،
// ثم الأخطاء الشائعة، ثم أهم الأسئلة بأجوبتها وتعليلها. وللأبواب التي لا درس خطوة بخطوة لها نرجع إلى أقسام الملخص.
export function guideBlocks(chapter, questions) {
  const s = chapter.summary || {}; const b = [];
  const topic = chapter.lesson && chapter.lesson.topics && chapter.lesson.topics[0];
  b.push(['h', chapter.title]);
  if (topic && topic.idea) {
    b.push(['h', 'الخلاصة الذهبية']);
    b.push(['n', `الفكرة الأساسية: ${clean(topic.idea)}`]);
    if (topic.tip) b.push(['n', `القاعدة السريعة: ${clean(topic.tip)}`]);
  } else {
    if (s.intro) b.push(['p', s.intro]);
    (s.sections || []).forEach((x) => { b.push(['h', x.h]); lines(x.body).forEach((l) => b.push([/^\d+\)/.test(l) || /^مثال/.test(l) ? 'l' : 'p', l])); });
  }
  if ((s.definitions || []).length) { b.push(['h', 'التعريفات']); s.definitions.forEach((d) => b.push(['l', `${d.term}: ${d.def}`])); }
  if ((s.formulas || []).length) { b.push(['h', 'القوانين']); s.formulas.forEach((f) => b.push(['l', `${f.name}: ${f.formula}${f.note ? ` (${f.note})` : ''}`])); }
  (s.tables || []).forEach((t) => {
    b.push(['h', t.title]);
    if ((t.headers || []).length) b.push(['n', t.headers.join(' | ')]);
    (t.rows || []).forEach((r) => b.push(['l', r.join(' | ')]));
  });
  if (topic) {
    if ((topic.examples || []).length) { b.push(['h', 'أمثلة محلولة']); topic.examples.forEach((e) => b.push(['l', `مثال: ${clean(e)}`])); }
    if ((topic.steps || []).length) { b.push(['h', 'خطوات الحل']); topic.steps.forEach((x, i) => b.push(['l', `${i + 1}) ${clean(x.title)}: ${clean(x.body)}`])); }
    const mist = (s.sections || []).find((x) => x.h === 'أخطاء شائعة');
    if (mist) { b.push(['h', 'أخطاء شائعة']); lines(mist.body).forEach((l) => b.push(['l', l])); }
  }
  const qs = guideQuestions(questions, chapter);
  if (qs.length) {
    b.push(['h', 'أهم أسئلة الدرس مع أجوبتها']);
    qs.forEach((q, i) => {
      b.push(['p', `${i + 1}) ${clean(q.text)}`]);
      if (q.type === 'mcq') b.push(['l', `الخيارات: ${(q.options || []).join(' ، ')}`]);
      b.push(['n', `${q.type === 'self' ? 'الجواب النموذجي' : 'الجواب'}: ${answerText(q)}`]);
      lines(q.why).forEach((l) => b.push(['n', l]));
    });
  }
  return b;
}

// غلاف الملزمة وفهرسها: المادة والصف والفصل الدراسي وقائمة الدروس بصفحاتها (عناوين الأبواب تحمل نطاق الصفحات).
export function coverBlocks({ book, gradeName, chapters }) {
  const sems = [...new Set(chapters.map((c) => c.semester))].sort();
  const b = [['h', `ملزمة ${book.subject || book.title}`]];
  if (gradeName) b.push(['p', `الصف: ${gradeName}`]);
  const names = sems.map((x) => (x === 1 ? 'الأول' : x === 2 ? 'الثاني' : String(x)));
  b.push(['p', `الفصل الدراسي: ${names.length === 2 ? `${names[0]} و${names[1]}` : names.join('، ')}`]);
  b.push(['p', `عدد الدروس: ${chapters.length}`]);
  b.push(['h', 'فهرس الدروس']);
  chapters.forEach((c) => b.push(['l', c.title]));
  b.push(['n', 'لكل درس: خلاصة ذهبية، وتعريفات وقوانين، وأمثلة محلولة بخطواتها، وأخطاء شائعة، وأهم الأسئلة بأجوبتها وتعليلها.']);
  return b;
}

// pages: [{ label, blocks }] — كل درس صفحة منفصلة. withCover يضيف صفحة الغلاف والفهرس أولاً.
export function guidePages(chapters, questions, cover) {
  const pages = chapters.map((c) => ({ label: c.title, blocks: guideBlocks(c, questions) }));
  return cover ? [{ label: 'الفهرس', blocks: coverBlocks(cover) }, ...pages] : pages;
}

export function guideHtml({ title, chapters, questions, date, cover }) {
  return bookHtml({ title, pages: guidePages(chapters, questions, cover), date });
}

// ملزمة كتاب أو فصل دراسي منه: غلاف وفهرس ثم دروسه بالترتيب.
export function bookGuideHtml({ book, gradeName, chapters, scopeLabel, date }) {
  const list = chapters || book.chapters || [];
  return guideHtml({ title: `${book.title} • ملزمة ${scopeLabel || 'الكتاب'}`, chapters: list, questions: book.questions, date, cover: { book, gradeName, chapters: list } });
}
