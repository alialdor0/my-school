// مراجعة بطاقات اليوم بلا كتابة: يقول الطالب الجواب بصوته، ثم يكشفه ويقيّم نفسه، فيحدد التطبيق موعد ظهورها التالي.
import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';
import { ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { dueCards, dueInfo, rateCard } from '../utils/srs';
import { addDays, ymd } from '../utils/dates';
import { success } from '../utils/feedback';
import { Back, Bar, Btn, Card, Txt } from '../components/UI';

const SESSION = 10;
export default function CardsReview({ onBack }) {
  const { theme, gradeId, progress, patchGrade, logActivity, recordEvents } = useApp();
  const notes = (progress[gradeId] && progress[gradeId].notes) || [];
  const [queue] = useState(() => dueCards(notes).slice(0, SESSION).map((n) => n.id));
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const [stat, setStat] = useState({ easy: 0, hard: 0, again: 0 });
  const done = i >= queue.length;
  const n = !done ? notes.find((x) => x.id === queue[i]) : null;

  const rate = (grade) => {
    if (n) {
      patchGrade(gradeId, (g) => ({ notes: (g.notes || []).map((x) => (x.id === n.id ? rateCard(x, grade) : x)) }));
      logActivity(gradeId, { questions: 1, correct: grade === 'easy' ? 1 : 0 });
      recordEvents(gradeId, [{ type: 'card_reviewed', s: n.subject, f: grade === 'easy' ? 1 : grade === 'hard' ? 0.5 : 0 }]);
    }
    setStat({ ...stat, [grade]: stat[grade] + 1 });
    setShown(false); setI(i + 1);
    if (grade === 'easy') success();
  };
  const left = dueCards(notes).length - (done ? 0 : 0);

  if (queue.length === 0) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={onBack} label="رجوع إلى مفكرتي" />
        <Txt size={24} weight="800" accessibilityRole="header">مراجعة البطاقات</Txt>
        <EmptyState state="celebrate" message="لا توجد بطاقات مستحقة اليوم، أحسنت! أضف بطاقات سؤال وجواب، أو احفظ الإجابات النموذجية كبطاقات من الأسئلة الكتابية." />
      </ScrollView>
    );
  }
  if (done) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Txt size={24} weight="800" accessibilityRole="header">انتهت مراجعة اليوم</Txt>
        <Card>
          <Txt weight="700">{`راجعت ${queue.length} بطاقات`}</Txt>
          <Txt color={theme.sub}>{`بسهولة: ${stat.easy}، بصعوبة: ${stat.hard}، لم أعرفها: ${stat.again}`}</Txt>
          <Txt color={theme.sub} style={{ marginTop: 6 }}>سيعرض لك التطبيق كل بطاقة في موعدها: بعد يوم أو 3 أيام أو أسبوع بحسب معرفتك لها.</Txt>
        </Card>
        <Btn title="العودة إلى مفكرتي" onPress={onBack} />
      </ScrollView>
    );
  }
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Txt weight="700">{`بطاقة ${i + 1} من ${queue.length}`}</Txt>
      <Bar percent={(i / queue.length) * 100} label="تقدم المراجعة" />
      <Card>
        <Txt color={theme.sub} size={13}>{n.kind === 'definition' ? 'ما التعريف؟' : 'السؤال'}</Txt>
        <Txt size={21} weight="800" style={{ marginTop: 4 }}>{n.title}</Txt>
        <Txt size={13} color={theme.sub} style={{ marginTop: 4 }}>{`لماذا الآن؟ ${dueInfo(n).reason}`}</Txt>
        {shown ? <Txt size={18} style={{ marginTop: 10 }} color={theme.primary}>{n.body}</Txt> : <Txt color={theme.sub} style={{ marginTop: 10 }}>قل الجواب بصوتك أولاً، ثم اكشفه.</Txt>}
      </Card>
      {!shown ? <Btn title="أظهر الجواب" onPress={() => setShown(true)} /> : (
        <>
          <Txt weight="700" style={{ marginVertical: 6 }}>كيف كانت إجابتك؟</Txt>
          <Btn title="عرفتها بسهولة" onPress={() => rate('easy')} />
          <Btn title="عرفتها بصعوبة" kind="outline" onPress={() => rate('hard')} />
          <Btn title="لم أعرفها" kind="outline" onPress={() => rate('again')} />
        </>
      )}
      <Btn title="إنهاء المراجعة" kind="outline" onPress={onBack} />
    </ScrollView>
  );
}
