// مركز مراجعة الأخطاء: كل سؤال أخطأ فيه الطالب، بتصفية حسب المادة والباب والتاريخ، وإعادة المحاولة وتحديد الإتقان.
import { MAX_HEARTS, heartsNow } from '../utils/hearts';
import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { qIndex } from '../utils/qindex';
import { correctText, qTitle, typeLabel } from '../utils/exam';
import { MASTER_AFTER, SESSION_SIZE, dueIds, dueLabel, errorStats, sessionIds, setMastered } from '../utils/errors';
import { examFromIds, similarIds } from '../utils/build';
import { addDays } from '../utils/dates';
import AnswerBlock from '../components/AnswerBlock';
import Explain from '../components/Explain';
import { ActionGrid, Back, Bar, Btn, Card, Chip, Collapsible, Empty, H, Row, Section, Txt } from '../components/UI';

const RANGES = [['all', 'كل الأوقات'], ['today', 'اليوم'], ['week', 'آخر 7 أيام'], ['month', 'آخر 30 يوماً']];
const STATUS = [['open', 'لم أتقنها'], ['done', 'أتقنتها'], ['all', 'الكل']];
const GROUPS = [['chapter', 'الباب'], ['type', 'نوع السؤال'], ['recent', 'الأحدث']]; // داخل كل قسم: الأكثر تكراراً أولاً
const dmy = (iso) => { const d = new Date(iso); return `${d.getDate()}/${d.getMonth() + 1}`; };

export default function Errors({ onBack, onStart: startExam, onOpenChapter }) {
  const onStart = (exam) => startExam({ ...exam, review: true }); // مراجعة: تعيد القلوب
  const { theme, gradeId, progress, patchGrade } = useApp();
  const errors = (progress[gradeId] && progress[gradeId].errors) || {};
  const [subject, setSubject] = useState('all');
  const [chapter, setChapter] = useState('all');
  const [range, setRange] = useState('all');
  const [status, setStatus] = useState('open');
  const [shown, setShown] = useState({});
  const [openF, setOpenF] = useState(false);
  const [groupBy, setGroupBy] = useState('chapter');
  const [limit, setLimit] = useState(30); // نعرض 30 سؤالاً في كل مرة حتى لا تُرسم مئات البطاقات دفعة واحدة
  const idx = qIndex(gradeId);
  const stats = errorStats(errors);
  const hearts = heartsNow((progress[gradeId] || {}).hearts).n;

  const all = useMemo(() => Object.keys(errors).map((id) => ({ id, e: errors[id], h: idx.byId[id] })).filter((r) => r.h), [errors, gradeId]);
  const subjects = [...new Set(all.map((r) => r.h.subject))];
  const chapters = all.filter((r) => subject === 'all' || r.h.subject === subject).reduce((m, r) => {
    if (r.h.ch) m[`${r.h.book.id}:${r.h.ch.id}`] = r.h.ch.title; return m;
  }, {});
  const since = range === 'today' ? addDays(new Date(), 0) : range === 'week' ? addDays(new Date(), -7) : range === 'month' ? addDays(new Date(), -30) : null;
  if (since) since.setHours(0, 0, 0, 0);
  const rows = all.filter((r) => (subject === 'all' || r.h.subject === subject)
    && (chapter === 'all' || (r.h.ch && `${r.h.book.id}:${r.h.ch.id}` === chapter))
    && (!since || new Date(r.e.last) >= since)
    && (status === 'all' || (status === 'open' ? !r.e.m : r.e.m)))
    .sort((a, b) => (groupBy === 'recent' ? 0 : (b.e.w - a.e.w)) || String(b.e.last).localeCompare(String(a.e.last)));
  const openRows = rows.filter((r) => !r.e.m);
  const nowIso = new Date().toISOString();
  const dueAll = dueIds(errors, nowIso).filter((id) => idx.byId[id]);
  const session = sessionIds(errors, nowIso, SESSION_SIZE).filter((id) => idx.byId[id]);
  const startSession = () => onStart(examFromIds(gradeId, session, 'جلسة مراجعة قصيرة'));

  const toggle = (id, value) => patchGrade(gradeId, (gp) => { const r = setMastered(gp.errors, id, value); return { errors: r.errors, $gems: r.gems }; });
  const retry = () => onStart(examFromIds(gradeId, openRows.slice(0, 15).map((r) => r.id), 'إعادة حل أخطائي'));
  const similar = () => {
    const ids = similarIds(gradeId, openRows.map((r) => r.id), 8);
    if (ids.length) onStart(examFromIds(gradeId, ids, 'أسئلة مشابهة لأخطائي'));
  };
  const similarCount = openRows.length ? similarIds(gradeId, openRows.map((r) => r.id), 8).length : 0;

  // عدد الأخطاء المفتوحة في كل باب، لتفسير تكرار الخطأ.
  const chCount = {}; all.forEach((r) => { if (!r.e.m && r.h.ch) { const k = `${r.h.book.id}:${r.h.ch.id}`; chCount[k] = (chCount[k] || 0) + 1; } });
  const groups = (() => {
    const map = {}; const order = [];
    const keyOf = (r) => (groupBy === 'type' ? [r.h.q.type, typeLabel(r.h.q)] : groupBy === 'recent' ? ['all', 'الأحدث أولاً'] : [r.h.ch ? `${r.h.book.id}:${r.h.ch.id}` : 'x', r.h.ch ? `${r.h.subject}: ${r.h.ch.title}` : r.h.subject]);
    rows.slice(0, limit).forEach((r) => { const [k, title] = keyOf(r); if (!map[k]) { map[k] = { key: k, title, items: [] }; order.push(k); } map[k].items.push(r); });
    return order.map((k) => map[k]);
  })();
  // اختبرني بثلاثة أسئلة: السؤال نفسه وسؤالان مشابهان من الباب نفسه.
  const triple = (id) => {
    const extra = similarIds(gradeId, [id], 2);
    onStart(examFromIds(gradeId, [id, ...extra], 'اختبرني بثلاثة أسئلة'));
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 8 }}>مركز مراجعة الأخطاء</Txt>
      <Card>
        <Txt size={20}>{'❤️'.repeat(hearts) + '🤍'.repeat(MAX_HEARTS - hearts)}</Txt>
        {hearts < MAX_HEARTS ? <Txt color={theme.sub}>كل خطأ تصححه في المراجعة يعيد لك قلباً.</Txt> : null}
      </Card>
      <Card>
        <Txt weight="700">{`أتقنت ${stats.mastered} من ${stats.total} أخطاء`}</Txt>
        <Bar percent={stats.percent} label="نسبة التحسن" />
        <Txt color={theme.sub}>{stats.total ? `نسبة التحسن ${stats.percent}٪. يُعدّ السؤال متقناً بعد أن تجيب عنه صحيحاً ${MASTER_AFTER} مرات في مواعيد متباعدة، أو حين تحدده بنفسك.` : 'لا توجد أخطاء بعد. الأسئلة التي تخطئ فيها في أي اختبار تظهر هنا تلقائياً.'}</Txt>
      </Card>

      {all.length ? (
        <View>
          <Card style={{ borderColor: theme.primary, borderWidth: 2 }}>
            <Txt size={13} color={theme.sub}>جلسة اليوم</Txt>
            <Txt size={20} weight="800">{session.length ? `${session.length} أسئلة تستحق المراجعة الآن` : 'لا مراجعة مستحقة اليوم'}</Txt>
            <Txt color={theme.sub} style={{ marginTop: 4 }}>{session.length ? `جلسة قصيرة (نحو ${Math.max(2, session.length)} دقائق)، ثم تعود الأسئلة في مواعيد متباعدة لتثبت في ذاكرتك. ${dueAll.length > session.length ? `وتبقى ${dueAll.length - session.length} لجلسة أخرى.` : ''}` : 'تعود الأسئلة تلقائياً في موعدها المتباعد. أحسنت!'}</Txt>
            <Btn title={session.length ? 'ابدأ جلسة قصيرة' : 'لا توجد جلسة الآن'} disabled={!session.length} onPress={startSession} />
          </Card>
          <ActionGrid items={[
            { icon: '🔁', label: 'أعد حل كل أخطائي', hint: `${Math.min(15, openRows.length)} سؤالاً`, disabled: !openRows.length, onPress: retry },
            { icon: '🧩', label: 'أسئلة مشابهة', hint: `${similarCount} سؤالاً من الأبواب نفسها`, disabled: !similarCount, onPress: similar },
          ]} />
          <Collapsible title="التصفية" icon="🔎" sub={`${subject === 'all' ? 'كل المواد' : subject}، ${(STATUS.find((s) => s[0] === status) || [0, ''])[1]}، ${(RANGES.find((r) => r[0] === range) || [0, ''])[1]}`} open={openF} onToggle={() => setOpenF(!openF)}>
          <H size={17}>المادة</H>
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label="كل المواد" active={subject === 'all'} onPress={() => { setSubject('all'); setChapter('all'); }} />
            {subjects.map((s) => <Chip key={s} label={s} active={subject === s} onPress={() => { setSubject(s); setChapter('all'); }} />)}
          </Row>
          <H size={17}>الدرس أو الباب</H>
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label="كل الأبواب" active={chapter === 'all'} onPress={() => setChapter('all')} />
            {Object.keys(chapters).map((k) => <Chip key={k} label={chapters[k]} active={chapter === k} onPress={() => setChapter(k)} />)}
          </Row>
          <H size={17}>التاريخ</H>
          <Row style={{ flexWrap: 'wrap' }}>{RANGES.map(([k, l]) => <Chip key={k} label={l} active={range === k} onPress={() => setRange(k)} />)}</Row>
          <H size={17}>الحالة</H>
          <Row style={{ flexWrap: 'wrap' }}>{STATUS.map(([k, l]) => <Chip key={k} label={l} active={status === k} onPress={() => setStatus(k)} />)}</Row>
          </Collapsible>
        </View>
      ) : null}

      <H>{`${rows.length} سؤالاً`}</H>
      {all.length && !rows.length ? <Empty icon="🔍" text="لا توجد أسئلة بهذه التصفية" /> : null}
      {!all.length ? <Empty icon="🎉" text="لا أخطاء لتراجعها" sub="الأسئلة التي تخطئ فيها في أي اختبار تظهر هنا لتتقنها." /> : null}
      {rows.length ? (
        <View>
          <Txt weight="700" style={{ marginTop: 4 }}>ترتيب القائمة حسب</Txt>
          <Row style={{ flexWrap: 'wrap' }}>{GROUPS.map(([k, l]) => <Chip key={k} label={l} active={groupBy === k} onPress={() => setGroupBy(k)} />)}</Row>
        </View>
      ) : null}
      {groups.map((g) => (
        <Section key={g.key} icon={groupBy === 'type' ? '🧩' : groupBy === 'recent' ? '🕒' : '📘'} title={`${g.title} (${g.items.length})`}>
          {g.items.map(({ id, e, h }) => {
            const sameCh = h.ch ? (chCount[`${h.book.id}:${h.ch.id}`] || 0) : 0;
            const reasons = [];
            if (e.w >= 2 && !e.m) reasons.push(`تكرر خطؤك فيه ${e.w} مرات`);
            if (sameCh >= 3 && !e.m) reasons.push(`${sameCh} أخطاء مفتوحة في الباب نفسه`);
            return (
              <Card key={id} style={e.m ? { borderColor: theme.primary } : null}>
                <Txt color={theme.sub} size={13}>{`${h.subject}${h.ch ? `، ${h.ch.title}` : ''} • ${typeLabel(h.q)}`}</Txt>
                <Txt weight="700" size={18} style={{ marginTop: 2 }}>{qTitle(h.q)}</Txt>
                <Txt color={theme.sub} style={{ marginTop: 4 }}>{`أخطأت ${e.w} ${e.w === 1 ? 'مرة' : e.w === 2 ? 'مرتين' : 'مرات'}، آخر خطأ ${dmy(e.last)}${e.m ? `، أتقنته${e.mAt ? ` في ${dmy(e.mAt)}` : ''}` : e.r ? `، أجبت صحيحاً ${e.r} من ${MASTER_AFTER}` : ''}`}</Txt>
                {!e.m ? <Txt size={13} color={theme.sub} style={{ marginTop: 2 }}>{`موعد المراجعة: ${dueLabel(e, nowIso)}`}</Txt> : null}
                {reasons.length ? <Txt size={13} color={theme.danger} style={{ marginTop: 2 }}>{`لماذا يتكرر؟ ${reasons.join('، ')}`}</Txt> : null}
                {shown[id] ? <Card style={{ marginTop: 8 }}><AnswerBlock q={h.q} text={String(correctText(h.q))} withExplain={false} /><Explain q={h.q} onOpenChapter={onOpenChapter} /></Card> : null}
                <Row style={{ flexWrap: 'wrap', marginTop: 6 }}>
                  <Chip label={shown[id] ? 'إخفاء الإجابة' : 'أظهر الإجابة'} onPress={() => setShown({ ...shown, [id]: !shown[id] })} />
                  <Chip label={e.m ? 'أعد فتحه' : 'تم إتقانه'} active={!e.m} onPress={() => toggle(id, !e.m)} />
                  {h.ch ? <Chip label="راجع الملخص" onPress={() => onOpenChapter(h.book.id, h.ch.id)} /> : null}
                  <Chip label="اختبرني بثلاثة أسئلة" onPress={() => triple(id)} />
                </Row>
              </Card>
            );
          })}
        </Section>
      ))}
      {rows.length > limit ? <Btn title={`عرض المزيد (${rows.length - limit} متبقية)`} kind="outline" onPress={() => setLimit(limit + 30)} /> : null}
    </ScrollView>
  );
}
