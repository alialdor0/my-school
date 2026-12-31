import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { STAGES } from '../data/stages';
import { STAGE_ENCOURAGE, STAGE_STYLE } from '../data/subjectStyle';
import { contentStatusOf } from '../data/contentStatus';
import { Back, Card, Txt } from '../components/UI';
import BiboCharacter from '../components/BiboCharacter';

// mode='stage': اختيار المرحلة. mode='grade': اختيار الصف داخل المرحلة.
export default function Pick({ mode, stageId, canBack, onBack, onStage, onGrade }) {
  const { theme, gradeId } = useApp();
  const stage = STAGES.find((s) => s.id === stageId);
  const items = mode === 'stage' ? STAGES : stage ? stage.grades : [];
  const title = mode === 'stage' ? 'اختر المرحلة الدراسية' : `اختر الصف (${stage ? stage.name : ''})`;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {canBack ? <Back onPress={onBack} /> : null}
        {mode === 'stage' && !canBack ? <Txt size={22} weight="800" accessibilityRole="header" style={{ marginTop: 16 }}>مرحباً بك في رحلتك التعليمية</Txt> : null}
        <Txt size={26} weight="800" accessibilityRole="header" style={{ marginTop: 12, marginBottom: 8 }}>{title}</Txt>
        {mode === 'grade' && stage && STAGE_ENCOURAGE[stage.id] ? <Txt color={theme.sub} style={{ marginBottom: 12 }}>{STAGE_ENCOURAGE[stage.id]}</Txt> : null}
        <BiboCharacter state="welcome" size={64} layout="row" silent={canBack} style={{ marginBottom: 12 }}
          message={mode === 'stage' ? 'اختر مرحلتك لنبدأ معاً.' : 'اختر صفك، وسأجهّز لك كتبه وأسئلته.'} />
        {items.map((it) => (
          <Pressable
            key={it.id} accessibilityRole="button" accessibilityLabel={it.name}
            accessibilityState={{ selected: it.id === gradeId }}
            onPress={() => (mode === 'stage' ? onStage(it.id) : onGrade(it.id))}>
            <Card style={{ borderColor: it.id === gradeId ? theme.primary : (mode === 'stage' && STAGE_STYLE[it.id] ? STAGE_STYLE[it.id].color : theme.border), borderWidth: it.id === gradeId || mode === 'stage' ? 2 : 1 }}>
              {mode === 'stage' && STAGE_STYLE[it.id] ? (
                <View>
                  <Txt size={34}>{STAGE_STYLE[it.id].icon}</Txt>
                  <Txt size={22} weight="800">{`المرحلة ${it.name}`}</Txt>
                  <Txt color={theme.sub}>{`${STAGE_STYLE[it.id].tag}: ${STAGE_STYLE[it.id].line}`}</Txt>
                </View>
              ) : (
                <View>
                  <Txt size={20} weight="700">{it.name}</Txt>
                  {it.tag ? <Txt size={14} color={theme.sub}>{it.tag}</Txt> : null}
                  {mode === 'grade' ? <Txt size={13} weight="700" color={contentStatusOf(it.id).state === 'verified' ? theme.primary : theme.danger}>{`${contentStatusOf(it.id).state === 'verified' ? '✓' : '⚠'} ${contentStatusOf(it.id).label}`}</Txt> : null}
                </View>
              )}
            </Card>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
