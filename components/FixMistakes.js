// تصحيح الأخطاء بعد النتيجة: تُعرض الأسئلة الخاطئة واحداً واحداً، ومن يصححها يأخذ درجتها كاملة.
// لا يُعرض الجواب الصحيح: يظهر «صح» أو «خطأ» فقط، ويستطيع الطالب إعادة المحاولة أو التخطي.
import React, { useState } from 'react';
import { AccessibilityInfo, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { isAnswered, isFixed } from '../utils/exam';
import { fail, success } from '../utils/feedback';
import Question from './Questions';
import { Btn, Card, Txt } from './UI';

export default function FixMistakes({ questions, onDone }) {
  const { theme } = useApp();
  const [list] = useState(questions);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState(undefined);
  const [res, setRes] = useState(null); // null | 'ok' | 'bad'
  const [tries, setTries] = useState(0);
  const [fixed, setFixed] = useState([]);
  const q = list[i];
  if (!q) return null;
  const last = i === list.length - 1;

  const check = () => {
    const ok = isFixed(q, ans);
    setRes(ok ? 'ok' : 'bad');
    if (ok) { setFixed((f) => [...f, q.id]); success(); } else fail();
    try { AccessibilityInfo.announceForAccessibility(ok ? 'صح' : 'خطأ'); } catch (e) {}
  };
  const retry = () => { setAns(undefined); setRes(null); setTries(tries + 1); };
  const next = () => { if (last) onDone(fixed); else { setI(i + 1); retry(); } };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Txt size={22} weight="800" accessibilityRole="header">{`تصحيح الأخطاء: ${i + 1} من ${list.length}`}</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>إذا صححت السؤال أخذت درجته كاملة.</Txt>
      <Question key={`${q.id}:${tries}`} q={q} answer={ans} onChange={(v) => { if (res !== 'ok') { setAns(v); setRes(null); } }} />
      {res ? (
        <Card style={{ borderColor: res === 'ok' ? theme.primary : theme.danger, borderWidth: 2 }}>
          <Txt size={20} weight="800" color={res === 'ok' ? theme.primary : theme.danger} accessibilityLiveRegion="polite">{res === 'ok' ? '✓ صح' : '✗ خطأ'}</Txt>
        </Card>
      ) : null}
      {!res ? <Btn title="تحقق" disabled={!isAnswered(ans)} onPress={check} /> : null}
      {res === 'bad' ? <Btn title="حاول مرة أخرى" onPress={retry} /> : null}
      <View style={{ marginTop: 8 }}>
        <Btn title={res === 'ok' ? (last ? 'اعرض مجموعي' : 'السؤال التالي') : (last ? 'إنهاء التصحيح' : 'تخطَّ هذا السؤال')} kind={res === 'ok' ? undefined : 'outline'} onPress={next} />
        <Btn title="العودة إلى النتيجة" kind="outline" onPress={() => onDone(fixed)} />
      </View>
    </ScrollView>
  );
}
