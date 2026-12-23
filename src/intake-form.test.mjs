// Run: node --test src/intake-form.test.mjs. A field missing from the hidden form could be lost by Netlify.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('the hidden Netlify form lists every intake field', () => {
  const fields = [...read('assets/js/intake.js').matchAll(/\{ k: '(\w+)'/g)].map((m) => m[1]);
  const form = read('intake.html').match(/<form name="intake" data-netlify="true" hidden>([\s\S]*?)<\/form>/)[1];
  assert.ok(fields.length > 20);
  assert.deepEqual([...form.matchAll(/name="(\w+)"/g)].map((m) => m[1]), [...fields, 'session_id']);
});
