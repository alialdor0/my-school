// مخطط تحسن النتائج: أعمدة لآخر النتائج الرسمية، مع جملة تلخص التحسن لقارئ الشاشة، ولا يقارن الطالب بغيره.
import React from 'react';
import { View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Card, Row, Txt } from './UI';

export default function TrendChart({ results }) {
  const { theme } = useApp();
  const list = results.slice(-10);
  if (list.length < 2) return <Card><Txt color={theme.sub}>يظهر مخطط تحسنك بعد نتيجتين رسميتين على الأقل.</Txt></Card>;
  const first = list[0].percent; const last = list[list.length - 1].percent; const d = last - first;
  const summary = `تغيّرت نتيجتك من ${first} إلى ${last}${d > 0 ? `، بتحسن ${d} درجة` : d < 0 ? `، بانخفاض ${-d} درجة، وهذا يعالَج بالمراجعة` : '، بثبات'}.`;
  return (
    <Card>
      <Txt weight="800" size={17} accessibilityRole="header">مخطط تحسني</Txt>
      <Txt color={theme.sub} accessibilityLabel={summary}>{summary}</Txt>
      <Row style={{ alignItems: 'flex-end', height: 120, marginTop: 8 }} accessible accessibilityLabel={`النتائج بالترتيب من الأقدم: ${list.map((r) => r.percent).join('، ')}`}>
        {list.map((r, i) => (
          <View key={`${r.examId}-${i}`} style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: 120 }}>
            <Txt size={11} compact style={{ textAlign: 'center' }}>{String(r.percent)}</Txt>
            <View style={{ width: '60%', height: Math.max(4, Math.round(r.percent * 0.85)), backgroundColor: r.percent >= 50 ? theme.primary : theme.danger, borderRadius: 4 }} />
          </View>
        ))}
      </Row>
    </Card>
  );
}
