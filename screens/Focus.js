// جلسة التركيز: مادة، مدة، هدف، مؤقت يعمل دون اتصال، وملخص في نهاية الجلسة يُحفظ في سجل التقدم.
import { announce } from '../utils/announce';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/subjects';
import { qIndex } from '../utils/qindex';
import { fmtDuration } from '../utils/activity';
import { cancelFocusEnd, scheduleFocusEnd } from '../utils/reminders';
import { newId } from '../utils/profiles';
import { success } from '../utils/feedback';
import { Back, Btn, Card, Chip, Collapsible, Field, H, Row, Section, Txt } from '../components/UI';

const DURATIONS = [10, 15, 25, 45];
const ACH = [['yes', 'حققت هدفي'], ['part', 'حققت جزءاً منه'], ['no', 'لم أحققه']];
const ACH_TEXT = { yes: 'تحقق الهدف', part: 'تحقق جزء من الهدف', no: 'لم يتحقق الهدف' };
const clock = (sec) => `${Math.floor(sec / 60)}:${String(Math.max(0, sec % 60)).padStart(2, '0')}`;

export default function Focus({ onBack }) {
  const { theme, gradeId, progress, patchGrade, logActivity, recordEvents, settings } = useApp();
  const gp = progress[gradeId] || {};
  const idx = qIndex(gradeId);
  const subjectList = [...new Set([...idx.subjects, ...SUBJECTS])];
  const sessions = gp.sessions || [];
  const active = gp.focusActive || null;

  const [subject, setSubject] = useState(idx.subjects[0] || SUBJECTS[0]);
  const [chapterKey, setChapterKey] = useState(null);
  const [openLessons, setOpenLessons] = useState(false);
  const [mins, setMins] = useState(25);
  const [goal, setGoal] = useState('');
  const [phase, setPhase] = useState(active ? 'running' : 'setup'); // setup | running | summary
  const [left, setLeft] = useState(active ? Math.max(0, Math.round((active.endAt - Date.now()) / 1000)) : 0);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(null); // { planned, mins, subject, goal, chapterTitle }
  const [achieved, setAchieved] = useState(null);
  const [note, setNote] = useState('');
  const endAt = useRef(active ? active.endAt : 0);
  const pausedLeft = useRef(0);
  const session = useRef(active);

  const chapters = idx.chapters.filter((c) => c.subject === subject);
  const notify = settings.notifications && !settings.offline;

  const finishNow = (completed) => {
    cancelFocusEnd();
    const s = session.current; if (!s) return;
    const planned = s.planned; const elapsed = completed ? planned : Math.min(planned, Math.max(0, Math.round((planned * 60 - (paused ? pausedLeft.current : Math.max(0, Math.round((endAt.current - Date.now()) / 1000)))) / 60)));
    patchGrade(gradeId, () => ({ focusActive: null }));
    setDone({ planned, mins: elapsed, subject: s.subject, goal: s.goal, chapterKey: s.chapterKey });
    setPhase('summary');
    if (completed) { success(); announce('انتهت جلسة التركيز'); }
  };

  // المؤقت يعتمد على الساعة فيبقى صحيحاً ولو أُخفي التطبيق.
  useEffect(() => {
    if (phase !== 'running' || paused) return undefined;
    const tick = () => {
      const l = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) finishNow(true);
      else if (l % 300 === 0) { announce(`تبقى ${Math.round(l / 60)} دقائق`); }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [phase, paused]);

  const start = () => {
    const s = { id: newId(), subject, chapterKey, planned: mins, goal: goal.trim(), endAt: Date.now() + mins * 60000 };
    session.current = s; endAt.current = s.endAt;
    patchGrade(gradeId, () => ({ focusActive: s }));
    setLeft(mins * 60); setPaused(false); setPhase('running');
    if (notify) scheduleFocusEnd(s.endAt, subject);
    announce(`بدأت جلسة تركيز ${mins} دقيقة`);
  };
  const pause = () => {
    pausedLeft.current = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
    cancelFocusEnd(); setPaused(true);
  };
  const resume = () => {
    endAt.current = Date.now() + pausedLeft.current * 1000;
    const s = { ...session.current, endAt: endAt.current }; session.current = s;
    patchGrade(gradeId, () => ({ focusActive: s }));
    if (notify) scheduleFocusEnd(endAt.current, s.subject);
    setPaused(false);
  };
  const stopEarly = () => Alert.alert('إنهاء الجلسة', 'هل تريد إنهاء الجلسة الآن وحفظ ما أنجزته؟', [
    { text: 'متابعة', style: 'cancel' }, { text: 'إنهاء', onPress: () => finishNow(false) },
  ]);
  const cancelAll = () => Alert.alert('إلغاء الجلسة', 'ستُلغى الجلسة دون حفظ.', [
    { text: 'رجوع', style: 'cancel' }, { text: 'إلغاء الجلسة', style: 'destructive', onPress: () => { cancelFocusEnd(); patchGrade(gradeId, () => ({ focusActive: null })); session.current = null; setPhase('setup'); } },
  ]);

  const save = () => {
    const c = done.chapterKey ? idx.chapters.find((x) => x.key === done.chapterKey) : null;
    const entry = { id: newId(), date: new Date().toISOString(), subject: done.subject, chapterTitle: c ? c.ch.title : '', planned: done.planned, mins: done.mins, goal: done.goal, achieved, note: note.trim() };
    patchGrade(gradeId, (g) => ({ sessions: [...(g.sessions || []), entry].slice(-200) }));
    if (done.mins >= 1) { logActivity(gradeId, { secs: done.mins * 60, sessions: done.mins >= 5 ? 1 : 0 }, done.subject); recordEvents(gradeId, [{ type: 'focus_completed', s: done.subject, n: done.mins * 60 }]); }
    session.current = null; setDone(null); setAchieved(null); setNote(''); setGoal(''); setPhase('setup');
  };

  if (phase === 'running') {
    const s = session.current || {};
    return (
      <ScrollView contentContainerStyle={{ padding: 20, alignItems: 'stretch' }}>
        <Txt size={22} weight="800" accessibilityRole="header">جلسة تركيز</Txt>
        <Txt color={theme.sub}>{s.subject}</Txt>
        {s.goal ? <Card><Txt weight="700">هدف الجلسة</Txt><Txt>{s.goal}</Txt></Card> : null}
        <Card style={{ alignItems: 'center', paddingVertical: 28 }}>
          <Txt size={64} weight="800" color={theme.primary} style={{ textAlign: 'center' }} accessibilityLabel={`المتبقي ${Math.floor(left / 60)} دقيقة و${left % 60} ثانية`}>{clock(left)}</Txt>
          <Txt color={theme.sub} style={{ textAlign: 'center' }}>{paused ? 'الجلسة متوقفة مؤقتاً' : 'ركّز على مهمتك. المؤقت يعمل دون اتصال.'}</Txt>
        </Card>
        {paused ? <Btn title="استئناف" onPress={resume} /> : <Btn title="إيقاف مؤقت" kind="outline" onPress={pause} />}
        <Btn title="أنهِ الجلسة واحفظ ما أنجزت" onPress={stopEarly} />
        <Btn title="إلغاء دون حفظ" kind="outline" onPress={cancelAll} />
      </ScrollView>
    );
  }

  if (phase === 'summary' && done) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Txt size={24} weight="800" accessibilityRole="header">ملخص الجلسة</Txt>
        <Card>
          <Txt weight="700" size={18}>{`${done.subject}، ${done.mins} دقيقة من ${done.planned}`}</Txt>
          {done.goal ? <Txt style={{ marginTop: 6 }}>{`هدفك: ${done.goal}`}</Txt> : null}
        </Card>
        {done.goal ? (
          <View>
            <H size={17}>هل حققت هدفك؟</H>
            <Row style={{ flexWrap: 'wrap' }}>{ACH.map(([k, l]) => <Chip key={k} label={l} active={achieved === k} onPress={() => setAchieved(k)} />)}</Row>
          </View>
        ) : null}
        <Field label="ماذا أنجزت؟ (اختياري)" value={note} onChangeText={setNote} multiline />
        <Btn title="حفظ الجلسة في سجل تقدمي" disabled={!!done.goal && !achieved} onPress={save} />
      </ScrollView>
    );
  }

  const totalMins = sessions.reduce((s, x) => s + (x.mins || 0), 0);
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={26} weight="800" accessibilityRole="header">جلسة التركيز</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>{`${sessions.length} جلسات محفوظة، مجموعها ${fmtDuration(totalMins * 60)}.`}</Txt>
      <Section icon="📖" title="ماذا ستدرس؟">
        <Row style={{ flexWrap: 'wrap' }}>{subjectList.map((s) => <Chip key={s} label={s} active={subject === s} onPress={() => { setSubject(s); setChapterKey(null); }} />)}</Row>
        {chapters.length ? (
          <Collapsible title="الدرس (اختياري)" icon="🔖" sub={chapterKey ? (chapters.find((c) => c.key === chapterKey) || { ch: { title: '' } }).ch.title : 'بلا درس محدد'} open={openLessons} onToggle={() => setOpenLessons(!openLessons)}>
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label="بلا درس محدد" active={!chapterKey} onPress={() => setChapterKey(null)} />
              {chapters.map((c) => <Chip key={c.key} label={c.ch.title} active={chapterKey === c.key} onPress={() => setChapterKey(c.key)} />)}
            </Row>
          </Collapsible>
        ) : null}
      </Section>
      <Section icon="⏱️" title="المدة والهدف">
        <Row style={{ flexWrap: 'wrap' }}>{DURATIONS.map((m) => <Chip key={m} label={`${m} دقيقة`} active={mins === m} onPress={() => setMins(m)} />)}</Row>
        <Field label="هدف الجلسة (اختياري)" value={goal} onChangeText={setGoal} placeholder="مثال: أحل خمس مسائل عن الكسور" />
      </Section>
      <Btn title={`ابدأ الجلسة (${mins} دقيقة)`} onPress={start} />
      {sessions.length ? <H>آخر جلساتي</H> : null}
      {[...sessions].reverse().slice(0, 5).map((s) => (
        <Card key={s.id}>
          <Txt weight="700">{`${s.subject}${s.chapterTitle ? `، ${s.chapterTitle}` : ''}`}</Txt>
          <Txt color={theme.sub}>{`${s.mins} دقيقة، ${new Date(s.date).getDate()}/${new Date(s.date).getMonth() + 1}${s.goal && ACH_TEXT[s.achieved] ? `، ${ACH_TEXT[s.achieved]}` : ''}`}</Txt>
          {s.goal ? <Txt color={theme.sub}>{`الهدف: ${s.goal}`}</Txt> : null}
          {s.note ? <Txt>{s.note}</Txt> : null}
        </Card>
      ))}
    </ScrollView>
  );
}
