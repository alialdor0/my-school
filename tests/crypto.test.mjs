import test from 'node:test';
import assert from 'node:assert/strict';
import { aesCtr, decryptText, encryptText, fromB64, fromUtf8, hmacSha256, isEncrypted, pbkdf2, sha256, toB64, utf8 } from '../utils/crypto.js';

const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
const unhex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
const rep = (byte, n) => new Uint8Array(n).fill(byte);

// المتجهات القياسية: FIPS 180-4 وRFC 4231 وRFC 7914/6070 (PBKDF2) وFIPS 197 وNIST SP 800-38A.
test('SHA-256: متجهات FIPS 180-4', () => {
  assert.equal(hex(sha256(utf8(''))), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  assert.equal(hex(sha256(utf8('abc'))), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(hex(sha256(utf8('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq'))), '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1');
  assert.equal(hex(sha256(rep(0x61, 1000000))), 'cdc76e5c9914fb9281a1c7e284d73e67f1809a48a497200e046d39ccc7112cd0');
});

test('SHA-256: أطوال حدّية حول حدود الكتل (55 و56 و63 و64 و65 بايتاً) تطابق مرجع Node', async () => {
  const { createHash } = await import('node:crypto');
  for (const n of [0, 1, 54, 55, 56, 57, 63, 64, 65, 119, 120, 127, 128, 129, 1000]) {
    const data = new Uint8Array(n).map((_, i) => (i * 37 + 11) & 0xff);
    assert.equal(hex(sha256(data)), createHash('sha256').update(data).digest('hex'), `طول ${n}`);
  }
});

test('HMAC-SHA256: متجهات RFC 4231', () => {
  assert.equal(hex(hmacSha256(rep(0x0b, 20), utf8('Hi There'))), 'b0344c61d8db38535ca8afceaf0bf12b881dc200c9833da726e9376c2e32cff7');
  assert.equal(hex(hmacSha256(utf8('Jefe'), utf8('what do ya want for nothing?'))), '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843');
  assert.equal(hex(hmacSha256(rep(0xaa, 20), rep(0xdd, 50))), '773ea91e36800e46854db8ebd09181a72959098b3ef8c122d9635514ced565fe');
  assert.equal(hex(hmacSha256(rep(0xaa, 131), utf8('Test Using Larger Than Block-Size Key - Hash Key First'))), '60e431591ee0b67f0d8a26aacbf5b77f8e0bc6213728c5140546040f0ee37f54');
});

test('PBKDF2-HMAC-SHA256: متجهات معروفة', () => {
  assert.equal(hex(pbkdf2(utf8('password'), utf8('salt'), 1, 32)), '120fb6cffcf8b32c43e7225256c4f837a86548c92ccc35480805987cb70be17b');
  assert.equal(hex(pbkdf2(utf8('password'), utf8('salt'), 2, 32)), 'ae4d0c95af6b46d32d0adff928f06dd02a303f8ef3c251dfd6e2d85a95474c43');
  assert.equal(hex(pbkdf2(utf8('password'), utf8('salt'), 4096, 32)), 'c5e478d59288c841aa530db6845c4c8d962893a001ce4e11a4963873aa98134a');
  assert.equal(hex(pbkdf2(utf8('passwordPASSWORDpassword'), utf8('saltSALTsaltSALTsaltSALTsaltSALTsalt'), 4096, 40)), '348c89dbcbd32b2f32d814b8116e84cf2b17347ebc1800181c4e2a1fb8dd53e1c635518c7dac47e9');
});

test('AES-256: كتلة FIPS 197 وCTR من NIST SP 800-38A', () => {
  const key = unhex('000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f');
  // CTR بصفر في البيانات يعيد الكتلة المشفرة نفسها
  assert.equal(hex(aesCtr(key, unhex('00112233445566778899aabbccddeeff'), new Uint8Array(16))), '8ea2b7ca516745bfeafc49904b496089');
  const k2 = unhex('603deb1015ca71be2b73aef0857d77811f352c073b6108d72d9810a30914dff4');
  const ctr = unhex('f0f1f2f3f4f5f6f7f8f9fafbfcfdfeff');
  const pt = unhex('6bc1bee22e409f96e93d7e117393172a' + 'ae2d8a571e03ac9c9eb76fac45af8e51' + '30c81c46a35ce411e5fbc1191a0a52ef' + 'f69f2445df4f9b17ad2b417be66c3710');
  const want = '601ec313775789a5b7a7f504bbf3d228' + 'f443e3ca4d62b59aca84e990cacaf5c5' + '2b0930daa23de94ce87017ba2d84988d' + 'dfc9c58db67aada613c2dd08457941a6';
  assert.equal(hex(aesCtr(k2, ctr, pt)), want);
  // طول غير مضاعف لـ16 (بايتات إضافية) يطابق بداية التيار
  assert.equal(hex(aesCtr(k2, ctr, pt.slice(0, 21))), want.slice(0, 42));
});

test('الترميز: UTF-8 (عربي وإيموجي) وBase64 يعيدان الأصل', () => {
  const s = 'مرحباً يا بيبو 🪶 123';
  assert.equal(fromUtf8(utf8(s)), s);
  const b = utf8(s); assert.deepEqual(Array.from(fromB64(toB64(b))), Array.from(b));
  assert.equal(toB64(utf8('Man')), 'TWFu'); assert.equal(toB64(utf8('Ma')), 'TWE='); assert.equal(toB64(utf8('M')), 'TQ==');
});

test('تشفير النص: ذهاب وإياب، وكلمة خاطئة، وعبث، وملح مختلف كل مرة', () => {
  const text = JSON.stringify({ اسم: 'علي', gems: 42 });
  const a = encryptText(text, 'كلمة-سر', 1000);
  assert.ok(isEncrypted(a));
  assert.equal(decryptText(a, 'كلمة-سر', 1000), text);
  assert.equal(decryptText(a, 'خطأ', 1000), null);
  const raw = fromB64(a.slice(5)); raw[40] ^= 1; assert.equal(decryptText('ESB1.' + toB64(raw), 'كلمة-سر', 1000), null);
  assert.notEqual(a, encryptText(text, 'كلمة-سر', 1000));
});

import { ENC_PREFIX, ENC_PREFIX_2, MAX_ITER, encryptTextV1, randomBytes } from '../utils/crypto.js';

test('ESB2: عدد التكرارات في الرأس، والفك لا يحتاج معاملاً', () => {
  const a = encryptText('بيانات الطالب', 'سر', 2000);
  assert.ok(a.startsWith(ENC_PREFIX_2));
  const raw = fromB64(a.slice(ENC_PREFIX_2.length));
  assert.equal(((raw[0] << 24) | (raw[1] << 16) | (raw[2] << 8) | raw[3]) >>> 0, 2000);
  assert.equal(decryptText(a, 'سر'), 'بيانات الطالب');
  assert.equal(decryptText(a, 'سر', 99), 'بيانات الطالب', 'المعامل يُتجاهل في ESB2');
});
test('ESB2: العبث بعدد التكرارات في الرأس يُكتشف، وتكرارات خطيرة تُرفض', () => {
  const a = encryptText('x', 'سر', 2000); const raw = fromB64(a.slice(5));
  raw[3] ^= 1; assert.equal(decryptText('ESB2.' + toB64(raw), 'سر'), null);
  const big = fromB64(a.slice(5)); big[0] = 0xff; assert.equal(decryptText('ESB2.' + toB64(big), 'سر'), null);
  assert.ok(MAX_ITER <= 1000000);
});
test('التوافق: نسخة ESB1 القديمة تُفك، ويُتعرّف عليها', () => {
  const old = encryptTextV1('نسخة قديمة', 'سر', 1500);
  assert.ok(old.startsWith(ENC_PREFIX) && isEncrypted(old));
  assert.equal(decryptText(old, 'سر', 1500), 'نسخة قديمة');
  assert.equal(decryptText(old, 'خطأ', 1500), null);
  assert.ok(isEncrypted(encryptText('x', 'y', 1000)) && !isEncrypted('{"json":1}'));
});
test('العشوائية: الأطوال صحيحة والقيم لا تتكرر (البديل غير المشفّر أيضاً)', () => {
  const g = globalThis.crypto; // نختبر البديل بإخفاء crypto مؤقتاً
  try {
    Object.defineProperty(globalThis, 'crypto', { value: undefined, configurable: true });
    const a = randomBytes(40); const b = randomBytes(40);
    assert.equal(a.length, 40); assert.notEqual(toB64(a), toB64(b)); assert.ok(a.some((x) => x !== a[0]));
  } finally { Object.defineProperty(globalThis, 'crypto', { value: g, configurable: true, writable: true }); }
});
