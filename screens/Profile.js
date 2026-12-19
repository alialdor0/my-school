import React, { useEffect, useRef, useState } from 'react';
import EmptyState from '../components/EmptyState';
import { Alert, BackHandler, Pressable, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { findGrade } from '../data/stages';
import { equippedValue } from '../data/store';
import { bestByExam, buildPeriods, reportHtml, subjectOf, summarize } from '../utils/results';
import { identityOf, overview } from '../utils/stats';
import { BADGES } from '../utils/badges';
import { ActionGrid, Back, Btn, Card, Collapsible, H, NavRow, Row, Section, Txt } from '../components/UI';
import ProgressDashboard from '../components/ProgressDashboard';
import TrendChart from '../components/TrendChart';
import { levelOf } from '../utils/level';
import { countsInAverage } from '../utils/examPolicy';
import { Bar } from '../components/UI';
import { PASS_MARK, fmtTime } from '../utils/exam';
import Store from './Store';
import Settings from './Settings';
import CalendarView from './CalendarView';
import Badges from './Badges';
import Certificate from './Certificate';
import Family from './Family';

export default function Profile({ onChangeGrade, intent, onIntentDone, onOpenSub }) {
  const { theme, user, gradeId, progress, gems, inv } = useApp();
  const [sub, setSub] = useState(null); // null | store | settings | calendar | badges | certificate | family
  const [openDash, setOpenDash] = useState(false);
  const [openRes, setOpenRes] = useState(false);
  const innerBack = useRef(null); // يسمح لقسم داخل الإعدادات بالرجوع خطوة قبل مغادرتها
  useEffect(() => { if (intent === 'store' || intent === 'settings') { setSub(intent); if (onIntentDone) onIntentDone(); } }, [intent]);
  const info = findGrade(gradeId);
  const gradeName = info ? info.grade.name : '';
  const gp = progress[gradeId] || {};
  const results = gp.results || [];
  const periods = buildPeriods(results);
  const sum = summarize(results);
  const ministerial = bestByExam(results.filter((r) => r.kind === 'ministerial'));
  const sticker = equippedValue(inv, 'sticker', '');
  const o = overview(gradeId, gp); const ident = identityOf(o);
  const lv = levelOf(o);
  const trend = results.filter(countsInAverage).sort((a, b) => a.date.localeCompare(b.date));
  const badgeN = BADGES.filter((b) => (gp.badges || {})[b.id]).length;

  useEffect(() => {
    const h = BackHandler.addEventListener('hardwareBackPress', () => { if (innerBack.current && innerBack.current()) return true; if (sub) { setSub(null); return true; } return false; });
    return () => h.remove();
  }, [sub]);

  const exportPdf = async () => {
    try {
      const Print = require('expo-print');
      const Sharing = require('expo-sharing');
      const { uri } = await Print.printToFileAsync({ html: reportHtml({ user, gradeName, results }) });
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'كشف الدرجات' });
      else Alert.alert('تعذر المشاركة', 'المشاركة غير متاحة على هذا الجهاز.');
    } catch (e) {
      Alert.alert('تعذر إنشاء الملف', 'حاول مرة أخرى.');
    }
  };

  const back = () => setSub(null);
  if (sub === 'calendar') return <CalendarView onBack={back} />;
  if (sub === 'badges') return <Badges onBack={back} />;
  if (sub === 'certificate') return <Certificate onBack={back} />;
  if (sub === 'family') return <Family onBack={back} />;
  if (sub) {
    return (
      <View style={{ flex: 1 }}>
        <View style={{ padding: 16, paddingBottom: 0 }}><Back onPress={back} label="رجوع إلى ملفي" /></View>
        {sub === 'store' ? <Store /> : <Settings onChangeGrade={onChangeGrade} innerBack={innerBack} />}
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 96 }}>
      <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>ملفي</Txt>
      <Card>
        <Txt size={22} weight="800">{`${sticker} ${user.name}`.trim()}</Txt>
        <Txt color={theme.sub} style={{ marginTop: 2 }}>{`${user.school}، الشعبة ${user.section}، ${gradeName}`}</Txt>
        <Txt weight="700" style={{ marginTop: 8 }}>{`مستواي: ${lv.name}`}</Txt>
        <Bar percent={lv.percent} label="التقدم إلى المستوى التالي" />
        <Txt color={theme.sub} size={13}>{lv.next ? `تبقى ${lv.toNext} نقطة للوصول إلى «${lv.next.name}».` : 'وصلت إلى أعلى مستوى.'}</Txt>
        <Txt weight="700" style={{ marginTop: 8 }}>{`هويتي التعليمية: ${ident.name}`}</Txt>
        <Txt color={theme.sub}>{ident.desc}</Txt>
      </Card>

      <Section icon="🏅" title="إنجازاتي">
        <ActionGrid items={[
          { icon: '🏅', label: 'الشارات', hint: `${badgeN} من ${BADGES.length}`, onPress: () => setSub('badges') },
          { icon: '🗓️', label: 'تقويم الالتزام', hint: `أيام متتالية: ${o.streak}`, onPress: () => setSub('calendar') },
          { icon: '🎓', label: 'شهادات الإنجاز', hint: 'باب، مادة، فصل', onPress: () => setSub('certificate') },
          { icon: '🛍', label: 'متجر المكافآت', hint: `${gems} جوهرة`, onPress: () => setSub('store') },
        ]} />
      </Section>

      <NavRow icon="⚙️" title="الإعدادات" sub="العرض والصوت والأمان والنسخ الاحتياطي" onPress={() => setSub('settings')} />

      <Section icon="👨‍👩‍👧" title="الأسرة">
        <NavRow icon="👨‍👩‍👧" title="المتابعة الأسرية" sub="ملخص واختبار شفهي لولي الأمر أو المعلم، برقم سري" onPress={() => setSub('family')} />
      </Section>

      <Section icon="📊" title="أرقامي">
        {onOpenSub ? <NavRow icon="🧭" title="خريطة الجاهزية" sub="مؤشر متابعة لكل مادة وباب" onPress={() => onOpenSub('readiness')} /> : null}
        <Card>
          <Row style={{ justifyContent: 'space-around' }}>
            {[['المعدل', sum.avg], ['الاختبارات', sum.exams], ['الناجحة', sum.passed]].map(([l, v]) => (
              <Txt key={l} style={{ textAlign: 'center' }} weight="700">{`${v}\n${l}`}</Txt>
            ))}
          </Row>
        </Card>
        <TrendChart results={trend} />
        <Collapsible title="تفاصيل موادي" icon="📚" sub="الإنجاز والمعدل والمراجعات لكل مادة" open={openDash} onToggle={() => setOpenDash(!openDash)}>
          <ProgressDashboard o={o} />
        </Collapsible>
        <Collapsible title="نتائجي" icon="📝" sub={periods.length ? `${periods.length} فترات، ${results.length} نتائج` : 'لا نتائج بعد'} open={openRes} onToggle={() => setOpenRes(!openRes)}>
          {periods.length === 0 ? <EmptyState message="لا توجد نتائج بعد. أجرِ أول اختبار من تبويب الاختبارات أو المكتبة، وسأكون بجانبك." /> : periods.map((p) => (
            <Card key={p.key}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Txt weight="800" size={17}>{p.label}</Txt>
                <Txt weight="800" color={p.avg >= PASS_MARK ? theme.primary : theme.danger}>{`${p.avg} من 100`}</Txt>
              </Row>
              {p.items.map((r) => <Txt key={r.examId} color={theme.sub} style={{ marginTop: 4 }}>{`${subjectOf(r)}: ${r.title.replace(/^اختبار /, '')} (${r.percent})`}</Txt>)}
            </Card>
          ))}
          {ministerial.length ? (
            <View>
              <H>الامتحانات الوزارية</H>
              {ministerial.map((r) => (
                <Card key={r.examId}>
                  <Row style={{ justifyContent: 'space-between' }}>
                    <Txt weight="800" size={17}>{subjectOf(r)}</Txt>
                    <Txt weight="800" color={r.percent >= PASS_MARK ? theme.primary : theme.danger}>{`${r.percent} من 100`}</Txt>
                  </Row>
                  <Txt color={theme.sub} style={{ marginTop: 4 }}>{`أفضل نتيجة${r.seconds ? `، الزمن ${fmtTime(r.seconds)}` : ''}`}</Txt>
                </Card>
              ))}
            </View>
          ) : null}
          <Btn title="تصدير كشف الدرجات (PDF)" disabled={results.length === 0} onPress={exportPdf} />
          <Txt size={13} color={theme.sub} style={{ marginTop: 8 }}>تُحتسب أفضل محاولة لكل اختبار. الاختبارات المخصصة والمراجعات لا تدخل في المعدل.</Txt>
        </Collapsible>
      </Section>
      <Txt size={13} color={theme.sub} style={{ marginTop: 14 }}>المتجر والإعدادات في الشريط العلوي دائماً.</Txt>
    </ScrollView>
  );
}
