import test from 'node:test';
import assert from 'node:assert/strict';
import { showTopBar, showBiboHelper } from '../utils/chrome.js';

test('الشريط العلوي في الرئيسية وحدها', () => {
  assert.equal(showTopBar({ tab: 'home' }), true);
  ['library', 'exams', 'notebook', 'profile'].forEach((tab) => assert.equal(showTopBar({ tab }), false));
});
test('يختفي الشريط عند فتح أي صفحة فرعية أو ملخص أو اختبار', () => {
  assert.equal(showTopBar({ tab: 'home', sub: 'errors' }), false);
  assert.equal(showTopBar({ tab: 'home', summary: { bookId: 'x' } }), false);
  assert.equal(showTopBar({ tab: 'home', run: {} }), false);
  assert.equal(showTopBar({ tab: 'home', pending: {} }), false);
});
test('بيبو العائم يختفي فوق الشاشات الفرعية فقط', () => {
  assert.equal(showBiboHelper({}), true);
  assert.equal(showBiboHelper({ sub: 'focus' }), false);
  assert.equal(showBiboHelper({ summary: {} }), false);
  assert.equal(showBiboHelper({ run: {} }), false);
});
