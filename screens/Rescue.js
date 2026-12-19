// مسار إنقاذ الدرجة: ثلاث خطوات عملية بعد نتيجة منخفضة: مراجعة النقاط الضعيفة، تدريب قصير، اختبار مختصر يقيس التحسن.
import React from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { findChapter } from '../utils/qindex';
import { examFromIds, makeExam, similarIds } from '../utils/build';
import { lookupQ } from '../utils/qindex';
import { addDays, ymd } from '../utils/dates';
import { todayKey } from '../utils/activity';
import { Back, Btn, Card, Chip, H, Row, Txt } from '../components/UI';

export default function Rescue({ onBack, onStart, onOpenChapter }) {
  const { theme, gradeId, progress, patchGrade } = useApp();
  const r = (progress[gradeId] && progress[gradeId].rescue) || null;
  if (!r) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={onBack} label="رجوع إلى الرئيسية" />
        <Txt size={26} weight="800" accessibilityRole="header">مسار تحسين الدرجة</Txt>
        <Card><Txt color={theme.sub}>لا يوجد مسار حالي. يظهر زر «ابدأ مسار تحسين الدرجة» بعد أي نتيجة منخفضة، ليحوّلها إلى خطة عملية.</Txt></Card>
      </ScrollView>
    );
  }
  const reviewed = r.reviewed || {};
  const chapters = (r.chapters || []).map((k) => findChapter(gradeId, k)).filter(Boolean);
  const step1 = (r.steps && r.steps[0]) || (chapters.length > 0 && chapters.every((c) => reviewed[c.key]));
  const step2 = !!(r.steps && r.steps[1]); const step3 = !!(r.steps && r.steps[2]);
  const setReviewed = (key, v) => patchGrade(gradeId, (g) => {
    const rv = { ...((g.rescue && g.rescue.reviewed) || {}), [key]: v };
    const all = (g.rescue.chapters || []).every((k) => rv[k]);
    const steps = [...(g.rescue.steps || [false, false, false])]; steps[0] = all;
    return { rescue: { ...g.rescue, reviewed: rv, steps } };
  });

  const practice = () => {
    let ids = similarIds(gradeId, r.wrongIds || [], 8);
    if (!ids.length) ids = (r.wrongIds || []).slice(0, 8);
    if (!ids.length) return Alert.alert('لا توجد أسئلة', 'لم نجد أسئلة تدريبية لهذه الأبواب.');
    const ex = examFromIds(gradeId, ids, `تدريب: ${r.subject}`, 'rescue');
    onStart({ ...ex, rescueStep: 2 });
  };
  const retest = () => {
    const mine = (r.wrongIds || []).slice(0, 3);
    const extra = similarIds(gradeId, r.wrongIds || [], 6).filter((x) => !mine.includes(x)).slice(0, 6 - mine.length);
    const ids = [...mine, ...extra].filter((id) => lookupQ(gradeId, id));
    if (!ids.length) return Alert.alert('لا توجد أسئلة', 'لم نجد أسئلة للاختبار القصير.');
    const qs = examFromIds(gradeId, ids, `اختبار قصير: ${r.subject}`, 'rescue').questions;
    onStart({ ...makeExam({ title: `اختبار قصير: ${r.subject}`, kind: 'rescue', subject: r.subject, questions: qs }), rescueStep: 3 });
  };
  // أقرب خطوة لم تتم، وتنفيذها بزر واحد.
  const nextStep = !step1 ? 1 : !step2 ? 2 : !step3 ? 3 : 0;
  const startNext = () => {
    if (nextStep === 1) { const c = chapters.find((x) => !reviewed[x.key]) || chapters[0]; if (c) onOpenChapter(c.book.id, c.ch.id); }
    else if (nextStep === 2) practice();
    else if (nextStep === 3) retest();
  };
  const later = () => { patchGrade(gradeId, (g) => ({ rescue: { ...g.rescue, postponedUntil: ymd(addDays(new Date(), 1)) } })); onBack(); };
  const postponed = r.postponedUntil && r.postponedUntil > todayKey();
  const clear = () => Alert.alert('إنهاء المسار', 'سيُحذف هذا المسار من القائمة.', [
    { text: 'رجوع', style: 'cancel' }, { text: 'إنهاء', onPress: () => { patchGrade(gradeId, () => ({ rescue: null })); onBack(); } },
  ]);

  const Step = ({ n, title, done, children }) => (
    <Card style={done ? { borderColor: theme.primary, borderWidth: 2 } : null}>
      <Txt size={18} weight="800" accessibilityLabel={`الخطوة ${n}: ${title}. ${done ? 'تمت' : 'لم تتم بعد'}`}>{`${done ? '✓ ' : ''}الخطوة ${n}: ${title}`}</Txt>
      {children}
    </Card>
  );
  const gain = r.retestPercent !== undefined ? r.retestPercent - r.startPercent : null;

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={26} weight="800" accessibilityRole="header">لنثبت هذا الباب</Txt>
      <Card>
        <Txt weight="700">{r.examTitle}</Txt>
        <Txt color={theme.sub} style={{ marginTop: 4 }}>{`نتيجتك السابقة ${r.startPercent} من 100. هي نقطة بداية فقط.`}</Txt>
      </Card>
      {nextStep ? (
        <Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
          <Txt weight="800">{`الخطوة التالية: ${['', 'راجع نقاط ضعفك', 'تدريب قصير', 'اختبار قصير'][nextStep]}`}</Txt>
          {postponed ? <Txt color={theme.sub} size={13}>{`أجّلت هذا المسار إلى ${r.postponedUntil}. تستطيع البدء متى شئت.`}</Txt> : null}
          <Btn title="أبدأ الآن" onPress={startNext} />
          <Btn title="لاحقاً" kind="outline" onPress={later} />
        </Card>
      ) : <Card><Txt weight="700" color={theme.primary}>أنهيت الخطوات الثلاث. أحسنت.</Txt></Card>}

      <Step n={1} title="راجع نقاط ضعفك" done={step1}>
        {chapters.length === 0 ? <Txt color={theme.sub}>لا توجد أبواب محددة.</Txt> : chapters.map((c) => (
          <View key={c.key} style={{ marginTop: 8 }}>
            <Txt weight="700">{c.ch.title}</Txt>
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label="افتح الملخص" onPress={() => onOpenChapter(c.book.id, c.ch.id)} />
              <Chip label={reviewed[c.key] ? '✓ راجعته' : 'راجعته'} active={!!reviewed[c.key]} onPress={() => setReviewed(c.key, !reviewed[c.key])} />
            </Row>
          </View>
        ))}
      </Step>

      <Step n={2} title="حل مجموعة تدريبية قصيرة" done={step2}>
        <Txt color={theme.sub} style={{ marginTop: 4 }}>ثمانية أسئلة من الأبواب نفسها، مع إشارة فورية وشرح بعد كل إجابة.</Txt>
        <Btn title={step2 ? 'تدرّب مرة أخرى' : 'ابدأ التدريب'} kind={step2 ? 'outline' : 'primary'} onPress={practice} />
      </Step>

      <Step n={3} title="اختبار مختصر لقياس التحسن" done={step3}>
        <Txt color={theme.sub} style={{ marginTop: 4 }}>ستة أسئلة، بعضها مما أخطأت فيه. بعده ترى هل تحسنت.</Txt>
        <Btn title={step3 ? 'أعد الاختبار القصير' : 'ابدأ الاختبار القصير'} kind={step3 ? 'outline' : 'primary'} onPress={retest} />
        {gain !== null ? (
          <Card style={{ marginTop: 8 }}>
            <Txt weight="800" color={gain > 0 ? theme.primary : theme.text}>{`قبل: ${r.startPercent}، بعد: ${r.retestPercent}`}</Txt>
            <Txt>{gain > 0 ? `تحسنت ${gain} درجة. استمر.` : gain === 0 ? 'درجتك ثابتة. كرر خطوة المراجعة ثم أعد المحاولة.' : 'الاختبار القصير مختلف عن الأصلي. راجع الأبواب مرة أخرى ثم أعد المحاولة.'}</Txt>
          </Card>
        ) : null}
      </Step>
      <Btn title="إنهاء المسار" kind="outline" onPress={clear} />
    </ScrollView>
  );
}
