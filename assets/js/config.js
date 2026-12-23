/* Site settings. Fill these in on GitHub (open this file, click the pencil, edit, commit).
   Leave a value as '' until you have it: the site keeps working with placeholders. */
window.SITE_CONFIG = {
  email: 'masonwatkinsathletics@gmail.com',                      // public contact email
  finalSurgeUrl: '',              // your Final Surge store (Training Plans "Buy" buttons)
  fullCoachingPaymentLink: 'https://buy.stripe.com/5kQ9AL1Wj20Jde619X4F205',    // Stripe Payment Link for Full Coaching, $79/month
  premiumPaymentLink: 'https://buy.stripe.com/9B628jcAX0WF1vobOB4F206',         // Stripe Payment Link for 1:1 Premium, $139/month
  inquiryFormEndpoint: '',        // Formspree or Web3Forms URL for the Contact page form
  intakeFormEndpoint: '/',         // where Athlete Intake answers are sent ('/' = Netlify Forms)
  stripeCheckoutUrl: '',          // "Complete checkout" button on the locked intake page (empty = Coaching plans page)
  paymentVerifyEndpoint: '/.netlify/functions/verify-payment',      // your server function that confirms a Stripe checkout is paid (see README)
  intakeTestMode: false,          // TEST ONLY: shows "Preview unlocked form". Set to false before launch.
  instagramUrl: '',
  stravaUrl: '',
  videoUrl: ''                    // YouTube or Facebook page
};
