import { catalog } from './catalog.mjs';

// USD. Preview only until a reviewed, one-time Stripe Payment Link is added for a specific plan.
// Only public buy URLs belong here. Never put file links, order data or keys in the website.
export const prices = { '5k': 15, '10k': 15, half: 20, marathon: 25 };
export const sales = {};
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
${p.buy ? `<a class="btn" data-ev="plan_checkout" data-tier="${p.id}" href="${p.buy}">Buy ${p.name}</a><small>One payment. Use your delivery email at checkout. <a href="/policies.html#fixed">Plan terms</a></small>` :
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
    description: 'Open your MWA training workbook in Excel or Google Sheets, choose units, set your race date, find today’s session and log your first run.',
    body: `<section class="top"><div class="wrap"><h1><span class="h1-label">16-week plans · Google Sheets and Excel</span><span class="display">Your first week</span></h1>
<p class="lead">Set up your copy once. After that, open <b>Today</b> before you train and <b>Log</b> when you finish.</p>
<div class="actions"><a href="#setup" class="btn">Set up my copy</a><a class="btn btn-line" href="#logging">Log a workout</a></div></div></section>
<section class="sec"><div class="wrap split-list"><h2 id="setup">Open your copy</h2><div class="prose">
<h3>Google Sheets</h3><p>If you have a Sheets link, choose <b>Make a copy</b> and open your own file. If you have an Excel attachment, save it first. In Google Drive choose <b>New → File upload</b>, select the workbook, open with Google Sheets, then choose <b>File → Save as Google Sheets</b> on a computer. Some controls may look different after import.</p>
<h3>Excel</h3><p>Download the .xlsx attachment, open it in Excel and choose <b>Save As</b> or <b>Save a Copy</b>. Keep the original blank. Return to the same working copy each day.</p>
<h3>Start here</h3><p>Choose miles or kilometers before logging. Changing units later won’t convert distances you already entered. Add your race date, or the date you want to be ready. Check the Monday shown under <b>Week 1 starts</b>.</p>
<p>If you recently raced, use your actual result. A 28:30 5K goes in as 0 hours, 28 minutes and 30 seconds. No result? Keep <b>I don’t have one</b> selected and use the effort descriptions on <b>Paces</b>. Your goal time is optional.</p></div></div></section>
<section class="sec mist"><div class="wrap split-list"><h2 id="logging">From Today to Log</h2><div class="prose">
<h3>Before your run</h3><p>Use the tabs along the bottom. On a phone, swipe along them to find <b>Today</b>. Read <b>What to do</b> and check <b>Strength</b> for exercise instructions. To look ahead, put a number on <b>Week</b>. Clear that box to follow the current week again.</p>
<h3>After your run</h3><p>Open <b>Log</b> and match the date. In Sheets, the red shortcut on Today can take two taps. If it doesn’t open, use the Log tab directly.</p>
<p>Tick <b>Done</b>. If Excel shows FALSE, enter TRUE in that cell. Leave a missed day unticked. If you ran 2.5 miles in 25 minutes, enter <b>2.5</b> and <b>25</b>. Pace should read <b>10:00</b>. For an hour and ten minutes, enter <b>70</b>.</p>
<p><b>Effort</b> runs from 1 to 10, easy to hard. <b>Feel</b> runs from 1 to 5, rough to great. Open <b>Progress</b> to check the total.</p>
<p><a href="/training-plans.html#demo">Practice logging a run</a></p></div></div></section>
<section class="sec"><div class="wrap split-list"><h2>Need a hand?</h2><div class="prose"><p>If the plan email is missing, check spam and the address you used at checkout. Please don’t pay twice. Email <a href="mailto:${email}">${email}</a> with the plan name, order date and receipt number. Leave out card and medical details.</p>
<p>For a broken formula, undo the last change or go back to a clean copy. Keep the old file so you can transfer your log entries. If you want help revising workouts each week, <a href="/plans.html#compare">compare monthly coaching</a>.</p></div></div></section>`,
  };
}
