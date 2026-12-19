// دروس التمرين بالخطوات: مقدمة الباب مع بيبو، ثم لكل درس: الفكرة والأمثلة، ثم الشرح خطوة بخطوة،
// ثم تمرين غير محلول يحله الطالب خطوة بخطوة (لا ينتقل قبل أن يجيب كل خطوة صحيحة، وعند الخطأ يظهر التلميح).
// في كل شاشة: زر «رجوع» (مستوى واحد للخلف، وزر الجهاز كذلك)، و«بيبو يقرأ لك» لمحتوى الشاشة، وزر خروج إلى الملخص.
// بيانات الباب: ch.lesson = { welcome, topics: [{ n, title, page, learn, idea, examples[], tip, steps[], guided, bibo }] }
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, BackHandler, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { gradeQuestion, isAnswered } from '../utils/exam';
import { success, fail } from '../utils/feedback';
import { lessonBack, lessonProgress, lessonSpeech, lessonStats } from '../utils/lessons';
import { callName, callTag } from '../utils/addressee';
import Confetti from './Confetti';
import Question from './Questions';
import BiboCharacter from './BiboCharacter';
import ListenBar from './ListenBar';
import { Back, Bar, Btn, Card, Field, Row, Txt } from './UI';

// خطوة التمرين الموجّه تُعرض كسؤال اختيار عادي: الجواب الصحيح أول الخيارات والتطبيق يخلط ترتيبها.
const stepQuestion = (key, st) => ({ id: key, type: 'mcq', text: st.ask, options: st.options, answer: 0 });

export default function LessonSteps({ lesson, chapterTitle, onStartExam, onBack, onComplete, lessonKey, preQuestions = [] }) {
  const { theme, gradeId, logActivity, user, settings } = useApp();
  const tag = callTag(callName(user, settings));
  const topics = lesson.topics || [];
  const stats = useMemo(() => lessonStats(lesson), [lesson]);
  const [ti, setTi] = useState(-1);          // -1 = شاشة الترحيب، وعدد الدروس = شاشة النهاية
  const [phase, setPhase] = useState('intro'); // intro | steps | guided
  const [si, setSi] = useState(0);
  const [ans, setAns] = useState(undefined);
  const [res, setRes] = useState(null);       // null | 'ok' | 'bad'
  const [tries, setTries] = useState(0);
  const [resume, setResume] = useState(null);  // خطوة التمرين التي نعود إليها بعد مراجعة الشرح
  const [pre, setPre] = useState(null);        // السؤال التمهيدي الحالي (null = لم يبدأ)
  const [preDone, setPreDone] = useState(false);
  const [preAns, setPreAns] = useState(undefined);
  const [preRes, setPreRes] = useState(null);
  const [tText, setTText] = useState('');       // «علّم بيبو»: شرح الطالب بكلماته
  const [tCheck, setTCheck] = useState(false);
  const [tRate, setTRate] = useState(null);
  const t = ti >= 0 ? topics[ti] : null;

  const resetStep = () => { setAns(undefined); setRes(null); setTries(0); };
  const nextTopic = () => { setPhase('intro'); setSi(0); resetStep(); setResume(null); setTi(ti + 1); };
  const gq = useMemo(() => (t && t.guided ? t.guided.steps.map((st, i) => stepQuestion(`g:${t.n}:${i}`, st)) : []), [ti]);
  // جمل القراءة لهذه الشاشة. تُحسب مرة لكل (درس، مرحلة، خطوة) حتى لا يعاد بناء الطابور مع كل رسم.
  const queue = useMemo(() => lessonSpeech({ lesson, chapterTitle, ti, phase, si }).map((text) => ({ text })), [ti, phase, si]);

  // اكتمل الدرس: نسجّل ذلك مرة واحدة ليذكّر التطبيق الطالب بما لم يتعلمه بعد.
  const doneRef = useRef(false);
  useEffect(() => { if (ti >= topics.length && !doneRef.current) { doneRef.current = true; if (onComplete) onComplete(lessonKey); } }, [ti]);

  // رجوع مستوى واحداً: داخل الدرس يعود للخطوة السابقة، ومن الترحيب يخرج إلى الملخص.
  const goBack = () => {
    if (ti === -1 && pre !== null) { setPre(null); setPreAns(undefined); setPreRes(null); return; }   // من التمهيد نعود إلى الترحيب
    const to = lessonBack({ ti, phase, si, topics });
    if (!to) { onBack(); return; }
    setTi(to.ti); setPhase(to.phase); setSi(to.si); resetStep(); setResume(null);
  };
  const backRef = useRef(goBack); backRef.current = goBack;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { backRef.current(); return true; });
    return () => sub.remove();
  }, []);
  const exit = () => Alert.alert('الخروج من الدرس', 'ستعود إلى ملخص الباب. هل تريد الخروج؟', [{ text: 'البقاء', style: 'cancel' }, { text: 'خروج', onPress: onBack }]);

  const reader = <ListenBar queue={queue} resetKey={`${ti}:${phase}:${si}`} />;
  const top = <Back onPress={goBack} label={ti === -1 ? 'رجوع إلى الملخص' : 'رجوع'} />;
  const exitBtn = <Btn title="خروج إلى الملخص" kind="outline" onPress={exit} />;

  if (ti === -1 && pre !== null && preQuestions[pre]) {
    const pq = preQuestions[pre]; const last = pre + 1 >= preQuestions.length;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        {top}
        <Txt size={22} weight="800" accessibilityRole="header">{`🎯 سؤال تمهيدي ${pre + 1} من ${preQuestions.length}`}</Txt>
        <Txt color={theme.sub} style={{ marginBottom: 8 }}>جرّب قبل الشرح حتى لو لم تكن متأكداً. لا تُحسب لك درجة، والمحاولة قبل التعلّم تساعدك على التذكر بعده.</Txt>
        {preRes === null ? (
          <>
            <Question key={pq.id} q={pq} answer={preAns} onChange={setPreAns} />
            <Btn title="تحقق" disabled={!isAnswered(preAns)} onPress={() => { const ok = gradeQuestion(pq, preAns) >= 1; setPreRes(ok ? 'ok' : 'bad'); if (ok) success(); else fail(); }} />
          </>
        ) : (
          <>
            <Card><Txt weight="800" color={preRes === 'ok' ? theme.primary : theme.sub} accessibilityLiveRegion="polite">{preRes === 'ok' ? `✓ أحسنت${tag}! معلومتك سليمة، وسنثبّتها في الدرس.` : `ليس بعد${tag}، وهذا طبيعي. انتبه لهذه الفكرة أثناء الدرس، فستجد جوابها.`}</Txt></Card>
            <Btn title={last ? 'ابدأ الدرس الأول' : 'السؤال التالي'} onPress={() => { setPreAns(undefined); setPreRes(null); if (last) { setPre(null); setPreDone(true); setTi(0); } else setPre(pre + 1); }} />
          </>
        )}
      </ScrollView>
    );
  }
  if (ti === -1) {
    const hasPre = preQuestions.length > 0 && !preDone;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {top}
        <Txt size={24} weight="800" accessibilityRole="header">{chapterTitle}</Txt>
        <Txt weight="700" color={theme.primary} style={{ marginTop: 4 }}>{`أهلاً بك${tag} 👋 هيا نتعلم هذا الباب معاً`}</Txt>
        {reader}
        <Card>
          <BiboCharacter state="welcome" size={64} layout="row" message={lesson.welcome || 'مرحباً بك! سنتعلم هذا الباب خطوة خطوة.'} />
          <Txt color={theme.sub} size={14} style={{ marginTop: 10 }}>{`${stats.topics} دروس • ${stats.screens} خطوة • نحو ${stats.minutes} ${stats.minutes <= 10 ? 'دقائق' : 'دقيقة'}`}</Txt>
          <Txt weight="700" style={{ marginTop: 6 }}>{`دروس هذا الباب (${topics.length})`}</Txt>
          {topics.map((x) => <Txt key={x.n} color={theme.sub}>{`${x.n}. ${x.title}`}</Txt>)}
        </Card>
        {hasPre ? <Btn title="🎯 جرّب سؤالين قبل الدرس" onPress={() => setPre(0)} /> : null}
        <Btn title="ابدأ الدرس الأول" kind={hasPre ? 'outline' : undefined} onPress={() => setTi(0)} />
        <Btn title="تخطَّ إلى الأسئلة" kind="outline" onPress={onStartExam} />
      </ScrollView>
    );
  }
  if (ti >= topics.length) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Confetti run />
        {top}
        <Card>
          <BiboCharacter state="celebrate" size={64} layout="row" message={`أحسنت${tag}! أنهيت كل الدروس. الآن حان وقت الأسئلة، وسأبقى بجانبك.`} />
        </Card>
        <Card>
          <Txt weight="800" size={18}>🎓 علّم بيبو</Txt>
          <Txt color={theme.sub} style={{ marginBottom: 6 }}>اشرح بكلماتك أهم ما تعلمته في هذا الباب، كأنك تعلّم بيبو. شرح الفكرة بنفسك يثبّت فهمها.</Txt>
          <Field label="اشرح لبيبو" value={tText} onChangeText={setTText} multiline accessibilityHint="اكتب شرحك بالعربية" />
          {!tCheck ? <Btn title="قارن بأفكار الباب" disabled={tText.trim().length < 10} onPress={() => setTCheck(true)} /> : (
            <>
              <Txt weight="700" style={{ marginTop: 8 }}>أفكار الباب، هل ذكرتها في شرحك؟</Txt>
              {topics.map((x) => <Txt key={x.n} style={{ marginTop: 4 }}>{`${x.n}. ${x.title}: ${x.idea}`}</Txt>)}
              {tRate === null ? (
                <Row style={{ flexWrap: 'wrap' }}>
                  <Btn title="شرحت أغلبها ✅" onPress={() => setTRate('good')} />
                  <Btn title="أحتاج مراجعة 🔁" kind="outline" onPress={() => setTRate('review')} />
                </Row>
              ) : (
                <>
                  <Txt weight="800" color={theme.primary} style={{ marginTop: 8 }} accessibilityLiveRegion="polite">{tRate === 'good' ? `ممتاز${tag}! شرحك للفكرة بنفسك دليل فهم.` : `لا بأس${tag}، راجع الدروس التي نسيتها ثم اشرحها مرة أخرى.`}</Txt>
                  {tRate === 'review' ? <Btn title="أراجع الدروس من أولها" kind="outline" onPress={() => { setTRate(null); setTCheck(false); setPhase('intro'); setSi(0); resetStep(); setResume(null); setTi(0); }} /> : null}
                </>
              )}
            </>
          )}
        </Card>
        <Btn title="ابدأ الأسئلة" onPress={onStartExam} />
      </ScrollView>
    );
  }

  const head = (
    <View>
      <Bar percent={lessonProgress({ ti, phase, si, topics })} label="تقدمك في الباب" height={8} />
      <Txt color={theme.sub} size={13}>{`الدرس ${ti + 1} من ${topics.length}${t.page ? `، صفحة ${t.page}` : ''}`}</Txt>
      <Txt size={22} weight="800" accessibilityRole="header" style={{ marginBottom: 8 }}>{t.title}</Txt>
    </View>
  );

  if (phase === 'intro') {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {top}
        {head}
        {reader}
        {t.bibo && t.bibo.say ? <Card><BiboCharacter state="idea" size={56} layout="row" message={t.bibo.say} /></Card> : null}
        <Card>
          <Txt weight="800" color={theme.primary}>ماذا سنتعلم؟</Txt><Txt>{t.learn}</Txt>
          <Txt weight="800" color={theme.primary} style={{ marginTop: 10 }}>الفكرة</Txt><Txt>{t.idea}</Txt>
          {(t.examples || []).length ? <Txt weight="800" color={theme.primary} style={{ marginTop: 10 }}>أمثلة</Txt> : null}
          {(t.examples || []).map((e, i) => <Txt key={i}>{`• ${e}`}</Txt>)}
          {t.tip ? <Txt weight="700" style={{ marginTop: 10 }}>{`💡 ${t.tip}`}</Txt> : null}
        </Card>
        <Btn title={(t.steps || []).length ? 'اشرح لي خطوة بخطوة' : (t.guided ? 'ابدأ التمرين' : 'الدرس التالي')}
          onPress={() => { setSi(0); setResume(null); setPhase((t.steps || []).length ? 'steps' : (t.guided ? 'guided' : 'intro')); if (!(t.steps || []).length && !t.guided) nextTopic(); }} />
        {exitBtn}
      </ScrollView>
    );
  }

  if (phase === 'steps') {
    const st = t.steps[si]; const lastStep = si === t.steps.length - 1;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {top}
        {head}
        {reader}
        <Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
          <Txt size={13} color={theme.sub}>{`الخطوة ${si + 1} من ${t.steps.length}`}</Txt>
          <Txt size={19} weight="800" style={{ marginVertical: 6 }}>{st.title}</Txt>
          <Txt>{st.body}</Txt>
          {st.eg ? <Txt weight="700" color={theme.primary} style={{ marginTop: 8 }}>{`مثال: ${st.eg}`}</Txt> : null}
        </Card>
        <Btn title={lastStep ? (resume !== null ? 'العودة إلى التمرين' : (t.guided ? 'الآن جرّب بنفسك' : 'الدرس التالي')) : 'الخطوة التالية'}
          onPress={() => { if (!lastStep) setSi(si + 1); else if (t.guided) { setPhase('guided'); setSi(resume !== null ? resume : 0); setResume(null); resetStep(); } else nextTopic(); }} />
        {si > 0 ? <Btn title="الخطوة السابقة" kind="outline" onPress={() => setSi(si - 1)} /> : null}
        {exitBtn}
      </ScrollView>
    );
  }

  // guided: التمرين غير المحلول، خطوة بخطوة
  const steps = t.guided.steps; const g = gq[si]; const lastG = si === steps.length - 1;
  const check = () => {
    const ok = gradeQuestion(g, ans) === 1;
    setRes(ok ? 'ok' : 'bad');
    if (ok) { success(); logActivity(gradeId, { questions: 1, correct: tries === 0 ? 1 : 0 }); } else { fail(); setTries(tries + 1); }
  };
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      {top}
      {head}
      {reader}
      <Card style={{ borderColor: theme.primary, borderWidth: 2 }}>
        <Txt weight="800" color={theme.primary}>{t.bibo && t.bibo.tryIt ? t.bibo.tryIt : `الآن دورك${tag}`}</Txt>
        <Txt size={19} weight="800" style={{ marginVertical: 6 }}>{t.guided.text}</Txt>
        <Txt size={13} color={theme.sub}>{`الخطوة ${si + 1} من ${steps.length}`}</Txt>
      </Card>
      <Question key={g.id + tries} q={g} answer={ans} onChange={(v) => { if (res !== 'ok') { setAns(v); setRes(null); } }} />
      {res === 'bad' ? (
        <Card style={{ borderColor: theme.danger, borderWidth: 2 }}>
          <BiboCharacter state="encourage" silent size={48} layout="row" message={`قريب${tag}! ${steps[si].hint || 'راجع خطوة الشرح وحاول ثانية.'}`} />
        </Card>
      ) : null}
      {res === 'bad' && (t.steps || []).length ? <Btn title="راجع شرح الدرس ثم عد إلى هذه الخطوة" kind="outline" onPress={() => { setResume(si); setPhase('steps'); setSi(0); resetStep(); }} /> : null}
      {res === 'ok' ? <Txt weight="800" color={theme.primary} accessibilityLiveRegion="polite" style={{ marginVertical: 8 }}>{`✓ أحسنت${tag}، خطوة صحيحة.`}</Txt> : null}
      {res !== 'ok'
        ? <Btn title="تحقق" disabled={!isAnswered(ans)} onPress={check} />
        : <Btn title={lastG ? (ti === topics.length - 1 ? 'أنهيت الدروس' : 'الدرس التالي') : 'الخطوة التالية'}
          onPress={() => { if (!lastG) { setSi(si + 1); resetStep(); } else nextTopic(); }} />}
      {exitBtn}
    </ScrollView>
  );
}
