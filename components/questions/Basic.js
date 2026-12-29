import { salted } from '../../utils/salt';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Chip, Field, Row, Txt } from '../UI';
import { assignMatch, groupLabel, matchGroups } from '../../utils/matchUi';
import BiboCharacter from '../BiboCharacter';
import { speakNow } from '../../utils/speak';
import { shuffledIndices } from '../../utils/exam';
import { DEFAULT_RATE } from '../../utils/tts';
import { answerHint, answerKeyboard, isLatin } from '../../utils/arabic';
import { guideInstruction, lockedIds } from '../../utils/assemble';
import { groupDigits } from '../../utils/numfmt';

// read: عند الضغط تُقرأ الإجابة المختارة وحدها (بصوت قارئ الشاشة إن كان مفعلاً، وإلا بالقراءة الصوتية)، ويمكن إيقافها من الإعدادات.
export function Opt({ label, selected, onPress, disabled, read }) {
  const { theme, settings } = useApp();
  const press = () => {
    if (onPress) onPress();
    if (read && settings.readAnswers !== false) speakNow(label, settings.voiceRate || DEFAULT_RATE);
  };
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: !!selected, disabled: !!disabled }}
      disabled={disabled} onPress={onPress ? press : undefined}
      style={{ borderWidth: 1.5, borderColor: selected ? theme.primary : theme.border, backgroundColor: selected ? theme.primary : theme.card, borderRadius: 12, padding: 14, marginBottom: 10, opacity: disabled ? 0.45 : 1 }}>
      <Txt color={selected ? theme.onPrimary : theme.text} weight={selected ? '700' : '400'}>{label}</Txt>
    </Pressable>
  );
}

export const Fill = ({ q, answer, onChange }) => {
  const kb = answerKeyboard(q.answer, q.accepted || []);
  const numeric = kb !== 'default';
  return <Field label={numeric ? 'اكتب الرقم' : 'إجابتك'} value={answer || ''} onChangeText={onChange} placeholder={numeric ? 'اكتب الرقم' : 'اكتب الإجابة'}
    keyboardType={kb} latin={numeric ? false : isLatin(q.answer)} autoCapitalize="none" accessibilityHint={answerHint(q.answer, q.accepted || [])} />;
};

export const TF = ({ answer, onChange }) => (
  <View>
    <Opt read label="صح" selected={answer === true} onPress={() => onChange(true)} />
    <Opt read label="خطأ" selected={answer === false} onPress={() => onChange(false)} />
  </View>
);

export function Choice({ q, answer, onChange, eliminated }) {
  const order = useMemo(() => shuffledIndices(q.options.length, salted(q.id)), [q.id]);
  const out = eliminated || [];
  return <View>{order.map((i) => (out.includes(i)
    ? <Opt key={i} disabled label={`✗ ${q.options[i]}`} />
    : <Opt read key={i} label={q.options[i]} selected={answer === i} onPress={() => onChange(i)} />))}</View>;
}

export function Order({ q, answer, onChange }) {
  const { theme } = useApp();
  const shown = useMemo(() => shuffledIndices(q.items.length, salted(q.id)), [q.id]);
  const chosen = answer || [];
  return (
    <View>
      <Txt weight="700" style={{ marginBottom: 8 }}>ترتيبك</Txt>
      {chosen.length === 0
        ? <Txt color={theme.sub} style={{ marginBottom: 8 }}>اضغط العناصر بالترتيب الصحيح. اضغط عنصراً مرتباً لإزالته.</Txt>
        : chosen.map((i, n) => <Opt read key={i} selected label={`${n + 1}. ${q.items[i]}`} onPress={() => onChange(chosen.filter((x) => x !== i))} />)}
      <Txt weight="700" style={{ marginTop: 10, marginBottom: 8 }}>العناصر</Txt>
      {shown.filter((i) => !chosen.includes(i)).map((i) => <Opt read key={i} label={q.items[i]} onPress={() => onChange([...chosen, i])} />)}
    </View>
  );
}

// تركيب: جملة مفرّقة أو حروف كلمة أو أرقام عدد. لا كتابة: يضغط الطالب القطع بالترتيب، ويضغط القطعة المرتبة ليعيدها.
// القطع التي كشفها بيبو (revealed) تثبت في أول الجواب ولا تُزال. الجواب المخزَّن مصفوفة معرّفات القطع.
export function Assemble({ q, answer, onChange, revealed }) {
  const { theme } = useApp();
  const picked = Array.isArray(answer) ? answer : [];
  const lock = useMemo(() => lockedIds(q, revealed || 0), [q.id, revealed]);
  useEffect(() => {
    if (!lock.length) return;
    const want = [...lock, ...picked.filter((id) => !lock.includes(id))];
    if (want.length !== picked.length || want.some((v, i) => v !== picked[i])) onChange(want);
  }, [lock]);
  const text = (id) => (q.pool.find((x) => x.id === id) || {}).t;
  // الأعداد والكلمات الإنكليزية تُرتَّب من اليسار إلى اليمين، والكلمات العربية من اليمين إلى اليسار. نحدد الاتجاه صراحةً
  // بدل الاعتماد على row/row-reverse لأنهما تنعكسان تلقائياً على الهاتف الذي لغته عربية (فكانت 73 تظهر 37).
  const ltr = q.mode === 'digits' || !q.parts.some((x) => /[\u0600-\u06FF]/.test(String(x)));
  const dir = { direction: ltr ? 'ltr' : 'rtl', flexDirection: 'row', flexWrap: 'wrap' };
  const built = q.mode === 'digits' ? picked.map(text).join('') : '';
  const left = q.pool.filter((x) => !picked.includes(x.id));
  return (
    <View>
      <BiboCharacter state="thinking" silent size={48} layout="row" message={guideInstruction(q)} />
      <Txt weight="700" style={{ marginTop: 8, marginBottom: 6 }}>{q.mode === 'words' ? 'جملتك' : q.mode === 'digits' ? 'عددك' : 'كلمتك'}</Txt>
      <View style={[{ minHeight: 58, padding: 6, borderRadius: 12, borderWidth: 1.5, borderStyle: 'dashed', alignItems: 'center' }, dir]}>
        {picked.length === 0 ? <Txt size={14}>اضغط على القطع بالترتيب…</Txt> : null}
        {picked.map((id) => (lock.includes(id)
          ? <Chip key={id} active label={text(id)} a11yLabel={`${text(id)} (وضعه بيبو)`} />
          : <Chip key={id} active label={text(id)} a11yLabel={`${text(id)}. اضغط لإزالته`} onPress={() => onChange(picked.filter((x) => x !== id))} />))}
      </View>
      {built ? <Txt size={22} weight="800" color={theme.primary} style={{ marginTop: 6 }} accessibilityLabel={`عددك الآن ${built}`}>{groupDigits(built)}</Txt> : null}
      <Txt weight="700" style={{ marginTop: 12, marginBottom: 6 }}>القطع</Txt>
      <View style={dir}>
        {left.map((x) => <Chip key={x.id} label={x.t} onPress={() => onChange([...picked, x.id])} />)}
      </View>
      {picked.length > lock.length ? <Row><Chip label="مسح" onPress={() => onChange([...lock])} /></Row> : null}
    </View>
  );
}

export function Match({ q, answer, onChange }) {
  const { theme } = useApp();
  const [sel, setSel] = useState(null);
  // الخيار المتكرر نصاً يظهر مرة واحدة ويُستعمل بقدر تكراره (انظر utils/matchUi.js)
  const groups = useMemo(() => matchGroups(q.pairs, shuffledIndices(q.pairs.length, salted(q.id))), [q.id]);
  const a = answer || {};
  const assign = (g) => {
    if (sel === null) return;
    onChange(assignMatch(q.pairs, a, sel, g));
    setSel(null);
  };
  return (
    <View>
      <Txt weight="700" style={{ marginBottom: 8 }}>اختر عنصراً ثم اختر ما يناسبه</Txt>
      {q.pairs.map((p, i) => (
        <Opt read key={i} selected={sel === i} label={a[i] !== undefined ? `${p[0]} ← ${q.pairs[a[i]][1]}` : p[0]} onPress={() => setSel(sel === i ? null : i)} />
      ))}
      <Txt weight="700" color={theme.text} style={{ marginTop: 10, marginBottom: 8 }}>الخيارات</Txt>
      {groups.some((g) => g.cap > 1) ? <Txt size={13} color={theme.sub} style={{ marginBottom: 6 }}>بعض الخيارات تنطبق على أكثر من عنصر، فتُستعمل أكثر من مرة. كتبنا بجانب كل منها كم بقي.</Txt> : null}
      {groups.map((g) => <Opt read key={g.rep} label={groupLabel(q.pairs, a, g)} disabled={sel === null} onPress={() => assign(g)} />)}
    </View>
  );
}

// مؤشر الكلمات: أخضر للكلمة الصحيحة وأحمر للخاطئة، مع رمز ✓ أو ✗ لمن لا يميز الألوان.
