import React, { useEffect, useState } from 'react';
import { Alert, Linking, Platform, ScrollView, Share, Switch, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { firstName } from '../utils/addressee';
import { SECTIONS, findGrade } from '../data/stages';
import { addSnapshot, deleteSnapshot, fmtWhen, listSnapshots, makeBackupText, parseBackup, previewOf, readBackupText } from '../utils/backup';
import { testSound } from '../utils/feedback';
import { DEFAULT_ORDER, fullOrder, labelOf } from '../utils/homeLayout';
import { checkPin, clearPinFor, makePin, movePinFor, setPinFor } from '../utils/pin';
import { userKey } from '../utils/profiles';
import PolicyText from '../components/PolicyText';
import { SUPPORT_EMAIL, supportMailto, supportReport } from '../utils/support';
import { errorReport, loadLastError } from '../utils/crashGuard';
import appJson from '../app.json';
import SaveStatus from '../components/SaveStatus';
import ContentManager from '../components/ContentManager';
import { DEFAULT_RATE, RATES, applyVoice, listArabicVoices, speakTest, ttsAvailable } from '../utils/tts';
import { Back, Btn, Card, Chip, Field, H, NavRow, Row, Section, Txt } from '../components/UI';

function Toggle({ label, hint, value, onChange }) {
  const { theme } = useApp();
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: 8, minHeight: 48 }}>
      <Txt style={{ flex: 1 }}>{label}{hint ? `\n${hint}` : ''}</Txt>
      <Switch accessibilityLabel={label} value={value} onValueChange={onChange} trackColor={{ true: theme.primary }} />
    </Row>
  );
}
const hourLabel = (h) => (h === 12 ? '12 ظهراً' : h > 12 ? `${h - 12} مساءً` : `${h} صباحاً`);
const HOURS = { hw: [14, 15, 16, 17, 18, 19, 20], focus: [14, 15, 16, 17, 18], goal: [17, 18, 19, 20, 21] };

const DEFAULTS_B = { biboLevel: 'normal', biboMotion: 'on', biboPitch: 'normal', biboSpeak: false, biboSoundWithReader: false };
const APP_VERSION = (appJson && appJson.expo && appJson.expo.version) || '';

export default function Settings({ onChangeGrade, innerBack }) {
  const { user, gradeId, activeId, settings, updateSettings, updateUser, logout, deleteStudent, importStudent, exportStudent, theme } = useApp();
  const [name, setName] = useState(user.name);
  const [school, setSchool] = useState(user.school);
  const [section, setSection] = useState(user.section);
  const [pw, setPw] = useState('');
  const [encrypt, setEncrypt] = useState(true); // التشفير هو الخيار الموصى به
  const [busy, setBusy] = useState(false);
  const reportProblem = async () => {
    const text = supportReport({ version: APP_VERSION, platform: `${Platform.OS} ${Platform.Version}`, gradeId });
    try {
      if (SUPPORT_EMAIL) await Linking.openURL(supportMailto(text));
      else await Share.share({ message: text });
    } catch (e) { Alert.alert('تعذّر فتح الإبلاغ', 'يمكنك إرسال وصف المشكلة إلينا يدوياً.'); }
  };
  const [restore, setRestore] = useState('');
  const [restorePw, setRestorePw] = useState('');
  const [needPw, setNeedPw] = useState(false);
  const [showRestore, setShowRestore] = useState(false);
  const [copies, setCopies] = useState([]);
  const [pin1, setPin1] = useState(''); const [pin2, setPin2] = useState(''); const [pinOld, setPinOld] = useState('');
  const [lastErr, setLastErr] = useState(null);
  useEffect(() => { loadLastError().then(setLastErr).catch(() => {}); }, []);
  const [sp1, setSp1] = useState(''); const [sp2, setSp2] = useState(''); const [spOld, setSpOld] = useState('');
  const order = fullOrder(settings);
  const move = (k, d) => { const a = [...order]; const i = a.indexOf(k); const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; updateSettings({ homeOrder: a }); };
  const toggleHide = (k) => updateSettings({ homeHidden: { ...(settings.homeHidden || {}), [k]: !(settings.homeHidden || {})[k] } });
  const info = findGrade(gradeId);
  const changed = name.trim() !== user.name || school.trim() !== user.school || section !== user.section;
  const [voices, setVoices] = useState([]);
  const [page, setPage] = useState(null);
  // زر الرجوع في أندرويد يعود من القسم إلى قائمة الإعدادات أولاً.
  useEffect(() => { if (innerBack) innerBack.current = page ? () => { setPage(null); return true; } : null; return () => { if (innerBack) innerBack.current = null; }; }, [page]);
  useEffect(() => { listSnapshots().then(setCopies); listArabicVoices().then(setVoices); }, []);

  const doTestSound = async () => {
    const err = await testSound();
    Alert.alert('تجربة الصوت', err ? `تعذر تشغيل الصوت: ${err}` : 'تم تشغيل الصوت. إن لم تسمعه فارفع صوت الجهاز.');
  };
  const markBackup = () => updateSettings({ lastBackup: new Date().toISOString() });
  const runExport = () => {
    const p = exportStudent(); if (!p) return;
    setBusy(true);
    setTimeout(async () => {
      try {
        const text = makeBackupText(p, encrypt ? pw.trim() : null);
        await Share.share({ message: text, title: 'نسخة احتياطية من بياناتي' });
        setCopies(await addSnapshot(p)); markBackup();
      } catch (e) { Alert.alert('تعذر التصدير', 'حاول مرة أخرى.'); }
      setBusy(false);
    }, 60);
  };
  const doExport = () => {
    if (encrypt) return runExport();
    // نسخة بلا كلمة مرور: نص مقروء لكل من يصل إليه، فنطلب تأكيداً صريحاً.
    Alert.alert('نسخة غير مشفرة', 'ستكون النسخة نصاً مقروءاً يرى فيه أي شخص يصل إليه اسمك ودرجاتك وملاحظاتك. هل تريد المتابعة دون كلمة مرور؟', [
      { text: 'إلغاء', style: 'cancel' }, { text: 'تصدير غير مشفر', style: 'destructive', onPress: runExport },
    ]);
  };
  const doLocal = async () => { const p = exportStudent(); if (!p) return; setCopies(await addSnapshot(p)); markBackup(); Alert.alert('تم', 'حُفظت نسخة على هذا الجهاز.'); };

  // معاينة ما سيُستعاد قبل التأكيد.
  const confirmRestore = (data) => {
    const v = previewOf(data); const g = findGrade(v.gradeId);
    Alert.alert('معاينة النسخة', `الطالب: ${v.name}\n${g ? g.grade.name : ''}\nالجواهر: ${v.gems}\nالنتائج: ${v.results}، الملاحظات: ${v.notes}، الأخطاء: ${v.errors}\nأيام النشاط: ${v.days}\nتاريخ النسخة: ${fmtWhen(v.at)}\n\nستُستبدل بيانات ${v.name} على هذا الجهاز بهذه النسخة.`, [
      { text: 'إلغاء', style: 'cancel' }, { text: 'استعادة', onPress: () => { importStudent(data); setRestore(''); setRestorePw(''); setNeedPw(false); setShowRestore(false); } },
    ]);
  };
  const doRestore = () => {
    setBusy(true);
    setTimeout(() => {
      const r = readBackupText(restore, restorePw.trim() || null);
      setBusy(false);
      if (r.status === 'password') { setNeedPw(true); return Alert.alert('نسخة محمية', 'هذه النسخة مشفرة. اكتب كلمة المرور ثم اضغط معاينة.'); }
      if (r.status === 'wrong') return Alert.alert('كلمة المرور خاطئة', 'تأكد من كلمة المرور وأعد المحاولة.');
      if (r.status === 'invalid') return Alert.alert('نسخة غير صالحة', 'تأكد من لصق النص كاملاً كما تم تصديره.');
      confirmRestore(r.data);
    }, 60);
  };
  const restoreCopy = (c) => { const d = parseBackup(c.text); if (d) confirmRestore(d); else Alert.alert('نسخة تالفة', 'تعذرت قراءة هذه النسخة.'); };
  const doDelete = () => Alert.alert('حذف بياناتي', 'سيُحذف كل شيء عن هذا الطالب من الجهاز: الدرجات والجواهر والملاحظات والتظليلات. لا يمكن التراجع.', [
    { text: 'إلغاء', style: 'cancel' }, { text: 'حذف', style: 'destructive', onPress: () => { updateSettings({ studentPins: clearPinFor(settings.studentPins, userKey(user)) }); deleteStudent(activeId); } },
  ]);
  const Hours = ({ list, value, field }) => <Row style={{ flexWrap: 'wrap' }}>{list.map((h) => <Chip key={h} label={hourLabel(h)} active={value === h} onPress={() => updateSettings({ [field]: h })} />)}</Row>;
  const notifOn = settings.notifications && !settings.offline;

  const B_profile = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 10 }}>الملف الشخصي</Txt>
        <Field label="الاسم" value={name} onChangeText={setName} />
        <Field label="المدرسة" value={school} onChangeText={setSchool} />
        <Txt weight="700" style={{ marginBottom: 8 }}>الشعبة</Txt>
        <Row style={{ flexWrap: 'wrap' }}>{SECTIONS.map((s) => <Chip key={s} label={s} active={section === s} onPress={() => setSection(s)} />)}</Row>
        <Btn title="حفظ التعديلات" disabled={!changed || !name.trim() || !school.trim()} onPress={() => { const next = { name: name.trim(), school: school.trim(), section }; const a = userKey(user); const b = userKey(next); if (a !== b) updateSettings({ studentPins: movePinFor(settings.studentPins, a, b) }); updateUser(next); }} />
      </Card>
  );
  const B_grade = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>المرحلة والصف</Txt>
        <Txt color={theme.sub}>{info ? `${info.grade.name} (${info.stage.name})` : ''}</Txt>
        <Btn title="تغيير المرحلة الدراسية أو الصف" kind="outline" onPress={() => Alert.alert('تغيير الصف', 'تقدمك الحالي يبقى محفوظاً في ملفك، ويمكنك العودة إلى هذا الصف لاحقاً وستجد درجاتك وملاحظاتك كما هي.', [{ text: 'إلغاء', style: 'cancel' }, { text: 'متابعة', onPress: onChangeGrade }])} />
      </Card>
  );
  const B_display = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>العرض وإمكانية الوصول</Txt>
        <Toggle label="الوضع الليلي" value={settings.darkMode} onChange={(v) => updateSettings({ darkMode: v })} />
        <Toggle label="وضع التباين العالي" hint="ألوان أوضح وحدود سوداء أو بيضاء، يعمل مع الوضع الليلي" value={settings.highContrast} onChange={(v) => updateSettings({ highContrast: v })} />
        <Txt weight="700" style={{ marginTop: 8, marginBottom: 8 }}>حجم الخط</Txt>
        <Row style={{ flexWrap: 'wrap' }}>
          {[['S', 'صغير'], ['M', 'متوسط'], ['L', 'كبير'], ['XL', 'كبير جداً']].map(([k, l]) => (
            <Chip key={k} label={l} active={settings.fontSize === k} onPress={() => updateSettings({ fontSize: k })} />
          ))}
        </Row>
      </Card>
  );
  const B_home = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>تخصيص الرئيسية</Txt>
        <Toggle label="الوضع البسيط" hint="يعرض مهمتي الآن مع قسمين فقط: إنجازي اليوم وموادي" value={!!settings.simpleHome} onChange={(v) => updateSettings({ simpleHome: v })} />
        {!settings.simpleHome ? (
          <View>
            <Txt color={theme.sub}>رتّب الأقسام وأخفِ ما لا تحتاجه.</Txt>
            {order.map((k, i) => {
              const hidden = !!(settings.homeHidden || {})[k];
              return (
                <Row key={k} style={{ flexWrap: 'wrap', marginTop: 6 }}>
                  <Txt weight="700" style={{ minWidth: 150 }}>{`${i + 1}. ${labelOf(k)}${hidden ? ' (مخفي)' : ''}`}</Txt>
                  <Chip label="أعلى" onPress={() => move(k, -1)} />
                  <Chip label="أسفل" onPress={() => move(k, 1)} />
                  <Chip label={hidden ? 'أظهر' : 'أخفِ'} onPress={() => toggleHide(k)} />
                </Row>
              );
            })}
            <Btn title="إعادة الترتيب الأصلي" kind="outline" onPress={() => updateSettings({ homeOrder: DEFAULT_ORDER, homeHidden: {} })} />
          </View>
        ) : null}
      </Card>
  );
  const B_lock = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>قفل التطبيق</Txt>
        {settings.appPin ? (
          <View>
            <Txt color={theme.primary} weight="700">القفل مفعّل. يُطلب الرقم عند فتح التطبيق وبعد غيابه دقيقتين.</Txt>
            <Field label="اكتب الرقم الحالي لإلغاء القفل" value={pinOld} onChangeText={setPinOld} keyboardType="number-pad" secureTextEntry maxLength={4} />
            <Btn title="إلغاء القفل" kind="outline" disabled={pinOld.length !== 4} onPress={() => { if (checkPin('app', pinOld, settings.appPin).ok) { updateSettings({ appPin: '' }); setPinOld(''); } else Alert.alert('رقم خاطئ', 'تحقق من الرقم وأعد المحاولة.'); }} />
          </View>
        ) : (
          <View>
            <Txt color={theme.sub}>رقم من 4 أرقام يقفل التطبيق. لا يُسترجع إن نُسي، فاحفظ نسخة احتياطية.</Txt>
            <Field label="الرقم السري" value={pin1} onChangeText={setPin1} keyboardType="number-pad" secureTextEntry maxLength={4} />
            <Field label="أعد كتابة الرقم" value={pin2} onChangeText={setPin2} keyboardType="number-pad" secureTextEntry maxLength={4} />
            <Btn title="تفعيل القفل" disabled={!/^\d{4}$/.test(pin1) || pin1 !== pin2} onPress={() => { updateSettings({ appPin: makePin('app', pin1) }); setPin1(''); setPin2(''); }} />
          </View>
        )}
      </Card>
  );
  const myKey = userKey(user);
  const myPin = (settings.studentPins || {})[myKey];
  const B_studentLock = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>رقم سري لملفي</Txt>
        {myPin ? (
          <View>
            <Txt color={theme.primary} weight="700">ملفك محمي. يُطلب الرقم عند الدخول إلى ملفك من شاشة الدخول.</Txt>
            <Field label="اكتب الرقم الحالي لإلغاء الحماية" value={spOld} onChangeText={setSpOld} keyboardType="number-pad" secureTextEntry maxLength={4} />
            <Btn title="إلغاء حماية ملفي" kind="outline" disabled={spOld.length !== 4} onPress={() => { if (checkPin('student', spOld, myPin).ok) { updateSettings({ studentPins: clearPinFor(settings.studentPins, myKey) }); setSpOld(''); } else Alert.alert('رقم خاطئ', 'تحقق من الرقم وأعد المحاولة.'); }} />
          </View>
        ) : (
          <View>
            <Txt color={theme.sub}>رقم من 4 أرقام يحمي ملفك على هذا الجهاز. لا يُسترجع إن نُسي، فاحفظ نسخة احتياطية.</Txt>
            <Field label="الرقم السري للملف" value={sp1} onChangeText={setSp1} keyboardType="number-pad" secureTextEntry maxLength={4} />
            <Field label="أعد كتابة الرقم" value={sp2} onChangeText={setSp2} keyboardType="number-pad" secureTextEntry maxLength={4} />
            <Btn title="حماية ملفي" disabled={!/^\d{4}$/.test(sp1) || sp1 !== sp2} onPress={() => { updateSettings({ studentPins: setPinFor(settings.studentPins, myKey, makePin('student', sp1)) }); setSp1(''); setSp2(''); }} />
          </View>
        )}
      </Card>
  );
  const B_mode = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>طريقة الاختبارات الكتابية</Txt>
        <Txt color={theme.sub}>كيف تبدأ الأسئلة الكتابية في الاختبار؟</Txt>
        <Row style={{ flexWrap: 'wrap', marginTop: 6 }}>
          {[['ask', 'اسألني كل مرة'], ['all', 'كل الأسئلة دائماً'], ['nowrite', 'بدون كتابة دائماً']].map(([k, l]) => <Chip key={k} label={l} active={(settings.modePref || 'ask') === k} onPress={() => updateSettings({ modePref: k })} />)}
        </Row>
      </Card>
  );
  const B_name = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>مخاطبتي باسمي</Txt>
        <Toggle label="ذكر اسمي في التمارين والدروس" hint={`يخاطبك التطبيق باسمك الأول (${firstName(user && user.name) || 'كما في معلوماتك'}) في الأسئلة والدروس وتعليقات بيبو`} value={settings.useName !== false} onChange={(v) => updateSettings({ useName: v })} />
      </Card>
  );
  const B_conf = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>تقدير ثقتي</Txt>
        <Toggle label="اسألني عن ثقتي قبل التحقق من الإجابة" hint="في التدريب غير الموقوت تظهر ثلاثة أزرار (متأكد، أظن ذلك، أخمّن)، فيعرف الطالب ما يعرفه فعلاً وما أصابه بالتخمين" value={settings.confidence !== false} onChange={(v) => updateSettings({ confidence: v })} />
      </Card>
  );
  const B_tts = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>القراءة الصوتية</Txt>
        {ttsAvailable() ? (
          <View>
            <Txt color={theme.sub}>زر «استمع» في الملخصات وصفحات الكتب.</Txt>
            <Txt weight="700" style={{ marginTop: 8, marginBottom: 6 }}>سرعة القراءة</Txt>
            <Row style={{ flexWrap: 'wrap' }}>{RATES.map(([l, v]) => <Chip key={l} label={l} active={(settings.voiceRate || DEFAULT_RATE) === v} onPress={() => updateSettings({ voiceRate: v })} />)}</Row>
            <Txt weight="700" style={{ marginTop: 8, marginBottom: 6 }}>الصوت</Txt>
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label="تلقائي (الأفضل)" active={!settings.voiceId} onPress={() => { updateSettings({ voiceId: '' }); applyVoice(''); }} />
              {voices.slice(0, 8).map((v) => <Chip key={v.id} label={`${v.name}${String(v.quality) === 'Enhanced' ? ' (محسّن)' : ''}`} active={settings.voiceId === v.id} onPress={() => { updateSettings({ voiceId: v.id }); applyVoice(v.id); }} />)}
            </Row>
            {voices.length === 0 ? <Txt size={13} color={theme.sub}>لا يوجد صوت عربي. ثبّته من إعدادات الجهاز.</Txt> : null}
            <Txt weight="700" style={{ marginTop: 8, marginBottom: 6 }}>قراءة الإجابة عند الضغط عليها</Txt>
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label="مفعّلة" active={settings.readAnswers !== false} onPress={() => updateSettings({ readAnswers: true })} />
              <Chip label="متوقفة" active={settings.readAnswers === false} onPress={() => updateSettings({ readAnswers: false })} />
            </Row>
            <Txt size={13} color={theme.sub}>تُقرأ الإجابة وشرحها بصوت عالٍ عند الضغط عليها.</Txt>
            <Btn title="جرّب القراءة" kind="outline" onPress={() => { if (!speakTest(settings.voiceRate || DEFAULT_RATE)) Alert.alert('تعذر التشغيل', 'لم تعمل القراءة الصوتية على هذا الجهاز.'); }} />
            <Txt size={13} color={theme.sub}>لصوت أقرب إلى الإنسان نزّل صوتاً «محسّناً» من إعدادات الجهاز.</Txt>
          </View>
        ) : <Txt color={theme.sub}>القراءة الصوتية غير متاحة.</Txt>}
      </Card>
  );
  const B_sfx = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>المؤثرات الصوتية والاهتزاز</Txt>
        <Toggle label="المؤثرات الصوتية" hint="عند نتيجة الاختبار" value={settings.sfx} onChange={(v) => updateSettings({ sfx: v })} />
        <Btn title="جرّب الصوت" kind="outline" onPress={doTestSound} />
        <Toggle label="الاهتزاز" hint="عند الضغط على الأزرار ونتيجة الاختبار" value={settings.haptics} onChange={(v) => updateSettings({ haptics: v })} />
      </Card>
  );
  const B_notif = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>الإشعارات والتذكيرات</Txt>
        <Toggle label="الإشعارات" value={settings.notifications} onChange={(v) => updateSettings({ notifications: v, ...(v ? { offline: false } : {}) })} />
        <Toggle label="وضع عدم الاتصال" hint="يوقف كل التذكيرات" value={settings.offline} onChange={(v) => updateSettings({ offline: v, ...(v ? { notifications: false } : {}) })} />
        {notifOn ? (
          <View>
            <Toggle label="تذكير بالواجبات" hint="قبل موعد التسليم بيوم" value={settings.notifHomework} onChange={(v) => updateSettings({ notifHomework: v })} />
            <Toggle label="تذكير بالاختبارات" hint="قبل موعد الاختبار بيوم" value={settings.notifExam} onChange={(v) => updateSettings({ notifExam: v })} />
            {settings.notifHomework || settings.notifExam ? <View><Txt weight="700" style={{ marginTop: 4 }}>وقت تذكير الواجبات والاختبارات</Txt><Hours list={HOURS.hw} value={settings.notifHour} field="notifHour" /></View> : null}
            <Toggle label="تذكير يومي بجلسة التركيز" value={settings.notifFocus} onChange={(v) => updateSettings({ notifFocus: v })} />
            {settings.notifFocus ? <Hours list={HOURS.focus} value={settings.notifFocusHour} field="notifFocusHour" /> : null}
            <Toggle label="تذكير يومي بالهدف اليومي" value={settings.notifGoal} onChange={(v) => updateSettings({ notifGoal: v })} />
            {settings.notifGoal ? <Hours list={HOURS.goal} value={settings.notifGoalHour} field="notifGoalHour" /> : null}
          </View>
        ) : <Txt color={theme.sub}>فعّل الإشعارات لتختار التذكيرات.</Txt>}
      </Card>
  );
  const B_backup = (
      <Card>
        <Txt weight="700" size={18} style={{ marginBottom: 6 }}>نسخة احتياطية</Txt>
        <Txt color={theme.sub}>احفظ نسخة من تقدمك لتستعيدها عند تغيير الهاتف.</Txt>
        <Txt weight="700" style={{ marginTop: 8 }}>{`آخر نسخة: ${fmtWhen(settings.lastBackup)}`}</Txt>
        <Toggle label="تشفير النسخة بكلمة مرور (موصى به)" hint="تحمي خصوصيتك إن وصلت النسخة إلى شخص آخر" value={encrypt} onChange={setEncrypt} />
        {encrypt ? (
          <View>
            <Field label="كلمة مرور النسخة (6 أحرف فأكثر)" value={pw} onChangeText={setPw} secureTextEntry />
            <Txt size={13} color={theme.danger}>لا تُسترجع كلمة المرور؛ اكتبها في مكان آمن.</Txt>
          </View>
        ) : <Txt size={13} color={theme.danger}>النسخة بلا كلمة مرور نص مقروء؛ لا ترسلها إلا لمن تثق به.</Txt>}
        <Btn title={busy ? 'جارٍ التجهيز...' : 'تصدير نسخة احتياطية'} disabled={busy || (encrypt && pw.trim().length < 6)} onPress={doExport} />
        <Btn title="حفظ نسخة على هذا الجهاز الآن" kind="outline" onPress={doLocal} />
        <Toggle label="نسخ تلقائي على الجهاز" hint="مرة كل يوم تقريباً عند فتح التطبيق، وتُحفظ آخر 5 نسخ" value={settings.autoBackup} onChange={(v) => updateSettings({ autoBackup: v })} />
        {copies.length ? <H size={17}>النسخ المحفوظة على الجهاز</H> : null}
        {copies.map((c) => (
          <Card key={c.id} style={{ marginTop: 6 }}>
            <Txt weight="700">{`${c.auto ? 'تلقائية' : 'يدوية'}: ${fmtWhen(c.at)}`}</Txt>
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label="معاينة واستعادة" onPress={() => restoreCopy(c)} />
              <Chip label="حذف" onPress={async () => setCopies(await deleteSnapshot(c.id))} />
            </Row>
          </Card>
        ))}
        {showRestore ? (
          <View>
            <Field label="الصق النسخة الاحتياطية هنا" value={restore} onChangeText={(v) => { setRestore(v); setNeedPw(false); }} multiline />
            {needPw ? <Field label="كلمة مرور النسخة" value={restorePw} onChangeText={setRestorePw} secureTextEntry /> : null}
            <Btn title={busy ? 'جارٍ القراءة...' : 'معاينة'} disabled={!restore.trim() || busy} onPress={doRestore} />
            <Btn title="إلغاء" kind="outline" onPress={() => { setShowRestore(false); setRestore(''); setRestorePw(''); setNeedPw(false); }} />
          </View>
        ) : <Btn title="استعادة من نسخة احتياطية" kind="outline" onPress={() => setShowRestore(true)} />}
      </Card>
  );

  const ch = (key, val, label) => <Chip label={label} active={(settings[key] === undefined ? DEFAULTS_B[key] : settings[key]) === val} onPress={() => updateSettings({ [key]: val })} />;
  const B_bibo = (
    <Card>
      <Txt weight="700" size={18} style={{ marginBottom: 6 }}>بيبو المعلم</Txt>
      <Txt weight="700" style={{ marginTop: 4 }}>مدى ظهوره وصوته من تلقاء نفسه</Txt>
      <Row style={{ flexWrap: 'wrap' }}>{ch('biboLevel', 'quiet', 'هادئ')}{ch('biboLevel', 'normal', 'معتدل')}{ch('biboLevel', 'full', 'كثير')}</Row>
      <Txt size={13} color={theme.sub}>هادئ: بلا ظهور تلقائي. معتدل: التبويبات الرئيسية واللحظات المهمة. كثير: كل الشاشات.</Txt>
      <Txt weight="700" style={{ marginTop: 12 }}>زر مساعدة بيبو</Txt>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="ظاهر" active={settings.biboHelper !== false} onPress={() => updateSettings({ biboHelper: true })} />
        <Chip label="مخفي" active={settings.biboHelper === false} onPress={() => updateSettings({ biboHelper: false })} />
      </Row>
      <Txt weight="700" style={{ marginTop: 12 }}>حركة بيبو</Txt>
      <Row style={{ flexWrap: 'wrap' }}>{ch('biboMotion', 'on', 'متحرك')}{ch('biboMotion', 'device', 'بحسب الجهاز')}{ch('biboMotion', 'off', 'ثابت')}</Row>
      <Txt size={13} color={theme.sub}>«بحسب الجهاز» يتبع «تقليل الحركة» في هاتفك.</Txt>
      <Txt weight="700" style={{ marginTop: 12 }}>نبرة صوته عند القراءة</Txt>
      <Row style={{ flexWrap: 'wrap' }}>{ch('biboPitch', 'normal', 'طبيعية')}{ch('biboPitch', 'cheerful', 'مرحة')}</Row>
      <Txt weight="700" style={{ marginTop: 12 }}>يقرأ نصيحة الشاشة بصوته عند فتحها</Txt>
      <Row style={{ flexWrap: 'wrap' }}>{ch('biboSpeak', false, 'لا')}{ch('biboSpeak', true, 'نعم')}</Row>
      <Txt weight="700" style={{ marginTop: 12 }}>مع قارئ الشاشة</Txt>
      <Row style={{ flexWrap: 'wrap' }}>{ch('biboSoundWithReader', false, 'بلا أصوات تلقائية')}{ch('biboSoundWithReader', true, 'اسمح بأصواته')}</Row>
      <Txt size={13} color={theme.sub}>مع VoiceOver أو TalkBack يصمت بيبو إلا إن سمحت له هنا.</Txt>
    </Card>
  );
  const B_danger = (
    <Section icon="⚠️" title="حذف البيانات">
      <Txt color={theme.sub}>يمسح كل ما عن هذا الطالب من الجهاز، ولا رجعة فيه. احفظ نسخة احتياطية أولاً.</Txt>
      <Btn title="حذف كل بياناتي من هذا الجهاز" kind="danger" onPress={doDelete} />
    </Section>
  );
  const PAGES = [
    { key: 'profile', icon: '👤', title: 'الملف الشخصي والصف', sub: `${user.name}، ${info ? info.grade.name : ''}`, blocks: [B_profile, B_grade] },
    { key: 'display', icon: '🎨', title: 'العرض وإمكانية الوصول', sub: `${settings.darkMode ? 'ليلي' : 'نهاري'}${settings.highContrast ? '، تباين عالٍ' : ''}، الخط ${({ S: 'صغير', M: 'متوسط', L: 'كبير', XL: 'كبير جداً' })[settings.fontSize] || 'متوسط'}`, blocks: [B_display] },
    { key: 'sound', icon: '🔊', title: 'الأصوات والقراءة', sub: `${settings.sfx ? 'المؤثرات مفعّلة' : 'المؤثرات متوقفة'}، ${ttsAvailable() ? 'القراءة الصوتية متاحة' : 'القراءة غير متاحة'}`, blocks: [B_sfx, B_tts] },
    { key: 'bibo', icon: '🐦', title: 'بيبو المعلم', sub: `${({ quiet: 'هادئ', normal: 'معتدل', full: 'كثير' })[settings.biboLevel || 'normal']}${settings.biboHelper === false ? '، الزر مخفي' : ''}`, blocks: [B_bibo] },
    { key: 'notif', icon: '🔔', title: 'الإشعارات والتذكيرات', sub: settings.notifications && !settings.offline ? 'مفعّلة' : 'متوقفة', blocks: [B_notif] },
    { key: 'learn', icon: '🧭', title: 'التعلم والرئيسية', sub: `الاختبارات الكتابية: ${({ ask: 'أسأل كل مرة', all: 'كل الأسئلة', nowrite: 'بلا كتابة' })[settings.modePref || 'ask']}${settings.simpleHome ? '، الوضع البسيط' : ''}`, blocks: [B_mode, B_name, B_conf, B_home] },
    { key: 'security', icon: '🔒', title: 'الأمان والخصوصية', sub: `${settings.appPin ? 'قفل التطبيق مفعّل' : 'قفل التطبيق غير مفعّل'}، ${myPin ? 'ملفك محمي' : 'ملفك غير محمي'}`, blocks: [B_lock, B_studentLock] },
    { key: 'content', icon: '📦', title: 'المحتوى والعمل دون اتصال', sub: 'ما هو مضمَّن وجاهز دون إنترنت', blocks: [<ContentManager key="cm" />] },
    { key: 'privacy', icon: '📄', title: 'سياسة الخصوصية وشروط الاستخدام', sub: 'ما يحفظه التطبيق وما لا يرسله', blocks: [<PolicyText key="pt" />] },
    { key: 'backup', icon: '💾', title: 'النسخ الاحتياطي والبيانات', sub: `آخر نسخة: ${fmtWhen(settings.lastBackup)}`, blocks: [B_backup, B_danger] },
  ];
  const cur = PAGES.find((p) => p.key === page);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      {cur ? (
        <View>
          <Back onPress={() => setPage(null)} label="رجوع إلى الإعدادات" />
          <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>{`${cur.icon} ${cur.title}`}</Txt>
          {cur.blocks.map((b, k) => <View key={k}>{b}</View>)}
        </View>
      ) : (
        <View>
          <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 4 }}>الإعدادات</Txt>
          <View style={{ marginBottom: 12 }}><SaveStatus /></View>
          {PAGES.map((p) => <NavRow key={p.key} icon={p.icon} title={p.title} sub={p.sub} onPress={() => setPage(p.key)} />)}
          <Section icon="👋" title="ملف الطالب على هذا الجهاز">
            <Btn title="تسجيل الخروج (بياناتي تبقى)" kind="outline" onPress={logout} />
          </Section>
          <Section icon="🛟" title="الدعم والإصدار">
            <Txt color={theme.sub}>{`إصدار التطبيق: ${APP_VERSION}`}</Txt>
            <Btn title="الإبلاغ عن مشكلة" kind="outline" onPress={reportProblem} />
            {lastErr ? <Btn title="مشاركة آخر خطأ حدث" kind="outline" onPress={() => Share.share({ message: errorReport(lastErr, APP_VERSION) }).catch(() => {})} /> : null}
          </Section>
        </View>
      )}
    </ScrollView>
  );
}
