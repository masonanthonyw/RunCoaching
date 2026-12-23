// The pages between choosing coaching and starting it: one checkout per tier, then the intake form.
import { TIERS, ticks, esc, mail } from './layout.mjs';

const checkout = (t) => ({
  url: t.checkout, file: t.checkout.slice(1), noindex: true,
  title: `Checkout: ${t.name} | Mason Watkins Athletics`,
  description: `Start ${t.name} with coach Mason Watkins for $${t.price} a month (USD).`,
  body: `<section class="top"><div class="wrap"><p class="crumbs"><a href="/plans.html">Back to coaching options</a></p>
<h1><span class="h1-label">Checkout</span> <span class="display">Start ${t.name}</span></h1></div></section>
<section class="sec sec-tight"><div class="wrap split">
<div class="offer-detail"><h2 class="vh">${t.name}</h2><p class="price"><b class="display">$${t.price}</b> a month (USD)</p>
<h3>What’s included</h3>
${ticks(t.features)}
<p>Month to month, with no joining or lock-in fees. You can pause if you need some time off.</p></div>
<form class="order" action="${t.pay}">
<h2>Order summary</h2>
<dl><div><dt>${t.name}</dt><dd>$${t.price} a month</dd></div><div><dt>Due today</dt><dd>$${t.price}</dd></div></dl>
<label class="tick"><input type="checkbox" required><span>I understand this is a recurring monthly payment and I agree to the <a href="/policies.html">terms and policies</a>.</span></label>
<button class="btn" type="submit" data-ev="begin_checkout" data-tier="${t.tier}" data-place="checkout">Pay and start coaching</button>
<p>By subscribing, you authorize Mason Watkins Athletics to charge you according to <a href="/policies.html#terms">terms</a> until you cancel.</p>
<p class="fine">You must cancel at least 3 days before your next billing cycle.</p>
<p class="next">Stripe takes your payment securely. The intake form opens right after, and your plan is on Final Surge within 48 hours of me receiving it. Questions first? Email ${mail()}.</p>
</form></div></section>`,
});

/* ---------- Intake form ---------- */
// A field is [name, label, type, options]. Types: any input type, 'area', or a list of choices.
// need: 'yes', 'no', or 'when shown' for a field intake.js reveals from an earlier answer.
export const INTAKE = [
  ['About you', '', [
    ['fullName', 'Full name', 'text', { need: 'yes', auto: 'name' }],
    ['email', 'Email', 'email', { need: 'yes', auto: 'email', msg: 'Enter an email address I can reply to, like name@example.com.' }],
    ['contactMethod', 'Best way to reach you', ['Email', 'Text message', 'WhatsApp', 'Phone call'], { need: 'yes' }],
    ['phone', 'Phone', 'tel', { need: 'when shown', shown: 'if you pick text, WhatsApp or phone', auto: 'tel', msg: 'Add a phone number for text, WhatsApp or calls.' }],
    ['age', 'Age', 'number', { need: 'yes', min: 13, max: 99, msg: 'Enter your age. Athletes must be 13 or older. Under 13? Have a parent or guardian email me.' }],
    ['units', 'Miles or kilometers', ['Miles', 'Kilometers'], { need: 'yes' }],
    ['guardianName', 'Parent or guardian’s name', 'text', { need: 'when shown', shown: 'if you are under 18', msg: 'Add your parent or guardian’s name.' }],
    ['guardianOk', 'My parent or guardian has read this form and agrees to me being coached.', 'checkbox', { need: 'when shown', shown: 'if you are under 18', msg: 'A parent or guardian needs to agree before you start.' }],
  ]],
  ['Your goal', '', [
    ['goalRace', 'Goal race or event', 'text', { need: 'yes', help: 'For example: Chicago Marathon, a local 5K, or a first half marathon.' }],
    ['goalDate', 'Race date', 'date', { need: 'no', help: 'Leave blank if you haven’t picked a race yet.' }],
    ['goalTime', 'Target time or main goal', 'text', { need: 'yes', wide: true, help: 'For example: sub-3:30, finish strong, or a 5K PR.' }],
  ]],
  ['Your running', 'The last 4 to 8 weeks tell me where to start you.', [
    ['yearsRunning', 'Years running', 'number', { need: 'yes', min: 0, max: 80, msg: 'Enter a number from 0 to 80.' }],
    ['consistency', 'Consistency over the last 2 to 3 months', ['Very consistent (4+ days a week)', 'Mostly consistent', 'On and off', 'Coming back from a break or injury', 'Just getting started'], { need: 'yes' }],
    ['weeklyVolume', 'Current weekly mileage or time', 'text', { need: 'yes', help: 'For example: 25 miles, or 4 hours a week.' }],
    ['longRun', 'Longest run in the last month', 'text', { need: 'yes' }],
    ['tracker', 'Watch or app you track with', ['Strava', 'Garmin', 'Coros', 'Suunto', 'Apple Watch', 'Wahoo', 'Whoop', 'Other', 'None'], { need: 'yes' }],
    ['profileUrl', 'Link to your profile or data', 'text', { need: 'no', help: 'For example: strava.com/athletes/12345 or @yourhandle.' }],
    ['prs', 'Recent races, PRs and key workouts', 'area', { need: 'no', help: 'For example: 5K 22:10 (May 2026), half 1:48:30 (Oct 2025), plus any paces or heart rates worth knowing.' }],
  ]],
  ['Your week', '', [
    ['jobType', 'Type of work', ['Desk or remote', 'Standing or on my feet', 'Physical or manual work', 'Shift work', 'Frequent travel', 'Student', 'Other'], { need: 'yes' }],
    ['sleepHours', 'Average sleep per night', ['Under 6 hours', '6–7 hours', '7–8 hours', '8+ hours', 'It varies a lot'], { need: 'yes' }],
    ['daysPerWeek', 'Days per week you can train', ['2', '3', '4', '5', '6', '7'], { need: 'yes' }],
    ['hoursPerWeek', 'Most time you can train per week', 'text', { need: 'yes', help: 'For example: 6 hours, or 45 minutes on weekdays.' }],
    ['availability', 'What a normal week looks like', 'area', { need: 'no', help: 'Work hours, travel, family, and when running fits best. For example: early mornings on weekdays, long runs Saturday.' }],
  ]],
  ['Your body, and anything else', '', [
    ['injuries', 'Injuries and problem areas, past or current', 'area', { need: 'yes', help: 'Include anything that tends to get tight or sore. Write “None” if you’ve had none.', msg: 'Fill this in, or write “None”.' }],
    ['strengthHabits', 'Strength and mobility you do now', 'area', { need: 'no' }],
    ['preferences', 'Anything else I should know?', 'area', { need: 'no', help: 'Fueling, how you like to be coached, or questions before we start.' }],
  ]],
];
const CONSENT = ['consent', 'I am voluntarily sharing my running background, schedule, health and injury context, and training data and tracker information with Mason Watkins Athletics for coaching purposes.', 'checkbox', { need: 'yes', msg: 'Tick this box to confirm before you send the form.' }];

function field([name, label, type, o]) {
  const id = 'ik-' + name, later = o.need === 'when shown', required = o.need !== 'no';
  const attrs = `id="${id}" name="${name}"${required ? ' required' : ''}${later ? ' disabled' : ''}${o.help ? ` aria-describedby="${id}-h"` : ''} data-msg="${esc(o.msg || (Array.isArray(type) ? 'Choose one.' : 'Fill this in.'))}"`;
  const box = (cls, html) => `<div${cls ? ` class="${cls}"` : ''}${later ? ' hidden' : ''}>${html}</div>`;
  if (type === 'checkbox') return box('wide', `<label class="tick"><input type="checkbox" value="Yes" ${attrs}><span>${label}</span></label>`);
  const control = Array.isArray(type) ? `<select ${attrs}><option value="">Choose one</option>${type.map((c) => `<option>${c}</option>`).join('')}</select>`
    : type === 'area' ? `<textarea ${attrs} rows="4" maxlength="3000"></textarea>`
    : `<input type="${type}" ${attrs}${type === 'number' ? ` min="${o.min}" max="${o.max}" inputmode="numeric"` : type === 'date' ? '' : ' maxlength="300"'}${o.auto ? ` autocomplete="${o.auto}"` : ''}>`;
  return box(o.wide || type === 'area' ? 'wide' : '', `<label for="${id}">${label}${required ? '' : ' <span>(optional)</span>'}</label>${control}${o.help ? `<small id="${id}-h">${o.help}</small>` : ''}`);
}

const intake = () => ({
  url: '/intake.html', file: 'intake.html', noindex: true, script: '/assets/js/intake.js',
  title: 'Athlete Intake | Mason Watkins Athletics',
  description: 'The intake form for athletes who have started coaching with Mason Watkins.',
  body: `<section class="top"><div class="wrap"><h1><span class="h1-label">Athlete intake</span> <span class="display" data-title>Coaching first, then the form</span></h1>
<p class="lead" data-lead role="status">This form opens after your first month is paid. You land back here to tell me about your running, your week and your goals.</p>
<div data-locked><p class="actions"><a class="btn" href="/plans.html">Choose your coaching</a></p>
<p class="note">Already paid? Open this page in the browser you paid with, or email ${mail()}.</p></div>
<div data-retry hidden><p class="actions"><button class="btn" type="button">Check again</button></p><p class="note">${mail()}</p></div></div></section>
<section class="sec sec-tight" data-intake hidden><div class="wrap">
<form class="form intake" name="intake" method="post" data-netlify="true" novalidate>
<p>Fill in everything that isn’t marked optional.</p>
${INTAKE.map(([title, text, fields]) => `<fieldset><legend>${title}</legend>${text ? `<p>${text}</p>` : ''}<div class="grid">
${fields.map(field).join('\n')}
</div></fieldset>`).join('\n')}
<fieldset><legend>My promise to you</legend><p>Your information is kept confidential. It is never sold or publicly shared, and it is used strictly for your coaching. When you stop being coached it is deleted, and you can ask me to delete it at any time. Read the <a href="/policies.html#privacy">privacy policy</a>.</p>
<div class="grid">${field(CONSENT)}</div></fieldset>
<input type="hidden" name="session_id">
<button class="btn" type="submit">Send my intake</button><p class="form-status" role="status"></p>
</form></div></section>`,
});

export const startPages = () => [...TIERS.map(checkout), intake()];
