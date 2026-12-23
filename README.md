# Mason Watkins Athletics website

**STATUS: DEFERRED (Owner: Mason)** — all Stripe, checkout, verification, shared configuration and intake dependencies below. Preserve the historical instructions for Mason only. The legacy GitHub Pages host is superseded by https://masonwatkinsathletics.com/. Do not run setup steps as part of public site work.

Online run coaching site. GitHub Pages serves plain HTML, CSS and JavaScript from the root of main. A small script in `src/` writes the public pages, so shared parts such as the menu and prices are edited once. Keep private notes and reports outside this repository.

## Change the site

1. Edit the text in `src/`. Don't edit the public `.html` files, because the next build overwrites them.
2. Run `node src/build.mjs` (needs Node, nothing to install). It rebuilds every public page and the sitemap, then stops with a message if a link, title or heading is broken.
3. Look at the pages, then commit `src/` and the rebuilt files together.

| To change | Edit |
|---|---|
| Page text, FAQs, testimonials, policies | `src/pages.mjs` |
| Articles | `src/guides.mjs` |
| Menu, footer, prices, coaching options, business details for search engines | `src/layout.mjs` |
| Sample training weeks | `src/plan-data.mjs` |
| Look and layout | `assets/css/main.css` |
| Menu, plan picker, inquiry form and lap | `assets/js/main.js` |

### Publish an article

Copy an entry in `src/guides.mjs`, change every field, set `published` to the real date and run the build. The guides page, sitemap, contents list, related links and structured data update themselves. When you revise an article later, add `updated: 'YYYY-MM-DD'`.

### Turn on analytics

Google Analytics 4 is off. Paste the Measurement ID into `GA4_ID` at the top of `assets/js/analytics.js`. Visitors are then asked first, and nothing loads unless they accept. Don't also add Google Tag Manager, or visits count twice.

## Put it online with GitHub Pages

1. In this repo, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. Verify the Pages deployment and the custom domain https://masonwatkinsathletics.com/.

GitHub Pages needs the repo to be public on a free account. A custom domain can be added on the same Settings page.

## Fill in your settings: `assets/js/config.js`

All links, emails and form connections live in this one file. Open it on GitHub, click the pencil, edit, and commit. Public inquiries, store and social links stay inactive until configured.

| Setting | What it does |
|---|---|
| `email` | Public contact link and policy email |
| `finalSurgeUrl` | "Buy on Final Surge" buttons |
| `fullCoachingPaymentLink`, `premiumPaymentLink` | The "Pay and start coaching" buttons (Stripe Payment Links) |
| `inquiryFormEndpoint` | Where the Contact form sends (a Formspree form URL works as-is) |
| `intakeFormEndpoint` | Where Athlete Intake answers are sent |
| `stripeCheckoutUrl` | "Complete checkout" button on the locked intake page |
| `paymentVerifyEndpoint` | Your server check that a Stripe payment went through (below) |
| `intakeTestMode` | **Test only.** Shows "Preview unlocked form". Set to `false` before launch |
| `instagramUrl`, `stravaUrl`, `videoUrl` | Social buttons on the Results page |

### Forms (Formspree)

Create a form at formspree.io, copy its endpoint (`https://formspree.io/f/...`), and paste it into `inquiryFormEndpoint` (and a second form into `intakeFormEndpoint`). The public inquiry form stays hidden until connected.

### Stripe and the locked intake form

**STATUS: DEFERRED (Owner: Mason)**

1. Create Payment Links for Full Coaching ($59.99/month) and 1:1 Premium ($89.99/month) and paste them into `config.js`.
2. In each Payment Link, set the after-payment redirect to
   `https://masonanthonyw.github.io/RunCoaching/intake.html?session_id={CHECKOUT_SESSION_ID}`
3. Host a small server function (Netlify, Vercel or Cloudflare; GitHub Pages cannot run server code). It looks the session up with your Stripe **secret** key and answers `{"paid": true}` only when `payment_status` is `"paid"`. Put its URL in `paymentVerifyEndpoint`. Example (Netlify, Node):

   ```js
   const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
   exports.handler = async (event) => {
     const headers = { 'Access-Control-Allow-Origin': 'https://masonanthonyw.github.io', 'Content-Type': 'application/json' };
     try {
       const s = await stripe.checkout.sessions.retrieve(event.queryStringParameters.session_id);
       return { statusCode: 200, headers, body: JSON.stringify({ paid: s.payment_status === 'paid' }) };
     } catch (e) {
       return { statusCode: 200, headers, body: JSON.stringify({ paid: false }) };
     }
   };
   ```

4. Set `intakeTestMode: false`.

Never put a Stripe secret key in this repo: it is public. Hiding the form in the browser is not security on its own, so the server that receives intake answers should check the `session_id` sent with them too.

## Payment and intake pages

`checkout-premium.html`, `checkout-full.html` and `intake.html` are not part of the build. They still use `assets/css/site.css`, `layout.js` and `dc-lite.js`, so keep those files.

- Confirm cancellation timing and the 48-hour plan promise before release.
- The public email is set twice: `EMAIL` in `src/layout.mjs` for public pages, and `email` in `assets/js/config.js` for checkout and intake.
- Add the inquiry endpoint, store and verified social profiles before promoting the site.
