// مختبر الأفكار: يكتب الطالب أي سؤال أو فكرة ثم يصنفها: درس، سؤال، مشروع، مراجعة، فكرة إبداعية.
import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';
import { Alert, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { IDEA_CATS, ideaCatName, mergeNotes } from '../utils/notes';
import { Back, Btn, Card, Chip, Field, H, Row, Txt } from '../components/UI';

export default function Ideas({ onBack }) {
  const { theme, gradeId, progress, updateProgress } = useApp();
  const notes = (progress[gradeId] && progress[gradeId].notes) || [];
  const ideas = notes.filter((n) => n.kind === 'idea');
  const [text, setText] = useState('');
  const [cat, setCat] = useState('question');
  const [filter, setFilter] = useState('all');
  const save = (next) => updateProgress(gradeId, { notes: next });
  const patch = (id, p) => save(notes.map((n) => (n.id === id ? { ...n, ...p } : n)));
  const shown = ideas.filter((n) => filter === 'all' || n.cat === filter).sort((a, b) => String(b.created).localeCompare(String(a.created)));

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Back onPress={onBack} label="رجوع إلى مفكرتي" />
      <Txt size={26} weight="800" accessibilityRole="header">مختبر الأفكار</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>اكتب أي سؤال أو فكرة تخطر لك، ثم صنّفها لتعود إليها.</Txt>
      <Card>
        <Field label="فكرتك أو سؤالك" value={text} onChangeText={setText} multiline />
        <Txt weight="700" style={{ marginBottom: 8 }}>التصنيف</Txt>
        <Row style={{ flexWrap: 'wrap' }}>{IDEA_CATS.map(([k, l]) => <Chip key={k} label={l} active={cat === k} onPress={() => setCat(k)} />)}</Row>
        <Btn title="أضف إلى المختبر" disabled={!text.trim()} onPress={() => { save(mergeNotes(notes, [{ kind: 'idea', cat, title: text.trim().slice(0, 60), body: text.trim() }])); setText(''); }} />
      </Card>
      <H size={17}>التصفية</H>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label={`الكل (${ideas.length})`} active={filter === 'all'} onPress={() => setFilter('all')} />
        {IDEA_CATS.map(([k, l]) => <Chip key={k} label={`${l} (${ideas.filter((n) => n.cat === k).length})`} active={filter === k} onPress={() => setFilter(k)} />)}
      </Row>
      {shown.length === 0 ? <EmptyState state="idea" message={ideas.length ? 'لا توجد أفكار في هذا التصنيف.' : 'المختبر فارغ. اكتب أول فكرة لك!'} /> : shown.map((n) => (
        <Card key={n.id}>
          <Txt color={theme.sub} size={13}>{ideaCatName(n.cat)}</Txt>
          <Txt style={{ marginTop: 4 }}>{n.body}</Txt>
          <Txt size={13} color={theme.sub} style={{ marginTop: 6 }}>انقلها إلى تصنيف آخر:</Txt>
          <Row style={{ flexWrap: 'wrap' }}>{IDEA_CATS.filter(([k]) => k !== n.cat).map(([k, l]) => <Chip key={k} label={l} onPress={() => patch(n.id, { cat: k })} />)}</Row>
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label={n.task && !n.task.done ? 'مهمة مراجعة قائمة' : 'حوّلها إلى مهمة مراجعة'} active={!!(n.task && !n.task.done)} onPress={() => patch(n.id, { task: n.task && !n.task.done ? null : { done: false } })} />
            <Chip label="حذف" onPress={() => Alert.alert('حذف', 'هل تريد حذف هذه الفكرة؟', [{ text: 'إلغاء', style: 'cancel' }, { text: 'حذف', style: 'destructive', onPress: () => save(notes.filter((x) => x.id !== n.id)) }])} />
          </Row>
        </Card>
      ))}
    </ScrollView>
  );
}
