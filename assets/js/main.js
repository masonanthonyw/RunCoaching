/* Behaviour for the public pages. Every page reads and links correctly without it. */
(function () {
  'use strict';
  const C = window.SITE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const track = (name, data) => window.mwaTrack && window.mwaTrack(name, data);
  const make = (tag, props) => Object.assign(document.createElement(tag), props);

  /* Menu: close on Escape and hand focus back */
  const menu = $('.nav-small');
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); }
  });

  /* Details Mason supplies in config.js */
  if (C.email) {
    const mail = () => make('a', { href: 'mailto:' + C.email, textContent: C.email });
    $('[data-policy-email]')?.replaceChildren('Email me at ', mail(), '.');
    const box = $('[data-email]');
    if (box) { box.replaceChildren('Prefer email? Write to ', mail(), '.'); box.hidden = false; }
  }
  const contact = $('[data-inquiry-off]');
  if (contact && (C.email || C.inquiryFormEndpoint)) {
    contact.hidden = true;
    $('[data-contact-lead]').textContent = 'Tell me your goal race, when it is, and which days you can usually run. That’s enough for me to tell you which option fits.';
  }
  const social = [['Instagram', C.instagramUrl], ['Strava', C.stravaUrl]].filter((s) => s[1]);
  if (social.length) {
    const box = $('[data-social]');
    box.append(...social.map(([textContent, href]) => make('a', { textContent, href, rel: 'me' })));
    box.hidden = false;
  }
  if (C.finalSurgeUrl) $('[data-store-soon]')?.remove();
  const store = $('[data-store]');
  if (store && C.finalSurgeUrl) {
    Object.assign(store, { href: C.finalSurgeUrl, textContent: 'Buy on Final Surge' });
    store.dataset.ev = 'plan_store_click';
    $('[data-store-text]').textContent = 'A fixed plan is a one-time purchase from my Final Surge store. It lands on your calendar and stays as written.';
  }

  /* Training plan picker. All 12 weeks are in the page. This shows one at a time. */
  const picker = $('[data-picker]');
  if (picker) {
    const RACES = ['5k', '10k', 'half', 'marathon'];
    const show = () => {
      const { race, level } = Object.fromEntries(new FormData(picker));
      document.querySelectorAll('[data-race-group]').forEach((g) => g.classList.toggle('on', g.dataset.raceGroup === race));
      document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('on', p.dataset.race === race && p.dataset.level === level));
      return { race, level };
    };
    const fromHash = () => {
      const race = location.hash.replace(/^#(preview-)?/, '');
      if (!RACES.includes(race)) return;
      picker.elements.race.value = race;
      show();
      if (location.hash.startsWith('#preview-')) {
        const group = document.getElementById('preview-' + race);
        group.focus({ preventScroll: true });
        group.scrollIntoView();
      }
    };
    picker.addEventListener('change', () => track('sample_week_view', show()));
    picker.addEventListener('submit', (e) => e.preventDefault());
    window.addEventListener('hashchange', fromHash);
    show();
    fromHash();
  }

  /* Week one is the Monday 15 weeks before race week */
  const count = $('[data-countdown]');
  count?.addEventListener('submit', (e) => {
    e.preventDefault();
    const race = new Date(count.elements['race-date'].value + 'T12:00');
    const start = new Date(race);
    start.setDate(race.getDate() - ((race.getDay() + 6) % 7) - 15 * 7);
    const today = new Date(); today.setHours(12, 0, 0, 0);
    const day = start.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    $('output', count).textContent = race < today ? 'That date has passed. Pick an upcoming race.'
      : start < today ? `A full 16 weeks would have started on ${day}. Pick a later race, or ask for coaching that builds on the training you have already done.`
      : `Start on ${day}. Use the weeks before that to run steadily, not to cram.`;
  });

  $('[data-print]')?.addEventListener('click', () => print());

  /* Inquiry form: only offered when there is somewhere to send it */
  const form = $('[data-inquiry]');
  if (form && C.inquiryFormEndpoint) {
    form.hidden = false;
    const status = $('.form-status', form), button = $('button', form);
    const fields = [...form.querySelectorAll('input,textarea')];
    const check = (f) => {
      const typed = f.value.trim();
      const bad = !typed || f.validity.typeMismatch || (f.minLength > 0 && typed.length < f.minLength) || (f.type === 'email' && !/\.[^\s@.]{2,}$/.test(typed));
      const id = f.id + '-e';
      document.getElementById(id)?.remove();
      f.setAttribute('aria-invalid', bad);
      const help = document.getElementById(f.id + '-h');
      f.setAttribute('aria-describedby', [help && help.id, bad && id].filter(Boolean).join(' '));
      if (bad) (help || f).after(make('p', { id, className: 'err', textContent: f.dataset.msg }));
      return !bad;
    };
    form.addEventListener('focusin', () => track('inquiry_start'), { once: true });
    form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      const bad = fields.filter((f) => !check(f));
      if (bad.length) return bad[0].focus();
      button.disabled = true;
      status.textContent = 'Sending your inquiry…';
      const v = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));
      try {
        const res = await fetch(C.inquiryFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: v.name, email: v.email, message: `Goal race: ${v.race}\n\n${v.message}` }),
        });
        if (!res.ok) throw new Error('Form service answered ' + res.status);
        track('generate_lead');
        const done = make('div', { tabIndex: -1 });
        done.append(make('h2', { textContent: 'Inquiry sent' }), make('p', { textContent: 'I have your message and I’ll reply by email. In the meantime, have a look at a sample week for your race.' }));
        form.replaceWith(done);
        done.focus();
      } catch (err) {
        console.error(err);
        status.textContent = 'Your inquiry didn’t send, and nothing was lost. Check your connection and press Send inquiry again.';
        button.disabled = false;
      }
    });
  }

  /* One 400 m lap, two paces, ten times faster than real life */
  const lap = $('[data-lap]');
  if (lap) {
    const button = $('button', lap);
    const RUNNERS = [['race', 253, 119.4], ['easy', 450, 131]].map(([name, perMile, r]) => ({
      dot: $(`[data-dot=${name}]`, lap), out: $(`[data-out=${name}]`, lap), r, lap: (perMile * 400) / 1609.344,
    }));
    const clock = (s) => { const t = Math.round(s * 10); return Math.floor(t / 600) + ':' + ((t % 600) / 10).toFixed(1).padStart(4, '0'); };
    // f is the fraction of a lap, counterclockwise from the finish at the end of the home straight.
    const place = ({ dot, r }, f) => {
      const curve = Math.PI * 119.4, straight = 270, lane = 2 * (curve + straight);
      let d = f * lane, x, y;
      if (d < curve) { const a = d / 119.4; x = 435 + r * Math.sin(a); y = 165 + r * Math.cos(a); }
      else if ((d -= curve) < straight) { x = 435 - d; y = 165 - r; }
      else if ((d -= straight) < curve) { const a = d / 119.4; x = 165 - r * Math.sin(a); y = 165 - r * Math.cos(a); }
      else { x = 165 + (d - curve); y = 165 + r; }
      dot.setAttribute('cx', x.toFixed(1)); dot.setAttribute('cy', y.toFixed(1));
    };
    button.hidden = matchMedia('(prefers-reduced-motion: reduce)').matches;
    button.addEventListener('click', () => {
      button.disabled = true;
      button.textContent = 'Running…';
      let t0;
      requestAnimationFrame(function step(now) {
        t0 ??= now;
        const t = ((now - t0) / 1000) * 10;
        RUNNERS.forEach((r) => { const s = Math.min(t, r.lap); place(r, s / r.lap); r.out.textContent = clock(s); });
        if (t < RUNNERS[1].lap) return requestAnimationFrame(step);
        button.disabled = false;
        button.textContent = 'Run it again';
      });
    });
  }
})();
