// الاختبار الجماعي المحلي: أكثر من طالب يتناوبون على الجهاز نفسه بالأسئلة نفسها، ولكل طالب نتيجة مستقلة، وإجابات السابق مخفية، ودون إنترنت.
import React, { useRef, useState } from 'react';
import { AccessibilityInfo, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { allQuestions } from '../utils/build';
import { qIndex } from '../utils/qindex';
import { correctText, gradeQuestion, isAnswered, qTitle } from '../utils/exam';
import Question from '../components/Questions';
import BiboCharacter from '../components/BiboCharacter';
import Confetti from '../components/Confetti';
import { cheerFor, placeName, rankPlayers, styleFor, winnersLine } from '../utils/partyUi';
import { Back, Bar, Btn, Card, Chip, Field, H, Row, Txt } from '../components/UI';

const AUTO = ['mcq', 'def', 'tf', 'fill', 'order', 'match', 'assemble'];
const COUNTS = [5, 8, 10, 15, 20, 0]; // 0 = كل المتاح
const shuffle = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };

// صورة اللاعب: دائرة بلون لاعبه وحيوانه، وهي زينة (الاسم هو المقروء)
const Avatar = ({ k, size = 52 }) => {
  const st = styleFor(k);
  return (
    <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: st.color, alignItems: 'center', justifyContent: 'center' }}>
      <Txt size={Math.round(size * 0.55)}>{st.emoji}</Txt>
    </View>
  );
};

export default function Party({ onBack }) {
  const { theme, gradeId, students } = useApp();
  const idx = qIndex(gradeId);
  const [names, setNames] = useState(['الطالب الأول', 'الطالب الثاني']);
  const [subject, setSubject] = useState(idx.subjects[0] || '');
  const [sem, setSem] = useState(0); // 0 = كل الفصول
  const [keys, setKeys] = useState([]); // الوحدات المختارة، فارغة = كل الوحدات
  const [count, setCount] = useState(10);
  const [mix, setMix] = useState(true); // ترتيب مختلف لكل طالب
  const [phase, setPhase] = useState('setup'); // setup | handoff | play | results
  const [qs, setQs] = useState([]);
  const [orders, setOrders] = useState([]);
  const [turn, setTurn] = useState(0);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState({});
  const [round, setRound] = useState(1);
  const all = useRef([]); // إجابات كل طالب تُحفظ في الذاكرة فقط، ولا تُعرض حتى النهاية
  const setName = (k, v) => setNames(names.map((x, j) => (j === k ? v : x)));
  const nm = (k) => (names[k] || '').trim() || `الطالب ${k + 1}`;

  const chapters = idx.chapters.filter((c) => c.subject === subject && (!sem || c.ch.semester === sem));
  const pool = allQuestions(gradeId).filter((h) => h.subject === subject && AUTO.includes(h.q.type)
    && (!sem || (h.ch && h.ch.semester === sem))
    && (!keys.length || (h.ch && keys.includes(`${h.book.id}:${h.ch.id}`))));
  const n = count === 0 ? pool.length : Math.min(count, pool.length);
  const toggleKey = (k) => setKeys(keys.includes(k) ? keys.filter((x) => x !== k) : [...keys, k]);

  const begin = (list) => {
    setQs(list); all.current = names.map(() => ({}));
    setOrders(names.map(() => (mix ? shuffle(list) : list)));
    setTurn(0); setI(0); setAns({}); setPhase('handoff');
    try { AccessibilityInfo.announceForAccessibility(`دور ${nm(0)}`); } catch (e) {}
  };
  const nextOrEnd = () => {
    all.current[turn] = ans;
    if (turn + 1 < names.length) {
      setTurn(turn + 1); setI(0); setAns({}); setPhase('handoff');
      try { AccessibilityInfo.announceForAccessibility(`سلّم الجهاز إلى ${nm(turn + 1)}`); } catch (e) {}
    } else setPhase('results');
  };

  if (phase === 'handoff') {
    const st = styleFor(turn);
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View accessible accessibilityRole="header" accessibilityLabel={`سلّم الجهاز إلى ${nm(turn)}`} style={{ backgroundColor: st.color, borderRadius: 22, alignItems: 'center', paddingVertical: 30, paddingHorizontal: 16, marginBottom: 14 }}>
          <Txt size={64}>{st.emoji}</Txt>
          <Txt size={14} color="#FFFFFF" style={{ marginTop: 6 }}>{turn === 0 ? 'ابدأ المنافسة' : 'جاء دورك'}</Txt>
          <Txt size={30} weight="800" color="#FFFFFF" style={{ textAlign: 'center' }}>{nm(turn)}</Txt>
          <Txt size={15} color="#FFFFFF" style={{ marginTop: 4 }}>{`${turn + 1} من ${names.length} لاعبين`}</Txt>
        </View>
        <Card>
          <Txt weight="700">{`سلّم الجهاز إلى ${nm(turn)}، وسيجيب عن ${qs.length} ${qs.length <= 10 ? 'أسئلة' : 'سؤالاً'}.`}</Txt>
          <Txt color={theme.sub} style={{ marginTop: 6 }}>لن تظهر لك إجابات من سبقك، ولن ترى نتيجتك قبل نهاية الجولة. جاهز؟ ⚡</Txt>
        </Card>
        <Btn title={`🚀 أنا ${nm(turn)}، ابدأ`} onPress={() => setPhase('play')} />
      </ScrollView>
    );
  }
  if (phase === 'play') {
    const list = orders[turn] || qs; const q = list[i]; const last = i === list.length - 1; const st = styleFor(turn);
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <View accessible accessibilityRole="header" accessibilityLabel={`${nm(turn)}: سؤال ${i + 1} من ${list.length}`} style={{ backgroundColor: st.color, borderRadius: 16, flexDirection: 'row-reverse', alignItems: 'center', padding: 12, marginBottom: 8 }}>
          <Txt size={30} style={{ marginStart: 10 }}>{st.emoji}</Txt>
          <View style={{ flex: 1 }}>
            <Txt weight="800" size={18} color="#FFFFFF">{nm(turn)}</Txt>
            <Txt size={14} color="#FFFFFF">{`سؤال ${i + 1} من ${list.length}`}</Txt>
          </View>
        </View>
        <Bar percent={(i / list.length) * 100} label="تقدمك في الجولة" color={st.color} />
        <Txt size={14} color={theme.sub} style={{ textAlign: 'center', marginBottom: 6 }}>{cheerFor(i, list.length)}</Txt>
        <Question key={`${turn}-${q.id}`} q={q} answer={ans[q.id]} onChange={(v) => setAns({ ...ans, [q.id]: v })} />
        <Btn title={last ? (turn + 1 < names.length ? '✅ أنهيت دوري' : '🏁 إنهاء الجولة') : 'التالي'} disabled={!isAnswered(ans[q.id])} onPress={last ? nextOrEnd : () => setI(i + 1)} />
      </ScrollView>
    );
  }
  if (phase === 'results') {
    const ok = (k, q) => gradeQuestion(q, (all.current[k] || {})[q.id]) === 1;
    const rows = names.map((_, k) => { const right = qs.filter((q) => ok(k, q)).length; return { k, right, pct: Math.round((right / qs.length) * 100) }; });
    const ranked = rankPlayers(rows);
    const missed = qs.filter((q) => names.some((_, k) => !ok(k, q)));
    const champ = winnersLine(ranked, nm);
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Confetti run />
        <Txt size={26} weight="800" accessibilityRole="header" style={{ textAlign: 'center' }}>{`🎉 نتائج الجولة${round > 1 ? ` ${round}` : ''} 🎉`}</Txt>
        <BiboCharacter state="celebrate" message={champ} size={64} layout="row" />
        <Txt color={theme.sub} size={13} style={{ marginBottom: 8, textAlign: 'center' }}>كل طالب أجاب بنفسه عن الأسئلة نفسها. هذه النتائج لا تُحفظ في سجل أحد.</Txt>
        {ranked.map((r) => {
          const st = styleFor(r.k);
          return (
            <Card key={r.k} style={{ borderColor: r.rank === 1 ? '#F59E0B' : theme.border, borderWidth: r.rank === 1 ? 2.5 : 1 }}>
              <View accessible accessibilityLabel={`المركز ${placeName(r.rank)}: ${nm(r.k)}، ${r.right} صحيحة من ${qs.length}، ${r.pct} بالمئة`} style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                <Txt size={32} style={{ width: 44, textAlign: 'center' }}>{r.medal || `${r.rank}`}</Txt>
                <Avatar k={r.k} size={46} />
                <View style={{ flex: 1, marginEnd: 10 }}>
                  <Txt weight="800" size={19}>{nm(r.k)}</Txt>
                  <Txt color={theme.sub}>{`${r.right} صحيحة من ${qs.length} (${r.pct}%)`}</Txt>
                </View>
              </View>
              <Bar percent={r.pct} color={st.color} label={nm(r.k)} />
            </Card>
          );
        })}
        <H>كل سؤال وكل طالب</H>
        {qs.map((q, qi) => (
          <Card key={q.id}>
            <Txt weight="700">{`${qi + 1}) ${qTitle(q)}`}</Txt>
            <Txt color={theme.primary} style={{ marginTop: 2 }}>{`الإجابة الصحيحة: ${correctText(q)}`}</Txt>
            <Txt color={theme.sub} style={{ marginTop: 4 }}>{names.map((_, k) => `${nm(k)}: ${ok(k, q) ? '✓ صح' : '✗ خطأ'}`).join('   ')}</Txt>
          </Card>
        ))}
        {missed.length ? <Btn title={`جولة جديدة بالأسئلة التي أخطأ فيها أحدهم (${missed.length})`} onPress={() => { setRound(round + 1); begin(shuffle(missed)); }} /> : <Card><Txt weight="700">أجاب الجميع عن كل الأسئلة بصورة صحيحة. أحسنتم.</Txt></Card>}
        <Btn title="جولة جديدة بأسئلة مختلفة" kind="outline" onPress={() => { setRound(1); setPhase('setup'); }} />
      </ScrollView>
    );
  }
  const regs = students.map((s) => s.user.name).filter((x) => !names.includes(x));
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={28} weight="800" accessibilityRole="header">🎉 الاختبار الجماعي</Txt>
      <BiboCharacter state="celebrate" message="تنافسوا بروح طيبة! لكل لاعب لونه وحيوانه، ولكل منكم دوره ونتيجته." size={56} layout="row" />
      <Txt color={theme.sub} style={{ marginBottom: 8 }}>تناوبوا على الجهاز نفسه، دون إنترنت.</Txt>
      <H size={17}>👥 اللاعبون</H>
      {names.map((x, k) => (
        <View key={k} style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
          <Avatar k={k} />
          <View style={{ flex: 1, marginEnd: 10 }}><Field label={`اسم اللاعب ${k + 1} (${styleFor(k).name})`} value={x} onChangeText={(v) => setName(k, v)} /></View>
        </View>
      ))}
      <Row style={{ flexWrap: 'wrap' }}>
        {names.length < 4 ? <Chip label="إضافة طالب" onPress={() => setNames([...names, `الطالب ${names.length + 1}`])} /> : null}
        {names.length > 2 ? <Chip label="حذف الأخير" onPress={() => setNames(names.slice(0, -1))} /> : null}
        {names.length < 4 ? regs.slice(0, 3).map((x) => <Chip key={x} label={`أضف ${x}`} onPress={() => setNames([...names, x])} />) : null}
      </Row>
      <H size={17}>📘 المادة</H>
      <Row style={{ flexWrap: 'wrap' }}>{idx.subjects.map((s) => <Chip key={s} label={s} active={subject === s} onPress={() => { setSubject(s); setKeys([]); }} />)}</Row>
      <H size={17}>🗓️ الفصل</H>
      <Row style={{ flexWrap: 'wrap' }}>
        {[[0, 'كل الفصول'], [1, 'الفصل الأول'], [2, 'الفصل الثاني']].map(([k, l]) => <Chip key={k} label={l} active={sem === k} onPress={() => { setSem(k); setKeys([]); }} />)}
      </Row>
      <H size={17}>📂 الوحدة</H>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="كل الوحدات" active={keys.length === 0} onPress={() => setKeys([])} />
        {chapters.map((c) => <Chip key={c.key} label={c.ch.title} active={keys.includes(c.key)} onPress={() => toggleKey(c.key)} />)}
      </Row>
      <Txt size={13} color={theme.sub}>اختر وحدة أو أكثر. الاختيار الفارغ يعني كل الوحدات.</Txt>
      <H size={17}>🔢 عدد الأسئلة لكل طالب</H>
      <Row style={{ flexWrap: 'wrap' }}>{COUNTS.map((c) => <Chip key={c} label={c === 0 ? 'كل المتاح' : String(c)} active={count === c} onPress={() => setCount(c)} />)}</Row>
      <H size={17}>🔀 ترتيب الأسئلة</H>
      <Row style={{ flexWrap: 'wrap' }}>
        <Chip label="ترتيب مختلف لكل طالب" active={mix} onPress={() => setMix(true)} />
        <Chip label="الترتيب نفسه للجميع" active={!mix} onPress={() => setMix(false)} />
      </Row>
      <Txt size={13} color={theme.sub}>الترتيب المختلف يمنع الطالب من تذكر أجوبة من سبقه بالترتيب. تُستعمل الأسئلة التي يصححها التطبيق تلقائياً فقط.</Txt>
      <Card style={{ marginTop: 8 }}><Txt weight="700">{pool.length ? `المتاح ${pool.length} سؤالاً. سيحصل كل لاعب من الـ ${names.length} على ${n} سؤالاً.` : 'لا توجد أسئلة بهذه الاختيارات.'}</Txt></Card>
      <Btn title="🚀 ابدأ الجولة" disabled={!pool.length} onPress={() => { setRound(1); begin(shuffle(pool).slice(0, n).map((h) => h.q)); }} />
    </ScrollView>
  );
}
