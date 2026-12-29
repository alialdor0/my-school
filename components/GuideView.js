// عرض الملزمة داخل التطبيق: الكتل نفسها التي يُبنى منها ملف PDF، مع زر تصدير.
import React, { useEffect, useMemo } from 'react';
import { BackHandler, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { guidePages } from '../utils/studyGuide';
import { Back, Btn, Card, Txt } from './UI';

export default function GuideView({ title, chapters, questions, cover, busy, onExport, onClose }) {
  const { theme } = useApp();
  const pages = useMemo(() => guidePages(chapters, questions, cover), [chapters, questions]);
  const [at, setAt] = React.useState(0);
  useEffect(() => {
    const h = BackHandler.addEventListener('hardwareBackPress', () => { onClose(); return true; });
    return () => h.remove();
  }, []);
  const page = pages[at] || pages[0];
  const go = (n) => setAt(Math.max(0, Math.min(pages.length - 1, n)));
  return (
    <ScrollView key={at} contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onClose} label="إغلاق الملزمة" />
      <Txt size={22} weight="800" accessibilityRole="header">{title}</Txt>
      {pages.length > 1 ? <Txt color={theme.sub}>{`صفحة ${at + 1} من ${pages.length}`}</Txt> : null}
      <Card>
        {page.blocks.map(([kind, text], i) => (
          <Txt key={i} selectable accessibilityRole={kind === 'h' ? 'header' : undefined}
            weight={kind === 'h' ? '800' : undefined} size={kind === 'h' ? 19 : 17}
            color={kind === 'h' ? theme.primary : kind === 'n' ? theme.sub : theme.text}
            style={{ marginTop: kind === 'h' ? 12 : 6 }}>{kind === 'l' ? `• ${text}` : text}</Txt>
        ))}
      </Card>
      {at < pages.length - 1 ? <Btn title="الصفحة التالية" onPress={() => go(at + 1)} /> : null}
      {at > 0 ? <Btn title="الصفحة السابقة" kind="outline" onPress={() => go(at - 1)} /> : null}
      <Btn title={busy ? 'جارٍ إنشاء الملف…' : '📤 تصدير PDF'} kind="outline" disabled={busy} onPress={onExport} />
    </ScrollView>
  );
}
