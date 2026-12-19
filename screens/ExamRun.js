import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Alert, BackHandler, Pressable, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { GATED, PASS_MARK, correctText, fmtTime, gradeExam, gradeQuestion, isAnswered, isComplete, qTitle, answerText } from '../utils/exam';
import { mergeNotes } from '../utils/notes';
import { applyDetails } from '../utils/errors';
import { baseExamId, isOfficialKind, isPartialExam, noWriteGrade } from '../utils/examPolicy';
import { appendEvents, makeEvent } from '../utils/learningEvents';
import { lookupQ } from '../utils/qindex';
import { relatedIdea } from '../utils/explain';
import { callName, callTag } from '../utils/addressee';
import { styleOf } from '../data/subjectStyle';
import { CONF, CONF_KEYS, compactConfidence, confNote, summarizeConfidence } from '../utils/confidence';
import { addTo, todayKey } from '../utils/activity';
import { fail, success, successCombo } from '../utils/feedback';
import { assistSummary } from '../utils/hints';
import { comboMultiplier, journeyResult, levelOf, liveFeathers, pickQuest } from '../utils/journey';
import { lessonForWeakness, lessonTargetFor } from '../utils/lessons';
import Question from '../components/Questions';
import Explain from '../components/Explain';
import AnswerBlock from '../components/AnswerBlock';
import BiboCharacter from '../components/BiboCharacter';
import BiboHelp from '../components/BiboHelp';
import { eliminatedFor, helpLines, helpSteps, revealedFor } from '../utils/biboHelp';
import { feedbackLine } from '../utils/biboSays';
import { streakCheer, timerTone } from '../utils/examUi';
import FadeIn from '../components/FadeIn';
import BiboIcon from '../components/BiboIcon';
import ExamIntro from '../components/ExamIntro';
import FeatherPop from '../components/FeatherPop';
import { Btn, Card, Chip, Row, Txt } from '../components/UI';
import ExamResult from './ExamResult';

// عنوان القسم المناسب للسؤال في ملخص بابه، يُحسب مرة واحدة لكل سؤال.
const sectionCache = {};
const sectionFor = (gradeId, q) => {
  const k = `${gradeId}:${q.id}`;
  if (!(k in sectionCache)) { let t = null; try { const r = relatedIdea(gradeId, q); t = r && r.title ? String(r.title) : null; } catch (e) { t = null; } sectionCache[k] = t; }
  return sectionCache[k];
};

export default function ExamRun({ exam, onExit, onOpenChapter, onOpenPage, onOpenRescue, onOpenErrors, onOpenLesson, initialAnswers, finishAtOnce, elapsedSecs }) {
  const { theme, gradeId, progress, patchGrade, settings, updateSettings, user } = useApp();
  const nm = callName(user, settings);
  const [flags, setFlags] = useState({});
  const [navOpen, setNavOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers || {});
  const [result, setResult] = useState(null);
  const [checked, setChecked] = useState({});
  const saved = useRef(false);
  const timed = !!exam.minutes;
  const endAt = useRef(Date.now() + (exam.minutes || 0) * 60000);
  const startedAt = useRef(Date.now() - (elapsedSecs || 0) * 1000);
  const [left, setLeft] = useState(timed ? exam.minutes * 60 : null);
  const latest = useRef({});
  // رحلة بيبو: تهيئة قبل البدء، وتحدي جولة، وريش يتضاعف مع السلسلة.
  const resumed = !!(initialAnswers || finishAtOnce || elapsedSecs);
  const [started, setStarted] = useState(resumed);
  const prevPercents = (((progress[gradeId] || {}).results) || []).filter((x) => baseExamId(x.examId) === baseExamId(exam.id)).map((x) => x.percent);
  const lastBest = prevPercents.length ? Math.max(...prevPercents) : null;
  const [quest] = useState(() => (exam.kind === 'oral' || resumed ? null : pickQuest({ examId: exam.id, attempts: prevPercents.length, lastBest, timed: !!exam.minutes, questionCount: exam.questions.length })));
  const [pop, setPop] = useState(null);
  // تذكير قبل التمرين: درس خطوة بخطوة لم يتعلمه الطالب بعد في باب هذا الاختبار.
  const [lessonTarget] = useState(() => (exam.kind === 'oral' || resumed ? null : lessonTargetFor(gradeId, exam, progress[gradeId] || {})));
  const qs = exam.questions;
  const q = qs[idx];
  // في اختبارات التدريب (غير الموقوتة): زر «تحقق» يعطي إشارة الصواب أو الخطأ فوراً للأسئلة التي يصححها التطبيق.
  const canCheck = !timed && ['mcq', 'def', 'tf', 'fill', 'order', 'match', 'assemble'].includes(q.type);
  const mark = checked[q.id];
  const check = () => {
    const ok = gradeQuestion(q, answers[q.id]) === 1;
    setChecked((c) => ({ ...c, [q.id]: ok ? 'ok' : 'bad' }));
    const now = liveFeathers(qs, answers, idx); const gain = now.total - liveFeathers(qs, answers, idx - 1).total;
    if (ok) successCombo(now.streak || 1); else fail();
    if (gain > 0) setPop({ gain, k: Date.now(), q: q.id }); else setPop(null);
    try { AccessibilityInfo.announceForAccessibility(ok ? `إجابة صحيحة${gain > 0 ? `. ${gain} ريش${now.streak >= 3 ? `، وسلسلة ${now.streak}` : ''}` : ''}` : `إجابة خاطئة. الإجابة الصحيحة: ${correctText(q)}`); } catch (e) {}
  };

  const confirmExit = () => Alert.alert('الخروج من الاختبار', 'ستفقد إجاباتك إن خرجت الآن.', [
    { text: 'البقاء', style: 'cancel' }, { text: 'خروج', style: 'destructive', onPress: onExit },
  ]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { if (result || !started) onExit(); else confirmExit(); return true; });
    return () => sub.remove();
  }, [result, started]);

  const finish = () => {
    if (saved.current) return;
    saved.current = true;
    const nQ = qs.length;
    const rawSecs = Math.round((Date.now() - startedAt.current) / 1000);
    // لا نحسب وقتاً أطول من المعقول إن ترك الطالب الاختبار مفتوحاً.
    const seconds = Math.min(rawSecs, timed ? exam.minutes * 60 : Infinity);
    const credited = Math.min(seconds, nQ * 150);
    const r0 = gradeExam(exam, answers);
    // بلا كتابة (في الاختبار الرسمي): الدرجة الفعلية تُخفَّض إلى سقف 80، وتُحفظ الدرجة الأصلية للعرض
    const partial = isPartialExam(exam);
    const confSum = summarizeConfidence(r0.details, answers && answers.__conf);
    const r = partial ? { ...r0, rawPercent: r0.percent, percent: noWriteGrade(r0.percent) } : r0;
    if (r.percent >= PASS_MARK) success(); else fail();
    const nowIso = new Date().toISOString();
    const official = isOfficialKind(exam.kind);
    const old = (progress[gradeId] && progress[gradeId].results) || [];
    // الجواهر لاختبارات المنهج فقط: أول محاولة 2 + درجتك÷10، وفي الإعادة تُكسب فقط عند تحسّن الدرجة.
    const prev = old.filter((x) => baseExamId(x.examId) === baseExamId(exam.id)).map((x) => x.percent);
    const gems = !official ? 0 : prev.length ? Math.max(0, Math.floor((r.percent - Math.max(...prev)) / 10)) : 2 + Math.floor(r.percent / 10);
    const jr = (exam.kind === 'oral' || !quest) ? null : journeyResult({ details: r.details, percent: r.percent, helped: assistSummary(r.details, answers).questions > 0, prevBest: prev.length ? Math.max(...prev) : null, quest, before: (progress[gradeId] || {}).feathers || 0 });
    const wrongList = r.details.filter((d) => d.fraction < 1);
    const wrongNotes = wrongList.map((d) => ({ kind: 'wrong', key: `wrong:${d.q.id}`, title: qTitle(d.q), body: correctText(d.q), subject: exam.subject }));
    const correct = r.details.filter((d) => d.fraction >= 1).length;
    // جواهر إتقان الأخطاء تُعرض في النتيجة من لقطة التقدم الحالية، وتُحتسب فعلياً داخل التحديث الآمن.
    const masteredGems = applyDetails((progress[gradeId] || {}).errors, r.details, nowIso).gems;
    patchGrade(gradeId, (gp) => {
      const er = applyDetails(gp.errors, r.details, nowIso);
      const seen = { ...(gp.seen || {}) }; qs.forEach((x) => { seen[x.id] = 1; });
      const out = {
        notes: mergeNotes(gp.notes || [], wrongNotes), errors: er.errors, seen,
        events: appendEvents(gp.events, [
          ...r.details.map((d) => { const h = lookupQ(gradeId, d.q.id); return makeEvent('question_answered', { s: exam.subject, c: h && h.ch ? `${h.book.id}:${h.ch.id}` : undefined, q: d.q.id, f: d.fraction }); }),
          makeEvent('exam_finished', { s: exam.subject, n: r.percent }),
        ]),
        activity: addTo(gp.activity, todayKey(), { secs: credited, questions: nQ, correct }),
        subjTime: { ...(gp.subjTime || {}), [exam.subject]: ((gp.subjTime || {})[exam.subject] || 0) + credited },
        results: [...(gp.results || []), {
          examId: exam.id, subject: exam.subject, gems, seconds, title: exam.title, kind: exam.kind, semester: exam.semester, date: nowIso,
          score: Math.round(r.score * 10) / 10, total: r.total, percent: r.percent, wrong: wrongList.map((d) => d.q.id), ...(partial ? { partial: true, rawPercent: r.rawPercent } : {}), ...(confSum ? { conf: compactConfidence(confSum) } : {}),
        }],
        $gems: gems + er.gems,
      };
      if (jr) out.feathers = (gp.feathers || 0) + jr.gain;
      // خطوات مسار إنقاذ الدرجة: التدريب والاختبار القصير.
      if (exam.rescueStep && gp.rescue) {
        const steps = [...(gp.rescue.steps || [false, false, false])]; steps[exam.rescueStep - 1] = true;
        out.rescue = { ...gp.rescue, steps, ...(exam.rescueStep === 3 ? { retestPercent: r.percent } : {}) };
      }
      return out;
    });
    setResult({ ...r, partial, conf: confSum, gems: gems + masteredGems, seconds, journey: jr });
    try { AccessibilityInfo.announceForAccessibility(`انتهى الاختبار. نتيجتك ${r.percent} من 100`); } catch (e) {}
  };
  latest.current = { finish, result };
  // الاختبار الشفهي: الإجابات جاهزة، فتُحسب النتيجة فور الفتح.
  useEffect(() => { if (finishAtOnce) finish(); }, []);
  // المؤقت: يعتمد على الساعة فلا يتوقف عند إخفاء التطبيق، ويسلّم الإجابات تلقائياً عند انتهاء الوقت.
  useEffect(() => {
    if (!timed || result || !started) return undefined;
    const id = setInterval(() => {
      const l = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) {
        clearInterval(id);
        if (!latest.current.result) { Alert.alert('انتهى الوقت', 'سُلّمت إجاباتك تلقائياً.'); latest.current.finish(); }
      }
    }, 1000);
    return () => clearInterval(id);
  }, [result, started]);

  const askFinish = () => {
    const n = qs.filter((x) => !(GATED.includes(x.type) ? isComplete(x, answers[x.id]) : isAnswered(answers[x.id]))).length;
    const fl = Object.keys(flags).filter((k) => flags[k]).length;
    if (!n && !fl) return finish();
    Alert.alert('إنهاء الاختبار', `${n ? `لم تجب عن ${n} من الأسئلة. ` : ''}${fl ? `لديك ${fl} أسئلة معلّمة للمراجعة. ` : ''}هل تريد الإنهاء؟`, [
      { text: 'متابعة', style: 'cancel' }, { text: 'إنهاء', onPress: finish },
    ]);
  };

  const start = () => { endAt.current = Date.now() + (exam.minutes || 0) * 60000; startedAt.current = Date.now(); setLeft(timed ? exam.minutes * 60 : null); setStarted(true); };
  if (!started) return <ExamIntro exam={exam} quest={quest} lastBest={lastBest} level={levelOf((progress[gradeId] || {}).feathers || 0)} lessonTarget={lessonTarget} onOpenLesson={onOpenLesson} onStart={start} onExit={onExit} />;
  if (result) {
    return <ExamResult exam={exam} result={result} answers={answers} onExit={onExit} onOpenChapter={onOpenChapter} onOpenPage={onOpenPage} onOpenRescue={onOpenRescue} onOpenErrors={onOpenErrors} onOpenLesson={onOpenLesson} lessonWeak={exam.kind === 'oral' ? null : lessonForWeakness(gradeId, result.details)}
      onRetry={exam.kind === 'oral' ? null : () => { saved.current = false; endAt.current = Date.now() + (exam.minutes || 0) * 60000; startedAt.current = Date.now(); setLeft(timed ? exam.minutes * 60 : null); setAnswers({}); setChecked({}); setIdx(0); setResult(null); }} />;
  }
  const last = idx === qs.length - 1;
  const tone = timerTone(left, (exam.minutes || 0) * 60) === 'danger' ? theme.danger : timerTone(left, (exam.minutes || 0) * 60) === 'warn' ? theme.accent : theme.primary;
  const toneText = tone === theme.accent ? theme.accentText : tone; // النص الأصفر على الفاتح يحتاج درجة أغمق (التباين)
  const resolvedNow = !!mark || (GATED.includes(q.type) && isComplete(q, answers[q.id]));
  const run = liveFeathers(qs, answers, resolvedNow ? idx : idx - 1);
  const streak = run.streak;
  const answeredN = qs.filter((x) => (GATED.includes(x.type) ? isComplete(x, answers[x.id]) : isAnswered(answers[x.id]))).length;
  // الأسئلة الكتابية: لا ينتقل الطالب قبل أن يكتب إجابته ويكملها.
  const blocked = GATED.includes(q.type) && !isComplete(q, answers[q.id]);
  // بيبو المعلم: يساعد في التدريب فقط. مساعدات كل سؤال تُخزَّن في answers.__helps ويُخصم منها عند التصحيح.
  const helpN = (answers.__helps && answers.__helps[q.id]) || 0;
  const confLevel = (answers.__conf && answers.__conf[q.id]) || null;
  const hit = lookupQ(gradeId, q.id);
  // القسم المناسب من ملخص الباب (لخطوة «راجع الملخص»): يُحسب مرة لكل سؤال ويُخزَّن.
  const hctx = { chapter: hit && hit.ch ? hit.ch.title : '', section: timed || mark ? null : sectionFor(gradeId, q) };
  const bSteps = timed || mark ? [] : helpSteps(q, hctx);
  const bLines = helpLines(q, helpN, hctx);
  const askBibo = () => {
    const nn = helpN + 1;
    const elim = eliminatedFor(q, nn);
    setAnswers((a) => { const next = { ...a, __helps: { ...(a.__helps || {}), [q.id]: nn } }; if (elim.includes(a[q.id])) delete next[q.id]; return next; });
    const lines = helpLines(q, nn, hctx);
    try { AccessibilityInfo.announceForAccessibility(`بيبو: ${lines[lines.length - 1]}`); } catch (e) {}
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: 6 }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Pressable accessibilityRole="button" accessibilityLabel="خروج من الاختبار" onPress={confirmExit} style={{ minWidth: 48, minHeight: 44, justifyContent: 'center' }}><Txt color={theme.danger} weight="700">✕ خروج</Txt></Pressable>
          <View accessible accessibilityRole="header" accessibilityLabel={`${nm ? `${nm}، ` : ''}${exam.subject ? `${exam.subject}، ` : ''}سؤال ${idx + 1} من ${qs.length}`} style={{ alignItems: 'center' }}>
            <Txt weight="800" size={17}>{`سؤال ${idx + 1} من ${qs.length}`}</Txt>
            {nm || exam.subject ? <Txt size={12} color={theme.sub}>{`${nm ? `تمرين ${nm}` : ''}${nm && exam.subject ? ' • ' : ''}${exam.subject ? `${exam.subject === 'تدريب مختلط' ? '🔀' : styleOf(exam.subject).icon} ${exam.subject}` : ''}`}</Txt> : null}
          </View>
          {timed ? (settings.hideTimer
            ? <Pressable accessibilityRole="button" accessibilityLabel="أظهر المؤقت" onPress={() => updateSettings({ hideTimer: false })} style={{ minHeight: 44, justifyContent: 'center' }}><Txt color={theme.sub}>⏱ مخفي</Txt></Pressable>
            : <View accessible accessibilityLabel={`اختبار موقّت. الوقت المتبقي ${fmtTime(left)}`} style={{ borderWidth: 1.5, borderColor: tone, backgroundColor: `${tone}22`, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 4 }}><Txt weight="800" color={toneText}>{`⏱ ${fmtTime(left)}`}</Txt></View>)
            : <View accessible accessibilityLabel="وضع التدريب: تحقق وشرح بعد كل سؤال" style={{ borderWidth: 1.5, borderColor: theme.primary, backgroundColor: `${theme.primary}22`, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 4 }}><Txt weight="800" color={theme.primary}>🟢 تدريب</Txt></View>}
        </Row>
        <View style={{ height: 8, backgroundColor: theme.border, borderRadius: 4, marginTop: 8, overflow: 'hidden' }}>
          <View style={{ height: 8, width: `${((idx + 1) / qs.length) * 100}%`, backgroundColor: timed ? theme.accent : theme.primary, borderRadius: 4 }} />
        </View>
        {!timed ? (
          <Row style={{ alignItems: 'center', marginTop: 6, flexWrap: 'wrap' }}>
            <View accessible accessibilityLabel={`ريشك في هذه الجولة ${run.total}`} style={{ minWidth: 64, marginEnd: 10 }}>
              <Txt weight="800" color={theme.accentText}>{`🪶 ${run.total}`}</Txt>
              <FeatherPop pop={pop} />
            </View>
            {streak >= 3 ? <Txt size={13} weight="800" color={theme.accentText}>{`🔥 ${streak} متتالية ×${comboMultiplier(streak)}`}</Txt> : null}
          </Row>
        ) : null}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }} contentContainerStyle={{ alignItems: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {qs.map((x, k) => {
            const a = GATED.includes(x.type) ? isComplete(x, answers[x.id]) : isAnswered(answers[x.id]);
            const cur = k === idx;
            return (
              <Pressable key={x.id} onPress={() => setIdx(k)} hitSlop={6}
                style={{ width: 30, height: 30, borderRadius: 15, marginHorizontal: 3, alignItems: 'center', justifyContent: 'center', borderWidth: cur ? 3 : 1, borderColor: cur ? theme.accent : theme.border, backgroundColor: a ? theme.primary : theme.card }}>
                {cur ? <BiboIcon size={22} /> : <Txt size={12} compact weight="800" color={a ? theme.onPrimary : theme.text}>{flags[x.id] ? '⚑' : k + 1}</Txt>}
              </Pressable>
            );
          })}
        </ScrollView>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: navOpen }} accessibilityLabel={`قائمة الأسئلة، ${answeredN} من ${qs.length} مجابة`} onPress={() => setNavOpen(!navOpen)} style={{ minHeight: 36, justifyContent: 'center' }}>
          <Txt size={13} color={theme.sub}>{`${navOpen ? '▴ إخفاء' : '▾ عرض'} قائمة الأسئلة (${answeredN} من ${qs.length} مجابة)`}</Txt>
        </Pressable>
        {navOpen ? (
          <View>
            <Row style={{ flexWrap: 'wrap', marginTop: 4 }}>
              {qs.map((x, k) => {
                const a = GATED.includes(x.type) ? isComplete(x, answers[x.id]) : isAnswered(answers[x.id]);
                return (
                  <Pressable key={x.id} accessibilityRole="button" accessibilityState={{ selected: k === idx }} accessibilityLabel={`سؤال ${k + 1}: ${a ? 'مجاب' : 'غير مجاب'}${flags[x.id] ? '، معلّم للمراجعة' : ''}`} onPress={() => { setIdx(k); setNavOpen(false); }}
                    style={{ minWidth: 48, minHeight: 48, margin: 3, borderRadius: 10, borderWidth: k === idx ? 3 : 1, borderColor: k === idx ? theme.accent : theme.border, backgroundColor: a ? theme.primary : theme.card, alignItems: 'center', justifyContent: 'center' }}>
                    <Txt size={15} weight="800" color={a ? theme.onPrimary : theme.text} style={{ textAlign: 'center' }}>{`${k + 1}${flags[x.id] ? '⚑' : ''}`}</Txt>
                  </Pressable>
                );
              })}
            </Row>
            <Txt size={13} color={theme.sub}>ممتلئ: مجاب. ⚑: معلّم للمراجعة.</Txt>
            {timed ? <Row><Chip label={settings.hideTimer ? 'أظهر المؤقت' : 'أخفِ المؤقت'} onPress={() => updateSettings({ hideTimer: !settings.hideTimer })} /></Row> : null}
          </View>
        ) : null}
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 12 }} keyboardShouldPersistTaps="handled">
        <FadeIn key={q.id}>
        <Question key={q.id} q={q} answer={answers[q.id]} eliminated={eliminatedFor(q, helpN)} revealed={revealedFor(q, helpN)} defer={timed} onChange={(v) => { if (!mark) setAnswers((a) => ({ ...a, [q.id]: v })); }} />
        </FadeIn>
        {bSteps.length ? <BiboHelp steps={bSteps} n={helpN} lines={bLines} onAsk={askBibo} /> : null}
        <Row style={{ marginTop: 8 }}><Chip label={flags[q.id] ? '⚑ معلّم (اضغط للإلغاء)' : '⚑ علّم للمراجعة'} active={!!flags[q.id]} onPress={() => setFlags({ ...flags, [q.id]: !flags[q.id] })} /></Row>
        {canCheck && !mark && settings.confidence !== false ? (
          <View accessible={false} style={{ marginTop: 8 }}>
            <Txt size={14} color={theme.sub}>ما مدى ثقتك بإجابتك؟ (اختياري)</Txt>
            <Row style={{ flexWrap: 'wrap' }}>
              {CONF_KEYS.map((k) => <Chip key={k} label={`${CONF[k].icon} ${CONF[k].label}`} active={confLevel === k} onPress={() => setAnswers((a) => ({ ...a, __conf: { ...(a.__conf || {}), [q.id]: confLevel === k ? undefined : k } }))} />)}
            </Row>
          </View>
        ) : null}
        {canCheck && !mark ? <Btn title="تحقق من إجابتي" disabled={!isAnswered(answers[q.id])} onPress={check} /> : null}
        {canCheck && mark ? (
          <View style={{ marginTop: 12 }}>
            <View accessible accessibilityLiveRegion="polite">
              <Card style={{ borderColor: mark === 'ok' ? theme.primary : theme.danger, borderWidth: 2 }}>
                <Txt size={20} weight="800" color={mark === 'ok' ? theme.primary : theme.danger}>{mark === 'ok' ? '✓ صح' : '✗ خطأ'}</Txt>
                {mark === 'ok' && pop && pop.q === q.id ? <Txt weight="800" color={theme.accentText}>{`+${pop.gain} 🪶`}</Txt> : null}
                {mark === 'ok' && streakCheer(streak) ? <Txt weight="700" color={theme.accentText}>{`🔥 ${streakCheer(streak)}`}</Txt> : null}
                <BiboCharacter state={mark === 'ok' ? 'celebrate' : 'encourage'} silent intensity={1 + Math.min(1.2, streak * 0.25)} size={48} layout="row" message={feedbackLine({ ok: mark === 'ok', seed: q.id, chosen: answerText(q, answers[q.id]), correct: correctText(q), why: q.why, pageRef: q.pageRef, chapter: hit && hit.ch ? hit.ch.title : '', helps: helpN, answered: answers[q.id] !== undefined , tag: callTag(nm) })} style={{ marginTop: 6 }} />
                {mark === 'bad' ? <AnswerBlock q={q} answer={answers[q.id]} text={correctText(q)} style={{ marginTop: 6 }} /> : null}
              </Card>
              {confNote(confLevel, mark === 'ok') ? <Txt weight="700" color={theme.sub} style={{ marginTop: 6 }}>{confNote(confLevel, mark === 'ok')}</Txt> : null}
            </View>
            <Explain q={q} answer={answers[q.id]} onOpenChapter={null} />
          </View>
        ) : null}
      </ScrollView>
      {blocked ? <Txt size={14} color={theme.sub} style={{ paddingHorizontal: 20 }}>أكمل إجابة هذا السؤال لتنتقل إلى السؤال التالي.</Txt> : null}
      <Row style={{ padding: 16 }}>
        <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title={last ? 'إنهاء الاختبار' : 'التالي'} disabled={blocked} onPress={last ? askFinish : () => setIdx(idx + 1)} /></View>
        <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title="السابق" kind="outline" disabled={idx === 0} onPress={() => setIdx(idx - 1)} /></View>
      </Row>
    </View>
  );
}
