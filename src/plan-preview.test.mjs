import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from './plan-shop.mjs';
import { week } from './plan-data.mjs';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../training-plans.html', import.meta.url), 'utf8');

test('16 distinct plans, with one complete public week per product', () => {
  assert.equal(new Set(products.map(p => p.id)).size, 16);
  assert.equal((page.match(/class="panel[ "]/g)||[]).length,16);
  for(const p of products) {
    const sample = p.firstWeek || week(p.race, p.level);
    assert.equal(sample.days.length, 7);
    assert.equal(sample.runs, p.runs);
    assert.ok(sample.long <= p.longest && sample.total <= p.peak);
    assert.ok(page.includes('id="plan-' + p.id + '"'));
    assert.ok(page.includes('href="#plan-' + p.id + '"'));
    assert.ok(page.includes(p.buy || encodeURIComponent('Let me know when ' + p.name + ' is available')));
  }
});

test('no private files, customer data or checkout URLs in the prelaunch page', () => {
  assert.doesNotMatch(page, /drive\.google|docs\.google|\.xlsx"|\.mp4"|stripe\.com|rk_(test|live)_|as a PDF|12 plans/i);
  assert.equal((page.match(/data-ev="plan_interest"/g)||[]).length,16);
});
