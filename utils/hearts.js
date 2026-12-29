// القلوب: حدّ للأخطاء في التدريب. يعود قلب كل 30 دقيقة، ويعود قلب بكل خطأ يصححه الطالب في المراجعة.
export const MAX_HEARTS = 5;
export const REGEN_MS = 30 * 60000;

export function heartsNow(h, now = Date.now()) {
  if (!h || !Number.isFinite(h.n) || h.n >= MAX_HEARTS) return { n: MAX_HEARTS, at: now };
  const at = Number.isFinite(h.at) && h.at <= now ? h.at : now;
  const gained = Math.floor((now - at) / REGEN_MS);
  const n = Math.min(MAX_HEARTS, Math.max(0, h.n) + gained);
  return { n, at: n >= MAX_HEARTS ? now : at + gained * REGEN_MS };
}
export function changeHearts(h, delta, now = Date.now()) {
  const c = heartsNow(h, now);
  return { n: Math.max(0, Math.min(MAX_HEARTS, c.n + delta)), at: c.at };
}
export const minutesToNext = (h, now = Date.now()) => {
  const c = heartsNow(h, now);
  return c.n >= MAX_HEARTS ? 0 : Math.max(1, Math.ceil((c.at + REGEN_MS - now) / 60000));
};
// اختبارات المراجعة لا تُغلق ولا تُنقص قلوباً، بل تعيدها.
export const isReviewExam = (exam) => !!(exam && (exam.review || exam.kind === 'rescue' || exam.rescueStep));
