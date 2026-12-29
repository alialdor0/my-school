import { HEART_PRICE, addTool, spend, toolsOf } from '../utils/tools';
import { MAX_HEARTS, changeHearts, heartsNow } from '../utils/hearts';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { loadJSON, storageAdapter } from '../utils/storage';
import { createCache, loadSharded, saveSharded } from '../utils/shardedStore';
import { createPersistQueue } from '../utils/persistQueue';
import { useSettingsCtx } from './SettingsContext';
import { pickTheme, FONT_SCALES } from '../theme';
import { setFeedbackSettings } from '../utils/feedback';
import { addSnapshot, backupDue } from '../utils/backup';
import { DEFAULT_SETTINGS, blankProfile, deleteState, hydrate, importState, loginState, logoutState, mapActive } from '../utils/profiles';
import { addSubjDay, addTo, todayKey } from '../utils/activity';
import { appendEvents, makeEvent } from '../utils/learningEvents';
import { STORE_ITEMS } from '../data/store';

const OLD_KEY = 'school:state:v1';
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  // الإعدادات في سياق مستقل (SettingsContext)؛ settings داخل state قديم ومهجور (للترحيل فقط).
  const { settings, updateSettings, ready: settingsReady } = useSettingsCtx();
  const [state, setState] = useState({ activeId: null, profiles: {}, settings: DEFAULT_SETTINGS });
  const [hydrated, setHydrated] = useState(false);
  const [storageStatus, setStorageStatus] = useState({ state: 'idle', lastSavedAt: null, error: null });
  const [storageChars, setStorageChars] = useState(0);
  const cache = useRef(createCache()); // ما كُتب فعلاً لكل طالب، فلا يُعاد كتابة إلا ما تغيّر
  const queue = useRef(null);
  // كل طالب في مفتاح مستقل (utils/shardedStore.js)؛ نراقب حجم أكبر طالب لأنه هو ما يهدد حد القراءة.
  if (!queue.current) queue.current = createPersistQueue({ write: async (v) => { const m = await saveSharded(storageAdapter, v, cache.current); setStorageChars(m.maxChars || 0); }, onStatus: setStorageStatus });
  const live = useRef(state); live.current = state;

  useEffect(() => {
    (async () => {
      const { raw } = await loadSharded(storageAdapter, cache.current);
      const v1 = raw ? null : await loadJSON(OLD_KEY, null);
      setState(hydrate(raw, v1));
      setHydrated(true);
    })();
  }, []);
  // الحفظ عبر طابور: كتابة واحدة بعد 500 م.ث من آخر تغيير، وحفظ فوري عند مغادرة التطبيق.
  useEffect(() => { if (hydrated) queue.current.schedule(state); }, [state, hydrated]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => { if (st !== 'active') queue.current.flushNow(); });
    return () => sub.remove();
  }, []);
  useEffect(() => { setFeedbackSettings(settings); }, [settings]);

  // نسخة احتياطية محلية تلقائية (اختيارية): مرة كل يوم تقريباً عند فتح التطبيق.
  const autoDone = useRef(false);
  useEffect(() => {
    if (!hydrated || autoDone.current) return;
    const s = state; const p = s.profiles[s.activeId];
    if (!settingsReady || !p || !p.user || !settings.autoBackup || !backupDue(settings.lastBackup)) return;
    autoDone.current = true;
    addSnapshot(p, true).then(() => updateSettings({ lastBackup: new Date().toISOString() })).catch(() => {});
  }, [hydrated, settingsReady, state.activeId]);

  const act = useCallback((fn) => setState((s) => mapActive(s, fn)), []);
  const login = useCallback((user) => setState((s) => loginState(s, user)), []);
  const logout = useCallback(() => setState(logoutState), []);
  const deleteStudent = useCallback((id) => setState((s) => deleteState(s, id)), []);
  const importStudent = useCallback((profile) => setState((s) => importState(s, profile)), []);
  const updateUser = useCallback((user) => act((p) => ({ ...p, user })), [act]);
  const setGrade = useCallback((gradeId) => act((p) => ({ ...p, gradeId })), [act]);
  const addGems = useCallback((n) => act((p) => ({ ...p, gems: (p.gems || 0) + n })), [act]);
  const updateProgress = useCallback((gradeId, patch) => act((p) => ({ ...p, progress: { ...p.progress, [gradeId]: { ...(p.progress[gradeId] || {}), ...patch } } })), [act]);
  // تحديث تدريجي آمن: fn(تقدم الصف) يرجع تعديلات، والمفتاح الخاص $gems يضيف جواهر في الخطوة نفسها.
  const patchGrade = useCallback((gradeId, fn) => act((p) => {
    const cur = p.progress[gradeId] || {}; const out = fn(cur) || {};
    const { $gems, ...patch } = out;
    return { ...p, gems: (p.gems || 0) + ($gems || 0), progress: { ...p.progress, [gradeId]: { ...cur, ...patch } } };
  }), [act]);
  // يسجل نشاطاً في يوم اليوم (وقت، صفحات، أسئلة...) وينسب الوقت إلى مادة إن وُجدت.
  const logActivity = useCallback((gradeId, patch, subject) => patchGrade(gradeId, (gp) => {
    const out = { activity: addTo(gp.activity, todayKey(), patch) };
    if (subject && patch.secs) {
      out.subjTime = { ...(gp.subjTime || {}), [subject]: ((gp.subjTime || {})[subject] || 0) + patch.secs };
      out.subjDay = addSubjDay(gp.subjDay, todayKey(), subject, patch.secs);
    }
    return out;
  }), [patchGrade]);
  // تسجيل حدث تعليمي أو أكثر: recordEvents(gradeId, [{ type, ...بيانات }]).
  const recordEvents = useCallback((gradeId, list) => patchGrade(gradeId, (gp) => ({ events: appendEvents(gp.events, list.map((x) => makeEvent(x.type, x))) })), [patchGrade]);
  // منح شارات جديدة مرة واحدة، مع جواهر المكافأة والعناصر المرتبطة بالشارة.
  const grantBadges = useCallback((gradeId, list) => act((p) => {
    const gp = p.progress[gradeId] || {}; const have = gp.badges || {};
    const fresh = list.filter((b) => !have[b.id]);
    if (!fresh.length) return p;
    const now = new Date().toISOString(); const badges = { ...have };
    let gems = p.gems || 0; const owned = [...p.inv.owned]; const log = [...(p.inv.log || [])];
    fresh.forEach((b) => {
      badges[b.id] = now; gems += b.reward || 0;
      STORE_ITEMS.filter((it) => it.requires && it.requires.badge === b.id && !owned.includes(it.id)).forEach((it) => { owned.push(it.id); log.push({ id: it.id, at: now, how: 'badge' }); });
    });
    return { ...p, gems, inv: { ...p.inv, owned, log }, progress: { ...p.progress, [gradeId]: { ...gp, badges } } };
  }), [act]);
  const buy = useCallback((item) => act((p) => ((p.gems || 0) < item.price || p.inv.owned.includes(item.id) ? p
    : { ...p, gems: p.gems - item.price, inv: { ...p.inv, owned: [...p.inv.owned, item.id], log: [...(p.inv.log || []), { id: item.id, at: new Date().toISOString(), how: 'buy' }] } })), [act]);
  const claim = useCallback((item) => act((p) => (p.inv.owned.includes(item.id) ? p
    : { ...p, inv: { ...p.inv, owned: [...p.inv.owned, item.id], log: [...(p.inv.log || []), { id: item.id, at: new Date().toISOString(), how: 'badge' }] } })), [act]);
  const spendTool = useCallback((id) => act((p) => ({ ...p, inv: { ...p.inv, tools: spend(toolsOf(p.inv), id) } })), [act]);
  const buyTool = useCallback((tool) => act((p) => ((p.gems || 0) < tool.price ? p
    : { ...p, gems: p.gems - tool.price, inv: { ...p.inv, tools: addTool(toolsOf(p.inv), tool) } })), [act]);
  const buyHeart = useCallback((gradeId) => act((p) => {
    const gp = p.progress[gradeId] || {};
    if ((p.gems || 0) < HEART_PRICE || heartsNow(gp.hearts).n >= MAX_HEARTS) return p;
    return { ...p, gems: p.gems - HEART_PRICE, progress: { ...p.progress, [gradeId]: { ...gp, hearts: changeHearts(gp.hearts, 1) } } };
  }), [act]);
  const equip = useCallback((cat, id) => act((p) => ({ ...p, inv: { ...p.inv, equipped: { ...p.inv.equipped, [cat]: id } } })), [act]);
  const exportStudent = useCallback(() => { const s = live.current; return s.profiles[s.activeId] || null; }, []);

  const value = useMemo(() => {
    const p = state.profiles[state.activeId] || blankProfile();
    const k = FONT_SCALES[settings.fontSize] || 1;
    const students = Object.keys(state.profiles).filter((id) => state.profiles[id].user).map((id) => ({ id, user: state.profiles[id].user, gradeId: state.profiles[id].gradeId }));
    return {
      hydrated: hydrated && settingsReady, activeId: state.activeId, user: state.profiles[state.activeId] ? p.user : null, gradeId: p.gradeId, gems: p.gems, inv: p.inv, progress: p.progress,
      settings, students, storageStatus, storageChars, retrySave: () => queue.current.flushNow(),
      login, logout, deleteStudent, importStudent, updateUser, setGrade, addGems, updateProgress, patchGrade, logActivity, recordEvents, grantBadges, buy, claim, equip, spendTool, buyTool, buyHeart, updateSettings, exportStudent,
      theme: pickTheme(settings),
      scale: (n) => Math.round(n * k),
    };
  }, [state, settings, hydrated, settingsReady, storageStatus, storageChars, login, logout, deleteStudent, importStudent, updateUser, setGrade, addGems, updateProgress, patchGrade, logActivity, recordEvents, grantBadges, buy, claim, equip, spendTool, buyTool, buyHeart, updateSettings, exportStudent]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
