// أقسام الرئيسية المنقولة من screens/Home.js (نقل حرفي مع تمرير ما تحتاجه عبر props): الاختصارات والأدوات.
import React from 'react';
import { useApp } from '../context/AppContext';
import { ActionGrid, Tile, Txt } from './UI';

// اختصارات الوضع المبسّط: أربع بلاطات تُظهر ما يحتاجه الطالب دون زحام.
export function QuickActions({ openErrors, lateN, upcomingCount, nextSubject, setSub, onMore }) {
  return (
    <ActionGrid items={[
      { icon: '🔁', label: 'أخطائي', hint: openErrors ? `${openErrors} تنتظر مراجعتك` : 'لا أخطاء الآن', primary: openErrors > 0, onPress: () => setSub('errors') },
      { icon: '📝', label: 'الواجبات', hint: lateN ? `${lateN} متأخرة` : (upcomingCount ? `${upcomingCount} قادمة` : 'لا واجبات'), onPress: () => setSub('homework') },
      { icon: '🗓️', label: 'جدولي', hint: nextSubject ? `القادمة: ${nextSubject}` : 'حصص اليوم', onPress: () => setSub('schedule') },
      { icon: '🧰', label: 'المزيد', hint: 'كل الأدوات والأقسام', onPress: onMore },
    ]} />
  );
}

// قائمة الأدوات كاملة (تُعرض في شاشة «تدرّب»): مجموعتان، تدرّب ومعرفة المستوى.
export function ToolsList({ openErrors, rescue, setSub }) {
  const { theme } = useApp();
  return (
    <>
      <Txt size={14} weight="800" color={theme.sub} accessibilityRole="header" style={{ marginBottom: 4 }}>تدرّب</Txt>
      <Tile icon="🔁" title="مركز مراجعة الأخطاء" sub={openErrors ? `${openErrors} أسئلة تنتظر مراجعتك` : 'لا أخطاء مفتوحة الآن'} onPress={() => setSub('errors')} />
      <Tile icon="🧩" title="اختبار مخصص" sub="اختر المادة والأبواب والعدد والصعوبة" onPress={() => setSub('custom')} />
      <Tile icon="📈" title="الاختبار المتكيف" sub="تتغير صعوبته بحسب أدائك" onPress={() => setSub('adaptive')} />
      <Tile icon="👥" title="الاختبار الجماعي" sub="أكثر من طالب على جهاز واحد" onPress={() => setSub('party')} />
      {rescue ? <Tile icon="🛟" title="مسار تحسين الدرجة" sub={`${rescue.subject}: ${(rescue.steps || []).filter(Boolean).length} من 3 خطوات`} onPress={() => setSub('rescue')} /> : null}
      <Txt size={14} weight="800" color={theme.sub} accessibilityRole="header" style={{ marginTop: 8, marginBottom: 4 }}>اعرف مستواك ونظّم وقتك</Txt>
      <Tile icon="🧭" title="خريطة الجاهزية" sub="أين تقف في كل باب ومادة" onPress={() => setSub('readiness')} />
      <Tile icon="🗺️" title="خريطة المعرفة" sub="كيف ترتبط دروسك ببعضها" onPress={() => setSub('knowledge')} />
      <Tile icon="⏱️" title="جلسة التركيز" sub="مؤقت مذاكرة بهدف وملخص" onPress={() => setSub('focus')} />
      <Tile icon="🔬" title="مختبر البيت" sub="أنشطة عملية بأدوات منزلية" onPress={() => setSub('missions')} />
    </>
  );
}

// في الرئيسية: بلاطة واحدة تفتح شاشة «تدرّب» بدل تسع بلاطات.
export function PracticeEntry({ openErrors, onOpen }) {
  return <Tile icon="🧰" title="تدرّب وتعرّف على مستواك" sub={openErrors ? `${openErrors} أسئلة تنتظر مراجعتك` : 'مراجعة الأخطاء، اختبارات، خرائط، تركيز'} onPress={onOpen} />;
}
