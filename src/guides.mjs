// Every article on the site. To publish a new one, copy an entry, change the fields and run: node src/build.mjs
// The hub, sitemap, related links, contents list and structured data update themselves.
import { shiftWeek } from './layout.mjs';

const compare = '<a class="btn" href="/plans.html#compare" data-ev="guide_to_service" data-place="guide">Compare coaching</a>';

// Even-pace splits for a 3:00:00 marathon, worked out from the distance.
const clock = (s) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), Math.floor(s % 60)].map((n, i) => (i ? String(n).padStart(2, '0') : n)).join(':');
const splits = [['5K', 5], ['10K', 10], ['15K', 15], ['Halfway', 21.0975], ['30K', 30], ['35K', 35], ['40K', 40], ['Finish', 42.195]]
  .map(([n, km]) => `<tr><th scope="row">${n}</th><td>${clock(Math.round((10800 * km) / 42.195))}</td></tr>`).join('');

export const guides = [
  {
    slug: 'running-around-shift-work',
    topic: 'Training around work and life',
    h1: 'How to fit marathon training around shift work',
    title: 'Marathon Training Around Shift Work | Mason Watkins Athletics',
    description: 'What to do when a shift runs late in marathon training: which session to keep, which to drop and why. See one week before and after, with a note to send.',
    card: 'A late Thursday, one week rewritten, and how to decide which session survives.',
    published: '2026-12-22',
    related: ['sub-3-marathon', 'running-coach-cost'],
    service: ['When your week keeps changing', 'On monthly coaching you send me a message like the one in this guide, and I rework the week with you.', compare],
    body: `<p>A missed Thursday workout leaves a tempting gap on Saturday. Before filling it, look at Sunday. If your most important session is a long run, moving the workout could turn two well-spaced efforts into back-to-back demands.</p>
<h2>One shift, two versions of the week</h2>
<p>This example follows a made-up marathon runner with four running days. Sunday is the only day with enough time for the long run.</p>
${shiftWeek()}
<p>The revised week has one fewer workout. That is a deliberate choice. Saturday stays free so the runner can assess how the shift affected recovery. If Friday still feels unusually demanding, the Sunday plan deserves another look too.</p>
<h2>What if the workout matters more?</h2>
<p>Consider a half marathon runner whose biggest question is how a sustained race effort feels. If Sunday is flexible and the athlete has recovered, Sunday itself could become a shorter session with controlled effort. The long run comes out. The runner gets a useful rehearsal without trying to recover every missing mile.</p>
<h2>What to send your coach</h2>
<blockquote>Thursday ran three hours late. Friday is open for 30 minutes. My legs feel heavy after work, but Sunday morning is still clear. Which session should I keep?</blockquote>
<p>That message covers three things: what changed, how it felt and the time still available. Add the date of your next shift if it affects the following week. A coach can then explain which goal the revised week serves.</p>
<p>No coach? Ask yourself the same question. Name the session this week was built around, protect it, and let the rest bend.</p>
<p>To see what each session asks of you, look at the <a href="/training-plans.html#preview-half">half marathon sample week</a> or read <a href="/guides/threshold-running.html">how a threshold run should feel</a>.</p>`,
  },
  {
    slug: 'sub-3-marathon',
    topic: 'Race goals',
    h1: 'Sub-3 marathon training: Are you ready for 16 weeks?',
    title: 'Sub-3 Marathon Training: Are You Ready? | Mason Watkins Athletics',
    description: 'Before you start a 16-week sub-3 marathon build, check your goal pace, last four weeks, long-run days and work conflicts with a printable readiness review.',
    card: 'The pace math, two runners with the same 3:10, and a readiness review you can print.',
    published: '2026-12-22',
    related: ['threshold-running', 'running-around-shift-work'],
    service: ['See what a marathon week asks', 'Read a full sample week at beginner, intermediate and advanced level before you pick a start date.', '<a class="btn" href="/training-plans.html#preview-marathon" data-ev="guide_to_service" data-place="guide">Preview a marathon week</a>'],
    body: `<p>Three hours over 42.195 km works out to about <strong>4:16 per kilometer or 6:52 per mile</strong>, rounded. To break three hours, your actual average must beat the three-hour boundary. A 1:30 halfway split leaves exactly 90 minutes for the second half just to finish in three.</p>
<table class="mini"><caption>Even splits for exactly 3:00:00. You need to be a little quicker than these.</caption><tbody>${splits}</tbody></table>
<h2>Start with the week you can repeat</h2>
<p>Pull up the last month of training. Compare the days you actually ran with the first few weeks of the plan. Check where the long run falls and what the following day looks like. Your best week can hide a mismatch that shows up clearly across four ordinary weeks.</p>
<h2>Two runners with the same 3:10 finish</h2>
<p>These two are hypothetical. The first runner has kept a steady schedule. Their last race started well ahead of planned pace and slowed sharply after halfway. They can review early splits and rehearse a more controlled opening. A faster goal still needs support from recent training.</p>
<p>The second runner ran evenly, but a new rotation at work has removed two training mornings. Their first decision is whether a long run and recovery time still fit the week. The same finishing time points to a different planning problem.</p>
<h2>Print your readiness review</h2>
<div class="sheet"><p>Recent race, date, course and splits</p><p>Days run in each of the last four weeks</p><p>Longest recent run and how the next day felt</p><p>Available long-run days and work conflicts</p><p>What limited the last attempt? What has changed?</p><p>Which part of the sample week would need to move?</p></div>
<p class="print"><button class="btn btn-line" type="button" data-print>Print the review</button></p>
<h2>Reading your answers</h2>
<p>If the gap is a single calendar conflict, compare it with the <a href="/guides/running-around-shift-work.html">revised week example</a>. If the schedule repeatedly asks for more than you can sustain, reconsider the starting point or the race date before committing. No single race time guarantees readiness.</p>
<p>My sample week shows the format of a 16-week plan. It isn’t a dedicated sub-three program. If you want ongoing decisions made with you, <a href="/plans.html#compare">compare monthly coaching</a>.</p>`,
  },
  {
    slug: 'threshold-running',
    topic: 'Understanding your workouts',
    h1: 'How should a threshold run feel?',
    title: 'How Should a Threshold Run Feel? | Mason Watkins Athletics',
    description: 'Threshold running should feel like a controlled 7 out of 10. Learn how it differs from tempo, how intervals change it and what to do when pace and effort disagree.',
    card: 'What a 7 out of 10 means, tempo against intervals, and when to let the pace go.',
    published: '2026-12-22',
    related: ['sub-3-marathon', 'running-around-shift-work'],
    service: ['See threshold inside a full week', 'Every sample week shows where the threshold session sits and what surrounds it.', '<a class="btn" href="/training-plans.html#sample" data-ev="guide_to_service" data-place="guide">See sample weeks</a>'],
    body: `<p>Think of a controlled effort around seven out of ten. You can get a few words out between breaths. The last repetition should still look like running you could repeat. If you’re sprinting to hit a number, ease back.</p>
<h2>What does the pace estimate tell you?</h2>
<p>A recent race can help set an initial pace range. A watch estimate or an effort score cannot tell you your blood lactate concentration. Even laboratory methods use different definitions of threshold. For background, see <a href="https://pubmed.ncbi.nlm.nih.gov/19453206/">Faude, Kindermann and Meyer’s review of lactate threshold concepts</a>.</p>
<h2>Threshold run or tempo run?</h2>
<p>“Tempo” can describe a range of sustained efforts. Read the session instructions before assuming a pace. A steady tempo may feel easier than a threshold repetition. Marathon effort also has its own purpose, so don’t automatically use goal marathon pace for threshold work.</p>
<h2>Continuous or in intervals?</h2>
<p>Here are two sessions with the same 20 minutes of work.</p>
<figure class="effort"><div aria-hidden="true"><i style="flex:20"></i></div><figcaption><b>20 minutes continuous.</b> You settle into a rhythm and hold it.</figcaption>
<div aria-hidden="true"><i style="flex:5"></i><s style="flex:1.2"></s><i style="flex:5"></i><s style="flex:1.2"></s><i style="flex:5"></i><s style="flex:1.2"></s><i style="flex:5"></i></div><figcaption><b>Four times 5 minutes</b> with easy jogging between. You get three chances to reassess.</figcaption></figure>
<p>The breaks change the demand even when the total work time matches. These are illustrations, not a prescription to add both sessions.</p>
<h2>When pace and effort disagree</h2>
<p>On a hot afternoon, an old target pace can feel much harder than expected. Compare the effort and control of the opening minutes with the final minutes. If the effort keeps climbing, let the pace change. Tell your coach what happened before treating one slower day as a change in fitness.</p>
<h2>What to write down after the session</h2>
<div class="sheet"><p>Route, weather and intended effort</p><p>First versus last repetition, pace and effort</p><p>What changed? What would you ask before repeating it?</p></div>
<p>If work got in the way of the session altogether, see how a <a href="/guides/running-around-shift-work.html">late shift can change a workout</a>.</p>`,
  },
  {
    slug: 'running-coach-cost',
    topic: 'Choosing a coach',
    h1: 'How much does an online running coach cost?',
    title: 'How Much Does an Online Running Coach Cost? | Mason Watkins',
    description: 'Published prices for online running coaches, checked December 2026: about $100 to $325 a month for 1:1 coaching. Compare that with apps, fixed plans and my rates.',
    card: 'Published prices from other coaches, what mine include, and when not to pay for one.',
    published: '2026-12-22',
    related: ['running-around-shift-work', 'threshold-running'],
    service: ['See exactly what each option includes', 'Both of my monthly options and the fixed plan, line by line.', compare],
    body: `<p>Most one-to-one online coaching I found publishes a price between about <strong>$100 and $325 a month</strong>. My coaching costs $59.99 or $89.99 a month. Apps and fixed plans usually cost less, because a person isn’t reviewing your week.</p>
<table class="mini"><caption>Prices published on each site, checked December 22, 2026 (USD). They can change, so confirm before you buy.</caption><thead><tr><th scope="col">Service</th><th scope="col">Price</th></tr></thead><tbody>
<tr><th scope="row"><a href="https://www.runfitcoach.com/">RunFitCoach</a></th><td>$159 or $199 a month, first two months committed</td></tr>
<tr><th scope="row"><a href="https://www.elevateyourrunning.com/coaching">Elevate Your Running</a></th><td>$175 to $325 a month</td></tr>
<tr><th scope="row"><a href="https://www.kathy-butler.com/online-running-coach.html">Kathy Butler</a></th><td>From $155 a month</td></tr>
<tr><th scope="row"><a href="https://knightonruns.com/1-on-1-online-running-coaching/">Knighton Runs</a></th><td>$300 a month</td></tr>
<tr><th scope="row"><a href="https://teamrunrun.com/">Team RunRun</a>, many coaches</th><td>From $45 a month. Coaches set their own prices</td></tr>
<tr><th scope="row"><a href="https://www.strava.com/pricing">Strava with Runna</a>, app only</th><td>$149.99 a year</td></tr>
<tr><th scope="row">Mason Watkins Athletics</th><td>$59.99 or $89.99 a month</td></tr></tbody></table>
<h2>What are you paying for?</h2>
<p>Mostly time and attention. When you compare coaches, check how often someone looks at your training, how often you talk, what can change after a missed workout, and whether you’re committed to a minimum term. A higher price can mean more contact or more experience. It isn’t proof of either, so ask.</p>
<h2>What would three months with me cost?</h2>
<p>For three full months, Full Coaching totals <strong>$179.97</strong> and 1:1 Premium totals <strong>$269.97</strong>. That’s a $90 difference over the same period. Billing is monthly, so you don’t need to commit to three months.</p>
<p>Full Coaching includes a monthly video call and weekly check-ins. It suits a runner who can explain what changed in a written update. If talking through your week helps you make decisions, compare that monthly call with Premium’s weekly calls, WhatsApp access and form and gear feedback. Messaging access doesn’t guarantee an immediate reply.</p>
<h2>When a fixed plan makes more sense</h2>
<p>Imagine you know your race date, can protect four running days and already know how to move a session when a meeting runs late. A <a href="/training-plans.html">16-week schedule</a> may give you enough structure. It’s a one-time purchase. You can ask questions about the workouts, but the schedule stays as written.</p>
<h2>When an app is enough</h2>
<p>When comparing an app with coaching, check who looks at your notes, what can change after a missed workout and whether you can ask why. If automatic scheduling already solves your main problem, you may have little reason to pay more.</p>
<h2>Is a running coach worth it for you?</h2>
<ul><li>Think about the last two weeks. Did you need a workout to follow, or help deciding which workout to skip?</li><li>Would a written check-in have resolved that question, or would you have preferred to talk it through?</li><li>Can you sustain the monthly cost through the part of your season when you want support?</li></ul>
<p>Try the <a href="/guides/running-around-shift-work.html">shift-work example</a> and compare what you would do on your own. If you’d have made the same call, you may not need me yet. Read the <a href="/policies.html#terms">coaching terms</a> before choosing.</p>`,
  },
];
