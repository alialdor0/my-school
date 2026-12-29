import test from 'node:test';
import assert from 'node:assert/strict';
import { eliminatedFor, helpIntro, helpLines, helpPenaltyPct, helpSteps, letterHint } from '../utils/biboHelp.js';
import { BIBO_HELP, contextOf, helpSpeech, phraseFor } from '../utils/biboSays.js';
import { gradeExam } from '../utils/exam.js';
import { assistSummary } from '../utils/hints.js';

const mcq = { id: 'q1', type: 'mcq', text: 'س', options: ['أ', 'ب', 'ج', 'د'], answer: 2, pageRef: 12 };
const fill = { id: 'q2', type: 'fill', text: 'ص', answer: 'الماء', pageRef: 3 };
const tf = { id: 'q3', type: 'tf', text: 'ع', answer: true };

test('خطوات المساعدة بحسب نوع السؤال', () => {
  assert.deepEqual(helpSteps(mcq).map((s) => s.kind), ['where', 'eliminate', 'eliminate']);
  assert.deepEqual(helpSteps(fill).map((s) => s.kind), ['where', 'letter', 'mask']);
  assert.deepEqual(helpSteps(tf).map((s) => s.kind), ['think']);   // بلا pageRef: تلميح التفكير فقط
  assert.deepEqual(helpSteps({ type: 'self' }), []);         // الكتابي له تلميحاته الخاصة
  assert.equal(helpSteps({ ...mcq, options: ['أ', 'ب'] }).filter((s) => s.kind === 'eliminate').length, 0);
});

test('الاستبعاد لا يمس الإجابة الصحيحة ويبقي خيارين على الأقل', () => {
  assert.deepEqual(eliminatedFor(mcq, 0), []);
  assert.deepEqual(eliminatedFor(mcq, 1), []);               // الخطوة الأولى هي «أين أبحث»
  assert.deepEqual(eliminatedFor(mcq, 2), [0]);
  assert.deepEqual(eliminatedFor(mcq, 3), [0, 1]);
  assert.ok(!eliminatedFor(mcq, 9).includes(mcq.answer));
  assert.deepEqual(eliminatedFor({ ...mcq, answer: 0 }, 3), [1, 2]);
});

test('أسطر بيبو', () => {
  const l = helpLines(mcq, 3, { chapter: 'الباب الأول' });
  assert.match(l[0], /صفحة 12.*الباب الأول/);
  assert.match(l[1], /بقي 3 خيارات/);
  assert.match(l[2], /بقي 2 خيارات/);
  assert.match(helpLines(fill, 2)[1], /بحرف «ا».*5 حروف/);
  assert.deepEqual(letterHint('عبد الله'), { first: 'ع', len: 7 });
  assert.match(helpIntro(helpSteps(mcq)), /10٪/);
  assert.match(helpIntro([]), /لا توجد مساعدة/);
});

test('خصم المساعدة بالنسبة المئوية', () => {
  assert.equal(helpPenaltyPct(0), 0); assert.equal(helpPenaltyPct(1), 0); assert.equal(helpPenaltyPct(3), 20); assert.equal(helpPenaltyPct(9), 50);
});

test('درجة الاختبار تتأثر بمساعدات بيبو المخزّنة مع الإجابات', () => {
  const exam = { questions: [mcq, fill] };
  const answers = { q1: 2, q2: 'الماء' };
  assert.equal(gradeExam(exam, answers).percent, 100);
  const helped = gradeExam(exam, { ...answers, __helps: { q1: 2 } });
  assert.equal(helped.percent, 95);                          // المساعدة الأولى مجانية: 0.9 و1
  assert.equal(gradeExam(exam, { ...answers, __helps: { q1: 9, q2: 9 } }).percent, 50);
  assert.equal(gradeExam(exam, { q1: 0, q2: 'x', __helps: { q1: 2 } }).percent, 0);
});

test('ملخص الاستعانة يضم مساعدات بيبو', () => {
  const details = [{ q: mcq }, { q: fill }, { q: tf }];
  assert.deepEqual(assistSummary(details, { __helps: { q1: 2, q2: 1 } }), { questions: 2, hints: 3, filled: 0 });
  assert.deepEqual(assistSummary(details, {}), { questions: 0, hints: 0, filled: 0 });
});

test('سياق الشاشة وكل سياق له محتوى كامل', () => {
  assert.equal(contextOf({ tab: 'home' }), 'home');
  assert.equal(contextOf({ tab: 'home', sub: 'errors' }), 'errors');
  assert.equal(contextOf({ tab: 'exams' }), 'exams');
  assert.equal(contextOf({ tab: 'home', run: {} }), 'exam');
  assert.equal(contextOf({ tab: 'home', pending: {} }), 'examPick');
  assert.equal(contextOf({ tab: 'library', summary: {} }), 'reader');
  assert.equal(contextOf({}), 'home');
  for (const [k, h] of Object.entries(BIBO_HELP)) {
    assert.ok(h.title && h.intro && h.state, k);
    assert.ok(Array.isArray(h.tips) && Array.isArray(h.actions), k);
    h.actions.forEach((a) => assert.match(a.key, /^(tab|sub):[a-z]+$/, k));
  }
  assert.match(helpSpeech(BIBO_HELP.home), /صفحتك الرئيسية/);
});

test('عبارة التشجيع ثابتة للسؤال نفسه', () => {
  assert.equal(phraseFor('ok', 'q1'), phraseFor('ok', 'q1'));
  assert.ok(phraseFor('bad', 'q9').length > 5);
});

import { LATE_LINE, POKES, pokeLine } from '../utils/biboSays.js';
import { biboStateForHome, isLate } from '../utils/biboState.js';
import { BIBO_PITCH, pauseFor, pitchOf } from '../utils/tts.js';

test('وقفات القراءة الطبيعية ونبرة بيبو', () => {
  assert.equal(pauseFor('هذه جملة.'), 280);
  assert.equal(pauseFor('أتفهم؟'), 280);
  assert.equal(pauseFor('أولاً،'), 140);
  assert.equal(pauseFor('بلا علامة'), 0);
  assert.equal(pauseFor('', 300), 0);
  assert.equal(pitchOf('cheerful'), BIBO_PITCH.cheerful);
  assert.equal(pitchOf('x'), 1);
});

test('مزاج بيبو في الرئيسية بحسب الوقت', () => {
  assert.equal(isLate(23), true); assert.equal(isLate(3), true); assert.equal(isLate(5), false); assert.equal(isLate(21), false); assert.equal(isLate(undefined), false);
  assert.equal(biboStateForHome({ pct: 100, hour: 23 }), 'sleep');
  assert.equal(biboStateForHome({ pct: 100, hour: 14 }), 'celebrate');
  assert.equal(biboStateForHome({ pct: 10, hour: 9 }), 'welcome');
  assert.equal(biboStateForHome({ pct: 10 }), 'welcome');
});

test('لمس بيبو يعطي عبارات متنوعة', () => {
  assert.equal(new Set(POKES.map((_, i) => pokeLine(i))).size, POKES.length);
  assert.equal(pokeLine(POKES.length), pokeLine(0));
  assert.ok(LATE_LINE.length > 10);
});

import { LEVELS, TAB_CONTEXTS, autoPolicy, ctxKind, motionAllowed } from '../utils/biboPolicy.js';

test('سياسة ظهور بيبو وصوته التلقائي', () => {
  const quiet = autoPolicy({ level: 'quiet', kind: 'tab' });
  assert.deepEqual(quiet, { sound: false, tip: false, speak: false });
  assert.deepEqual(autoPolicy({ level: 'normal', kind: 'tab' }), { sound: true, tip: true, speak: false });
  assert.deepEqual(autoPolicy({ level: 'normal', kind: 'sub' }), { sound: false, tip: false, speak: false });
  assert.deepEqual(autoPolicy({ level: 'full', kind: 'sub', speakOn: true }), { sound: true, tip: true, speak: true });
  assert.equal(autoPolicy({ level: 'normal', kind: 'moment' }).sound, true);
  assert.equal(autoPolicy({}).sound, true);                                  // الافتراضي معتدل
});

test('مع قارئ الشاشة يصمت بيبو إلا بإذن صريح', () => {
  assert.deepEqual(autoPolicy({ level: 'full', reader: true, kind: 'tab', speakOn: true }), { sound: false, tip: false, speak: false });
  assert.deepEqual(autoPolicy({ level: 'full', reader: true, withReader: true, kind: 'tab', speakOn: true }), { sound: true, tip: false, speak: false });
  assert.equal(autoPolicy({ level: 'quiet', reader: true, withReader: true }).sound, false);
});

test('نوع الشاشة والحركة', () => {
  TAB_CONTEXTS.forEach((c) => assert.equal(ctxKind(c), 'tab'));
  assert.equal(ctxKind('errors'), 'sub');
  assert.deepEqual(LEVELS, ['quiet', 'normal', 'full']);
  assert.equal(motionAllowed('on', true), true);
  assert.equal(motionAllowed('device', true), false);
  assert.equal(motionAllowed('device', false), true);
  assert.equal(motionAllowed('off', false), false);
  assert.equal(motionAllowed(undefined, true), true);                        // الافتراضي: متحرك
});
