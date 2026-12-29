import React, { useEffect, useState } from 'react';
import { AppState, BackHandler, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './context/AppContext';
import { SettingsProvider } from './context/SettingsContext';
import ErrorBoundary from './components/ErrorBoundary';
import CrashScreen from './components/CrashScreen';
import { describeError, installCrashGuard, saveLastError } from './utils/crashGuard';
import Login from './screens/Login';
import Pick from './screens/Pick';
import Home from './screens/Home';
import Lock from './screens/Lock';

function Root() {
  const { hydrated, user, gradeId, setGrade, theme, settings } = useApp();
  const [stack, setStack] = useState([]); // سجل الرجوع للشاشات الفرعية
  const [unlocked, setUnlocked] = useState(false);
  const away = React.useRef(0);
  const push = (name, params = {}) => setStack((s) => [...s, { name, ...params }]);
  const pop = () => setStack((s) => s.slice(0, -1));

  useEffect(() => { if (!user) setStack([]); }, [user]); // عند تبديل الطالب

  // القفل يعود بعد غياب التطبيق أكثر من دقيقتين.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => {
      if (st !== 'active') away.current = Date.now();
      else if (away.current && Date.now() - away.current > 120000) { setUnlocked(false); away.current = 0; }
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length) { pop(); return true; }
      return false;
    });
    return () => sub.remove();
  }, [stack]);

  let screen;
  if (!hydrated) screen = <View style={{ flex: 1, backgroundColor: theme.bg }} />;
  else if (settings.appPin && !unlocked) screen = <Lock onUnlock={() => setUnlocked(true)} />; // قبل الدخول: لا تظهر أسماء الطلاب لمن لا يعرف الرقم
  else if (!user) screen = <Login />;
  else {
    const top = stack[stack.length - 1];
    if (top && top.name === 'grade') {
      screen = <Pick mode="grade" stageId={top.stageId} canBack onBack={pop} onGrade={(id) => { setGrade(id); setStack([]); }} />;
    } else if ((top && top.name === 'stage') || !gradeId) {
      screen = <Pick mode="stage" canBack={!!gradeId} onBack={pop} onStage={(id) => push('grade', { stageId: id })} />;
    } else {
      screen = <Home onChangeGrade={() => push('stage')} />;
    }
  }
  return (
    <>
      <StatusBar style={settings.darkMode ? 'light' : 'dark'} />
      {screen}
    </>
  );
}

// يلتقط الاستثناءات التي لا تلتقطها شاشة الخطأ (مثل خطأ داخل دالة زر)، فلا يُغلق التطبيق دون سبب.
function CrashGate({ children }) {
  const [fatal, setFatal] = useState(null);
  useEffect(() => installCrashGuard((e) => { saveLastError(e); setFatal(describeError(e)); }), []);
  if (fatal) return <CrashScreen info={fatal} onRetry={() => setFatal(null)} />;
  return children;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <CrashGate>
        <SettingsProvider>
        <AppProvider>
          <Root />
        </AppProvider>
        </SettingsProvider>
        </CrashGate>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
