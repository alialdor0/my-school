import React, { useEffect, useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { FREE_TRIES, checkPin, lockRemainingMs, nextFail } from '../utils/pin';
import { loadJSON, saveJSON } from '../utils/storage';
import { Btn, Card, Field, Txt } from '../components/UI';
import BiboCharacter from '../components/BiboCharacter';

const KEY = 'eschool.pinFails';

// قفل التطبيق برقم سري من أربعة أرقام، مع تعليق مؤقت بعد المحاولات الخاطئة المتكررة.
export default function Lock({ onUnlock }) {
  const { theme, settings, updateSettings } = useApp();
  const [pin, setPin] = useState('');
  const [st, setSt] = useState(null);     // { n, until }
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => { let on = true; loadJSON(KEY, null).then((v) => { if (on) { setSt(v); setReady(true); } }); return () => { on = false; }; }, []);

  const left = lockRemainingMs(st, now);
  useEffect(() => {
    if (left <= 0) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [left > 0]);

  const msg = (ms) => { const s = Math.ceil(ms / 1000); return s >= 60 ? `${Math.ceil(s / 60)} دقيقة` : `${s} ثانية`; };

  const go = () => {
    const t = Date.now();
    if (lockRemainingMs(st, t) > 0) return;
    const chk = checkPin('app', pin, settings.appPin);
    if (chk.ok) { if (chk.upgrade) updateSettings({ appPin: chk.upgrade }); setPin(''); saveJSON(KEY, { n: 0, until: 0 }); onUnlock(); return; }
    const nx = nextFail(st, t); setSt(nx); setNow(t); setPin(''); saveJSON(KEY, nx);
    const wait = lockRemainingMs(nx, t);
    Alert.alert('رقم خاطئ', wait > 0 ? `تعذّر الفتح مؤقتاً. حاول بعد ${msg(wait)}.` : `تحقق من الرقم السري وأعد المحاولة. المحاولات المتبقية قبل التعليق المؤقت: ${Math.max(0, FREE_TRIES - nx.n)}.`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Txt size={28} weight="800" accessibilityRole="header" style={{ marginTop: 40, marginBottom: 12 }}>التطبيق مقفل</Txt>
        <BiboCharacter state="sleep" size={72} silent layout="row" style={{ marginBottom: 12 }} message="بيبو نائم. اكتب رقمك لأوقظه." />
        {left > 0 ? <Card><Txt weight="700" color={theme.danger} accessibilityLiveRegion="polite">{`محاولات خاطئة كثيرة. حاول بعد ${msg(left)}.`}</Txt></Card> : null}
        <Field label="الرقم السري" value={pin} onChangeText={setPin} keyboardType="number-pad" secureTextEntry maxLength={4} />
        <Btn title="فتح" disabled={!ready || left > 0 || pin.length !== 4} onPress={go} />
        <Btn title="نسيت الرقم؟" kind="outline" onPress={() => Alert.alert('نسيت الرقم', 'لا يمكن استرجاع الرقم السري. يمكنك حذف التطبيق وإعادة تثبيته ثم استعادة بياناتك من نسخة احتياطية احتفظت بها.')} />
      </ScrollView>
    </SafeAreaView>
  );
}
