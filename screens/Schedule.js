import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';
import { Alert, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { PERIODS, SUBJECTS } from '../data/subjects';
import { DAY_NAMES, SCHOOL_DAYS } from '../utils/dates';
import { newId } from '../utils/profiles';
import { qIndex } from '../utils/qindex';
import { BASE, copyWeek, defaultPeriodTimes, hasOwnWeek, itemsFor, nowAndNext, parseHM, toMins, weekChoices, weekKey, weekLabel } from '../utils/schedule';
import { Back, Btn, Card, Chip, Collapsible, Field, H, Row, Section, Txt } from '../components/UI';

export default function Schedule({ onBack, onGoHomework }) {
  const { theme, gradeId, progress, updateProgress } = useApp();
  const gp = progress[gradeId] || {};
  const today = new Date().getDay();
  const [week, setWeek] = useState(BASE);
  const [day, setDay] = useState(SCHOOL_DAYS.includes(today) ? today : 0);
  const [form, setForm] = useState(null);
  const [copyOpen, setCopyOpen] = useState(false);
  const [optOpen, setOptOpen] = useState(false);
  const list = itemsFor(gp, week);
  const times = { ...defaultPeriodTimes(), ...(gp.periodTimes || {}) };
  const homework = (gp.homework || []).filter((h) => !h.done);
  const dayList = list.filter((s) => s.day === day).sort((a, b) => a.period - b.period);
  const live = nowAndNext(itemsFor(gp, weekKey()), new Date());

  // أي تعديل على أسبوع محدد يبدأ بنسخ الجدول الأساسي لذلك الأسبوع إن لم يكن له جدول خاص.
  const save = (next) => {
    if (week === BASE) return updateProgress(gradeId, { schedule: next });
    return updateProgress(gradeId, { scheduleWeeks: { ...(gp.scheduleWeeks || {}), [week]: next } });
  };
  const open = (s) => setForm(s
    ? { id: s.id, period: s.period, subject: s.subject, teacher: s.teacher || '', room: s.room || '', notes: s.notes || '', start: s.start || times[s.period].start, end: s.end || times[s.period].end }
    : { period: 1, subject: '', teacher: '', room: '', notes: '', start: times[1].start, end: times[1].end });
  const set = (p) => setForm({ ...form, ...p });
  const pickPeriod = (p) => set({ period: p, start: times[p].start, end: times[p].end });
  const start = parseHM(form && form.start); const end = parseHM(form && form.end);
  const timeOk = !!start && !!end && toMins(end) > toMins(start);
  const submit = () => {
    const item = { id: form.id || newId(), day, period: form.period, subject: form.subject.trim(), teacher: form.teacher.trim(), room: form.room.trim(), notes: form.notes.trim(), start, end };
    // حصة واحدة لكل رقم في اليوم: الجديدة تحل محل القديمة
    save([...list.filter((s) => s.id !== form.id && !(s.day === day && s.period === form.period)), item]);
    setForm(null);
  };
  const confirmDelete = (s) => Alert.alert('حذف الحصة', 'هل تريد حذف هذه الحصة من الجدول؟', [
    { text: 'إلغاء', style: 'cancel' }, { text: 'حذف', style: 'destructive', onPress: () => save(list.filter((x) => x.id !== s.id)) },
  ]);
  const doCopy = (to) => {
    updateProgress(gradeId, { scheduleWeeks: copyWeek(gp, week, to, newId) });
    setCopyOpen(false); Alert.alert('تم النسخ', `نُسخ جدول «${weekLabel(week)}» إلى «${weekLabel(to)}».`);
  };
  const resetWeek = () => Alert.alert('إعادة الأسبوع', 'سيعود هذا الأسبوع إلى الجدول الأساسي.', [
    { text: 'إلغاء', style: 'cancel' }, { text: 'إعادة', onPress: () => { const w = { ...(gp.scheduleWeeks || {}) }; delete w[week]; updateProgress(gradeId, { scheduleWeeks: w }); } },
  ]);
  const hwFor = (subject) => homework.filter((h) => h.subject === subject).length;

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 8 }}>جدول الحصص</Txt>
      {live.hasTimes ? (
        <Card>
          <Txt weight="700">{live.current ? `الحصة الحالية: ${live.current.subject} حتى ${live.current.end}` : 'لا توجد حصة جارية الآن.'}</Txt>
          <Txt color={theme.sub}>{live.next ? `القادمة: ${live.next.subject} الساعة ${live.next.start}` : 'لا توجد حصص قادمة اليوم.'}</Txt>
        </Card>
      ) : null}
      <H size={17}>الأسبوع</H>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="الجدول الأساسي" active={week === BASE} onPress={() => { setWeek(BASE); setForm(null); }} />
        {weekChoices().map((k) => <Chip key={k} label={`${weekLabel(k)}${hasOwnWeek(gp, k) ? ' ●' : ''}`} active={week === k} onPress={() => { setWeek(k); setForm(null); }} />)}
      </Row>
      <Txt size={13} color={theme.sub}>{week === BASE ? 'الجدول الأساسي يتكرر كل أسبوع.' : hasOwnWeek(gp, week) ? 'لهذا الأسبوع جدول خاص.' : 'هذا الأسبوع يتبع الجدول الأساسي. أي تعديل هنا يصنع له جدولاً خاصاً.'}</Txt>
      <H size={17}>اليوم</H>
      <Row style={{ flexWrap: 'wrap' }}>{SCHOOL_DAYS.map((d) => <Chip key={d} label={DAY_NAMES[d]} active={day === d} onPress={() => { setDay(d); setForm(null); }} />)}</Row>

      {dayList.length === 0 ? <EmptyState state="sleep" message={`لا توجد حصص يوم ${DAY_NAMES[day]} بعد.`} /> : dayList.map((s) => (
        <Card key={s.id}>
          <Txt weight="700" size={18}>{`الحصة ${s.period}: ${s.subject}`}</Txt>
          {s.start && s.end ? <Txt color={theme.sub}>{`من ${s.start} إلى ${s.end}`}</Txt> : null}
          {s.teacher ? <Txt color={theme.sub}>{`المدرّس: ${s.teacher}`}</Txt> : null}
          {s.room ? <Txt color={theme.sub}>{`المكان: ${s.room}`}</Txt> : null}
          {s.notes ? <Txt color={theme.sub}>{`ملاحظات: ${s.notes}`}</Txt> : null}
          {hwFor(s.subject) ? <Txt color={theme.primary} weight="700">{`لديك ${hwFor(s.subject)} من الواجبات القادمة لهذه المادة`}</Txt> : null}
          <Row style={{ marginTop: 6, flexWrap: 'wrap' }}>
            <Chip label="تعديل" onPress={() => open(s)} />
            {hwFor(s.subject) && onGoHomework ? <Chip label="افتح الواجبات" onPress={onGoHomework} /> : null}
            <Chip label="حذف" onPress={() => confirmDelete(s)} />
          </Row>
        </Card>
      ))}

      {form ? (
        <Card>
          <Txt weight="700" style={{ marginBottom: 8 }}>{`${form.id ? 'تعديل' : 'إضافة'} حصة يوم ${DAY_NAMES[day]}`}</Txt>
          <Row style={{ flexWrap: 'wrap' }}>{PERIODS.map((p) => <Chip key={p} label={`الحصة ${p}`} active={form.period === p} onPress={() => pickPeriod(p)} />)}</Row>
          <Field label="المادة" value={form.subject} onChangeText={(v) => set({ subject: v })} placeholder="اكتب أو اختر من الأسفل" />
          <Row style={{ flexWrap: 'wrap' }}>{[...new Set([...qIndex(gradeId).subjects, ...SUBJECTS])].map((s) => <Chip key={s} label={s} active={form.subject === s} onPress={() => set({ subject: s })} />)}</Row>
          <Row>
            <View style={{ flex: 1, marginLeft: 8 }}><Field label="وقت البداية" value={form.start} onChangeText={(v) => set({ start: v })} keyboardType="numbers-and-punctuation" placeholder="08:00" /></View>
            <View style={{ flex: 1 }}><Field label="وقت النهاية" value={form.end} onChangeText={(v) => set({ end: v })} keyboardType="numbers-and-punctuation" placeholder="08:45" /></View>
          </Row>
          {!timeOk ? <Txt color={theme.danger} size={14}>اكتب الوقت بصيغة ساعة:دقيقة مثل 08:00، ويجب أن تنتهي الحصة بعد بدايتها.</Txt> : null}
          <Field label="اسم المدرّس (اختياري)" value={form.teacher} onChangeText={(v) => set({ teacher: v })} />
          <Field label="المكان أو القاعة (اختياري)" value={form.room} onChangeText={(v) => set({ room: v })} />
          <Field label="ملاحظات (اختياري)" value={form.notes} onChangeText={(v) => set({ notes: v })} multiline />
          <Btn title="حفظ" disabled={!form.subject.trim() || !timeOk} onPress={submit} />
          <Btn title="إلغاء" kind="outline" onPress={() => setForm(null)} />
        </Card>
      ) : <Btn title="إضافة حصة" onPress={() => open(null)} />}

      <Collapsible title="خيارات الأسبوع" icon="🗂️" sub="نسخ هذا الجدول أو إعادته إلى الجدول الأساسي" open={optOpen} onToggle={() => setOptOpen(!optOpen)}>
        {list.length ? (
          copyOpen ? (
            <Card>
              <Txt weight="700">{`انسخ «${weekLabel(week)}» إلى:`}</Txt>
              <Row style={{ flexWrap: 'wrap', marginTop: 6 }}>{weekChoices().filter((k) => k !== week).map((k) => <Chip key={k} label={weekLabel(k)} onPress={() => doCopy(k)} />)}</Row>
              <Btn title="إلغاء" kind="outline" onPress={() => setCopyOpen(false)} />
            </Card>
          ) : <Btn title="نسخ هذا الجدول إلى أسبوع آخر" kind="outline" onPress={() => setCopyOpen(true)} />
        ) : <Card><Txt color={theme.sub}>أضف حصصاً أولاً لتتمكن من نسخ الجدول.</Txt></Card>}
        {week !== BASE && hasOwnWeek(gp, week) ? <Btn title="إعادة هذا الأسبوع إلى الجدول الأساسي" kind="outline" onPress={resetWeek} /> : null}
      </Collapsible>
    </ScrollView>
  );
}
