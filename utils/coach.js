// مدرب المذاكرة: يقرأ سجل الطالب ويقترح مهمة رئيسية واحدة وبديلين، مع سبب واضح ووقت تقديري.
// كل الحسابات محلية. الأولوية: عالية، ثم متوسطة، ثم لاحقة.
import { daysUntil, dueLabel } from './dates';
import { todayKey } from './activity';
import { openErrorIds } from './errors';
import { dueCards, dueInfo } from './srs';
import { chapterProgress } from './stats';
import { qIndex } from './qindex';
import { unseenIds } from './build';
import { daysSince, lastTouchByChapter } from './learningEvents';
import { buildHighlightExam, highlightIndex } from './highlightExam';

const RANK = { high: 0, medium: 1, later: 2 };
export const PRIORITY_LABEL = { high: 'أولوية عالية', medium: 'أولوية متوسطة', later: 'يمكن لاحقاً' };

const task = (id, priority, p) => ({ id, priority, ...p });

export function coachCandidates(gradeId, gp, now = new Date(), ctx = {}) {
  const out = []; const idx = qIndex(gradeId); const today = todayKey(now); const nowMs = now.getTime();
  const errors = gp.errors || {}; const open = openErrorIds(errors);
  const touch = lastTouchByChapter(gp.events);

  // 1) واجب أو اختبار قريب
  const hw = (gp.homework || []).filter((h) => !h.done).sort((a, b) => a.due.localeCompare(b.due));
  const urgent = hw.find((h) => daysUntil(h.due) <= 1);
  if (urgent) {
    out.push(task(`hw:${urgent.id}`, 'high', { icon: daysUntil(urgent.due) < 0 ? '⏰' : '📌', minutes: urgent.kind === 'exam' ? 20 : 15,
      title: `${urgent.kind === 'exam' ? 'استعد لاختبار' : 'أنجز واجب'} ${urgent.subject}`, body: urgent.title,
      why: `موعده ${dueLabel(urgent.due)}`, cta: 'افتح الواجبات', action: { type: 'homework' } }));
  }
  // 2) مسار إنقاذ قائم وغير مؤجل
  const r = gp.rescue;
  if (r && !(r.steps || []).every(Boolean) && !(r.postponedUntil && r.postponedUntil > today)) {
    const n = (r.steps || []).filter(Boolean).length;
    out.push(task('rescue', 'high', { icon: '🛟', minutes: 10, title: 'أكمل تثبيت الباب', body: `${r.subject}: أنجزت ${n} من 3 خطوات`, why: 'نتيجتك السابقة تحتاج إلى تثبيت', cta: 'تابع', action: { type: 'rescue' } }));
  }
  // 3) أخطاء مكررة في باب لم يُراجَع منذ أيام
  const byChapter = {};
  open.forEach((id) => { const h = idx.byId[id]; if (!h || !h.ch) return; const k = `${h.book.id}:${h.ch.id}`; (byChapter[k] = byChapter[k] || { h, ids: [], w: 0 }); byChapter[k].ids.push(id); byChapter[k].w += errors[id].w || 0; });
  const worst = Object.keys(byChapter).map((k) => ({ k, ...byChapter[k] })).filter((x) => x.w >= 2)
    .map((x) => ({ ...x, since: daysSince(touch[x.k], nowMs) })).filter((x) => x.w >= 3 || x.since === null || x.since >= 3)
    .sort((a, b) => b.w - a.w)[0];
  if (worst) {
    out.push(task(`errch:${worst.k}`, 'high', { icon: '🔁', minutes: 5, title: `راجع أخطاءك في ${worst.h.ch.title}`, body: `${worst.ids.length} أسئلة تنتظر`,
      why: `أخطأت ${worst.w} مرات في هذا الباب ${worst.since === null ? 'ولم تراجعه من قبل' : worst.since >= 1 ? `ولم تلمسه منذ ${worst.since} أيام` : 'وراجعته اليوم'}`, cta: 'ابدأ المراجعة', action: { type: 'review', ids: worst.ids.slice(0, 5) } }));
  }
  if (worst && worst.h.ch.lesson && !(gp.lessonsDone || {})[worst.k]) {
    out.push(task(`lesson:${worst.k}`, 'high', { icon: '👣', minutes: 3, title: `ادرس «${worst.h.ch.title}» خطوة بخطوة`, body: 'ثم أعد أسئلة مشابهة', why: 'لم تتعلم درس هذا الباب بعد', cta: 'ابدأ الدرس', action: { type: 'lesson', bookId: worst.h.book.id, chapterId: worst.h.ch.id } }));
  }
  // 4) بطاقات مستحقة
  const due = dueCards(gp.notes || [], today);
  if (due.length) {
    out.push(task('cards', 'medium', { icon: '🃏', minutes: Math.max(2, Math.round(Math.min(due.length, 10) * 0.5)), title: `راجع ${due.length === 1 ? 'بطاقة واحدة' : `${Math.min(due.length, 10)} بطاقات`}`, body: 'قل الجواب بصوتك ثم قارن',
      why: dueInfo(due[0], today).reason, cta: 'ابدأ المراجعة', action: { type: 'cards' } }));
  }
  // 5) أخطاء مفتوحة عامة
  if (open.length) {
    const ids = [...open].sort((a, b) => ((errors[b].w || 0) - (errors[a].w || 0)) || String(errors[a].last).localeCompare(String(errors[b].last))).slice(0, 5);
    out.push(task('errors', 'medium', { icon: '🔁', minutes: 5, title: `راجع ${ids.length === 1 ? 'سؤالاً واحداً' : `${ids.length} أسئلة`} أخطأت فيها`, body: 'مراجعة قصيرة تحوّل الخطأ إلى إتقان',
      why: `عندك ${open.length} أسئلة لم تتقنها بعد`, cta: 'ابدأ المراجعة', action: { type: 'review', ids } }));
  }
  // 6) مهمة مراجعة من المفكرة
  const noteTask = (gp.notes || []).find((n) => n.task && !n.task.done);
  if (noteTask) out.push(task('notes', 'medium', { icon: '📝', minutes: 5, title: 'مهمة مراجعة من مفكرتك', body: noteTask.title, why: 'حوّلتها بنفسك إلى مهمة', cta: 'افتح مفكرتي', action: { type: 'notes' } }));
  // 6b) اختبار على التظليلات: إن ظلل الطالب صفحات ولم يُختبر عليها منذ 3 أيام فأكثر
  const sinceHl = gp.highlightExamAt ? daysSince(new Date(gp.highlightExamAt).getTime(), nowMs) : null;
  if (sinceHl === null || sinceHl >= 3) {
    for (const pdf of (ctx.pdfBooks || [])) {
      const n = highlightIndex(gp, pdf).length; if (!n) continue;
      const r = buildHighlightExam(gradeId, gp, pdf, { scope: 'book', spread: 1, count: 10 });
      if (r.ok) { out.push(task(`hl:${pdf.id}`, 'medium', { icon: '🖍️', minutes: 8, title: `اختبر نفسك على تظليلاتك في ${pdf.title}`, body: `${n} صفحات مظللة`, why: sinceHl === null ? 'ظللت هذه الصفحات ولم تُختبر عليها بعد' : `مرّت ${sinceHl} أيام على آخر اختبار من تظليلاتك`, cta: 'ابدأ', action: { type: 'highlights', pdfBookId: pdf.id } })); break; }
    }
  }
  // 7) متابعة القراءة
  const cont = (gp.recent || []).find((x) => !x.done);
  if (cont) out.push(task('continue', 'later', { icon: '📖', minutes: 10, title: 'تابع من حيث توقفت', body: `${cont.title}${cont.sub ? `، ${cont.sub}` : ''}`, why: 'أنهِ ما بدأته قبل أن تفتح موضوعاً جديداً', cta: 'تابع', action: { type: 'continue', item: cont } }));
  // 8) باب ضعيف
  const cp = chapterProgress(gradeId, gp);
  const weak = idx.chapters.filter((c) => cp[c.key].best !== null && cp[c.key].best < 60).sort((a, b) => cp[a.key].best - cp[b.key].best)[0];
  if (weak) out.push(task(`weak:${weak.key}`, 'later', { icon: '🎯', minutes: 10, title: `راجع ${weak.ch.title}`, body: weak.subject, why: `آخر نتيجة لك فيه ${cp[weak.key].best} من 100`, cta: 'افتح الملخص', action: { type: 'chapter', bookId: weak.book.id, chapterId: weak.ch.id } }));
  // 9) أسئلة جديدة
  const ids = unseenIds(gradeId, gp, 6);
  if (ids.length) out.push(task('quiz', 'later', { icon: '⚡', minutes: 8, title: 'حل مجموعة قصيرة من الأسئلة', body: `${ids.length} أسئلة جديدة`, why: 'لم تحل هذه الأسئلة من قبل', cta: 'ابدأ', action: { type: 'quiz', ids } }));
  out.push(task('library', 'later', { icon: '📚', minutes: 10, title: 'ابدأ من المكتبة', body: 'اختر باباً واقرأ ملخصه', why: 'قراءة قصيرة تكفي لتبدأ', cta: 'افتح المكتبة', action: { type: 'library' } }));
  return out.sort((a, b) => RANK[a.priority] - RANK[b.priority]);
}

// الخطة: مهمة رئيسية وبديلان، بعد استبعاد ما أجّله الطالب اليوم («ليس الآن»).
export function coachPlan(gradeId, gp, now = new Date(), ctx = {}) {
  const dismissed = new Set(((gp.coachDismiss || {})[todayKey(now)]) || []);
  const list = coachCandidates(gradeId, gp, now, ctx).filter((t) => !dismissed.has(t.id));
  return { primary: list[0] || null, others: list.slice(1, 3), total: list.length };
}
