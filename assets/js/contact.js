DC.define("contact", function (DCLogic) {
var SITE_CONFIG = window.SITE_CONFIG || {};
class Component extends DCLogic {
validate(f) {
const e = {};
if (!f.name.trim()) e.name = 'Please enter your name.';
const em = f.email.trim();
if (!em) e.email = 'Please enter your email address.';
else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) e.email = 'Please enter a valid email address, like name@example.com.';
if (!f.goals.trim()) e.goals = 'Tell me a little about your goal race, current fitness or timeline.';
else if (f.goals.trim().length < 10) e.goals = 'Please add a little more detail (at least 10 characters).';
return e;
}
async send(f) {
// Paste a Formspree form URL (https://formspree.io/f/your-id) or https://api.web3forms.com/submit here.
const ENDPOINT = SITE_CONFIG.inquiryFormEndpoint || ''; // set in assets/js/config.js
if (!ENDPOINT) throw new Error('Inquiry form unavailable');
const res = await fetch(ENDPOINT, {
method: 'POST',
headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
// Web3Forms also needs access_key: 'your-key' in this body.
body: JSON.stringify({ name: f.name.trim(), email: f.email.trim(), message: f.goals.trim() })
});
if (!res.ok) throw new Error('Form endpoint answered ' + res.status);

}
renderVals() {
const s = this.state || {};
const f = s.f || { name: '', email: '', goals: '' };
const err = s.err || {};
const status = s.status || 'idle';
if (!this.refFns) this.refFns = {};
const available = Boolean(SITE_CONFIG.inquiryFormEndpoint);
const out = {
unavailable: !available, emailReady: Boolean(SITE_CONFIG.email), mailLink: 'mailto:' + SITE_CONFIG.email,
showForm: available && status !== 'sent', sent: status === 'sent', sending: status === 'sending', isError: status === 'error',
btnLabel: status === 'sending' ? 'Sending…' : 'Send inquiry', sentName: s.sentName || '' };
['name', 'email', 'goals'].forEach((k) => {
out[k + 'Val'] = f[k];
out[k + 'Bad'] = !!err[k];
out[k + 'Err'] = err[k] || '';
out[k + 'Cls'] = err[k] ? 'inp inp-bad' : 'inp';
out[k + 'Ref'] = this.refFns[k] || (this.refFns[k] = (el) => { this['el_' + k] = el; });
out[k + 'Set'] = (ev) => {
const nf = Object.assign({}, f); nf[k] = ev.target.value;
const ne = Object.assign({}, err);
if (ne[k]) { const v = this.validate(nf); if (v[k]) ne[k] = v[k]; else delete ne[k]; }
this.setState({ f: nf, err: ne, status: status === 'error' ? 'idle' : status });
};
});
const count = Object.keys(err).length;
out.hasSummary = !!s.tried && count > 0;
out.summary = count === 1 ? 'Please fix the highlighted field.' : 'Please fix the ' + count + ' highlighted fields.';
out.submit = async (ev) => {
ev.preventDefault();
if (!available || status === 'sending') return;
const v = this.validate(f);
const bad = ['name', 'email', 'goals'].filter((k) => v[k]);
if (bad.length) { this.setState({ err: v, tried: true }); const el = this['el_' + bad[0]]; if (el) el.focus(); return; }
this.setState({ status: 'sending', err: {}, tried: false });
try {
await this.send(f);
this.setState({ status: 'sent', sentName: f.name.trim().split(/\s+/)[0] });
} catch (e) {
console.error('Inquiry form failed to send:', e);
this.setState({ status: 'error' });
}
};
return out;
}
}
return Component;
});
