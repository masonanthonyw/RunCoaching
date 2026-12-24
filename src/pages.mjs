import { products, prices, offer, demo, planGuide } from './plan-shop.mjs';
// Copy and structure for the core pages. Articles live in guides.mjs.
import { RACES, LEVELS, week } from './plan-data.mjs';
import { SERVICES, faqList, cta, offers, shiftWeek, track, guideList, EMAIL, mail } from './layout.mjs';

const link = (href, text) => `<a href="${href}">${text}</a>`;
const portrait = (extra) => `<img src="/assets/img/mason-watkins.webp" width="560" height="560" alt="Mason Watkins, arms crossed, in a racing singlet" ${extra}>`;

export const pages = (guides) => [
  home(guides), plans(), trainingPlans(), planGuide(EMAIL), about(), results(), hub(guides), contact(), policies(), notFound(),
];

/* ---------- Home ---------- */
function home(guides) {
  const faq = [
    ['Do I need to be fast?', 'No. I coach every level, from a first 5K to experienced marathoners chasing a time.'],
    ['Is there a contract?', 'No. Coaching runs month to month, with no joining fee and no lock-in.'],
    ['How do I start?', `For coaching, choose Full Coaching or 1:1 Premium, then complete the intake form. I build your plan within 48 hours of receiving it. ${link('/plans.html#how-it-works', 'See each step')}.`],
    ['What if I only want a plan?', `My 16-week plans are self-guided and run in Google Sheets. They cost $15 to $25, once. The plan stays as written, so it suits runners who can move sessions around on their own. ${link('/training-plans.html', 'Preview the weeks')}.`],
    ['Where does my training live?', 'I email your plan to you, with the effort to aim for on every run. You tell me how it went at your weekly check-in, or on Discord any time.'],
  ];
  return {
    url: '/', file: 'index.html', faq,
    title: 'Online Running Coach for 5K to Marathon | Mason Watkins Athletics',
    description: 'Online running coaching from Mason Watkins, 5K to marathon. Weekly check-ins and a plan that changes when your week does. From $79 a month, no lock-in.',
    body: `<section class="hero"><div class="wrap">
<div class="hero-copy"><h1><span class="h1-label">Online running coach, 5K to marathon</span> <span class="display">Your week first. Then the plan.</span></h1>
<p class="lead">I’m Mason Watkins. I coach runners who fit training around jobs, shifts and families. Every week I look at how it went, change what needs changing and tell you why.</p>
<p class="actions"><a class="btn" href="/plans.html" data-ev="compare_coaching" data-place="home-hero">Compare coaching</a><a class="btn btn-line" href="/training-plans.html" data-ev="sample_week_link" data-place="home-hero">Explore 16-week plans</a></p>
<p class="hero-facts">From $79 a month (USD), month to month. I’ve run a 4:13 mile and a 69:04 half marathon.</p></div>
<div class="hero-photo">${portrait('fetchpriority="high"')}</div>
</div></section>

<section class="sec ink"><div class="wrap">
<div class="intro"><h2>What happens when your Thursday shift runs late</h2>
<p>In this week, Sunday’s long run matters most. So the workout goes, and Saturday stays free.</p></div>
${shiftWeek()}
<div class="talk"><figure><figcaption>Example check-in</figcaption><blockquote>Thursday ran three hours late. Friday is open for 30 minutes. My legs feel heavy after work, but Sunday morning is still clear. Which session should I keep?</blockquote></figure>
<figure class="reply"><figcaption>How I’d answer</figcaption><blockquote>Keep Sunday. Let the workout go instead of squeezing it into Saturday, because that puts two hard days back to back. Run easy on Friday only if your legs have come around.</blockquote></figure></div>
<p class="after">${link('/guides/running-around-shift-work.html', 'Read the full shift-work example')}</p>
</div></section>

<section class="sec"><div class="wrap">
<div class="intro"><h2>Coaching, priced up front</h2><p>Both monthly options include a custom plan that I review and adjust every week. The difference is how often we talk. ${link('/plans.html#compare', 'Compare every feature')}.</p></div>
${offers('home')}
</div></section>

<section class="sec ink"><div class="wrap split">
<div><h2>What did you do before you ran?</h2>
<p>Six miles on a day off and six miles after a long shift look the same in a training log. I’ve worked in HVAC most of my life. I can tell you they feel a whole lot different.</p>
<p>So if you tell me you struggled through a run that’s usually easy, I’m going to ask how your day went before I ask what pace you ran.</p>
<p>${link('/about.html', 'How I started coaching myself')}</p></div>
<div>${track()}<p class="caption">One 400 m lap at my mile race pace, and the same lap at an easy pace. Most of your week belongs to the slower dot.</p></div>
</div></section>

<section class="sec"><div class="wrap">
<figure class="quote"><blockquote>No guesswork, no junk mileage—just structured training built around my schedule and fitness.</blockquote><figcaption>Derek H., 10K and half marathon. ${link('/results.html', 'Read more athlete reviews')}</figcaption></figure>
</div></section>

<section class="sec mist"><div class="wrap split-list">
<div class="intro"><h2>Guides you can use without hiring me</h2><p>Common training decisions, worked through the way I’d do it with an athlete.</p><p>${link('/guides/', 'All running guides')}</p></div>
${guideList(guides.slice(0, 3))}
</div></section>

<section class="sec" id="faq"><div class="wrap split-list"><h2>Before you decide</h2>${faqList(faq)}</div></section>
${cta('Pick how closely we work', 'Full Coaching and 1:1 Premium both start with your schedule and your goal race.', '<a class="btn" href="/plans.html" data-ev="compare_coaching" data-place="home-close">Compare coaching</a>')}`,
  };
}

/* ---------- Coaching ---------- */
function plans() {
  const faq = [
    ['Is an app enough for me?', 'It might be. If you only need a schedule, a good app or my fixed plan can do the job, and apps can adapt to missed runs. Coaching is for when work, motivation or a big goal keeps getting in the way and you want a person to talk it through with.'],
    ['How quickly will you reply?', 'Discord is open all day, but I’m one person, so reply times vary. Weekly check-ins and scheduled calls are where the main decisions get made.'],
    ['Can I pause?', `Yes. Email ${mail()} at least 3 days before your next billing date to pause coaching and billing. See the ${link('/policies.html#pause', 'pause policy')}.`],
    ['How do I cancel?', `Email ${mail()} at least 3 days before your next billing date. There’s no minimum term. See the ${link('/policies.html#cancellation', 'cancellation terms')}.`],
    ['What if something hurts?', 'Tell me, and stop if you feel pain that seems wrong. I can change your training, but I don’t diagnose or treat injuries. That’s a job for a doctor or physical therapist.'],
    ['Do you coach runners under 18?', 'Yes, with a parent or guardian’s agreement before the athlete completes the intake form.'],
  ];
  const rows = [
    ['Price (USD)', link('/training-plans.html', '$15–$25, one time'), '$79 a month', '$139 a month'],
    ['Plan for your goal race', 'Yes', 'Yes, custom', 'Yes, custom'],
    ['Weekly check-in', 'No', 'Yes', 'Yes'],
    ['Weekly adjustments', 'No', 'Yes', 'Yes'],
    ['Video calls', 'No', 'Monthly', 'Weekly'],
    ['Strength and mobility', 'In the plan', 'Yes', 'Yes'],
    ['Race day', 'Checklist', 'Personal strategy', 'Personal strategy'],
    ['Form and gear feedback', 'No', 'No', 'Yes'],
    ['Where to ask questions', 'Email for file help', 'Discord', 'Discord, WhatsApp'],
  ];
  return {
    url: '/plans.html', file: 'plans.html', faq,
    schema: SERVICES,
    title: 'Running Coaching Plans and Pricing | Mason Watkins Athletics',
    description: 'Compare Full Coaching ($79/month), 1:1 Premium ($139/month) and one-time 16-week training plans with coach Mason Watkins. No joining fee or lock-in.',
    body: `<section class="top"><div class="wrap"><h1><span class="h1-label">Online running coaching and prices</span> <span class="display">Pick how closely we work</span></h1>
<p class="lead">Both monthly options include a custom plan I review every week. No joining fee, no lock-in, and you can pause when life needs you to.</p></div></section>

<section class="sec sec-tight"><div class="wrap"><h2 class="vh">Coaching options and prices</h2>${offers('plans')}</div></section>

<section class="sec mist"><div class="wrap">
<div class="intro"><h2>What happens every week</h2><p>The plan is the starting point. This is the part you pay a coach for.</p></div>
<ol class="steps"><li><h3>You run and note it</h3><p>Your plan gives each workout an effort to aim for. You note how each one felt.</p></li>
<li><h3>You check in</h3><p>Tell me what changed: sleep, shifts, sore legs, a trip. A few honest lines are enough.</p></li>
<li><h3>I adjust what’s next</h3><p>I compare the week you planned with the week you had, then keep, shrink, move or drop sessions.</p></li>
<li><h3>We talk it through</h3><p>Once a month on Full Coaching, every week on 1:1 Premium.</p></li></ol>
<p class="after">${link('/guides/running-around-shift-work.html', 'See one week change after a late shift')}</p>
</div></section>

<section class="sec" id="compare"><div class="wrap">
<div class="intro"><h2>Compare every option</h2><p>Choose a 16-week plan if you want a schedule you can follow independently. Choose coaching if you want me to review your week and adjust what comes next.</p></div>
<table class="compare"><thead><tr><th scope="col">What you get</th><th scope="col">16-week plan</th><th scope="col">Full Coaching</th><th scope="col">1:1 Premium</th></tr></thead>
<tbody>${rows.map(([h, ...c]) => `<tr><th scope="row">${h}</th>${c.map((v) => `<td${v === 'No' ? ' class="no"' : ''}>${v}</td>`).join('')}</tr>`).join('\n')}</tbody></table>
<p class="after">${link('/guides/running-coach-cost.html', 'What does a running coach cost elsewhere?')}</p>
</div></section>

<section class="sec ink" id="how-it-works"><div class="wrap">
<div class="intro"><h2>From sign-up to first run</h2></div>
<ol class="steps"><li><h3>Choose monthly coaching</h3><p>Full Coaching for a monthly video call, or 1:1 Premium for a weekly one.</p></li>
<li><h3>Fill in the intake form</h3><p>Your running background, your schedule and your goals, in detail.</p></li>
<li><h3>Get your plan</h3><p>I email it to you within 48 hours of receiving your completed form.</p></li>
<li><h3>Kickoff call</h3><p>We walk through your first training block and agree on a start date.</p></li></ol>
</div></section>

<section class="sec" id="faq"><div class="wrap split-list"><h2>Fair questions</h2>${faqList(faq)}</div></section>
${cta('Not sure coaching is for you?', 'Look at a full sample week first. If you could run it as written, a fixed plan may be all you need.', '<a class="btn" href="/training-plans.html" data-ev="sample_week_link" data-place="plans-close">See sample weeks</a>')}`,
  };
}

/* ---------- Training plans ---------- */
const TYPES = { easy: 'Easy run', spd: 'Speed', thr: 'Threshold', lng: 'Long run', str: 'Strength', mob: 'Mobility', rest: 'Recovery' };
const RUNS = ['easy', 'spd', 'thr', 'lng', 'rest'];

function weekPanel(p) {
  const {race, level} = p;
  const w = p.firstWeek || week(race, level);
  const top = Math.max(...w.days.map((d) => d.miles));
  const lines = (b) => `<ul>${b.lines.map((l) => `<li>${l}</li>`).join('')}</ul>`;
  const day = ({ day, items }) => {
    const main = items.filter((b) => RUNS.includes(b.type));
    const extra = items.filter((b) => !RUNS.includes(b.type));
    return `<li><h4>${day[0] + day.slice(1).toLowerCase()}</h4><div>${main.map((b) => `<div class="session"><p><b>${b.title}</b> <span>${b.meta}</span></p>${lines(b)}</div>`).join('')}
${extra.map((b) => `<details><summary>${b.title} <span>${b.meta}</span></summary>${lines(b)}</details>`).join('')}</div></li>`;
  };
  return `<div class="panel${level === 'beg' ? ' on' : ''}" data-race="${race}" data-level="${level}">
<div id="plan-${p.id}" tabindex="-1">${offer(p,EMAIL)}</div>
<h4 class="sample-head">Week ${p.sample} of 16 <span>Sample week</span></h4>
<dl class="totals"><div><dt>Miles</dt><dd>${w.total}</dd></div><div><dt>Run days</dt><dd>${w.runs}</dd></div><div><dt>Longest run</dt><dd>${w.long} mi</dd></div><div><dt>Strength days</dt><dd>${w.strength}</dd></div></dl>
<ol class="bars" aria-label="Miles per day">${w.days.map((d) => {
    const run = d.items.find((b) => RUNS.includes(b.type) && b.type !== 'rest');
    return `<li class="b-${run && d.miles ? run.type : 'none'}" style="--h:${(d.miles / top).toFixed(2)}"><b>${d.miles || ''}</b><i></i><span>${d.day[0] + d.day.slice(1).toLowerCase()}</span></li>`;
  }).join('')}</ol>
<ol class="days">${w.days.map(day).join('\n')}</ol></div>`;
}

function trainingPlans() {
  const races = Object.keys(RACES);
  const faq = [
    ['Which level should I pick?', 'Compare the starting mileage, recent long run and number of days with the last month of your running. If two levels fit, choose the one you could still manage during a busy week. Couch starts with walking. Foundation for longer races requires a running base.'],
    ['Do I have to pay monthly?', 'No. The price covers one distance and level for all 16 weeks. You need a free Google account to use it in Google Sheets.'],
    ['Can I get a refund?', `Plan sales are final. If you bought one by accident, email ${mail()} and I’ll look into it. See the ${link('/policies.html#plan-refunds', 'plan refund terms')}.`],
    ['Can the plan change after I buy it?', `Entering a date or race result updates the calendar or pace estimates. The workouts stay as written. Email ${mail()} for file help. For weekly changes and feedback, ${link('/plans.html#compare','compare coaching')}.`],
    ['What happens if I miss a day?', 'Leave that row unticked. The calendar keeps moving. If you need a different weekly schedule, ask me about coaching.'],
  ];
  const pick = (name, legend, opts, on) => `<fieldset><legend>${legend}</legend>${opts.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"${v === on ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>`;
  const detail = {
    '5k': ['Short intervals give you practice running fast while staying relaxed. The easy days help you recover for the next session, so they stay easy.'],
    '10k': ['Longer repetitions help you settle into a hard, repeatable rhythm. The last rep should feel as controlled as the first.', link('/guides/threshold-running.html', 'How a threshold run should feel')],
    half: ['At intermediate and advanced level, you practice holding race effort late in a long run, and learn what that pace feels like when your legs are tired.', link('/guides/running-around-shift-work.html', 'Fitting half marathon work around shifts')],
    marathon: ['Long runs rehearse your fueling and pacing. Start patiently so you have something left for the final miles.', link('/guides/sub-3-marathon.html', 'Check your sub-3 marathon readiness')],
  };
  return {
    url: '/training-plans.html', file: 'training-plans.html', faq,
    title: '5K to Marathon 16-Week Training Plans | Mason Watkins Athletics',
    description: 'Compare 16 running plans for Google Sheets. See starting mileage, peak distance and a full sample week from Couch to 5K through marathon.',
    body: `<section class="top shop-top"><div class="wrap"><h1><span class="h1-label">16-week running plans · 5K to marathon</span> <span class="display">Find your starting line</span></h1>
<p class="lead">A calendar, pace calculator and run log in Google Sheets. Choose a race and see how week one fits your running.</p>
<div class="shop-jumps"><a href="#comparison">Compare all 16 plans</a><a href="#start-date">Check your start date</a><a href="#demo">Try the run log</a></div></div></section>
<section class="sec sec-tight" id="sample"><div class="wrap">
<h2 class="vh">Sample training week</h2>
<form class="picker" data-picker>${pick('race','Race · one-time price (USD)',races.map(r=>[r,RACES[r].name+' <b>$'+prices[r]+'</b>']),'5k')}${pick('level','Level',[['base','Couch'], ...Object.entries(LEVELS).map(([id,l])=>[id,l.name])],'beg')}</form>
<p class="vh" aria-live="polite" data-announcer></p>
${races.map(r => `<div class="race${r === '5k' ? ' on' : ''}" id="preview-${r}" data-race-group="${r}" tabindex="-1">${products.filter(p=>p.race===r).map(weekPanel).join('\n')}</div>`).join('\n')}
<p class="note">Effort is given as RPE, a 1 to 10 scale of how hard it feels. 3 to 4 is easy and conversational, 5 to 6 is steady, 7 is threshold, 8 and above is hard.</p>
</div></section>

<section class="sec ink"><div class="wrap split">
<div id="delivery"><h2>What comes with your plan?</h2><p>One Google Sheet with all 16 weeks, strength and mobility instructions, a race-day checklist and a run log, plus a short video walkthrough. After you pay, I send an email to the address you used at checkout. Open the link, sign in with a free Google account and choose <b>Make a copy</b>. That copy is yours. If the email isn’t there within an hour, check spam, then email ${mail()}.</p>
<p>Want me to review your training and adjust next week? ${link('/plans.html#compare','Compare coaching')}.</p></div>
<form class="count" id="start-date" data-countdown><h3>When would week one start?</h3><label for="race-date">Your race date</label><input type="date" id="race-date" required><button class="btn btn-light" type="submit">Count back 16 weeks</button><output for="race-date" aria-live="polite"></output>
<noscript><p>Count back 15 weeks from the Monday of race week.</p></noscript></form>
</div></section>

<section class="sec"><div class="wrap">
<div class="intro" id="comparison"><h2>Compare all 16 plans</h2><p>Select a name to see its sample week. Mileage includes walking on run/walk days. Peak and longest run refer to training before race week.</p></div>
<div class="scroll" role="region" aria-label="Plan comparison" tabindex="0"><table class="compare plan-table"><thead><tr><th scope="col">Plan</th><th scope="col">Runs / wk</th><th scope="col">Week 1</th><th scope="col">Peak</th><th scope="col">Longest run</th></tr></thead>
<tbody>${products.map(p=>`<tr><th scope="row"><a href="#plan-${p.id}">${p.name}</a></th><td>${p.runs}</td><td>${p.start} mi</td><td>${p.peak} mi</td><td>${p.longest} mi</td></tr>`).join('\n')}</tbody></table></div>
</div></section>
${demo}
<section class="sec mist"><div class="wrap">
<h2>What changes by distance</h2>
<div class="distances">${races.map((r) => `<div id="${r}"><h3>16-week ${RACES[r].name === 'Half marathon' ? 'half marathon' : RACES[r].name === 'Marathon' ? 'marathon' : RACES[r].name} training plans</h3><p>${RACES[r].blurb}</p>${detail[r].map((d) => `<p>${d}</p>`).join('')}<p>${link(`#preview-${r}`, `See the ${RACES[r].name === '5K' || RACES[r].name === '10K' ? RACES[r].name : RACES[r].name.toLowerCase()} week`)}</p></div>`).join('\n')}</div>
</div></section>

<section class="sec"><div class="wrap split">
<div id="threshold"><h2>What does threshold effort feel like?</h2><p>Think of a controlled 7 out of 10. You can say a few words between breaths. If you’re sprinting to finish each repeat, ease back. In these plans, effort guides the workout.</p><p>${link('/guides/threshold-running.html', 'Read the threshold guide')}</p></div>
<div><h2>What if I don’t have a race time?</h2><p>Leave the result boxes blank. The Paces tab explains how each effort feels. When you do have a recent result, enter it to see estimated training paces.</p></div>
</div></section>

<section class="sec sec-top0" id="faq"><div class="wrap split-list"><h2>Plan questions</h2>${faqList(faq)}</div></section>`,
  };
}

/* ---------- About ---------- */
function about() {
  return {
    url: '/about.html', file: 'about.html', type: 'profile',
    schema: [{ '@type': 'ProfilePage', '@id': 'https://masonwatkinsathletics.com/about.html#page', mainEntity: { '@id': 'https://masonwatkinsathletics.com/#mason-watkins' } }],
    title: 'About Coach Mason Watkins | Mason Watkins Athletics',
    description: 'I ran college track while working in HVAC and at a Mississippi fire department. Here’s what changed when I started coaching myself and how I coach runners today.',
    body: `<section class="hero hero-about"><div class="wrap">
<div class="hero-copy"><h1><span class="h1-label">Online running coach</span> <span class="display">Mason Watkins</span></h1>
<p class="lead">I tried to quit running in eighth grade. Then I ran my first race and ended up building my whole life around the sport I’d wanted to quit.</p></div>
<div class="hero-photo">${portrait('fetchpriority="high"')}</div>
</div></section>

<section class="sec"><div class="wrap split coach-story">
<div class="prose"><h2>I had my week backwards</h2>
<p>I’ve worked in HVAC most of my life. I’ve also done concrete work and spent five years with a fire department in Mississippi. I ran track in community college and at the Division I level. For part of that time, I was fitting practice and a full course load around HVAC jobs and shifts at the station.</p>
<p>Coaches left for other jobs. At one point I had to take time off from school because I couldn’t afford to stay. After years of disappointing races, there were days when the thing I cared about most was the last thing I felt like doing.</p>
<p>For years I tried to fit work around my running. Eventually I started with my shifts and looked for days when I’d have time to train hard and recover.</p>
<p>Running mattered as much as it ever had. It just went on the calendar second.</p>
<h2>What I learned coaching myself</h2>
<p>I used to see a workout another college runner or a pro was doing and think I ought to be doing it too. When I started coaching myself, I had to figure out what was costing me time in my own races. That changed which workouts I picked.</p>
<p>Within a few months, I started having the breakthroughs I’d been chasing for years.</p>
<p>Coaching is my full-time job now. When we talk about your goals, I want to hear how your last race went. I also want to know what time you get off work on Thursday.</p></div>
<dl class="facts"><div><dt>Racing</dt><dd>Over 10 years of competitive running</dd></div><div><dt>Personal bests</dt><dd>4:13 mile, 69:04 half marathon</dd></div><div><dt>Coaching</dt><dd>4 years</dd></div><div><dt>Education</dt><dd>Bachelor’s degree in Sports Coaching &amp; Exercise Science</dd></div><div><dt>Clinic experience</dt><dd>6 months working alongside a sports performance physical therapist</dd></div></dl>
</div></section>

<section class="sec mist coach-questions"><div class="wrap">
<div class="beliefs">
<div><h3>How did you finish?</h3><p>Say you’re trying to break 20 minutes in the 5K. I want to know when you started to struggle last time, or if you crossed the line thinking you had more in you.</p></div>
<div><h3>Why this workout?</h3><p>If you ask why we’re doing a session, I should be able to tell you in one sentence how it helps you get ready for your race.</p></div>
<div><h3>How did that pace feel?</h3><p>I use your recent races to set a starting pace. How you felt on the last repeat tells me whether we got it right. ${link('/guides/threshold-running.html', 'Here’s how that works for threshold')}.</p></div>
<div><h3>What if work runs late?</h3><p>If you miss Friday’s workout and Sunday’s long run matters most this week, we’ll let Friday go and keep Saturday easy.</p></div>
<div><h3>Where does lifting fit?</h3><p>We’ll plan your strength and mobility work alongside your runs so you know which days you need extra time.</p></div>
<div><h3>What’s outside my role?</h3><p>I’m a coach. I don’t diagnose injuries, prescribe diets or promise a finishing time. When something is beyond my role, I’ll say so.</p></div>
</div></div></section>

<section class="sec"><div class="wrap"><figure class="quote"><blockquote>His plans made me so much more confident about my training and why I’m doing every single workout.</blockquote><figcaption>Kendall R., half marathon. ${link('/results.html', 'Read more athlete reviews')}</figcaption></figure></div></section>
${cta('Train with me', 'Monthly coaching starts at $79 (USD), with no lock-in.', '<a class="btn" href="/plans.html" data-ev="compare_coaching" data-place="about-close">Compare coaching</a><a class="btn btn-line" href="/guides/">Read my guides</a>')}`,
  };
}

/* ---------- Results ---------- */
function results() {
  const quotes = [
    ['Mason’s 1:1 coaching took me from struggling just to finish a race to running sub-3:30 in the marathon.', 'Sarah M.', 'Marathon'],
    ['Mason’s coaching helped me drop my 5K down to 15:50 while actually feeling stronger week to week.', 'Jackson T.', '5K'],
    ['His plans made me so much more confident about my training and why I’m doing every single workout.', 'Kendall R.', 'Half marathon'],
    ['No guesswork, no junk mileage—just structured training built around my schedule and fitness.', 'Derek H.', '10K and half marathon'],
    ['Having clear paces and purpose behind every session completely changed how I race.', 'Elena P.', 'Marathon'],
  ];
  return {
    url: '/results.html', file: 'results.html',
    title: 'Running Coaching Reviews and Results | Mason Watkins Athletics',
    description: 'Five runners describe training with coach Mason Watkins, from a 15:50 5K to a sub-3:30 marathon, and what changed in how they prepare and race.',
    body: `<section class="top"><div class="wrap"><h1><span class="h1-label">Running coaching reviews, 5K to marathon</span> <span class="display">In their own words</span></h1>
<p class="lead">Five athletes on what changed when they trained with me. Every runner starts somewhere different, so read these as their stories and not as a promise about your time.</p></div></section>
<section class="sec sec-tight"><div class="wrap quotes">${quotes.map(([q, n, r]) => `<figure><blockquote>${q}</blockquote><figcaption><b>${n}</b> ${r}</figcaption></figure>`).join('\n')}</div></section>
${cta('Want to see the training behind it?', 'Every race and level has a full sample week you can read, session by session.', '<a class="btn" href="/plans.html" data-ev="compare_coaching" data-place="results-close">Compare coaching</a><a class="btn btn-line" href="/training-plans.html" data-ev="sample_week_link" data-place="results-close">See sample weeks</a>')}`,
  };
}

/* ---------- Guides hub ---------- */
function hub(guides) {
  const topics = [...new Set(guides.map((g) => g.topic))];
  return {
    url: '/guides/', file: 'guides/index.html',
    title: 'Running Training Guides by Mason Watkins | Mason Watkins Athletics',
    description: 'Practical running guides by coach Mason Watkins: training around shift work, sub-3 marathon readiness, threshold effort and what a running coach costs.',
    body: `<section class="top"><div class="wrap"><h1><span class="h1-label">Running guides by Mason Watkins</span> <span class="display">Think it through first</span></h1>
<p class="lead">Common training questions, worked through with examples. Use them on your own running. You don’t need to hire me for them to help.</p></div></section>
<section class="sec sec-tight"><div class="wrap">${topics.map((t) => `<div class="topic split-list"><h2>${t}</h2>${guideList(guides.filter((g) => g.topic === t))}</div>`).join('\n')}</div></section>
${cta('Rather talk it through?', 'With monthly coaching, I make these calls with you every week.', '<a class="btn" href="/plans.html" data-ev="compare_coaching" data-place="guides-close">Compare coaching</a>')}`,
  };
}

/* ---------- Contact ---------- */
function contact() {
  return {
    url: '/contact.html', file: 'contact.html',
    title: 'Contact a Running Coach | Mason Watkins Athletics',
    description: 'Contact running coach Mason Watkins about online coaching or a 16-week training plan. See what to include about your goal race and weekly schedule.',
    body: `<section class="top"><div class="wrap"><h1><span class="h1-label">Contact Mason Watkins</span> <span class="display">Start with a question</span></h1>
<p class="lead">Tell me your goal race, when it is, and which days you can usually run. That’s enough for me to tell you which option fits.</p></div></section>
<section class="sec sec-tight"><div class="wrap split">
<div><div data-inquiry-off><h2>Email me</h2><p>Coaching questions, plan questions, and pausing or cancelling all come to ${mail()}.</p><p class="actions">${mail('Write an email').replace('<a ', '<a class="btn" ')}</p><p class="note">Leave out medical details. I only use your email to answer you. ${link('/policies.html#privacy', 'Privacy policy')}.</p></div>
<form class="form" data-inquiry hidden novalidate>
<h2>Coaching inquiry</h2><p>All fields are required. I’ll reply by email.</p>
<label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" maxlength="120" required data-msg="Enter your name.">
<label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" maxlength="200" required data-msg="Enter an email address I can reply to, like name@example.com.">
<label for="f-race">Goal race and date</label><input id="f-race" name="race" maxlength="200" required aria-describedby="f-race-h" data-msg="Enter your goal race, or “none yet”."><small id="f-race-h">“None yet” is fine.</small>
<label for="f-msg">Your week and your question</label><textarea id="f-msg" name="message" rows="6" maxlength="3000" minlength="10" required aria-describedby="f-msg-h" data-msg="Add a sentence or two about your week or your question."></textarea><small id="f-msg-h">Which days can you run? What do you want help deciding? Leave out medical details.</small>
<button class="btn" type="submit">Send inquiry</button><p class="form-status" role="status"></p>
<p class="note">I only use this to answer you. ${link('/policies.html#privacy', 'Privacy policy')}.</p></form>
<p data-email hidden>Prefer email? Write to ${mail()}.</p></div>
<nav class="answers" aria-label="Common questions"><h2>Quick answers</h2>${[
      ['/plans.html#compare', 'What’s the difference between the options?'], ['/plans.html#how-it-works', 'How does coaching start?'], ['/training-plans.html', 'What does a training week look like?'], ['/guides/running-coach-cost.html', 'Is a coach worth the money for me?'], ['/policies.html#pause', 'What if I need time off?'],
    ].map(([h, t]) => link(h, t)).join('')}</nav>
</div></section>`,
  };
}

/* ---------- Policies: wording carried over from the approved page ---------- */
function policies() {
  const sections = [['privacy', 'Privacy'], ['terms', 'Coaching terms'], ['cancellation', 'Cancelling'], ['refunds', 'Refunds'], ['pause', 'Pausing']];
  return {
    url: '/policies.html', file: 'policies.html',
    title: 'Terms, Privacy, Refunds and Pausing | Mason Watkins Athletics',
    description: 'Read the Mason Watkins Athletics coaching terms: monthly billing, refunds, cancelling or pausing with 3 days’ notice, and how your information is handled.',
    body: `<section class="top"><div class="wrap"><h1 class="display">Terms and policies</h1>
<p class="lead">Last updated December 23, 2026. Questions about any of this go to ${mail()}.</p></div></section>
<div class="wrap sec sec-tight reading"><article class="prose">
<h2 id="privacy">Privacy</h2>
<h3>What I collect</h3><ul><li><b>Contact details:</b> name, email, phone, preferred contact method and age.</li><li><b>Running history:</b> years running, race PRs, current mileage, recent long runs and training consistency.</li><li><b>Training and tracker data from the last 4–8 weeks:</b> the platform you use, a profile or export link, and mileage, workouts, paces, and heart rate or power if you use them.</li><li><b>Schedule and lifestyle:</b> job type, daily demands, sleep and the time you have to train.</li><li><b>Injury, health and goal notes:</b> injuries and niggles, problem areas, strength and mobility habits, fueling notes, and your goal race and target.</li></ul>
<h3>How it is used</h3><p>I use coaching details to build and adjust your plan and to communicate with you. If you buy a 16-week plan, I use the email from your checkout to send it to you and help if something goes wrong. I never sell your information or share it publicly.</p>
<h3>Who else handles it</h3><p>Only the services that make coaching work: Stripe for payments (your card details go to Stripe; I never see your full card number), Google for sending 16-week plans and hosting the sheet, the form service that delivers your intake answers to me, and the messaging apps you choose to use with me, such as email, Discord or WhatsApp.</p>
<h3>Website analytics</h3><p>If this site uses Google Analytics, it asks you first. If you decline, analytics doesn’t load. Names, emails and anything you type into a form are never sent to analytics.</p><p data-consent hidden><button class="btn btn-line" type="button">Change analytics choice</button></p>
<h3>How long it is kept</h3><p>Your coaching information is kept only while you are being coached. When you stop being coached, I delete your intake answers, training data and notes. The only exception is payment and billing records that Stripe holds and that I am required to keep for tax purposes.</p>
<h3>Your right to delete</h3><p>You can ask me to see, correct or delete your information at any time. Email ${mail()} with your request. I’ll confirm once it’s done.</p>
<h3>Athletes under 18</h3><p>A parent or guardian must agree before an athlete under 18 completes the intake form.</p>
<h2 id="terms">Coaching terms</h2>
<h3>Billing and renewal</h3><p>Full Coaching costs $79 per month (USD). 1:1 Premium costs $139 per month (USD).</p><p>Coaching is a month-to-month arrangement, with no joining or lock-in fees. Your plan renews automatically each month until you pause or cancel.</p><p id="fixed">Self-guided plans are sold separately as a one-time purchase. You get a 16-week plan in Google Sheets, delivered by email, for your own use. You need a free Google account. Plans are followed as written and are not changed after purchase. You can reach out by email with any questions. See ${link('/training-plans.html', 'all 16 plans')} and the ${link('#plan-refunds', 'plan refund terms')}.</p>
<h3>Starting your program</h3><p>After you sign up for monthly coaching, complete the athlete intake form. I’ll deliver your custom plan within 48 hours of receiving the completed form. We’ll review the plan on a kickoff call and agree on your training start date.</p>
<h3>Health and safety</h3><p>Running and exercise carry a risk of injury. Check with a doctor before starting any training program, especially if you have a medical condition or have been inactive.</p><p>Coaching provided here is not medical advice. Stop training and seek medical help if you feel pain, dizziness or anything that seems wrong.</p>
<h2 id="cancellation">Cancelling</h2><p>Coaching is month-to-month with no lock-in. To cancel, email ${mail()} <b>at least 3 days before your next billing date</b>.</p>
<h2 id="refunds">Refunds</h2><h3>Monthly coaching</h3><p>Refunds are handled case by case, at my discretion.</p><ul><li>If half of the billing month has already passed, a refund generally is not issued.</li><li>If a payment was made by accident, or you ask within a day or two of paying, a refund may be issued depending on the situation.</li></ul><p>To ask for a refund, email ${mail()} with your name, the date you paid and what happened.</p>
<h3 id="plan-refunds">16-week plans</h3><p>All sales of 16-week plans are final. If something went wrong, such as buying a plan by accident or paying twice, email ${mail()} with your name, the plan, the date you paid and what happened. I’ll look into it. Any refund is up to Mason Watkins Athletics, except where the law gives you the right to one.</p>
<h2 id="pause">Pausing</h2><p>Programs are flexible and can be paused if you need some time off.</p><ul><li>To pause coaching and billing, email ${mail()} <b>at least 3 days before your next billing date</b>.</li><li>Include a brief reason explaining the issue or situation, such as injury, illness, travel or a busy stretch at work, so I understand what is going on.</li></ul><p>When you are ready to start again, email me and we will pick your training back up.</p>
</article><aside><nav class="toc" aria-label="Policies on this page"><h2>On this page</h2>${sections.map(([id, t]) => link('#' + id, t)).join('')}</nav></aside></div>`,
  };
}

function notFound() {
  return {
    url: '/404.html', file: '404.html', noindex: true,
    title: 'Page not found | Mason Watkins Athletics',
    description: 'This page doesn’t exist. Find coaching, training plans and running guides.',
    body: `<section class="top top-tall"><div class="wrap"><h1 class="display">Wrong turn</h1><p class="lead">This page doesn’t exist, or it moved. One of these probably has what you need.</p>
<p class="actions"><a class="btn" href="/">Go to the home page</a><a class="btn btn-line" href="/training-plans.html">Training plans</a><a class="btn btn-line" href="/guides/">Running guides</a></p></div></section>`,
  };
}
