import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { Btn, Pill, Row, Txt } from './UI';
import { levelOf } from '../utils/qlevel';
import { isComplete, qTitle, taskOf, typeLabel } from '../utils/exam';
import { DEFAULT_RATE, speakOnce, stopSpeaking, ttsAvailable } from '../utils/tts';
import { Fill, TF, Choice, Order, Assemble, Match } from './questions/Basic';
import { Self, TFX } from './questions/Writing';

function Pick({ q, answer, onChange, defer }) {
  const { theme } = useApp();
  const a = answer || {};
  const done = q.items.filter((it) => isComplete(it, a[it.id])).length;
  return (
    <View>
      <Txt color={theme.sub} style={{ marginBottom: 10 }}>{`أجب عن ${q.need} فقط من ${q.items.length}. أجبت عن ${done}.`}</Txt>
      {q.items.map((it, i) => {
        const Body = BODY[it.type];
        return (
          <View key={it.id} style={{ marginBottom: 18 }}>
            <Txt size={14} color={theme.sub} style={{ marginBottom: 4 }}>{typeLabel(it)}</Txt>
            <Txt size={18} weight="700" style={{ marginBottom: 10 }}>{`${i + 1}) ${qTitle(it)}`}</Txt>
            <Body q={it} answer={a[it.id]} defer={defer} onChange={(v) => onChange({ ...a, [it.id]: v })} />
          </View>
        );
      })}
    </View>
  );
}


const BODY = { fill: Fill, tf: TF, def: Choice, mcq: Choice, order: Order, match: Match, self: Self, tfx: TFX, pick: Pick, assemble: Assemble };

// نص السؤال للقراءة: السؤال وحده دون الخيارات ودون الإجابة.
const spokenText = (q) => qTitle(q);

export default function Question({ q, answer, onChange, eliminated, defer, revealed }) {
  const { theme, settings } = useApp();
  const Body = BODY[q.type];
  const [speaking, setSpeaking] = useState(false);
  const canSpeak = ttsAvailable();
  // تلميحات السؤال المكتوبة يدوياً (q.hints): تظهر واحداً بعد آخر قبل الإجابة، ولا تظهر في الاختبار الموقّت ولا في السؤال الكتابي (له تلميحات بيبو).
  const [hn, setHn] = useState(0);
  useEffect(() => { setHn(0); }, [q.id]);
  const hints = Array.isArray(q.hints) && q.type !== 'self' && !defer && !revealed ? q.hints : [];
  useEffect(() => () => stopSpeaking(), [q.id]);
  const toggleSpeak = () => {
    if (speaking) { stopSpeaking(); setSpeaking(false); return; }
    if (speakOnce(spokenText(q), settings.voiceRate || DEFAULT_RATE, () => setSpeaking(false))) setSpeaking(true);
  };
  return (
    <View>
      <Row style={{ flexWrap: 'wrap', marginBottom: 6 }}>
        <Pill label={typeLabel(q)} />
        {levelOf(q) ? <Pill icon={levelOf(q).icon} label={levelOf(q).label} a11yLabel={`المستوى: ${levelOf(q).label}. ${levelOf(q).hint}`} /> : null}
      </Row>
      {taskOf(q) ? <Txt size={14} weight="700" color={theme.primary} style={{ marginBottom: 8 }}>{`المطلوب: ${taskOf(q)}`}</Txt> : null}
      {canSpeak ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`${qTitle(q)}. اضغط لسماع السؤال`} accessibilityHint="يقرأ السؤال بصوت عالٍ" onPress={toggleSpeak}
          style={{ marginBottom: 6, padding: 8, borderRadius: 10, backgroundColor: speaking ? `${theme.accent}55` : 'transparent', borderWidth: 1, borderColor: speaking ? theme.accent : 'transparent' }}>
          <Txt size={20} weight="700">{qTitle(q)}</Txt>
        </Pressable>
      ) : <Txt size={20} weight="700" style={{ marginBottom: 16 }}>{qTitle(q)}</Txt>}
      {canSpeak ? <Txt size={12} color={theme.sub} style={{ marginBottom: 12 }}>🔊 اضغط على السؤال لسماعه</Txt> : null}
      <Body q={q} answer={answer} onChange={onChange} eliminated={eliminated} defer={defer} revealed={revealed} />
      {hints.length ? (
        <View style={{ marginTop: 8 }}>
          {hints.slice(0, hn).map((h, i) => <Txt key={i} color={theme.primary} accessibilityLiveRegion="polite" style={{ marginBottom: 4 }}>{`💡 تلميح ${i + 1}: ${h}`}</Txt>)}
          {hn < hints.length ? <Btn title={`💡 تلميح (${hn + 1} من ${hints.length})`} kind="outline" onPress={() => setHn(hn + 1)} /> : null}
        </View>
      ) : null}
    </View>
  );
}
