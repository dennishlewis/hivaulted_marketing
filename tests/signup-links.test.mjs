// Run with `npm test`. The homepage calls to action must open the app's account form, not the sign-in page.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const page = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8');

test('signup URL points at the account form', () => {
  assert.match(page, /const SIGNUP_URL = 'https:\/\/app\.hivaulted\.com\/business';/);
});

test('every homepage call to action uses the signup URL', () => {
  for (const label of ['Get started', 'Start my 10-day trial', 'Choose annual', 'Take social off my plate']) {
    assert.match(page, new RegExp(`href=\\{SIGNUP_URL\\}>${label}`), label);
  }
  assert.doesNotMatch(page, /<a[^>]*href="https:\/\/app\.hivaulted\.com\/"/);
});
