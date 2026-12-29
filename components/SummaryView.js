// شاشة ملخص الباب: تُستعمل من المكتبة ومن مركز الأخطاء والنتائج ومسار الإنقاذ وغيرها.
import GuideView from './GuideView';
import { announce } from '../utils/announce';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { chapterExam } from '../data/books';
import { chapterKey, findChapter } from '../utils/qindex';
import { mergeNotes } from '../utils/notes';
import { pushRecent } from '../utils/recent';
import { useStudyTimer } from '../utils/study';
import { success } from '../utils/feedback';
import { Back, Btn, Card, Chip, Field, Row, Txt } from './UI';
import ListenBar from './ListenBar';
import ReadText from './ReadText';
import { splitSentences } from '../utils/tts';
import Question from './Questions';
import LessonSteps from './LessonSteps';
import { FormulasCard, TablesCards } from './SummaryTables';
import { allQuestions } from '../utils/build';
import { pickPretest } from '../utils/lessons';
import { gradeQuestion, isAnswered, correctText } from '../utils/exam';
import { guideHtml } from '../utils/studyGuide';

export default function SummaryView({ bookId, chapterId, onBack, onStart, backLabel = 'رجوع', startInLesson = false }) {
  const { theme, gradeId, progress, patchGrade, logActivity, updateProgress, recordEvents } = useApp();
  const hit = findChapter(gradeId, chapterKey(bookId, chapterId));
  const gp = progress[gradeId] || {};
  const key = chapterKey(bookId, chapterId);
  const done = !!(gp.doneChapters || {})[key];
  useStudyTimer(hit ? hit.subject : null);
  const noteKey = `learned:${chapterKey(bookId, chapterId)}`;
  const prior = (gp.notes || []).find((n) => n.key === noteKey);
  const [learn, setLearn] = useState(prior ? prior.body : '');
  const [savedLearn, setSavedLearn] = useState(!!prior);
  // قارئ الفهم: سؤال سريع واحد من الباب نفسه (صح وخطأ أو اختيار)، دون تحويل القراءة إلى اختبار طويل.
  const [cq] = useState(() => {
    const pool = allQuestions(gradeId).filter((h) => h.book.id === bookId && h.ch && h.ch.id === chapterId && ['tf', 'mcq', 'def'].includes(h.q.type));
    return pool.length ? pool[Math.floor(Math.random() * pool.length)].q : null;
  });
  // سؤالان تمهيديان قبل الدرس (لا درجة لهما)
  const [pre] = useState(() => pickPretest(allQuestions(gradeId).filter((h) => h.book.id === bookId && h.ch && h.ch.id === chapterId).map((h) => h.q)));
  // أسئلة ملزمة الدرس (الموسومة inGuide) وحالة إنشاء الملف
  const [guideQs] = useState(() => allQuestions(gradeId).filter((h) => h.book.id === bookId && h.ch && h.ch.id === chapterId && h.q.inGuide).map((h) => h.q));
  const [guideBusy, setGuideBusy] = useState(false);
  const [cAns, setCAns] = useState(undefined);
  const [cRes, setCRes] = useState(null);
  const [cur, setCur] = useState(-1); // الجملة المقروءة الآن
  const [lessonOn, setLessonOn] = useState(!!startInLesson); // دروس الباب بالخطوات (إن وُجدت)
  const scrollRef = useRef(null); const ys = useRef({});
  const [breakTip, setBreakTip] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  // اقتراح استراحة بعد 15 دقيقة من القراءة المتواصلة في هذه الشاشة.
  useEffect(() => {
    const t = setTimeout(() => { setBreakTip(true); announce('قرأت 15 دقيقة. يحسن أن تأخذ استراحة قصيرة.'); }, 15 * 60 * 1000);
    return () => clearTimeout(t);
  }, []);

  // عند الفتح: يُحسب كمرة قراءة، ويُحفظ في «آخر ما فتحته».
  useEffect(() => {
    if (!hit) return;
    recordEvents(gradeId, [{ type: 'chapter_opened', s: hit.subject, c: key }]);
    patchGrade(gradeId, (g) => ({
      reads: { ...(g.reads || {}), [key]: ((g.reads || {})[key] || 0) + 1 },
      recent: pushRecent(g.recent, { key: `s:${key}`, kind: 'summary', bookId, chapterId, title: hit.ch.title, sub: hit.subject, done: !!(g.doneChapters || {})[key] }),
    }));
  }, [key]);

  if (!hit) return <ScrollView contentContainerStyle={{ padding: 20 }}><Card><Txt>تعذر العثور على هذا الباب.</Txt></Card><Btn title={backLabel} kind="outline" onPress={onBack} /></ScrollView>;
  const { book, ch } = hit; const s = ch.summary; const exam = chapterExam(gradeId, book, ch);
  // روابط الدرس (اختيارية): المتطلبات السابقة، والدروس التالية، والأدوات المساعدة، وزمن الجلسة وشرط الإتقان.
  const titleOf = (id) => { const c = book.chapters.find((x) => x.id === id); return c ? c.title.replace(/^الفصل \d+ – /, '') : id; };
  const toolTitle = (id) => { const t = (book.toolsCatalog || []).find((x) => x.id === id); return t ? t.title : id; };
  const links = [
    (ch.prerequisites || []).length ? { label: 'قبل أن تبدأ', text: ch.prerequisites.map(titleOf).join('، ') } : null,
    (ch.nextLessons || []).length ? { label: 'بعد هذا الدرس', text: ch.nextLessons.map(titleOf).join('، ') } : null,
    (ch.tools || []).length ? { label: 'أدوات مساعدة', text: ch.tools.map(toolTitle).join('، ') } : null,
    ch.session ? { label: 'مدة الجلسة', text: `نحو ${ch.session.estimatedMinutes} دقيقة و${ch.session.recommendedQuestions} أسئلة، مع استراحة بعد ${ch.session.breakAfter} أسئلة` } : null,
    ch.mastery ? { label: 'شرط الإتقان', text: `${ch.mastery.targetPercent}٪ صحيحاً في ${ch.mastery.minAttempts} محاولات على الأقل` } : null,
  ].filter(Boolean);
  // ملزمة الدرس: ملخصه وأهم أسئلته بأجوبتها في ملف PDF للمراجعة والطباعة.
  const shareGuide = async () => {
    setGuideBusy(true);
    try {
      const Print = require('expo-print'); const Sharing = require('expo-sharing'); const d = new Date();
      const html = guideHtml({ title: `${book.title} • ملزمة الدرس`, chapters: [ch], questions: book.questions, date: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}` });
      const { uri } = await Print.printToFileAsync({ html, width: 595, height: 842 });
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: ch.title });
      else Alert.alert('تعذرت المشاركة', 'المشاركة غير متاحة على هذا الجهاز.');
    } catch (e) { Alert.alert('تعذر إنشاء الملزمة', 'حاول مرة أخرى.'); } finally { setGuideBusy(false); }
  };
  if (lessonOn && ch.lesson) {
    return <LessonSteps lesson={ch.lesson} chapterTitle={ch.title} lessonKey={key} preQuestions={pre} onBack={() => setLessonOn(false)} onStartExam={() => { setLessonOn(false); onStart(exam); }}
      onComplete={() => patchGrade(gradeId, (g) => ({ lessonsDone: { ...(g.lessonsDone || {}), [key]: new Date().toISOString() } }))} />;
  }
  // مقاطع النص المقروءة: المقدمة، عناوين الأقسام ونصوصها، والتعريفات.
  const blocks = [{ key: 'intro', card: 'intro', parts: splitSentences(s.intro) }];
  s.sections.forEach((x, k) => { blocks.push({ key: `h${k}`, card: `sec${k}`, parts: [x.h] }); blocks.push({ key: `b${k}`, card: `sec${k}`, parts: splitSentences(x.body) }); });
  (s.definitions || []).forEach((d, k) => blocks.push({ key: `d${k}`, card: 'defs', parts: [`${d.term}:`, ...splitSentences(d.def)] }));
  const queue = blocks.flatMap((b) => b.parts.map((text, i) => ({ text, block: b.key, i, card: b.card })));
  const curItem = cur >= 0 ? queue[cur] : null;
  const act = (k) => (curItem && curItem.block === k ? curItem.i : -1);
  const onCurrent = (i) => {
    setCur(i);
    const it = i >= 0 ? queue[i] : null;
    if (it && ys.current[it.card] !== undefined && scrollRef.current) scrollRef.current.scrollTo({ y: Math.max(0, ys.current[it.card] - 90), animated: true });
  };
  const lay = (card) => (e) => { ys.current[card] = e.nativeEvent.layout.y; };

  const markDone = () => {
    if (done) return;
    patchGrade(gradeId, (g) => ({
      doneChapters: { ...(g.doneChapters || {}), [key]: new Date().toISOString() },
      recent: (g.recent || []).map((x) => (x.key === `s:${key}` ? { ...x, done: true } : x)),
    }));
    logActivity(gradeId, { lessons: 1 });
    success();
  };
  const saveLearn = () => {
    const old = gp.notes || []; const body = learn.trim(); if (!body) return;
    if (prior) updateProgress(gradeId, { notes: old.map((n) => (n.key === noteKey ? { ...n, body } : n)) });
    else updateProgress(gradeId, { notes: mergeNotes(old, [{ kind: 'note', key: noteKey, title: `ماذا تعلمت: ${ch.title}`, body, subject: hit.subject, link: { bookId: book.id, chapterId: ch.id, label: ch.title } }]) });
    setSavedLearn(true); success();
  };
  const addDef = (d) => {
    const old = gp.notes || []; const k = `def:${book.id}:${ch.id}:${d.term}`;
    if (old.some((n) => n.key === k)) return Alert.alert('مفكرتي', 'هذا التعريف موجود في مفكرتي.');
    updateProgress(gradeId, { notes: mergeNotes(old, [{ kind: 'definition', key: k, title: d.term, body: d.def, subject: book.title, link: { bookId: book.id, chapterId: ch.id, label: ch.title } }]) });
    Alert.alert('مفكرتي', 'أُضيف التعريف إلى مفكرتي.');
  };

  if (guideOpen) return <GuideView title={`${book.title} • ملزمة الدرس`} chapters={[ch]} questions={book.questions} busy={guideBusy} onExport={shareGuide} onClose={() => setGuideOpen(false)} />;
  return (
    <View style={{ flex: 1 }}>
    {breakTip ? (
      <View accessibilityLiveRegion="polite" style={{ paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: theme.accent, backgroundColor: theme.card }}>
        <Txt>☕ قرأت 15 دقيقة. خذ استراحة قصيرة، اشرب ماءً وتحرك قليلاً.</Txt>
        <Row><Chip label="حسناً" onPress={() => setBreakTip(false)} /></Row>
      </View>
    ) : null}
    <ScrollView ref={scrollRef} contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label={backLabel} />
      <Txt size={24} weight="800" accessibilityRole="header">{ch.title}</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 12 }}>{`${book.title}، الصفحات ${ch.pages[0]} إلى ${ch.pages[1]}`}</Txt>
      <ListenBar queue={queue} resetKey={key} onCurrent={onCurrent} />
      {links.length ? (
        <Card>
          <Txt weight="800" color={theme.primary} accessibilityRole="header">روابط الدرس</Txt>
          {links.map((x) => <Txt key={x.label} style={{ marginTop: 4 }}><Txt weight="700">{`${x.label}: `}</Txt>{x.text}</Txt>)}
        </Card>
      ) : null}
      <View onLayout={lay('intro')}><Card><ReadText parts={blocks[0].parts} activeIndex={act('intro')} /></Card></View>
      {s.sections.map((x, k) => (
        <View key={x.h} onLayout={lay(`sec${k}`)}>
          <Card>
            <ReadText parts={[x.h]} activeIndex={act(`h${k}`)} boldFirst size={18} />
            <View style={{ height: 4 }} />
            <ReadText parts={splitSentences(x.body)} activeIndex={act(`b${k}`)} />
          </Card>
        </View>
      ))}
      {s.definitions && s.definitions.length ? (
        <View onLayout={lay('defs')}>
          <Card>
            <Txt weight="800" size={18} color={theme.primary} style={{ marginBottom: 6 }}>تعريفات مهمة</Txt>
            {s.definitions.map((d, k) => (
              <View key={d.term} style={{ marginBottom: 10 }}>
                <ReadText parts={[`${d.term}:`, ...splitSentences(d.def)]} activeIndex={act(`d${k}`)} boldFirst />
                <Row style={{ marginTop: 6 }}><Chip label="أضف إلى مفكرتي" onPress={() => addDef(d)} /></Row>
              </View>
            ))}
          </Card>
        </View>
      ) : null}
      <FormulasCard formulas={s.formulas} />
      <TablesCards tables={s.tables} />
      {cq ? (
        <Card>
          <Txt weight="800" size={17} accessibilityRole="header">سؤال فهم سريع</Txt>
          <Question key={cq.id} q={cq} answer={cAns} onChange={(v) => { if (!cRes) setCAns(v); }} />
          {!cRes ? <Btn title="تحقق" kind="outline" disabled={!isAnswered(cAns)} onPress={() => { const ok = gradeQuestion(cq, cAns) === 1; setCRes(ok ? 'ok' : 'bad'); logActivity(gradeId, { questions: 1, correct: ok ? 1 : 0 }); }} />
            : <Txt weight="700" color={cRes === 'ok' ? theme.primary : theme.danger} accessibilityLiveRegion="polite">{cRes === 'ok' ? '✓ فهمت. أحسنت.' : `✗ راجع الفقرة المناسبة. الإجابة الصحيحة: ${correctText(cq)}`}</Txt>}
        </Card>
      ) : null}
      <Btn title={done ? '✓ أنهيت قراءة هذا الباب' : 'أنهيت قراءة هذا الباب'} kind={done ? 'outline' : 'primary'} disabled={done} onPress={markDone} />
      {done ? (
        <Card>
          <Txt weight="800" size={17} accessibilityRole="header">ماذا تعلمت؟</Txt>
          <Txt color={theme.sub} style={{ marginBottom: 6 }}>اكتب بكلماتك أهم ما فهمته، وأكثر فكرة أعجبتك. تُحفظ في مفكرتي.</Txt>
          <Field label="ما تعلمته" value={learn} onChangeText={(v) => { setLearn(v); setSavedLearn(false); }} multiline />
          <Btn title={savedLearn ? '✓ محفوظة في مفكرتي' : 'احفظ في مفكرتي'} disabled={!learn.trim() || savedLearn} onPress={saveLearn} />
        </Card>
      ) : null}
      {guideQs.length ? <Btn title="📒 افتح ملزمة الدرس" kind="outline" onPress={() => setGuideOpen(true)} /> : null}
      {ch.lesson ? <Btn title="تعلّم الباب خطوة بخطوة ثم تمرّن" onPress={() => setLessonOn(true)} /> : null}
      {exam.questions.length ? <Btn title={`اختبر نفسك (الصفحات ${ch.pages[0]} إلى ${ch.pages[1]})`} kind="outline" onPress={() => onStart(exam)} /> : null}
      <Btn title={backLabel} kind="outline" onPress={onBack} />
    </ScrollView>
    </View>
  );
}
