/* Homepage behaviour. Edit the SHOW date below when the next show is booked. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  /* ---- promo: countdown, then hands the top spot to the newest release once the show is over ---- */
  const START = Date.parse('2027-01-23T21:00:00-05:00'), END = Date.parse('2027-01-24T01:00:00-05:00');
  const tick = () => {
    const s = Math.max(0, Math.floor((START - Date.now()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    for (const k in v) $(`[data-u=${k}]`).textContent = k === 'd' ? v[k] : String(v[k]).padStart(2, '0');
  };
  const showOver = Date.now() > END, clock = $('[data-u=d]').closest('.count') || $('[data-u=d]').parentElement.parentElement;
  if (Date.now() > START && !showOver) { clock.hidden = true; $('#show .when').textContent = 'Happening now, until 1am'; }
  else if (!showOver) { tick(); setInterval(tick, 1000); }

  /* ---- tapes: releases.json is refreshed from Spotify every Friday ---- */
  const NAMES = { creekbay: 'Creek Bay', 'e-the-experience': 'E The Experience', pkcentral: 'pkcentraL', turboslidechamp: 'TurboSlideChamp', ura: 'Ura' };
  const COLORS = ['var(--sky)', 'var(--orange)', 'var(--lime)', 'var(--pink)', 'var(--yellow)'];
  // Releases the Spotify updater doesn't follow yet.
  const EXTRA = [{ id: 'limerence', title: 'Limerence', releaseDate: '2026-12-01', type: 'album', by: 'TheLonnyWeb', slug: 'lonny', cover: 'assets/cover-limerence.webp', url: 'newslimerence.html' }];
  const TAPE = '<svg viewBox="0 0 120 80" aria-hidden="true"><rect width="120" height="80" rx="9" fill="#0a1c48"/><rect x="10" y="9" width="100" height="44" rx="5" fill="#fff"/><rect x="26" y="22" width="68" height="22" rx="11" fill="#0a1c48"/><circle cx="38" cy="33" r="7" fill="#fff"/><circle cx="82" cy="33" r="7" fill="#fff"/><path d="M28 80l7-18h50l7 18z" fill="#40507a"/></svg>';
  const shelf = $('#shelf'), all = $('#all-tapes');
  let tapes = [], who = 'all', open = false;
  const draw = () => {
    const list = tapes.filter(t => who === 'all' || t.slug === who), shown = open ? list : list.slice(0, 10);
    shelf.innerHTML = shown.map((t, i) => {
      const out = /^https:/.test(t.url);
      return `<li><a href="${esc(t.url)}"${out ? ' target="_blank" rel="noopener"' : ''}><span class="cov" style="--c:${COLORS[i % 5]}">${TAPE}${t.cover ? `<img src="${esc(t.cover)}" alt="" width="300" height="300" loading="lazy">` : ''}</span><b>${esc(t.title)}</b><small>${esc(t.by)}, ${esc(t.releaseDate.slice(0, 4))}</small></a></li>`;
    }).join('');
    $$('img', shelf).forEach(im => im.addEventListener('error', () => im.remove()));
    all.hidden = open || list.length <= 10;
    all.textContent = `Show all ${list.length}`;
  };
  all.addEventListener('click', () => { const n = shelf.children.length; open = true; draw(); $('a', shelf.children[n])?.focus(); });
  $$('.flt button').forEach(b => b.addEventListener('click', () => {
    who = b.dataset.who; open = false;
    $$('.flt button').forEach(x => x.setAttribute('aria-pressed', x === b));
    draw();
  }));
  $$('img', shelf).forEach(im => { const bye = () => im.remove(); im.complete && !im.naturalWidth ? bye() : im.addEventListener('error', bye); });
  fetch('releases.json').then(r => r.json()).then(({ releases }) => {
    const seen = new Set();
    for (const slug in NAMES) for (const r of releases[slug]?.official || []) if (!seen.has(r.id)) { seen.add(r.id); tapes.push({ ...r, slug, by: NAMES[slug] }); }
    if (!tapes.length) return;
    tapes = tapes.concat(EXTRA).sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    draw();
    if (showOver) {
      const t = tapes.find(x => x.slug !== 'lonny'), link = $('#drop-go');
      $('#drop-title').textContent = t.title; $('#drop-by').textContent = `${t.by}. Out now on all platforms.`;
      link.href = t.url; $('#drop-cover').src = t.cover;
      $('#show').hidden = true; $('#drop').hidden = false;
    }
  }).catch(() => {});

  /* ---- crew: hover or tab through the faces to change the big picture ---- */
  const big = $('#big');
  $$('#faces a').forEach(a => {
    const show = () => {
      $$('#faces a').forEach(x => x.classList.toggle('on', x === a));
      big.href = a.href; $('img', big).src = $('img', a).src; $('img', big).style.objectPosition = a.dataset.pos || '';
      $('strong', big).textContent = a.dataset.name; $('.role', big).textContent = a.dataset.role;
    };
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(); }); a.addEventListener('focus', show);
  });
})();
