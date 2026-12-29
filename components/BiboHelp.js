import React from 'react';
import { Alert, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { helpPenaltyPct, offerLine } from '../utils/biboHelp';
import BiboCharacter from './BiboCharacter';
import { Btn, Card, Txt } from './UI';

// مساعدة بيبو في التدريب: لا يظهر إلا زر. عند الضغط يشرح ما سيفعله وكم يخصم، والأولى مجانية.
export default function BiboHelp({ steps, n, lines, onAsk }) {
  const { theme } = useApp();
  const left = steps.length - n;
  const ask = () => Alert.alert('مساعدة بيبو', offerLine(steps, n), [{ text: 'لا، شكراً', style: 'cancel' }, { text: 'ساعدني', onPress: onAsk }]);
  return (
    <View style={{ marginTop: 8 }}>
      {n ? (
        <Card>
          <BiboCharacter key={n} state="idea" size={48} layout="row" message={lines[lines.length - 1]} />
          {lines.slice(0, -1).map((l, i) => <Txt key={i} size={14} color={theme.sub} style={{ marginTop: 6 }}>{`• ${l}`}</Txt>)}
          {helpPenaltyPct(n) ? <Txt size={14} weight="700" color={theme.danger} style={{ marginTop: 6 }}>{`الخصم: ${helpPenaltyPct(n)}٪`}</Txt> : null}
        </Card>
      ) : null}
      {left > 0 ? <Btn title={n ? '🐦 مساعدة أخرى' : '🐦 ساعدني يا بيبو'} kind="outline" onPress={ask} /> : null}
    </View>
  );
}
