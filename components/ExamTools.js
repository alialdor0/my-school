// حقيبة الأدوات في شاشة الاختبار: كل أداة تقصر مع الاستعمال حتى تنفد.
import React from 'react';
import { Pressable, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { TOOLS, toolsOf } from '../utils/tools';
import { Txt } from './UI';

export default function ExamTools({ usable, onUse }) {
  const { theme, inv } = useApp();
  const have = toolsOf(inv);
  const list = TOOLS.filter((t) => usable[t.id] !== undefined);
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8 }}>
      {list.map((t) => {
        const left = have[t.id] || 0;
        const off = !usable[t.id] || !left;
        return (
          <Pressable key={t.id} disabled={off} onPress={() => onUse(t.id)} accessibilityRole="button"
            accessibilityState={{ disabled: off }} accessibilityLabel={`${t.name}، ${left ? `باقي ${left}` : 'نفدت'}. ${t.desc}`}
            style={{ minWidth: 60, minHeight: 56, marginHorizontal: 4, padding: 6, borderRadius: 12, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.card, alignItems: 'center', opacity: off ? 0.4 : 1 }}>
            <Txt size={22}>{t.emoji}</Txt>
            <View style={{ width: 40, height: 5, borderRadius: 3, backgroundColor: theme.border, marginTop: 2 }}>
              <View style={{ width: Math.round(40 * Math.min(1, left / t.uses)), height: 5, borderRadius: 3, backgroundColor: left <= 1 ? theme.danger : theme.accent }} />
            </View>
            <Txt size={14}>{String(left)}</Txt>
          </Pressable>
        );
      })}
    </View>
  );
}
