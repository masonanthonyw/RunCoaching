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

  /* Details Mason supplies in config.js. The email address is already in the page. */
  const contact = $('[data-inquiry-off]');
  if (contact && C.inquiryFormEndpoint) {
    contact.hidden = true;
    $('[data-email]').hidden = false;
  }
  const social = [['Instagram', C.instagramUrl], ['Strava', C.stravaUrl]].filter((s) => s[1]);
  if (social.length) {
    const box = $('[data-social]');
    box.append(...social.map(([textContent, href]) => make('a', { textContent, href, rel: 'me' })));
    box.hidden = false;
  }

  /* Deep links use the same product IDs as the private fulfillment catalog. */
  const picker = $('[data-picker]');
  if (picker) {
    const groups = Array.from(document.querySelectorAll('[data-race-group]'));
    const panels = Array.from(document.querySelectorAll('[data-level]'));
    const show = () => {
      const { race, level } = Object.fromEntries(new FormData(picker));
      const base = $('input[value="base"] + span', picker);
      base.textContent = ['5k', '10k'].includes(race) ? 'Couch' : 'Foundation';
      groups.forEach(g => g.classList.toggle('on', g.dataset.raceGroup === race));
      panels.forEach(p => p.classList.toggle('on', p.dataset.race === race && p.dataset.level === level));
      const active = $('.panel.on');
      $('[data-announcer]').textContent = $('h3', active).textContent + '. ' + $('.load-line', active).textContent;
      return active;
    };
    const fromHash = () => {
      const dest = document.getElementById(location.hash.slice(1));
      const exact = dest?.closest('[data-level]');
      const race = exact?.dataset.race || location.hash.replace(/^#(preview-)?/, '');
      if (!groups.some(g => g.dataset.raceGroup === race)) return;
      picker.elements.race.value = race;
      if (exact) picker.elements.level.value = exact.dataset.level;
      show();
      if (exact || location.hash.startsWith('#preview-')) {
        $('#sample').scrollIntoView();
        dest.focus({ preventScroll: true });
      }
    };
    picker.addEventListener('change', () => {
      const active = show();
      history.replaceState(null, '', '#' + $('[id^="plan-"]', active).id);
      track('sample_week_view', { ...active.dataset });
    });
    picker.addEventListener('submit', e => e.preventDefault());
    window.addEventListener('hashchange', fromHash);
    window.addEventListener('pageshow', show);
    show();
    fromHash();
  }

  const demo = $('[data-demo]');
  if (demo) {
    const calc = () => {
      const { miles, minutes } = demo.elements;
      const seconds = Math.round(60 * minutes.valueAsNumber / miles.valueAsNumber);
      $('output', demo).textContent = miles.validity.valid && minutes.validity.valid && Number.isFinite(seconds) && seconds > 0
        ? Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') + ' per mile'
        : 'Enter a positive distance and time.';
    };
    demo.addEventListener('input', calc);
    demo.addEventListener('submit', e => e.preventDefault());
    demo.addEventListener('reset', () => setTimeout(calc, 0));
    calc();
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
