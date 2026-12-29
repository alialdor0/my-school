import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Share, View, useWindowDimensions } from 'react-native';
import { useApp } from '../context/AppContext';
import { equippedValue } from '../data/store';
import { qIndex } from '../utils/qindex';
import { KIND, LEVEL, ideaCatName, matches, mergeNotes, notesHtml, notesText, sortNotes } from '../utils/notes';
import { Strokes } from '../components/DrawPad';
import { ActionGrid, Btn, Card, Chip, Empty, Field, Row, Section, Txt, readableOn } from '../components/UI';
import Draw from './Draw';
import Ideas from './Ideas';
import CardsReview from './CardsReview';
import Plan from './Plan';
import Diary from './Diary';
import { styleOf } from '../data/subjectStyle';
import { dueCards, dueInfo } from '../utils/srs';

const FILTERS = [['all', 'الكل'], ['l0', 'جديدة'], ['l1', 'قيد التعلم'], ['l2', 'متقنة'], ['fav', 'المفضلة'], ['pin', 'المثبتة'], ['need', 'أحتاج أن أفهم'], ['card', 'بطاقات'], ['draw', 'رسوم'], ['task', 'مهام مراجعة']];
const NEW_KINDS = [['note', 'ملاحظة'], ['card', 'بطاقة سؤال وجواب'], ['need', 'أحتاج أن أفهم']];

export default function Notebook({ onOpenChapter, intent, onIntentDone }) {
  const { theme, user, gradeId, progress, updateProgress, inv } = useApp();
  const notes = (progress[gradeId] && progress[gradeId].notes) || [];
  const idx = qIndex(gradeId);
  const { width } = useWindowDimensions();
  const [view, setView] = useState('list'); // list | ideas | draw
  const [editDraw, setEditDraw] = useState(null);
  const [filter, setFilter] = useState('all');
  const [subj, setSubj] = useState('all');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(null); // { id?, kind, title, body, subject, link }
  const [quiz, setQuiz] = useState(null); // { queue, i, shown }
  const [msg, setMsg] = useState(false);
  useEffect(() => { if (intent === 'review' || intent === 'plan') { setView(intent); if (onIntentDone) onIntentDone(); } }, [intent]);
  const save = (next) => updateProgress(gradeId, { notes: next });
  const patch = (id, p) => save(notes.map((n) => (n.id === id ? { ...n, ...p } : n)));
  const cover = equippedValue(inv, 'cover', theme.primary);
  const ink = equippedValue(inv, 'pen', theme.text);

  if (view === 'review') return <CardsReview onBack={() => setView('list')} onOpenChapter={onOpenChapter} />;
  if (view === 'plan') return <Plan onBack={() => setView('list')} />;
  if (view === 'diary') return <Diary onBack={() => setView('list')} />;
  if (view === 'ideas') return <Ideas onBack={() => setView('list')} />;
  if (view === 'draw') return <Draw existing={editDraw} onBack={() => { setView('list'); setEditDraw(null); }} />;

  const subjects = [...new Set(notes.map((n) => n.subject).filter(Boolean))];
  const test = (n) => {
    if (filter === 'all') return true;
    if (filter === 'fav') return n.fav;
    if (filter === 'pin') return n.pin;
    if (filter === 'task') return n.task && !n.task.done;
    if (filter === 'need' || filter === 'card' || filter === 'draw') return n.kind === filter;
    return filter === `l${n.level}`;
  };
  const shown = sortNotes(notes.filter((n) => test(n) && (subj === 'all' || n.subject === subj) && matches(n, search)));

  // الاختبار السريع على ما لم يُتقن بعد
  if (quiz) {
    const done = quiz.i >= quiz.queue.length;
    const n = !done && notes.find((x) => x.id === quiz.queue[quiz.i]);
    const next = (level) => { if (n) patch(n.id, { level }); setQuiz({ ...quiz, i: quiz.i + 1, shown: false }); };
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Txt size={24} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>اختبر نفسي</Txt>
        {done || !n ? (
          <Card><Txt size={18} weight="700">انتهى الاختبار السريع.</Txt></Card>
        ) : (
          <Card>
            <Txt color={theme.sub}>{`${quiz.i + 1} من ${quiz.queue.length}`}</Txt>
            <Txt size={20} weight="700" color={ink} style={{ marginVertical: 10 }}>{n.title}</Txt>
            {quiz.shown ? <Txt size={17}>{n.body}</Txt> : null}
          </Card>
        )}
        {!done && n && !quiz.shown ? <Btn title="أظهر الجواب" onPress={() => setQuiz({ ...quiz, shown: true })} /> : null}
        {!done && n && quiz.shown ? (
          <Row>
            <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title="عرفتها" onPress={() => next(Math.min(2, n.level + 1))} /></View>
            <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title="لم أعرفها" kind="outline" onPress={() => next(0)} /></View>
          </Row>
        ) : null}
        <Btn title={done || !n ? 'العودة إلى مفكرتي' : 'إنهاء'} kind="outline" onPress={() => setQuiz(null)} />
      </ScrollView>
    );
  }

  const openForm = (n, kind) => setForm(n ? { id: n.id, kind: n.kind, title: n.title, body: n.body, subject: n.subject || '', link: n.link || null } : { kind: kind || 'note', title: '', body: '', subject: '', link: null });
  const setF = (p) => setForm({ ...form, ...p });
  const submit = () => {
    const base = { title: form.title.trim(), body: form.body.trim(), subject: form.subject || undefined, link: form.link || undefined };
    if (form.id) patch(form.id, base);
    else save(mergeNotes(notes, [{ kind: form.kind, ...base }]));
    setForm(null); setMsg(true); setTimeout(() => setMsg(false), 6000);
  };
  const doShare = async () => {
    try { await Share.share({ message: notesText(shown), title: 'مفكرتي' }); } catch (e) { Alert.alert('تعذرت المشاركة', 'حاول مرة أخرى.'); }
  };
  const doPdf = async () => {
    try {
      const Print = require('expo-print'); const Sharing = require('expo-sharing');
      const { uri } = await Print.printToFileAsync({ html: notesHtml(shown, user.name) });
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'مفكرتي' });
      else Alert.alert('تعذر المشاركة', 'المشاركة غير متاحة على هذا الجهاز.');
    } catch (e) { Alert.alert('تعذر إنشاء الملف', 'حاول مرة أخرى.'); }
  };
  const lessonChoices = idx.chapters.filter((c) => !form || !form.subject || c.subject === form.subject);
  const dueNow = dueCards(notes).length;
  const cardList = notes.filter((n) => n.kind === 'card'); const cardTotal = cardList.length; const cardMastered = cardList.filter((n) => (n.srs && n.srs.box >= 3) || n.level === 2).length;
  const thumbW = Math.round(width - 72);

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 96 }} keyboardShouldPersistTaps="handled">
      <View style={{ backgroundColor: cover, borderRadius: 14, padding: 18, marginBottom: 14 }}>
        <Txt size={26} weight="800" color={readableOn(cover)} accessibilityRole="header">مفكرتي</Txt>
        <Txt color={readableOn(cover)}>{`${notes.length} ملاحظة${cardTotal ? `، أتقنت ${cardMastered} من ${cardTotal} بطاقة` : ''}`}</Txt>
      </View>
      {msg ? <Card style={{ borderColor: theme.primary }}><View accessible accessibilityLiveRegion="polite"><Txt weight="700" color={theme.primary}>حُفظت. أنت لا تحفظ فقط، بل تبني فهمك بنفسك.</Txt></View></Card> : null}
      <Field label="ابحث في ملاحظاتك" value={search} onChangeText={setSearch} placeholder="كلمة من العنوان أو النص" />
      <Row style={{ flexWrap: 'wrap' }}>{FILTERS.map(([id, l]) => <Chip key={id} label={l} active={filter === id} onPress={() => setFilter(id)} />)}</Row>
      {subjects.length ? (
        <View>
          <Txt weight="700" style={{ marginVertical: 4 }}>حسب المادة</Txt>
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label="كل المواد" active={subj === 'all'} onPress={() => setSubj('all')} />
            {subjects.map((s) => <Chip key={s} label={s} active={subj === s} onPress={() => setSubj(s)} />)}
          </Row>
        </View>
      ) : null}

      {form ? (
        <Card>
          {!form.id ? <Row style={{ flexWrap: 'wrap' }}>{NEW_KINDS.map(([k, l]) => <Chip key={k} label={l} active={form.kind === k} onPress={() => setF({ kind: k })} />)}</Row> : <Txt color={theme.sub}>{KIND[form.kind]}</Txt>}
          {!form.id && form.kind === 'note' ? (
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label="قالب: ملخص" onPress={() => setF({ body: 'الفكرة الرئيسية:\n\nأهم النقاط:\n١) \n٢) \n٣) \n\nمثال:\n\nسؤال لدي:' })} />
              <Chip label="قالب: خريطة ذهنية" onPress={() => setF({ body: 'الموضوع في الوسط:\n\nالفرع الأول:\n  - \nالفرع الثاني:\n  - \nالفرع الثالث:\n  - \n\nالعلاقات بين الفروع:' })} />
            </Row>
          ) : null}
          <Field label={form.kind === 'card' ? 'السؤال' : form.kind === 'need' ? 'ما الذي تحتاج أن تفهمه؟' : 'العنوان'} value={form.title} onChangeText={(v) => setF({ title: v })} />
          <Field label={form.kind === 'card' ? 'الجواب' : 'الملاحظة'} value={form.body} onChangeText={(v) => setF({ body: v })} multiline />
          <Txt weight="700" style={{ marginBottom: 8 }}>المادة (اختياري)</Txt>
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label="بلا مادة" active={!form.subject} onPress={() => setF({ subject: '', link: null })} />
            {idx.subjects.map((s) => <Chip key={s} label={s} active={form.subject === s} onPress={() => setF({ subject: s, link: null })} />)}
          </Row>
          {form.subject ? (
            <View>
              <Txt weight="700" style={{ marginBottom: 8 }}>ربط بدرس (اختياري)</Txt>
              <Row style={{ flexWrap: 'wrap' }}>
                <Chip label="بلا ربط" active={!form.link} onPress={() => setF({ link: null })} />
                {lessonChoices.map((c) => <Chip key={c.key} label={c.ch.title} active={!!form.link && form.link.bookId === c.book.id && form.link.chapterId === c.ch.id} onPress={() => setF({ link: { bookId: c.book.id, chapterId: c.ch.id, label: c.ch.title } })} />)}
              </Row>
            </View>
          ) : null}
          <Btn title="حفظ" disabled={!form.title.trim() || !form.body.trim()} onPress={submit} />
          <Btn title="إلغاء" kind="outline" onPress={() => setForm(null)} />
        </Card>
      ) : (
        <>
          <ActionGrid items={[
            { icon: '➕', label: 'ملاحظة أو بطاقة', hint: 'اكتب جديداً', primary: true, onPress: () => openForm(null) },
            { icon: '🃏', label: 'بطاقات اليوم', hint: dueNow ? `${dueNow} مستحقة` : 'لا بطاقات مستحقة', disabled: !dueNow, onPress: () => setView('review') },
          ]} />
          <Section icon="🧰" title="أدوات مفكرتي">
            <ActionGrid items={[
              { icon: '🧠', label: 'اختبر نفسي', hint: 'بطاقات سريعة', disabled: !notes.some((n) => n.level < 2 && n.kind !== 'draw'), onPress: () => setQuiz({ queue: notes.filter((n) => n.level < 2 && n.kind !== 'draw').slice(0, 5).map((n) => n.id), i: 0, shown: false }) },
              { icon: '📅', label: 'خطة المذاكرة', hint: 'مهام كل يوم', onPress: () => setView('plan') },
              { icon: '📔', label: 'يوميات التعلم', hint: 'تدوينة اليوم', onPress: () => setView('diary') },
              { icon: '✏️', label: 'رسم أو خط يد', hint: 'معادلات ومخططات', onPress: () => { setEditDraw(null); setView('draw'); } },
              { icon: '💡', label: 'مختبر الأفكار', hint: 'أسئلة وأفكار', onPress: () => setView('ideas') },
            ]} />
          </Section>
          <Section icon="📤" title="مشاركة وتصدير" hint="يشمل الملاحظات الظاهرة حسب التصفية الحالية.">
            <ActionGrid items={[
              { icon: '💬', label: 'مشاركة كنص', disabled: !shown.length, onPress: doShare },
              { icon: '📄', label: 'تصدير PDF', disabled: !shown.length, onPress: doPdf },
            ]} />
          </Section>
        </>
      )}

      <View style={{ height: 12 }} />
      {shown.length === 0 ? (notes.length ? <Empty icon="🔍" text="لا توجد ملاحظات بهذه التصفية" /> : <Empty icon="📓" text="مفكرتي ما زالت فارغة" sub="تُضاف إليها الأسئلة التي تخطئ فيها وتعريفات تختارها من المكتبة، ويمكنك كتابة ملاحظاتك وبطاقاتك." />) : shown.map((n) => (
        <Card key={n.id} style={n.pin ? { borderColor: theme.accent, borderWidth: 2 } : n.subject ? { borderColor: styleOf(n.subject).color, borderWidth: 2 } : null}>
          <Txt color={theme.sub} size={13}>{`${n.pin ? 'مثبتة، ' : ''}${KIND[n.kind] || 'ملاحظة'}${n.subject ? `، ${n.subject}` : ''}${n.kind === 'idea' ? `، ${ideaCatName(n.cat)}` : ''}`}</Txt>
          <Txt weight="700" size={18} color={ink} style={{ marginTop: 2 }}>{n.kind === 'card' ? `س: ${n.title}` : n.title}</Txt>
          {n.kind === 'draw' ? (
            <View accessible accessibilityLabel={`رسم. ${n.alt || 'لا يوجد وصف'}`} style={{ marginVertical: 8, width: thumbW, height: Math.round(thumbW * 0.75), backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: theme.border, overflow: 'hidden' }}>
              <Strokes strokes={n.strokes || []} width={thumbW} height={Math.round(thumbW * 0.75)} />
            </View>
          ) : <Txt style={{ marginTop: 4, marginBottom: 8 }}>{n.kind === 'card' ? `ج: ${n.body}` : n.body}</Txt>}
          {n.kind === 'draw' && n.alt ? <Txt color={theme.sub}>{n.alt}</Txt> : null}
          {n.task && !n.task.done ? <Txt color={theme.primary} weight="700">مهمة مراجعة قائمة</Txt> : null}
          {(n.kind === 'card' || n.kind === 'definition') && dueInfo(n).due ? <Txt size={13} color={theme.sub}>{`مستحقة للمراجعة: ${dueInfo(n).reason}`}</Txt> : null}
          <Row style={{ flexWrap: 'wrap' }}>
            {n.kind !== 'draw' ? <Chip label={LEVEL[n.level]} active={n.level === 2} onPress={() => patch(n.id, { level: (n.level + 1) % 3 })} /> : null}
            <Chip label={n.fav ? 'مفضلة' : 'تفضيل'} active={n.fav} onPress={() => patch(n.id, { fav: !n.fav })} />
            <Chip label={n.pin ? 'إلغاء التثبيت' : 'تثبيت'} active={n.pin} onPress={() => patch(n.id, { pin: !n.pin })} />
            <Chip label={n.task ? (n.task.done ? 'أعد المراجعة' : 'تمت المراجعة') : 'حوّل إلى مهمة مراجعة'} active={!!(n.task && !n.task.done)} onPress={() => patch(n.id, { task: n.task ? (n.task.done ? { done: false } : { done: true }) : { done: false } })} />
            {n.link && onOpenChapter ? <Chip label={`افتح: ${n.link.label}`} onPress={() => onOpenChapter(n.link.bookId, n.link.chapterId)} /> : null}
            {n.kind === 'draw' ? <Chip label="تعديل" onPress={() => { setEditDraw(n); setView('draw'); }} /> : (n.kind !== 'wrong' ? <Chip label="تعديل" onPress={() => openForm(n)} /> : null)}
            <Chip label="حذف" onPress={() => Alert.alert('حذف', 'هل تريد حذف هذه الملاحظة؟', [
              { text: 'إلغاء', style: 'cancel' }, { text: 'حذف', style: 'destructive', onPress: () => save(notes.filter((x) => x.id !== n.id)) },
            ])} />
          </Row>
        </Card>
      ))}
    </ScrollView>
  );
}
