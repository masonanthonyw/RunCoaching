// Run: node --test src/intake-form.test.mjs. Netlify only keeps fields it finds in the published HTML.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INTAKE } from './start.mjs';

test('the published intake form holds every question and starts hidden', () => {
  const html = readFileSync(new URL('../intake.html', import.meta.url), 'utf8');
  const form = html.match(/<form [^>]*name="intake"[^>]*data-netlify="true"[^>]*>([\s\S]*?)<\/form>/)[1];
  const names = [...form.matchAll(/<(?:input|select|textarea)[^>]* name="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(names, [...INTAKE.flatMap(([, , fields]) => fields.map((f) => f[0])), 'consent', 'session_id']);
  assert.match(html, /<section [^>]*data-intake hidden>/);
});
