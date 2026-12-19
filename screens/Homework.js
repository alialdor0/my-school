import React, { useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/subjects';
import { dueLabel, dueOptions, daysUntil } from '../utils/dates';
import { newId } from '../utils/profiles';
import { qIndex } from '../utils/qindex';
import { Back, Bar, Btn, Card, Chip, Empty, Field, Row, Section, Txt } from '../components/UI';

const PRIO = [['normal', 'عادي'], ['important', 'مهم'], ['urgent', 'عاجل']];
const PRIO_TEXT = { normal: '', important: 'مهم', urgent: 'عاجل' };

export default function Homework({ onBack, remStatus }) {
  const { theme, gradeId, progress, updateProgress } = useApp();
  const list = (progress[gradeId] && progress[gradeId].homework) || [];
  const idx = qIndex(gradeId);
  const [form, setForm] = useState(null); // null | { id?, kind, subject, title, due, prio, note, chapterKey }
  const save = (next) => updateProgress(gradeId, { homework: next });

  const open = (h) => setForm(h
    ? { id: h.id, kind: h.kind, subject: h.subject, title: h.title, due: h.due, prio: h.prio || 'normal', note: h.note || '', chapterKey: h.chapterKey || null }
    : { kind: 'homework', subject: '', title: '', due: dueOptions()[1].value, prio: 'normal', note: '', chapterKey: null });
  const set = (p) => setForm({ ...form, ...p });
  const submit = () => {
    const base = { kind: form.kind, subject: form.subject.trim(), title: form.title.trim(), due: form.due, prio: form.prio, note: form.note.trim(), chapterKey: form.chapterKey };
    if (form.id) save(list.map((x) => (x.id === form.id ? { ...x, ...base } : x)));
    else save([...list, { id: newId(), ...base, done: false, created: new Date().toISOString() }]);
    setForm(null);
  };
  const confirmDelete = (h) => Alert.alert('حذف', 'هل تريد حذف هذا العنصر؟', [
    { text: 'إلغاء', style: 'cancel' }, { text: 'حذف', style: 'destructive', onPress: () => save(list.filter((x) => x.id !== h.id)) },
  ]);

  const pending = list.filter((h) => !h.done).sort((a, b) => a.due.localeCompare(b.due));
  const late = pending.filter((h) => daysUntil(h.due) < 0);
  const urgent = pending.filter((h) => daysUntil(h.due) >= 0 && (daysUntil(h.due) <= 1 || h.prio === 'urgent'));
  const rest = pending.filter((h) => !late.includes(h) && !urgent.includes(h));
  const done = list.filter((h) => h.done).sort((a, b) => b.due.localeCompare(a.due)).slice(0, 10);
  const hw = list.filter((h) => h.kind !== 'exam');
  const hwDone = hw.filter((h) => h.done).length;
  const pct = hw.length ? Math.round((hwDone / hw.length) * 100) : 0;

  const Item = ({ h }) => {
    const isLate = !h.done && daysUntil(h.due) < 0;
    const ch = h.chapterKey ? idx.chapters.find((c) => c.key === h.chapterKey) : null;
    return (
      <Card style={isLate ? { borderColor: theme.danger, borderWidth: 2 } : null}>
        <Txt color={theme.sub} size={13}>{`${h.kind === 'exam' ? 'اختبار' : 'واجب'}${PRIO_TEXT[h.prio] ? `، ${PRIO_TEXT[h.prio]}` : ''}`}</Txt>
        <Txt weight="700" size={18}>{`${h.subject}: ${h.title}`}</Txt>
        <Txt color={isLate ? theme.danger : theme.sub} weight={isLate ? '700' : '400'} style={{ marginVertical: 4 }}>{h.done ? 'تم' : dueLabel(h.due)}</Txt>
        {ch ? <Txt color={theme.sub}>{`الدرس: ${ch.ch.title}`}</Txt> : null}
        {h.note ? <Txt color={theme.sub}>{`ملاحظة: ${h.note}`}</Txt> : null}
        <Row style={{ flexWrap: 'wrap' }}>
          <Chip label={h.done ? 'إعادة فتحه' : 'تم إنجازه'} active={!h.done} onPress={() => save(list.map((x) => (x.id === h.id ? { ...x, done: !x.done } : x)))} />
          <Chip label="تعديل" onPress={() => open(h)} />
          <Chip label="حذف" onPress={() => confirmDelete(h)} />
        </Row>
      </Card>
    );
  };
  const Group = ({ title, icon, items }) => (items.length ? <Section icon={icon} title={`${title} (${items.length})`}>{items.map((h) => <Item key={h.id} h={h} />)}</Section> : null);

  const chapters = idx.chapters.filter((c) => !form || !form.subject || c.subject === form.subject);
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>الواجبات والاختبارات</Txt>
      {remStatus === 'denied' ? <Card><Txt color={theme.danger}>الإشعارات مغلقة من إعدادات الجهاز، فلن تصلك التذكيرات. افتح إعدادات الجهاز ثم التطبيق وفعّل الإشعارات.</Txt></Card> : null}
      {hw.length ? <Card><Txt weight="700">{`أنجزت ${hwDone} من ${hw.length} واجبات`}</Txt><Bar percent={pct} label="نسبة إنجاز الواجبات" /></Card> : null}
      {form ? (
        <Card>
          <Txt weight="800" size={18} style={{ marginBottom: 8 }}>{form.id ? 'تعديل' : 'إضافة'}</Txt>
          <Row>
            <Chip label="واجب" active={form.kind === 'homework'} onPress={() => set({ kind: 'homework' })} />
            <Chip label="اختبار" active={form.kind === 'exam'} onPress={() => set({ kind: 'exam' })} />
          </Row>
          <Field label="المادة" value={form.subject} onChangeText={(v) => set({ subject: v, chapterKey: null })} placeholder="اكتب أو اختر من الأسفل" />
          <Row style={{ flexWrap: 'wrap' }}>{[...new Set([...idx.subjects, ...SUBJECTS])].map((s) => <Chip key={s} label={s} active={form.subject === s} onPress={() => set({ subject: s, chapterKey: null })} />)}</Row>
          <Field label={form.kind === 'exam' ? 'موضوع الاختبار' : 'عنوان الواجب'} value={form.title} onChangeText={(v) => set({ title: v })} />
          <Txt weight="700" style={{ marginBottom: 8 }}>{form.kind === 'exam' ? 'موعد الاختبار' : 'موعد التسليم'}</Txt>
          <Row style={{ flexWrap: 'wrap' }}>{dueOptions(new Date(), form.due).map((o) => <Chip key={o.value} label={o.label} active={form.due === o.value} onPress={() => set({ due: o.value })} />)}</Row>
          <Txt weight="700" style={{ marginBottom: 8 }}>الأولوية</Txt>
          <Row>{PRIO.map(([k, l]) => <Chip key={k} label={l} active={form.prio === k} onPress={() => set({ prio: k })} />)}</Row>
          {idx.chapters.length ? (
            <View>
              <Txt weight="700" style={{ marginBottom: 8 }}>ربط بدرس (اختياري)</Txt>
              <Row style={{ flexWrap: 'wrap' }}>
                <Chip label="بلا ربط" active={!form.chapterKey} onPress={() => set({ chapterKey: null })} />
                {chapters.slice(0, 40).map((c) => <Chip key={c.key} label={c.ch.title} active={form.chapterKey === c.key} onPress={() => set({ chapterKey: c.key, subject: form.subject || c.subject })} />)}
              </Row>
            </View>
          ) : null}
          <Field label="ملاحظة (اختياري)" value={form.note} onChangeText={(v) => set({ note: v })} multiline />
          <Btn title="حفظ" disabled={!form.subject.trim() || !form.title.trim()} onPress={submit} />
          <Btn title="إلغاء" kind="outline" onPress={() => setForm(null)} />
        </Card>
      ) : <Btn title="إضافة واجب أو اختبار" onPress={() => open(null)} />}
      {pending.length === 0 ? <Empty icon="🌿" text="لا توجد واجبات قادمة" sub="استمتع بوقتك أو راجع درساً." /> : null}
      <Group icon="⏰" title="متأخرة" items={late} />
      <Group icon="🔥" title="عاجلة" items={urgent} />
      <Group icon="🗓️" title="قادمة" items={rest} />
      <Group icon="✅" title="المنجزة" items={done} />
    </ScrollView>
  );
}
