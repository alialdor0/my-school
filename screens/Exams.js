import React, { useEffect, useMemo, useState } from 'react';
import { baseExamId } from '../utils/examPolicy';
import { Alert, BackHandler, Pressable, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { getExams } from '../data/exams';
import { chapterExam } from '../data/books';
import { isSampleContent } from '../data/books';
import { buildMinisterialExam, ministerialBooks, minutesFor } from '../data/ministerial';
import { styleOf } from '../data/subjectStyle';
import { qIndex } from '../utils/qindex';
import { chapterProgress } from '../utils/stats';
import { summarize } from '../utils/results';
import { buildChallenge, buildMixed } from '../utils/build';
import { openErrorIds } from '../utils/errors';
import { ActionGrid, Back, Bar, Btn, Card, Chip, Collapsible, Empty, Row, Section, Txt } from '../components/UI';
import ExamModeInfo from '../components/ExamModeInfo';
import BiboCharacter from '../components/BiboCharacter';
import { examSummaryLine, heroOf, tint } from '../utils/examUi';
import { levelOf } from '../utils/journey';
import { lessonChapters } from '../utils/lessons';
import { getPdfBooks } from '../data/pdfbooks';
import { buildHighlightExam, highlightIndex } from '../utils/highlightExam';
import { pdfWithData } from '../utils/highlightExamUI';

const subjectOf = (ex) => ex.subject || 'مواد أخرى';
const stateOf = (last) => (!last ? ['○', 'لم تحل بعد'] : last.percent >= 60 ? ['✓', 'ناجح'] : ['⚠', 'تحتاج إلى مراجعة']);

// صف اختبار ثابت التعريف خارج الشاشة، فلا يُعاد بناؤه عند كل تحديث ولا يومض.
function ExamRow({ ex, last, onPress, theme }) {
  const [mark, st] = stateOf(last);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${ex.title}، ${ex.questions.length} أسئلة، ${st}${last ? `، آخر درجة ${last.percent}` : ''}`} onPress={onPress}>
      <Card>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <Txt size={17} weight="700">{ex.title}</Txt>
            <Txt size={13} color={theme.sub} style={{ marginTop: 2 }}>{ex.kind === 'monthly' ? `امتحان شهري، ${ex.durationMinutes} دقيقة، ${ex.questions.length} سؤالاً، ${ex.totalMarks} درجة` : `${ex.kind === 'semester' ? 'اختبار شامل للفصل' : 'اختبار صفحات'}، ${ex.questions.length} أسئلة`}</Txt>
          </View>
          <View style={{ alignItems: 'center', marginRight: 10, minWidth: 72 }}>
            <Txt size={20} color={last ? (last.percent >= 60 ? theme.primary : theme.danger) : theme.sub} style={{ textAlign: 'center' }}>{mark}</Txt>
            <Txt size={12} weight="700" color={last ? (last.percent >= 60 ? theme.primary : theme.danger) : theme.sub} style={{ textAlign: 'center' }}>{last ? `${last.percent} من 100` : st}</Txt>
          </View>
        </Row>
      </Card>
    </Pressable>
  );
}

// subject / setSubject: يرفعهما الرئيسية، فتبقى المادة المفتوحة بعد الرجوع من اختبار.
export default function Exams({ onStart, onOpenSub, subject: subjectProp, setSubject: setSubjectProp }) {
  const { theme, gradeId, progress } = useApp();
  const gp = progress[gradeId] || {};
  const results = gp.results || [];
  const mBooks = ministerialBooks(gradeId);
  const [subjectLocal, setSubjectLocal] = useState(null);
  const subject = setSubjectProp ? subjectProp : subjectLocal;
  const setSubject = setSubjectProp || setSubjectLocal;
  const [fsem, setFsem] = useState(0);        // 0 = كل الفصول
  const [fstate, setFstate] = useState('all'); // all | todo | review
  const [openMin, setOpenMin] = useState(false);
  const [openBooks, setOpenBooks] = useState({});
  const [openFilter, setOpenFilter] = useState(false);
  const [openMore, setOpenMore] = useState(false);

  const exams = useMemo(() => getExams(gradeId), [gradeId]);
  const subjects = useMemo(() => {
    const map = {};
    exams.forEach((ex) => { const k = subjectOf(ex); (map[k] = map[k] || []).push(ex); });
    return Object.keys(map).map((name) => ({ name, list: map[name] }));
  }, [exams]);

  useEffect(() => {
    if (!subject) return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { setSubject(null); return true; });
    return () => sub.remove();
  }, [subject]);

  const lastOf = (ex) => [...results].reverse().find((r) => baseExamId(r.examId) === ex.id);
  const openErr = openErrorIds(gp.errors).length;
  const sum = summarize(results);
  const doneAll = exams.filter((ex) => lastOf(ex)).length;
  // كتب فيها تظليلات، لاختبار الطالب على ما ظلله.
  const hlBooks = getPdfBooks(gradeId).map((b) => ({ b, n: highlightIndex(gp, b).length })).filter((x) => x.n > 0);
  const quizHighlights = async (meta) => {
    const full = await pdfWithData(meta);
    const r = buildHighlightExam(gradeId, gp, full, { scope: 'book', spread: 1, count: 10 });
    if (!r.ok) return Alert.alert('لا يمكن بناء الاختبار', r.message);
    onStart(r.exam);
  };
  const startMinisterial = (b) => {
    const ex = buildMinisterialExam(gradeId, b);
    Alert.alert('بدء الامتحان', `مدته ${ex.minutes} دقيقة ولا يتوقف المؤقت. هل أنت مستعد؟`, [{ text: 'لاحقاً', style: 'cancel' }, { text: 'ابدأ', onPress: () => onStart(ex) }]);
  };

  // اختبار مقترح: أضعف باب أنجزته، وإلا أول باب لم تختبره.
  const suggestion = useMemo(() => {
    const idx = qIndex(gradeId); const cp = chapterProgress(gradeId, gp);
    const weak = idx.chapters.filter((c) => cp[c.key].best !== null && cp[c.key].best < 60).sort((a, b) => cp[a.key].best - cp[b.key].best)[0];
    const fresh = idx.chapters.find((c) => cp[c.key].attempts === 0 && c.book.questions.length);
    const c = weak || fresh; if (!c) return null;
    const ex = chapterExam(gradeId, c.book, c.ch);
    return ex.questions.length ? { ex, c, weak: !!weak, best: weak ? cp[c.key].best : null } : null;
  }, [gradeId, gp.results]);

  // ----- صفحة مادة -----
  if (subject) {
    const g = subjects.find((s) => s.name === subject);
    const all = g ? g.list : [];
    const pass = (ex) => {
      if (fsem && ex.semester !== fsem && ex.kind !== 'semester') return false;
      if (fsem && ex.kind === 'semester' && ex.semester !== fsem) return false;
      const last = lastOf(ex);
      if (fstate === 'todo') return !last;
      if (fstate === 'review') return !!last && last.percent < 60;
      return true;
    };
    const list = all.filter(pass);
    const semesters = list.filter((e) => e.kind === 'semester');
  const monthly = list.filter((e) => e.kind === 'monthly');
  const books = [...new Set(list.filter((e) => e.kind !== 'semester' && e.kind !== 'monthly').map((e) => e.bookTitle || ''))];
    const done = all.filter((e) => lastOf(e)).length; const st = styleOf(subject);
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={() => setSubject(null)} label="رجوع إلى الاختبارات" />
        <Txt size={26} weight="800" accessibilityRole="header">{`${st.icon} اختبارات ${subject}`}</Txt>
        <Card style={{ borderColor: st.color, borderWidth: 2 }}>
          <Txt weight="700">{`أنجزت ${done} من ${all.length} اختباراً`}</Txt>
          <Bar percent={all.length ? (done / all.length) * 100 : 0} label={`اختبارات ${subject}`} color={st.color} />
        </Card>
        <Collapsible title="تصفية" icon="🔎" sub={`${[[0, 'كل الفصول'], [1, 'الفصل الأول'], [2, 'الفصل الثاني']].find(([k]) => k === fsem)[1]}، ${({ all: 'الكل', todo: 'لم أحلها', review: 'تحتاج مراجعة' })[fstate]}`} open={openFilter} onToggle={() => setOpenFilter(!openFilter)}>
          <Row style={{ flexWrap: 'wrap' }}>
            {[[0, 'كل الفصول'], [1, 'الفصل الأول'], [2, 'الفصل الثاني']].map(([k, l]) => <Chip key={k} label={l} active={fsem === k} onPress={() => setFsem(k)} />)}
          </Row>
          <Row style={{ flexWrap: 'wrap' }}>
            {[['all', 'الكل'], ['todo', 'لم أحلها'], ['review', 'تحتاج مراجعة']].map(([k, l]) => <Chip key={k} label={l} active={fstate === k} onPress={() => setFstate(k)} />)}
          </Row>
        </Collapsible>
        {list.length === 0 ? <Empty icon="🔍" text="لا توجد اختبارات بهذه التصفية" /> : null}
        {monthly.length ? <Section icon="🗓️" title="الامتحانات الشهرية">{monthly.map((ex) => <ExamRow key={ex.id} ex={ex} last={lastOf(ex)} theme={theme} onPress={() => onStart(ex)} />)}</Section> : null}
      {semesters.length ? <Section icon="🏁" title="اختبارات شاملة">{semesters.map((ex) => <ExamRow key={ex.id} ex={ex} last={lastOf(ex)} theme={theme} onPress={() => onStart(ex)} />)}</Section> : null}
        {books.map((b, i) => {
          const rows = list.filter((e) => e.kind !== 'semester' && e.kind !== 'monthly' && (e.bookTitle || '') === b);
          const isOpen = openBooks[b] !== undefined ? openBooks[b] : i === 0;
          return (
            <Collapsible key={b || 'x'} title={b ? `اختبارات الأبواب: ${b}` : 'اختبارات الأبواب'} sub={`${rows.filter((e) => lastOf(e)).length} من ${rows.length} أنجزتها`} open={isOpen} onToggle={() => setOpenBooks({ ...openBooks, [b]: !isOpen })}>
              {rows.map((ex) => <ExamRow key={ex.id} ex={ex} last={lastOf(ex)} theme={theme} onPress={() => onStart(ex)} />)}
            </Collapsible>
          );
        })}
      </ScrollView>
    );
  }

  // ----- الصفحة الرئيسية للاختبارات: أخف وأوضح -----
  // بيبو يقترح خطوة واحدة، ثم أربعة اختصارات، ثم المواد في شبكة مدمجة، والأقسام الخاصة مطوية.
  const hero = heroOf(suggestion);
  const special = hlBooks.length > 0 || mBooks.length > 0;
  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 96 }}>
      <Txt size={26} weight="800" accessibilityRole="header">الاختبارات</Txt>
      <Txt color={theme.sub} style={{ marginTop: 2 }}>{examSummaryLine({ done: doneAll, total: exams.length, avg: sum.exams ? sum.avg : 0 })}</Txt>
      <Txt size={14} weight="700" color={theme.accentText} style={{ marginTop: 2 }}>{`🪶 ${levelOf(gp.feathers || 0).feathers} • ${levelOf(gp.feathers || 0).title}`}</Txt>
      <Bar percent={exams.length ? (doneAll / exams.length) * 100 : 0} label="إنجاز الاختبارات" />

      <Card style={{ borderColor: theme.accent, borderWidth: 2, marginTop: 12 }}>
        <BiboCharacter state={hero.state} message={hero.say} silent size={56} layout="row" />
        {suggestion ? (
          <View>
            <Txt size={13} color={theme.sub} style={{ marginTop: 10 }}>مقترح لك</Txt>
            <Txt size={19} weight="800">{suggestion.ex.title}</Txt>
            <Btn title="ابدأ الاختبار" onPress={() => onStart(suggestion.ex)} />
          </View>
        ) : null}
      </Card>

      {lessonChapters(gradeId).length ? <Btn title="📚 تعلّم خطوة بخطوة قبل التمرين" kind="outline" onPress={() => onOpenSub && onOpenSub('lessons')} /> : null}
      <ActionGrid items={[
        { icon: '🔥', label: 'اختبار تحدي', hint: '10 أسئلة موقوتة', onPress: () => onStart(buildChallenge(gradeId, gp)) },
        { icon: '🔀', label: 'تدريب مختلط', hint: '10 أسئلة من أبواب متفرقة', onPress: () => onStart(buildMixed(gradeId, gp)) },
        { icon: '🔁', label: 'راجع أخطائي', hint: openErr ? `${openErr} تنتظر` : 'لا أخطاء مفتوحة', onPress: () => onOpenSub && onOpenSub('errors') },
        { icon: '🧩', label: 'اختبار مخصص', hint: 'تختار الوحدات والعدد', onPress: () => onOpenSub && onOpenSub('custom') },
        { icon: '📈', label: 'اختبار متكيف', hint: 'تتغير صعوبته', onPress: () => onOpenSub && onOpenSub('adaptive') },
      ]} />

      <Txt size={20} weight="800" accessibilityRole="header" style={{ marginTop: 8, marginBottom: 8 }}>المواد</Txt>
      {isSampleContent(gradeId) ? <Txt size={13} color={theme.sub} style={{ marginBottom: 8 }}>الأسئلة الحالية تجريبية لعرض الشكل. نضع أسئلة كتب صفك لاحقاً.</Txt> : null}
      <View style={{ flexDirection: 'row-reverse', flexWrap: 'wrap', marginHorizontal: -4 }}>
        {subjects.map((s) => {
          const done = s.list.filter((ex) => lastOf(ex)).length; const st = styleOf(s.name);
          return (
            <Pressable key={s.name} accessibilityRole="button" accessibilityLabel={`${s.name}، ${s.list.length} اختباراً، أنجزت ${done}`}
              onPress={() => { setFsem(0); setFstate('all'); setSubject(s.name); }}
              style={{ width: '48%', margin: '1%', minHeight: 104, borderRadius: 16, borderWidth: 2, borderColor: st.color, backgroundColor: tint(st.color, '1A'), padding: 12, justifyContent: 'space-between' }}>
              <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: tint(st.color, '40'), alignItems: 'center', justifyContent: 'center' }}><Txt size={24}>{st.icon}</Txt></View>
              <View>
                <Txt size={16} weight="800">{s.name}</Txt>
                <Txt size={12} color={theme.sub}>{`${done} من ${s.list.length}`}</Txt>
                <Bar percent={s.list.length ? (done / s.list.length) * 100 : 0} label={`اختبارات ${s.name}`} height={5} color={st.color} />
              </View>
            </Pressable>
          );
        })}
      </View>

      {special ? (
        <Collapsible title="اختبارات خاصة" icon="🎓" sub={[hlBooks.length ? 'من تظليلاتي' : '', mBooks.length ? 'امتحانات وزارية' : ''].filter(Boolean).join('، ')} open={openMore} onToggle={() => setOpenMore(!openMore)}>
          {hlBooks.map(({ b, n }) => (
            <Card key={b.id}>
              <Txt weight="700">{`🖍️ ${b.title}`}</Txt>
              <Txt size={13} color={theme.sub}>{`ظللت ${n} صفحات`}</Txt>
              <Btn title="اختبرني على تظليلاتي" kind="outline" onPress={() => quizHighlights(b)} />
            </Card>
          ))}
          {mBooks.length ? <Card><Txt color={theme.sub}>امتحان شامل لكل المنهج بمؤقت لا يتوقف. تظهر النتيجة بعد التسليم، ويُسلَّم تلقائياً عند انتهاء الوقت.</Txt></Card> : null}
          {mBooks.map((b) => {
            const n = Math.min(b.questions.length, 30);
            return (
              <Pressable key={b.id} accessibilityRole="button" accessibilityLabel={`الامتحان الوزاري ${b.title}، ${n} سؤالاً، ${minutesFor(n)} دقيقة`} onPress={() => startMinisterial(b)}>
                <Card><Txt size={17} weight="700">{`🏛️ امتحان ${b.title} الوزاري`}</Txt><Txt size={13} color={theme.sub} style={{ marginTop: 2 }}>{`${n} سؤالاً، ${minutesFor(n)} دقيقة`}</Txt></Card>
              </Pressable>
            );
          })}
        </Collapsible>
      ) : null}

      <ExamModeInfo />
    </ScrollView>
  );
}
