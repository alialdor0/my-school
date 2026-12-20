// المتابعة الأسرية المحلية: ملخص بسيط لولي الأمر أو المعلم على الجهاز نفسه، يحميه رقم سري من أربعة أرقام.
import React, { useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { sha256, toB64, utf8 } from '../utils/crypto';
import { dayLevel, dayOf, fmtDuration, goalOf, sumDays, todayKey } from '../utils/activity';
import { daysUntil, dueLabel } from '../utils/dates';
import { identityOf, overview } from '../utils/stats';
import { checkPin, makePin } from '../utils/pin';
import { Back, Btn, Card, Field, H, Txt } from '../components/UI';
import Oral from './Oral';
import ParentBrief from '../components/ParentBrief';
import ShareProgress from './ShareProgress';
import ImportProgress from './ImportProgress';


export default function Family({ onBack }) {
  const { theme, user, gradeId, progress, settings, updateSettings } = useApp();
  const [pin, setPin] = useState(''); const [pin2, setPin2] = useState('');
  const [open, setOpen] = useState(false);
  const [oral, setOral] = useState(false);
  const [view, setView] = useState(null); // share | import
  const has = !!settings.parentPin;
  const valid = /^\d{4}$/.test(pin);

  if (!has) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Back onPress={onBack} label="رجوع إلى ملفي" />
        <Txt size={26} weight="800" accessibilityRole="header">المتابعة الأسرية</Txt>
        <Card><Txt color={theme.sub}>اختر رقماً سرياً من أربعة أرقام لولي الأمر أو المعلم ليفتح ملخص نشاط الطالب. هذا قفل بسيط وليس تشفيراً.</Txt></Card>
        <Field label="الرقم السري (4 أرقام)" value={pin} onChangeText={setPin} keyboardType="number-pad" secureTextEntry maxLength={4} />
        <Field label="أعد كتابة الرقم" value={pin2} onChangeText={setPin2} keyboardType="number-pad" secureTextEntry maxLength={4} />
        <Btn title="حفظ الرقم السري" disabled={!valid || pin !== pin2} onPress={() => { updateSettings({ parentPin: makePin('pin', pin) }); setPin(''); setPin2(''); setOpen(true); }} />
        {valid && pin2.length === 4 && pin !== pin2 ? <Txt color={theme.danger}>الرقمان غير متطابقين.</Txt> : null}
      </ScrollView>
    );
  }
  if (!open) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Back onPress={onBack} label="رجوع إلى ملفي" />
        <Txt size={26} weight="800" accessibilityRole="header">المتابعة الأسرية</Txt>
        <Field label="الرقم السري" value={pin} onChangeText={setPin} keyboardType="number-pad" secureTextEntry maxLength={4} />
        <Btn title="فتح" disabled={!valid} onPress={() => { const chk = checkPin('pin', pin, settings.parentPin); if (chk.ok) { if (chk.upgrade) updateSettings({ parentPin: chk.upgrade }); setOpen(true); setPin(''); } else { Alert.alert('رقم خاطئ', 'تحقق من الرقم السري وأعد المحاولة.'); setPin(''); } }} />
      </ScrollView>
    );
  }

  if (oral) return <Oral onBack={() => setOral(false)} />;
  if (view === 'share') return <ShareProgress onBack={() => setView(null)} />;
  if (view === 'import') return <ImportProgress onBack={() => setView(null)} />;
  const gp = progress[gradeId] || {}; const o = overview(gradeId, gp); const id = identityOf(o);
  const goal = goalOf(gp); const wk = sumDays(gp.activity, 7);
  let activeDays = 0; for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (dayLevel(dayOf(gp, k), goal) > 0) activeDays += 1; }
  const late = (gp.homework || []).filter((h) => !h.done && daysUntil(h.due) < 0);
  const withAvg = o.subs.filter((s) => s.avg !== null).sort((a, b) => b.avg - a.avg);
  const strong = withAvg.filter((s) => s.avg >= 75).slice(0, 3); const weak = o.subs.filter((s) => (s.avg !== null && s.avg < 60) || s.openErrors >= 3).slice(0, 3);
  const recent = [...(gp.results || [])].filter((r) => r.kind === 'pages' || r.kind === 'semester').slice(-5).reverse();

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى ملفي" />
      <Txt size={26} weight="800" accessibilityRole="header">متابعة الطالب</Txt>
      <Card><Txt size={20} weight="800">{user.name}</Txt><Txt color={theme.sub}>{`${user.school}، الشعبة ${user.section}`}</Txt><Txt color={theme.primary} weight="700" style={{ marginTop: 4 }}>{id.name}</Txt></Card>
      <ParentBrief gradeId={gradeId} gp={gp} user={user} />
      <Card style={{ borderColor: theme.primary, borderWidth: 2 }}>
        <Txt weight="800" size={18}>اختبار شفهي للطالب</Txt>
        <Txt color={theme.sub}>أنت تسأل والإجابة النموذجية أمامك، والطالب يجيب بصوته دون كتابة. تُحفظ النتيجة في سجله.</Txt>
        <Btn title="ابدأ اختباراً شفهياً" onPress={() => setOral(true)} />
      </Card>
      <Card>
        <Txt weight="800" size={18}>مشاركة التقدم</Txt>
        <Txt color={theme.sub}>أرسل ملخصاً مشفراً للقراءة فقط، أو اطّلع على حزمة وصلتك.</Txt>
        <Btn title="مشاركة تقدمي (مشفر)" kind="outline" onPress={() => setView('share')} />
        <Btn title="استيراد حزمة تقدم" kind="outline" onPress={() => setView('import')} />
      </Card>
      <H>نشاط آخر 7 أيام</H>
      <Card>
        <Txt>{`أيام النشاط: ${activeDays} من 7`}</Txt>
        <Txt>{`وقت التعلم: ${fmtDuration(wk.secs)}`}</Txt>
        <Txt>{`الأسئلة المحلولة: ${wk.questions}، الصحيحة منها: ${wk.correct}`}</Txt>
        <Txt>{`الصفحات والدروس: ${wk.pages} صفحة، ${wk.lessons} درس`}</Txt>
        <Txt color={theme.sub}>{`أيام متتالية الآن: ${o.streak}`}</Txt>
      </Card>
      <H>التقدم</H>
      <Card>
        <Txt>{`المعدل العام: ${o.avgAll === null ? 'لا اختبارات بعد' : `${o.avgAll} من 100`}`}</Txt>
        <Txt>{`الأخطاء: أتقن ${o.er.mastered} من ${o.er.total}`}</Txt>
        <Txt>{`جلسات التركيز: ${o.sessions}`}</Txt>
      </Card>
      <H>المهام المتأخرة</H>
      {late.length ? late.map((h) => <Card key={h.id}><Txt weight="700" color={theme.danger}>{`${h.subject}: ${h.title}`}</Txt><Txt color={theme.sub}>{dueLabel(h.due)}</Txt></Card>) : <Card><Txt color={theme.sub}>لا توجد مهام متأخرة.</Txt></Card>}
      <H>نقاط القوة والاحتياج</H>
      <Card>
        <Txt weight="700" color={theme.primary}>نقاط القوة</Txt>
        <Txt>{strong.length ? strong.map((s) => `${s.name} (${s.avg})`).join('، ') : 'تظهر بعد أن يحل الطالب اختبارات أكثر.'}</Txt>
        <Txt weight="700" color={theme.danger} style={{ marginTop: 8 }}>تحتاج إلى دعم</Txt>
        <Txt>{weak.length ? weak.map((s) => `${s.name}${s.avg !== null ? ` (${s.avg})` : ''}`).join('، ') : 'لا توجد مواد تحتاج دعماً الآن.'}</Txt>
      </Card>
      {recent.length ? <View2 recent={recent} /> : null}
      <Btn title="تغيير الرقم السري" kind="outline" onPress={() => { updateSettings({ parentPin: '' }); setOpen(false); }} />
      <Btn title="إغلاق" onPress={onBack} />
    </ScrollView>
  );
}
function View2({ recent }) {
  const { theme } = useApp();
  return (<><H>آخر النتائج</H>{recent.map((r) => <Card key={`${r.examId}-${r.date}`}><Txt weight="700">{r.title}</Txt><Txt color={r.percent >= 50 ? theme.primary : theme.danger}>{`${r.percent} من 100`}</Txt></Card>)}</>);
}
