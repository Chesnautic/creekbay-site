/* Shared by every page: mobile menu, footer year, newsletter message. */
(() => {
  const $ = id => document.getElementById(id);
  const btn = $('cb-menu'), tabs = $('cb-tabs');
  const setMenu = open => { tabs.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
  if (btn && tabs) {
    btn.addEventListener('click', () => setMenu(!tabs.classList.contains('open')));
    tabs.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && tabs.classList.contains('open')) { setMenu(false); btn.focus(); } });
  }
  if ($('cb-year')) $('cb-year').textContent = new Date().getFullYear();
  const form = $('cb-news');
  if (form) form.addEventListener('submit', () => {
    $('cb-news-status').textContent = 'Check your inbox for a confirmation link.';
    setTimeout(() => form.reset(), 400);
  });
})();
