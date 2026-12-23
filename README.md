# Mason Watkins Athletics website

Online run coaching site. Netlify serves plain HTML, CSS and JavaScript from the root of main, and publishes every push. A small script in `src/` writes every page, so shared parts such as the menu and prices are edited once. Keep private notes and reports outside this repository.

## Change the site

1. Edit the text in `src/`. Don't edit the public `.html` files, because the next build overwrites them.
2. Run `node src/build.mjs` (needs Node, nothing to install). It rebuilds every public page and the sitemap, then stops with a message if a link, title or heading is broken.
3. Look at the pages, then commit `src/` and the rebuilt files together.

| To change | Edit |
|---|---|
| Page text, FAQs, testimonials, policies | `src/pages.mjs` |
| Articles | `src/guides.mjs` |
| Menu, footer, contact email, business details for search engines | `src/layout.mjs` |
| Coaching prices, features and Stripe links | `TIERS` in `src/layout.mjs`, plus the price mentions in `src/pages.mjs` and `src/guides.mjs` |
| Checkout pages and intake questions | `src/start.mjs` |
| Sample training weeks | `src/plan-data.mjs` |
| Look and layout | `assets/css/main.css` |
| Menu, plan picker, inquiry form and lap | `assets/js/main.js` |
| Payment check and intake form behaviour | `assets/js/intake.js` |

### Publish an article

Copy an entry in `src/guides.mjs`, change every field, set `published` to the real date and run the build. The guides page, sitemap, contents list, related links and structured data update themselves. When you revise an article later, add `updated: 'YYYY-MM-DD'`.

### Turn on analytics

Google Analytics 4 is off. Paste the Measurement ID into `GA4_ID` at the top of `assets/js/analytics.js`. Visitors are then asked first, and nothing loads unless they accept. Don't also add Google Tag Manager, or visits count twice.

## Fill in your settings: `assets/js/config.js`

The store, inquiry form and social links live in this file. Open it on GitHub, click the pencil, edit, and commit. Public inquiries, store and social links stay inactive until configured.

| Setting | What it does |
|---|---|
| `finalSurgeUrl` | "Buy on Final Surge" buttons |
| `inquiryFormEndpoint` | Where the Contact form sends (a Formspree form URL works as-is) |
| `instagramUrl`, `stravaUrl` | Social links in the footer |

### Forms (Formspree)

Contact form: create one at formspree.io and paste its endpoint into `inquiryFormEndpoint`. It stays hidden until connected. Intake form: answers go to Netlify Forms. Form detection must be on in Netlify, and answers marked as spam send no email, so check the spam list if a paid client says they submitted.

### Stripe and the locked intake form

1. Each coaching option has one Stripe Payment Link, set as `pay` in `TIERS`. A Stripe price can't be edited, so a new price needs a new price and link in Stripe. Turn the old link off.
2. In each Payment Link, set the after-payment redirect to
   `https://masonwatkinsathletics.com/intake.html?session_id={CHECKOUT_SESSION_ID}`. Keep Managed Payments off: it excludes live coaching and adds 3.5%.
3. `netlify/functions/verify-payment.mjs` looks the session up in Stripe and answers `{"paid": true}` only when `payment_status` is `"paid"`. It needs `STRIPE_SECRET_KEY` in Netlify's environment variables: use a restricted key that can only read Checkout Sessions. Test it with `node --test src/*.test.mjs`.
4. The build stops if a page holds a Stripe link that isn't its own.

Never put a Stripe secret key in this repo: it is public. Hiding the form in the browser is not security on its own, so the server that receives intake answers should check the `session_id` sent with them too.

## Still open

- Add the inquiry endpoint, store and verified social profiles before promoting the site.
