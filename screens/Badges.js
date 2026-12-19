import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { BADGES } from '../utils/badges';
import { identityOf, overview } from '../utils/stats';
import { Back, Bar, Btn, Card, Collapsible, Section, Txt } from '../components/UI';

export default function Badges({ onBack }) {
  const { theme, gradeId, progress } = useApp();
  const gp = progress[gradeId] || {}; const got = gp.badges || {};
  const o = overview(gradeId, gp); const id = identityOf(o);
  const n = BADGES.filter((b) => got[b.id]).length;
  const [openLocked, setOpenLocked] = useState(true);
  const earned = BADGES.filter((b) => got[b.id]); const locked = BADGES.filter((b) => !got[b.id]);
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى ملفي" />
      <Txt size={26} weight="800" accessibilityRole="header">الشارات والإنجازات</Txt>
      <Card><Txt weight="800" size={18}>{`هويتك التعليمية: ${id.name}`}</Txt><Txt color={theme.sub} style={{ marginTop: 4 }}>{id.desc}</Txt></Card>
      <Card>
        <Txt weight="700">{`نلت ${n} من ${BADGES.length} شارة`}</Txt>
        <Bar percent={(n / BADGES.length) * 100} label="الشارات" />
        <Txt color={theme.sub} size={13}>كل شارة تمنحك جواهر، وبعضها يفتح عناصر خاصة في متجر المكافآت.</Txt>
      </Card>
      <Section icon="🏅" title={`شاراتي (${earned.length})`}>
        {earned.length === 0 ? <Card><Txt color={theme.sub}>لم تنل شارات بعد. ابدأ بدرس أو اختبار قصير.</Txt></Card> : earned.map((b) => (
          <Card key={b.id} style={{ borderColor: theme.primary, borderWidth: 2 }}>
            <Txt weight="800" size={18} accessibilityLabel={`${b.name}. نلتها. ${b.desc}`}>{`${b.icon} ${b.name}`}</Txt>
            <Txt color={theme.sub} style={{ marginTop: 2 }}>{b.desc}</Txt>
            <Txt color={theme.primary} style={{ marginTop: 4 }}>{`نلتها في ${new Date(got[b.id]).getDate()}/${new Date(got[b.id]).getMonth() + 1}`}</Txt>
          </Card>
        ))}
      </Section>
      <Collapsible title={`قيد الإنجاز (${locked.length})`} icon="🔒" sub="شارات تستطيع نيلها بالتعلم" open={openLocked} onToggle={() => setOpenLocked(!openLocked)}>
        {locked.map((b) => (
          <Card key={b.id}>
            <Txt weight="800" size={17} accessibilityLabel={`${b.name}. لم تُنل بعد. ${b.desc}`}>{`🔒 ${b.name}`}</Txt>
            <Txt color={theme.sub} style={{ marginTop: 2 }}>{b.desc}</Txt>
            <Txt color={theme.sub} style={{ marginTop: 4 }}>{`مكافأتها ${b.reward} جواهر`}</Txt>
          </Card>
        ))}
      </Collapsible>
    </ScrollView>
  );
}
