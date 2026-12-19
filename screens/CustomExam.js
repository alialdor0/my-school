// منشئ الاختبار المخصص: المادة، الأبواب، عدد الأسئلة، الصعوبة، المؤقت، ومصدر الأسئلة.
import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { qIndex } from '../utils/qindex';
import { buildCustom, minutesForN } from '../utils/build';
import { Back, Btn, Card, Chip, H, Row, Txt } from '../components/UI';

const COUNTS = [5, 10, 15, 20, 30];
const DIFFS = [['mixed', 'مختلط'], ['easy', 'سهل'], ['medium', 'متوسط'], ['hard', 'صعب']];
const SOURCES = [['all', 'كل الأسئلة'], ['new', 'أسئلة جديدة لم أحلها'], ['wrong', 'أسئلة أخطأت فيها']];

export default function CustomExam({ onBack, onStart }) {
  const { theme, gradeId, progress } = useApp();
  const gp = progress[gradeId] || {};
  const idx = qIndex(gradeId);
  const [subject, setSubject] = useState(idx.subjects[0] || '');
  const [keys, setKeys] = useState([]);
  const [count, setCount] = useState(10);
  const [difficulty, setDifficulty] = useState('mixed');
  const [timer, setTimer] = useState(false);
  const [source, setSource] = useState('all');
  const chapters = idx.chapters.filter((c) => c.subject === subject);
  const built = useMemo(() => buildCustom(gradeId, gp, { subject, chapterKeys: keys, count, difficulty, timer, source }), [gradeId, gp.errors, gp.seen, gp.results, subject, keys, count, difficulty, timer, source]);
  const n = built.exam.questions.length;
  const toggleKey = (k) => setKeys(keys.includes(k) ? keys.filter((x) => x !== k) : [...keys, k]);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={26} weight="800" accessibilityRole="header">اختبار مخصص</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 6 }}>اصنع اختباراً على مقاسك. نتيجته لا تدخل في معدلك الرسمي.</Txt>
      <H size={17}>المادة</H>
      <Row style={{ flexWrap: 'wrap' }}>{idx.subjects.map((s) => <Chip key={s} label={s} active={subject === s} onPress={() => { setSubject(s); setKeys([]); }} />)}</Row>
      <H size={17}>الدروس أو الأبواب</H>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="كل الأبواب" active={keys.length === 0} onPress={() => setKeys([])} />
        {chapters.map((c) => <Chip key={c.key} label={c.ch.title} active={keys.includes(c.key)} onPress={() => toggleKey(c.key)} />)}
      </Row>
      <H size={17}>عدد الأسئلة</H>
      <Row style={{ flexWrap: 'wrap' }}>{COUNTS.map((c) => <Chip key={c} label={String(c)} active={count === c} onPress={() => setCount(c)} />)}</Row>
      <H size={17}>مستوى الصعوبة</H>
      <Row style={{ flexWrap: 'wrap' }}>{DIFFS.map(([k, l]) => <Chip key={k} label={l} active={difficulty === k} onPress={() => setDifficulty(k)} />)}</Row>
      <Txt size={13} color={theme.sub}>تُحدَّد الصعوبة بنوع السؤال: سهل (صح وخطأ واختيار من متعدد)، متوسط (إكمال وترتيب ووصل)، صعب (أسئلة كتابية).</Txt>
      <H size={17}>المؤقت</H>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="بلا مؤقت (مع زر تحقق)" active={!timer} onPress={() => setTimer(false)} />
        <Chip label="مع مؤقت" active={timer} onPress={() => setTimer(true)} />
      </Row>
      <H size={17}>مصدر الأسئلة</H>
      <Row style={{ flexWrap: 'wrap' }}>{SOURCES.map(([k, l]) => <Chip key={k} label={l} active={source === k} onPress={() => setSource(k)} />)}</Row>
      <Card style={{ marginTop: 8 }}>
        <Txt weight="700">{n ? `سيضم الاختبار ${n} سؤالاً${timer ? `، ومدته ${minutesForN(n)} دقيقة` : ''}.` : 'لا توجد أسئلة بهذه الاختيارات.'}</Txt>
        {built.available > n ? <Txt color={theme.sub}>{`المتاح ${built.available} سؤالاً، ويُختار منها عشوائياً.`}</Txt> : null}
        {!n && source === 'wrong' ? <Txt color={theme.sub}>لا توجد أخطاء مفتوحة في هذه المادة.</Txt> : null}
        {!n && source === 'new' ? <Txt color={theme.sub}>حللت كل أسئلة هذه الاختيارات. جرّب «كل الأسئلة».</Txt> : null}
      </Card>
      <Btn title="ابدأ الاختبار" disabled={!n} onPress={() => onStart(built.exam)} />
    </ScrollView>
  );
}
