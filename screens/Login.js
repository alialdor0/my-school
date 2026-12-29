import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { SECTIONS } from '../data/stages';
import { userKey } from '../utils/profiles';
import { checkPin, clearPinFor, makePin, setPinFor } from '../utils/pin';
import { missingFields, newPinProblem } from '../utils/loginForm';
import { Btn, Card, Chip, Field, H, Row, Txt } from '../components/UI';
import PinPrompt from '../components/PinPrompt';
import BiboCharacter from '../components/BiboCharacter';
import Privacy from './Privacy';

export default function Login() {
  const { theme, login, students, deleteStudent, settings, updateSettings } = useApp();
  const pins = settings.studentPins || {};
  const [view, setView] = useState('login'); // login | privacy
  const [gate, setGate] = useState(null);   // { user } ملف محميّ برقم سري ينتظر الرقم
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [section, setSection] = useState('');
  const [pinNew, setPinNew] = useState('');
  const missing = missingFields({ name, school, section });
  const pinProblem = newPinProblem(pinNew);
  const ok = missing.length === 0 && !pinProblem;
  const first = students.length === 0;
  const typed = { name: name.trim(), school: school.trim(), section };
  const existing = missing.length === 0 ? students.find((s) => userKey(s.user) === userKey(typed)) : null;

  const enter = (user) => { if (pins[userKey(user)]) setGate({ user }); else login(user); };
  const submit = () => {
    if (existing) { enter(typed); return; }
    if (pinNew) updateSettings({ studentPins: setPinFor(pins, userKey(typed), makePin('student', pinNew)) });
    login(typed);
  };
  const confirmDelete = (s) => Alert.alert('حذف البيانات', `هل تريد حذف كل بيانات ${s.user.name} من هذا الجهاز؟ لا يمكن التراجع.`, [
    { text: 'إلغاء', style: 'cancel' },
    { text: 'حذف', style: 'destructive', onPress: () => { deleteStudent(s.id); updateSettings({ studentPins: clearPinFor(pins, userKey(s.user)) }); setGate(null); } },
  ]);

  if (view === 'privacy') return <Privacy onBack={() => setView('login')} />;

  if (gate) {
    const key = userKey(gate.user);
    const mine = students.find((s) => userKey(s.user) === key);
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
        <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
          <PinPrompt title={`ملف ${gate.user.name}`} hint="هذا الملف محمي برقم سري. اكتب الرقم للدخول."
            failKey={`eschool.pinFails.s.${key}`} verify={(p) => { const chk = checkPin('student', p, pins[key]); if (chk.ok && chk.upgrade) updateSettings({ studentPins: setPinFor(pins, key, chk.upgrade) }); return chk.ok; }}
            onSuccess={() => { setGate(null); login(gate.user); }} onCancel={() => setGate(null)}
            onForgot={mine ? () => Alert.alert('نسيت الرقم', 'لا يمكن استرجاع الرقم السري. يمكنك حذف هذا الملف نهائياً والبدء من جديد، فتفقد بياناته إلا إن كانت لديك نسخة احتياطية.', [
              { text: 'إلغاء', style: 'cancel' },
              { text: 'حذف الملف', style: 'destructive', onPress: () => confirmDelete(mine) },
            ]) : undefined} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        <H size={28} style={{ marginTop: 24, marginBottom: 6 }}>{first ? 'أهلاً بك في Bibo Tutor' : 'أهلاً بعودتك'}</H>
        <BiboCharacter state="welcome" size={84} silent={!first} style={{ marginBottom: 12 }}
          message={first ? 'أهلاً! أنا بيبو، وسأرافقك في دراستك.' : 'سعيد برؤيتك مجدداً!'} />
        {first ? (
          <Card>
            <Txt weight="700" style={{ marginBottom: 6 }}>كيف يساعدك التطبيق؟</Txt>
            <Txt>كتب صفك، وأسئلة تشبه الامتحان، وشرح لكل إجابة.</Txt>
            <Txt weight="700" style={{ marginTop: 10, marginBottom: 6 }}>بياناتك عندك</Txt>
            <Txt>اسمك ونتائجك تبقى على هذا الجهاز فقط، ولا تُرسل إلى أي جهة. ولا تحتاج إلى حساب أو كلمة مرور.</Txt>
          </Card>
        ) : (
          <View>
            <Txt color={theme.sub} style={{ marginBottom: 14 }}>اختر ملفك للدخول، أو أضف ملفاً جديداً.</Txt>
            {students.map((s) => {
              const locked = !!pins[userKey(s.user)];
              return (
                <Card key={s.id}>
                  <Pressable accessibilityRole="button"
                    accessibilityLabel={`دخول ملف ${s.user.name}، ${s.user.school}، الشعبة ${s.user.section}${locked ? '، محمي برقم سري' : ''}`}
                    style={{ minHeight: 48, justifyContent: 'center' }} onPress={() => enter(s.user)}>
                    <Txt size={19} weight="700">{`${locked ? '🔒 ' : ''}${s.user.name}`}</Txt>
                    <Txt color={theme.sub}>{`${s.user.school}، الشعبة ${s.user.section}`}</Txt>
                  </Pressable>
                  <Row style={{ marginTop: 8 }}><Chip label="حذف بياناته" a11yLabel={`حذف بيانات ${s.user.name} من هذا الجهاز`} onPress={() => confirmDelete(s)} /></Row>
                </Card>
              );
            })}
            <H style={{ marginTop: 16, marginBottom: 4 }}>ملف طالب جديد</H>
          </View>
        )}
        <Txt color={theme.sub} style={{ marginBottom: 14 }}>
          {first ? 'اكتب بياناتك لتبدأ.' : 'اكتب بياناتك.'} إن كتبت الاسم والمدرسة والشعبة نفسها فستعود إليك بياناتك المحفوظة.
        </Txt>
        <Field label="الاسم" value={name} onChangeText={setName} placeholder="اسمك" maxLength={60} textContentType="name" returnKeyType="next" />
        <Field label="المدرسة" value={school} onChangeText={setSchool} placeholder="اسم مدرستك" maxLength={80} returnKeyType="done" />
        <H size={16} style={{ marginTop: 0, marginBottom: 8 }}>الشعبة</H>
        <Row style={{ flexWrap: 'wrap' }}>
          {SECTIONS.map((s) => <Chip key={s} label={s} a11yLabel={`الشعبة ${s}`} active={section === s} onPress={() => setSection(s)} />)}
        </Row>
        {existing ? (
          <Txt color={theme.sub} style={{ marginTop: 6 }}>{pins[userKey(typed)] ? 'هذا الملف موجود ومحمي برقم سري، وسيُطلب منك الرقم.' : 'هذا الملف موجود على الجهاز وستعود إليه بياناتك.'}</Txt>
        ) : (
          <Field label="رقم سري للملف (اختياري، 4 أرقام)" value={pinNew} onChangeText={setPinNew} keyboardType="number-pad" secureTextEntry maxLength={4} placeholder="يمنع غيرك من دخول ملفك" />
        )}
        <Btn title="دخول" disabled={!ok} onPress={submit} />
        {!ok ? (
          <View accessible accessibilityLiveRegion="polite">
            <Txt size={14} color={theme.sub} style={{ marginTop: 6 }}>{pinProblem && missing.length === 0 ? pinProblem : `أكمل: ${missing.join('، ')}.`}</Txt>
          </View>
        ) : null}
        <Txt size={13} color={theme.sub} style={{ marginTop: 18 }}>الجهاز مشترك؟ اكتب رقماً سرياً لملفك.</Txt>
        <Chip label="سياسة الخصوصية وشروط الاستخدام" onPress={() => setView('privacy')} />
      </ScrollView>
    </SafeAreaView>
  );
}
