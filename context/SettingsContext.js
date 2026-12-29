// سياق الإعدادات المستقل: الإعدادات لها تخزينها ومزوّدها، فتغييرها لا يعيد بناء حالة الطالب المخزَّنة.
// لكن useApp() يعرض settings ضمن قيمته، فتغيير أي إعداد ما زال يعيد تصيير مستهلكيه.
// الخطوة الأولى من تقسيم AppContext. useApp() ما زال يعرض settings وupdateSettings للتوافق.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { loadJSON, saveJSONStrict } from '../utils/storage';
import { createPersistQueue } from '../utils/persistQueue';
import { DEFAULT_SETTINGS } from '../utils/profiles';
import { resolveSettings } from '../utils/settingsMigration';

const SETTINGS_KEY = 'school:settings:v1';
const Ctx = createContext(null);
export const useSettingsCtx = () => useContext(Ctx);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const queue = useRef(null);
  if (!queue.current) queue.current = createPersistQueue({ write: (v) => saveJSONStrict(SETTINGS_KEY, v) });

  useEffect(() => {
    (async () => {
      const saved = await loadJSON(SETTINGS_KEY, null);
      const v2 = saved ? null : await loadJSON('school:state:v2', null);
      const v1 = saved || v2 ? null : await loadJSON('school:state:v1', null);
      const s = resolveSettings({ saved, v2, v1 });
      setSettings(s); setReady(true);
      if (!saved) { try { await saveJSONStrict(SETTINGS_KEY, s); } catch (e) {} }
    })();
  }, []);
  useEffect(() => { if (ready) queue.current.schedule(settings); }, [settings, ready]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => { if (st !== 'active') queue.current.flushNow(); });
    return () => sub.remove();
  }, []);

  const updateSettings = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);
  const value = useMemo(() => ({ settings, updateSettings, ready }), [settings, updateSettings, ready]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
