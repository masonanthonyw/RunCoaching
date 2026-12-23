/* Google Analytics 4, off until an ID is added. Nothing loads before a visitor accepts.
   To turn it on, paste the Measurement ID from GA4 (Admin > Data streams), for example 'G-ABC123'. */
(function () {
  'use strict';
  const GA4_ID = '';
  const KEY = 'mwa-analytics';
  if (!GA4_ID) return;

  // Only these fixed values are ever sent. Never add names, emails or typed text.
  const FIELDS = ['race', 'level', 'tier', 'place'];
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode: ask again next time */ } };

  window.mwaTrack = (name, data = {}) => {
    if (!window.gtag) return;
    window.gtag('event', name, Object.fromEntries(FIELDS.filter((k) => data[k]).map((k) => [k, data[k]])));
  };
  function load() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, { allow_google_signals: false });
    document.head.append(Object.assign(document.createElement('script'), { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID }));
  }
  function ask() {
    document.querySelector('.consent')?.remove();
    const bar = document.createElement('section');
    bar.className = 'consent';
    bar.setAttribute('aria-label', 'Analytics choice');
    bar.innerHTML = '<p>Can I use Google Analytics to see which pages help runners? <a href="/policies.html#privacy">Privacy</a></p><button class="btn btn-line btn-small" value="no">Decline</button><button class="btn btn-line btn-small" value="yes">Accept</button>';
    bar.addEventListener('click', (e) => {
      const v = e.target.value;
      if (!v) return;
      const had = saved();
      save(v);
      bar.remove();
      if (v === 'yes') load();
      else if (had === 'yes') location.reload(); // drops the script that is already running
    });
    document.body.append(bar);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-ev]');
    if (a) window.mwaTrack(a.dataset.ev, a.dataset);
  });
  if (saved() === 'yes') load(); else if (saved() !== 'no') ask();
  const change = document.querySelector('[data-consent]');
  if (change) { change.hidden = false; change.querySelector('button').onclick = ask; }
})();
