// شهادة الإنجاز: تُنشأ عند إكمال باب أو مادة أو فصل دراسي بنجاح.
import { chapterProgress } from './stats';
import { qIndex } from './qindex';

const mean = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const PASS = 50;

export function eligibility(gradeId, gp) {
  const idx = qIndex(gradeId); const cp = chapterProgress(gradeId, gp);
  const passed = (c) => cp[c.key].best !== null && cp[c.key].best >= PASS;
  const chapters = idx.chapters.map((c) => ({ id: `ch:${c.key}`, label: c.ch.title, sub: c.subject, ok: passed(c), percent: cp[c.key].best, left: passed(c) ? 0 : 1 }));
  const subjects = idx.subjects.map((s) => {
    const chs = idx.chapters.filter((c) => c.subject === s); const left = chs.filter((c) => !passed(c)).length;
    return { id: `sub:${s}`, label: s, sub: 'مادة كاملة', ok: chs.length > 0 && left === 0, percent: chs.length && !left ? mean(chs.map((c) => cp[c.key].best)) : null, left };
  });
  const sems = [1, 2].map((n) => {
    const chs = idx.chapters.filter((c) => c.ch.semester === n); const left = chs.filter((c) => !passed(c)).length;
    return { id: `sem:${n}`, label: n === 1 ? 'الفصل الدراسي الأول' : 'الفصل الدراسي الثاني', sub: 'كل المواد', ok: chs.length > 0 && left === 0, percent: chs.length && !left ? mean(chs.map((c) => cp[c.key].best)) : null, left };
  });
  return { chapters, subjects, sems };
}

export const phraseFor = (p) => (p >= 90 ? 'بتفوق وامتياز' : p >= 75 ? 'بجدارة واجتهاد' : 'بجهد مشكور، وفقك الله في المزيد');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function certificateHtml({ name, school, section, gradeName, title, kindLabel, percent, date }) {
  return `<html dir="rtl" lang="ar"><head><meta charset="utf-8"/><style>
body{font-family:-apple-system,Arial,sans-serif;margin:0;padding:28px;color:#1B2A24}
.frame{border:6px double #1F5C4A;padding:36px 28px;text-align:center;min-height:620px}
h1{color:#1F5C4A;font-size:38px;margin:0 0 6px}.k{color:#8A5A00;font-size:20px;margin-bottom:26px}
.n{font-size:34px;font-weight:bold;margin:14px 0}.t{font-size:26px;margin:12px 0;color:#1F5C4A}
.p{font-size:20px;margin:10px 0}.s{margin-top:40px;color:#555;font-size:15px}</style></head><body><div class="frame">
<h1>شهادة إنجاز</h1><div class="k">${esc(kindLabel)}</div>
<div class="p">يشهد تطبيق Bibo Tutor بأن الطالب</div><div class="n">${esc(name)}</div>
<div class="p">${esc(school)}، الصف ${esc(gradeName)}، الشعبة ${esc(section)}</div>
<div class="p">قد أتمّ بنجاح</div><div class="t">${esc(title)}</div>
${percent !== null && percent !== undefined ? `<div class="p">بنسبة نجاح ${percent} من 100</div>` : ''}
<div class="p">${esc(phraseFor(percent || 0))}</div><div class="s">${esc(date)}</div></div></body></html>`;
}
