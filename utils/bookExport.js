// تصدير نص الكتاب إلى ملف PDF منسّق (صفحة أو مدى أو كتاب كامل). الملف مولَّد من النص المستخرج (العناوين والفقرات والبنود)
// وليس الملف الأصلي ولا صور صفحاته. منطق صرف: يبني HTML تحوّله expo-print إلى PDF، ويُختبر خارج الواجهة.
export const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// الحد الأقصى لصفحات الملف الواحد: يكفي لباب أو درس، ولا يسمح بإعادة نشر كتاب كامل (حقوق الكتب المدرسية).
export const MAX_SHARE_PAGES = 40;

// صفحات القارئ (1..count) من الاختيار. from وto رقما صفحتين مطبوعتين (كما في البحث)، وoffset عدد صفحات الغلاف والمقدمة.
export function selectPages({ scope, page, from, to, count, offset = 0 }) {
  const n = Math.max(0, Math.floor(Number(count) || 0));
  if (!n) return [];
  if (scope === 'all') return Array.from({ length: n }, (_, i) => i + 1);
  if (scope === 'range') {
    const hasFrom = Number.isFinite(from); const hasTo = Number.isFinite(to);
    if (!hasFrom && !hasTo) return [];
    let a = hasFrom ? from + offset : 1; let b = hasTo ? to + offset : n;
    if (a > b) [a, b] = [b, a];
    const lo = Math.max(1, a); const hi = Math.min(n, b);
    return lo > hi ? [] : Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
  }
  return Number.isInteger(page) && page >= 1 && page <= n ? [page] : [];
}

// كتل الصفحة [نوع، نص]: من blocks إن وُجدت، وإلا من أسطر النص.
export function blocksOf(book, p) {
  const b = book && book.blocks && book.blocks[String(p)];
  if (Array.isArray(b) && b.length) return b.filter((x) => x && String(x[1] == null ? '' : x[1]).trim());
  const t = (book && book.text && book.text[String(p)]) || '';
  return String(t).split('\n').filter((x) => x.trim()).map((x) => ['p', x]);
}

const CSS = `
@page { margin: 16mm 14mm; }
body { direction: rtl; font-family: -apple-system, 'Geeza Pro', 'Noto Naskh Arabic', 'Noto Sans Arabic', 'Segoe UI', Tahoma, Arial, sans-serif; font-size: 14pt; line-height: 1.9; color: #111827; margin: 0; }
.cover { text-align: center; padding-top: 120px; page-break-after: always; break-after: page; }
.cover h1 { font-size: 30pt; color: #1b5e3b; margin: 0 0 18px; }
.cover p { margin: 6px 0; color: #374151; }
.page { page-break-after: always; break-after: page; }
.page:last-of-type { page-break-after: auto; break-after: auto; }
.pn { text-align: center; color: #6b7280; font-size: 11pt; border-bottom: 1.5px solid #d1d5db; padding-bottom: 4px; margin-bottom: 12px; }
h2 { font-size: 18pt; color: #1b5e3b; margin: 16px 0 6px; line-height: 1.6; }
p { margin: 6px 0; text-align: start; }
.item { border-right: 3px solid #2e8b57; padding-right: 10px; }
.note { font-size: 11.5pt; color: #4b5563; background: #f3f4f6; padding: 6px 10px; border-radius: 6px; }
.fig { font-size: 12.5pt; border: 1px dashed #9ca3af; padding: 6px 10px; border-radius: 6px; }
.empty { color: #6b7280; text-align: center; }
.foot { margin-top: 18px; padding-top: 8px; border-top: 1px solid #d1d5db; font-size: 10.5pt; color: #6b7280; }
`;

const CLS = { h: ['h2', ''], l: ['p', ' class="item"'], n: ['p', ' class="note"'], d: ['p', ' class="fig"'] };
// dir="auto": الفقرة الإنجليزية تنتظم من اليسار والعربية من اليمين، دون خلط
const renderBlock = ([kind, text]) => { const [tag, cls] = CLS[kind] || ['p', '']; return `<${tag}${cls} dir="auto">${esc(text)}</${tag}>`; };

// pages: [{ label, blocks }] . multi: أكثر من صفحة (يضيف غلافاً). date: نص التاريخ.
export function bookHtml({ title, pages, date }) {
  const multi = pages.length > 1;
  const head = multi
    ? `<section class="cover"><h1>${esc(title)}</h1><p>${esc(pages[0].label)} إلى ${esc(pages[pages.length - 1].label)}</p><p>${pages.length} صفحة</p>${date ? `<p>${esc(date)}</p>` : ''}</section>`
    : '';
  const body = pages.map((p) => `<section class="page"><div class="pn">${esc(multi ? p.label : `${title} • ${p.label}`)}</div>${p.blocks.length ? p.blocks.map(renderBlock).join('') : '<p class="empty">لا يوجد نص لهذه الصفحة.</p>'}</section>`).join('');
  const foot = `<div class="foot">هذا الملف نص مستخرج من كتاب «${esc(title)}» لأغراض الدراسة الشخصية، وليس الملف الأصلي. قد يختلف تنسيقه وترقيم صفحاته عن الأصل، وقد تظهر فيه أخطاء بسيطة.</div>`;
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${CSS}</style></head><body>${head}${body}${foot}</body></html>`;
}

export const hasAnyText = (pages) => pages.some((p) => p.blocks.length > 0);
// عتبة التنبيه قبل إنشاء ملف كبير (يستغرق وقتاً وذاكرة)
export const BIG_EXPORT_PAGES = 120;

// يرجع صفحات المشاركة بعد تطبيق الحد الأقصى: أكثر منه لا يُشارك أي شيء (لا قص صامت)، ويُبلغ الطالب بالسبب.
export const limitShare = (pages) => (pages.length > MAX_SHARE_PAGES ? { pages: [], tooMany: true } : { pages, tooMany: false });
