// Reviews are ordinary HTML when scripts are off. Enhance them in place.
(() => {
  'use strict';
  const root = document.querySelector('.reviews');
  const view = root.querySelector('.rv-vp');
  const track = root.querySelector('.rv-track');
  const cards = [...track.children];
  const dots = root.querySelector('.rv-dots');
  const toggle = root.querySelector('.rv-toggle');
  const status = root.querySelector('[aria-live]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const medium = matchMedia('(min-width: 760px)');
  const wide = matchMedia('(min-width: 1120px)');
  const count = () => wide.matches ? 3 : medium.matches ? 2 : 1;
  const last = () => Math.max(0, cards.length - count());
  let index = 0, timer, drag, paused = false, hover = false, focused = false;
  let visible = !('IntersectionObserver' in window);

  function schedule() {
    clearTimeout(timer);
    toggle.hidden = motion.matches;
    toggle.textContent = paused ? 'Resume' : 'Pause';
    if (visible && !motion.matches && !document.hidden && !paused && !hover &&
        !focused && !drag && last() > 0) {
      timer = setTimeout(() => show(index + 1, false), 6000);
    }
  }

  function translate(dx = 0) {
    const offset = cards[index].offsetLeft - cards[0].offsetLeft;
    track.style.transform = 'translateX(' + (dx - offset) + 'px)';
  }

  function show(next, announce = true) {
    const size = last() + 1;
    index = (next + size) % size;
    translate();
    cards.forEach((card, i) => {
      card.setAttribute('aria-hidden', String(i < index || i >= index + count()));
    });
    [...dots.children].forEach((dot, i) => {
      dot.setAttribute('aria-current', String(index === i));
      dot.firstChild.classList.toggle('rv-pip-on', index === i);
    });
    if (announce) status.textContent = dots.children[index].getAttribute('aria-label').replace('Show', 'Showing');
    schedule();
  }

  function layout() {
    const oldFocus = [...dots.children].indexOf(document.activeElement);
    dots.replaceChildren();
    for (let i = 0; i <= last(); i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'rv-dot';
      dot.setAttribute('aria-label', count() === 1 ? 'Show review ' + (i + 1)
        : 'Show reviews ' + (i + 1) + ' to ' + (i + count()));
      dot.append(document.createElement('span'));
      dot.firstChild.className = 'rv-pip';
      dot.addEventListener('click', () => show(i));
      dots.append(dot);
    }
    if (oldFocus >= 0) dots.children[Math.min(last(), oldFocus)].focus({preventScroll: true});
    show(Math.min(last(), index), false);
  }

  root.dataset.slider = '';
  root.setAttribute('aria-roledescription', 'carousel');
  root.querySelector('.rv-controls').hidden = dots.hidden = false;
  root.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(index + Number(button.dataset.step)));
  });
  toggle.addEventListener('click', () => { paused = !paused; schedule(); });
  root.addEventListener('mouseenter', () => { hover = true; schedule(); });
  root.addEventListener('mouseleave', () => { hover = false; schedule(); });
  root.addEventListener('focusin', () => { focused = true; schedule(); });
  root.addEventListener('focusout', e => { focused = root.contains(e.relatedTarget); schedule(); });
  root.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      show(index + (e.key === 'ArrowRight' ? 1 : -1));
      if (dots.contains(e.target)) dots.children[index].focus({preventScroll:true});
    }
  });

  view.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    drag = { id: e.pointerId, x: e.clientX };
    view.setPointerCapture(e.pointerId);
    track.classList.add('rv-drag');
    schedule();
  });
  view.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId || motion.matches) return;
    const dx = e.clientX - drag.x;
    translate((index === 0 && dx > 0) || (index === last() && dx < 0) ? dx / 5 : dx);
  });
  function finish(e) {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    drag = null;
    track.classList.remove('rv-drag');
    const moved = e.type === 'pointerup' && Math.abs(dx) > Math.min(80, cards[0].clientWidth / 5);
    show(moved ? Math.max(0, Math.min(last(), index - Math.sign(dx))) : index, moved);
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) view.addEventListener(type, finish);
  for (const mq of [wide, medium]) mq.addEventListener('change', layout);
  motion.addEventListener('change', () => { translate(); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(() => translate()).observe(view);
  else window.addEventListener('resize', () => translate());
  if (!visible) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(view);
  }
  layout();

  const socials = document.querySelector('#social-links');
  const config = window.SITE_CONFIG || {};
  for (const [key, name] of [['instagramUrl', 'Instagram'], ['stravaUrl', 'Strava'], ['videoUrl', 'Videos']]) {
    if (!/^https:\/\//i.test(config[key] || '')) continue;
    const a = document.createElement('a');
    a.href = config[key];
    a.textContent = name;
    socials.append(a);
    socials.hidden = false;
  }
})();
