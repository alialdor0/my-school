// درس مصغر بعد الإجابة: شرح مبسط، مثال من الباب، خطأ شائع، سؤال فحص فوري، ورابط الباب.
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useApp } from '../context/AppContext';
import { explainLayers } from '../utils/explain';
import { correctText, gradeQuestion, isAnswered } from '../utils/exam';
import Question from './Questions';
import { lookupQ } from '../utils/qindex';
import { Btn, Card, Txt } from './UI';

const Tag = ({ reviewed, draft }) => { const { theme } = useApp(); return <Txt size={12} color={reviewed ? theme.primary : theme.sub}>{reviewed ? '✓ شرح مراجع' : draft ? 'مكتوب يدوياً مع السؤال، قيد مراجعة المعلم' : 'مستخرج آلياً من ملخص الباب'}</Txt>; };

export default function MicroLesson({ q, answer, onOpenChapter }) {
  const { theme, gradeId, logActivity, recordEvents } = useApp();
  const L = useMemo(() => explainLayers(gradeId, q, answer), [gradeId, q.id, answer]);
  const [ans, setAns] = useState(undefined); const [res, setRes] = useState(null);
  const empty = !L.simple && !L.example && !L.commonMistake && !L.checkQuestion;
  const check = () => {
    const f = gradeQuestion(L.checkQuestion, ans); const ok = f >= 1; setRes(ok ? 'ok' : 'bad');
    logActivity(gradeId, { questions: 1, correct: ok ? 1 : 0 });
    recordEvents(gradeId, [{ type: 'question_answered', q: L.checkQuestion.id, f, s: (lookupQ(gradeId, L.checkQuestion.id) || {}).subject }]);
  };
  return (
    <Card style={{ marginTop: 8, borderColor: theme.accent, borderWidth: 2 }}>
      <Txt weight="800" size={18} accessibilityRole="header">درس مصغر</Txt>
      {empty ? <Txt color={theme.sub}>لا يوجد شرح إضافي لهذا السؤال بعد. راجع ملخص الباب.</Txt> : null}
      {L.simple ? <View style={{ marginTop: 6 }}><Txt weight="700">1) الفكرة بإيجاز{L.simple.title ? `: ${L.simple.title}` : ''}</Txt><Txt>{L.simple.text}</Txt><Tag reviewed={L.simple.reviewed} draft={L.simple.draft} /></View> : null}
      {L.example ? <View style={{ marginTop: 8 }}><Txt weight="700">2) مثال</Txt><Txt>{L.example.text}</Txt><Tag reviewed={L.example.reviewed} /></View> : null}
      {L.commonMistake ? <View style={{ marginTop: 8 }}><Txt weight="700" color={theme.danger}>3) الخطأ الشائع</Txt><Txt>{L.commonMistake.text}</Txt><Tag reviewed={L.commonMistake.reviewed} draft={L.commonMistake.draft} /></View> : null}
      {L.checkQuestion ? (
        <View style={{ marginTop: 8 }}>
          <Txt weight="700">4) اختبر فهمك بسؤال قصير</Txt>
          <Question key={L.checkQuestion.id} q={L.checkQuestion} answer={ans} onChange={(v) => { if (!res) setAns(v); }} />
          {!res ? <Btn title="تحقق" kind="outline" disabled={!isAnswered(ans)} onPress={check} />
            : <Txt weight="700" color={res === 'ok' ? theme.primary : theme.danger} accessibilityLiveRegion="polite">{res === 'ok' ? '✓ أحسنت، فهمت.' : `✗ الإجابة الصحيحة: ${correctText(L.checkQuestion)}`}</Txt>}
        </View>
      ) : null}
      {L.source && onOpenChapter ? <Btn title={`راجع الباب: ${L.source.title}`} kind="outline" onPress={() => onOpenChapter(L.source.bookId, L.source.chapterId)} /> : null}
    </Card>
  );
}
