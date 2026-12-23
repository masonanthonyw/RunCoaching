// Unlocks the intake form: answers {"paid": true} only when Stripe says the checkout was paid.
// STRIPE_SECRET_KEY lives in Netlify's environment variables, never in this public repo.
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export default async (req) => {
  const id = new URL(req.url).searchParams.get('session_id') || '';
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id)) return reply(400, { paid: false });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    console.error('STRIPE_SECRET_KEY is not set');
    return reply(500, { paid: false });
  }
  try {
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions/' + id, {
      headers: { Authorization: 'Bearer ' + key },
      signal: AbortSignal.timeout(8000)
    });
    if (r.status === 404) return reply(200, { paid: false });
    if (!r.ok) throw new Error('Stripe answered ' + r.status);
    return reply(200, { paid: (await r.json()).payment_status === 'paid' });
  } catch (e) {
    console.error('Payment check failed:', e.message);
    return reply(502, { paid: false });
  }
};
