import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { findGrade } from '../data/stages';
import { certificateHtml, eligibility, phraseFor } from '../utils/certificate';
import { Back, Btn, Card, Chip, H, Row, Txt } from '../components/UI';

const KINDS = [['chapters', 'درس أو باب', 'شهادة إتمام باب'], ['subjects', 'مادة', 'شهادة إتمام مادة'], ['sems', 'فصل دراسي', 'شهادة إتمام مرحلة']];

export default function Certificate({ onBack }) {
  const { theme, user, gradeId, progress } = useApp();
  const gp = progress[gradeId] || {};
  const el = useMemo(() => eligibility(gradeId, gp), [gradeId, gp.results]);
  const [kind, setKind] = useState('subjects');
  const [pick, setPick] = useState(null);
  const info = findGrade(gradeId); const gradeName = info ? info.grade.name : '';
  const list = el[kind];
  const kindInfo = KINDS.find((k) => k[0] === kind);
  const d = new Date(); const date = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;

  const exportPdf = async (it) => {
    try {
      const Print = require('expo-print'); const Sharing = require('expo-sharing');
      const html = certificateHtml({ name: user.name, school: user.school, section: user.section, gradeName, title: it.label, kindLabel: kindInfo[2], percent: it.percent, date });
      const { uri } = await Print.printToFileAsync({ html });
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'شهادة إنجاز' });
      else Alert.alert('تعذر المشاركة', 'المشاركة غير متاحة على هذا الجهاز.');
    } catch (e) { Alert.alert('تعذر إنشاء الشهادة', 'حاول مرة أخرى.'); }
  };
  const sel = pick && list.find((x) => x.id === pick);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى ملفي" />
      <Txt size={26} weight="800" accessibilityRole="header">شهادات الإنجاز</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>تُمنح الشهادة عند النجاح (50 فأكثر) في اختبارات كل أبواب الدرس أو المادة أو الفصل.</Txt>
      <Row style={{ flexWrap: 'wrap' }}>{KINDS.map(([k, l]) => <Chip key={k} label={l} active={kind === k} onPress={() => { setKind(k); setPick(null); }} />)}</Row>

      {sel && sel.ok ? (
        <Card style={{ borderColor: theme.accent, borderWidth: 3, alignItems: 'center' }}>
          <Txt size={13} color={theme.sub} style={{ textAlign: 'center' }}>{kindInfo[2]}</Txt>
          <Txt size={22} weight="800" color={theme.primary} style={{ textAlign: 'center', marginVertical: 6 }}>شهادة إنجاز</Txt>
          <Txt style={{ textAlign: 'center' }}>تشهد المدرسة الإلكترونية بأن الطالب</Txt>
          <Txt size={22} weight="800" style={{ textAlign: 'center', marginVertical: 4 }}>{user.name}</Txt>
          <Txt color={theme.sub} style={{ textAlign: 'center' }}>{`${gradeName}، الشعبة ${user.section}`}</Txt>
          <Txt style={{ textAlign: 'center', marginTop: 6 }}>قد أتمّ بنجاح</Txt>
          <Txt size={20} weight="800" color={theme.primary} style={{ textAlign: 'center', marginVertical: 4 }}>{sel.label}</Txt>
          {sel.percent !== null ? <Txt style={{ textAlign: 'center' }}>{`بنسبة نجاح ${sel.percent} من 100`}</Txt> : null}
          <Txt style={{ textAlign: 'center' }}>{phraseFor(sel.percent || 0)}</Txt>
          <Txt color={theme.sub} style={{ textAlign: 'center', marginTop: 6 }}>{date}</Txt>
          <Btn title="حفظ ومشاركة (PDF)" onPress={() => exportPdf(sel)} />
        </Card>
      ) : null}

      <H>{kindInfo[1]}</H>
      {list.length === 0 ? <Card><Txt color={theme.sub}>لا توجد عناصر.</Txt></Card> : list.map((it) => (
        <Card key={it.id} style={it.ok ? { borderColor: theme.primary } : null}>
          <Txt weight="700" size={17}>{`${it.ok ? '✓ ' : ''}${it.label}`}</Txt>
          <Txt color={theme.sub}>{it.sub}</Txt>
          <Txt color={it.ok ? theme.primary : theme.sub} style={{ marginTop: 4 }}>
            {it.ok ? `مستحقة${it.percent !== null ? `، نسبتك ${it.percent}` : ''}` : kind === 'chapters' ? 'انجح في اختبار هذا الباب لتحصل على شهادته.' : `بقي ${it.left} ${it.left === 1 ? 'باب' : 'أبواب'} لم تنجح فيها بعد.`}
          </Txt>
          {it.ok ? <Row><Chip label={pick === it.id ? 'مفتوحة أعلاه' : 'اعرض الشهادة'} active={pick === it.id} onPress={() => setPick(it.id)} /></Row> : null}
        </Card>
      ))}
    </ScrollView>
  );
}
