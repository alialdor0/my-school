import React from 'react';
import { useApp } from '../context/AppContext';
import BiboCharacter from './BiboCharacter';
import { Bar, Card, Txt } from './UI';

// خلاصة «رحلة بيبو» في النتيجة: ريش الجولة، وتحدي الجولة، والرقم القياسي، ومستوى بيبو.
export default function JourneyCard({ j }) {
  const { theme } = useApp();
  const lv = j.level;
  const say = j.levelUp ? `ترقّيتَ إلى «${lv.title}»! أنا فخور بك.` : j.record ? 'رقم قياسي جديد! تغلّبت على نفسك.' : j.gain > 0 ? 'جمعتَ ريشاً جديداً. واصل لنرتقي معاً.' : 'لا ريش هذه المرة. جرّب مرة أخرى وسأساعدك.';
  return (
    <Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
      <Txt size={13} color={theme.sub} accessibilityRole="header">رحلة بيبو</Txt>
      <BiboCharacter state={j.levelUp || j.record ? 'celebrate' : j.gain > 0 ? 'welcome' : 'encourage'} silent size={56} layout="row" message={say} style={{ marginTop: 4 }} />
      <Txt size={22} weight="800" color={theme.accentText} style={{ marginTop: 8 }}>{`+${j.gain} 🪶`}</Txt>
      <Txt color={theme.sub}>{`ريش إجاباتك ${j.base}${j.max >= 3 ? `، وأطول سلسلة ${j.max}` : ''}`}</Txt>
      {j.quest ? <Txt weight="700" color={j.quest.done ? theme.primary : theme.sub} style={{ marginTop: 6 }}>{`${j.quest.done ? '✓' : '○'} تحدي الجولة: ${j.quest.title}${j.quest.done ? ` (+${j.quest.bonus} 🪶)` : ''}`}</Txt> : null}
      {j.record ? <Txt weight="800" color={theme.accentText} style={{ marginTop: 4 }}>🏆 رقم قياسي جديد!</Txt> : null}
      <Txt weight="800" style={{ marginTop: 10 }}>{`المستوى ${lv.n}: ${lv.title}`}</Txt>
      <Bar percent={lv.pct} label="التقدم إلى المستوى التالي" />
      <Txt size={13} color={theme.sub}>{lv.next ? `بقي ${lv.toNext} ريشة للمستوى التالي. مجموعك ${lv.feathers} 🪶` : `وصلت إلى أعلى مستوى! مجموعك ${lv.feathers} 🪶`}</Txt>
    </Card>
  );
}
