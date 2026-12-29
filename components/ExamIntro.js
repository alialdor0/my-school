import React, { useState } from 'react';
import { Pressable, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { MODE_INFO, modeOf } from '../utils/examModes';
import BiboCharacter from './BiboCharacter';
import { Btn, Card, Txt } from './UI';

// شاشة تهيئة قبل أي اختبار: في الموقّت «هل أنت مستعد؟» مع القواعد، وفي التدريب تحدي الجولة ورقمك السابق ومستوى بيبو.
// لا يبدأ المؤقت ولا تُحتسب الدقائق قبل الضغط على «ابدأ».
export default function ExamIntro({ exam, quest, lastBest, lessonTarget, onOpenLesson, onStart, onExit, hearts, locked, waitMin, onReview }) {
  const [showRules, setShowRules] = useState(false);
  const { theme } = useApp();
  const mode = modeOf(exam);
  const timed = mode === 'timed';
  const n = exam.questions.length;
  const rules = timed ? [...MODE_INFO.timed.points, 'يُسلَّم الاختبار تلقائياً عند انتهاء الوقت.'] : MODE_INFO.training.points;
  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Pressable accessibilityRole="button" accessibilityLabel="رجوع" onPress={onExit} style={{ minHeight: 44, justifyContent: 'center' }}><Txt color={theme.sub}>→ رجوع</Txt></Pressable>
      <BiboCharacter state={locked ? 'attention' : timed ? 'attention' : 'idea'} size={84} style={{ marginVertical: 8 }} />
      <Txt size={24} weight="800" accessibilityRole="header">{exam.title}</Txt>
      <Txt size={18} style={{ marginTop: 8 }}>{`${n} سؤالاً${timed ? ` • ${exam.minutes} دقيقة` : ` • ❤️ ${hearts}`}`}</Txt>
      {lastBest !== null && lastBest !== undefined ? <Txt color={theme.sub}>{`رقمك السابق: ${lastBest}`}</Txt> : null}
      {quest ? <Txt color={theme.sub} style={{ marginTop: 4 }}>{`🎯 ${quest.title} (+${quest.bonus} 🪶)`}</Txt> : null}
      {locked ? (
        <Card style={{ borderColor: theme.danger, borderWidth: 2, marginTop: 12 }}>
          <Txt weight="800">{`💔 نفدت قلوبك. يعود قلب بعد ${waitMin} دقيقة.`}</Txt>
          {onReview ? <Btn title="راجع أخطاءك لتستعيد القلوب" onPress={onReview} /> : null}
        </Card>
      ) : <Btn title={timed ? 'ابدأ الآن' : 'ابدأ التدريب'} onPress={onStart} />}
      {lessonTarget && onOpenLesson ? <Btn title={`📚 تعلّم «${lessonTarget.title}» أولاً`} kind="outline" onPress={() => onOpenLesson(lessonTarget)} /> : null}
      <Btn title={showRules ? 'إخفاء القواعد' : 'القواعد'} kind="outline" onPress={() => setShowRules(!showRules)} />
      {showRules ? <Card>{rules.map((t, i) => <Txt key={i} style={{ marginTop: 2 }}>{`• ${t}`}</Txt>)}</Card> : null}
    </ScrollView>
  );
}
