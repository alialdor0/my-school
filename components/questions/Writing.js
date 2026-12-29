import { useState } from 'react';
import { announce } from '../../utils/announce';
import { Alert, Text, View } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Btn, Card, Field, Txt } from '../UI';
import AnswerBlock from '../AnswerBlock';
import Explain from '../Explain';
import WriteHelper from '../WriteHelper';
import BiboCharacter from '../BiboCharacter';
import { FILL_PENALTY, HINT_COST, hintsExhausted, penaltyOf, writingHintStep } from '../../utils/hints';
import { PRACTICE_PASS, qTitle } from '../../utils/exam';
import { lookupQ } from '../../utils/qindex';
import { mergeNotes } from '../../utils/notes';
import { AUTO_PASS, answerHint, answerKeyboard, checkCopy, checkOwn, copyAccuracy, isLatin, isNumericAnswer, judgeAnswer, minWords, wordsOf } from '../../utils/arabic';
import { Opt } from './Basic';

export function Marks({ items, own }) {
  const { theme } = useApp();
  if (!items.length) return null;
  const ok = items.filter((x) => x.s === 'ok').length;
  const bad = items.filter((x) => x.s === 'bad').length;
  const label = `كلمات صحيحة ${ok}، وكلمات خاطئة ${bad}`;
  return (
    <View style={{ marginVertical: 8 }} accessible accessibilityLabel={label}>
      <Txt>
        {items.map((x, i) => (
          <Text key={i} style={{ color: x.s === 'ok' ? theme.primary : x.s === 'bad' ? theme.danger : theme.sub, fontWeight: '700' }}>
            {`${x.s === 'ok' ? '✓' : x.s === 'bad' ? '✗' : '…'} ${x.w}   `}
          </Text>
        ))}
      </Txt>
      <Txt size={14} color={theme.sub}>{own ? `${label}. الأخضر: كلمة وردت في الإجابة النموذجية، والأحمر: لم ترد فيها، وقد تكون صحيحة بصياغة أخرى.` : label}</Txt>
    </View>
  );
}

// حفظ الإجابة النموذجية كبطاقة سؤال وجواب في مفكرتي لمراجعتها لاحقاً.
export function SaveCard({ q, model }) {
  const { gradeId, progress, updateProgress } = useApp();
  const notes = (progress[gradeId] && progress[gradeId].notes) || [];
  const key = `qcard:${q.id}`;
  const has = notes.some((n) => n.key === key);
  const save = () => {
    const h = lookupQ(gradeId, q.id);
    updateProgress(gradeId, { notes: mergeNotes(notes, [{ kind: 'card', key, title: qTitle(q), body: model, subject: h ? h.subject : undefined, link: h && h.ch ? { bookId: h.book.id, chapterId: h.ch.id, label: h.ch.title } : undefined }]) });
  };
  return <Opt label={has ? '✓ محفوظة في مفكرتي كبطاقة' : 'احفظها في مفكرتي كبطاقة للمراجعة'} selected={has} onPress={has ? undefined : save} />;
}

// كتلة الكتابة بحقل واحد: يكتب الطالب إجابته، وعند 3 كلمات يطلب النموذج، فيظهر النموذج ويُفرَّغ الحقل نفسه
// لينقل الطالب الإجابة النموذجية إليه (تمرين غير مباشر)، ثم يقيّم إجابته الأولى. الأسئلة الحرة لا تُنقل.
// قبل ظهور النموذج يستطيع الطالب الاستعانة بتلميح (الكلمة التالية تُكتب في الحقل عنه، ويُخصم 10٪)،
// أو تعبئة الإجابة كاملة (يُخصم 50٪ من درجة السؤال)، ويُسجَّل ذلك عليه ويظهر في نتيجته.
export function Writing({ q, model, answer, onChange, free, label, need }) {
  const { theme } = useApp();
  const a = answer || {};
  const [said, setSaid] = useState('');
  const shown = !!a.shown;
  const filled = !!a.filled;
  const typedWords = wordsOf(shown ? a.orig : a.text).length;
  const ready = typedWords >= need;
  const acc = copyAccuracy(a.text, model);
  const passed = shown && (free || filled || acc >= PRACTICE_PASS);
  const pct = Math.round(penaltyOf(a) * 100);
  const canAssist = !free && !shown;
  const reveal = () => onChange({ ...a, shown: true, orig: a.text || '', text: free ? a.text : '' });
  const hint = () => {
    const st = writingHintStep(q, a.text, model, a.hints || 0);
    if (!st) return;
    const hints = (a.hints || 0) + 1;
    const pct2 = Math.round(penaltyOf({ hints }) * 100);
    onChange({ ...a, text: st.kind === 'word' ? st.text : (a.text || ''), hints });
    setSaid(`${st.line} خُصم حتى الآن ${pct2}٪ من درجة السؤال.`);
    announce(`بيبو: ${st.line} الخصم الحالي ${pct2} بالمئة`);
  };
  const fill = () => Alert.alert('بيبو يسألك', `هل تريدني أن أكتب لك الإجابة؟ ستُكتب الإجابة النموذجية في الحقل، ويُخصم ${Math.round(FILL_PENALTY * 100)}٪ من درجة هذا السؤال، ويُسجَّل ذلك في نتيجتك. هل تريد المتابعة؟`, [
    { text: 'إلغاء', style: 'cancel' },
    { text: 'نعم، اكتبها', style: 'destructive', onPress: () => onChange({ ...a, text: model, orig: model, shown: true, filled: true, rate: 1 }) },
  ]);
  return (
    <View>
      {shown ? (
        <Card>
          <AnswerBlock q={q} title="الإجابة النموذجية" text={model} />
          {!free && !filled ? <Txt color={theme.sub} style={{ marginTop: 4 }}>انقل الإجابة النموذجية إلى الحقل أدناه.</Txt> : null}
        </Card>
      ) : null}
      <Field label={shown && !free ? 'الإجابة النموذجية في الحقل' : label} value={a.text || ''} multiline latin={isLatin(model)} accessibilityHint={answerHint(model)}
        placeholder={shown && !free ? 'اكتب الإجابة النموذجية هنا' : 'اكتب إجابتك هنا'} onChangeText={(text) => onChange({ ...a, text })} />
      {!shown && free ? <WriteHelper q={q} model={model} text={a.text || ''} defer onText={(text) => onChange({ ...a, text })} /> : null}
      {filled || a.hints ? (
        <View accessible accessibilityLiveRegion="polite">
          <Txt size={14} weight="700" color={theme.danger}>{filled ? `سُجّلت تعبئة الإجابة. خُصم ${pct}٪ من درجة هذا السؤال.` : `استعنت بـ ${a.hints} من التلميحات. الخصم من درجة هذا السؤال: ${pct}٪.`}</Txt>
        </View>
      ) : null}
      {!shown ? (
        <View>
          {free ? <Txt size={14} color={theme.sub}>{`عدد كلماتك: ${wordsOf(a.text).length}`}</Txt> : <Marks items={checkOwn(a.text, model)} own />}
          <Btn title="أظهر الإجابة النموذجية" disabled={!ready} onPress={reveal} />
          {!ready ? <Txt size={14} color={theme.sub} style={{ marginTop: 6 }}>{`اكتب ${need} ${need > 2 && need <= 10 ? 'كلمات' : 'كلمة'} على الأقل لتظهر الإجابة النموذجية. كتبت ${typedWords}.`}</Txt> : null}
          {canAssist ? (
            <View style={{ marginTop: 6 }}>
              <BiboCharacter key={a.hints || 0} state={a.hints ? 'idea' : 'thinking'} silent={!a.hints} size={52} layout="row"
                message={said || `فكّر واكتب ما تعرفه. وإن احتجت فاسألني، لكن كل تلميح يخصم ${Math.round(HINT_COST * 100)}٪ من درجة السؤال.`} />
              <Btn title={`اسأل بيبو عن تلميح (خصم ${Math.round(HINT_COST * 100)}٪)`} kind="outline" disabled={hintsExhausted(a.text, model)} onPress={hint} />
              <Btn title={`اطلب من بيبو كتابة الإجابة كاملة (خصم ${Math.round(FILL_PENALTY * 100)}٪)`} kind="outline" onPress={fill} />
              <Txt size={13} color={theme.sub}>{`يبدأ بيبو بالإرشاد (أين تبحث، ثم أول حرف) قبل أن يعطيك الكلمة. لا يزيد الخصم عن ${Math.round(FILL_PENALTY * 100)}٪ مهما كثرت المساعدة.`}</Txt>
            </View>
          ) : null}
        </View>
      ) : free ? null : (
        <View>
          <Marks items={checkCopy(a.text, model)} />
          <View accessible accessibilityLiveRegion="polite">
            <Txt weight="700" color={passed ? theme.primary : theme.sub}>{`دقتك ${Math.round(acc * 100)}٪. ${passed ? 'أحسنت، تمرّنت على الإجابة.' : `تحتاج إلى ${Math.round(PRACTICE_PASS * 100)}٪ لتنتقل.`}`}</Txt>
          </View>
        </View>
      )}
      {passed ? (
        <View>
          {filled ? null : (
            <View>
              <Txt weight="700" style={{ marginVertical: 8 }}>قيّم إجابتك الأولى بصدق لتنتقل إلى السؤال التالي</Txt>
              <Opt label="إجابتي صحيحة" selected={a.rate === 1} onPress={() => onChange({ ...a, rate: 1 })} />
              <Opt label="إجابتي ناقصة" selected={a.rate === 0.5} onPress={() => onChange({ ...a, rate: 0.5 })} />
              <Opt label="إجابتي خاطئة" selected={a.rate === 0} onPress={() => onChange({ ...a, rate: 0 })} />
            </View>
          )}
          <SaveCard q={q} model={model} />
        </View>
      ) : null}
    </View>
  );
}

// كتابة إجابة تُصحَّح تلقائياً: الحقل رقمي إن كان الجواب رقماً وإلا حقل كتابة. يكتب الطالب ثم «أرسل إجابتي»،
// فتُعدّ صحيحة إذا طابقت النموذج 80٪ فأكثر، ويظهر النموذج وشرحه وتعليق بيبو. قبل الإرسال يستطيع الطالب أن يسأل بيبو عن تلميح
// (10٪ لكل تلميح) أو أن يطلب منه كتابة الإجابة (50٪). في الاختبار الموقّت (defer) تُحفظ الإجابة دون إظهار النتيجة، ولا مساعدة.
export function WritingAuto({ q, model, answer, onChange, label, defer }) {
  const { theme } = useApp();
  const a = answer || {};
  const [said, setSaid] = useState('');
  const submitted = !!a.submitted;
  const filled = !!a.filled;
  const numeric = isNumericAnswer(model);
  const pct = Math.round(penaltyOf(a) * 100);
  const empty = !String(a.text || '').trim();
  const target = q.match && model === q.model ? q.match : model;
  const j = submitted ? judgeAnswer(a.orig !== undefined ? a.orig : a.text, target) : null;
  const send = () => {
    const r = judgeAnswer(a.text, target);
    onChange({ ...a, submitted: true, shown: true, orig: a.text || '', rate: r.pass ? 1 : Math.round(r.similarity * 100) / 100, auto: Math.round(r.similarity * 100) });
  };
  const hint = () => {
    const st = writingHintStep(q, a.text, model, a.hints || 0);
    if (!st) return;
    const hints = (a.hints || 0) + 1;
    const pct2 = Math.round(penaltyOf({ hints }) * 100);
    onChange({ ...a, text: st.kind === 'word' ? st.text : (a.text || ''), hints });
    setSaid(`${st.line} خُصم حتى الآن ${pct2}٪ من درجة السؤال.`);
    announce(`بيبو: ${st.line} الخصم الحالي ${pct2} بالمئة`);
  };
  const fill = () => Alert.alert('بيبو يسألك', `هل تريدني أن أكتب لك الإجابة؟ ستُكتب الإجابة النموذجية ويُخصم ${Math.round(FILL_PENALTY * 100)}٪ من درجة هذا السؤال، ويُسجَّل ذلك في نتيجتك.`, [
    { text: 'إلغاء', style: 'cancel' },
    { text: 'نعم، اكتبها', style: 'destructive', onPress: () => onChange({ ...a, text: model, orig: model, shown: true, submitted: true, filled: true, rate: 1, auto: 100 }) },
  ]);
  const exhausted = numeric ? !writingHintStep(q, a.text, model, a.hints || 0) : hintsExhausted(a.text, model);

  return (
    <View>
      <Field label={label} value={a.text || ''} multiline={!numeric} editable={!submitted} keyboardType={numeric ? answerKeyboard(model) : 'default'}
        latin={numeric ? false : isLatin(model)} placeholder={numeric ? 'اكتب الرقم' : 'اكتب إجابتك هنا'} accessibilityHint={answerHint(model)} onChangeText={(text) => onChange({ ...a, text })} />
      {!submitted ? (
        <WriteHelper q={q} model={model} text={a.text || ''} numeric={numeric} defer={defer} bankOpen={!!a.bank}
          onText={(text) => onChange({ ...a, text })} onOpenBank={() => { onChange({ ...a, bank: true }); announce('فُتح بنك الكلمات'); }} />
      ) : null}
      {filled || a.hints || a.bank ? (
        <View accessible accessibilityLiveRegion="polite">
          <Txt size={14} weight="700" color={theme.danger}>{filled ? `كتب بيبو الإجابة بطلبك. خُصم ${pct}٪ من درجة هذا السؤال.` : `استعنت ${[a.hints ? `بـ ${a.hints} من التلميحات` : '', a.bank ? 'ببنك الكلمات' : ''].filter(Boolean).join(' و')}. الخصم من درجة هذا السؤال: ${pct}٪.`}</Txt>
        </View>
      ) : null}
      {!submitted ? (
        <View>
          <Btn title="أرسل إجابتي" disabled={empty} onPress={send} />
          {!defer ? (
            <View style={{ marginTop: 6 }}>
              <BiboCharacter key={a.hints || 0} state={a.hints ? 'idea' : 'thinking'} silent={!a.hints} size={52} layout="row"
                message={said || `اكتب ما تعرفه ثم أرسل إجابتك. وإن احتجت فاسألني، لكن كل تلميح يخصم ${Math.round(HINT_COST * 100)}٪ من درجة السؤال.`} />
              <Btn title={`اسأل بيبو عن تلميح (خصم ${Math.round(HINT_COST * 100)}٪)`} kind="outline" disabled={exhausted} onPress={hint} />
              <Btn title={`اطلب من بيبو كتابة الإجابة (خصم ${Math.round(FILL_PENALTY * 100)}٪)`} kind="outline" onPress={fill} />
              <Txt size={13} color={theme.sub}>{`درجتك بقدر تطابق إجابتك مع النموذج، ومن ${Math.round(AUTO_PASS * 100)}٪ فأكثر درجة كاملة. لا يزيد الخصم عن ${Math.round(FILL_PENALTY * 100)}٪.`}</Txt>
            </View>
          ) : null}
        </View>
      ) : defer ? (
        <Card><Txt weight="700">تم حفظ إجابتك. تظهر النتيجة والإجابة النموذجية بعد تسليم الاختبار.</Txt></Card>
      ) : (
        <View>
          <Card style={{ borderColor: j.pass ? theme.primary : theme.danger, borderWidth: 2 }}>
            <View accessible accessibilityLiveRegion="polite">
              <Txt size={20} weight="800" color={j.pass ? theme.primary : theme.danger}>{j.pass ? '✓ صح' : j.similarity > 0 ? `◐ تطابقت إجابتك ${Math.round(j.similarity * 100)}٪ وأخذت درجتها` : '✗ خطأ'}</Txt>
              {filled || a.hints || a.bank ? <Txt color={theme.sub}>{`خُصم ${pct}٪ لمساعدة بيبو.`}</Txt> : null}
            </View>
          </Card>
          {!numeric && !filled ? <Card><Txt weight="700">كلماتك مقارنة بالنموذج</Txt><Marks own items={checkOwn(a.orig !== undefined ? a.orig : a.text, target)} /></Card> : null}
          <Card><AnswerBlock q={q} answer={a} title="الإجابة النموذجية" text={model} withExplain={false} /></Card>
          <Explain q={q} answer={a} />
        </View>
      )}
    </View>
  );
}

export function Self({ q, answer, onChange, defer }) {
  // الإنشاء والأسئلة المفتوحة يقيّمها الطالب؛ وأسئلة autoMatch تُصحَّح بنسبة التطابق.
  if (!q.free || q.autoMatch) return <WritingAuto q={q} model={q.model} answer={answer} onChange={onChange} label="إجابتك" defer={defer} />;
  return <Writing q={q} model={q.model} answer={answer} onChange={onChange} free label="إجابتك" need={q.min || minWords(q.model)} />;
}

export function TFX({ answer, onChange }) {
  const a = answer || {};
  return (
    <View>
      <Opt read label="صح" selected={a.v === true} onPress={() => onChange({ ...a, v: true })} />
      <Opt read label="خطأ" selected={a.v === false} onPress={() => onChange({ ...a, v: false })} />
    </View>
  );
}

// أجب عن (ن) فقط من عدة فقرات.
