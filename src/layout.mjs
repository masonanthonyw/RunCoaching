// Shared page shell and components. Every public page is generated from here.
export const SITE = 'https://masonwatkinsathletics.com';
export const EMAIL = 'masonwatkinsathletics@gmail.com';
export const mail = (text = EMAIL) => `<a href="mailto:${EMAIL}" data-ev="email_click">${text}</a>`;
const ORG = `${SITE}/#organization`;
const MASON = `${SITE}/#mason-watkins`;

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

const NAV = [
  ['/plans.html', 'Coaching'],
  ['/training-plans.html', 'Training plans'],
  ['/about.html', 'About'],
  ['/results.html', 'Results'],
  ['/guides/', 'Guides'],
  ['/contact.html', 'Contact'],
];

const navLinks = (url) => NAV.map(([href, label]) => {
  const here = href === url ? ' aria-current="page"' : href === '/guides/' && url.startsWith(href) ? ' aria-current="true"' : '';
  return `<a href="${href}"${here}>${label}</a>`;
}).join('\n') + '\n<a class="btn btn-small" href="/plans.html" data-ev="compare_coaching" data-place="header">Compare coaching</a>';

const header = (url) => `<a class="skip" href="#main">Skip to content</a>
<header class="head"><div class="wrap">
<a class="logo" href="/"><img src="/assets/img/logo-horizontal-light.svg" width="631" height="97" alt="Mason Watkins Athletics home"></a>
<nav class="nav-wide" aria-label="Main">${navLinks(url)}</nav>
<details class="nav-small"><summary>Menu</summary><nav aria-label="Main menu">${navLinks(url)}</nav></details>
</div></header>`;

const footer = `<footer class="foot"><div class="wrap">
<p class="foot-line display">Run faster. Train smarter. Race harder.</p>
<div class="foot-cols">
<div><img src="/assets/img/logo-horizontal-dark.svg" width="631" height="97" alt="Mason Watkins Athletics" loading="lazy"><p>Online running coaching and 16-week training plans, 5K to marathon.</p><p data-social hidden></p></div>
<nav aria-label="Coaching"><h2>Coaching</h2><a href="/plans.html">Coaching and pricing</a><a href="/training-plans.html">Training plans</a><a href="/plans.html#how-it-works">How it starts</a><a href="/results.html">Athlete reviews</a></nav>
<nav aria-label="Guides"><h2>Guides</h2><a href="/guides/running-coach-cost.html">What a coach costs</a><a href="/guides/running-around-shift-work.html">Training around shifts</a><a href="/guides/sub-3-marathon.html">Sub-3 readiness</a><a href="/guides/threshold-running.html">Threshold effort</a></nav>
<nav aria-label="Company"><h2>Company</h2><a href="/about.html">About Mason</a><a href="/contact.html">Contact</a>${mail()}<a href="/policies.html#privacy">Privacy</a><a href="/policies.html">Terms and policies</a></nav>
</div>
<p class="foot-legal">© 2026 Mason Watkins Athletics</p>
</div></footer>`;

const identity = [
  { '@type': 'Organization', '@id': ORG, name: 'Mason Watkins Athletics', url: `${SITE}/`, logo: `${SITE}/assets/img/icon.png`, description: 'Online running coaching and 16-week training plans from 5K to marathon.', email: EMAIL, founder: { '@id': MASON } },
  { '@type': 'Person', '@id': MASON, name: 'Mason Watkins', jobTitle: 'Running coach', url: `${SITE}/about.html`, image: `${SITE}/assets/img/mason-watkins.webp`, worksFor: { '@id': ORG }, knowsAbout: ['Distance running', 'Marathon training', 'Threshold training', 'Strength training for runners'] },
];

const faqSchema = (url, faq) => ({
  '@type': 'FAQPage', '@id': `${SITE}${url}#faq`,
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
});

const service = (id, name, price) => ({
  '@type': 'Service', '@id': `${SITE}/plans.html#${id}`, name, serviceType: 'Online running coaching', url: `${SITE}/plans.html#${id}`, provider: { '@id': ORG },
  offers: { '@type': 'Offer', price, priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } } },
});
// Every monthly option: prices, features and Stripe links live here only. A new price needs a new Stripe link.
export const TIERS = [
  {
    id: 'full-coaching', tier: 'full', name: 'Full Coaching', price: 79, checkout: '/checkout-full.html', pay: 'https://buy.stripe.com/5kQ9AL1Wj20Jde619X4F205',
    who: 'For runners who can put their week into a written check-in.',
    features: ['Custom plan on your Final Surge calendar', 'Weekly check-in and plan adjustments', 'Monthly video call', '24/7 Discord access for questions (reply times vary)', 'Strength and mobility routines', 'Race-day strategy'],
  },
  {
    id: 'premium-coaching', tier: 'premium', name: '1:1 Premium', price: 139, checkout: '/checkout-premium.html', pay: 'https://buy.stripe.com/9B628jcAX0WF1vobOB4F206',
    who: 'For runners who want to talk it through every week.',
    features: ['Everything in Full Coaching', 'Weekly video call', 'Direct access to me on WhatsApp', 'Run form and gear feedback'],
  },
];
export const SERVICES = TIERS.map((t) => service(t.id, t.name, t.price.toFixed(2)));

export const crumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })),
});

export const article = (g) => ({
  '@type': 'Article', '@id': `${SITE}${g.url}#article`, headline: g.h1, description: g.description, image: `${SITE}/assets/img/og.png`,
  datePublished: g.published, dateModified: g.updated || g.published, mainEntityOfPage: SITE + g.url, author: { '@id': MASON }, publisher: { '@id': ORG },
});

export function shell(p) {
  const graph = [...identity, ...(p.schema || []), ...(p.faq ? [faqSchema(p.url, p.faq)] : [])];
  const social = p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${p.url}">
<meta property="og:site_name" content="Mason Watkins Athletics">
<meta property="og:type" content="${p.type || 'website'}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${SITE}${p.url}">
<meta property="og:image" content="${SITE}/assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Coach Mason Watkins beside the words: Your week first. Then the plan.">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
  return `<!doctype html>
<!-- Generated by src/build.mjs. Edit the files in src/, not this one. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${social}
<link rel="icon" href="/assets/img/logo-mark-light.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/icon.png">
<script>document.documentElement.className = 'js'</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&amp;family=Barlow:wght@400;500;700&amp;display=swap">
<link rel="stylesheet" href="/assets/css/main.css">
<script src="/assets/js/config.js" defer></script>
<script src="/assets/js/analytics.js" defer></script>
<script src="/assets/js/main.js" defer></script>${p.script ? `\n<script src="${p.script}" defer></script>` : ''}
</head>
<body>
${header(p.url)}
<main id="main">
${p.body}
</main>
${footer}
</body>
</html>
`;
}

/* ---------- Components ---------- */

export const faqList = (faq) => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}</div>`;

export const cta = (title, text, links) => `<section class="sec cta"><div class="wrap"><div><h2>${title}</h2><p>${text}</p></div><p class="actions">${links}</p></div></section>`;

const TICK = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5 11-12" fill="none" stroke="currentColor" stroke-width="3"/></svg>';
export const ticks = (items) => `<ul class="ticks">${items.map((i) => `<li>${TICK}<span>${i}</span></li>`).join('')}</ul>`;

export const offers = (place) => `<div class="offers">
${TIERS.map((t) => `<article id="${t.id}"${t.tier === 'premium' ? ' class="is-premium"' : ''}><h3>${t.name}</h3><p class="price"><b class="display">$${t.price}</b> a month (USD)</p>
<p>${t.who}</p>
${ticks(t.features)}
<a class="btn${t.tier === 'premium' ? '' : ' btn-line'}" href="${t.checkout}" data-ev="select_offer" data-tier="${t.tier}" data-place="${place}">Start ${t.name}</a></article>`).join('\n')}
<article class="is-fixed"><div><h3>16-week training plan</h3><p>Happy to manage your own week? Buy a fixed schedule once and follow it as written. Beginner, intermediate and advanced, 5K to marathon. Prices vary by plan. <span data-store-soon>The store isn’t open yet, but you can read the sample weeks now.</span></p></div>
<a class="btn btn-line" href="/training-plans.html" data-ev="select_offer" data-tier="fixed" data-place="${place}">See sample weeks</a></article>
</div>`;

const WEEK = [
  ['Mon', ['off', 'Off'], ['off', 'Off']],
  ['Tue', ['easy', 'Easy run'], ['easy', 'Easy run']],
  ['Wed', ['off', 'Off'], ['off', 'Off']],
  ['Thu', ['hard', 'Threshold workout'], ['shift', 'Double shift']],
  ['Fri', ['easy', 'Easy run'], ['maybe', 'Easy, if recovered']],
  ['Sat', ['off', 'Off'], ['off', 'Off']],
  ['Sun', ['long', 'Long run'], ['long', 'Long run, if ready']],
];
const weekRow = (label, i) => `<tr role="row"><th role="rowheader" scope="row">${label}</th>${WEEK.map((d) => `<td role="cell" class="s-${d[i][0]}">${d[i][1]}</td>`).join('')}</tr>`;
// The explicit roles keep table semantics when CSS turns the rows into columns on phones.
export const shiftWeek = () => `<div class="week-box"><table class="week" role="table"><caption>Example marathon week, before and after a late Thursday</caption>
<thead role="rowgroup"><tr role="row"><td role="cell"></td>${WEEK.map((d) => `<th role="columnheader" scope="col">${d[0]}</th>`).join('')}</tr></thead>
<tbody role="rowgroup">${weekRow('As planned', 1)}${weekRow('After the shift', 2)}</tbody></table></div>`;

export const track = () => `<div class="lap" data-lap>
<svg viewBox="0 0 600 330" role="img" aria-label="A 400 meter track with a red dot running 4:13 mile pace and a white dot running 7:30 mile pace">
<g fill="none" stroke="#fff"><rect x="17.5" y="17.5" width="565" height="295" rx="147.5" opacity=".6"/>${[142.4, 137.3, 132.2, 127, 121.9].map((r) => `<rect x="${(165 - r).toFixed(1)}" y="${(165 - r).toFixed(1)}" width="${(270 + 2 * r).toFixed(1)}" height="${2 * r}" rx="${r}" opacity=".25"/>`).join('')}<rect x="48.2" y="48.2" width="503.6" height="233.6" rx="116.8" stroke-width="2.5"/></g>
<path d="M435 281.8v30.7" stroke="#F2263B" stroke-width="5"/>
<g class="lap-text" text-anchor="middle"><text x="300" y="128">4:13 pace</text><text class="lap-time" x="300" y="164" data-out="race">1:02.9</text><text x="300" y="200">7:30 pace</text><text class="lap-time" x="300" y="236" data-out="easy">1:51.8</text></g>
<circle data-dot="easy" cx="435" cy="296" r="8" fill="#fff"/><circle data-dot="race" cx="435" cy="284.4" r="8" fill="#F2263B" stroke="#fff" stroke-width="2"/>
</svg>
<button class="btn btn-light" type="button" hidden>Run the lap</button></div>`;

export const guideRow = (g) => `<li><a href="${g.url}"><h3>${g.h1}</h3><p>${g.card}</p><span>${g.minutes} min read</span></a></li>`;
export const guideList = (gs) => `<ul class="guides">${gs.map(guideRow).join('\n')}</ul>`;
