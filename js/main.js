// IklimKita: theme toggle, mobile menu, nav highlight, Campus Challenge.
// The alert translator needs no JavaScript: radio inputs and CSS :has() switch the panels.
(() => {
  const root = document.documentElement;
  const $ = (sel) => document.querySelector(sel);

  // Theme. The inline script in <head> sets data-theme before first paint.
  const themeBtn = $('#theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const syncTheme = () => {
    const dark = root.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeMeta.content = dark ? '#0F1718' : '#FAF7F0';
  };
  themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* private mode: theme still switches for this visit */ }
    syncTheme();
  });
  syncTheme();

  // Mobile menu
  const menuBtn = $('#menu-toggle');
  const nav = $('#site-nav');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });

  // Highlight the nav link for the section in view
  const navLinks = [...nav.querySelectorAll('ul a')];
  const linkFor = (id) => ({ 'stage-4': '#stage-4', 'stage-7': '#stage-7', team: '#team', references: '#references' }[id]
    || (id.startsWith('stage') ? '#stages' : null));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const href = linkFor(entry.target.id);
      navLinks.forEach((a) => {
        if (a.getAttribute('href') === href) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('#top, #stages, .stage, #team, #references').forEach((s) => spy.observe(s));

  // Campus Challenge: 30 checkboxes, progress saved on this device only
  const KEY = 'iklimkita-challenge';
  const HABITS = ['Refill your water bottle', 'Switch off lights and fans', 'Take the bus or walk',
    'Bring your own food container', 'Share one explainer with family'];
  const boxes = [...document.querySelectorAll('.ch-days input')];
  const done = $('#ch-done');
  const streak = $('#ch-streak');
  const bar = $('#ch-bar');
  const next = $('#ch-next');
  const status = $('#ch-status');

  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { saved = []; }
  if (!Array.isArray(saved)) saved = [];
  boxes.forEach((box, i) => { box.checked = saved.includes(i + 1); });

  const render = (changed) => {
    const days = boxes.flatMap((box, i) => (box.checked ? [i + 1] : []));
    const last = days.length ? days[days.length - 1] : 0;
    let run = 0;
    for (let d = last; d > 0 && boxes[d - 1].checked; d -= 1) run += 1;

    done.textContent = days.length;
    streak.textContent = run;
    bar.style.width = `${(days.length / 30) * 100}%`;

    const n = boxes.findIndex((box) => !box.checked);
    boxes.forEach((box, i) => box.parentElement.classList.toggle('is-next', i === n));
    next.textContent = n < 0 ? 'All 30 days done.' : `Day ${n + 1}: ${HABITS[n % HABITS.length]}`;

    if (changed) {
      if (days.length === 30) status.textContent = 'Challenge complete: 30 of 30 days.';
      else if (changed.checked && [7, 14, 21].includes(run)) status.textContent = `${run}-day streak. Keep going.`;
      else status.textContent = '';
    }
    try { localStorage.setItem(KEY, JSON.stringify(days)); } catch (e) { /* progress lasts for this visit only */ }
  };

  boxes.forEach((box) => box.addEventListener('change', (e) => render(e.target)));
  $('#ch-reset').addEventListener('click', () => {
    boxes.forEach((box) => { box.checked = false; });
    render();
    status.textContent = 'Progress reset.';
  });
  render();
})();
