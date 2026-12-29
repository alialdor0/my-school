// أدوات فوق حقل الإجابة: ريشات الطول، بدايات الجمل، رموز الرياضيات، حذف آخر كلمة، وبنك الكلمات.
import React from 'react';
import { Alert, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { MATH_SYMBOLS, append, isList, meter, newPoint, starters, undoWord, wordBank } from '../utils/writeAids';
import { HINT_COST, BANK_HINTS } from '../utils/hints';
import { Btn, Chip, Row, Txt } from './UI';

export default function WriteHelper({ q, model, text, numeric, defer, bankOpen, onText, onOpenBank }) {
  const { theme } = useApp();
  // في الاختبار الموقّت: أدوات الكتابة فقط، بلا ما يدل على الإجابة.
  const heads = numeric || defer ? [] : starters(q, model);
  const m = numeric || defer ? null : meter(text, model);
  const bank = numeric || defer ? null : wordBank(q, model);
  const symbols = numeric || /[=×÷√²³]/.test(`${q.text} ${model}`);
  return (
    <View style={{ marginBottom: 8 }}>
      {m ? (
        <View accessible accessibilityLabel={`طول إجابتك: ${m.feathers} من 5. ${m.line}`} style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginBottom: 6 }}>
          {[1, 2, 3, 4, 5].map((n) => <Txt key={n} size={20} style={{ opacity: n <= m.feathers ? 1 : 0.2, marginEnd: 2 }}>🪶</Txt>)}
          <Txt size={14} color={theme.sub} style={{ marginStart: 8 }}>{m.line}</Txt>
        </View>
      ) : null}
      {heads.length && (heads.length > 3 || !String(text || '').trim()) ? (
        <Row style={{ flexWrap: 'wrap' }}>{heads.map((h) => <Chip key={h} label={h.trim()} a11yLabel={`أضف: ${h.trim()}`} onPress={() => onText(append(text, h))} />)}</Row>
      ) : null}
      {symbols ? <Row style={{ flexWrap: 'wrap' }}>{MATH_SYMBOLS.map((s) => <Chip key={s} label={s} a11yLabel={`أضف الرمز ${s}`} onPress={() => onText(`${text || ''}${s}`)} />)}</Row> : null}
      <Row style={{ flexWrap: 'wrap' }}>
        {!numeric && isList(q) ? <Chip label="➕ نقطة جديدة" onPress={() => onText(newPoint(text))} /> : null}
        {String(text || '').trim() ? <Chip label="⌫ احذف آخر كلمة" onPress={() => onText(undoWord(text))} /> : null}
      </Row>
      {bank && bankOpen ? (
        <View>
          <Txt size={14} weight="700">اضغط الكلمات بالترتيب لتبني إجابتك</Txt>
          <Row style={{ flexWrap: 'wrap' }}>{bank.map((w, i) => <Chip key={`${w}:${i}`} label={w} onPress={() => onText(append(text, w))} />)}</Row>
        </View>
      ) : null}
      {bank && !bankOpen ? <Btn title="🧩 بنك الكلمات" kind="outline" onPress={() => Alert.alert('بنك الكلمات', `تظهر لك كلمات الإجابة مخلوطة فترتبها بالضغط. يُعدّ تلميحين: يُخصم ${Math.round((BANK_HINTS - 1) * HINT_COST * 100)}٪ إن لم تطلب مساعدة قبله، وإلا ${Math.round(BANK_HINTS * HINT_COST * 100)}٪.`, [{ text: 'إلغاء', style: 'cancel' }, { text: 'افتحه', onPress: onOpenBank }])} /> : null}
    </View>
  );
}
