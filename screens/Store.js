import { HEART_PRICE, TOOLS, toolsOf } from '../utils/tools';
import { MAX_HEARTS, heartsNow } from '../utils/hearts';
import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { CATS, COLLECTIONS, SEASONS, STORE_ITEMS, currentSeason, findItem, itemState } from '../data/store';
import { findBadge } from '../utils/badges';
import { isOfficialKind } from '../utils/examPolicy';
import { success } from '../utils/feedback';
import { Btn, Card, Chip, H, Row, Txt } from '../components/UI';

const HOW = { buy: 'اشتريته', badge: 'نلته بشارة' };
const dmy = (iso) => { const d = new Date(iso); return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };

export default function Store() {
  const { theme, gems, inv, buy, claim, equip, buyTool, buyHeart, gradeId, progress } = useApp();
  const [cat, setCat] = useState('tool');
  const [tab, setTab] = useState('shop'); // shop | mine
  const gp = progress[gradeId] || {};
  const owned = inv.owned || []; const eq = inv.equipped || {};
  const month = new Date().getMonth() + 1;
  const passedSubjects = useMemo(() => [...new Set((gp.results || []).filter((r) => isOfficialKind(r.kind)).filter((r) => r.percent >= 50).map((r) => r.subject))], [gp.results]);
  const ctx = { owned, gems, badges: gp.badges || {}, passedSubjects, month, badgeName: (id) => (findBadge(id) || {}).name || id };
  const season = SEASONS[currentSeason(month)];

  const onBuy = (it) => Alert.alert('شراء', `شراء ${it.name} مقابل ${it.price} جوهرة؟`, [
    { text: 'إلغاء', style: 'cancel' }, { text: 'شراء', onPress: () => { (it.tool ? buyTool : buy)(it); success(); } },
  ]);
  const items = STORE_ITEMS.filter((i) => i.cat === cat);
  const cols = Object.keys(COLLECTIONS).filter((c) => items.some((i) => i.col === c));
  const log = [...(inv.log || [])].reverse();
  const loggedIds = new Set((inv.log || []).map((x) => x.id));
  const older = owned.filter((id) => !loggedIds.has(id));

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Txt size={26} weight="800" accessibilityRole="header">متجر المكافآت</Txt>
      <Txt color={theme.primary} weight="700">{`رصيدك: ${gems} جوهرة`}</Txt>
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>{`مواسم المتجر: الآن موسم ${season ? season.name : ''}.`}</Txt>
      <Row>
        <Chip label="المتجر" active={tab === 'shop'} onPress={() => setTab('shop')} />
        <Chip label="سجل مقتنياتي" active={tab === 'mine'} onPress={() => setTab('mine')} />
      </Row>

      {tab === 'mine' ? (
        <View>
          <H>مقتنياتي ({owned.length})</H>
          {owned.length === 0 ? <Card><Txt color={theme.sub}>لم تمتلك شيئاً بعد.</Txt></Card> : null}
          {log.map((x, i) => { const it = findItem(x.id); return it ? <Card key={`${x.id}-${i}`}><Txt weight="700">{`${it.emoji || '●'} ${it.name}`}</Txt><Txt color={theme.sub}>{`${HOW[x.how] || 'أُضيف'}، ${dmy(x.at)}`}</Txt></Card> : null; })}
          {older.map((id) => { const it = findItem(id); return it ? <Card key={id}><Txt weight="700">{`${it.emoji || '●'} ${it.name}`}</Txt><Txt color={theme.sub}>اشتريته قبل بدء السجل</Txt></Card> : null; })}
        </View>
      ) : (
        <View>
          <Row style={{ flexWrap: 'wrap' }}>{[['tool', 'أدوات الامتحان'], ...CATS].map(([id, l]) => <Chip key={id} label={l} active={cat === id} onPress={() => setCat(id)} />)}</Row>
          {cat === 'tool' ? (
            <View>
              <Card>
                <Txt weight="700" size={18}>{`❤️ قلوبك: ${heartsNow(gp.hearts).n} من ${MAX_HEARTS}`}</Txt>
                <Btn title={`قلب إضافي (${HEART_PRICE} جوهرة)`} disabled={gems < HEART_PRICE || heartsNow(gp.hearts).n >= MAX_HEARTS} onPress={() => { buyHeart(gradeId); success(); }} />
              </Card>
              {TOOLS.map((t) => (
                <Card key={t.id}>
                  <Txt weight="700" size={18}>{`${t.emoji} ${t.name} (عندك ${toolsOf(inv)[t.id] || 0})`}</Txt>
                  <Txt color={theme.sub}>{t.desc}</Txt>
                  <Btn title={`${t.uses} استعمالات بـ ${t.price} جوهرة`} disabled={gems < t.price} onPress={() => onBuy({ ...t, tool: true })} />
                </Card>
              ))}
            </View>
          ) : null}
          {cols.map((c) => (
            <View key={c}>
              <H>{COLLECTIONS[c]}</H>
              {items.filter((i) => i.col === c).map((it) => {
                const st = itemState(it, ctx); const on = eq[it.cat] === it.id;
                return (
                  <Card key={it.id}>
                    <Row>
                      {it.emoji ? <Txt size={32} style={{ marginLeft: 12 }}>{it.emoji}</Txt>
                        : <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: it.color, marginLeft: 12 }} />}
                      <View style={{ flex: 1 }}>
                        <Txt weight="700" size={18}>{it.name}</Txt>
                        <Txt color={st.kind === 'locked' ? theme.sub : theme.text}>{st.text}</Txt>
                      </View>
                    </Row>
                    {st.kind === 'owned' ? <Btn title={on ? 'مستخدم الآن (اضغط للإلغاء)' : 'استخدام'} kind={on ? 'outline' : 'primary'} onPress={() => equip(it.cat, on ? null : it.id)} /> : null}
                    {st.kind === 'claim' ? <Btn title="استلم مجاناً" onPress={() => { claim(it); success(); }} /> : null}
                    {st.kind === 'buy' ? <Btn title={`شراء (${it.price} جوهرة)`} onPress={() => onBuy(it)} /> : null}
                    {st.kind === 'poor' ? <Btn title={`شراء (${it.price} جوهرة)`} disabled onPress={() => {}} /> : null}
                  </Card>
                );
              })}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
