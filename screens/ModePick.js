// اختيار طريقة الاختبار عند وجود أسئلة كتابية: كل الأسئلة (الدرجة كاملة)، أو بلا كتابة (تُحتسب أيضاً لكن درجتها العظمى أقل).
// الاختبار الشفهي في المتابعة الأسرية فقط.
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { GATED } from '../utils/exam';
import { NO_WRITE_CAP, isOfficialKind } from '../utils/examPolicy';
import { modeLine } from '../utils/examModes';
import { Back, Btn, Card, Chip, Pill, Row, Txt } from '../components/UI';

export default function ModePick({ exam, onChoose, onBack }) {
  const { theme, updateSettings } = useApp();
  const [remember, setRemember] = useState(false);
  const total = exam.questions.length;
  const written = exam.questions.filter((q) => GATED.includes(q.type)).length;
  const official = isOfficialKind(exam.kind);
  const choose = (mode) => { if (remember) updateSettings({ modePref: mode }); onChoose(mode); };
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع" />
      <Txt size={26} weight="800" accessibilityRole="header">كيف تريد أن تختبر؟</Txt>
      <Txt color={theme.sub}>{exam.title}</Txt>
      <Txt size={13} color={theme.sub} style={{ marginBottom: 10 }}>{modeLine(exam)}</Txt>

      <Card style={{ borderColor: theme.primary, borderWidth: 2 }}>
        <Row style={{ alignItems: 'center' }}>
          <Txt size={36} style={{ marginStart: 12 }}>📝</Txt>
          <View style={{ flex: 1 }}>
            <Txt size={20} weight="800">كل الأسئلة</Txt>
            <Txt size={13} color={theme.sub}>التحدي الكامل: كل أنواع الأسئلة</Txt>
          </View>
        </Row>
        <Txt style={{ marginTop: 8 }}>{`${total} سؤالاً، منها ${written} أسئلة كتابية.`}</Txt>
        <Row style={{ flexWrap: 'wrap', marginTop: 8 }}>
          <Pill icon="🎯" label="الدرجة كاملة حتى 100" />
          {official ? <Pill icon="💎" label="أعلى جواهر" /> : null}
        </Row>
        <Btn title="ابدأ بكل الأسئلة" onPress={() => choose('all')} />
      </Card>

      <Card>
        <Row style={{ alignItems: 'center' }}>
          <Txt size={36} style={{ marginStart: 12 }}>⚡</Txt>
          <View style={{ flex: 1 }}>
            <Txt size={20} weight="800">بدون كتابة</Txt>
            <Txt size={13} color={theme.sub}>أسرع، بالاختيار والترتيب والوصل</Txt>
          </View>
        </Row>
        <Txt style={{ marginTop: 8 }}>{`${total - written} سؤالاً: اختيار من متعدد، صح وخطأ، ترتيب، وصل، وإكمال كلمة.`}</Txt>
        <Row style={{ flexWrap: 'wrap', marginTop: 8 }}>
          {official ? <Pill icon="⚖️" label={`الدرجة العظمى ${NO_WRITE_CAP} من 100`} a11yLabel={`الدرجة العظمى ${NO_WRITE_CAP} من مئة`} /> : <Pill icon="🧩" label="تدريب بلا درجة رسمية" />}
          {official ? <Pill icon="📊" label="تُحتسب في معدلك" /> : null}
        </Row>
        {official ? <Txt size={13} color={theme.sub} style={{ marginTop: 6 }}>تُحتسب في معدلك وجواهرك أيضاً، لكن بدرجة أقل من الاختبار بكل الأسئلة، ويمكنك إعادته بكل الأسئلة لتصل إلى 100.</Txt> : null}
        <Btn title="ابدأ بلا كتابة" kind="outline" disabled={total - written === 0} onPress={() => choose('nowrite')} />
      </Card>

      <Row><Chip label={remember ? '✓ تذكّر اختياري ولا تسألني مرة أخرى' : 'تذكّر اختياري ولا تسألني مرة أخرى'} active={remember} onPress={() => setRemember(!remember)} /></Row>
    </ScrollView>
  );
}
