import test from 'node:test';
import assert from 'node:assert/strict';
import { assignMatch, cleanText, groupLabel, matchGroups, sameChoice, usersOf } from '../utils/matchUi.js';
import { gradeQuestion } from '../utils/exam.js';
import { getBooks } from '../data/books/index.js';

// السؤال الأول في «المبتدأ والخبر»: اسمية، فعلية، اسمية، فعلية
const Q = { id: 'm1', type: 'match', text: 'صِل الجملة بنوعها:', pairs: [['الوطنُ عزيزٌ', 'اسمية'], ['قرأَ التلميذُ', 'فعلية'], ['الصدقُ نافعٌ', 'اسمية'], ['يفوزُ المجدُّ', 'فعلية']] };
const ORDER = [0, 1, 2, 3];

test('الخيار المتكرر يظهر مرة واحدة ويُستعمل بقدر تكراره', () => {
  const g = matchGroups(Q.pairs, [2, 1, 0, 3]);
  assert.equal(g.length, 2);
  assert.deepEqual(g.map((x) => [x.text, x.cap, x.rep]), [['اسمية', 2, 2], ['فعلية', 2, 1]]);
  const uniq = matchGroups([['أ', 'ص'], ['ب', 'ض']], [1, 0]);
  assert.deepEqual(uniq.map((x) => x.cap), [1, 1]);
});

test('التصحيح بالنص: أي «اسمية» صحيحة للجملتين الاسميتين', () => {
  // الطالب ضغط «اسمية» للأولى وللثالثة، و«فعلية» للثانية والرابعة، بأي خيار مطابق
  assert.equal(gradeQuestion(Q, { 0: 2, 1: 3, 2: 0, 3: 1 }), 1);
  assert.equal(gradeQuestion(Q, { 0: 0, 1: 1, 2: 2, 3: 3 }), 1);
  assert.equal(gradeQuestion(Q, { 0: 1, 1: 0, 2: 2, 3: 3 }), 0.5);       // الأوليان خطأ، والأخريان صواب
  assert.equal(gradeQuestion(Q, { 0: 1, 1: 0, 2: 3, 3: 2 }), 0);
  assert.equal(gradeQuestion(Q, { 0: 2 }), 0.25);
  assert.equal(gradeQuestion(Q, {}), 0);
});

test('الوصل بالواجهة: يمكن استعمال الخيار المكرر مرتين، والثالثة تفك الأقدم', () => {
  const g = matchGroups(Q.pairs, ORDER); const [ism, fil] = g;
  let a = {};
  a = assignMatch(Q.pairs, a, 0, ism);  assert.deepEqual(a, { 0: 0 });
  a = assignMatch(Q.pairs, a, 2, ism);  assert.deepEqual(a, { 0: 0, 2: 0 });           // مرتان بلا مشكلة
  assert.equal(groupLabel(Q.pairs, a, ism), 'اسمية • استُعمل مرتين');
  assert.equal(groupLabel(Q.pairs, {}, ism), 'اسمية • يتبقى 2 من 2');
  assert.equal(groupLabel(Q.pairs, { 0: 0 }, ism), 'اسمية • يتبقى 1 من 2');
  a = assignMatch(Q.pairs, a, 1, ism);                                                   // ثالث ضغط: يفك الأقدم (العنصر 0)
  assert.deepEqual(Object.keys(a).sort(), ['1', '2']);
  a = assignMatch(Q.pairs, { 0: 0, 2: 0 }, 0, ism);                                      // إعادة اختيار العنصر نفسه لا تفك غيره
  assert.deepEqual(a, { 0: 0, 2: 0 });
  a = assignMatch(Q.pairs, { 0: 0 }, 0, fil);                                            // تغيير الرأي: يستبدل وصل العنصر
  assert.deepEqual(a, { 0: 1 });
  assert.deepEqual(usersOf(Q.pairs, { 0: 0, 2: 0, 1: 1 }, ism).sort(), ['0', '2']);
});

test('خيار فريد يبقى كما كان: وصل واحد فقط', () => {
  const P = [['أ', 'ص'], ['ب', 'ض'], ['ج', 'ط']]; const g = matchGroups(P, [0, 1, 2]);
  let a = assignMatch(P, {}, 0, g[0]); a = assignMatch(P, a, 1, g[0]);
  assert.deepEqual(a, { 1: 0 });                                                          // الخيار الفريد لا يخدم عنصرين
  assert.equal(groupLabel(P, a, g[0]), 'ص');
  assert.equal(gradeQuestion({ id: 'u', type: 'match', pairs: P }, { 0: 0, 1: 1, 2: 2 }), 1);
  assert.equal(gradeQuestion({ id: 'u', type: 'match', pairs: P }, { 0: 1, 1: 0, 2: 2 }), 1 / 3);
});

test('الترتيب بنص مكرر: أي ترتيب بالنص الصحيح صواب', () => {
  const O = { id: 'o', type: 'order', items: ['نحدد المبتدأ', 'نعربه مرفوعاً', 'نحدد الخبر', 'نعربه مرفوعاً'] };
  assert.equal(gradeQuestion(O, [0, 1, 2, 3]), 1);
  assert.equal(gradeQuestion(O, [0, 3, 2, 1]), 1);                                         // المكرران متبادلان
  assert.equal(gradeQuestion(O, [0, 2, 1, 3]), 0);
  assert.equal(gradeQuestion(O, [0, 1, 2]), 0);
  assert.equal(gradeQuestion({ id: 'o2', type: 'order', items: ['أ', 'ب', 'ج'] }, [0, 2, 1]), 0);
});

test('النص المقارن: مسافات فقط وليس التشكيل', () => {
  assert.equal(cleanText('  اسمية   جملة '), 'اسمية جملة');
  assert.equal(sameChoice('اسمية', ' اسمية '), true);
  assert.equal(sameChoice('فَعَلَ', 'فَعِلَ'), false);                                      // التشكيل مقصود في أسئلة الصرف
  assert.equal(sameChoice(null, ''), true);
});

test('كل أسئلة الوصل والترتيب في الكتب: إجابتها النموذجية صحيحة بكل الطرق، وخيارات الوصل لا تُهدر', () => {
  let match = 0; let dup = 0; let order = 0;
  ['m2', 'p5'].forEach((g) => getBooks(g).forEach((b) => b.questions.forEach((q) => {
    (q.type === 'pick' ? q.items : [q]).forEach((x) => {
      if (x.type === 'match') {
        match += 1;
        const identity = Object.fromEntries(x.pairs.map((_, i) => [i, i]));
        assert.equal(gradeQuestion(x, identity), 1, x.id);
        const groups = matchGroups(x.pairs, x.pairs.map((_, i) => i));
        assert.equal(groups.reduce((n, y) => n + y.cap, 0), x.pairs.length, x.id);          // مجموع الاستعمالات = عدد العناصر
        if (groups.length < x.pairs.length) {
          dup += 1;
          // الطالب يختار لكل عنصر مجموعته الصحيحة بتمثيلها الأول: يجب أن تكون النتيجة كاملة
          let a = {};
          x.pairs.forEach((p, i) => { a = assignMatch(x.pairs, a, i, groups.find((y) => sameChoice(y.text, p[1]))); });
          assert.equal(gradeQuestion(x, a), 1, `${x.id}: الاختيار الصحيح بالنص يجب أن يكتمل`);
          assert.equal(Object.keys(a).length, x.pairs.length, x.id);
        }
      }
      if (x.type === 'order') { order += 1; assert.equal(gradeQuestion(x, x.items.map((_, i) => i)), 1, x.id); }
    });
  })));
  assert.ok(match > 100 && dup >= 26 && order > 100, `match=${match} dup=${dup} order=${order}`);
});
