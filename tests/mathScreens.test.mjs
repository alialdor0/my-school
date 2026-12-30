import test from 'node:test';
import assert from 'node:assert/strict';
import { getBooks } from '../data/books/index.js';
import { hasWrap, lessonBack, lessonProgress, lessonSpeech, lessonStats, workedOf } from '../utils/lessons.js';
import { explain, explainLayers, matchMisconception } from '../utils/explain.js';

const mth = () => getBooks('m2').find((b) => b.id === 'mth');
const lessonOf = (id) => mth().chapters.find((c) => c.id === id).lesson;

test('حجم درس الفصل 1 يشمل الأمثلة المحلولة وخاتمة الدرس', () => {
  const st = lessonStats(lessonOf('c1-1'));
  assert.deepEqual([st.steps, st.worked, st.guided, st.wrap, st.screens], [5, 3, 5, 1, 15]);
  const old = lessonStats(lessonOf('c2-1'));
  assert.ok(!old.worked && !old.wrap, 'الدرس القديم بلا هذين الحقلين');
});

test('مسار الرجوع يمرّ بكل المراحل عكسياً: wrap ثم worked ثم guided ثم steps ثم intro', () => {
  const lesson = lessonOf('c1-3'); const topics = lesson.topics;
  let pos = { ti: 0, phase: 'wrap', si: 0 }; const seen = [];
  for (let k = 0; k < 40; k++) {
    seen.push(`${pos.phase}:${pos.si}`);
    const prev = lessonBack({ ...pos, topics });
    if (!prev || prev.phase === 'intro') { seen.push(`${prev ? prev.phase : 'exit'}:${prev ? prev.si : 0}`); break; }
    pos = prev;
  }
  assert.equal(seen.length, 1 + 5 + 3 + 5 + 1, 'wrap + 3 worked + 5 guided + 5 steps + intro');
  assert.equal(seen[0], 'wrap:0'); assert.equal(seen[1], 'worked:2'); assert.equal(seen[4], 'guided:4'); assert.equal(seen[9], 'steps:4'); assert.equal(seen[seen.length - 1], 'intro:0');
});

test('التقدم يزيد مع كل مرحلة ويبلغ 100 عند النهاية، ولدرس قديم يبقى كما كان', () => {
  const topics = lessonOf('c1-2').topics; const t = topics[0];
  const seq = [{ phase: 'intro', si: 0 }, ...t.steps.map((_, i) => ({ phase: 'steps', si: i })), ...t.guided.steps.map((_, i) => ({ phase: 'guided', si: i })), ...workedOf(t).map((_, i) => ({ phase: 'worked', si: i })), { phase: 'wrap', si: 0 }];
  const ps = seq.map((p) => lessonProgress({ ti: 0, ...p, topics }));
  ps.forEach((v, i) => { if (i) assert.ok(v > ps[i - 1], `التقدم عند ${seq[i].phase}:${seq[i].si}`); });
  assert.ok(ps[ps.length - 1] < 100 && lessonProgress({ ti: 1, phase: 'intro', si: 0, topics }) === 100);
  const old = lessonOf('c2-1').topics;
  assert.equal(lessonProgress({ ti: 0, phase: 'guided', si: old[0].guided.steps.length - 1, topics: old }) < 100, true);
});

test('القراءة الصوتية: الأمثلة المحلولة بأسبابها والخطأ الشائع والخاتمة', () => {
  const lesson = lessonOf('c1-1'); const args = { lesson, chapterTitle: 'x', ti: 0 };
  const w = lessonSpeech({ ...args, phase: 'worked', si: 0 }).join(' ');
  assert.ok(/لماذا؟/.test(w) && /المعطيات/.test(w) && /الجواب/.test(w) && /علي/.test(w));
  assert.ok(/خطأ شائع/.test(lessonSpeech({ ...args, phase: 'steps', si: 0 }).join(' ')));
  assert.ok(/فحص سريع/.test(lessonSpeech({ ...args, phase: 'steps', si: 0 }).join(' ')));
  const wr = lessonSpeech({ ...args, phase: 'wrap', si: 0 }).join(' ');
  assert.ok(/تطبيق من الحياة/.test(wr) && /سؤال ختامي/.test(wr));
  const intro = lessonSpeech({ ...args, phase: 'intro', si: 0 }).join(' ');
  assert.ok(/أهداف الدرس/.test(intro) && /تسخين/.test(intro));
  const old = lessonSpeech({ lesson: lessonOf('c2-1'), chapterTitle: 'x', ti: 0, phase: 'intro', si: 0 }).join(' ');
  assert.ok(!/تسخين|أهداف الدرس/.test(old));
});

test('الشرح بعد الإجابة: الإجابة الخاطئة الشائعة والردود المكتوبة والقاعدة', () => {
  const b = mth(); const q = b.questions.find((x) => x.id === 'mth-c1-1-p06');
  const bad = q.options.indexOf('3/2'); const right = q.options.indexOf('1');
  assert.ok(matchMisconception(q, bad) && matchMisconception(q, bad).label.includes('الجمع قبل الضرب'));
  assert.equal(matchMisconception(q, right), null);
  const e = explain('m2', q, bad);
  assert.ok(e.misconception && /⚠️/.test(e.wrong) && e.wrong.includes(q.feedback.incorrect));
  assert.equal(explain('m2', q, right).ok, q.feedback.correct);
  const L = explainLayers('m2', q, bad);
  assert.equal(L.simple.text, q.ruleReminder); assert.ok(L.simple.draft && !L.simple.reviewed);
  assert.ok(L.commonMistake.draft && L.commonMistake.text.includes('تنفيذ الجمع قبل الضرب'));
  assert.ok(L.commonMistake.text.length > 10);
});

test('عرض الدروس القديمة لا يتغير: لا أمثلة محلولة ولا خاتمة في الفصل 2', () => {
  const t = lessonOf('c2-3').topics[0];
  assert.equal(workedOf(t).length, 0); assert.equal(hasWrap(t), false);
});
