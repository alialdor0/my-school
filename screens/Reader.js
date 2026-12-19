import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Alert, BackHandler, Image, PanResponder, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useApp } from '../context/AppContext';
import { searchBook, toNumber } from '../utils/bookSearch';
import { pageSlot } from '../utils/sheet';
import { loadBookData } from '../utils/bookData';
import { splitLines } from '../utils/readLines';
import { BIG_EXPORT_PAGES, blocksOf, bookHtml, hasAnyText, selectPages, MAX_SHARE_PAGES, limitShare } from '../utils/bookExport';
import { pushRecent } from '../utils/recent';
import { useStudyTimer } from '../utils/study';
import ListenBar from '../components/ListenBar';
import { splitSentences } from '../utils/tts';
import { Btn, Card, Chip, Field, Row, Section, Txt } from '../components/UI';
import { SPREADS, buildHighlightExam, highlightIndex, markKey } from '../utils/highlightExam';

const COLORS = { y: ['أصفر', 'rgba(255,214,0,0.42)'], g: ['أخضر', 'rgba(76,175,80,0.42)'], p: ['وردي', 'rgba(244,114,182,0.45)'] };

export default function Reader({ book: bookMeta, onClose, startPage, onStartExam }) {
  // الكتب بلا صور (نص فقط) تُفتح على نص الصفحة مباشرة، والنص الكامل يُحمَّل عند الفتح
  const hasImages = !!(bookMeta.images && bookMeta.images.length);
  const [data, setData] = useState(bookMeta.text ? { text: bookMeta.text, blocks: bookMeta.blocks } : null);
  const [dataFailed, setDataFailed] = useState(false);
  useEffect(() => {
    if (data) return undefined;
    let alive = true;
    loadBookData(bookMeta).then((d) => { if (alive) setData(d); }).catch(() => { if (alive) setDataFailed(true); });
    return () => { alive = false; };
  }, []);
  const book = useMemo(() => ({ ...bookMeta, text: data ? data.text : {}, blocks: data ? data.blocks : {} }), [bookMeta, data]);
  const { theme, gradeId, progress, updateProgress, scale, patchGrade, logActivity } = useApp();
  useStudyTimer(bookMeta.subject || bookMeta.title);
  const { width } = useWindowDimensions();
  const W = Math.round(width - 24);
  const H = Math.round(W * (book.size[1] / book.size[0]));
  const cols = (book.sheet && book.sheet.cols) || 1;
  const rows = (book.sheet && book.sheet.rows) || 1;
  const [page, setPage] = useState(Math.max(1, Math.min(bookMeta.count || 1, startPage || 1)));
  const viewed = useRef(new Set());
  const [curSent, setCurSent] = useState(-1);
  const [autoplay, setAutoplay] = useState(0);
  const textScroll = useRef(null); const blockY = useRef({});
  const [mode, setMode] = useState('view'); // view | mark | erase
  const [textMark, setTextMark] = useState(false); // وضع تظليل الأسطر في نص الصفحة
  const [spread, setSpread] = useState(1);
  const [qCount, setQCount] = useState(10);
  const [color, setColor] = useState('y');
  const [panel, setPanel] = useState(null); // null | search | toc | marks
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('all'); // all | range
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [drag, setDrag] = useState(null);
  const [shScope, setShScope] = useState('page'); // page | range | all : مشاركة PDF
  const [shFrom, setShFrom] = useState('');
  const [shTo, setShTo] = useState('');
  const [shBusy, setShBusy] = useState(false);
  const [textMode, setTextMode] = useState(!hasImages); // عرض نص الصفحة لقارئ الشاشة
  useEffect(() => {
    // إن كان قارئ الشاشة يعمل، يُفتح نص الصفحة تلقائياً
    AccessibilityInfo.isScreenReaderEnabled().then((on) => { if (on) setTextMode(true); }).catch(() => {});
  }, []);
  const pageTxt = (book.text && book.text[String(page)]) || '';
  const [fontStep, setFontStep] = useState(0); // حجم خط القراءة
  const [lineMode, setLineMode] = useState(true); // كل جملة عنصر مستقل يتنقل بينه قارئ الشاشة
  // كتل الصفحة: عناوين وفقرات (إن لم تتوفر تُقسَّم النص بالأسطر)
  const pageBlocks = (book.blocks && book.blocks[String(page)]) || pageTxt.split('\n').filter((x) => x.trim()).map((x) => ['p', x]);
  // الاستماع إلى نص الصفحة: كل جملة عنصر، وتُظلَّل الفقرة التي تحتوي الجملة المقروءة.
  const listenQueue = pageBlocks.flatMap(([bt, txt], k) => (bt === 'n' ? [] : splitSentences(txt).map((text) => ({ text, block: k }))));
  const curBlock = curSent >= 0 && listenQueue[curSent] ? listenQueue[curSent].block : -1;
  const onSent = (i) => {
    setCurSent(i);
    const it = i >= 0 ? listenQueue[i] : null;
    if (it && blockY.current[it.block] !== undefined && textScroll.current) textScroll.current.scrollTo({ y: Math.max(0, blockY.current[it.block] - 20), animated: true });
  };
  // عنوان القسم الحالي من فهرس الكتاب
  const sectionTitle = ((book.toc || []).filter((x) => x.page <= page).pop() || {}).title;

  const allMarks = (progress[gradeId] && progress[gradeId].highlights && progress[gradeId].highlights[book.id]) || {};
  const marks = allMarks[page] || [];
  const saveMarks = (pg, list) => {
    const old = (progress[gradeId] && progress[gradeId].highlights) || {};
    const next = { ...(old[book.id] || {}) };
    if (list.length) next[pg] = list; else delete next[pg];
    updateProgress(gradeId, { highlights: { ...old, [book.id]: next } });
  };

  // تظليل الأسطر في وضع نص الصفحة (يعمل مع قارئ الشاشة): textMarks[كتاب][صفحة] = ["كتلة:سطر"]
  const allText = (progress[gradeId] && progress[gradeId].textMarks && progress[gradeId].textMarks[book.id]) || {};
  const tmarks = allText[page] || [];
  const saveTextMarks = (pg, list) => {
    const old = (progress[gradeId] && progress[gradeId].textMarks) || {};
    const next = { ...(old[book.id] || {}) };
    if (list.length) next[pg] = list; else delete next[pg];
    updateProgress(gradeId, { textMarks: { ...old, [book.id]: next } });
  };
  const toggleTextMark = (kk, blockK, wide) => {
    if (wide) { const has = tmarks.some((m) => String(m).startsWith(`${blockK}:`)); saveTextMarks(page, has ? tmarks.filter((m) => !String(m).startsWith(`${blockK}:`)) : [...tmarks, kk]); }
    else saveTextMarks(page, tmarks.includes(kk) ? tmarks.filter((m) => m !== kk) : [...tmarks, kk]);
  };
  // يغلّف سطراً أو فقرة: يظهر مظللاً، وفي وضع التظليل يصير زراً بحالة «مظلل» لقارئ الشاشة.
  const wrapMark = (kk, blockK, text, node, wide = false) => {
    const on = wide ? tmarks.some((m) => String(m).startsWith(`${blockK}:`)) : tmarks.includes(kk);
    const bg = on ? { backgroundColor: 'rgba(255,214,0,0.42)', borderRadius: 6 } : null;
    if (!textMark) return on ? <View key={`m${kk}`} style={bg}>{node}</View> : node;
    return (
      <Pressable key={`m${kk}`} accessibilityRole="button" accessibilityState={{ selected: on }} accessibilityLabel={`${text}. ${on ? 'مظلل' : 'غير مظلل'}`}
        accessibilityHint="اضغط لتظليل هذا السطر أو إلغاء تظليله" onPress={() => toggleTextMark(kk, blockK, wide)} style={[bg, { minHeight: 44, justifyContent: 'center', borderWidth: on ? 0 : 1, borderColor: theme.border, borderRadius: 6, marginBottom: 4 }]}>
        {node}
      </Pressable>
    );
  };
  const gpNow = progress[gradeId] || {};
  const hIdx = highlightIndex(gpNow, book);
  const hasHere = hIdx.find((h) => h.page === page);
  const startHExam = (scope) => {
    const r = buildHighlightExam(gradeId, gpNow, book, { scope, page, spread, count: qCount });
    if (!r.ok) return Alert.alert('لا يمكن بناء الاختبار', r.message);
    const extra = [r.info.fallback ? 'لم نجد أسئلة تطابق كلمات الأسطر، فاستعملنا أسئلة الصفحة.' : '', r.info.uncovered.length ? `لا أسئلة قريبة من الصفحات: ${r.info.uncovered.join('، ')}.` : ''].filter(Boolean).join(' ');
    patchGrade(gradeId, () => ({ highlightExamAt: new Date().toISOString() }));
    const go = () => onStartExam(r.exam);
    if (extra) Alert.alert(`${r.exam.questions.length} سؤالاً`, extra, [{ text: 'ابدأ', onPress: go }, { text: 'إلغاء', style: 'cancel' }]); else go();
  };
  const preview = useMemo(() => buildHighlightExam(gradeId, gpNow, book, { scope: 'book', spread, count: 0 }), [gradeId, gpNow.highlights, gpNow.textMarks, book, spread]);

  // مراجع للقيم الحالية داخل مستجيب اللمس
  const live = useRef({});
  live.current = { mode, color, page, marks, saveMarks, W, H };
  const start = useRef(null);
  const rectOf = (s, x, y) => {
    const { W: w, H: h } = live.current;
    const x1 = Math.max(0, Math.min(w, Math.min(s.x, x))); const x2 = Math.max(0, Math.min(w, Math.max(s.x, x)));
    const y1 = Math.max(0, Math.min(h, Math.min(s.y, y))); const y2 = Math.max(0, Math.min(h, Math.max(s.y, y)));
    return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
  };
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => live.current.mode === 'mark',
    onMoveShouldSetPanResponder: () => live.current.mode === 'mark',
    onPanResponderGrant: (e) => { start.current = { x: e.nativeEvent.locationX, y: e.nativeEvent.locationY }; setDrag({ x: start.current.x, y: start.current.y, w: 0, h: 0 }); },
    onPanResponderMove: (e, g) => { if (start.current) setDrag(rectOf(start.current, start.current.x + g.dx, start.current.y + g.dy)); },
    onPanResponderRelease: (e, g) => {
      const s = start.current; start.current = null; setDrag(null);
      if (!s) return;
      const r = rectOf(s, s.x + g.dx, s.y + g.dy); const L = live.current;
      if (r.w > 8 && r.h > 6) L.saveMarks(L.page, [...L.marks, { x: r.x / L.W, y: r.y / L.H, w: r.w / L.W, h: r.h / L.H, c: L.color }]);
    },
    onPanResponderTerminate: () => { start.current = null; setDrag(null); },
  })).current;

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { if (panel) setPanel(null); else onClose(); return true; });
    return () => sub.remove();
  }, [panel, onClose]);

  const slot = pageSlot(page, cols, rows);
  const go = (p) => { setPage(Math.max(1, Math.min(book.count, p))); setPanel(null); };
  const printed = (p) => p - book.offset;
  const label = (p) => (printed(p) >= 1 ? `صفحة ${printed(p)}` : `غلاف أو مقدمة (${p})`);

  // حفظ آخر موضع للقراءة، وتسجيل الصفحات التي بقي الطالب عندها بضع ثوانٍ كنشاط تعليمي.
  useEffect(() => {
    const total = Math.max(1, book.count - book.offset);
    const t1 = setTimeout(() => {
      patchGrade(gradeId, (g) => ({ recent: pushRecent(g.recent, { key: `b:${book.id}`, kind: 'book', bookId: book.id, page, title: book.title, sub: label(page), pct: Math.round((Math.max(0, printed(page)) / total) * 100), done: printed(page) >= total }) }));
    }, 1000);
    const t2 = setTimeout(() => { if (!viewed.current.has(page)) { viewed.current.add(page); logActivity(gradeId, { pages: 1 }); if (viewed.current.size % 10 === 0) Alert.alert('استراحة قصيرة', `قرأت ${viewed.current.size} صفحات. خذ استراحة قصيرة ثم عد.`); } }, 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [page]);

  // ----- مشاركة PDF -----
  const shLimited = limitShare(selectPages({ scope: shScope, page, from: toNumber(shFrom), to: toNumber(shTo), count: book.count, offset: book.offset }));
  const shPages = shLimited.pages;
  const sharePdf = async () => {
    if (dataFailed || (!data && !bookMeta.text)) return Alert.alert('لم يُحمَّل نص الكتاب', 'انتظر قليلاً ثم حاول مرة أخرى.');
    const pages = shPages.map((p) => ({ label: label(p), blocks: blocksOf(book, p) }));
    if (!hasAnyText(pages)) return Alert.alert('لا يوجد نص', 'لا يتوفر نص لهذه الصفحات، فلا يمكن إنشاء ملف منها.');
    const run = async () => {
      setShBusy(true);
      try {
        const Print = require('expo-print'); const Sharing = require('expo-sharing');
        const d = new Date();
        const html = bookHtml({ title: book.title, pages, date: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}` });
        const { uri } = await Print.printToFileAsync({ html, width: 595, height: 842 });
        if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: book.title });
        else Alert.alert('تعذرت المشاركة', 'المشاركة غير متاحة على هذا الجهاز.');
      } catch (e) {
        Alert.alert('تعذر إنشاء الملف', pages.length > 40 ? 'الملف كبير. جرّب مشاركة جزء منه بتحديد «من صفحة إلى صفحة».' : 'حاول مرة أخرى.');
      } finally { setShBusy(false); }
    };
    if (pages.length > BIG_EXPORT_PAGES) Alert.alert('ملف كبير', `سيحتوي الملف على ${pages.length} صفحة، وقد يستغرق إنشاؤه دقيقة أو أكثر. هل تتابع؟`, [{ text: 'تابع', onPress: run }, { text: 'إلغاء', style: 'cancel' }]);
    else run();
  };

  const num = toNumber(query);
  const results = useMemo(() => (num === null && query.trim()
    ? searchBook(book, query, scope === 'range' ? { from: toNumber(from) || undefined, to: toNumber(to) || undefined } : {}) : []), [query, scope, from, to, book]);

  // ----- اللوحات -----
  if (panel) {
    return (
      <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Txt size={24} weight="800" style={{ marginBottom: 10 }}>{panel === 'search' ? 'بحث في الكتاب' : panel === 'toc' ? 'المحتويات' : panel === 'share' ? 'مشاركة كملف PDF' : 'تظليلاتي'}</Txt>
        {panel === 'search' ? (
          <View>
            <Field label="رقم صفحة أو موضوع" value={query} onChangeText={setQuery} placeholder="مثال: 12 أو التمثيل الضوئي" />
            <Row>
              <Chip label="الكتاب كاملاً" active={scope === 'all'} onPress={() => setScope('all')} />
              <Chip label="من صفحة إلى صفحة" active={scope === 'range'} onPress={() => setScope('range')} />
            </Row>
            {scope === 'range' ? (
              <Row>
                <View style={{ flex: 1, marginLeft: 8 }}><Field label="من" value={from} onChangeText={setFrom} keyboardType="numeric" /></View>
                <View style={{ flex: 1 }}><Field label="إلى" value={to} onChangeText={setTo} keyboardType="numeric" /></View>
              </Row>
            ) : null}
            {num !== null ? (
              num + book.offset >= 1 && num + book.offset <= book.count
                ? <Btn title={`اذهب إلى صفحة ${num}`} onPress={() => go(num + book.offset)} />
                : <Card><Txt color={theme.danger}>{`لا توجد صفحة بهذا الرقم. صفحات الكتاب من 1 إلى ${book.count - book.offset}.`}</Txt></Card>
            ) : null}
            {num === null && query.trim().length >= 2 && results.length === 0 ? <Card><Txt color={theme.sub}>لا توجد نتائج. جرّب كلمة أقصر أو راجع المحتويات.</Txt></Card> : null}
            {results.map((r) => (
              <Pressable key={r.page} accessibilityRole="button" accessibilityLabel={`${label(r.page)}، ${r.snippet}`} onPress={() => go(r.page)}>
                <Card><Txt weight="700" color={theme.primary}>{label(r.page)}</Txt><Txt color={theme.sub} style={{ marginTop: 4 }}>{r.snippet}</Txt></Card>
              </Pressable>
            ))}
          </View>
        ) : null}
        {panel === 'toc' ? (book.toc && book.toc.length ? book.toc.map((t, i) => (
          <Pressable key={i} accessibilityRole="button" accessibilityLabel={`${t.title}، ${label(t.page)}`} onPress={() => go(t.page)}>
            <Card style={{ marginRight: ((t.level || 1) - 1) * 16 }}><Txt weight={(t.level || 1) === 1 ? '800' : '700'}>{t.title}</Txt><Txt color={theme.sub}>{label(t.page)}</Txt></Card>
          </Pressable>
        )) : <Card><Txt color={theme.sub}>لا يوجد فهرس لهذا الكتاب. استخدم البحث برقم الصفحة أو بالموضوع.</Txt></Card>) : null}
        {panel === 'marks' ? (
          <View>
            {hIdx.length && onStartExam ? (
              <Section icon="📝" title="اختبار من تظليلاتي" hint="تُختار الأسئلة المرتبطة بالصفحات والأسطر التي ظللتها.">
                <Card>
                  <Txt weight="700">{preview.ok ? `المتاح ${preview.exam.questions.length} سؤالاً من ${hIdx.length} صفحات مظللة` : preview.message}</Txt>
                  {preview.info && preview.info.pages.length ? <Txt size={13} color={theme.sub}>{`أرقام الصفحات المطبوعة المظللة: ${preview.info.pages.slice(0, 12).join('، ')}. إن لم تطابق أرقام كتابك فأخبرنا ليُضبط الربط.`}</Txt> : null}
                  <Txt size={13} color={theme.sub}>مدى البحث حول الصفحة المظللة:</Txt>
                  <Row style={{ flexWrap: 'wrap' }}>{SPREADS.map(([k, l]) => <Chip key={k} label={l} active={spread === k} onPress={() => setSpread(k)} />)}</Row>
                  <Txt size={13} color={theme.sub}>عدد الأسئلة:</Txt>
                  <Row style={{ flexWrap: 'wrap' }}>{[5, 10, 15, 0].map((n) => <Chip key={n} label={n === 0 ? 'كل المتاح' : String(n)} active={qCount === n} onPress={() => setQCount(n)} />)}</Row>
                  <Btn title="اختبرني على كل تظليلاتي" disabled={!preview.ok} onPress={() => startHExam('book')} />
                  <Btn title="اختبرني على تظليلات هذه الصفحة" kind="outline" disabled={!hasHere} onPress={() => startHExam('page')} />
                  <Btn title="اختبرني على الأسطر المظللة في هذه الصفحة" kind="outline" disabled={!hasHere || !hasHere.lines} onPress={() => startHExam('lines')} />
                  <Txt size={12} color={theme.sub}>تحديد السطر من تظليل الصورة تقريبي. للدقة الكاملة ظلّل الأسطر في «نص الصفحة».</Txt>
                </Card>
              </Section>
            ) : null}
            {hIdx.length ? hIdx.map((h) => (
              <Pressable key={h.page} accessibilityRole="button" accessibilityLabel={`${label(h.page)}، ${h.rects} تظليل، ${h.lines} سطر`} onPress={() => go(h.page)}>
                <Card><Txt weight="700">{label(h.page)}</Txt><Txt color={theme.sub}>{`${h.rects} تظليل على الصورة، ${h.lines} سطر مظلل`}</Txt></Card>
              </Pressable>
            )) : <Card><Txt color={theme.sub}>لم تظلل شيئاً بعد. على الصورة: اختر «تظليل» ثم اسحب بإصبعك. وفي «نص الصفحة»: اختر «تظليل الأسطر» واضغط على السطر.</Txt></Card>}
          </View>
        ) : null}
        {panel === 'share' ? (
          <View>
            <Card>
              <Txt>يُنشأ ملف PDF منسّق من نص الكتاب (العناوين والفقرات والبنود). هو نص مستخرج وليس الملف الأصلي ولا صور صفحاته، وقد تظهر فيه أخطاء بسيطة.</Txt>
            </Card>
            <Txt weight="700" style={{ marginTop: 6 }}>ما الذي تريد مشاركته؟</Txt>
            <Row style={{ flexWrap: 'wrap' }}>
              <Chip label={`هذه الصفحة (${label(page)})`} active={shScope === 'page'} onPress={() => setShScope('page')} />
              <Chip label="من صفحة إلى صفحة" active={shScope === 'range'} onPress={() => setShScope('range')} />
            </Row>
            {shScope === 'range' ? (
              <Row>
                <View style={{ flex: 1, marginLeft: 8 }}><Field label="من" value={shFrom} onChangeText={setShFrom} keyboardType="numeric" /></View>
                <View style={{ flex: 1 }}><Field label="إلى" value={shTo} onChangeText={setShTo} keyboardType="numeric" /></View>
              </Row>
            ) : null}
            <Txt color={theme.sub} accessibilityLiveRegion="polite">{shLimited.tooMany ? `الحد الأقصى ${MAX_SHARE_PAGES} صفحة في الملف الواحد (باب أو درس). قلّل المدى.` : shPages.length ? `سيحتوي الملف على ${shPages.length} ${shPages.length <= 10 ? 'صفحات' : 'صفحة'}.` : (shScope === 'range' ? `اكتب رقمي الصفحتين. صفحات الكتاب من 1 إلى ${Math.max(1, book.count - book.offset)}.` : 'لا توجد صفحات.')}</Txt>
            <Btn title={shBusy ? 'جارٍ إنشاء الملف...' : '📤 أنشئ PDF وشاركه'} disabled={shBusy || !shPages.length} onPress={sharePdf} />
          </View>
        ) : null}
        <Btn title="رجوع إلى الصفحة" kind="outline" onPress={() => setPanel(null)} />
      </ScrollView>
    );
  }

  // ----- الصفحة -----
  return (
    <View style={{ flex: 1 }}>
      <Row style={{ justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 12 }}>
        <Txt weight="800" size={17} style={{ flex: 1 }} numberOfLines={1}>{book.title}</Txt>
        <Pressable accessibilityRole="button" accessibilityLabel="إغلاق الكتاب" onPress={onClose}><Txt color={theme.danger} weight="700">إغلاق</Txt></Pressable>
      </Row>
      <View style={{ paddingHorizontal: 12, paddingTop: 8 }}>
        <Row style={{ flexWrap: 'wrap' }}>
          {hasImages ? <Chip label={textMode ? 'عرض الصورة' : 'نص الصفحة'} active={textMode} onPress={() => setTextMode(!textMode)} /> : null}
          {textMode ? <Chip label={textMark ? '✓ وضع تظليل الأسطر' : 'تظليل الأسطر'} active={textMark} onPress={() => setTextMark(!textMark)} /> : null}
          {textMode ? null : <Chip label="تصفح" active={mode === 'view'} onPress={() => setMode('view')} />}
          {textMode ? null : <Chip label="تظليل" active={mode === 'mark'} onPress={() => setMode('mark')} />}
          {textMode ? null : <Chip label="ممحاة" active={mode === 'erase'} onPress={() => setMode('erase')} />}
          <Chip label="بحث" onPress={() => setPanel('search')} />
          <Chip label="المحتويات" onPress={() => setPanel('toc')} />
          <Chip label="تظليلاتي" onPress={() => setPanel('marks')} />
          <Chip label="📤 مشاركة PDF" onPress={() => setPanel('share')} />
        </Row>
        {!textMode && mode === 'mark' ? (
          <Row style={{ flexWrap: 'wrap' }}>{Object.keys(COLORS).map((k) => <Chip key={k} label={COLORS[k][0]} active={color === k} onPress={() => setColor(k)} />)}</Row>
        ) : null}
        {!textMode && mode === 'erase' ? <Txt size={13} color={theme.sub}>اضغط على أي تظليل لحذفه.</Txt> : null}
        {textMode && textMark ? <Txt size={13} color={theme.sub}>اضغط على أي سطر لتظليله، واضغط عليه مرة أخرى لإلغاء تظليله. حدّد ما تريد أن تُختبر فيه.</Txt> : null}
      </View>
      {textMode ? (
        <ScrollView ref={textScroll} contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
          <ListenBar queue={listenQueue} resetKey={page} onCurrent={onSent} autoplay={autoplay} onFinished={() => { if (page >= book.count) return false; setPage(page + 1); setAutoplay((a) => a + 1); return true; }} canContinue />
          {/* رأس الصفحة: عنوان القسم ورقم الصفحة، كما في كتب المكتبات الرقمية */}
          <Row style={{ justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: theme.border, paddingBottom: 8, marginBottom: 14 }}>
            <Txt size={14} color={theme.sub} style={{ flex: 1 }} numberOfLines={1} accessibilityRole="header">{sectionTitle || book.title}</Txt>
            <Txt size={14} color={theme.sub} weight="700" style={{ marginRight: 12 }}>{printed(page) >= 1 ? String(printed(page)) : ''}</Txt>
          </Row>
          <Row style={{ marginBottom: 6 }}>
            <Chip label="خط أصغر" onPress={() => setFontStep(Math.max(-3, fontStep - 1))} />
            <Chip label="خط أكبر" onPress={() => setFontStep(Math.min(6, fontStep + 1))} />
            <Chip label={lineMode ? 'عرض كفقرات' : 'عرض كأسطر'} onPress={() => setLineMode(!lineMode)} />
          </Row>
          {Array.isArray(book.ocr) && book.ocr.includes(page) ? <Txt size={14} color={theme.sub} accessibilityLanguage="ar" style={{ marginBottom: 10 }}>هذا النص استُخرج آلياً من صورة الصفحة، وقد يحتوي أخطاء.</Txt> : null}
          {pageBlocks.length ? pageBlocks.map(([t, txt], k) => <View key={`blk${k}`} onLayout={(e) => { blockY.current[k] = e.nativeEvent.layout.y; }} style={curBlock === k ? { backgroundColor: `${theme.accent}55`, borderRadius: 6 } : null}>{(() => {
            const base = 18 + fontStep * 2;
            if (t === 'h') return <Txt key={k} accessibilityRole="header" accessibilityLanguage="ar" weight="800" size={base + 3} style={{ marginTop: 16, marginBottom: 6, lineHeight: Math.round(scale(base + 3) * 1.6) }}>{txt}</Txt>;
            if (t === 'n') return <Txt key={k} accessibilityLanguage="ar" color={theme.sub} size={base - 3} style={{ marginTop: 8, marginBottom: 4 }}>{txt}</Txt>;
            if (lineMode && (t === 'p' || t === 'l' || t === 'd')) {
              const parts = splitLines(txt);
              return parts.map((ln, j) => wrapMark(markKey(k, j), k, ln, (
                <Txt key={`${k}-${j}`} selectable accessibilityLanguage="ar" size={t === 'd' ? base - 1 : base}
                  style={{ marginBottom: j === parts.length - 1 ? 12 : 3, paddingRight: t === 'l' ? 12 : 0, lineHeight: Math.round(scale(base) * 1.75), ...(t === 'd' ? { paddingHorizontal: 10, borderRightWidth: 3, borderRightColor: theme.accent } : {}) }}>{ln}</Txt>
              )));
            }
            if (t === 'd') return wrapMark(markKey(k, 'a'), k, txt, <Txt key={k} accessibilityLanguage="ar" size={base - 1} style={{ marginBottom: 6, lineHeight: Math.round(scale(base - 1) * 1.7), paddingHorizontal: 10, borderRightWidth: 3, borderRightColor: theme.accent }}>{txt}</Txt>, true);
            return wrapMark(markKey(k, 'a'), k, txt, <Txt key={k} selectable accessibilityLanguage="ar" size={base} style={{ marginBottom: t === 'l' ? 6 : 12, paddingRight: t === 'l' ? 12 : 0, textAlign: 'justify', lineHeight: Math.round(scale(base) * 1.8) }}>{txt}</Txt>, true);
          })()}</View>) : (
            <Card><Txt accessibilityLanguage="ar">{!data ? (dataFailed ? 'تعذر تحميل نص الكتاب. تحقق من الاتصال وأعد المحاولة.' : 'جارٍ تحميل نص الكتاب...') : `لا يتوفر نص لهذه الصفحة، فهي صورة أو رسم.${hasImages ? ' اضغط عرض الصورة لرؤيتها.' : ''}`}</Txt></Card>
          )}
        </ScrollView>
      ) : (
      <ScrollView scrollEnabled={mode !== 'mark'} maximumZoomScale={3} minimumZoomScale={1} contentContainerStyle={{ alignItems: 'center', paddingVertical: 8 }}>
        <View style={{ width: W, height: H, backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
          <Image source={book.images[slot.sheet]} resizeMode="stretch" accessibilityLabel={`صورة ${label(page)}. لقراءة النص اضغط نص الصفحة.`}
            style={{ position: 'absolute', width: W * cols, height: H * rows, left: -slot.col * W, top: -slot.row * H }} />
          {marks.map((m, i) => (
            <Pressable key={i} disabled={mode !== 'erase'} pointerEvents={mode === 'mark' ? 'none' : 'auto'}
              accessibilityRole="button" accessibilityLabel="حذف التظليل"
              onPress={() => saveMarks(page, marks.filter((_, j) => j !== i))}
              style={{ position: 'absolute', left: m.x * W, top: m.y * H, width: m.w * W, height: m.h * H, backgroundColor: COLORS[m.c] ? COLORS[m.c][1] : COLORS.y[1], borderWidth: mode === 'erase' ? 2 : 0, borderColor: theme.danger }} />
          ))}
          {drag ? <View pointerEvents="none" style={{ position: 'absolute', left: drag.x, top: drag.y, width: drag.w, height: drag.h, backgroundColor: COLORS[color][1] }} /> : null}
          {mode === 'mark' ? <View {...pan.panHandlers} style={{ position: 'absolute', left: 0, top: 0, width: W, height: H }} /> : null}
        </View>
      </ScrollView>
      )}
      <Row style={{ padding: 12 }}>
        <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title="التالي" disabled={page >= book.count} onPress={() => go(page + 1)} /></View>
        <View style={{ flex: 2, marginHorizontal: 4 }}><Txt weight="700" style={{ textAlign: 'center' }}>{`${label(page)} من ${book.count - book.offset}`}</Txt></View>
        <View style={{ flex: 1, marginHorizontal: 4 }}><Btn title="السابق" kind="outline" disabled={page <= 1} onPress={() => go(page - 1)} /></View>
      </Row>
    </View>
  );
}
