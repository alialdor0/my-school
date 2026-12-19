// تقويم الالتزام: أيام النشاط التعليمي الفعلي (قراءة أو مراجعة أو حل أسئلة)، لا مجرد فتح التطبيق.
import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { DAY_NAMES, ymd } from '../utils/dates';
import { LEVEL_NAME, bestStreak, dayLevel, dayOf, goalOf, minutesOf, streakOf } from '../utils/activity';
import { Back, Btn, Card, Chip, Row, Txt } from '../components/UI';

const MONTHS = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
const MARK = ['', '○', '◐', '●'];

export default function CalendarView({ onBack }) {
  const { theme, gradeId, progress } = useApp();
  const gp = progress[gradeId] || {}; const goal = goalOf(gp);
  const now = new Date();
  const [off, setOff] = useState(0);
  const [sel, setSel] = useState(ymd(now));
  const base = new Date(now.getFullYear(), now.getMonth() + off, 1);
  const y = base.getFullYear(); const m = base.getMonth();
  const days = new Date(y, m + 1, 0).getDate(); const lead = base.getDay();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const rows = []; for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  const bg = (lv) => (lv === 0 ? theme.card : `${theme.primary}${lv === 1 ? '40' : lv === 2 ? '90' : 'FF'}`);
  const monthActive = Array.from({ length: days }, (_, i) => dayLevel(dayOf(gp, ymd(new Date(y, m, i + 1))), goal)).filter((l) => l > 0).length;
  const sd = dayOf(gp, sel); const sl = dayLevel(sd, goal);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى ملفي" />
      <Txt size={26} weight="800" accessibilityRole="header">تقويم الالتزام</Txt>
      <Card>
        <Txt weight="700">{`الأيام المتتالية الآن: ${streakOf(gp.activity)}، وأفضل تتابع: ${bestStreak(gp.activity)}`}</Txt>
        <Txt color={theme.sub}>{`أيام النشاط في ${MONTHS[m]}: ${monthActive}`}</Txt>
      </Card>
      <Row style={{ justifyContent: 'space-between' }}>
        <Chip label="الشهر السابق" onPress={() => setOff(off - 1)} />
        <Txt weight="800" size={18} accessibilityRole="header">{`${MONTHS[m]} ${y}`}</Txt>
        <Chip label="الشهر التالي" onPress={() => setOff(off + 1)} />
      </Row>
      <Row>{DAY_NAMES.map((n) => <View key={n} style={{ flex: 1 }}><Txt size={11} compact color={theme.sub} style={{ textAlign: 'center' }}>{n.replace('ال', '')}</Txt></View>)}</Row>
      {rows.map((r, i) => (
        <Row key={i}>
          {r.map((d, j) => {
            if (!d) return <View key={j} style={{ flex: 1, height: 52 }} />;
            const key = ymd(new Date(y, m, d)); const lv = dayLevel(dayOf(gp, key), goal);
            return (
              <Pressable key={j} accessibilityRole="button" accessibilityState={{ selected: sel === key }} accessibilityLabel={`${d} ${MONTHS[m]}: ${LEVEL_NAME[lv]}`} onPress={() => setSel(key)}
                style={{ flex: 1, height: 52, margin: 1, borderRadius: 8, borderWidth: sel === key ? 3 : 1, borderColor: sel === key ? theme.accent : theme.border, backgroundColor: bg(lv), alignItems: 'center', justifyContent: 'center' }}>
                <Txt size={14} weight="700" color={lv === 3 ? theme.onPrimary : theme.text} style={{ textAlign: 'center' }}>{String(d)}</Txt>
                <Txt size={11} compact color={lv === 3 ? theme.onPrimary : theme.text} style={{ textAlign: 'center' }}>{MARK[lv]}</Txt>
              </Pressable>
            );
          })}
        </Row>
      ))}
      <Card style={{ marginTop: 10 }}>
        <Txt weight="700">دليل الرموز</Txt>
        <Txt color={theme.sub}>○ نشاط بسيط، ◐ جلسة متوسطة، ● إنجاز قوي. بلا رمز: لا نشاط.</Txt>
      </Card>
      <Card>
        <Txt weight="800">{`${sel}: ${LEVEL_NAME[sl]}`}</Txt>
        <Txt color={theme.sub}>{`الوقت ${minutesOf(sd)} دقيقة، الأسئلة ${sd.questions}، الصفحات ${sd.pages}، الدروس ${sd.lessons}، جلسات التركيز ${sd.sessions}`}</Txt>
      </Card>
    </ScrollView>
  );
}
