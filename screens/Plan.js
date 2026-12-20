// خطة المذاكرة الأسبوعية: مهام لكل يوم، يضيفها الطالب ويؤشر عليها عند إنجازها.
import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';
import { Alert, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { qIndex } from '../utils/qindex';
import { DAY_NAMES } from '../utils/dates';
import { newId } from '../utils/profiles';
import { Back, Bar, Btn, Card, Chip, Field, H, Row, Txt } from '../components/UI';

export default function Plan({ onBack }) {
  const { theme, gradeId, progress, updateProgress } = useApp();
  const plan = (progress[gradeId] && progress[gradeId].plan) || [];
  const idx = qIndex(gradeId);
  const [day, setDay] = useState(new Date().getDay());
  const [text, setText] = useState('');
  const [subject, setSubject] = useState('');
  const save = (next) => updateProgress(gradeId, { plan: next });
  const list = plan.filter((p) => p.day === day);
  const doneN = list.filter((p) => p.done).length;
  const add = () => { save([...plan, { id: newId(), day, subject, text: text.trim(), done: false }]); setText(''); };
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Back onPress={onBack} label="رجوع إلى مفكرتي" />
      <Txt size={26} weight="800" accessibilityRole="header">خطة المذاكرة</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>اكتب ما تريد إنجازه في كل يوم.</Txt>
      <Row style={{ flexWrap: 'wrap' }}>{DAY_NAMES.map((n, d) => <Chip key={d} label={d === new Date().getDay() ? `${n} (اليوم)` : n} active={day === d} onPress={() => setDay(d)} />)}</Row>
      {list.length ? <Card><Txt weight="700">{`أنجزت ${doneN} من ${list.length} مهام`}</Txt><Bar percent={(doneN / list.length) * 100} label="إنجاز مهام اليوم" /></Card> : null}
      {list.length === 0 ? <EmptyState state="sleep" message="لا توجد مهام في هذا اليوم. استمتع بوقتك، أو أضف مهمة جديدة." /> : list.map((p) => (
        <Card key={p.id}>
          <Txt weight="700" size={17}>{`${p.done ? '✓ ' : ''}${p.text}`}</Txt>
          {p.subject ? <Txt color={theme.sub}>{p.subject}</Txt> : null}
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label={p.done ? 'إعادة فتحها' : 'تمت'} active={!p.done} onPress={() => save(plan.map((x) => (x.id === p.id ? { ...x, done: !x.done } : x)))} />
            <Chip label="حذف" onPress={() => Alert.alert('حذف', 'هل تريد حذف هذه المهمة؟', [{ text: 'إلغاء', style: 'cancel' }, { text: 'حذف', style: 'destructive', onPress: () => save(plan.filter((x) => x.id !== p.id)) }])} />
          </Row>
        </Card>
      ))}
      <H>إضافة مهمة ليوم {DAY_NAMES[day]}</H>
      <Field label="المهمة" value={text} onChangeText={setText} placeholder="مثال: أقرأ باب الحركة وأحل 5 أسئلة" />
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="بلا مادة" active={!subject} onPress={() => setSubject('')} />
        {idx.subjects.map((s) => <Chip key={s} label={s} active={subject === s} onPress={() => setSubject(s)} />)}
      </Row>
      <Btn title="أضف إلى الخطة" disabled={!text.trim()} onPress={add} />
    </ScrollView>
  );
}
