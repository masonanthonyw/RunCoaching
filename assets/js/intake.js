DC.define("intake", function (DCLogic) {
var SITE_CONFIG = window.SITE_CONFIG || {};
// ======================= STRIPE + FORM SETUP =======================
// Fill these in assets/js/config.js. The notes below say what each one needs.
// 1. STRIPE_CHECKOUT_URL: your Stripe Payment Link or Checkout URL.
//    In Stripe, set the success URL to:  https://YOUR-SITE/intake?session_id={CHECKOUT_SESSION_ID}
const STRIPE_CHECKOUT_URL = SITE_CONFIG.stripeCheckoutUrl || 'plans.html';
// 2. VERIFY_ENDPOINT: a small server function you host (Netlify, Vercel or Cloudflare). It gets ?session_id=...,
//    looks the session up with your Stripe SECRET key ON THE SERVER (never in this page), and answers
//    {"paid": true} only when session.payment_status is "paid". Until this is set, payment cannot unlock the form.
//    Webhook note: on the server, also handle checkout.session.completed, invoice.paid and
//    customer.subscription.deleted so access follows the subscription.
const VERIFY_ENDPOINT = SITE_CONFIG.paymentVerifyEndpoint || '';
// 3. INTAKE_ENDPOINT: where answers go. '/' is Netlify Forms. Answers are sent with session_id, so each one
//    can be matched to its Stripe checkout: hiding a form in the browser is not security on its own.
const INTAKE_ENDPOINT = SITE_CONFIG.intakeFormEndpoint || '';
// TEST / DEV ONLY: shows a "Preview unlocked form" button so you can try the form before Stripe is live.
// Set intakeTestMode to false in config.js before launch.
const TEST_MODE = SITE_CONFIG.intakeTestMode === true;
// ===================================================================

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const minor = (v) => Number(v.age) >= 13 && Number(v.age) < 18;
// In page order. kind: text | email | number | select | radio | check | textarea. when: only checked while shown.
const FIELDS = [
{ k: 'fullName', req: true }, { k: 'email', req: true, kind: 'email' }, { k: 'contactMethod', req: true },
{ k: 'phone', when: (v) => v.contactMethod && v.contactMethod !== 'Email', msg: 'Add a phone number for text, WhatsApp or calls.' },
{ k: 'age', req: true, kind: 'number', min: 13, max: 99, msg: 'Please enter your age.' },
{ k: 'units', req: true, kind: 'radio', msg: 'Please choose miles or kilometers.' },
{ k: 'guardianName', when: minor, msg: "Please add your parent or guardian's name." },
{ k: 'guardianOk', kind: 'check', when: minor, msg: 'A parent or guardian needs to agree before you start.' },
{ k: 'goalRace', req: true }, { k: 'goalDate' }, { k: 'goalTime', req: true },
{ k: 'yearsRunning', req: true, kind: 'number', min: 0, max: 80 }, { k: 'consistency', req: true },
{ k: 'weeklyVolume', req: true }, { k: 'longRun', req: true }, { k: 'prs' },
{ k: 'tracker', req: true }, { k: 'trackerOther', when: (v) => v.tracker === 'Other', msg: 'Please tell me which tracker you use.' },
{ k: 'profileUrl' }, { k: 'recentNotes' }, { k: 'shareData', kind: 'check' },
{ k: 'jobType', req: true }, { k: 'sleepHours', req: true }, { k: 'sleepConsistency', req: true },
{ k: 'daysPerWeek', req: true }, { k: 'hoursPerWeek', req: true }, { k: 'workNotes' }, { k: 'availability' },
{ k: 'injuries', req: true, msg: 'Please fill this in, or write "None".' }, { k: 'problemAreas' }, { k: 'strengthHabits' }, { k: 'fueling' },
{ k: 'preferences' },
{ k: 'consent', req: true, kind: 'check', msg: 'Please tick this box to confirm before submitting.' }
];

class Component extends DCLogic {
validate(v) {
const e = {};
FIELDS.forEach((f) => {
const need = f.when ? f.when(v) : f.req;
const val = v[f.k];
if (f.kind === 'check') { if (need && !val) e[f.k] = f.msg || 'Please tick this box.'; return; }
const s = String(val == null ? '' : val).trim();
if (!s) { if (need) e[f.k] = f.msg || (f.kind === 'radio' ? 'Please choose one.' : 'Please fill this in.'); return; }
if (f.kind === 'email' && !EMAIL_RE.test(s)) e[f.k] = 'Please enter a valid email address, like name@example.com.';
if (f.kind === 'number') {
const n = Number(s);
if (!Number.isFinite(n) || n < f.min || n > f.max) e[f.k] = f.k === 'age' && n < 13 ? 'Athletes must be 13 or older. Under 13? Have a parent or guardian email me.' : 'Please enter a number from ' + f.min + ' to ' + f.max + '.';
}
});
return e;
}
async verifyPayment(sessionId) {
const r = await fetch(VERIFY_ENDPOINT + '?session_id=' + encodeURIComponent(sessionId), { headers: { Accept: 'application/json' } });
const j = await r.json();
return r.ok && j && j.paid === true;
}
async send(v) {
if (!INTAKE_ENDPOINT) { await new Promise((r) => setTimeout(r, 800)); return { preview: true }; }
const res = await fetch(INTAKE_ENDPOINT, {
method: 'POST',
headers: { Accept: 'application/json' },
// Netlify Forms ignores JSON. Every field also needs an input in the hidden form in intake.html.
body: new URLSearchParams(Object.assign({}, v, { 'form-name': 'intake', session_id: this.sessionId || '' }))
});
if (!res.ok) throw new Error('Intake endpoint answered ' + res.status);
return { preview: false };
}
componentDidMount() {
let sid = null;
try { sid = new URLSearchParams(window.location.search).get('session_id') || localStorage.getItem('mwaIntakeSession'); } catch (e) { sid = null; }
if (!sid || !VERIFY_ENDPOINT) return; // stays locked
this.sessionId = sid;
this.setState({ access: 'checking' });
this.verifyPayment(sid).then((paid) => {
// Remember a paid checkout so a client who closes the page can come back and finish.
if (paid) { try { localStorage.setItem('mwaIntakeSession', sid); } catch (e) { /* storage blocked: the link still works */ } }
this.setState({ access: paid ? 'unlocked' : 'locked', via: 'stripe' });
})
.catch((e) => { console.error('Payment check failed:', e && e.message); this.setState({ access: 'locked' }); });
}
componentDidUpdate(prev, prevState) {
if (this.state && this.state.status === 'sent' && (!prevState || prevState.status !== 'sent') && this.doneEl) {
this.doneEl.scrollIntoView({ block: 'start' });
this.doneEl.focus();
}
}
renderVals() {
const s = this.state || {};
const access = s.access || 'locked';
const v = s.v || {};
const err = s.err || {};
const status = s.status || 'idle';
if (!this.refFns) this.refFns = {};
const out = {
locked: access === 'locked', checking: access === 'checking', unlocked: access === 'unlocked',
testMode: TEST_MODE, viaTest: access === 'unlocked' && s.via === 'test', checkoutUrl: STRIPE_CHECKOUT_URL,
previewUnlock: () => { if (TEST_MODE) this.setState({ access: 'unlocked', via: 'test' }); },
relock: () => this.setState({ access: 'locked', via: null, v: {}, err: {}, status: 'idle', tried: false }),
showForm: status !== 'sent', sent: status === 'sent', sending: status === 'sending', isError: status === 'error',
btnLabel: status === 'sending' ? 'Sending…' : 'Submit intake', preview: !!s.preview, sentName: s.sentName || '',
showGuardian: minor(v), showTrackerOther: v.tracker === 'Other',
doneRef: this.doneFn || (this.doneFn = (el) => { this.doneEl = el; })
};
FIELDS.forEach((f) => {
const k = f.k;
out[k + 'Val'] = v[k] == null ? '' : v[k];
out[k + 'On'] = !!v[k];
out[k + 'Bad'] = !!err[k];
out[k + 'Err'] = err[k] || '';
out[k + 'Cls'] = err[k] ? 'inp inp-bad' : 'inp';
out[k + 'Ref'] = this.refFns[k] || (this.refFns[k] = (el) => { this['el_' + k] = el; });
out[k + 'Set'] = (ev) => {
const nv = Object.assign({}, v); nv[k] = f.kind === 'check' ? ev.target.checked : ev.target.value;
const ne = Object.assign({}, err);
if (ne[k]) { const x = this.validate(nv); if (x[k]) ne[k] = x[k]; else delete ne[k]; }
this.setState({ v: nv, err: ne, status: status === 'error' ? 'idle' : status });
};
});
out.units_miles = v.units === 'miles';
out.units_km = v.units === 'km';
const count = Object.keys(err).length;
out.hasSummary = !!s.tried && count > 0;
out.summary = count === 1 ? 'Please fix the highlighted field.' : 'Please fix the ' + count + ' highlighted fields.';
out.submit = async (ev) => {
ev.preventDefault();
if (status === 'sending' || access !== 'unlocked') return;
const x = this.validate(v);
const bad = FIELDS.map((f) => f.k).filter((k) => x[k]);
if (bad.length) { this.setState({ err: x, tried: true }); const el = this['el_' + bad[0]]; if (el) el.focus(); return; }
this.setState({ status: 'sending', err: {}, tried: false });
try {
const r = await this.send(v);
try { localStorage.removeItem('mwaIntakeSession'); } catch (e) { /* nothing stored */ }
this.setState({ status: 'sent', preview: r.preview, sentName: String(v.fullName).trim().split(/\s+/)[0] });
} catch (e) {
console.error('Intake form failed to send:', e && e.message); // never log the answers themselves
this.setState({ status: 'error' });
}
};
return out;
}
}
return Component;
});
