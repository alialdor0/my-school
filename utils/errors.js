// مركز مراجعة الأخطاء: لكل سؤال أخطأ فيه الطالب سجل: w عدد الأخطاء، r الإجابات الصحيحة المتتالية بعد آخر خطأ، m متقن، g أُعطيت جوهرة الإتقان.
// تكرار متباعد: بعد الخطأ يستحق السؤال المراجعة فوراً، ثم يعود بعد يوم و3 و7 و14 و30 يوماً، ويُتقَن بعد الإجابة الصحيحة في آخرها.
// الإجابة الصحيحة قبل الموعد لا تقدّم السؤال في السلّم.
export const INTERVAL_DAYS = [1, 3, 7, 14, 30];
export const MASTER_AFTER = INTERVAL_DAYS.length + 1;
export const SESSION_SIZE = 5;
const DAY = 86400000;
const plusDays = (iso, d) => { const t = new Date(iso).getTime(); return Number.isNaN(t) ? iso : new Date(t + d * DAY).toISOString(); };

export function applyDetails(errors, details, nowIso) {
  const next = { ...(errors || {}) }; let gems = 0;
  details.forEach(({ q, fraction }) => {
    if (!q || !q.id) return;
    const e = next[q.id];
    if (fraction < 1) {
      next[q.id] = { w: (e ? e.w : 0) + 1, r: 0, first: e ? e.first : nowIso, last: nowIso, m: false, g: e ? !!e.g : false, due: nowIso };
    } else if (e && !e.m && !(e.due && e.due > nowIso)) {
      const r = (e.r || 0) + 1; const m = r >= MASTER_AFTER;
      const g = e.g || m;
      if (m && !e.g) gems += 1;
      next[q.id] = { ...e, r, m, g, ...(m ? { mAt: nowIso } : { due: plusDays(nowIso, INTERVAL_DAYS[Math.min(r - 1, INTERVAL_DAYS.length - 1)]) }) };
    }
  });
  return { errors: next, gems };
}

export function setMastered(errors, id, value) {
  const e = (errors || {})[id]; if (!e) return { errors, gems: 0 };
  const gems = value && !e.g ? 1 : 0;
  return { errors: { ...errors, [id]: { ...e, m: !!value, r: value ? Math.max(e.r || 0, MASTER_AFTER) : 0, g: e.g || value, ...(value ? { mAt: new Date().toISOString() } : {}) } }, gems };
}

export const openErrorIds = (errors) => Object.keys(errors || {}).filter((id) => !errors[id].m);
export function errorStats(errors) {
  const ids = Object.keys(errors || {}); const m = ids.filter((id) => errors[id].m).length;
  return { total: ids.length, mastered: m, open: ids.length - m, percent: ids.length ? Math.round((m / ids.length) * 100) : 0 };
}

// الأسئلة التي حان موعد مراجعتها (القديم بلا موعد يُعدّ مستحقاً)، الأقدم موعداً أولاً.
export function dueIds(errors, nowIso) {
  const e = errors || {};
  return Object.keys(e).filter((id) => !e[id].m && (!e[id].due || e[id].due <= nowIso))
    .sort((a, b) => String(e[a].due || e[a].first || '').localeCompare(String(e[b].due || e[b].first || '')));
}
export const sessionIds = (errors, nowIso, n = SESSION_SIZE) => dueIds(errors, nowIso).slice(0, n);
export function dueLabel(entry, nowIso) {
  if (!entry || entry.m) return '';
  if (!entry.due || entry.due <= nowIso) return 'اليوم';
  const days = Math.ceil((new Date(entry.due).getTime() - new Date(nowIso).getTime()) / DAY);
  return days <= 1 ? 'غداً' : days === 2 ? 'بعد يومين' : `بعد ${days} أيام`;
}
