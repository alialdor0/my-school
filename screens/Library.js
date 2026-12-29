import GuideView from '../components/GuideView';
import React, { useEffect, useState } from 'react';
import EmptyState from '../components/EmptyState';
import { Alert, BackHandler, Pressable, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { getBooks, semesterExam } from '../data/books';
import { contentStatusOf } from '../data/contentStatus';
import { PDF_BOOKS, getPdfBooks } from '../data/pdfbooks';
import { findGrade } from '../data/stages';
import { chapterKey, qIndex } from '../utils/qindex';
import { chapterProgress } from '../utils/stats';
import Reader from './Reader';
import SummaryView from '../components/SummaryView';
import { Back, Bar, Btn, Card, Chip, Empty, Field, Row, Txt } from '../components/UI';
import { styleOf } from '../data/subjectStyle';
import { buildHighlightExam, highlightIndex } from '../utils/highlightExam';
import { pdfWithData } from '../utils/highlightExamUI';
import { bookGuideHtml } from '../utils/studyGuide';

// target: { kind: 'summary', bookId, chapterId } أو { kind: 'reader', bookId, page } يفتحها الرئيسية من «متابعة» أو من روابط الدروس.
export default function Library({ onStart, target, onTargetDone }) {
  const { theme, gradeId, progress, updateProgress } = useApp();
  const books = getBooks(gradeId);
  const cstat = contentStatusOf(gradeId);
  const [guideBusy, setGuideBusy] = useState(false); // إنشاء ملزمة PDF
  const [guide, setGuide] = useState(null);          // ملزمة مفتوحة للقراءة { b, list, label }
  const [filter, setFilter] = useState('all'); // all | reading | done | fav
  const [query, setQuery] = useState('');
  const [bookId, setBookId] = useState(null);
  const [chapterId, setChapterId] = useState(null);
  const [sem, setSem] = useState(1);
  const [section, setSection] = useState(null); // null | books | summaries | guides
  const [reading, setReading] = useState(null); // كتاب PDF مفتوح
  const [startPage, setStartPage] = useState(1);
  const gp = progress[gradeId] || {};
  const book = books.find((b) => b.id === bookId);

  useEffect(() => {
    if (!target) return;
    if (target.kind === 'summary') {
      const b = books.find((x) => x.id === target.bookId);
      setSection('summaries'); setBookId(target.bookId); setChapterId(target.chapterId);
      const c = b && b.chapters.find((x) => x.id === target.chapterId); if (c) setSem(c.semester);
    } else if (target.kind === 'reader') {
      setSection('books'); setStartPage(target.page || 1); setReading(target.bookId);
    }
    if (onTargetDone) onTargetDone();
  }, [target]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (reading) return false; // القارئ يعالج زر الرجوع بنفسه
      if (chapterId) { setChapterId(null); return true; }
      if (bookId) { setBookId(null); return true; }
      if (section) { setSection(null); return true; }
      return false;
    });
    return () => sub.remove();
  }, [bookId, chapterId, section, reading]);

  const pdfBooks = getPdfBooks(gradeId);
  const gradeInfo = findGrade(gradeId);
  const byGrade = {};
  PDF_BOOKS.forEach((b) => (Array.isArray(b.grades) ? b.grades : []).forEach((g) => { byGrade[g] = (byGrade[g] || 0) + 1; }));
  const summary = Object.keys(byGrade).map((g) => { const i = findGrade(g); return `${i ? i.grade.name : g}: ${byGrade[g]}`; }).join('، ');
  const hl = gp.highlights || {};
  // اختبار من تظليلات كتاب (من قائمة الكتب مباشرة).
  const quizHighlights = async (meta) => {
    const full = await pdfWithData(meta);
    const r = buildHighlightExam(gradeId, gp, full, { scope: 'book', spread: 1, count: 10 });
    if (!r.ok) return Alert.alert('لا يمكن بناء الاختبار', r.message);
    onStart(r.exam);
  };
  // الملزمة: غلاف وفهرس ثم الدروس بخلاصتها الذهبية وأمثلتها وأسئلتها المحلولة (PDF) لكتاب أو لفصل دراسي منه.
  const shareBookGuide = async (b, list, scopeLabel) => {
    setGuideBusy(true);
    try {
      const Print = require('expo-print'); const Sharing = require('expo-sharing'); const d = new Date();
      const html = bookGuideHtml({ book: b, gradeName: gradeInfo ? gradeInfo.grade.name : '', chapters: list, scopeLabel, date: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}` });
      const { uri } = await Print.printToFileAsync({ html, width: 595, height: 842 });
      if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: `${b.title} • ملزمة ${scopeLabel}` });
      else Alert.alert('تعذرت المشاركة', 'المشاركة غير متاحة على هذا الجهاز.');
    } catch (e) { Alert.alert('تعذر إنشاء الملزمة', 'حاول مرة أخرى.'); } finally { setGuideBusy(false); }
  };
  const cp = chapterProgress(gradeId, gp);
  const recent = gp.recent || [];
  const fav = gp.favBooks || {};
  const toggleFav = (id) => updateProgress(gradeId, { favBooks: { ...fav, [id]: !fav[id] } });
  const FILTERS = [['all', 'الكل'], ['reading', 'قيد القراءة'], ['done', 'مكتملة'], ['fav', 'المفضلة']];
  const passFilter = (st, id) => filter === 'all' || (filter === 'fav' ? !!fav[id] : st === filter);
  const Filters = () => <Row style={{ flexWrap: 'wrap' }}>{FILTERS.map(([k, l]) => <Chip key={k} label={l} active={filter === k} onPress={() => setFilter(k)} />)}</Row>;
  // حالة كتاب الملخصات: قيد القراءة أو مكتمل أو لم يبدأ.
  const sumState = (b) => { const d = b.chapters.filter((c) => cp[chapterKey(b.id, c.id)] && cp[chapterKey(b.id, c.id)].done).length; return { d, st: d === 0 ? 'new' : d === b.chapters.length ? 'done' : 'reading' }; };
  const doneBooks = books.filter((b) => b.chapters.length && sumState(b).st === 'done');

  // الشاشة الأولى: الكتب أو الملخصات
  if (!section) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>المكتبة</Txt>
        {doneBooks.length ? <Card style={{ borderColor: theme.primary, borderWidth: 2 }}><Txt weight="800" size={17}>🏆 كتب أنجزتها</Txt><Txt>{doneBooks.map((b) => b.title).join('، ')}</Txt></Card> : null}
        <Pressable accessibilityRole="button" accessibilityLabel="الكتب" onPress={() => setSection('books')}>
          <Card><Txt size={34}>📖</Txt><Txt size={22} weight="800">الكتب</Txt><Txt color={theme.sub} style={{ marginTop: 4 }}>{`كتب صفك بصفحاتها، مع التظليل والبحث. (${pdfBooks.length})`}</Txt></Card>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="الملخصات" onPress={() => setSection('summaries')}>
          <Card><Txt size={34}>📝</Txt><Txt size={22} weight="800">الملخصات</Txt><Txt color={theme.sub} style={{ marginTop: 4 }}>ملخصات الأبواب مع تعريفات مهمة واختبار لكل باب.</Txt></Card>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="الملازم" onPress={() => setSection('guides')}>
          <Card><Txt size={34}>📒</Txt><Txt size={22} weight="800">الملازم</Txt><Txt color={theme.sub} style={{ marginTop: 4 }}>ملزمة مراجعة PDF لكل كتاب أو فصل دراسي.</Txt></Card>
        </Pressable>
      </ScrollView>
    );
  }

  // الكتب
  if (section === 'books') {
    const open = pdfBooks.find((b) => b.id === reading);
    if (open) return <Reader book={open} startPage={startPage} onStartExam={onStart} onClose={() => { setReading(null); setStartPage(1); }} />;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={() => setSection(null)} label="رجوع إلى المكتبة" />
        <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>الكتب</Txt>
        <Card>
          <Txt weight="700">{`صفك الحالي: ${gradeInfo ? gradeInfo.grade.name : ''}`}</Txt>
          <Txt color={theme.sub} style={{ marginTop: 4 }}>{`الكتب الموجودة في التطبيق حسب الصف: ${summary || 'لا توجد كتب بعد'}`}</Txt>
        </Card>
        {pdfBooks.some((b) => b.sample) ? <Card><Txt color={theme.sub}>هذا كتاب تجريبي لعرض الشكل. نضع كتب صفك الحقيقية لاحقاً.</Txt></Card> : null}
        {pdfBooks.length === 0 ? <EmptyState state="sleep" message="لا توجد كتب لهذا الصف بعد." /> : <Filters />}
        {pdfBooks.filter((b) => { const l = recent.find((x) => x.key === `b:${b.id}`); return passFilter(!l ? 'new' : l.done ? 'done' : 'reading', b.id); }).map((b) => {
          const n = Object.keys(hl[b.id] || {}).length;
          const last = recent.find((x) => x.key === `b:${b.id}`);
          const total = Math.max(1, b.count - b.offset);
          return (
            <Pressable key={b.id} accessibilityRole="button" accessibilityLabel={`كتاب ${b.title}${last ? `، ${last.sub}، أنجزت ${last.pct || 0} بالمئة` : ''}`} onPress={() => { setStartPage(last && last.page ? last.page : 1); setReading(b.id); }}>
              <Card>
                <Txt size={20} weight="700">{b.title}</Txt>
                <Txt color={theme.sub} style={{ marginTop: 4 }}>{`${b.subject ? `${b.subject}، ` : ''}${total} صفحة`}</Txt>
                {last ? <View2 pct={last.pct || 0} text={`متابعة من ${last.sub}`} /> : null}
                {highlightIndex(gp, b).length ? <Txt color={theme.primary} style={{ marginTop: 4 }}>{`تظليلات في ${highlightIndex(gp, b).length} صفحات`}</Txt> : null}
                <Row style={{ flexWrap: 'wrap' }}>
                  <Chip label={fav[b.id] ? '★ في المفضلة' : '☆ أضف إلى المفضلة'} active={!!fav[b.id]} onPress={() => toggleFav(b.id)} />
                  {highlightIndex(gp, b).length ? <Chip label="اختبرني على تظليلاتي" onPress={() => quizHighlights(b)} /> : null}
                </Row>
              </Card>
            </Pressable>
          );
        })}
      </ScrollView>
    );
  }

  // الملازم: ملزمة PDF مستقلة لكل كتاب (الفصل الأول أو الثاني أو الكتاب كاملاً)
  if (section === 'guides') {
    if (guide) {
      return <GuideView title={`${guide.b.title} • ملزمة ${guide.label}`} chapters={guide.list} questions={guide.b.questions}
        cover={{ book: guide.b, gradeName: gradeInfo ? gradeInfo.grade.name : '', chapters: guide.list }}
        busy={guideBusy} onExport={() => shareBookGuide(guide.b, guide.list, guide.label)} onClose={() => setGuide(null)} />;
    }
    const withBooks = books.filter((b) => b.chapters.length);
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={() => setSection(null)} label="رجوع إلى المكتبة" />
        <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>الملازم</Txt>
        <Card><Txt color={theme.sub}>جاهزة للطباعة والمشاركة: فهرس بالدروس، ثم لكل درس خلاصته وأمثلته المحلولة وأهم أسئلته.</Txt></Card>
        {withBooks.length === 0 ? <EmptyState state="sleep" message="لا توجد ملازم لهذا الصف بعد." /> : withBooks.map((b) => {
          const col = styleOf(b.subject || b.title).color; const n = b.questions.filter((q) => q.inGuide).length;
          const sems = [1, 2].filter((s) => b.chapters.some((c) => c.semester === s));
          return (
            <Card key={b.id} style={{ borderColor: col, borderWidth: 2 }}>
              <Txt size={20} weight="700">{`${styleOf(b.subject || b.title).icon} ${b.title}`}</Txt>
              <Txt color={theme.sub} style={{ marginTop: 4 }}>{`${b.chapters.length} دروس${n ? `، ${n} سؤالاً محلولاً` : ''}`}</Txt>
              <Row style={{ flexWrap: 'wrap' }}>
                {sems.length > 1 ? sems.map((s) => <Chip key={s} label={`افتح ملزمة ${s === 1 ? 'الفصل الأول' : 'الفصل الثاني'}`} onPress={() => setGuide({ b, list: b.chapters.filter((c) => c.semester === s), label: s === 1 ? 'الفصل الأول' : 'الفصل الثاني' })} />) : null}
                <Chip label="افتح ملزمة الكتاب كاملاً" active onPress={() => setGuide({ b, list: b.chapters, label: 'الكتاب كاملاً' })} />
              </Row>
            </Card>
          );
        })}
        <Btn title="رجوع" kind="outline" onPress={() => setSection(null)} />
      </ScrollView>
    );
  }

  // شاشة الملخص
  if (book && chapterId) return <SummaryView key={`${book.id}:${chapterId}`} bookId={book.id} chapterId={chapterId} onStart={onStart} onBack={() => setChapterId(null)} />;

  // شاشة الكتاب: الفصول والأبواب
  if (book) {
    // أجزاء المادة الواحدة كتابان (مثل العربي: الجزء الأول والثاني)، فيُعرض الفصل من الجزء الذي يحويه.
    const parts = books.filter((b) => (b.subject || b.title) === (book.subject || book.title));
    const chs = parts.flatMap((b) => b.chapters.filter((c) => c.semester === sem).map((c) => ({ ...c, owner: b })));
    const semBook = chs.length ? chs[0].owner : book;
    const semEx = semesterExam(gradeId, semBook, sem);
    const doneN = book.chapters.filter((c) => cp[chapterKey(book.id, c.id)] && cp[chapterKey(book.id, c.id)].done).length;
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Back onPress={() => setBookId(null)} label="رجوع إلى الملخصات" />
        <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 6 }}>{book.title}</Txt>
        <Card><Txt weight="700">{`أنجزت ${doneN} من ${book.chapters.length} أبواب`}</Txt><Bar percent={book.chapters.length ? (doneN / book.chapters.length) * 100 : 0} label="تقدمك في الكتاب" /></Card>
        <Row>{[1, 2].map((n) => <Chip key={n} label={n === 1 ? 'الفصل الأول' : 'الفصل الثاني'} active={sem === n} onPress={() => setSem(n)} />)}</Row>
        {chs.length === 0 ? <EmptyState state="sleep" message="لا توجد أبواب في هذا الفصل بعد." /> : chs.map((c) => {
          const p = cp[chapterKey(c.owner.id, c.id)] || {};
          const state = p.mastered ? 'متقن' : p.done ? 'أنجزته' : '';
          return (
            <Pressable key={`${c.owner.id}:${c.id}`} accessibilityRole="button" accessibilityLabel={`${c.title}، الصفحات ${c.pages[0]} إلى ${c.pages[1]}${state ? `، ${state}` : ''}${p.best !== null && p.best !== undefined ? `، أفضل نتيجة ${p.best}` : ''}`} onPress={() => { setBookId(c.owner.id); setChapterId(c.id); }}>
              <Card>
                <Txt size={18} weight="700">{`${p.done ? '✓ ' : ''}${c.title}`}</Txt>
                <Txt color={theme.sub} style={{ marginTop: 4 }}>{`الصفحات ${c.pages[0]} إلى ${c.pages[1]}${p.best !== null && p.best !== undefined ? `، أفضل نتيجة ${p.best} من 100` : ''}`}</Txt>
              </Card>
            </Pressable>
          );
        })}
        {semEx.questions.length ? <Btn title={`اختبار ${sem === 1 ? 'الفصل الأول' : 'الفصل الثاني'} الشامل`} onPress={() => onStart(semEx)} /> : null}
      </ScrollView>
    );
  }

  // قائمة الكتب: اقتراح كتاب مرتبط بآخر مادة درسها الطالب.
  const norm = (s) => String(s || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase();
  const hits = query.trim() ? qIndex(gradeId).chapters.filter((c) => norm(`${c.ch.title} ${c.subject} ${c.book.title}`).includes(norm(query.trim()))) : [];
  const lastSum = recent.find((x) => x.kind === 'summary');
  const lastSubject = lastSum ? lastSum.sub : null;
  const unfinished = books.filter((b) => b.chapters.length && sumState(b).st !== 'done');
  const suggestion = (lastSubject && unfinished.find((b) => (b.subject || b.title) === lastSubject)) || unfinished[0] || null;
  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 96 }}>
      <Back onPress={() => setSection(null)} label="رجوع إلى المكتبة" />
      <Txt size={26} weight="800" accessibilityRole="header" style={{ marginBottom: 12 }}>الملخصات</Txt>
      <Card style={{ borderColor: cstat.state === 'verified' ? theme.primary : theme.danger }}><Txt weight="700" color={cstat.state === 'verified' ? theme.primary : theme.danger}>{`${cstat.state === 'verified' ? '✓' : '⚠'} ${cstat.label}`}</Txt><Txt color={theme.sub} size={13}>{cstat.note}</Txt></Card>
      <Field label="ابحث في الأبواب والمواد" value={query} onChangeText={setQuery} placeholder="مثال: الحركة أو الكسور" />
      {query.trim() ? (
        <View>
          {hits.length === 0 ? <Empty icon="🔍" text="لا نتائج لهذا البحث" sub="جرّب كلمة أخرى من عنوان الباب أو اسم المادة." /> : hits.slice(0, 30).map((c) => (
            <Pressable key={c.key} accessibilityRole="button" accessibilityLabel={`${c.ch.title}، ${c.subject}`} onPress={() => { setBookId(c.book.id); setChapterId(c.ch.id); setSem(c.ch.semester); }}>
              <Card style={{ borderColor: styleOf(c.subject).color, borderWidth: 2 }}><Txt weight="700" size={17}>{c.ch.title}</Txt><Txt size={13} color={theme.sub}>{`${styleOf(c.subject).icon} ${c.subject}، ${c.book.title}`}</Txt></Card>
            </Pressable>
          ))}
        </View>
      ) : null}
      {query.trim() ? null : suggestion ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`مقترح لك: ${suggestion.title}`} onPress={() => { setBookId(suggestion.id); setSem(suggestion.chapters[0] ? suggestion.chapters[0].semester : 1); }}>
          <Card style={{ borderColor: theme.accent, borderWidth: 2 }}><Txt size={13} color={theme.sub}>مقترح لك</Txt><Txt size={18} weight="800">{suggestion.title}</Txt><Txt color={theme.sub}>{lastSubject ? `لأنك درست في ${lastSubject} مؤخراً.` : 'ابدأ به الآن.'}</Txt></Card>
        </Pressable>
      ) : null}
      {query.trim() ? null : <Filters />}
      {(query.trim() ? [] : books.filter((b) => passFilter(sumState(b).st, b.id))).map((b) => {
        const { d, st } = sumState(b); const col = styleOf(b.subject || b.title).color;
        return (
          <View key={b.id}>
            <Pressable accessibilityRole="button" accessibilityLabel={`كتاب ${b.title}، ${st === 'done' ? 'مكتمل' : st === 'reading' ? 'قيد القراءة' : 'لم يبدأ'}، أنجزت ${d} من ${b.chapters.length} أبواب`} onPress={() => { setBookId(b.id); setSem(b.chapters[0] ? b.chapters[0].semester : 1); }}>
              <Card style={{ borderColor: col, borderWidth: 2 }}>
                <Txt size={20} weight="700">{`${styleOf(b.subject || b.title).icon} ${b.title}`}</Txt>
                <Txt color={theme.sub} style={{ marginTop: 4 }}>{`${b.chapters.length} أبواب، أنجزت ${d}، ${st === 'done' ? 'مكتمل' : st === 'reading' ? 'قيد القراءة' : 'لم يبدأ'}`}</Txt>
                <Bar percent={b.chapters.length ? (d / b.chapters.length) * 100 : 0} label={`تقدمك في ${b.title}`} height={6} color={col} />
              </Card>
            </Pressable>
            <Row style={{ marginBottom: 10 }}><Chip label={fav[b.id] ? '★ في المفضلة' : '☆ أضف إلى المفضلة'} active={!!fav[b.id]} onPress={() => toggleFav(b.id)} /></Row>
          </View>
        );
      })}
    </ScrollView>
  );
}

function View2({ pct, text }) {
  return <><Txt color={useApp().theme.primary} weight="700" style={{ marginTop: 4 }}>{`${text}، أنجزت ${pct}٪`}</Txt><Bar percent={pct} label="التقدم في الكتاب" height={6} /></>;
}
