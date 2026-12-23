/* Opens the intake form once Stripe confirms the checkout was paid, then sends the answers to Netlify Forms. */
(function () {
  'use strict';
  const KEY = 'mwaIntakeSession';
  const $ = (s, r = document) => r.querySelector(s);
  const form = $('form[name=intake]'), button = $('button', form), status = $('.form-status', form);
  const say = (title, lead) => { $('[data-title]').textContent = title; $('[data-lead]').textContent = lead; };

  /* Payment check. The session id comes from Stripe's redirect, or from an earlier visit in this browser. */
  let id = new URLSearchParams(location.search).get('session_id');
  try { id = id || localStorage.getItem(KEY); } catch { /* storage blocked: the link from Stripe still works */ }

  async function unlock() {
    const locked = [$('[data-title]').textContent, $('[data-lead]').textContent];
    $('[data-locked]').hidden = true;
    $('[data-retry]').hidden = true;
    say('Checking your payment', 'This takes a few seconds.');
    try {
      const res = await fetch('/.netlify/functions/verify-payment?session_id=' + encodeURIComponent(id), { headers: { Accept: 'application/json' } });
      if (res.status >= 500) throw new Error('Payment check answered ' + res.status);
      if (!(await res.json()).paid) {
        say(...locked);
        $('[data-locked]').hidden = false;
        return;
      }
      // A paid client who closes the page can come back and finish.
      try { localStorage.setItem(KEY, id); } catch { /* see above */ }
      form.elements.session_id.value = id;
      say('Tell me about your running', 'The more I know, the better your plan. It takes about 10 minutes. Your answers stay private and are used only for your coaching.');
      $('[data-intake]').hidden = false;
    } catch (e) {
      // Never tell someone who may have paid to pay again.
      console.error('Payment check failed:', e.message);
      say('I couldn’t check your payment', 'If you’ve paid, your payment is safe, so don’t pay again. Try the check once more, or email me and I’ll sort it out.');
      $('[data-retry]').hidden = false;
      $('[data-retry] button').onclick = () => { say(...locked); unlock(); };
    }
  }
  if (id) unlock();

  /* Fields that depend on an earlier answer. Disabled fields are neither checked nor sent. */
  const reveal = (name, on) => {
    const f = form.elements[name];
    f.disabled = !on;
    f.closest('div').hidden = !on;
  };
  form.addEventListener('input', (e) => {
    const { contactMethod, age } = form.elements;
    reveal('phone', contactMethod.value && contactMethod.value !== 'Email');
    const minor = age.value >= 13 && age.value < 18;
    reveal('guardianName', minor);
    reveal('guardianOk', minor);
    if (e.target.getAttribute('aria-invalid') === 'true') check(e.target);
  });

  function check(f) {
    const bad = f.willValidate && (!f.validity.valid || (f.required && f.type !== 'checkbox' && !f.value.trim()) || (f.type === 'email' && !/\.[^\s@.]{2,}$/.test(f.value.trim())));
    const errId = f.id + '-e', help = document.getElementById(f.id + '-h');
    document.getElementById(errId)?.remove();
    f.setAttribute('aria-invalid', bad);
    f.setAttribute('aria-describedby', [help && help.id, bad && errId].filter(Boolean).join(' '));
    if (bad) f.closest('div').append(Object.assign(document.createElement('p'), { id: errId, className: 'err', textContent: f.dataset.msg }));
    return !bad;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    const bad = [...form.querySelectorAll('[data-msg]')].filter((f) => !check(f));
    if (bad.length) {
      status.textContent = bad.length === 1 ? 'One answer needs fixing.' : bad.length + ' answers need fixing.';
      return bad[0].focus();
    }
    button.disabled = true;
    status.textContent = 'Sending your intake…';
    const data = new URLSearchParams(new FormData(form));
    data.set('form-name', 'intake');
    try {
      const res = await fetch('/', { method: 'POST', body: data });
      if (!res.ok) throw new Error('Form service answered ' + res.status);
      try { localStorage.removeItem(KEY); } catch { /* nothing stored */ }
      $('[data-intake]').remove();
      say(`Thank you, ${data.get('fullName').trim().split(/\s+/)[0]}`, 'I have your intake. I’ll build your custom plan and deliver it on Final Surge within 48 hours, then we’ll get on a kickoff call to walk through the first block.');
      scrollTo(0, 0);
    } catch (err) {
      console.error('Intake did not send:', err.message); // never log the answers
      status.textContent = 'Your intake didn’t send, and nothing was lost. Check your connection and press Send my intake again.';
      button.disabled = false;
    }
  });
})();
