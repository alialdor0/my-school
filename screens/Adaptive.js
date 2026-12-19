// الاختبار المتكيف: يرفع الصعوبة بعد إجابتين صحيحتين متتاليتين، ويخفضها بعد خطأين متتاليين، ويقترح المراجعة، ويحفظ مستواك في كل مادة.
import React, { useState } from 'react';
import { AccessibilityInfo, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { DIFF, difficultyOf, lookupQ, qIndex } from '../utils/qindex';
import { GATED, correctText, gradeQuestion, isAnswered, isComplete, qTitle } from '../utils/exam';
import { applyDetails } from '../utils/errors';
import { addTo, todayKey } from '../utils/activity';
import { fail, success } from '../utils/feedback';
import Question from '../components/Questions';
import Explain from '../components/Explain';
import { Back, Bar, Btn, Card, Chip, H, Row, Txt } from '../components/UI';

const TOTAL = 10;
const LV = ['', 'سهل', 'متوسط', 'صعب'];
const BANDS = ['', 'easy', 'medium', 'hard'];

function nextQuestion(gradeId, run) {
  const used = new Set(run.used);
  const pool = Object.keys(qIndex(gradeId).byId).map((id) => qIndex(gradeId).byId[id]).filter((h) => h.subject === run.subject && !used.has(h.q.id));
  const order = [run.level, run.level + 1, run.level - 1, run.level + 2, run.level - 2].filter((l) => l >= 1 && l <= 3);
  for (const l of order) {
    const c = pool.filter((h) => difficultyOf(h.q) === BANDS[l]);
    if (c.length) return c[Math.floor(Math.random() * c.length)].q;
  }
  return null;
}

export default function Adaptive({ onBack, onOpenChapter }) {
  const { theme, gradeId, progress, patchGrade } = useApp();
  const gp = progress[gradeId] || {};
  const run = gp.adaptiveRun || null;
  const idx = qIndex(gradeId);
  const [answer, setAnswer] = useState(undefined);
  const [fb, setFb] = useState(null); // { f, q }
  const [report, setReport] = useState(null);
  const q = run && !fb ? (run.currentId ? lookupQ(gradeId, run.currentId).q : null) : null;

  const begin = (subject) => {
    const levels = gp.levels || {}; const level = levels[subject] || 2;
    const r = { subject, level, startLevel: level, used: [], log: [], cw: 0, cc: 0, suggest: false, currentId: null };
    const first = nextQuestion(gradeId, r);
    if (!first) return;
    patchGrade(gradeId, () => ({ adaptiveRun: { ...r, currentId: first.id } }));
  };

  const confirm = () => {
    const f = gradeQuestion(q, answer);
    const ok = f >= 1; const bad = f < 0.5;
    let { level, cw, cc } = run;
    cc = ok ? cc + 1 : bad ? 0 : cc; cw = bad ? cw + 1 : ok ? 0 : cw;
    let note = null;
    if (cc >= 2 && level < 3) { level += 1; cc = 0; note = 'ارتفع مستواك. الأسئلة القادمة أصعب.'; }
    if (cw >= 2) { if (level > 1) { level -= 1; note = 'نخفّف الصعوبة قليلاً.'; } cw = 0; }
    const recentWrong = [...run.log.slice(-3), { f }].filter((x) => x.f < 0.5).length;
    const suggest = bad && (recentWrong >= 2);
    if (ok) success(); else if (bad) fail();
    try { AccessibilityInfo.announceForAccessibility(ok ? 'إجابة صحيحة' : bad ? 'إجابة خاطئة' : 'إجابة ناقصة'); } catch (e) {}
    const next = { ...run, level, cw, cc, used: [...run.used, q.id], log: [...run.log, { id: q.id, f }], suggest: false };
    patchGrade(gradeId, () => ({ adaptiveRun: next }));
    setFb({ f, q, answer, note, suggest });
  };

  const goNext = () => {
    const r = gp.adaptiveRun;
    setFb(null); setAnswer(undefined);
    const nq = r.log.length < TOTAL ? nextQuestion(gradeId, r) : null;
    if (nq) { patchGrade(gradeId, () => ({ adaptiveRun: { ...r, currentId: nq.id } })); return; }
    finish(r);
  };

  const finish = (r) => {
    const details = r.log.map((x) => ({ q: lookupQ(gradeId, x.id).q, fraction: x.f }));
    const score = details.reduce((s, d) => s + d.fraction, 0);
    const percent = Math.round((score / Math.max(1, details.length)) * 100);
    const nowIso = new Date().toISOString();
    patchGrade(gradeId, (g) => {
      const er = applyDetails(g.errors, details, nowIso);
      const seen = { ...(g.seen || {}) }; details.forEach((d) => { seen[d.q.id] = 1; });
      return {
        adaptiveRun: null, levels: { ...(g.levels || {}), [r.subject]: r.level }, errors: er.errors, seen, $gems: er.gems,
        activity: addTo(g.activity, todayKey(), { questions: details.length, correct: details.filter((d) => d.fraction >= 1).length }),
        results: [...(g.results || []), { examId: `adaptive-${Date.now().toString(36)}`, subject: r.subject, gems: 0, seconds: 0, title: `اختبار متكيف: ${r.subject}`, kind: 'adaptive', semester: 0, date: nowIso, score, total: details.length, percent, wrong: details.filter((d) => d.fraction < 1).map((d) => d.q.id) }],
      };
    });
    setReport({ subject: r.subject, percent, start: r.startLevel, end: r.level, n: details.length, right: details.filter((d) => d.fraction >= 1).length });
  };

  if (report) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Txt size={24} weight="800" accessibilityRole="header">نتيجة الاختبار المتكيف</Txt>
        <Card>
          <Txt size={40} weight="800" color={theme.primary} style={{ textAlign: 'center' }}>{String(report.percent)}</Txt>
          <Txt style={{ textAlign: 'center' }}>{`${report.right} إجابات صحيحة من ${report.n} في ${report.subject}`}</Txt>
          <Txt weight="700" style={{ textAlign: 'center', marginTop: 6 }}>{`مستواك الآن: ${LV[report.end]}${report.end > report.start ? ' (ارتفع)' : report.end < report.start ? ' (انخفض مؤقتاً)' : ''}`}</Txt>
          <Txt color={theme.sub} style={{ textAlign: 'center' }}>حُفظ مستواك لهذه المادة، وتُضاف أخطاؤك إلى مركز المراجعة. هذه النتيجة لا تدخل في معدلك الرسمي.</Txt>
        </Card>
        <Btn title="اختبار متكيف جديد" onPress={() => { setReport(null); }} />
      </ScrollView>
    );
  }

  if (!run) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={onBack} label="رجوع إلى الرئيسية" />
        <Txt size={26} weight="800" accessibilityRole="header">الاختبار المتكيف</Txt>
        <Txt color={theme.sub} style={{ marginBottom: 8 }}>عشرة أسئلة تتغير صعوبتها بحسب أدائك: صعوبة أعلى بعد إجابتين صحيحتين متتاليتين، وأخف بعد خطأين متتاليين. الصعوبة بحسب نوع السؤال.</Txt>
        <H>اختر المادة</H>
        {idx.subjects.map((s) => (
          <Card key={s}>
            <Txt weight="800" size={18}>{s}</Txt>
            <Txt color={theme.sub}>{`مستواك الحالي: ${LV[(gp.levels || {})[s] || 2]}${(gp.levels || {})[s] ? '' : ' (البداية)'}`}</Txt>
            <Btn title="ابدأ" onPress={() => begin(s)} />
          </Card>
        ))}
      </ScrollView>
    );
  }

  const n = run.log.length;
  if (fb) {
    const ok = fb.f >= 1;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Txt weight="700">{`سؤال ${n} من ${TOTAL}`}</Txt>
        <Card style={{ borderColor: ok ? theme.primary : theme.danger, borderWidth: 2 }}>
          <Txt size={20} weight="800" color={ok ? theme.primary : theme.danger}>{ok ? '✓ إجابة صحيحة' : fb.f > 0 ? '◐ إجابة ناقصة' : '✗ إجابة خاطئة'}</Txt>
          {!ok ? <Txt style={{ marginTop: 6 }}>{`الإجابة الصحيحة: ${correctText(fb.q)}`}</Txt> : null}
          {fb.note ? <Txt color={theme.sub} style={{ marginTop: 6 }}>{fb.note}</Txt> : null}
        </Card>
        <Explain q={fb.q} answer={fb.answer} onOpenChapter={onOpenChapter} startOpen={!ok} />
        {fb.suggest ? <Card style={{ borderColor: theme.accent, borderWidth: 2 }}><Txt weight="700">أخطأت في أكثر من سؤال متقارب. نقترح أن تراجع ملخص الباب قبل المتابعة، ثم ترجع إلى «الاختبار المتكيف» وتكمل من حيث توقفت.</Txt></Card> : null}
        <Btn title={n >= TOTAL ? 'عرض النتيجة' : 'السؤال التالي'} onPress={goNext} />
      </ScrollView>
    );
  }
  if (!q) { return <ScrollView contentContainerStyle={{ padding: 20 }}><Card><Txt>تعذر تحميل السؤال.</Txt></Card><Btn title="إنهاء الجلسة" onPress={() => patchGrade(gradeId, () => ({ adaptiveRun: null }))} /></ScrollView>; }
  const ready = GATED.includes(q.type) ? isComplete(q, answer) : isAnswered(answer);
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt weight="700">{`سؤال ${n + 1} من ${TOTAL}`}</Txt>
        <Txt color={theme.primary} weight="700">{`المستوى: ${LV[run.level]}`}</Txt>
      </Row>
      <Bar percent={(n / TOTAL) * 100} label="تقدم الاختبار" />
      <Question key={q.id} q={q} answer={answer} onChange={setAnswer} />
      <Btn title="تأكيد الإجابة" disabled={!ready} onPress={confirm} />
      <Btn title="إنهاء الجلسة وحفظ ما أنجزت" kind="outline" onPress={() => (n ? finish(run) : patchGrade(gradeId, () => ({ adaptiveRun: null })))} />
    </ScrollView>
  );
}
