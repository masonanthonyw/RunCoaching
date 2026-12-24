import { catalog } from './catalog.mjs';

// USD. A plan shows a buy button only when its live, one-time Stripe Payment Link is listed in sales.
// Only public buy URLs belong here. Never put file links, order data or keys in the website.
export const prices = { '5k': 15, '10k': 15, half: 20, marathon: 25 };
export const sales = {
  '5k-couch': 'https://buy.stripe.com/dRmeV5eJ58p7gqicSF4F20l',
  '5k-beg': 'https://buy.stripe.com/4gMfZ9dF1cFn1vo3i54F20m',
  '5k-int': 'https://buy.stripe.com/5kQ7sDcAX7l3ca29Gt4F20k',
  '5k-adv': 'https://buy.stripe.com/4gM3cn7gD6gZa1U2e14F20j',
  '10k-couch': 'https://buy.stripe.com/fZubIT7gD6gZ2zs3i54F20i',
  '10k-beg': 'https://buy.stripe.com/3cI28jgRdeNv1vo5qd4F20h',
  '10k-int': 'https://buy.stripe.com/6oU3cn9oLgVD1voaKx4F20g',
  '10k-adv': 'https://buy.stripe.com/9B6dR130n6gZeia3i54F20f',
  'half-foundation': 'https://buy.stripe.com/6oUeV5asP0WF3DwcSF4F20e',
  'half-beg': 'https://buy.stripe.com/6oU9ALasP8p7b5YaKx4F20d',
  'half-int': 'https://buy.stripe.com/28EdR10Sf48Rca2f0N4F20c',
  'half-adv': 'https://buy.stripe.com/6oUaEPgRdbBjgqi2e14F20b',
  'marathon-foundation': 'https://buy.stripe.com/fZubIT7gDeNv6PI2e14F20a',
  'marathon-beg': 'https://buy.stripe.com/eVqfZ9asPfRzgqi8Cp4F209',
  'marathon-int': 'https://buy.stripe.com/14AaEP8kH0WF4HA2e14F208',
  'marathon-adv': 'https://buy.stripe.com/4gMfZ97gDgVD5LE9Gt4F207',
};
const used = new Set();
for (const [id, url] of Object.entries(sales)) {
  if (!Object.hasOwn(catalog, id) || !/^https:\/\/buy\.stripe\.com\/[a-zA-Z0-9]+$/.test(url) || used.has(url))
    throw new Error('Invalid or duplicate plan URL for ' + id);
  used.add(url);
}
export const products = Object.entries(catalog).map(([id, fields]) => {
  const [race, tier] = id.split('-');
  return { ...fields, id, race, level: fields.firstWeek ? 'base' : tier, price: prices[race], buy: sales[id] };
});

export function offer(p, email) {
  const subject = encodeURIComponent('Let me know when ' + p.name + ' is available');
  return `<div class="plan-choice">
<div><p class="kicker">16 weeks · ${p.runs} running days per week</p>
<h3>${p.name}</h3>
<p><strong>Before you start</strong> · ${p.base}</p>
<p class="load-line">Week 1 <b>${p.start} mi</b> · Peak training week <b>${p.peak} mi</b> · Longest training run <b>${p.longest} mi</b></p>
${p.id.endsWith('couch') ? '<p>Use the run/walk times. Distances are estimates.</p>' : ''}
</div><div class="plan-order">
<p><strong>$${p.price}</strong> USD · ${p.buy ? 'one time' : 'planned, one time'}</p>
${p.buy ? `<a class="btn" data-ev="plan_checkout" data-tier="${p.id}" href="${p.buy}">Buy ${p.name}</a><small>I send the plan to the email you use at checkout. You need a free Google account. All sales are final. <a href="/policies.html#plan-refunds">Refund terms</a></small>` :
`<a class="btn" href="mailto:${email}?subject=${subject}" data-ev="plan_interest" data-tier="${p.id}">Email me at launch</a><small>Preview only. Send the email that opens to request one launch update. <a href="#delivery">Email help</a></small>`}
</div></div>`;
}

export const demo = `<section class="sec mist" id="demo"><div class="wrap split">
<div><h2>Try logging one run</h2><p>Wednesday calls for two easy miles. You ran a little farther. Change the yellow boxes to see how the log works.</p>
<p>In your own workbook, tick <b>Done</b> to count the planned distance. Enter a distance only if it changed. Add your time in minutes to see your average pace.</p>
<p><a href="/plan-guide.html">How to use the workbook</a></p></div>
<form class="run-demo" data-demo>
<h3>5K Beginner <span>Week 1 · Wed</span></h3>
<div class="demo-row"><label>Distance (mi)<input type="number" inputmode="decimal" name="miles" min="0.01" max="100" step="any" value="2.5"></label>
<label>Minutes<input type="number" inputmode="decimal" name="minutes" min="0.01" max="1000" step="any" value="25"></label></div>
<output aria-live="polite">10:00 per mile</output>
<p>Practice here. Nothing is saved.</p>
<button type="reset">Reset example</button></form>
</div></section>`;

export function planGuide(email) {
  return {
    file: 'plan-guide.html', url: '/plan-guide.html',
    title: 'How to use your 16-week plan | Mason Watkins Athletics',
    description: 'Make your own copy of your MWA plan in Google Sheets, choose units, set your race date, find today’s session and log your first run.',
    body: `<section class="top"><div class="wrap"><h1><span class="h1-label">16-week plans · Google Sheets</span><span class="display">Your first week</span></h1>
<p class="lead">Set up your copy once. After that, open <b>Today</b> before you train and <b>Log</b> when you finish.</p>
<div class="actions"><a href="#setup" class="btn">Set up my copy</a><a class="btn btn-line" href="#logging">Log a workout</a></div></div></section>
<section class="sec"><div class="wrap split-list"><h2 id="setup">Open your copy</h2><div class="prose">
<h3>On a computer</h3><p>Open the plan email and choose <b>Get my plan</b>. Sign in with a free Google account, then choose <b>Make a copy</b>. That copy is yours. Use the same one each day. You can find it later in Google Drive.</p>
<h3>On a phone</h3><p>Install the free Google Sheets app first. If the plan opens but you can’t type in it, make your copy on a computer, then open it in the app.</p>
<h3>The video</h3><p>If it won’t play in your email, download it first.</p>
<h3>Start here</h3><p>Choose miles or kilometers before logging. Changing units later won’t convert distances you already entered. Add your race date, or the date you want to be ready. Check the Monday shown under <b>Week 1 starts</b>.</p>
<p>If you recently raced, use your actual result. A 28:30 5K goes in as 0 hours, 28 minutes and 30 seconds. No result? Keep <b>I don’t have one</b> selected and use the effort descriptions on <b>Paces</b>. Your goal time is optional.</p></div></div></section>
<section class="sec mist"><div class="wrap split-list"><h2 id="logging">From Today to Log</h2><div class="prose">
<h3>Before your run</h3><p>Use the tabs along the bottom. On a phone, swipe along them to find <b>Today</b>. Read <b>What to do</b> and check <b>Strength</b> for exercise instructions. To look ahead, put a number on <b>Week</b>. Clear that box to follow the current week again.</p>
<h3>After your run</h3><p>Open <b>Log</b> and match the date. In Sheets, the red shortcut on Today can take two taps. If it doesn’t open, use the Log tab directly.</p>
<p>Tick <b>Done</b>. Leave a missed day unticked. If you ran 2.5 miles in 25 minutes, enter <b>2.5</b> and <b>25</b>. Pace should read <b>10:00</b>. For an hour and ten minutes, enter <b>70</b>.</p>
<p><b>Effort</b> runs from 1 to 10, easy to hard. <b>Feel</b> runs from 1 to 5, rough to great. Open <b>Progress</b> to check the total.</p>
<p><a href="/training-plans.html#demo">Practice logging a run</a></p></div></div></section>
<section class="sec"><div class="wrap split-list"><h2>Need a hand?</h2><div class="prose"><p>If the plan email is missing, check spam and the address you used at checkout. Please don’t pay twice. Email <a href="mailto:${email}">${email}</a> with the plan name, order date and receipt number. Leave out card and medical details.</p>
<p>For a broken formula, undo the last change or open the link in your plan email again for a clean copy. Keep the old file so you can transfer your log entries. If you want help revising workouts each week, <a href="/plans.html#compare">compare monthly coaching</a>.</p></div></div></section>`,
  };
}
