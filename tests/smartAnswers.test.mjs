import test from 'node:test';
import assert from 'node:assert/strict';
import { answerHint, answerKeyboard, isFraction, isNumericAnswer, judgeAnswer, parseNumber, parseQuantity, sameQuantity } from '../utils/arabic.js';
import { fractionHintStep, writingHintStep } from '../utils/hints.js';
import { gradeQuestion } from '../utils/exam.js';
import { eliminatedFor, helpLines, helpSteps, maskLine, thinkLine } from '../utils/biboHelp.js';
import { getBooks } from '../data/books/index.js';

const toHindi = (s) => String(s).replace(/[0-9]/g, (d) => String.fromCharCode(0x0660 + Number(d)));

test('قراءة الأعداد: آلاف بمسافة أو فاصلة وفاصلة عشرية وأرقام هندية وكسور', () => {
  assert.equal(parseNumber('7 000 000 000'), 7e9);
  assert.equal(parseNumber('7,000,000,000'), 7e9);
  assert.equal(parseNumber('7\u00A0000'), 7000);
  assert.equal(parseNumber(toHindi('7 000 000')), 7e6);
  assert.equal(parseNumber('٣٬٤٠٠'), 3400);
  assert.equal(parseNumber('4,25'), 4.25);
  assert.equal(parseNumber('1,250'), 1250);            // ثلاث منازل بعد الفاصلة: آلاف لا كسر عشري
  assert.equal(parseNumber('٣٫٥'), 3.5);
  assert.equal(parseNumber('45 %'), 45);
  assert.equal(parseNumber('−4'), -4);
  assert.equal(parseNumber('1/4'), 0.25);
  assert.equal(parseNumber('1/0'), null);
  ['', 'abc', '12 كم', '1 2', '1,2,3', '12.', '٣٫'].forEach((x) => assert.equal(parseNumber(x), null, x));
  assert.equal(isNumericAnswer('7 000 000 000'), true);
  assert.equal(isNumericAnswer('1948 م'), false);          // الوحدة ليست عدداً صرفاً (لوحة الكتابة تبقى)
  assert.equal(isFraction('٣/٤'), true); assert.equal(isFraction('0.75'), false);
});

test('عدد مع وحدة: القيمة تكفي، والوحدة إن كُتبت وجب أن تطابق', () => {
  assert.deepEqual(parseQuantity('5 سم'), { value: 5, unit: 'سم', fraction: false, key: '5' });
  assert.equal(parseQuantity('7 000 000 000 نسمة').value, 7e9);
  assert.equal(parseQuantity('100 عدد غير أولي'), null);   // أكثر من كلمتين: جملة لا وحدة
  assert.equal(parseQuantity('5 في 3'), null);
  assert.equal(sameQuantity('5', '5 سم'), true);
  assert.equal(sameQuantity('5 سم', '5 سم'), true);
  assert.equal(sameQuantity('5 كم', '5 سم'), false);       // وحدة خاطئة
  assert.equal(sameQuantity('6', '5 سم'), false);
  assert.equal(sameQuantity('1948', '1948 م'), true);
  assert.equal(sameQuantity('5 سم', '5'), true);           // النموذج بلا وحدة
  assert.equal(sameQuantity('7000000000', '7 000 000 000'), true);
  assert.equal(sameQuantity('٧,٠٠٠', '7000'), true);
  assert.equal(sameQuantity('كلمة', '5'), false);
  assert.equal(sameQuantity('5', 'خمسة'), null);           // النموذج ليس عدداً
});

test('الكسر يُقارن بشكله: 2/4 ليست 1/2', () => {
  assert.equal(sameQuantity('1/2', '1/2'), true);
  assert.equal(sameQuantity('١ / ٢', '1/2'), true);
  assert.equal(sameQuantity('2/4', '1/2'), false);
  assert.equal(sameQuantity('0.5', '1/2'), false);
  assert.equal(sameQuantity('1/2', '0.5'), false);
});

test('لوحة المفاتيح وتلميح قارئ الشاشة لحقل الإجابة', () => {
  assert.equal(answerKeyboard('7 000 000 000'), 'number-pad');       // الآلاف لا تحتاج فاصلة في اللوحة
  assert.equal(answerKeyboard('7,000,000,000'), 'number-pad');
  assert.equal(answerKeyboard('4,25'), 'decimal-pad');
  assert.equal(answerKeyboard('1/4'), 'numbers-and-punctuation');
  assert.equal(answerKeyboard('5 سم'), 'default');
  assert.equal(answerHint('1948'), 'اكتب الإجابة بالأرقام');
  assert.equal(answerHint('1/4', ['0.25']), 'اكتب الإجابة بالأرقام');
  assert.equal(answerHint('went'), 'اكتب الإجابة بالإنجليزية');
  assert.equal(answerHint('الماء'), 'اكتب الإجابة بالعربية');
  assert.equal(answerHint('', []), 'اكتب الإجابة بالعربية');
});

test('التصحيح التلقائي يتسامح مع خطأ إملائي واحد في الكلمة العربية الطويلة فقط', () => {
  assert.equal(judgeAnswer('التمتيل الضوئي', 'التمثيل الضوئي').pass, true);       // حرف بدل حرف
  assert.equal(judgeAnswer('التثميل الضوئي', 'التمثيل الضوئي').pass, true);       // حرفان تبادلا
  assert.equal(judgeAnswer('التمثيلل الضوئي', 'التمثيل الضوئي').pass, true);      // حرف زائد
  assert.equal(judgeAnswer('التمثل الضوئي', 'التمثيل الضوئي').pass, true);        // حرف ناقص
  assert.equal(judgeAnswer('التمتتيل الضوئي', 'التمثيل الضوئي').pass, false);     // خطآن
  assert.equal(judgeAnswer('جار', 'حار').pass, false);                            // كلمة قصيرة: لا تسامح
  assert.equal(judgeAnswer('beutiful', 'beautiful').pass, false);                 // الإملاء الإنجليزي مقصود
  assert.equal(judgeAnswer('ماء', 'الماء').pass, true);                           // «ال» التعريف
  assert.equal(judgeAnswer('الماء', 'ماء').pass, true);
  // لا تسرق كلمة شبيهة مكان كلمة مطابقة: «المنتجون» و«المنتجات» كلمتان مختلفتان في الجواب
  assert.equal(judgeAnswer('المنتجون', 'المنتجون المنتجات').pass, false);
  const r = judgeAnswer('التمتيل', 'التمثيل الضوئي'); assert.deepEqual(r.missing, ['الضوئي']);
});

test('الأعداد في التصحيح التلقائي: وحدة اختيارية وآلاف بمسافة', () => {
  assert.deepEqual(judgeAnswer('7,000,000,000', '7 000 000 000'), { kind: 'number', pass: true, similarity: 1, matched: [], missing: [], threshold: 1 });
  assert.equal(judgeAnswer('5', '5 سم').pass, true);
  assert.equal(judgeAnswer('5 كم', '5 سم').pass, false);
  assert.equal(judgeAnswer('2/4', '1/2').pass, false);
  assert.equal(judgeAnswer('ولد عام 1977', 'ولد في القاهرة عام 1977م.').pass, false);   // نص لا عدد: المقارنة بالكلمات كما كانت
});

test('أكمل الفراغ: الجواب العددي بقيمته', () => {
  const q = { id: 'f1', type: 'fill', text: 'ك', answer: '7 000 000 000' };
  ['7000000000', '7 000 000 000', '7,000,000,000', toHindi('7000000000')].forEach((x) => assert.equal(gradeQuestion(q, x), 1, x));
  assert.equal(gradeQuestion(q, '7000000001'), 0);
  assert.equal(gradeQuestion({ ...q, answer: '5 سم' }, '5'), 1);
  assert.equal(gradeQuestion({ ...q, answer: '5 سم' }, '5 كم'), 0);
  assert.equal(gradeQuestion({ ...q, answer: '1/4' }, '2/8'), 0);
  assert.equal(gradeQuestion({ ...q, answer: 'الماء' }, 'الماه'), 0);                 // النص يبقى صارماً (قد يكون سؤال إملاء)
  assert.equal(gradeQuestion({ ...q, answer: 'الماء' }, 'الماء'), 1);
  assert.equal(gradeQuestion({ ...q, answer: '3', accepted: ['ثلاثة'] }, 'ثلاثة'), 1);
});

test('تلميحات الكسر لا تكشف البسط', () => {
  const q = { pageRef: 8 };
  assert.equal(fractionHintStep(q, '3/8', 0).kind, 'where');
  assert.match(fractionHintStep(q, '3/8', 1).line, /كسر/);
  const den = fractionHintStep(q, '3/8', 2).line; assert.match(den, /«8»/); assert.doesNotMatch(den, /«3»/);
  assert.equal(fractionHintStep(q, '3/8', 3), null);
  assert.equal(fractionHintStep({}, '3/8', 0).kind, 'form');
  assert.equal(writingHintStep(q, '', '3/8', 0).kind, 'where');                      // الكسر يسلك سلّمه لا سلّم الأرقام
  assert.equal(writingHintStep(q, '', '1948', 1).kind, 'digits');
});

test('مساعدة صح وخطأ: تلميح تفكير حسب الكلمات المفتاحية ولا يكشف الجواب', () => {
  const t = (text) => ({ id: 't', type: 'tf', text, answer: true });
  assert.match(thinkLine(t('كل المعادن صلبة')), /«كل»/);
  assert.match(thinkLine(t('الماء يتجمد دائماً عند الصفر')), /«دائما»/);
  assert.match(thinkLine(t('تشمل الدراسة كافة الكائنات')), /«كافة»/);
  assert.match(thinkLine(t('يتكون الهواء من الأكسجين فقط')), /«فقط»/);
  assert.match(thinkLine(t('الأرض ليست كروية تماماً')), /نفي/);
  assert.match(thinkLine(t('Plants never need water')), /«never»/);
  assert.ok(thinkLine(t('الشمس نجم')).length > 20);                                   // عبارة عامة حين لا كلمة مفتاحية
  assert.deepEqual(helpSteps({ ...t('ع'), pageRef: 4 }).map((s) => s.kind), ['where', 'think']);
  ['كل شيء', 'الجو بارد', 'x'].forEach((x) => assert.doesNotMatch(thinkLine(t(x)), /الإجابة صح|الإجابة خطأ|العبارة صحيحة|العبارة خاطئة/));
});

test('مساعدة الوصل: زوج ثم زوج، ويبقى زوجان على الأقل', () => {
  const m = { id: 'm', type: 'match', text: 'صِل', pageRef: 7, pairs: [['أ', '١'], ['ب', '٢'], ['ج', '٣'], ['د', '٤']] };
  assert.deepEqual(helpSteps(m).map((s) => s.kind), ['where', 'pair', 'pair']);
  const l = helpLines(m, 3);
  assert.match(l[1], /«أ» بـ «١»/); assert.match(l[2], /«ب» بـ «٢»/);
  assert.deepEqual(helpSteps({ ...m, pairs: m.pairs.slice(0, 3) }).map((s) => s.kind), ['where', 'pair']);
  assert.deepEqual(helpSteps({ ...m, pairs: m.pairs.slice(0, 2) }).map((s) => s.kind), ['where']);
});

test('مساعدة الترتيب: العنصر الأول ثم الثاني', () => {
  const o = { id: 'o', type: 'order', text: 'رتب', pageRef: 3, items: ['س', 'ص', 'ع', 'ف'] };
  assert.deepEqual(helpSteps(o).map((s) => s.kind), ['where', 'next', 'next']);
  const long = { ...o, items: ['أولاً: الفعل المضارع المجزوم بلا الناهية وعلامة جزمه السكون الظاهرة على آخره', 'ب', 'ج', 'د'] };
  assert.ok(helpLines(long, 2)[1].length < 90 && helpLines(long, 2)[1].includes('…'));      // العنصر الطويل يُختصر
  const l = helpLines(o, 3);
  assert.match(l[1], /العنصر الأول.*«س»/); assert.match(l[2], /العنصر الثاني.*«ص»/);
  assert.deepEqual(helpSteps({ ...o, items: ['س', 'ص'] }).map((s) => s.kind), ['where']);
});

test('أكمل الفراغ: بعض الحروف بعد أول حرف، للكلمة الطويلة غير الرقمية فقط', () => {
  const f = { id: 'f', type: 'fill', text: 'ك', answer: 'الماء', pageRef: 3 };
  assert.deepEqual(helpSteps(f).map((s) => s.kind), ['where', 'letter', 'mask']);
  assert.equal(maskLine('الماء'), 'ومن حروفها: الحرف الثاني «ل»، والحرف الرابع «ا».');
  assert.match(maskLine('الاستواء'), /الثاني «ل».*الرابع «س».*السادس «و»/);
  assert.deepEqual(helpSteps({ ...f, answer: 'نهر' }).map((s) => s.kind), ['where', 'letter']);             // قصيرة
  assert.deepEqual(helpSteps({ ...f, answer: 'عبد الله بن مسعود' }).map((s) => s.kind), ['where', 'letter']); // عدة كلمات
  assert.deepEqual(helpSteps({ ...f, answer: '1948' }).map((s) => s.kind), ['where', 'letter']);              // رقمية
  assert.match(helpLines({ ...f, answer: '3/8' }, 2)[1], /مقامه «8»/);
  assert.doesNotMatch(helpLines({ ...f, answer: '3/8' }, 2)[1], /«3»/);
  assert.match(helpLines({ ...f, answer: '7 000 000 000' }, 2)[1], /رقم من 10 خانات.*«7»/);
});

test('راجع الملخص: الخطوة الأخيرة وتظهر فقط حين يُعرف القسم، ولا تغيّر أرقام الخطوات الأخرى', () => {
  const mcq = { id: 'q1', type: 'mcq', text: 'س', options: ['أ', 'ب', 'ج', 'د'], answer: 2, pageRef: 12 };
  assert.deepEqual(helpSteps(mcq, { section: 'الخلية' }).map((s) => s.kind), ['where', 'eliminate', 'eliminate', 'recall']);
  assert.deepEqual(helpSteps(mcq, {}).map((s) => s.kind), ['where', 'eliminate', 'eliminate']);
  assert.match(helpLines(mcq, 4, { section: 'الخلية' })[3], /ملخص الباب: «الخلية»/);
  assert.deepEqual(eliminatedFor(mcq, 3), [0, 1]);
  assert.deepEqual(helpSteps({ id: 't', type: 'tf', text: 'ع' }, { section: 'س' }).map((s) => s.kind), ['think', 'recall']);
});

test('كل أسئلة الكتب: المساعدات والتصحيح لا تنهار ولا تكتب undefined', () => {
  let n = 0;
  ['m2', 'p5'].forEach((g) => getBooks(g).forEach((b) => b.questions.forEach((q) => {
    const subs = q.type === 'pick' ? q.items : [q];
    subs.forEach((x) => {
      const steps = helpSteps(x, { section: 'قسم' });
      const lines = helpLines(x, steps.length, { chapter: 'باب', section: 'قسم' });
      assert.equal(lines.length, steps.length, x.id);
      lines.forEach((l) => { assert.ok(typeof l === 'string' && l.length > 5 && !/undefined|null|NaN/.test(l), `${x.id}: ${l}`); });
      if (x.type === 'fill') { assert.equal(gradeQuestion(x, x.answer), 1, x.id); (x.accepted || []).forEach((a) => assert.equal(gradeQuestion(x, a), 1, x.id)); }
      n += 1;
    });
  })));
  assert.ok(n > 100);
});

test('عدد الحروف بصيغة سليمة في تلميح بيبو', () => {
  const f = (answer) => ({ id: 'f', type: 'fill', text: 'ك', answer });
  assert.match(helpLines(f('عد'), 1)[0], /من حرفين\./);
  assert.match(helpLines(f('أ'), 1)[0], /حرف واحد\./);
  assert.match(helpLines(f('الماء'), 1)[0], /5 حروف\./);
  assert.match(helpLines(f('الاستعمار'), 1)[0], /9 حروف\./);
  assert.match(helpLines(f('اللامركزيةالإدارية'), 1)[0], /18 حرفاً\./);
});
