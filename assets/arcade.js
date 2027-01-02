/* Paper Plane: tap to fly the plane, grab tapes, dodge Lonny's spiders. */
(() => {
  const cv = document.getElementById('flutter'), g = cv.getContext('2d'), W = 800, H = 450;
  const ov = document.getElementById('fl-ov'), msg = document.getElementById('fl-msg'), go = document.getElementById('fl-go');
  const sEl = document.getElementById('fl-score'), bEl = document.getElementById('fl-best');
  const dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr;
  const INK = '#0a1c48';
  let best = 0; try { best = +localStorage.getItem('cb-flutter') || 0; } catch {}
  bEl.textContent = best;
  let y = 200, v = 0, t = 0, score = 0, things = [], next = 0, live = false, last = 0, raf = 0;

  const reset = () => { y = 190; v = -260; t = 0; score = 0; things = []; next = .9; sEl.textContent = 0; };
  const flap = () => { if (live) v = -330; };
  const spawn = () => {
    const gap = Math.max(168, 225 - score * 3), mid = 120 + Math.random() * (H - 240);
    things.push({ k: 'spider', x: W + 60, y: Math.max(20, mid - gap / 2), p: Math.random() * 6 });
    things.push({ k: 'reed', x: W + 60, y: Math.min(H - 30, mid + gap / 2) });
    things.push({ k: 'tape', x: W + 60 + (Math.random() < .5 ? 0 : 140), y: mid });
  };
  const ell = (x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const line = (w, c, pts) => { g.lineWidth = w; g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke(); };
  const spiderY = o => o.y + Math.sin(t * 2 + o.p) * 9;

  function paint() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#55b8fa'; g.fillRect(0, 0, W, H);
    ell(660, 84, 44, 44, '#ffd31a');
    for (let i = 0; i < 4; i++) { const x = ((i * 290 - t * 26) % 1160 + 1160) % 1160 - 150; ell(x, 90 + i % 2 * 60, 62, 22, '#fff'); ell(x + 34, 76 + i % 2 * 60, 34, 26, '#fff'); }
    for (let i = 0; i < 6; i++) { const x = ((i * 210 - t * 60) % 1260 + 1260) % 1260 - 200; ell(x, H - 6, 150, 74, '#7ccc3c'); }
    g.fillStyle = '#1267d6'; g.fillRect(0, H - 26, W, 26);
    for (const o of things) {
      if (o.k === 'spider') {
        const s = spiderY(o); line(3, '#fff', [[o.x, 0], [o.x, s - 20]]);
        for (const d of [-1, 1]) for (let i = 0; i < 4; i++) line(4, INK, [[o.x + d * 10, s - 8 + i * 5], [o.x + d * 30, s - 24 + i * 12], [o.x + d * 36, s - 8 + i * 13]]);
        ell(o.x, s, 20, 22, INK); ell(o.x - 7, s + 6, 5, 6, '#fff'); ell(o.x + 7, s + 6, 5, 6, '#fff'); ell(o.x - 6, s + 8, 2, 3, INK); ell(o.x + 8, s + 8, 2, 3, INK);
      } else if (o.k === 'reed') {
        line(9, '#3f8f22', [[o.x, H], [o.x, o.y + 30]]); line(7, '#3f8f22', [[o.x, H - 10], [o.x + 22, o.y + 80]]);
        line(26, INK, [[o.x, o.y + 14], [o.x, o.y + 62]]); line(17, '#9a4d12', [[o.x, o.y + 14], [o.x, o.y + 62]]);
      } else {
        const b = o.y + Math.sin(t * 4) * 5; g.fillStyle = INK; g.beginPath(); g.roundRect(o.x - 27, b - 18, 54, 36, 6); g.fill();
        g.fillStyle = '#ff7a1a'; g.fillRect(o.x - 21, b - 12, 42, 18); ell(o.x - 10, b - 2, 5, 5, '#fff'); ell(o.x + 10, b - 2, 5, 5, '#fff');
      }
    }
    const tri = (c, pts) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); };
    g.save(); g.translate(170, y); g.rotate(Math.max(-.35, Math.min(.5, v / 900)));
    tri('#ffb27a', [[46, -4], [-26, 8], [-12, 32]]); tri('#fff', [[46, -4], [-52, -30], [-26, 8]]); tri('#ff7a1a', [[46, -4], [-26, 8], [-34, 22]]);
    g.restore();
  }
  const end = () => {
    live = false; cancelAnimationFrame(raf);
    if (score > best) { best = score; bEl.textContent = best; try { localStorage.setItem('cb-flutter', best); } catch {} }
    msg.textContent = `You grabbed ${score} ${score === 1 ? 'tape' : 'tapes'}`; go.textContent = 'Play again'; ov.hidden = false;
  };
  function step(now) {
    const dt = Math.min(.033, (now - last) / 1000); last = now; t += dt;
    v += 900 * dt; y += v * dt; next -= dt;
    const sp = 205 + Math.min(120, score * 6);
    if (next <= 0) { spawn(); next = 340 / sp; }
    let hit = y > H - 30;
    if (y < 24) { y = 24; v = 0; }
    for (const o of things) {
      o.x -= sp * dt; const dx = Math.abs(o.x - 170);
      if (o.k === 'tape') { if (dx < 54 && Math.abs(o.y - y) < 48) { o.x = -999; score++; sEl.textContent = score; } }
      else if (o.k === 'spider') { if (dx < 38 && y - 20 < spiderY(o) + 18) hit = true; }
      else if (dx < 32 && y + 20 > o.y + 4) hit = true;
    }
    things = things.filter(o => o.x > -80);
    paint();
    if (hit) return end();
    raf = requestAnimationFrame(step);
  }
  const start = () => { reset(); live = true; ov.hidden = true; last = performance.now(); raf = requestAnimationFrame(step); cv.focus({ preventScroll: true }); };
  go.addEventListener('click', start);
  cv.addEventListener('pointerdown', flap);
  cv.addEventListener('keydown', e => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); if (!e.repeat) flap(); } });
  const pause = () => { if (live) { live = false; cancelAnimationFrame(raf); msg.textContent = `Stopped at ${score}`; go.textContent = 'Play again'; ov.hidden = false; } };
  addEventListener('blur', pause); document.addEventListener('visibilitychange', () => document.hidden && pause());
  new IntersectionObserver(([e]) => e.isIntersecting || pause()).observe(cv);
  paint();
})();
