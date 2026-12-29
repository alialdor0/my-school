// الاختبار الشفهي (في المتابعة الأسرية فقط): ولي الأمر أو المعلم يسأل ويرى الإجابة النموذجية، والطالب يجيب بصوته دون كتابة،
// ثم يقيّم ولي الأمر الإجابة. تُحفظ النتيجة في سجل الطالب كاختبار شفهي (لا تدخل المعدل الرسمي).
import React, { useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { allQuestions, shuffle } from '../utils/build';
import { qIndex } from '../utils/qindex';
import { correctText, qTitle, shuffledIndices } from '../utils/exam';
import { Back, Bar, Btn, Card, Chip, H, Row, Txt } from '../components/UI';
import AnswerBlock from '../components/AnswerBlock';
import ExamRun from './ExamRun';

const COUNTS = [5, 10, 20, 30, 0]; // 0 = كل الأسئلة المتاحة
const KINDS = [['all', 'كل أنواع الأسئلة'], ['written', 'الأسئلة الكتابية فقط']];
const LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

// ما يقرؤه ولي الأمر على الطالب بحسب نوع السؤال.
function prompt(q) {
  if (q.type === 'mcq' || q.type === 'def') return { hint: 'اقرأ السؤال والخيارات، واطلب من الطالب أن يحدد الصحيح.', lines: q.options.map((o, i) => `${LETTERS[i]}) ${o}`) };
  if (q.type === 'tf') return { hint: 'قل: صح أم خطأ؟', lines: [] };
  if (q.type === 'tfx') return { hint: 'قل: صح أم خطأ؟ وإن كانت خطأ فما الصواب؟', lines: [] };
  if (q.type === 'fill') return { hint: 'اقرأ الجملة واطلب من الطالب أن يكمل الكلمة الناقصة.', lines: [] };
  if (q.type === 'assemble') return { hint: q.mode === 'words' ? 'اقرأ الكلمات مفرّقة واطلب من الطالب أن ينطق الجملة مرتبة.' : 'اطلب من الطالب أن ينطق الإجابة الصحيحة.', lines: q.pool.map((x) => `• ${x.t}`) };
  if (q.type === 'order') return { hint: 'اطلب من الطالب أن يرتب العناصر الآتية بالترتيب الصحيح.', lines: shuffledIndices(q.items.length, q.id).map((i) => `• ${q.items[i]}`) };
  if (q.type === 'match') return { hint: 'اطلب من الطالب أن يصل كل عنصر بما يناسبه.', lines: ['العناصر:', ...q.pairs.map((p) => `• ${p[0]}`), 'ما يناسبها:', ...shuffledIndices(q.pairs.length, q.id).map((i) => `• ${q.pairs[i][1]}`)] };
  return { hint: 'اقرأ السؤال واطلب من الطالب أن يجيب بصوته.', lines: [] };
}

export default function Oral({ onBack }) {
  const { theme, gradeId } = useApp();
  const idx = qIndex(gradeId);
  const [subject, setSubject] = useState(idx.subjects[0] || '');
  const [keys, setKeys] = useState([]);
  const [count, setCount] = useState(10);
  const [kind, setKind] = useState('all');
  const [qs, setQs] = useState(null);
  const [i, setI] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [answers, setAnswers] = useState({});
  const [phase, setPhase] = useState('setup'); // setup | ask | result | after
  const [round, setRound] = useState(1);
  const t0 = useRef(Date.now());
  const answersRef = useRef({});

  const chapters = idx.chapters.filter((c) => c.subject === subject);
  const pool = allQuestions(gradeId).filter((h) => h.subject === subject && h.q.type !== 'pick'
    && (kind === 'all' || h.q.type === 'self' || h.q.type === 'tfx')
    && (!keys.length || (h.ch && keys.includes(`${h.book.id}:${h.ch.id}`))));
  const toggleKey = (k) => setKeys(keys.includes(k) ? keys.filter((x) => x !== k) : [...keys, k]);
  const n = count === 0 ? pool.length : Math.min(count, pool.length);

  const begin = (list) => {
    setQs(list); setI(0); setReveal(false); setAnswers({}); answersRef.current = {}; t0.current = Date.now(); setPhase('ask');
  };
  const rate = (q, r) => {
    const next = { ...answersRef.current, [q.id]: { oral: true, shown: true, rate: r } };
    answersRef.current = next; setAnswers(next); setReveal(false);
    if (i + 1 >= qs.length) setPhase('result'); else setI(i + 1);
  };

  if (phase === 'result') {
    const exam = { id: `oral-${Date.now().toString(36)}-${round}`, title: `اختبار شفهي: ${subject}`, kind: 'oral', semester: 0, subject, questions: qs };
    return <ExamRun exam={exam} initialAnswers={answers} finishAtOnce elapsedSecs={Math.round((Date.now() - t0.current) / 1000)} onExit={() => setPhase('after')} onOpenChapter={null} onOpenRescue={null} />;
  }
  if (phase === 'after') {
    const missed = qs.filter((q) => (answers[q.id] ? answers[q.id].rate : 0) < 1);
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Txt size={24} weight="800" accessibilityRole="header">ماذا بعد؟</Txt>
        <Card>
          <Txt weight="700">{missed.length ? `لم يُتقن الطالب ${missed.length} من ${qs.length} أسئلة.` : 'أتقن الطالب كل الأسئلة. أحسن.'}</Txt>
          <Txt color={theme.sub}>{missed.length ? 'يمكنك إعادة هذه الأسئلة وحدها في جولة قصيرة.' : 'يمكنك بدء اختبار شفهي جديد.'}</Txt>
        </Card>
        {missed.length ? <Btn title={`أعد الأسئلة التي لم يتقنها (${missed.length})`} onPress={() => { setRound(round + 1); begin(shuffle(missed)); }} /> : null}
        <Btn title="اختبار شفهي جديد" kind={missed.length ? 'outline' : 'primary'} onPress={() => { setQs(null); setPhase('setup'); }} />
        <Btn title="العودة إلى المتابعة الأسرية" kind="outline" onPress={onBack} />
      </ScrollView>
    );
  }
  if (phase === 'setup') {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={onBack} label="رجوع إلى المتابعة الأسرية" />
        <Txt size={26} weight="800" accessibilityRole="header">اختبار شفهي</Txt>
        <Card><Txt color={theme.sub}>أنت تسأل والإجابة النموذجية أمامك، والطالب يجيب بصوته دون كتابة. بعد كل سؤال تقيّم إجابته. تُحفظ النتيجة في سجله.</Txt></Card>
        <H size={17}>المادة</H>
        <Row style={{ flexWrap: 'wrap' }}>{idx.subjects.map((s) => <Chip key={s} label={s} active={subject === s} onPress={() => { setSubject(s); setKeys([]); }} />)}</Row>
        <H size={17}>الأبواب</H>
        <Row style={{ flexWrap: 'wrap' }}>
          <Chip label="كل الأبواب" active={keys.length === 0} onPress={() => setKeys([])} />
          {chapters.map((c) => <Chip key={c.key} label={c.ch.title} active={keys.includes(c.key)} onPress={() => toggleKey(c.key)} />)}
        </Row>
        <H size={17}>نوع الأسئلة</H>
        <Row style={{ flexWrap: 'wrap' }}>{KINDS.map(([k, l]) => <Chip key={k} label={l} active={kind === k} onPress={() => setKind(k)} />)}</Row>
        <H size={17}>عدد الأسئلة</H>
        <Row style={{ flexWrap: 'wrap' }}>{COUNTS.map((c) => <Chip key={c} label={c === 0 ? 'كل المتاح' : String(c)} active={count === c} onPress={() => setCount(c)} />)}</Row>
        <Card style={{ marginTop: 8 }}>
          <Txt weight="700">{pool.length ? `المتاح ${pool.length} سؤالاً. سيضم الاختبار ${n} سؤالاً مختارة عشوائياً.` : 'لا توجد أسئلة بهذه الاختيارات.'}</Txt>
        </Card>
        <Btn title="ابدأ الاختبار الشفهي" disabled={!pool.length} onPress={() => { setRound(1); begin(shuffle(pool).slice(0, n).map((h) => h.q)); }} />
      </ScrollView>
    );
  }
  const q = qs[i]; const pr = prompt(q); const tfTrue = q.type === 'tfx' && q.answer === true;
  const full = q.type === 'tf' || q.type === 'mcq' || q.type === 'def' || q.type === 'fill' || q.type === 'order' || q.type === 'assemble' || tfTrue;
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Txt weight="700">{`سؤال ${i + 1} من ${qs.length}${round > 1 ? ` (الجولة ${round})` : ''}`}</Txt>
      <Bar percent={(i / qs.length) * 100} label="تقدم الاختبار" />
      <Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
        <Txt weight="800">لولي الأمر أو المعلم</Txt>
        <Txt color={theme.sub}>{pr.hint} أبعد الشاشة عن نظر الطالب قبل أن تكشف الإجابة النموذجية.</Txt>
      </Card>
      <Card>
        <Txt size={21} weight="800">{qTitle(q)}</Txt>
        {pr.lines.length ? <View style={{ marginTop: 8 }}>{pr.lines.map((l, k) => <Txt key={k} size={17}>{l}</Txt>)}</View> : null}
      </Card>
      {!reveal ? <Btn title="أظهر الإجابة النموذجية (لولي الأمر)" onPress={() => setReveal(true)} /> : (
        <>
          <Card><AnswerBlock q={q} title="الإجابة النموذجية" text={correctText(q)} /></Card>
          <Txt weight="700" style={{ marginVertical: 6 }}>كيف كانت إجابة الطالب؟</Txt>
          <Btn title={full ? 'أجاب صحيحاً' : 'صحيحة'} onPress={() => rate(q, 1)} />
          {full ? null : <Btn title="ناقصة" kind="outline" onPress={() => rate(q, 0.5)} />}
          <Btn title={full ? 'أجاب خطأ' : 'خاطئة'} kind="outline" onPress={() => rate(q, 0)} />
        </>
      )}
      <Btn title="إنهاء الاختبار الآن" kind="outline" disabled={i === 0 && !answers[q.id] && Object.keys(answers).length === 0} onPress={() => { const done = qs.filter((x) => answersRef.current[x.id]); if (done.length) { setQs(done); setPhase('result'); } }} />
    </ScrollView>
  );
}
