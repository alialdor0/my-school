// «تعلّم خطوة بخطوة»: أي أبواب لها دروس، وأيها تعلّمه الطالب، وأي درس نقترحه قبل التمرين أو بعد نتيجة ضعيفة،
// ونص القراءة الصوتية لكل شاشة من شاشات الدرس. منطق صرف يُختبر خارج الواجهة.
import { getBooks } from '../data/books';
import { chapterKey, lookupQ } from './qindex';
import { splitSentences } from './tts';

export const lessonOf = (ch) => (ch && ch.lesson && Array.isArray(ch.lesson.topics) && ch.lesson.topics.length ? ch.lesson : null);

export function lessonChapters(gradeId) {
  const out = [];
  getBooks(gradeId).forEach((book) => (book.chapters || []).forEach((ch) => {
    const l = lessonOf(ch);
    if (l) out.push({ key: chapterKey(book.id, ch.id), bookId: book.id, chapterId: ch.id, title: ch.title, subject: book.subject || book.title, topics: l.topics.length });
  }));
  return out;
}
export const lessonDone = (gp, key) => !!(gp && gp.lessonsDone && gp.lessonsDone[key]);
export const nextLesson = (gradeId, gp) => lessonChapters(gradeId).find((l) => !lessonDone(gp, l.key)) || null;

const countBy = (gradeId, items, onlyOpen, gp) => {
  const count = {};
  items.forEach((q) => { const h = lookupQ(gradeId, q.id); if (h && h.ch && lessonOf(h.ch)) { const k = chapterKey(h.book.id, h.ch.id); count[k] = (count[k] || 0) + 1; } });
  const keys = Object.keys(count).filter((k) => !onlyOpen || !lessonDone(gp, k)).sort((a, b) => count[b] - count[a]);
  return keys.length ? lessonChapters(gradeId).find((l) => l.key === keys[0]) || null : null;
};
// قبل التمرين: الباب الأكثر تمثيلاً بين أسئلة الاختبار مما لم يتعلّمه الطالب بعد (أو لا شيء).
export const lessonTargetFor = (gradeId, exam, gp) => countBy(gradeId, (exam && exam.questions) || [], true, gp);
// بعد نتيجة ضعيفة: الباب الذي أخطأ فيه الطالب أكثر، ولو كان تعلّمه من قبل (فالإعادة مفيدة عند الضعف).
export const lessonForWeakness = (gradeId, details) => countBy(gradeId, (details || []).filter((d) => d.fraction < 1).map((d) => d.q), false, null);

// الأمثلة المحلولة وخاتمة الدرس (تطبيق حياتي وتقويم ختامي) حقول اختيارية: الدروس القديمة بلا هذه الحقول تعمل كما كانت.
export const workedOf = (t) => (t && Array.isArray(t.workedExamples) ? t.workedExamples : []);
// كل درس بترتيب واحد: خطوات الشرح ثم «جرّب بنفسك». الدرس الذي لا يحمل تمريناً موجهاً تُجمع أسئلة
// «الفحص السريع» من خطواته لتكون تمرينه في آخر الشرح. لا تتغير البيانات، بل ما يُعرض فقط.
export function withTryIt(t) {
  if (!t || (t.guided && (t.guided.steps || []).length)) return t;
  const checks = (t.steps || []).map((s) => s.check).filter(Boolean);
  if (!checks.length) return t;
  return { ...t, steps: t.steps.map(({ check, ...s }) => s), guided: { text: `طبّق ما تعلّمته: ${t.title}`, steps: checks } };
}
export const hasWrap = (t) => !!(t && (t.realWorld || t.exitTicket));

// جمل القراءة الصوتية لشاشة الدرس الحالية. phase: intro | steps | worked | guided | wrap. ti: رقم الدرس (-1 ترحيب، وعدد الدروس = النهاية).
export function lessonSpeech({ lesson, chapterTitle, ti, phase, si }) {
  const topics = lesson.topics || [];
  let parts = [];
  if (ti === -1) parts = [chapterTitle, lesson.welcome || 'مرحباً بك! سنتعلم هذا الباب خطوة خطوة.', `دروس هذا الباب: ${topics.map((x) => x.title).join('، ')}`];
  else if (ti >= topics.length) parts = ['أحسنت! أنهيت كل الدروس.', 'الآن حان وقت الأسئلة، وسأبقى بجانبك.'];
  else {
    const t = topics[ti];
    if (phase === 'intro') {
      const i = t.intro;
      parts = [t.title, t.bibo && t.bibo.say,
        ...(i ? ['ماذا سنتعلم؟', i.relation, i.willLearn, i.example ? `مثال: ${i.example}` : ''] : ['ماذا سنتعلم؟', t.learn]),
        ...((t.objectives || []).length ? ['أهداف الدرس', ...t.objectives] : []),
        ...((t.warmUp || []).length ? ['تسخين قبل البدء', ...t.warmUp.map((w) => w.text)] : []),
        'الفكرة', t.idea,
        ...(!workedOf(t).length && (t.examples || []).length ? ['أمثلة', ...t.examples] : []),
        t.tip ? `نصيحة: ${t.tip}` : ''];
    } else if (phase === 'steps') {
      const st = (t.steps || [])[si] || {};
      parts = [`الخطوة ${si + 1} من ${(t.steps || []).length}`, st.title, st.body, st.eg ? `مثال: ${st.eg}` : '', st.mistake ? `خطأ شائع: ${st.mistake}` : '', st.check ? `فحص سريع: ${st.check.ask}` : ''];
    } else if (phase === 'worked') {
      const w = workedOf(t)[si] || {};
      parts = [`مثال محلول ${si + 1} من ${workedOf(t).length}`, w.title, w.problem, w.given ? `المعطيات: ${w.given}` : '', w.required ? `المطلوب: ${w.required}` : '',
        ...(w.steps || []).flatMap((x, k) => [`الخطوة ${k + 1}: ${x.do}`, x.why ? `لماذا؟ ${x.why}` : '']), w.answer ? `الجواب: ${w.answer}` : '', w.check ? `التحقق: ${w.check}` : ''];
    } else if (phase === 'wrap') {
      parts = ['خاتمة الدرس', t.realWorld ? `تطبيق من الحياة: ${t.realWorld.question}` : '', t.exitTicket ? `سؤال ختامي: ${t.exitTicket.text}` : ''];
    } else { const steps = (t.guided && t.guided.steps) || []; parts = [(t.bibo && t.bibo.tryIt) || 'الآن دورك', t.guided && t.guided.text, `الخطوة ${si + 1} من ${steps.length}`, (steps[si] || {}).ask]; }
  }
  return parts.filter(Boolean).flatMap((x) => splitSentences(x));
}

// أين نعود عند الضغط على «رجوع» داخل الدرس: مستوى واحد للخلف. null = الخروج إلى الملخص.
// ترتيب المراحل: intro ← steps ← guided ← worked ← wrap.
export function lessonBack({ ti, phase, si, topics }) {
  const n = topics.length;
  if (ti === -1) return null;
  if (ti >= n) return { ti: n - 1, phase: 'intro', si: 0 };
  const t = topics[ti]; const nSteps = (t.steps || []).length; const nW = workedOf(t).length;
  const nG = t.guided ? (t.guided.steps || []).length : 0;
  const beforeGuided = () => (nSteps ? { ti, phase: 'steps', si: nSteps - 1 } : { ti, phase: 'intro', si: 0 });
  const beforeWorked = () => (nG ? { ti, phase: 'guided', si: nG - 1 } : beforeGuided());
  if (phase === 'wrap') return nW ? { ti, phase: 'worked', si: nW - 1 } : beforeWorked();
  if (phase === 'guided') return si > 0 ? { ti, phase: 'guided', si: si - 1 } : beforeGuided();
  if (phase === 'worked') return si > 0 ? { ti, phase: 'worked', si: si - 1 } : beforeWorked();
  if (phase === 'steps') return si > 0 ? { ti, phase: 'steps', si: si - 1 } : { ti, phase: 'intro', si: 0 };
  return ti > 0 ? { ti: ti - 1, phase: 'intro', si: 0 } : { ti: -1, phase: 'intro', si: 0 };
}

// حجم الدرس: عدد الدروس والخطوات وتقدير الوقت (نحو 50 ثانية لكل شاشة)، لتظهر للطالب قبل أن يبدأ.
export function lessonStats(lesson) {
  const topics = (lesson && lesson.topics) || [];
  let steps = 0; let guided = 0; let worked = 0; let wrap = 0;
  topics.forEach((t) => { steps += (t.steps || []).length; guided += t.guided && Array.isArray(t.guided.steps) ? t.guided.steps.length : 0; worked += workedOf(t).length; wrap += hasWrap(t) ? 1 : 0; });
  const screens = topics.length + steps + worked + guided + wrap;
  // الحقلان worked وwrap يظهران فقط للدروس التي فيها أمثلة محلولة أو خاتمة، فتبقى نتيجة الدروس القديمة كما كانت.
  const out = { topics: topics.length, steps, guided, screens, minutes: Math.max(1, Math.round(screens * 0.8)) };
  if (worked) out.worked = worked;
  if (wrap) out.wrap = wrap;
  return out;
}

// نسبة التقدم في الباب (0 إلى 100) من موضع الطالب: ti = الدرس (-1 للترحيب)، phase = intro|steps|worked|guided|wrap، si = الخطوة.
// خاتمة الدرس: التطبيق الحياتي والسؤال الختامي إن وُجدا، ومعهما خلاصة ما تعلمه بعد الخطوات.
export const hasEnd = (t) => hasWrap(t) || !!(t && (t.steps || []).length);

// يقسّم شرح الخطوة إلى أجزاء قصيرة تظهر واحداً بعد آخر (جملتان أو نحو 140 حرفاً)، دون تغيير النص.
export function stepChunks(body) {
  const out = [];
  String(body || '').split(/\n+/).forEach((line) => {
    let cur = ''; let n = 0;
    line.split(/(?<=[.؟!۔])\s+/).map((x) => x.trim()).filter(Boolean).forEach((s) => {
      // الأجزاء القصيرة جداً (مثل ترقيم «1.») تلتصق بما بعدها
      if (cur.length >= 15 && (n >= 2 || cur.length + s.length > 140)) { out.push(cur); cur = s; n = 1; } else { cur = cur ? `${cur} ${s}` : s; n += 1; }
    });
    if (cur) out.push(cur);
  });
  return out;
}

// التسخين الحقيقي فقط: يُخفى السؤال العام الذي جوابه جملة المقدمة نفسها.
const plain = (s) => String(s || '').replace(/[\u064B-\u0652\s.،؟!:]/g, '');
export function realWarmUp(t) {
  const same = new Set([t && t.learn, t && t.idea].map(plain).filter(Boolean));
  return ((t && t.warmUp) || []).filter((w) => !/ماذا تعرف عن موضوع/.test(w.text || '') && !same.has(plain(w.answer)));
}

export function lessonProgress({ ti, phase, si, topics }) {
  const list = topics || [];
  const gN = (t) => (t.guided && Array.isArray(t.guided.steps) ? t.guided.steps.length : 0);
  const size = (t) => 1 + (t.steps || []).length + workedOf(t).length + gN(t) + (hasEnd(t) ? 1 : 0);
  const total = list.reduce((n, t) => n + size(t), 0);
  if (!total || ti < 0) return 0;
  if (ti >= list.length) return 100;
  let done = list.slice(0, ti).reduce((n, t) => n + size(t), 0);
  const t = list[ti]; const ns = (t.steps || []).length; const nw = workedOf(t).length;
  if (phase === 'steps') done += 1 + si;
  else if (phase === 'guided') done += 1 + ns + si;
  else if (phase === 'worked') done += 1 + ns + gN(t) + si;
  else if (phase === 'wrap') done += 1 + ns + nw + gN(t);
  return Math.min(100, Math.round((done / total) * 100));
}

// سؤالان تمهيديان قبل الشرح (المحاولة قبل التعلم تثبّت المعلومة): من الأسئلة السهلة (اختيار، تعريف، صح وخطأ) بمواضع متباعدة
// من الباب، دون عشوائية حتى لا يتغير السؤال مع كل فتح. لا تُحسب لهما درجة.
export function pickPretest(questions, n = 2) {
  const pool = (questions || []).filter((q) => q && ['mcq', 'def', 'tf'].includes(q.type));
  if (!pool.length) return [];
  const out = [];
  [0.2, 0.7].slice(0, n).forEach((k) => {
    let i = Math.min(pool.length - 1, Math.floor(pool.length * k));
    while (i < pool.length && out.includes(pool[i])) i += 1;
    if (i < pool.length) out.push(pool[i]);
  });
  return out;
}

