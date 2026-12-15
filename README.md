# Mason Watkins Athletics website

Online run coaching site: plain HTML, CSS and JavaScript, no build step. Every file here is the live site.

| Page | File |
|---|---|
| Home (400m track hero) | `index.html` |
| Coaching plans | `plans.html` |
| Training plans (interactive sample weeks) | `training-plans.html` |
| About | `about.html` |
| Results & social (testimonials carousel) | `results.html` |
| Contact (inquiry form) | `contact.html` |
| Terms & policies (privacy, terms, refunds, pausing) | `policies.html` |
| Checkout pages | `checkout-premium.html`, `checkout-full.html` |
| Athlete intake (locked until paid) | `intake.html` |

## Put it online with GitHub Pages

1. In this repo, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute the site is live at `https://masonanthonyw.github.io/RunCoaching/`.

GitHub Pages needs the repo to be public on a free account. A custom domain can be added on the same Settings page.

## Fill in your settings: `assets/js/config.js`

All links, emails and form connections live in this one file. Open it on GitHub, click the pencil, edit, and commit. Until a value is filled in, the site keeps working with placeholders.

| Setting | What it does |
|---|---|
| `email` | Fills in every `[YOUR EMAIL]` and "Email me" link |
| `finalSurgeUrl` | "Buy on Final Surge" buttons |
| `fullCoachingPaymentLink`, `premiumPaymentLink` | The "Pay and start coaching" buttons (Stripe Payment Links) |
| `inquiryFormEndpoint` | Where the Contact form sends (a Formspree form URL works as-is) |
| `intakeFormEndpoint` | Where Athlete Intake answers are sent |
| `stripeCheckoutUrl` | "Complete checkout" button on the locked intake page |
| `paymentVerifyEndpoint` | Your server check that a Stripe payment went through (below) |
| `intakeTestMode` | **Test only.** Shows "Preview unlocked form". Set to `false` before launch |
| `instagramUrl`, `stravaUrl`, `videoUrl` | Social buttons on the Results page |

### Forms (Formspree)

Create a form at formspree.io, copy its endpoint (`https://formspree.io/f/...`), and paste it into `inquiryFormEndpoint` (and a second form into `intakeFormEndpoint`). Until then, the forms show a "nothing was sent" note after submitting.

### Stripe and the locked intake form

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

## Where to edit content

- **Testimonials:** the `testimonials` list at the top of `assets/js/reviews.js`
- **Navigation, footer and plan cards:** `assets/js/layout.js` (shared by every page)
- **Sample training weeks:** `assets/js/training-plans.js`
- **Intake questions and rules:** `intake.html` and `assets/js/intake.js`
- **Policies:** `policies.html`. The cancellation notice still says `[Confirm the notice you need…]`
- **Still placeholders:** social handles and the "Latest posts" boxes in `results.html`

## How the interactive parts work

`assets/js/dc-lite.js` is a small script that renders each `<template data-dc="...">` with its matching file in `assets/js/` and updates the page in place as you use it. Fonts load from Google Fonts. Intake and checkout pages are hidden from search engines.
