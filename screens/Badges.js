import React from 'react';
import { ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { BADGES } from '../utils/badges';
import { identityOf, overview } from '../utils/stats';
import { Back, Btn, Card, H, Txt } from '../components/UI';

export default function Badges({ onBack }) {
  const { theme, gradeId, progress } = useApp();
  const gp = progress[gradeId] || {}; const got = gp.badges || {};
  const o = overview(gradeId, gp); const id = identityOf(o);
  const n = BADGES.filter((b) => got[b.id]).length;
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى ملفي" />
      <Txt size={26} weight="800" accessibilityRole="header">الشارات والإنجازات</Txt>
      <Card><Txt weight="800" size={18}>{`هويتك التعليمية: ${id.name}`}</Txt><Txt color={theme.sub} style={{ marginTop: 4 }}>{id.desc}</Txt></Card>
      <Txt weight="700" style={{ marginBottom: 6 }}>{`نلت ${n} من ${BADGES.length} شارة. كل شارة تمنحك جواهر، وبعضها يفتح عناصر خاصة في متجر المكافآت.`}</Txt>
      <H>شاراتي</H>
      {BADGES.map((b) => {
        const d = got[b.id];
        return (
          <Card key={b.id} style={d ? { borderColor: theme.primary, borderWidth: 2 } : null}>
            <Txt weight="800" size={18} accessibilityLabel={`${b.name}. ${d ? 'نلتها' : 'لم تُنل بعد'}. ${b.desc}`}>{`${d ? b.icon : '🔒'} ${b.name}`}</Txt>
            <Txt color={theme.sub} style={{ marginTop: 2 }}>{b.desc}</Txt>
            <Txt color={d ? theme.primary : theme.sub} style={{ marginTop: 4 }}>{d ? `نلتها في ${new Date(d).getDate()}/${new Date(d).getMonth() + 1}` : `مكافأتها ${b.reward} جواهر`}</Txt>
          </Card>
        );
      })}
    </ScrollView>
  );
}
