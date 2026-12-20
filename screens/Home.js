import React, { useEffect, useMemo, useState } from 'react';
import { BackHandler, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { findGrade } from '../data/stages';
import { dueLabel, daysUntil } from '../utils/dates';
import { syncReminders } from '../utils/reminders';
import { dayOf, goalOf, goalPercent, minutesOf, todayKey } from '../utils/activity';
import { coachPlan } from '../utils/coach';
import CoachCard from '../components/CoachCard';
import LessonsPromo from '../components/LessonsPromo';
import Lessons from './Lessons';
import { lessonChapters, lessonDone, nextLesson } from '../utils/lessons';
import { examFromIds, withoutWriting } from '../utils/build';
import { identityOf, overview } from '../utils/stats';
import { BADGES } from '../utils/badges';
import { openErrorIds } from '../utils/errors';
import { itemsFor, nowAndNext, weekKey } from '../utils/schedule';
import { visibleOrder } from '../utils/homeLayout';
import FadeIn from '../components/FadeIn';
import { showBiboHelper, showTopBar } from '../utils/chrome';
import { levelOf } from '../utils/level';
import { tipOfDay } from '../utils/tips';
import { remainingText, statusOf, styleOf, titleText } from '../data/subjectStyle';
import { ActionGrid, Bar, Btn, Card, Chip, Collapsible, H, Row, Tile, Txt, readableOn } from '../components/UI';
import BiboCharacter from '../components/BiboCharacter';
import { biboStateForHome, isLate } from '../utils/biboState';
import { playBiboSound } from '../utils/biboSound';
import BiboHelper from '../components/BiboHelper';
import { LATE_LINE, contextOf, pokeLine } from '../utils/biboSays';
import Celebrate from '../components/Celebrate';
import SaveStatus from '../components/SaveStatus';
import { equippedValue } from '../data/store';
import { greetingFor, homeCheer } from '../utils/cheer';
import SummaryView from '../components/SummaryView';
import Exams from './Exams';
import ExamRun from './ExamRun';
import Homework from './Homework';
import Library from './Library';
import Notebook from './Notebook';
import Profile from './Profile';
import Schedule from './Schedule';
import Errors from './Errors';
import Focus from './Focus';
import CustomExam from './CustomExam';
import Rescue from './Rescue';
import Knowledge from './Knowledge';
import Adaptive from './Adaptive';
import Party from './Party';
import Subject from './Subject';
import MinisterialReadiness from './MinisterialReadiness';
import { getPdfBooks } from '../data/pdfbooks';
import { buildHighlightExam } from '../utils/highlightExam';
import { pdfWithData } from '../utils/highlightExamUI';
import ActivityMission from './ActivityMission';
import ModePick from './ModePick';
import { GATED } from '../utils/exam';

const TABS = [
  { id: 'home', label: 'الرئيسية', icon: '🏠' },
  { id: 'library', label: 'المكتبة', icon: '📚' },
  { id: 'exams', label: 'الاختبارات', icon: '✏️' },
  { id: 'notebook', label: 'مفكرتي', icon: '📓' },
  { id: 'profile', label: 'ملفي', icon: '👤' },
];

const MIN_GOALS = [10, 20, 30, 45]; const Q_GOALS = [5, 10, 20];

export default function Home({ onChangeGrade }) {
  const { theme, user, gradeId, gems, progress, settings, updateProgress, patchGrade, grantBadges, inv, updateSettings } = useApp();
  const [profileIntent, setProfileIntent] = useState(null);
  const [tab, setTab] = useState('home');
  const [sub, setSub] = useState(null); // homework | schedule | errors | focus | custom | rescue | knowledge | adaptive | party
  const [run, setRun] = useState(null); // الاختبار الجاري
  const [summary, setSummary] = useState(null); // { bookId, chapterId }
  const [libTarget, setLibTarget] = useState(null);
  const [subjectName, setSubjectName] = useState(null);
  const [examSubject, setExamSubject] = useState(null); // مادة الاختبارات المفتوحة، تبقى بعد الرجوع من اختبار
  const [pending, setPending] = useState(null); // اختبار بانتظار اختيار طريقته
  const [nbIntent, setNbIntent] = useState(null);
  const [remStatus, setRemStatus] = useState(null);
  const [editGoal, setEditGoal] = useState(false);
  const [pokeN, setPokeN] = useState(0);
  const [newBadges, setNewBadges] = useState([]);
  const info = findGrade(gradeId);
  const gp = progress[gradeId] || {};
  const homework = gp.homework || [];

  // مزامنة التذكيرات عند تغيّر الواجبات أو إعدادات الإشعارات
  const sig = JSON.stringify([homework.map((h) => [h.id, h.due, h.done, h.subject, h.title, h.kind]), settings.notifications, settings.offline, settings.notifHomework, settings.notifExam, settings.notifFocus, settings.notifGoal, settings.notifHour, settings.notifFocusHour, settings.notifGoalHour]);
  useEffect(() => {
    let alive = true;
    syncReminders(homework, settings).then((r) => { if (alive) setRemStatus(r.ok ? 'ok' : r.reason); });
    return () => { alive = false; };
  }, [sig]);

  useEffect(() => {
    const h = BackHandler.addEventListener('hardwareBackPress', () => {
      if (summary) { setSummary(null); return true; }
      if (sub) { setSub(null); return true; }
      return false;
    });
    return () => h.remove();
  }, [sub, summary]);

  const o = useMemo(() => overview(gradeId, gp), [gradeId, gp.results, gp.errors, gp.doneChapters, gp.activity, gp.sessions, gp.notes, gp.reads, gp.subjTime]);
  const ident = identityOf(o);
  const lv = levelOf(o);
  const todayPlan = (gp.plan || []).filter((p) => p.day === new Date().getDay());
  const planDone = todayPlan.filter((p) => p.done).length;
  // ملاحظة عمرها أسبوع فأكثر ولم تُراجَع قريباً، لتذكير لطيف.
  const oldNote = (gp.notes || []).filter((n) => n.kind === 'note' && !n.level && (Date.now() - new Date(n.created).getTime()) > 7 * 86400000 && (!n.seenAt || Date.now() - new Date(n.seenAt).getTime() > 14 * 86400000)).sort((a, b) => String(a.created).localeCompare(String(b.created)))[0];

  // منح الشارات الجديدة تلقائياً.
  useEffect(() => {
    const got = gp.badges || {};
    const fresh = BADGES.filter((b) => b.ok(o) && !got[b.id]);
    if (fresh.length) { grantBadges(gradeId, fresh); setNewBadges(fresh); }
  }, [o]);

  const wk = weekKey();
  const sched = itemsFor(gp, wk);
  const live = nowAndNext(sched, new Date());
  const upcoming = homework.filter((h) => !h.done).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 3);
  const lateN = homework.filter((h) => !h.done && daysUntil(h.due) < 0).length;
  const day = dayOf(gp, todayKey()); const goal = goalOf(gp); const pct = goalPercent(day, goal);
  const pdfBooks = useMemo(() => getPdfBooks(gradeId), [gradeId]);
  const plan = useMemo(() => coachPlan(gradeId, gp, new Date(), { pdfBooks }), [gradeId, pdfBooks, gp.homework, gp.rescue, gp.errors, gp.notes, gp.recent, gp.results, gp.seen, gp.events, gp.coachDismiss, gp.highlights, gp.textMarks, gp.highlightExamAt]);
  // «ليس الآن»: تُخفى المهمة لبقية اليوم فتظهر التالية.
  const dismiss = (id) => patchGrade(gradeId, (g) => { const k = todayKey(); return { coachDismiss: { [k]: [...(((g.coachDismiss || {})[k]) || []), id] } }; });
  const recent = (gp.recent || []).slice(0, 3);
  const openErrors = openErrorIds(gp.errors).length;

  const go = (id) => { setSub(null); setSummary(null); setTab(id); };
  const launch = (ex, mode) => {
    if (mode === 'nowrite') { const nx = withoutWriting(ex, GATED); setRun(nx.questions.length ? nx : ex); return; }
    setRun(ex);
  };
  // إن كان في الاختبار أسئلة كتابية: يسأل التطبيق عن الطريقة (إلا إذا اختار الطالب «لا تسألني»).
  const start = (ex) => {
    setSummary(null);
    if (ex.origin === 'highlights') patchGrade(gradeId, () => ({ highlightExamAt: new Date().toISOString() }));
    const gated = ex.questions.some((q) => GATED.includes(q.type));
    const pref = settings.modePref || 'ask';
    if (!gated || ex.rescueStep) return setRun(ex);
    if (pref === 'all' || pref === 'nowrite') return launch(ex, pref);
    setPending(ex);
  };
  const openChapter = (bookId, chapterId) => { setRun(null); setSummary({ bookId, chapterId }); };
  // فتح درس «خطوة بخطوة» لباب مباشرة (من الرئيسية أو الاختبارات أو التذكير قبل التمرين وبعد النتيجة).
  const openLesson = (l) => { setRun(null); setPending(null); setSub(null); setTab('home'); setSummary({ bookId: l.bookId, chapterId: l.chapterId, lesson: true }); };
  const lessonAll = lessonChapters(gradeId);
  const lessonNext = nextLesson(gradeId, gp);
  // فتح صفحة من كتاب PDF (من نتيجة اختبار التظليلات).
  const openPage = (bookId, page) => { setRun(null); setLibTarget({ kind: 'reader', bookId, page }); go('library'); };
  const openItem = (it) => {
    if (it.kind === 'summary') openChapter(it.bookId, it.chapterId);
    else { setLibTarget({ kind: 'reader', bookId: it.bookId, page: it.page }); go('library'); }
  };
  const doTask = (a) => {
    if (a.type === 'homework') setSub('homework');
    else if (a.type === 'rescue') setSub('rescue');
    else if (a.type === 'review') start(examFromIds(gradeId, a.ids, 'مراجعة أخطائي'));
    else if (a.type === 'notes') go('notebook');
    else if (a.type === 'cards') { setNbIntent('review'); go('notebook'); }
    else if (a.type === 'highlights') {
      const meta = pdfBooks.find((b) => b.id === a.pdfBookId);
      if (meta) pdfWithData(meta).then((full) => { const r = buildHighlightExam(gradeId, gp, full, { scope: 'book', spread: 1, count: 10 }); if (r.ok) start(r.exam); else go('library'); });
    }
    else if (a.type === 'continue') openItem(a.item);
    else if (a.type === 'chapter') openChapter(a.bookId, a.chapterId);
    else if (a.type === 'quiz') start(examFromIds(gradeId, a.ids, 'مجموعة أسئلة قصيرة'));
    else go('library');
  };
  const back = () => setSub(null);
  const toProfile = (what) => { setRun(null); setPending(null); setSummary(null); setSub(null); setProfileIntent(what); setTab('profile'); };
  const isOpen = (k) => (settings.homeOpen && k in settings.homeOpen ? !!settings.homeOpen[k] : k !== 'tools');
  const toggleOpen = (k) => updateSettings({ homeOpen: { ...(settings.homeOpen || {}), [k]: !isOpen(k) } });
  const cover = equippedValue(inv, 'cover', theme.primary);
  const sticker = equippedValue(inv, 'sticker', '');
  const onCover = readableOn(cover);
  const setGoal = (p) => updateProgress(gradeId, { goal: { ...goal, ...p } });

  let body;
  if (pending) body = <ModePick exam={pending} onBack={() => setPending(null)} onChoose={(m) => { const ex = pending; setPending(null); launch(ex, m); }} />;
  else if (run) body = <ExamRun key={run.id} exam={run} onExit={() => setRun(null)} onOpenChapter={openChapter} onOpenPage={openPage} onOpenRescue={() => { setRun(null); setTab('home'); setSub('rescue'); }} onOpenErrors={() => { setRun(null); setTab('home'); setSub('errors'); }} onOpenLesson={openLesson} />;
  else if (summary) body = <SummaryView key={`${summary.bookId}:${summary.chapterId}:${summary.lesson ? 'l' : 's'}`} bookId={summary.bookId} chapterId={summary.chapterId} startInLesson={!!summary.lesson} onBack={() => setSummary(null)} onStart={start} />;
  else if (tab === 'home' && sub === 'homework') body = <Homework onBack={back} remStatus={remStatus} />;
  else if (tab === 'home' && sub === 'schedule') body = <Schedule onBack={back} onGoHomework={() => setSub('homework')} />;
  else if (tab === 'home' && sub === 'lessons') body = <Lessons onBack={back} onOpenLesson={openLesson} />;
  else if (tab === 'home' && sub === 'errors') body = <Errors onBack={back} onStart={start} onOpenChapter={openChapter} />;
  else if (tab === 'home' && sub === 'focus') body = <Focus onBack={back} />;
  else if (tab === 'home' && sub === 'custom') body = <CustomExam onBack={back} onStart={start} />;
  else if (tab === 'home' && sub === 'rescue') body = <Rescue onBack={back} onStart={start} onOpenChapter={openChapter} />;
  else if (tab === 'home' && sub === 'knowledge') body = <Knowledge onBack={back} onOpenChapter={openChapter} onStart={start} />;
  else if (tab === 'home' && sub === 'adaptive') body = <Adaptive onBack={back} onOpenChapter={openChapter} />;
  else if (tab === 'home' && sub === 'party') body = <Party onBack={back} />;
  else if (tab === 'home' && sub === 'missions') body = <ActivityMission onBack={back} />;
  else if (tab === 'home' && sub === 'readiness') body = <MinisterialReadiness onBack={back} onOpenChapter={openChapter} />;
  else if (tab === 'home' && sub === 'subject' && subjectName) body = <Subject name={subjectName} onBack={back} onOpenChapter={openChapter} onOpenLesson={openLesson} onStart={start} />;
  else if (tab === 'exams') body = <Exams onStart={start} subject={examSubject} setSubject={setExamSubject} onOpenSub={(n) => { setTab('home'); setSub(n); }} />;
  else if (tab === 'library') body = <Library onStart={start} target={libTarget} onTargetDone={() => setLibTarget(null)} />;
  else if (tab === 'notebook') body = <Notebook onOpenChapter={openChapter} intent={nbIntent} onIntentDone={() => setNbIntent(null)} />;
  else if (tab === 'profile') body = <Profile onChangeGrade={onChangeGrade} intent={profileIntent} onIntentDone={() => setProfileIntent(null)} onOpenSub={(n) => { setTab('home'); setSub(n); }} />;
  else {
    const SEC = {
      quick: (
      <ActionGrid key="quick" items={[
        { icon: '🔁', label: 'أخطائي', hint: openErrors ? `${openErrors} تنتظر مراجعتك` : 'لا أخطاء الآن', primary: openErrors > 0, onPress: () => setSub('errors') },
        { icon: '📝', label: 'الواجبات', hint: lateN ? `${lateN} متأخرة` : (upcoming.length ? `${upcoming.length} قادمة` : 'لا واجبات'), onPress: () => setSub('homework') },
        { icon: '🗓️', label: 'جدولي', hint: live.next ? `القادمة: ${live.next.subject}` : 'حصص اليوم', onPress: () => setSub('schedule') },
        { icon: '🧰', label: 'المزيد', hint: 'كل الأدوات والأقسام', onPress: () => updateSettings({ simpleHome: false }) },
      ]} />
    ),
    goal: (
        <Card key="goal">
          <Txt size={19} weight="800">إنجازي اليوم</Txt>
          <Txt weight="700" style={{ marginTop: 4 }}>{`${pct}٪ من هدفك اليومي`}</Txt>
          <Bar percent={pct} label="الهدف اليومي" />
          <Txt color={theme.sub}>{`وقت التعلم ${minutesOf(day)} من ${goal.minutes} دقيقة`}</Txt>
          <Txt color={theme.sub}>{`الأسئلة ${day.questions} من ${goal.questions}`}</Txt>
          <Txt color={theme.sub}>{`الصفحات ${day.pages}، الدروس ${day.lessons}${o.streak ? `، أيام متتالية ${o.streak}` : ''}`}</Txt>
          {editGoal ? (
            <View>
              <Txt weight="700" style={{ marginTop: 8 }}>دقائق التعلم اليومية</Txt>
              <Row style={{ flexWrap: 'wrap' }}>{MIN_GOALS.map((m) => <Chip key={m} label={`${m} دقيقة`} active={goal.minutes === m} onPress={() => setGoal({ minutes: m })} />)}</Row>
              <Txt weight="700">عدد الأسئلة اليومية</Txt>
              <Row style={{ flexWrap: 'wrap' }}>{Q_GOALS.map((m) => <Chip key={m} label={`${m} أسئلة`} active={goal.questions === m} onPress={() => setGoal({ questions: m })} />)}</Row>
              <Btn title="تم" onPress={() => setEditGoal(false)} />
            </View>
          ) : <Row><Chip label="تعديل الهدف" onPress={() => setEditGoal(true)} /></Row>}
        </Card>
      ),
      recent: recent.length ? (
        <View key="recent">
          <H>متابعة من حيث توقفت</H>
          {recent.map((it) => (
            <Pressable key={it.key} accessibilityRole="button" accessibilityLabel={`متابعة ${it.title}${it.sub ? `، ${it.sub}` : ''}${it.pct ? `، أنجزت ${it.pct} بالمئة` : ''}`} onPress={() => openItem(it)}>
              <Card>
                <Txt weight="700">{`${it.kind === 'book' ? '📖' : '📝'} ${it.title}`}</Txt>
                <Txt color={theme.sub}>{`${it.sub || ''}${it.done ? '، أنجزته' : ''}`}</Txt>
                {it.kind === 'book' && it.pct ? <Bar percent={it.pct} label="تقدمك في الكتاب" height={6} /> : null}
              </Card>
            </Pressable>
          ))}
        </View>
      ) : null,
      plan: todayPlan.length ? (
        <Pressable key="plan" accessibilityRole="button" accessibilityLabel={`خطة اليوم، أنجزت ${planDone} من ${todayPlan.length}`} onPress={() => { setNbIntent('plan'); go('notebook'); }}>
          <Card>
            <Txt size={19} weight="800">خطة اليوم</Txt>
            <Txt color={theme.sub}>{`أنجزت ${planDone} من ${todayPlan.length} مهام`}</Txt>
            {todayPlan.slice(0, 4).map((p) => <Txt key={p.id} style={{ marginTop: 2 }}>{`${p.done ? '✓' : '○'} ${p.text}`}</Txt>)}
          </Card>
        </Pressable>
      ) : null,
      subjects: (
        <Collapsible key="subjects" title="موادي الدراسية" icon="🎒" sub={`${o.subs.filter((x) => statusOf(x) === 'قيد الدراسة').length} قيد الدراسة من ${o.subs.length}`} open={isOpen('subjects')} onToggle={() => toggleOpen('subjects')}>
          {o.subs.map((s) => {
            const st = styleOf(s.name);
            return (
              <Pressable key={s.name} accessibilityRole="button" accessibilityLabel={`${s.name}، ${statusOf(s)}، أنجزت ${s.doneChapters} من ${s.chapters} وحدات، ${s.coverage} بالمئة`} onPress={() => { setSubjectName(s.name); setSub('subject'); }}>
                <Card style={{ borderColor: st.color, borderWidth: 2 }}>
                  <Txt weight="800" size={18}>{`${st.icon} ${s.name}`}</Txt>
                  <Txt color={theme.sub}>{`${statusOf(s)}: ${s.doneChapters} من ${s.chapters} وحدات${s.avg !== null ? `، المعدل ${s.avg}` : ''}`}</Txt>
                  <Bar percent={s.coverage} label={`إنجاز ${s.name}`} height={8} color={st.color} />
                  <Txt color={theme.sub} size={13}>{remainingText(s)}</Txt>
                  <Txt color={st.color} weight="700" size={13}>{titleText(s)}</Txt>
                </Card>
              </Pressable>
            );
          })}
        </Collapsible>
      ),
      tip: <Card key="tip"><Txt size={13} color={theme.sub}>نصيحة اليوم</Txt><Txt style={{ marginTop: 2 }}>{tipOfDay()}</Txt></Card>,
      oldnote: oldNote ? (
        <Card key="oldnote">
          <Txt size={13} color={theme.sub}>ملاحظة قديمة تستحق المراجعة</Txt>
          <Txt weight="700" style={{ marginTop: 2 }}>{oldNote.title}</Txt>
          <Txt color={theme.sub}>{String(oldNote.body || '').slice(0, 90)}</Txt>
          <Row style={{ flexWrap: 'wrap' }}>
            <Chip label="راجعتها" onPress={() => updateProgress(gradeId, { notes: (gp.notes || []).map((n) => (n.id === oldNote.id ? { ...n, seenAt: new Date().toISOString() } : n)) })} />
            <Chip label="افتح مفكرتي" onPress={() => go('notebook')} />
          </Row>
        </Card>
      ) : null,
      classes: (
        <Pressable key="classes" accessibilityRole="button" accessibilityLabel="جدول حصص اليوم" onPress={() => setSub('schedule')}>
          <Card>
            <Txt size={20} weight="700">حصص اليوم</Txt>
            {live.current ? <Txt weight="700" color={theme.primary} style={{ marginTop: 4 }}>{`الآن: ${live.current.subject} حتى ${live.current.end}`}</Txt> : null}
            {live.next ? <Txt color={theme.sub} style={{ marginTop: 2 }}>{`القادمة: ${live.next.subject} الساعة ${live.next.start}`}</Txt> : null}
            {live.today.length === 0
              ? <Txt color={theme.sub} style={{ marginTop: 4 }}>{sched.length ? 'لا توجد حصص اليوم.' : 'أضف جدول حصصك لتظهر هنا حصص كل يوم.'}</Txt>
              : live.today.map((s) => <Txt key={s.id} style={{ marginTop: 4 }}>{`الحصة ${s.period}: ${s.subject}${s.start ? ` (${s.start})` : ''}`}</Txt>)}
          </Card>
        </Pressable>
      ),
      homework: (
        <Pressable key="homework" accessibilityRole="button" accessibilityLabel="الواجبات والاختبارات" onPress={() => setSub('homework')}>
          <Card>
            <Txt size={20} weight="700">الواجبات والاختبارات</Txt>
            {lateN ? <Txt color={theme.danger} weight="700" style={{ marginTop: 4 }}>{`${lateN} متأخرة`}</Txt> : null}
            {upcoming.length === 0
              ? <Txt color={theme.sub} style={{ marginTop: 4 }}>لا توجد واجبات قادمة. اضغط للإضافة.</Txt>
              : upcoming.map((h) => <Txt key={h.id} color={daysUntil(h.due) < 0 ? theme.danger : theme.text} style={{ marginTop: 4 }}>{`${h.subject}: ${h.title} (${dueLabel(h.due)})`}</Txt>)}
          </Card>
        </Pressable>
      ),
      tools: (
        <Collapsible key="tools" title="أدوات التعلم" icon="🧰" sub="تدرّب، وتعرّف على مستواك" open={isOpen('tools')} onToggle={() => toggleOpen('tools')}>
          <Txt size={14} weight="800" color={theme.sub} accessibilityRole="header" style={{ marginBottom: 4 }}>تدرّب</Txt>
          <Tile icon="🔁" title="مركز مراجعة الأخطاء" sub={openErrors ? `${openErrors} أسئلة تنتظر مراجعتك` : 'لا أخطاء مفتوحة الآن'} onPress={() => setSub('errors')} />
          <Tile icon="🧩" title="اختبار مخصص" sub="اختر المادة والأبواب والعدد والصعوبة" onPress={() => setSub('custom')} />
          <Tile icon="📈" title="الاختبار المتكيف" sub="تتغير صعوبته بحسب أدائك" onPress={() => setSub('adaptive')} />
          <Tile icon="👥" title="الاختبار الجماعي" sub="أكثر من طالب على جهاز واحد" onPress={() => setSub('party')} />
          {gp.rescue ? <Tile icon="🛟" title="مسار تحسين الدرجة" sub={`${gp.rescue.subject}: ${(gp.rescue.steps || []).filter(Boolean).length} من 3 خطوات`} onPress={() => setSub('rescue')} /> : null}
          <Txt size={14} weight="800" color={theme.sub} accessibilityRole="header" style={{ marginTop: 8, marginBottom: 4 }}>اعرف مستواك ونظّم وقتك</Txt>
          <Tile icon="🧭" title="خريطة الجاهزية" sub="أين تقف في كل باب ومادة" onPress={() => setSub('readiness')} />
          <Tile icon="🗺️" title="خريطة المعرفة" sub="كيف ترتبط دروسك ببعضها" onPress={() => setSub('knowledge')} />
          <Tile icon="⏱️" title="جلسة التركيز" sub="مؤقت مذاكرة بهدف وملخص" onPress={() => setSub('focus')} />
          <Tile icon="🔬" title="مختبر البيت" sub="أنشطة عملية بأدوات منزلية" onPress={() => setSub('missions')} />
        </Collapsible>
      ),
    };
    body = (
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 96 }}>
        <View style={{ backgroundColor: cover, borderRadius: 16, padding: 16, marginTop: 8, marginBottom: 12 }}>
          <Txt size={26} weight="800" color={onCover} accessibilityRole="header">{`${sticker} ${greetingFor()} ${user.name}`.trim()}</Txt>
          <Txt color={onCover}>{`${user.school}، الشعبة ${user.section}، ${info ? info.grade.name : ''}`}</Txt>
          <Txt color={onCover} weight="700">{`${ident.name} • ${lv.name}`}</Txt>
          <BiboCharacter state={biboStateForHome({ pct, hour: new Date().getHours() })} size={56} layout="row" silent style={{ marginTop: 8 }}
            message={pokeN ? pokeLine(pokeN) : (isLate(new Date().getHours()) ? LATE_LINE : homeCheer({ pct, streak: o.streak }))}
            pressLabel=". اضغط عليه ليحييك" onPress={() => { setPokeN(pokeN + 1); if (settings.sfx !== false) playBiboSound('welcome'); }} />
        </View>

        <SaveStatus onlyError />
        {newBadges.length ? (
          <Celebrate><Card style={{ borderColor: theme.accent, borderWidth: 2 }}>
            <View accessible accessibilityLiveRegion="polite">
              <Txt weight="800" size={18}>{newBadges.length === 1 ? 'نلت شارة جديدة!' : `نلت ${newBadges.length} شارات جديدة!`}</Txt>
              <Txt>{newBadges.map((b) => `${b.icon} ${b.name} (+${b.reward} جواهر)`).join('\n')}</Txt>
            </View>
            <Row><Chip label="حسناً" onPress={() => setNewBadges([])} /><Chip label="افتح الشارات" onPress={() => { setNewBadges([]); go('profile'); }} /></Row>
          </Card></Celebrate>
        ) : null}

        <CoachCard plan={plan} onDo={doTask} onDismiss={dismiss} />
        {lessonAll.length ? <LessonsPromo next={lessonNext} done={lessonAll.filter((l) => lessonDone(gp, l.key)).length} total={lessonAll.length} onOpen={openLesson} onAll={() => setSub('lessons')} /> : null}

        {visibleOrder(settings).map((k) => SEC[k] || null)}
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      {showTopBar({ tab, sub, summary, run, pending }) ? (
        <Row style={{ justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: theme.border, backgroundColor: theme.card }}>
          <Txt weight="800" accessibilityLabel={`رصيدك ${gems} جوهرة`}>{`💎 ${gems}`}</Txt>
          <Row>
            {[['store', '🛍', 'المتجر'], ['settings', '⚙️', 'الإعدادات']].map(([k, ic, l]) => (
              <Pressable key={k} accessibilityRole="button" accessibilityLabel={l} hitSlop={4} onPress={() => toProfile(k)}
                style={({ pressed }) => ({ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', marginLeft: 4, borderRadius: 22, backgroundColor: pressed ? `${theme.primary}22` : 'transparent' })}>
                <Txt size={22} style={{ textAlign: 'center' }}>{ic}</Txt>
              </Pressable>
            ))}
          </Row>
        </Row>
      ) : null}
      <View style={{ flex: 1 }}>
        <FadeIn key={`${tab}:${sub || ''}:${summary ? 's' : ''}`} distance={8} style={{ flex: 1 }}>{body}</FadeIn>
        <BiboHelper ctx={contextOf({ tab, sub, run, summary, pending })} hidden={!showBiboHelper({ sub, summary, run, pending })}
          onAction={(key) => { const [kind, id] = key.split(':'); if (kind === 'tab') go(id); else { setTab('home'); setSummary(null); setSub(id); } }} />
      </View>
      {run ? null : (
        <Row style={{ borderTopWidth: 1, borderTopColor: theme.border, backgroundColor: theme.card }}>
          {TABS.map((t) => (
            <Pressable
              key={t.id} accessibilityRole="tab" accessibilityLabel={t.label} accessibilityState={{ selected: tab === t.id && !summary }}
              onPress={() => go(t.id)} style={({ pressed }) => ({ flex: 1, minHeight: 56, paddingVertical: 6, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.8 : 1 })}>
              <View style={{ alignItems: 'center', minWidth: 64, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 16, backgroundColor: tab === t.id && !summary ? `${theme.primary}22` : 'transparent' }}>
                <Txt size={20} style={{ textAlign: 'center' }}>{t.icon}</Txt>
                <Txt size={12} compact weight={tab === t.id ? '800' : '600'} color={tab === t.id ? theme.primary : theme.sub} numberOfLines={1} adjustsFontSizeToFit style={{ textAlign: 'center' }}>{t.label}</Txt>
              </View>
            </Pressable>
          ))}
        </Row>
      )}
    </SafeAreaView>
  );
}
