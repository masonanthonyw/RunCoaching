// Run: node --test src/verify-payment.test.mjs (Stripe is faked, nothing is sent)
import test from 'node:test';
import assert from 'node:assert/strict';
import verify from '../netlify/functions/verify-payment.mjs';

const ID = 'cs_test_a1B2c3D4e5F6';
async function check(id, stripe, key = 'fake') {
  let calls = 0;
  globalThis.fetch = async (url, o) => { calls++; assert.equal(url, 'https://api.stripe.com/v1/checkout/sessions/' + id); assert.equal(o.headers.Authorization, 'Bearer fake'); return stripe(); };
  if (key) process.env.STRIPE_SECRET_KEY = key; else delete process.env.STRIPE_SECRET_KEY;
  console.error = () => {};
  const r = await verify(new Request('https://x.test/f?session_id=' + encodeURIComponent(id)));
  return [r.status, (await r.json()).paid, calls];
}
const json = (body, status = 200) => () => Response.json(body, { status });

test('only a paid checkout unlocks', async () => {
  assert.deepEqual(await check(ID, json({ payment_status: 'paid' })), [200, true, 1]);
  assert.deepEqual(await check(ID, json({ payment_status: 'unpaid' })), [200, false, 1]);
  assert.deepEqual(await check(ID, json({}, 404)), [200, false, 1]);
  assert.deepEqual(await check(ID, json({ payment_status: 'paid' }, 401)), [502, false, 1]);
  assert.deepEqual(await check(ID, () => { throw new Error('offline'); }), [502, false, 1]);
});
test('bad ids and a missing key never reach Stripe', async () => {
  for (const id of ['', 'abc', '../customers', ID + '/x', '{CHECKOUT_SESSION_ID}']) assert.deepEqual(await check(id, json({})), [400, false, 0]);
  assert.deepEqual(await check(ID, json({}), ''), [500, false, 0]);
});
