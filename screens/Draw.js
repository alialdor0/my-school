// الرسم والكتابة اليدوية داخل المفكرة: رسم المعادلات والمخططات بالإصبع، وحفظه مع وصف نصي لقارئ الشاشة.
import React, { useState } from 'react';
import { Alert, ScrollView, View, useWindowDimensions } from 'react-native';
import { useApp } from '../context/AppContext';
import { equippedValue } from '../data/store';
import { qIndex } from '../utils/qindex';
import { mergeNotes } from '../utils/notes';
import DrawPad, { MAX_SEGMENTS, countSegments } from '../components/DrawPad';
import { Back, Btn, Card, Chip, Field, H, Row, Txt } from '../components/UI';

const COLORS = [['#111111', 'أسود'], ['#1D4ED8', 'أزرق'], ['#B91C1C', 'أحمر'], ['#15803D', 'أخضر']];

export default function Draw({ onBack, existing }) {
  const { theme, gradeId, progress, updateProgress, inv } = useApp();
  const notes = (progress[gradeId] && progress[gradeId].notes) || [];
  const { width } = useWindowDimensions();
  const W = Math.round(width - 40); const H_ = Math.round(W * 0.75);
  const pen = equippedValue(inv, 'pen', null);
  const [strokes, setStrokes] = useState(existing ? existing.strokes : []);
  const [color, setColor] = useState(pen || COLORS[0][0]);
  const [thick, setThick] = useState(3);
  const [title, setTitle] = useState(existing ? existing.title : '');
  const [alt, setAlt] = useState(existing ? existing.alt || '' : '');
  const [subject, setSubject] = useState(existing ? existing.subject || '' : '');
  const subjects = qIndex(gradeId).subjects;
  const full = countSegments(strokes) >= MAX_SEGMENTS;

  const save = () => {
    if (existing) updateProgress(gradeId, { notes: notes.map((n) => (n.id === existing.id ? { ...n, title: title.trim(), alt: alt.trim(), subject, strokes } : n)) });
    else updateProgress(gradeId, { notes: mergeNotes(notes, [{ kind: 'draw', title: title.trim(), body: '', alt: alt.trim(), subject, strokes }]) });
    onBack();
  };
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled" scrollEnabled>
      <Back onPress={onBack} label="رجوع إلى مفكرتي" />
      <Txt size={24} weight="800" accessibilityRole="header">{existing ? 'تعديل الرسم' : 'رسم جديد'}</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>ارسم بإصبعك. اكتب وصفاً للرسم ليُقرأ لقارئ الشاشة.</Txt>
      <Field label="عنوان الرسم" value={title} onChangeText={setTitle} />
      <View accessible accessibilityLabel="لوحة الرسم. للرسم بإصبعك، وتحتاج الرؤية." importantForAccessibility="yes" style={{ alignItems: 'center', marginBottom: 8 }}>
        <DrawPad strokes={strokes} onChange={setStrokes} color={color} thickness={thick} width={W} height={H_} />
      </View>
      {full ? <Txt color={theme.danger}>وصلت إلى أقصى حجم للرسم. احفظه أو امسح جزءاً.</Txt> : null}
      <Row style={{ flexWrap: 'wrap' }}>
        {COLORS.map(([c, l]) => <Chip key={c} label={l} active={color === c} onPress={() => setColor(c)} />)}
        {pen && !COLORS.some(([c]) => c === pen) ? <Chip label="قلمي" active={color === pen} onPress={() => setColor(pen)} /> : null}
      </Row>
      <Row style={{ flexWrap: 'wrap' }}>
        {[[2, 'رفيع'], [3, 'عادي'], [6, 'سميك']].map(([t, l]) => <Chip key={t} label={l} active={thick === t} onPress={() => setThick(t)} />)}
        <Chip label="تراجع" onPress={() => setStrokes(strokes.slice(0, -1))} />
        <Chip label="مسح الكل" onPress={() => Alert.alert('مسح الرسم', 'هل تريد مسح الرسم كله؟', [{ text: 'إلغاء', style: 'cancel' }, { text: 'مسح', style: 'destructive', onPress: () => setStrokes([]) }])} />
      </Row>
      <H size={17}>المادة (اختياري)</H>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="بلا مادة" active={!subject} onPress={() => setSubject('')} />
        {subjects.map((s) => <Chip key={s} label={s} active={subject === s} onPress={() => setSubject(s)} />)}
      </Row>
      <Field label="وصف الرسم لقارئ الشاشة (مهم)" value={alt} onChangeText={setAlt} multiline placeholder="مثال: مثلث قائم، أضلاعه 3 و4 و5" />
      <Btn title="حفظ الرسم في مفكرتي" disabled={!title.trim() || strokes.length === 0} onPress={save} />
    </ScrollView>
  );
}
