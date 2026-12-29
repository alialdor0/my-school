import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import AnswerBlock from '../components/AnswerBlock';
import Explain from '../components/Explain';
import { answerText, chapterReport, correctText, fmtTime, PASS_MARK, qTitle, WEAK_BELOW } from '../utils/exam';
import { isLow } from '../utils/build';
import { addDays, ymd } from '../utils/dates';
import { lookupQ } from '../utils/qindex';
import { assistSummary } from '../utils/hints';
import Celebrate from '../components/Celebrate';
import { resultCheer } from '../utils/cheer';
import { NO_WRITE_CAP } from '../utils/examPolicy';
import { callName, callTag } from '../utils/addressee';
import Confetti from '../components/Confetti';
import { confidenceLines } from '../utils/confidence';
import { biboStateForPercent } from '../utils/biboState';
import BiboCharacter from '../components/BiboCharacter';
import BiboMsg from '../components/BiboMsg';
import { improvementPlan } from '../utils/biboPlan';
import { starsFor, starsLabel, starsText } from '../utils/examUi';
import JourneyCard from '../components/JourneyCard';
import { Btn, Card, Chip, Collapsible, Row, Txt } from '../components/UI';

const tomorrowKey = () => ymd(addDays(new Date(), 1));

export default function ExamResult({ exam, result, answers, onRetry, onFix, onExit, onOpenChapter, onOpenPage, onOpenRescue, onOpenErrors, onOpenLesson, lessonWeak, seenIds = [] }) {
  const { theme, gradeId, patchGrade, user, settings } = useApp();
  const nm = callName(user, settings);
  const [laterDone, setLaterDone] = useState(false);
  const [openSec, setOpenSec] = useState(null); // يُحسب الافتراضي بعد معرفة عدد الأخطاء
  const pass = result.percent >= PASS_MARK;
  const wrong = result.details.filter((d) => d.fraction < 1);
  const full = result.details.length - wrong.length;
  // أسئلة يمكن تصحيحها للدرجة: لم تظهر إجابتها بعد. بعد كشف الإجابات يُغلق التصحيح.
  const fixable = wrong.filter((d) => !seenIds.includes(d.q.id));
  const [revealed, setRevealed] = useState(false);
  const [showRight, setShowRight] = useState(false);
  const showAll = revealed || !onFix || !fixable.length;
  const rightOnes = result.details.filter((d) => d.fraction >= 1);
  const solution = (q) => (
    <View style={{ marginTop: 8 }}>
      <AnswerBlock q={q} answer={answers[q.id]} text={String(correctText(q))} withExplain={false} />
      <Explain q={q} answer={answers[q.id]} onOpenChapter={onOpenChapter} />
    </View>
  );
  const report = chapterReport(result.details);
  const assist = assistSummary(result.details, answers);
  const weak = report.filter((c) => c.percent < WEAK_BELOW);
  const canRescue = isLow(result.percent) && exam && exam.kind !== 'rescue' && exam.kind !== 'oral' && !exam.rescueStep && wrong.length > 0;
  const rescueDone = exam && exam.rescueStep === 3;

  // يبني مسار إنقاذ الدرجة من الأبواب التي كثرت فيها الأخطاء.
  const startRescue = (later = false) => {
    const counts = {};
    wrong.forEach((d) => { const h = lookupQ(gradeId, d.q.id); if (h && h.ch) { const k = `${h.book.id}:${h.ch.id}`; counts[k] = (counts[k] || 0) + 1; } });
    const chapters = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 3);
    patchGrade(gradeId, () => ({ rescue: { examId: exam.id, examTitle: exam.title, subject: exam.subject, startPercent: result.percent, chapters, wrongIds: wrong.map((d) => d.q.id), steps: [false, false, false], createdAt: new Date().toISOString(), ...(later ? { postponedUntil: tomorrowKey() } : {}) } }));
    if (!later && onOpenRescue) onOpenRescue();
    if (later) setLaterDone(true);
  };
  // رابط للباب الذي ينتمي إليه سؤال (في تقرير الأبواب نستعمل سؤالاً من الباب).
  const openOf = (qid) => { const h = lookupQ(gradeId, qid); if (h && h.ch && onOpenChapter) onOpenChapter(h.book.id, h.ch.id); };

  const plan = improvementPlan({ percent: result.percent, wrongCount: wrong.length, weakTitle: weak[0] && weak[0].title, canRescue, lessonTitle: lessonWeak && onOpenLesson ? lessonWeak.title : '' });
  const sec = openSec || { report: false, wrong: wrong.length > 0 && wrong.length <= 5 };
  const toggleSec = (k) => setOpenSec({ ...sec, [k]: !sec[k] });
  const doAction = (a) => {
    if (a === 'lesson') { if (lessonWeak && onOpenLesson) onOpenLesson(lessonWeak); }
    else if (a === 'rescue') startRescue(false);
    else if (a === 'errors') { if (onOpenErrors) onOpenErrors(); }
    else if (a === 'chapter') { if (weak[0] && weak[0].qid) openOf(weak[0].qid); }
    else if (a === 'exit') onExit();
  };

  return (
    <View style={{ flex: 1 }}>
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Celebrate>
      <Card style={{ alignItems: 'center' }}>
        {nm ? <Txt weight="700" color={theme.sub} style={{ textAlign: 'center', marginBottom: 4 }}>{`${nm}، هذه نتيجتك`}</Txt> : null}
        <Txt size={52} weight="800" color={pass ? theme.primary : theme.danger} style={{ textAlign: 'center' }}>{result.percent}</Txt>
        <Txt style={{ textAlign: 'center' }}>من 100</Txt>
        <Txt size={34} color={theme.accentText} accessibilityLabel={starsLabel(starsFor(result.percent))} style={{ textAlign: 'center', marginTop: 2 }}>{starsText(starsFor(result.percent))}</Txt>
        <Txt size={20} weight="700" color={pass ? theme.primary : theme.danger} style={{ textAlign: 'center', marginTop: 6 }}>{pass ? 'ناجح' : 'لم تبلغ حد النجاح بعد'}</Txt>
        <Txt color={theme.sub} style={{ textAlign: 'center', marginTop: 6 }}>{`إجابات صحيحة كاملة: ${full} من ${result.details.length}`}</Txt>
        {result.seconds ? <Txt color={theme.sub} style={{ textAlign: 'center', marginTop: 4 }}>{`الزمن المستغرق: ${fmtTime(result.seconds)}`}</Txt> : null}
        {result.gems > 0 ? <Txt color={theme.primary} weight="700" style={{ textAlign: 'center', marginTop: 6 }}>{`كسبت ${result.gems} جواهر`}</Txt> : null}
        {confidenceLines(result.conf, callTag(nm)).length ? (
          <View style={{ marginTop: 10, alignSelf: 'stretch' }}>
            <Txt weight="800" style={{ textAlign: 'center' }}>🎯 ماذا تقول ثقتك؟</Txt>
            {confidenceLines(result.conf, callTag(nm)).map((l, k) => <Txt key={k} size={14} color={theme.sub} style={{ marginTop: 4 }}>{l}</Txt>)}
          </View>
        ) : null}
        {result.partial ? <Txt size={13} color={theme.sub} style={{ textAlign: 'center', marginTop: 6 }}>{`بلا كتابة: إجابتك الفعلية ${result.rawPercent}٪، والدرجة العظمى لهذا النمط ${NO_WRITE_CAP}. اختبر بكل الأسئلة لتصل إلى 100.`}</Txt> : null}
        <BiboCharacter state={biboStateForPercent(result.percent)} message={resultCheer(result.percent)} size={72} layout="row" style={{ marginTop: 10 }} />
      </Card>
      </Celebrate>
      {(exam && exam.kind === 'oral') || result.details.some((d) => d.q && d.q.type === 'self') ? (
        <Card><Txt color={theme.sub} size={14}>هذه النتيجة للتدريب فقط وليست درجة مدرسية رسمية، لأن بعض الأسئلة قيّمتها بنفسك أو قيّمها ولي أمرك.</Txt></Card>
      ) : null}
      {assist.questions ? (
        <BiboMsg color={theme.danger} text={`ساعدتك في ${assist.questions} من الأسئلة${assist.hints ? ` (مساعدات: ${assist.hints})` : ''}${assist.filled ? ` (كتابة كاملة: ${assist.filled})` : ''}، وخُصم ذلك من درجتك. لا بأس، المهم أن تتعلم من الإجابة.`} />
      ) : null}
      {onFix && !revealed && fixable.length ? <Btn title={`✏️ صحّح أخطاءك (${fixable.length}) وخذ درجتها كاملة`} onPress={onFix} /> : null}
      {!showAll ? (
        <View>
          <Btn title="👁 أظهر الإجابات الصحيحة" kind="outline" onPress={() => { setRevealed(true); setOpenSec({ ...sec, wrong: true }); }} />
          <Txt size={14} color={theme.sub}>صحّح أولاً إن أردت الدرجة؛ بعد كشف الإجابات يُغلق التصحيح.</Txt>
        </View>
      ) : null}
      {result.details.some((d) => d.excluded) ? <Card><Txt color={theme.sub}>{`أسئلة مستبعدة احتُسبت كاملة: ${result.details.filter((d) => d.excluded).length}`}</Txt></Card> : null}
      {result.journey ? <JourneyCard j={result.journey} /> : null}
      {rescueDone ? <Card><Txt weight="700">انتهى الاختبار القصير. افتح «مسار تحسين الدرجة» لترى مقدار تحسنك.</Txt></Card> : null}

      <Card style={{ borderColor: theme.primary, borderWidth: 2 }}>
        <Txt size={13} color={theme.sub} accessibilityRole="header">الخطوة التالية</Txt>
        <Txt size={20} weight="800" style={{ marginTop: 2 }}>{plan.main.title}</Txt>
        <Txt color={theme.sub} style={{ marginTop: 4 }}>{plan.say}</Txt>
        {plan.main.action === 'rescue' && laterDone ? <Txt weight="700" color={theme.primary} style={{ marginTop: 6 }}>حفظنا المسار لتبدأه غداً.</Txt> : (
          <View>
            <Btn title={plan.main.cta} onPress={() => doAction(plan.main.action)} />
            {plan.main.action === 'rescue' ? <Btn title="لاحقاً" kind="outline" onPress={() => startRescue(true)} /> : null}
          </View>
        )}
        <Txt weight="800" style={{ marginTop: 12 }}>خطة بيبو القصيرة</Txt>
        {plan.steps.map((st, i) => (
          <View key={i} style={{ marginTop: 6 }}>
            <Txt>{`${i + 1}. ${st.text}`}</Txt>
            {st.action === 'lesson' && plan.main.action !== 'lesson' && onOpenLesson ? <Row><Chip label="ابدأ الدرس" onPress={() => doAction('lesson')} /></Row> : null}
            {st.action === 'errors' && plan.main.action !== 'errors' && onOpenErrors ? <Row><Chip label="افتح مراجعة الأخطاء" onPress={() => doAction('errors')} /></Row> : null}
            {st.action === 'chapter' && weak[0] && weak[0].qid && onOpenChapter ? <Row><Chip label="افتح ملخص الباب" onPress={() => doAction('chapter')} /></Row> : null}
          </View>
        ))}
      </Card>

      {report.length ? (
        <Collapsible title="تقرير الأبواب" icon="📊" sub={weak.length ? `أضعف الأبواب: ${weak.map((c) => c.title).join('، ')}` : 'مستواك جيد في كل الأبواب'} open={sec.report} onToggle={() => toggleSec('report')}>
          {report.map((c) => (
            <Card key={c.title}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Txt weight="700" style={{ flex: 1 }}>{c.title}</Txt>
                <Txt weight="800" color={c.percent < WEAK_BELOW ? theme.danger : theme.primary}>{`${c.percent}٪`}</Txt>
              </Row>
              {c.percent < WEAK_BELOW ? <Txt color={theme.danger} style={{ marginTop: 4 }}>راجع هذا الباب</Txt> : null}
              {c.percent < WEAK_BELOW && c.qid && onOpenChapter ? <Btn title="افتح ملخص الباب" kind="outline" onPress={() => openOf(c.qid)} /> : null}
            </Card>
          ))}
        </Collapsible>
      ) : null}

      <Collapsible title={`مراجعة الأخطاء (${wrong.length})`} icon="📝" sub={wrong.length ? 'أُضيفت إلى مفكرتي وإلى مركز مراجعة الأخطاء' : 'لا توجد أخطاء. أحسنت!'} open={sec.wrong} onToggle={() => toggleSec('wrong')}>
        {wrong.map(({ q }) => (
          <Card key={q.id}>
            <Txt weight="700">{qTitle(q)}</Txt>
            <Txt color={theme.danger} style={{ marginTop: 6 }}>{`${q.type === 'self' || q.type === 'tfx' ? 'مراجعة إجابتك' : 'إجابتك'}: ${answerText(q, answers[q.id])}`}</Txt>
            {showAll || seenIds.includes(q.id) ? solution(q) : null}
            {exam && exam.pageOf && exam.pageOf[q.id] && onOpenPage ? <Btn title="افتح صفحة الكتاب لهذا السؤال" kind="outline" onPress={() => onOpenPage(exam.source.pdfBookId, exam.pageOf[q.id])} /> : null}
          </Card>
        ))}
      </Collapsible>
      {rightOnes.length ? (
        <Collapsible title={`إجاباتك الصحيحة وشرحها (${rightOnes.length})`} icon="✅" sub="راجع لماذا كانت صحيحة" open={showRight} onToggle={() => setShowRight(!showRight)}>
          {showRight ? rightOnes.map(({ q }) => <Card key={q.id}><Txt weight="700">{qTitle(q)}</Txt>{solution(q)}</Card>) : null}
        </Collapsible>
      ) : null}
      {onRetry ? <Btn title={exam && exam.minutes ? 'إعادة الامتحان' : 'إعادة الاختبار'} onPress={onRetry} /> : null}
      <Btn title="العودة" kind="outline" onPress={onExit} />
    </ScrollView>
    <Confetti run={result.percent >= 90 || !!(result.journey && (result.journey.record || result.journey.levelUp))} />
    </View>
  );
}
