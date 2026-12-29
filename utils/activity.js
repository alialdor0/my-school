// سجل النشاط اليومي: كل شيء يُحسب من نشاط تعليمي حقيقي (وقت تعلم، أسئلة، صفحات، دروس)، لا من فتح التطبيق.
import { addDays, parseYmd, ymd } from './dates';

export const todayKey = (d = new Date()) => ymd(d);
const ZERO = { secs: 0, pages: 0, lessons: 0, questions: 0, correct: 0, sessions: 0 };
export const DEFAULT_GOAL = { minutes: 20, questions: 10 };

export const dayOf = (gp, key) => ({ ...ZERO, ...((gp && gp.activity && gp.activity[key]) || {}) });
export const goalOf = (gp) => ({ ...DEFAULT_GOAL, ...((gp && gp.goal) || {}) });

// يضيف قيماً إلى يوم معين ويرجع سجل نشاط جديداً.
export function addTo(activity, key, patch) {
  const cur = { ...ZERO, ...((activity && activity[key]) || {}) };
  Object.keys(patch).forEach((k) => { cur[k] = (cur[k] || 0) + (patch[k] || 0); });
  return { ...(activity || {}), [key]: cur };
}

export const minutesOf = (d) => Math.round(d.secs / 60);
export const isActive = (d) => d.secs >= 60 || d.pages > 0 || d.lessons > 0 || d.questions > 0 || d.sessions > 0;

// نسبة تحقيق الهدف اليومي: متوسط نسبتي الوقت والأسئلة، كل منهما بحد أقصى 100٪.
export function goalPercent(d, goal) {
  const parts = [];
  if (goal.minutes > 0) parts.push(Math.min(1, d.secs / 60 / goal.minutes));
  if (goal.questions > 0) parts.push(Math.min(1, d.questions / goal.questions));
  if (!parts.length) return 0;
  return Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
}

export const LEVEL_NAME = ['لا نشاط', 'نشاط بسيط', 'جلسة متوسطة', 'إنجاز قوي'];
// مستوى اليوم من 0 إلى 3 للتقويم.
export function dayLevel(d, goal) {
  if (!isActive(d)) return 0;
  const pct = goalPercent(d, goal);
  if (pct >= 100 || d.secs >= 30 * 60 || d.questions >= 20) return 3;
  if (pct >= 50 || d.secs >= 15 * 60 || d.questions >= 10) return 2;
  return 1;
}

// عدد الأيام المتتالية النشطة. إن لم يكن اليوم نشطاً بعد، يُحسب من الأمس حتى لا ينكسر التتابع قبل أن ينتهي اليوم.
export function streakOf(activity, today = new Date()) {
  const act = activity || {};
  const on = (d) => isActive({ ...ZERO, ...(act[ymd(d)] || {}) });
  let d = new Date(today);
  if (!on(d)) d = addDays(d, -1);
  let n = 0;
  while (on(d)) { n += 1; d = addDays(d, -1); }
  return n;
}

export function bestStreak(activity) {
  const keys = Object.keys(activity || {}).filter((k) => isActive({ ...ZERO, ...activity[k] })).sort();
  let best = 0; let run = 0; let prev = null;
  keys.forEach((k) => {
    run = prev && ymd(addDays(parseYmd(prev), 1)) === k ? run + 1 : 1;
    best = Math.max(best, run); prev = k;
  });
  return best;
}

// مجموع النشاط في آخر n يوماً.
export function sumDays(activity, n, today = new Date()) {
  const t = { ...ZERO };
  for (let i = 0; i < n; i++) {
    const d = { ...ZERO, ...((activity || {})[ymd(addDays(today, -i))] || {}) };
    Object.keys(ZERO).forEach((k) => { t[k] += d[k]; });
  }
  return t;
}

export function totalSecs(activity) {
  return Object.keys(activity || {}).reduce((s, k) => s + ((activity[k] && activity[k].secs) || 0), 0);
}

export function fmtDuration(secs) {
  const m = Math.round(secs / 60);
  if (m < 60) return `${m} دقيقة`;
  const h = Math.floor(m / 60); const r = m % 60;
  return r ? `${h} ساعة و${r} دقيقة` : `${h} ساعة`;
}

// ثواني كل مادة في كل يوم (آخر 60 يوماً)، لتقرير ولي الأمر الأسبوعي.
export function addSubjDay(subjDay, day, subject, secs) {
  const sd = { ...(subjDay || {}) };
  sd[day] = { ...(sd[day] || {}), [subject]: ((sd[day] || {})[subject] || 0) + secs };
  Object.keys(sd).sort().slice(0, Math.max(0, Object.keys(sd).length - 60)).forEach((k) => { delete sd[k]; });
  return sd;
}
