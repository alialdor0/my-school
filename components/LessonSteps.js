// دروس التمرين بالخطوات: مقدمة الباب مع بيبو، ثم لكل درس: الفكرة والأمثلة، ثم الشرح خطوة بخطوة،
// ثم تمرين غير محلول يحله الطالب خطوة بخطوة (لا ينتقل قبل أن يجيب كل خطوة صحيحة، وعند الخطأ يظهر التلميح).
// في كل شاشة: زر «رجوع» (مستوى واحد للخلف، وزر الجهاز كذلك)، و«بيبو يقرأ لك» لمحتوى الشاشة، وزر خروج إلى الملخص.
// بيانات الباب: ch.lesson = { welcome, topics: [{ n, title, page, learn, idea, examples[], tip, steps[], guided, bibo }] }
// الحقول الموسّعة (اختيارية): intro وobjectives وwarmUp (قبل الشرح)، وفي كل خطوة mistake وcheck، وworkedExamples (أمثلة محلولة بأسباب خطواتها)،
// وrealWorld وexitTicket (خاتمة الدرس). الأبواب التي لا تحمل هذه الحقول تُعرض كما كانت.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, BackHandler, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { gradeQuestion, isAnswered } from '../utils/exam';
import { success, fail } from '../utils/feedback';
import { hasEnd, lessonBack, lessonProgress, lessonSpeech, lessonStats, realWarmUp, stepChunks, workedOf } from '../utils/lessons';
import { overlap, toks } from '../utils/explain';
import { splitSentences } from '../utils/tts';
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
  const [phase, setPhase] = useState('intro'); // intro | steps | worked | guided | wrap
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
  const [cAns, setCAns] = useState(undefined);   // جواب «الفحص السريع» داخل الخطوة
  const [cRes, setCRes] = useState(null);         // null | 'ok' | 'bad'
  const [shown, setShown] = useState({});         // ما كشفه الطالب: أجوبة التسخين وحل التطبيق الحياتي وجواب التقويم الختامي
  const [exitText, setExitText] = useState('');
  const [ip, setIp] = useState(0);              // صفحة المقدمة داخل الدرس
  const [reveal, setReveal] = useState({});     // كم جزءاً ظهر من كل خطوة شرح
  const t = ti >= 0 ? topics[ti] : null;
  // صفحات المقدمة: ماذا سنتعلم، ثم التسخين. الفكرة تُؤخَّر إلى الخلاصة إلا في درس بلا خطوات.
  const pagesOf = (x) => ['goal', ...(realWarmUp(x).length ? ['warm'] : []), ...(!(x.steps || []).length ? ['idea'] : [])];
  const pages = t ? pagesOf(t) : [];
  const canTry = !!(t && t.guided && (t.guided.steps || []).length); // تمرين فارغ لا يُفتح
  const stepKey = `${ti}:${si}`;
  const partsOf = (st) => [...stepChunks(st.body).map((text) => ({ text })), ...(st.eg ? [{ text: `مثال: ${st.eg}`, eg: true }] : [])];

  const resetStep = () => { setAns(undefined); setRes(null); setTries(0); setCAns(undefined); setCRes(null); };
  const nextTopic = () => { setIp(0); setReveal({}); setPhase('intro'); setSi(0); resetStep(); setResume(null); setTi(ti + 1); };
  const gq = useMemo(() => (t && t.guided ? t.guided.steps.map((st, i) => stepQuestion(`g:${t.n}:${i}`, st)) : []), [ti]);
  // «الفحص السريع» في الخطوة الحالية (اختياري): سؤال اختيار من متعدد قصير لا يمنع الانتقال.
  const cq = useMemo(() => { const st = t && phase === 'steps' ? (t.steps || [])[si] : null; return st && st.check ? stepQuestion(`c:${t.n}:${si}`, st.check) : null; }, [ti, phase, si]);
  useEffect(() => { setCAns(undefined); setCRes(null); }, [ti, phase, si]);
  useEffect(() => { setExitText(''); }, [ti]);
  const toggle = (k) => setShown((x) => ({ ...x, [k]: !x[k] }));
  // جمل القراءة لهذه الشاشة. تُحسب مرة لكل (درس، مرحلة، خطوة) حتى لا يعاد بناء الطابور مع كل رسم.
  const shownCount = reveal[stepKey] || 1;
  const queue = useMemo(() => {
    let parts = null;
    if (t && phase === 'intro') {
      const page = pages[ip];
      parts = page === 'goal' ? [t.title, 'ماذا سنتعلم؟', ...(t.intro ? [t.intro.relation, t.intro.willLearn] : [t.learn]), ...(t.objectives || [])]
        : page === 'warm' ? ['تسخين قبل البدء', ...realWarmUp(t).map((w) => w.text)] : ['الفكرة', t.idea, ...(t.examples || [])];
    } else if (t && phase === 'steps') {
      const st = (t.steps || [])[si] || {}; const all = partsOf(st);
      const full = resume !== null || shownCount >= all.length;
      parts = [st.title, ...all.slice(0, full ? all.length : shownCount).map((x) => x.text), full && st.check ? `فحص سريع: ${st.check.ask}` : '', full && st.mistake && (!st.check || cRes) ? `خطأ شائع: ${st.mistake}` : ''];
    }
    const list = parts ? parts.filter(Boolean).flatMap((x) => splitSentences(x)) : lessonSpeech({ lesson, chapterTitle, ti, phase, si });
    return list.map((text) => ({ text }));
  }, [ti, phase, si, ip, shownCount, cRes]);

  // اكتمل الدرس: نسجّل ذلك مرة واحدة ليذكّر التطبيق الطالب بما لم يتعلمه بعد.
  const doneRef = useRef(false);
  useEffect(() => { if (ti >= topics.length && !doneRef.current) { doneRef.current = true; if (onComplete) onComplete(lessonKey); } }, [ti]);

  // رجوع مستوى واحداً: داخل الدرس يعود للخطوة السابقة، ومن الترحيب يخرج إلى الملخص.
  const goBack = () => {
    if (ti === -1 && pre !== null) { setPre(null); setPreAns(undefined); setPreRes(null); return; }   // من التمهيد نعود إلى الترحيب
    if (phase === 'intro' && ip > 0 && ti < topics.length) { setIp(ip - 1); return; }
    if (phase === 'steps' && resume !== null) { go('guided', resume); return; }   // من المراجعة إلى التمرين
    const to = lessonBack({ ti, phase, si, topics });
    if (!to) { onBack(); return; }
    // العودة إلى مقدمة من خطوات الدرس نفسه تفتح آخر صفحاتها
    setIp(to.phase === 'intro' && to.ti === ti && to.ti >= 0 ? pagesOf(topics[to.ti]).length - 1 : 0);
    setTi(to.ti); setPhase(to.phase); setSi(to.si); resetStep(); setResume(null);
  };
  const backRef = useRef(goBack); backRef.current = goBack;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { backRef.current(); return true; });
    return () => sub.remove();
  }, []);
  const exit = () => Alert.alert('الخروج من الدرس', 'ستعود إلى ملخص الباب. هل تريد الخروج؟', [{ text: 'البقاء', style: 'cancel' }, { text: 'خروج', onPress: onBack }]);

  const reader = <ListenBar queue={queue} resetKey={`${ti}:${phase}:${si}:${ip}:${shownCount}`} />;
  const top = <Back onPress={goBack} label={ti === -1 ? 'رجوع إلى الملخص' : 'رجوع'} />;
  const exitBtn = <Btn title="خروج إلى الملخص" kind="outline" onPress={exit} />;

  if (ti === -1 && pre !== null && preQuestions[pre]) {
    const pq = preQuestions[pre]; const last = pre + 1 >= preQuestions.length;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        {top}
        <Txt size={22} weight="800" accessibilityRole="header">{`🎯 سؤال تمهيدي ${pre + 1} من ${preQuestions.length}`}</Txt>
        <Txt color={theme.sub} style={{ marginBottom: 8 }}>جرّب قبل الشرح، ولا تُحسب لك درجة.</Txt>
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
          <Txt color={theme.sub} style={{ marginBottom: 6 }}>اشرح بكلماتك أهم ما تعلمته، كأنك تعلّم بيبو.</Txt>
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
                  {tRate === 'review' ? <Btn title="أراجع الدروس من أولها" kind="outline" onPress={() => { setTRate(null); setTCheck(false); setPhase('intro'); setSi(0); resetStep(); setResume(null); setIp(0); setReveal({}); setTi(0); }} /> : null}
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

  // أول مرحلة بعد المقدمة: الشرح، فالأمثلة المحلولة، فالتمرين الموجّه
  const go = (to, at = 0) => { setPhase(to); setSi(at); setResume(null); resetStep(); };
  const finishTopic = () => { if (hasEnd(t)) go('wrap'); else nextTopic(); };
  const afterSteps = () => { if (workedOf(t).length) go('worked'); else if (canTry) go('guided'); else finishTopic(); };
  const afterWorked = () => { if (canTry) go('guided'); else finishTopic(); };
  const afterStepsLabel = workedOf(t).length ? 'الأمثلة المحلولة' : (canTry ? 'الآن جرّب بنفسك' : (hasEnd(t) ? 'خلاصة الدرس' : 'الدرس التالي'));

  if (phase === 'intro') {
    const obj = t.objectives || []; const wu = realWarmUp(t); const page = pages[ip] || 'goal';
    const hasSteps = (t.steps || []).length > 0;
    const lastPage = ip >= pages.length - 1;
    const first = hasSteps ? 'steps' : (workedOf(t).length ? 'worked' : (canTry ? 'guided' : null));
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {top}
        {head}
        {reader}
        {page === 'goal' ? (
          <>
            {t.bibo && t.bibo.say ? <Card><BiboCharacter state="idea" size={56} layout="row" message={t.bibo.say} /></Card> : null}
            <Card>
              <Txt weight="800" color={theme.primary}>ماذا سنتعلم؟</Txt>
              {t.intro ? (
                <>
                  <Txt>{t.intro.relation}</Txt>
                  <Txt style={{ marginTop: 6 }}>{t.intro.willLearn}</Txt>
                  {t.intro.example ? <Txt weight="700" style={{ marginTop: 8 }}>{`مثال: ${t.intro.example}`}</Txt> : null}
                </>
              ) : <Txt>{t.learn}</Txt>}
              {obj.length ? <Txt color={theme.sub} size={13} style={{ marginTop: 10 }}>بعد هذا الدرس تستطيع أن:</Txt> : null}
              {obj.map((o, i) => <Txt key={i}>{`${i + 1}) ${o}`}</Txt>)}
            </Card>
          </>
        ) : null}
        {page === 'warm' ? (
          <Card>
            <Txt weight="800" color={theme.primary}>تسخين قبل البدء</Txt>
            <Txt color={theme.sub} size={13}>فكّر في الجواب أولاً ثم اكشفه لتتأكد مما تتذكره.</Txt>
            {wu.map((w, i) => (
              <View key={i} style={{ marginTop: 8 }}>
                <Txt weight="700">{`${i + 1}) ${w.text}`}</Txt>
                {shown[`w${ti}:${i}`] ? <Txt color={theme.primary} accessibilityLiveRegion="polite">{`الجواب: ${w.answer}. ${w.review || ''}`}</Txt> : null}
                <Btn title={shown[`w${ti}:${i}`] ? 'أخفِ الجواب' : 'أظهر الجواب'} kind="outline" onPress={() => toggle(`w${ti}:${i}`)} />
              </View>
            ))}
          </Card>
        ) : null}
        {page === 'idea' ? (
          <Card>
            <Txt weight="800" color={theme.primary}>الفكرة</Txt><Txt>{t.idea}</Txt>
            {!workedOf(t).length && (t.examples || []).length ? <Txt weight="800" color={theme.primary} style={{ marginTop: 10 }}>أمثلة</Txt> : null}
            {!workedOf(t).length ? (t.examples || []).map((e, i) => <Txt key={i}>{`• ${e}`}</Txt>) : null}
            {t.tip ? <Txt weight="700" style={{ marginTop: 10 }}>{`💡 ${t.tip}`}</Txt> : null}
          </Card>
        ) : null}
        <Btn title={!lastPage ? 'التالي' : (hasSteps ? 'ابدأ الشرح خطوة بخطوة' : (first === 'worked' ? 'الأمثلة المحلولة' : (canTry ? 'ابدأ التمرين' : 'الدرس التالي')))}
          onPress={() => { if (!lastPage) setIp(ip + 1); else if (first) go(first); else finishTopic(); }} />
        {exitBtn}
      </ScrollView>
    );
  }

  if (phase === 'steps') {
    const st = t.steps[si]; const lastStep = si === t.steps.length - 1;
    const parts = partsOf(st); const reviewing = resume !== null;
    const count = reviewing ? parts.length : Math.min(shownCount, parts.length);
    const full = count >= parts.length;
    const checkIt = () => { const ok = gradeQuestion(cq, cAns) === 1; setCRes(ok ? 'ok' : 'bad'); if (ok) success(); else fail(); };
    const next = () => { if (!lastStep) { setSi(si + 1); return; } if (reviewing) go('guided', resume); else afterSteps(); };
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {top}
        {head}
        {reader}
        <Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
          <Txt size={13} color={theme.sub}>{`الخطوة ${si + 1} من ${t.steps.length}`}</Txt>
          <Txt size={19} weight="800" style={{ marginVertical: 6 }}>{st.title}</Txt>
          {parts.slice(0, count).map((x, i) => (
            <Txt key={i} weight={x.eg ? '700' : undefined} color={x.eg ? theme.primary : undefined} accessibilityLiveRegion={i === count - 1 ? 'polite' : undefined} style={{ marginTop: i ? 10 : 0 }}>{x.text}</Txt>
          ))}
          {full && st.mistake && (!cq || cRes) ? <Txt weight="700" color={theme.danger} style={{ marginTop: 10 }}>{`⚠️ خطأ شائع: ${st.mistake}`}</Txt> : null}
        </Card>
        {!full ? <Btn title={`أكمل الشرح ▾ (${count} من ${parts.length})`} onPress={() => setReveal({ ...reveal, [stepKey]: count + 1 })} /> : null}
        {full && cq ? (
          <Card>
            <Txt weight="800" color={theme.primary}>فحص سريع</Txt>
            <Question key={cq.id} q={cq} answer={cAns} onChange={(v) => { if (cRes !== 'ok') { setCAns(v); setCRes(null); } }} />
            {cRes === 'ok' ? <Txt weight="800" color={theme.primary} accessibilityLiveRegion="polite">{`✓ أحسنت${tag}، فهمت الخطوة.`}</Txt> : null}
            {cRes === 'bad' ? <Txt weight="700" color={theme.danger} accessibilityLiveRegion="polite">{`قريب${tag}! ${st.check.hint || 'أعد قراءة الشرح ثم حاول مرة أخرى.'}`}</Txt> : null}
            {cRes !== 'ok' ? <Btn title="تحقق" kind="outline" disabled={!isAnswered(cAns)} onPress={checkIt} /> : null}
          </Card>
        ) : null}
        {reviewing ? <Btn title="العودة إلى التمرين" onPress={() => go('guided', resume)} /> : null}
        {full && !(reviewing && lastStep) ? <Btn title={lastStep ? afterStepsLabel : 'الخطوة التالية'} kind={reviewing ? 'outline' : undefined} onPress={next} /> : null}
        {si > 0 ? <Btn title="الخطوة السابقة" kind="outline" onPress={() => { setReveal({ ...reveal, [`${ti}:${si - 1}`]: 99 }); setSi(si - 1); }} /> : null}
        {exitBtn}
      </ScrollView>
    );
  }

  if (phase === 'worked') {
    const ws = workedOf(t); const w = ws[si]; const lastW = si === ws.length - 1;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {top}
        {head}
        {reader}
        <Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
          <Txt size={13} color={theme.sub}>{`مثال محلول ${si + 1} من ${ws.length}`}</Txt>
          <Txt size={19} weight="800" style={{ marginVertical: 6 }}>{w.title}</Txt>
          <Txt weight="700">{w.problem}</Txt>
          {w.given ? <Txt style={{ marginTop: 6 }}>{`المعطيات: ${w.given}`}</Txt> : null}
          {w.required ? <Txt>{`المطلوب: ${w.required}`}</Txt> : null}
        </Card>
        <Card>
          <Txt weight="800" color={theme.primary}>الحل خطوة بخطوة</Txt>
          {(w.steps || []).map((x, i) => (
            <View key={i} style={{ marginTop: 8 }}>
              <Txt weight="700">{`${i + 1}) ${x.do}`}</Txt>
              {x.why ? <Txt color={theme.sub}>{`لماذا؟ ${x.why}`}</Txt> : null}
            </View>
          ))}
          {w.answer ? <Txt weight="800" color={theme.primary} style={{ marginTop: 10 }}>{`الجواب: ${w.answer}`}</Txt> : null}
          {w.check ? <Txt style={{ marginTop: 4 }}>{`✔ التحقق: ${w.check}`}</Txt> : null}
        </Card>
        <Btn title={lastW ? (canTry ? 'الآن جرّب بنفسك' : (hasEnd(t) ? 'خلاصة الدرس' : 'الدرس التالي')) : 'المثال التالي'}
          onPress={() => { if (!lastW) setSi(si + 1); else afterWorked(); }} />
        {si > 0 ? <Btn title="المثال السابق" kind="outline" onPress={() => setSi(si - 1)} /> : null}
        {exitBtn}
      </ScrollView>
    );
  }

  if (phase === 'wrap') {
    const rw = t.realWorld; const ex = t.exitTicket; const lastT = ti === topics.length - 1;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {top}
        {head}
        {reader}
        {(t.steps || []).length ? (
          <Card style={{ borderColor: theme.primary, borderWidth: 2 }}>
            <Txt weight="800" color={theme.primary}>📌 خلاصة الدرس</Txt>
            {t.steps.map((x, i) => <Txt key={i} style={{ marginTop: 4 }}>{`✓ ${x.title}`}</Txt>)}
            {t.idea && t.idea !== t.learn ? <Txt style={{ marginTop: 8 }}>{t.idea}</Txt> : null}
            {t.tip ? <Txt weight="700" style={{ marginTop: 8 }}>{`💡 ${t.tip}`}</Txt> : null}
          </Card>
        ) : null}
        {rw ? (
          <Card>
            <Txt weight="800" color={theme.primary}>🌍 تطبيق من الحياة</Txt>
            {rw.context ? <Txt color={theme.sub} size={13}>{rw.context}</Txt> : null}
            <Txt weight="700" style={{ marginTop: 6 }}>{rw.question}</Txt>
            {shown[`r${ti}`] ? <Txt color={theme.primary} accessibilityLiveRegion="polite" style={{ marginTop: 6 }}>{`الحل: ${rw.solution}`}</Txt> : null}
            <Btn title={shown[`r${ti}`] ? 'أخفِ الحل' : 'جرّب أولاً ثم اكشف الحل'} kind="outline" onPress={() => toggle(`r${ti}`)} />
          </Card>
        ) : null}
        {ex ? (
          <Card>
            <Txt weight="800" color={theme.primary}>🎫 سؤال ختامي</Txt>
            <Txt weight="700" style={{ marginTop: 4 }}>{ex.text}</Txt>
            <Field label="اكتب إجابتك" value={exitText} onChangeText={setExitText} multiline accessibilityHint="اكتب ما تذكره من الدرس" />
            {shown[`e${ti}`] ? <Txt color={theme.primary} accessibilityLiveRegion="polite" style={{ marginTop: 6 }}>{`المتوقع: ${ex.expected}`}</Txt> : null}
            <Btn title={shown[`e${ti}`] ? 'أخفِ المتوقع' : 'قارن بالمتوقع'} kind="outline" disabled={exitText.trim().length < 5 && !shown[`e${ti}`]} onPress={() => toggle(`e${ti}`)} />
          </Card>
        ) : null}
        <Btn title={lastT ? 'أنهيت الدروس' : 'الدرس التالي'} onPress={nextTopic} />
        {exitBtn}
      </ScrollView>
    );
  }

  // guided: التمرين غير المحلول، خطوة بخطوة
  const steps = t.guided.steps; const g = gq[si]; const lastG = si === steps.length - 1;
  // بعد محاولتين خاطئتين تظهر الإجابة ويتابع الطالب، ولا تُحسب له صحيحة.
  const gaveUp = res === 'bad' && tries >= 2;
  const solved = res === 'ok' || gaveUp;
  const check = () => {
    const ok = gradeQuestion(g, ans) === 1;
    setRes(ok ? 'ok' : 'bad');
    if (ok) { success(); logActivity(gradeId, { questions: 1, correct: tries === 0 ? 1 : 0 }); }
    else { fail(); setTries(tries + 1); if (tries + 1 === 2) logActivity(gradeId, { questions: 1, correct: 0 }); }
  };
  // المراجعة تفتح خطوة الشرح الأقرب إلى هذا السؤال.
  const review = () => {
    const want = toks(`${steps[si].ask} ${steps[si].options[0]}`);
    let best = 0; let score = 0;
    t.steps.forEach((x, i) => { const n = overlap(want, toks(`${x.title} ${x.body}`)); if (n > score) { score = n; best = i; } });
    setResume(si); setPhase('steps'); setSi(best); resetStep();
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
      {si > 0 ? (
        <Card>
          <Txt weight="800" color={theme.primary}>ما حللناه حتى الآن</Txt>
          {steps.slice(0, si).map((x, i) => <Txt key={i} style={{ marginTop: 4 }}>{`${i + 1}) ${x.ask} ← ${x.options[0]}`}</Txt>)}
        </Card>
      ) : null}
      <Question key={g.id + tries} q={g} answer={ans} onChange={(v) => { if (!solved) { setAns(v); setRes(null); } }} />
      {gaveUp ? (
        <Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
          <Txt weight="800" accessibilityLiveRegion="polite">{`الإجابة: ${steps[si].options[0]}`}</Txt>
          {steps[si].hint ? <Txt color={theme.sub} style={{ marginTop: 4 }}>{steps[si].hint}</Txt> : null}
        </Card>
      ) : null}
      {res === 'bad' && !gaveUp ? (
        <Card style={{ borderColor: theme.danger, borderWidth: 2 }}>
          <BiboCharacter state="encourage" silent size={48} layout="row" message={`قريب${tag}! ${steps[si].hint || 'راجع خطوة الشرح وحاول ثانية.'}`} />
        </Card>
      ) : null}
      {res === 'bad' && (t.steps || []).length ? <Btn title="راجع الشرح ثم عد إلى هذه الخطوة" kind="outline" onPress={review} /> : null}
      {res === 'ok' ? <Txt weight="800" color={theme.primary} accessibilityLiveRegion="polite" style={{ marginVertical: 8 }}>{`✓ أحسنت${tag}، خطوة صحيحة.`}</Txt> : null}
      {!solved
        ? <Btn title="تحقق" disabled={!isAnswered(ans)} onPress={check} />
        : <Btn title={lastG ? (hasEnd(t) ? 'خلاصة الدرس' : (ti === topics.length - 1 ? 'أنهيت الدروس' : 'الدرس التالي')) : 'الخطوة التالية'}
          onPress={() => { if (!lastG) { setSi(si + 1); resetStep(); } else finishTopic(); }} />}
      {exitBtn}
    </ScrollView>
  );
}
