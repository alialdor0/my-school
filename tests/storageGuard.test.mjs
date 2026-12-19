import test from 'node:test';
import assert from 'node:assert/strict';
import { sizeLevel, sizeLabel, WARN_CHARS, LIMIT_CHARS } from '../utils/storageGuard.js';

test('مستويات الحجم', () => {
  assert.equal(sizeLevel(0), 'ok'); assert.equal(sizeLevel(WARN_CHARS - 1), 'ok');
  assert.equal(sizeLevel(WARN_CHARS), 'warn'); assert.equal(sizeLevel(LIMIT_CHARS - 1), 'warn');
  assert.equal(sizeLevel(LIMIT_CHARS), 'danger'); assert.equal(sizeLevel(undefined), 'ok');
});
test('تسمية الحجم', () => { assert.equal(sizeLabel(1048576), '1.0 ميغابايت'); assert.equal(sizeLabel(null), '0.0 ميغابايت'); });
