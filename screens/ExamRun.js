import ExamTools from '../components/ExamTools';
import { thinkLine } from '../utils/biboHelp';
import { erasable, toolsOf } from '../utils/tools';
import { MAX_HEARTS, changeHearts, heartsNow, isReviewExam, minutesToNext } from '../utils/hearts';
import { newShuffle } from '../utils/salt';
import useKeyboardOpen from '../components/useKeyboardOpen';
import React, { useEffect, useRef, useState } from 'react';
import { announce } from '../utils/announce';
import { Alert, BackHandler, Pressable, ScrollView, View, Keyboard } from 'react-native';
import { useApp } from '../context/AppContext';
import { GATED, PASS_MARK, correctText, fmtTime, gradeExam, gradeQuestion, isAnswered, isComplete, qTitle } from '../utils/exam';
import { mergeNotes } from '../utils/notes';
import { applyDetails } from '../utils/errors';
import { baseExamId, isOfficialKind, isPartialExam, noWriteGrade } from '../utils/examPolicy';
import { appendEvents, makeEvent } from '../utils/learningEvents';
import { lookupQ } from '../utils/qindex';
import { relatedIdea } from '../utils/explain';
import { callName, callTag } from '../utils/addressee';
import { subjectEmoji } from '../data/subjectStyle';
import { compactConfidence, summarizeConfidence } from '../utils/confidence';
import { addSubjDay, addTo, todayKey } from '../utils/activity';
import { fail, success, successCombo } from '../utils/feedback';
import { assistSummary } from '../utils/hints';
import { comboMultiplier, journeyResult, levelOf, liveFeathers, pickQuest } from '../utils/journey';
import { lessonForWeakness, lessonTargetFor } from '../utils/lessons';
import Question from '../components/Questions';
import BiboHelp from '../components/BiboHelp';
import { eliminatedFor, helpLines, helpSteps, revealedFor } from '../utils/biboHelp';
import { streakCheer, timerTone } from '../utils/examUi';
import FadeIn from '../components/FadeIn';
import BiboIcon from '../components/BiboIcon';
import ExamIntro from '../components/ExamIntro';
import FeatherPop from '../components/FeatherPop';
import { Btn, Card, Chip, Row, Txt, Field } from '../components/UI';
import ExamResult from './ExamResult';
import FixMistakes from '../components/FixMistakes';
import AnswerBlock from '../components/AnswerBlock';
import Explain from '../components/Explain';
import { withFixed } from '../utils/exam';

// عنوان القسم المناسب للسؤال في ملخص بابه، يُحسب مرة واحدة لكل سؤال.
const sectionCache = {};
const sectionFor = (gradeId, q) => {
  const k = `${gradeId}:${q.id}`;
  if (!(k in sectionCache)) { let t = null; try { const r = relatedIdea(gradeId, q); t = r && r.title ? String(r.title) : null; } catch (e) { t = null; } sectionCache[k] = t; }
  return sectionCache[k];
};

export default function ExamRun({ exam, onExit, onOpenChapter, onOpenPage, onOpenRescue, onOpenErrors, onOpenLesson, initialAnswers, finishAtOnce, elapsedSecs }) {
  const keyboard = useKeyboardOpen();
  const { theme, gradeId, progress, patchGrade, settings, updateSettings, user, inv, spendTool } = useApp();
  useState(() => newShuffle()); // ترتيب خيارات جديد لكل محاولة
  const [practiced, setPracticed] = useState([]);   // أخطاء صُححت بعد النتيجة
  const [shownIds, setShownIds] = useState([]);     // أسئلة كُشفت إجابتها بعد النتيجة
  const [erased, setErased] = useState({});         // ما محته الممحاة لكل سؤال
  const [marked, setMarked] = useState({});         // أسئلة استُعمل عليها القلم الفسفوري
  const [draftOpen, setDraftOpen] = useState({});   // مسودة القلم لكل سؤال
  const [drafts, setDrafts] = useState({});
  const review = isReviewExam(exam);
  const hearts = heartsNow((progress[gradeId] || {}).hearts).n;
  const moveHearts = (d) => patchGrade(gradeId, (gp) => ({ hearts: changeHearts(gp.hearts, d) }));
  const nm = callName(user, settings);
  const [flags, setFlags] = useState({});
  const [navOpen, setNavOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers || {});
  const [result, setResult] = useState(null);
  const [checked, setChecked] = useState({});
  const [fixing, setFixing] = useState(false);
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
  const canCheck = !timed && ['mcq', 'def', 'tf', 'tfx', 'fill', 'order', 'match', 'assemble'].includes(q.type);
  const mark = checked[q.id];
  const excluded = (id) => !!(answers.__excl && answers.__excl[id]);
  const done = (x) => excluded(x.id) || (GATED.includes(x.type) ? isComplete(x, answers[x.id]) : isAnswered(answers[x.id]));
  const check = () => {
    const ok = gradeQuestion(q, answers[q.id]) === 1;
    setChecked((c) => ({ ...c, [q.id]: ok ? 'ok' : 'bad' }));
    const now = liveFeathers(qs, answers, idx); const gain = now.total - liveFeathers(qs, answers, idx - 1).total;
    if (ok) successCombo(now.streak || 1); else fail();
    if (!ok && !review) moveHearts(-1); // في المراجعة لا تنقص القلوب
    if (gain > 0) setPop({ gain, k: Date.now(), q: q.id }); else setPop(null);
    announce(ok ? `إجابة صحيحة${gain > 0 ? `. ${gain} ريش${now.streak >= 3 ? `، وسلسلة ${now.streak}` : ''}` : ''}` : 'إجابة خاطئة');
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
    const counted = r.details.filter((d) => !d.excluded);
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
    const masteredGems = applyDetails((progress[gradeId] || {}).errors, counted, nowIso).gems;
    patchGrade(gradeId, (gp) => {
      const er = applyDetails(gp.errors, counted, nowIso);
      const seen = { ...(gp.seen || {}) }; qs.forEach((x) => { seen[x.id] = 1; });
      const out = {
        notes: mergeNotes(gp.notes || [], wrongNotes), errors: er.errors, seen,
        events: appendEvents(gp.events, [
          ...counted.map((d) => { const h = lookupQ(gradeId, d.q.id); return makeEvent('question_answered', { s: exam.subject, c: h && h.ch ? `${h.book.id}:${h.ch.id}` : undefined, q: d.q.id, f: d.fraction }); }),
          makeEvent('exam_finished', { s: exam.subject, n: r.percent }),
        ]),
        activity: addTo(gp.activity, todayKey(), { secs: credited, questions: nQ, correct }),
        subjTime: { ...(gp.subjTime || {}), [exam.subject]: ((gp.subjTime || {})[exam.subject] || 0) + credited },
        ...(exam.subject && credited ? { subjDay: addSubjDay(gp.subjDay, todayKey(), exam.subject, credited) } : {}),
        results: [...(gp.results || []), {
          examId: exam.id, subject: exam.subject, gems, seconds, title: exam.title, kind: exam.kind, semester: exam.semester, date: nowIso,
          ...(r.details.some((d) => d.excluded) ? { excluded: r.details.filter((d) => d.excluded).length } : {}),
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
    // القلوب: المراجعة تعيد قلباً لكل جواب صحيح، والرسوب في الموقّت يأخذ قلباً.
    if (review) moveHearts(correct);
    else if (timed && r.percent < PASS_MARK) moveHearts(-1);
    setResult({ ...r, partial, conf: confSum, gems: gems + masteredGems, seconds, journey: jr });
    announce(`انتهى الاختبار. نتيجتك ${r.percent} من 100`);
  };
  // صُحّحت أخطاء بعد النتيجة: تُحتسب لها الدرجة كاملة وتُحدَّث النتيجة المحفوظة.
  const applyFixed = (ids) => {
    if (!ids.length) return;
    const next = withFixed(result, ids);
    const percent = result.partial ? noWriteGrade(next.percent) : next.percent;
    const updated = { ...next, percent, ...(result.partial ? { rawPercent: next.percent } : {}) };
    const fixedDetails = updated.details.filter((d) => ids.includes(d.q.id));
    const nowIso = new Date().toISOString();
    patchGrade(gradeId, (gp) => {
      const er = applyDetails(gp.errors, fixedDetails, nowIso);
      const list = [...(gp.results || [])];
      for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].examId !== exam.id) continue;
        list[i] = { ...list[i], percent, ...(result.partial ? { rawPercent: next.percent } : {}), score: Math.round(updated.score * 10) / 10, wrong: updated.details.filter((d) => d.fraction < 1).map((d) => d.q.id) };
        break;
      }
      const events = appendEvents(gp.events, fixedDetails.map((d) => { const h = lookupQ(gradeId, d.q.id); return makeEvent('question_answered', { s: exam.subject, c: h && h.ch ? `${h.book.id}:${h.ch.id}` : undefined, q: d.q.id, f: 1 }); }));
      return { results: list, errors: er.errors, events, $gems: er.gems };
    });
    setResult(updated);
    announce(`صار مجموعك ${percent} من 100`);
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
    const n = qs.filter((x) => !done(x)).length;
    const fl = Object.keys(flags).filter((k) => flags[k]).length;
    if (!n && !fl) return finish();
    Alert.alert('إنهاء الاختبار', `${n ? `لم تجب عن ${n} من الأسئلة. ` : ''}${fl ? `لديك ${fl} أسئلة معلّمة للمراجعة. ` : ''}هل تريد الإنهاء؟`, [
      { text: 'متابعة', style: 'cancel' }, { text: 'إنهاء', onPress: finish },
    ]);
  };

  const start = () => { endAt.current = Date.now() + (exam.minutes || 0) * 60000; startedAt.current = Date.now(); setLeft(timed ? exam.minutes * 60 : null); setStarted(true); };
  const seenNow = [...shownIds, ...(timed ? [] : qs.filter((x) => checked[x.id] || (answers[x.id] && (answers[x.id].submitted || answers[x.id].shown))).map((x) => x.id))];
  const toRetake = result ? result.details.filter((d) => d.fraction < 1 && !practiced.includes(d.q.id)).map((d) => d.q) : [];
  // التدريب يتوقف حين تنفد القلوب؛ الموقّت والمراجعة والدروس مفتوحة دائماً.
  const locked = !timed && !review && exam.kind !== 'oral' && hearts === 0;
  if (!started) return <ExamIntro exam={exam} hearts={hearts} locked={locked} waitMin={minutesToNext((progress[gradeId] || {}).hearts)} onReview={onOpenErrors} quest={quest} lastBest={lastBest} level={levelOf((progress[gradeId] || {}).feathers || 0)} lessonTarget={lessonTarget} onOpenLesson={onOpenLesson} onStart={start} onExit={onExit} />;
  if (result && fixing) {
    return <FixMistakes questions={toRetake} onRight={() => moveHearts(1)} onDone={(ids) => {
      applyFixed(ids.filter((id) => !seenNow.includes(id))); // ما لم تُكشف إجابته تُحتسب درجته
      setPracticed((p) => [...p, ...ids]); setFixing(false);
    }} />;
  }
  if (result) {
    return <ExamResult retakeCount={exam.kind === 'oral' ? 0 : toRetake.length} retakeCounts={toRetake.some((x) => !seenNow.includes(x.id))} seenIds={seenNow} onReveal={(ids) => setShownIds((s) => [...s, ...ids])} onFix={() => setFixing(true)} exam={exam} result={result} answers={answers} onExit={onExit} onOpenChapter={onOpenChapter} onOpenPage={onOpenPage} onOpenRescue={onOpenRescue} onOpenErrors={onOpenErrors} onOpenLesson={onOpenLesson} lessonWeak={exam.kind === 'oral' ? null : lessonForWeakness(gradeId, result.details)}
      onRetry={exam.kind === 'oral' || (!timed && !review && hearts === 0) ? null : () => { newShuffle(); setPracticed([]); setShownIds([]); setErased({}); setMarked({}); setDraftOpen({}); setDrafts({}); saved.current = false; endAt.current = Date.now() + (exam.minutes || 0) * 60000; startedAt.current = Date.now(); setLeft(timed ? exam.minutes * 60 : null); setAnswers({}); setChecked({}); setFlags({}); setPop(null); setNavOpen(false); setIdx(0); setResult(null); }} />;
  }
  const last = idx === qs.length - 1;
  const tone = timerTone(left, (exam.minutes || 0) * 60) === 'danger' ? theme.danger : timerTone(left, (exam.minutes || 0) * 60) === 'warn' ? theme.accent : theme.primary;
  const toneText = tone === theme.accent ? theme.accentText : tone; // النص الأصفر على الفاتح يحتاج درجة أغمق (التباين)
  const resolvedNow = !!mark || (GATED.includes(q.type) && isComplete(q, answers[q.id]));
  const run = liveFeathers(qs, answers, resolvedNow ? idx : idx - 1);
  const streak = run.streak;
  const answeredN = qs.filter(done).length;
  // الأسئلة الكتابية: لا ينتقل الطالب قبل أن يكتب إجابته ويكملها.
  const blocked = GATED.includes(q.type) && !done(q);
  // بيبو المعلم: يساعد في التدريب فقط. مساعدات كل سؤال تُخزَّن في answers.__helps ويُخصم منها عند التصحيح.
  const helpN = (answers.__helps && answers.__helps[q.id]) || 0;
  const hit = lookupQ(gradeId, q.id);
  // القسم المناسب من ملخص الباب (لخطوة «راجع الملخص»): يُحسب مرة لكل سؤال ويُخزَّن.
  const hctx = { chapter: hit && hit.ch ? hit.ch.title : '', section: timed || mark ? null : sectionFor(gradeId, q) };
  const bSteps = timed || mark ? [] : helpSteps(q, hctx);
  const bLines = helpLines(q, helpN, hctx);
  const setExcluded = () => setAnswers((a) => ({ ...a, __excl: { ...(a.__excl || {}), [q.id]: !(a.__excl && a.__excl[q.id]) } }));
  // في الاختبار الموقّت يمنح الاستبعاد درجة كاملة، فيلزم تأكيد صريح.
  const toggleExclude = () => {
    if (!timed || excluded(q.id)) return setExcluded();
    Alert.alert('استبعاد السؤال', 'سيُحتسب هذا السؤال بدرجة كاملة ويُسجَّل في النتيجة أنه مستبعد. استعمله فقط إن كان خارج مادة امتحانك.', [
      { text: 'إلغاء', style: 'cancel' }, { text: 'استبعده', onPress: setExcluded },
    ]);
  };
  const askBibo = () => {
    const nn = helpN + 1;
    const elim = eliminatedFor(q, nn);
    setAnswers((a) => { const next = { ...a, __helps: { ...(a.__helps || {}), [q.id]: nn } }; if (elim.includes(a[q.id])) delete next[q.id]; return next; });
    const lines = helpLines(q, nn, hctx);
    announce(`بيبو: ${lines[lines.length - 1]}`);
  };
  // الأدوات: false تعني ظاهرة لكنها لا تفيد في هذا السؤال.
  const gone = [...eliminatedFor(q, helpN), ...(erased[q.id] || [])];
  const usable = {
    pencil: !draftOpen[q.id],
    ...(timed ? { hourglass: true } : {
      eraser: !mark && erasable(q, gone) !== null,
      marker: !mark && !marked[q.id] && (q.type === 'tf' || Number.isInteger(q.pageRef)),
    }),
  };
  const useTool = (id) => {
    if (!(toolsOf(inv)[id] > 0)) return;
    spendTool(id);
    if (id === 'eraser') {
      const i = erasable(q, gone);
      setErased((e) => ({ ...e, [q.id]: [...(e[q.id] || []), i] }));
      if (answers[q.id] === i) setAnswers((a) => ({ ...a, [q.id]: undefined }));
      announce('مُحي خيار خاطئ');
    } else if (id === 'marker') { setMarked((m) => ({ ...m, [q.id]: true })); } else if (id === 'pencil') { setDraftOpen((d) => ({ ...d, [q.id]: true })); } else if (id === 'hourglass') { endAt.current += 120000; setLeft((l) => l + 120); announce('أضيفت دقيقتان'); }
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 10, paddingBottom: 6 }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Pressable accessibilityRole="button" accessibilityLabel="خروج من الاختبار" onPress={confirmExit} style={{ minWidth: 48, minHeight: 44, justifyContent: 'center' }}><Txt color={theme.danger} weight="700">✕ خروج</Txt></Pressable>
          <View accessible accessibilityRole="header" accessibilityLabel={`${nm ? `${nm}، ` : ''}${exam.subject ? `${exam.subject}، ` : ''}سؤال ${idx + 1} من ${qs.length}`} style={{ alignItems: 'center' }}>
            <Txt weight="800" size={17}>{`سؤال ${idx + 1} من ${qs.length}`}</Txt>
          </View>
          {timed ? (settings.hideTimer
            ? <Pressable accessibilityRole="button" accessibilityLabel="أظهر المؤقت" onPress={() => updateSettings({ hideTimer: false })} style={{ minHeight: 44, justifyContent: 'center' }}><Txt color={theme.sub}>⏱ مخفي</Txt></Pressable>
            : <View accessible accessibilityLabel={`اختبار موقّت. الوقت المتبقي ${fmtTime(left)}`} style={{ borderWidth: 1.5, borderColor: tone, backgroundColor: `${tone}22`, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 4 }}><Txt weight="800" color={toneText}>{`⏱ ${fmtTime(left)}`}</Txt></View>)
            : <Txt accessibilityLabel={review ? 'مراجعة' : `قلوبك ${hearts} من ${MAX_HEARTS}`} weight="800">{review ? '🔁' : `❤️ ${hearts}`}</Txt>}
        </Row>
        <View style={{ height: 8, backgroundColor: theme.border, borderRadius: 4, marginTop: 8, overflow: 'hidden' }}>
          <View style={{ height: 8, width: `${((idx + 1) / qs.length) * 100}%`, backgroundColor: timed ? theme.accent : theme.primary, borderRadius: 4 }} />
        </View>
        {!timed && !keyboard ? (
          <Row style={{ alignItems: 'center', marginTop: 6, flexWrap: 'wrap' }}>
            <View accessible accessibilityLabel={`ريشك في هذه الجولة ${run.total}`} style={{ minWidth: 64, marginEnd: 10 }}>
              <Txt weight="800" color={theme.accentText}>{`🪶 ${run.total}`}</Txt>
              <FeatherPop pop={pop} />
            </View>
            {streak >= 3 ? <Txt size={13} weight="800" color={theme.accentText}>{`🔥 ${streak} متتالية ×${comboMultiplier(streak)}`}</Txt> : null}
          </Row>
        ) : null}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8, display: keyboard ? 'none' : 'flex' }} contentContainerStyle={{ alignItems: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {qs.map((x, k) => {
            const a = done(x);
            const cur = k === idx;
            return (
              <Pressable key={x.id} onPress={() => setIdx(k)} hitSlop={6}
                style={{ width: 30, height: 30, borderRadius: 15, marginHorizontal: 3, alignItems: 'center', justifyContent: 'center', borderWidth: cur ? 3 : 1, borderColor: cur ? theme.accent : theme.border, backgroundColor: a ? theme.primary : theme.card }}>
                {cur ? <BiboIcon size={22} /> : <Txt size={12} compact weight="800" color={a ? theme.onPrimary : theme.text}>{flags[x.id] ? '⚑' : k + 1}</Txt>}
              </Pressable>
            );
          })}
        </ScrollView>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: navOpen }} accessibilityLabel={`قائمة الأسئلة، ${answeredN} من ${qs.length} مجابة`} onPress={() => setNavOpen(!navOpen)} style={{ minHeight: 36, justifyContent: 'center', display: keyboard ? 'none' : 'flex' }}>
          <Txt size={13} color={theme.sub}>{`${navOpen ? '▴' : '▾'} ${answeredN} / ${qs.length}`}</Txt>
        </Pressable>
        {navOpen && !keyboard ? (
          <View>
            <Row style={{ flexWrap: 'wrap', marginTop: 4 }}>
              {qs.map((x, k) => {
                const a = done(x);
                return (
                  <Pressable key={x.id} accessibilityRole="button" accessibilityState={{ selected: k === idx }} accessibilityLabel={`سؤال ${k + 1}: ${a ? 'مجاب' : 'غير مجاب'}${flags[x.id] ? '، معلّم للمراجعة' : ''}`} onPress={() => { setIdx(k); setNavOpen(false); }}
                    style={{ minWidth: 48, minHeight: 48, margin: 3, borderRadius: 10, borderWidth: k === idx ? 3 : 1, borderColor: k === idx ? theme.accent : theme.border, backgroundColor: a ? theme.primary : theme.card, alignItems: 'center', justifyContent: 'center' }}>
                    <Txt size={15} weight="800" color={a ? theme.onPrimary : theme.text} style={{ textAlign: 'center' }}>{`${k + 1}${flags[x.id] ? '⚑' : ''}`}</Txt>
                  </Pressable>
                );
              })}
            </Row>
            {timed ? <Row><Chip label={settings.hideTimer ? 'أظهر المؤقت' : 'أخفِ المؤقت'} onPress={() => updateSettings({ hideTimer: !settings.hideTimer })} /></Row> : null}
          </View>
        ) : null}
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 12 }} keyboardShouldPersistTaps="handled">
        <FadeIn key={q.id}>
        <Question key={q.id} q={q} answer={answers[q.id]} eliminated={gone} revealed={revealedFor(q, helpN)} defer={timed} onChange={(v) => { if (!mark) setAnswers((a) => ({ ...a, [q.id]: v })); }} />
        </FadeIn>
        {marked[q.id] ? <Card style={{ borderColor: theme.accent, borderWidth: 2 }}><Txt accessibilityLiveRegion="polite">{`🖍️ ${q.type === 'tf' ? thinkLine(q) : `ابحث في صفحة ${q.pageRef} من الكتاب.`}`}</Txt></Card> : null}
        {draftOpen[q.id] ? <Field label="✏️ مسودتي (لا تُصحَّح)" multiline value={drafts[q.id] || ''} onChangeText={(t) => setDrafts((d) => ({ ...d, [q.id]: t }))} /> : null}
        {!keyboard ? <ExamTools usable={usable} onUse={useTool} /> : null}
        {bSteps.length ? <BiboHelp steps={bSteps} n={helpN} lines={bLines} onAsk={askBibo} /> : null}
        <Row style={{ marginTop: 8, flexWrap: 'wrap' }}>
          <Chip label={flags[q.id] ? '⚑ معلّم' : '⚑ علّم'} a11yLabel={flags[q.id] ? 'إلغاء علامة المراجعة' : 'علّم للمراجعة'} active={!!flags[q.id]} onPress={() => setFlags({ ...flags, [q.id]: !flags[q.id] })} />
          <Chip label={excluded(q.id) ? '⊘ مستبعد' : '⊘ خارج المادة'} a11yLabel={excluded(q.id) ? 'إلغاء الاستبعاد' : 'استبعاد: غير داخل بالامتحان'} active={excluded(q.id)} onPress={toggleExclude} />
        </Row>
        {canCheck && mark ? (
          <View style={{ marginTop: 12 }}>
            <View accessible accessibilityLiveRegion="polite">
              <Card style={{ borderColor: mark === 'ok' ? theme.primary : theme.danger, borderWidth: 2 }}>
                <Txt size={20} weight="800" color={mark === 'ok' ? theme.primary : theme.danger}>{mark === 'ok' ? '✓ صح' : '✗ خطأ'}</Txt>
                {mark === 'ok' && pop && pop.q === q.id ? <Txt weight="800" color={theme.accentText}>{`+${pop.gain} 🪶`}</Txt> : null}
                {mark === 'ok' && streakCheer(streak) ? <Txt weight="700" color={theme.accentText}>{`🔥 ${streakCheer(streak)}`}</Txt> : null}
              </Card>
            </View>
            <Card><AnswerBlock q={q} answer={answers[q.id]} text={String(correctText(q))} withExplain={false} /></Card>
            <Explain key={q.id} q={q} answer={answers[q.id]} />
          </View>
        ) : null}
      </ScrollView>
      {/* شريط ثابت فوق لوحة المفاتيح: التحقق والتنقل ظاهران دائماً */}
      {keyboard ? <View style={{ paddingHorizontal: 16 }}><Chip label="⌄ إخفاء لوحة المفاتيح" onPress={() => Keyboard.dismiss()} /></View> : null}
      {canCheck && !mark ? <View style={{ paddingHorizontal: 20 }}><Btn title="تحقق من إجابتي" disabled={!isAnswered(answers[q.id])} onPress={() => { Keyboard.dismiss(); check(); }} /></View> : null}
      <Row style={{ paddingHorizontal: 16, paddingVertical: keyboard ? 4 : 16 }}>
        <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title={last ? 'إنهاء الاختبار' : 'التالي'} disabled={blocked} onPress={last ? askFinish : () => setIdx(idx + 1)} /></View>
        <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title="السابق" kind="outline" disabled={idx === 0} onPress={() => setIdx(idx - 1)} /></View>
      </Row>
    </View>
  );
}
