import test from 'node:test';
import assert from 'node:assert/strict';
import { FREE_TRIES, MAX_LOCK_MS, clearPinFor, lockoutMs, lockRemainingMs, movePinFor, nextFail, pinHash, setPinFor, studentPinHash } from '../utils/pin.js';
import { missingFields, newPinProblem } from '../utils/loginForm.js';

test('خمس محاولات حرة ثم تعليق يتضاعف حتى حد أقصى', () => {
  for (let i = 0; i < FREE_TRIES; i += 1) assert.equal(lockoutMs(i), 0);
  assert.equal(lockoutMs(5), 30000);
  assert.equal(lockoutMs(6), 60000);
  assert.equal(lockoutMs(7), 120000);
  assert.equal(lockoutMs(40), MAX_LOCK_MS);
});

test('المحاولة الخامسة الخاطئة تعلّق الفتح، والسادسة تضاعف المدة', () => {
  let st = null; const t = 1000;
  for (let i = 1; i <= 4; i += 1) { st = nextFail(st, t); assert.equal(lockRemainingMs(st, t), 0); }
  st = nextFail(st, t);
  assert.equal(st.n, 5); assert.equal(lockRemainingMs(st, t), 30000);
  assert.equal(lockRemainingMs(st, t + 30001), 0);
  st = nextFail(st, t + 40000);
  assert.equal(lockRemainingMs(st, t + 40000), 60000);
});

test('تغيير ساعة الجهاز لا يعلّق التطبيق أكثر من الحد الأقصى', () => {
  assert.equal(lockRemainingMs({ n: 9, until: 5e12 }, 1000), MAX_LOCK_MS);
  assert.equal(lockRemainingMs(null, 1000), 0);
});

test('التجزئة ثابتة وتختلف باختلاف الرقم', () => {
  assert.equal(pinHash('app', '1234'), pinHash('app', '1234'));
  assert.notEqual(pinHash('app', '1234'), pinHash('app', '1235'));
});

test('رقم الملف: حفظ وإلغاء ونقل عند تعديل الاسم', () => {
  const h = studentPinHash('1234');
  assert.equal(h, studentPinHash('1234'));
  assert.notEqual(h, studentPinHash('4321'));
  assert.notEqual(h, pinHash('app', '1234'));
  let pins = setPinFor({}, 'a|b|c', h);
  assert.equal(pins['a|b|c'], h);
  pins = movePinFor(pins, 'a|b|c', 'x|b|c');
  assert.equal(pins['x|b|c'], h); assert.equal(pins['a|b|c'], undefined);
  assert.deepEqual(movePinFor(pins, 'zz', 'yy'), pins);
  assert.deepEqual(clearPinFor(pins, 'x|b|c'), {});
  assert.deepEqual(clearPinFor(undefined, 'k'), {});
});

test('نموذج الدخول: الحقول الناقصة والرقم الاختياري', () => {
  assert.deepEqual(missingFields({ name: ' ', school: 'م', section: '' }), ['الاسم', 'الشعبة']);
  assert.deepEqual(missingFields({ name: 'ع', school: 'م', section: 'أ' }), []);
  assert.equal(newPinProblem(''), '');
  assert.equal(newPinProblem('1234'), '');
  assert.notEqual(newPinProblem('12'), '');
  assert.notEqual(newPinProblem('12a4'), '');
});

import { PIN_ITERATIONS, checkPin, makePin } from '../utils/pin.js';

test('رقم جديد: ملح عشوائي مختلف في كل مرة، والتحقق يعمل، والخاطئ يُرفض', () => {
  const a = makePin('app', '1234'); const b = makePin('app', '1234');
  assert.ok(a.startsWith(`p1$${PIN_ITERATIONS}$`)); assert.notEqual(a, b, 'ملح مختلف');
  assert.deepEqual(checkPin('app', '1234', a), { ok: true, upgrade: null });
  assert.equal(checkPin('app', '1235', a).ok, false);
  assert.equal(checkPin('student', '1234', a).ok, false, 'النطاق جزء من التجزئة');
});
test('القديم يُقبل ويُرقّى تلقائياً بنجاح فقط', () => {
  const legacy = pinHash('app', '4321');
  const ok = checkPin('app', '4321', legacy);
  assert.equal(ok.ok, true); assert.ok(ok.upgrade.startsWith('p1$'));
  assert.equal(checkPin('app', '4321', ok.upgrade).ok, true, 'الترقية صالحة');
  assert.deepEqual(checkPin('app', '0000', legacy), { ok: false, upgrade: null });
  assert.equal(checkPin('pin', '1111', pinHash('pin', '1111')).ok, true, 'نطاق رقم ولي الأمر القديم');
});
test('سجل تالف أو فارغ أو بعدد تكرارات خطير يُرفض', () => {
  assert.equal(checkPin('app', '1234', '').ok, false);
  assert.equal(checkPin('app', '1234', 'p1$5$AAAA$BBBB').ok, false);
  assert.equal(checkPin('app', '1234', 'p1$999999999$AAAA$BBBB').ok, false);
  assert.equal(checkPin('app', '1234', 'p1$10000$$').ok, false);
});
