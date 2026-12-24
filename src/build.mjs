import { products } from './plan-shop.mjs';
// Generates every public page and the sitemap, then checks the result. Run: node src/build.mjs
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { SITE, TIERS, shell, article, crumbs, guideList, EMAIL } from './layout.mjs';
import { guides as drafts } from './guides.mjs';
import { pages } from './pages.mjs';
import { startPages } from './start.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const longDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

const guides = drafts.map((g) => ({ ...g, url: `/guides/${g.slug}.html`, minutes: Math.max(1, Math.round(words(g.body) / 220)) }));

function guidePage(g) {
  const toc = [];
  const body = g.body.replace(/<h2>(.*?)<\/h2>/g, (_, t) => { const id = slugify(t); toc.push([id, t]); return `<h2 id="${id}">${t}</h2>`; });
  const related = g.related.map((s) => { const r = guides.find((x) => x.slug === s); assert(r, `${g.slug}: unknown related guide ${s}`); return r; });
  const [title, text, button] = g.service;
  return {
    url: g.url, file: `guides/${g.slug}.html`, title: g.title, description: g.description, type: 'article',
    schema: [article(g), crumbs([['Home', '/'], ['Guides', '/guides/'], [g.h1, g.url]])],
    body: `<article class="guide">
<header class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/guides/">Guides</a></nav><h1>${g.h1}</h1>
<div class="byline"><div class="face"><img src="/assets/img/mason-watkins.webp" width="560" height="560" alt=""></div><p>By <a href="/about.html" rel="author">Mason Watkins</a>, running coach with a degree in Sports Coaching &amp; Exercise Science<br><time datetime="${g.published}">${longDate(g.published)}</time>${g.updated ? `, updated <time datetime="${g.updated}">${longDate(g.updated)}</time>` : ''}, ${g.minutes} min read</p></div></header>
<div class="wrap reading"><div class="prose">
${body}
<p class="note">This is general training information, not medical advice.</p></div>
<aside><nav class="toc" aria-label="In this guide"><h2>In this guide</h2>${toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>
<div class="aside-cta"><h2>${title}</h2><p>${text}</p>${button}</div></aside></div></article>
<section class="sec mist"><div class="wrap split-list"><h2>Read next</h2>${guideList(related)}</div></section>`,
  };
}

const all = [...pages(guides), ...startPages(), ...guides.map(guidePage)];
for (const p of all) {
  const out = join(root, p.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, shell(p));
}
const dates = Object.fromEntries(guides.map((g) => [g.url, g.updated || g.published]));
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE}${p.url}</loc>${dates[p.url] ? `<lastmod>${dates[p.url]}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);

/* ---------- Checks: a broken build fails here instead of on the live site ---------- */
const html = Object.fromEntries(all.map((p) => [p.url, readFileSync(join(root, p.file), 'utf8')]));
const ids = (h) => [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
for (const p of all) {
  const h = html[p.url];
  assert.equal((h.match(/<h1/g) || []).length, 1, `${p.url}: needs exactly one h1`);
  assert.equal(new Set(ids(h)).size, ids(h).length, `${p.url}: duplicate id`);
  assert(!/undefined|\[object|NaN|\$\{/.test(h), `${p.url}: template leak`);
  if (!p.noindex) assert(p.title.length <= 70 && p.description.length >= 110 && p.description.length <= 165, `${p.url}: title ${p.title.length}, description ${p.description.length}`);
  // Only explicitly approved URLs on each page. The fixed-plan preview launches with no sales.
  assert.deepEqual(h.match(/https:\/\/[a-z.]*stripe\.com[^"]*/g) || [], p.url === '/training-plans.html' ? products.map(p => p.buy).filter(Boolean) : TIERS.filter((t) => t.checkout === p.url).map((t) => t.pay), `${p.url}: unexpected Stripe link`);
  for (const [, href] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^https:/.test(href) || href === `mailto:${EMAIL}` || href.startsWith(`mailto:${EMAIL}?subject=`)) continue;
    const [path, hash] = href.split('#');
    const target = path || p.url;
    assert(html[target] || existsSync(join(root, target)), `${p.url}: broken link ${href}`);
    if (hash) assert(ids(html[target]).includes(hash), `${p.url}: missing anchor ${href}`);
  }
}
for (const key of ['title', 'description']) assert.equal(new Set(all.map((p) => p[key])).size, all.length, `duplicate ${key}`);
console.log(`Built and checked ${all.length} pages.`);
