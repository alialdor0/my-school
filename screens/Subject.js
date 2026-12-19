// صفحة المادة: نسبة الإنجاز، متابعة آخر درس، مراجعة الأخطاء، اختبار شامل، طريق الإنجاز، وقائمة الوحدات.
import React from 'react';
import { ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { chapterExam } from '../data/books';
import { qIndex } from '../utils/qindex';
import { chapterProgress, subjectStats } from '../utils/stats';
import { openErrorIds } from '../utils/errors';
import { buildCustom, examFromIds } from '../utils/build';
import { fmtDuration } from '../utils/activity';
import JourneyPath from '../components/JourneyPath';
import { remainingText, statusOf, styleOf, titleText } from '../data/subjectStyle';
import { contentStatusOf } from '../data/contentStatus';
import { Back, Bar, Btn, Card, Chip, H, Row, Txt } from '../components/UI';

export default function Subject({ name, onBack, onOpenChapter, onOpenLesson, onStart }) {
  const { theme, gradeId, progress } = useApp();
  const gp = progress[gradeId] || {};
  const idx = qIndex(gradeId); const cp = chapterProgress(gradeId, gp);
  const s = subjectStats(gradeId, gp).find((x) => x.name === name);
  const chs = idx.chapters.filter((c) => c.subject === name);
  const last = (gp.recent || []).find((x) => x.kind === 'summary' && x.sub === name);
  const next = chs.find((c) => !cp[c.key].done);
  const openIds = openErrorIds(gp.errors).filter((id) => idx.byId[id] && idx.byId[id].subject === name);
  const comp = buildCustom(gradeId, gp, { subject: name, count: 20, difficulty: 'mixed', timer: false, source: 'all' });
  const stations = chs.map((c) => ({ key: c.key, title: c.ch.title, done: cp[c.key].done, best: cp[c.key].best, c }));
  if (!s) return null;

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Back onPress={onBack} label="رجوع إلى الرئيسية" />
      <Txt size={26} weight="800" accessibilityRole="header">{`${styleOf(name).icon} ${name}`}</Txt>
      <Txt weight="700" color={styleOf(name).color}>{`${statusOf(s)}، ${titleText(s)}`}</Txt>
      {contentStatusOf(gradeId).state === 'partial' ? <Txt color={theme.danger} size={13}>{`⚠ ${contentStatusOf(gradeId).label}`}</Txt> : null}
      <Card style={{ borderColor: styleOf(name).color, borderWidth: 2 }}>
        <Txt weight="700">{`أنجزت ${s.doneChapters} من ${s.chapters} وحدات (${s.coverage}٪)`}</Txt>
        <Bar percent={s.coverage} label={`إنجاز ${name}`} />
        <Txt color={theme.sub}>{remainingText(s)}</Txt>
        <Txt color={theme.sub}>{`المعدل: ${s.avg === null ? 'لا اختبارات بعد' : `${s.avg} من 100`}، وقت الدراسة: ${fmtDuration(s.secs)}`}</Txt>
      </Card>
      {last ? <Btn title={`متابعة آخر درس: ${last.title}`} onPress={() => onOpenChapter(last.bookId, last.chapterId)} />
        : next ? <Btn title={`ابدأ: ${next.ch.title}`} onPress={() => onOpenChapter(next.book.id, next.ch.id)} /> : null}
      <Btn title={`راجع أخطائي في ${name} (${openIds.length})`} kind="outline" disabled={!openIds.length} onPress={() => onStart(examFromIds(gradeId, openIds.slice(0, 15), `مراجعة أخطاء ${name}`))} />
      <Btn title="اختبار شامل (20 سؤالاً متنوعاً)" kind="outline" disabled={!comp.ok} onPress={() => onStart({ ...comp.exam, title: `اختبار شامل: ${name}` })} />
      <H>طريق الإنجاز</H>
      <JourneyPath stations={stations} onPress={(st) => onOpenChapter(st.c.book.id, st.c.ch.id)} />
      <H>الوحدات</H>
      {chs.map((c) => {
        const p = cp[c.key]; const ex = chapterExam(gradeId, c.book, c.ch);
        return (
          <Card key={c.key}>
            <Txt weight="700" size={17}>{`${p.done ? '✓ ' : ''}${c.ch.title}`}</Txt>
            <Txt color={theme.sub}>{`${c.book.title}، الصفحات ${c.ch.pages[0]} إلى ${c.ch.pages[1]}${p.best !== null ? `، أفضل نتيجة ${p.best}` : ''}`}</Txt>
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label={p.read ? 'الملخص' : 'ابدأ الدرس'} onPress={() => onOpenChapter(c.book.id, c.ch.id)} />
              {c.ch.lesson && onOpenLesson ? <Chip label="📚 خطوة بخطوة" onPress={() => onOpenLesson({ bookId: c.book.id, chapterId: c.ch.id })} /> : null}
              {ex.questions.length ? <Chip label="اختبار الوحدة" onPress={() => onStart(ex)} /> : null}
            </Row>
          </Card>
        );
      })}
    </ScrollView>
  );
}
