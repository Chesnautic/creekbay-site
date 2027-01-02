/* Creek Bay TV. Each button in #channels is a channel:
   data-yt = YouTube video, data-src = song, data-art = animated screen drawn below (no data-art = the video clip).
   LEVELS are the bass, mid and high loudness of each song, 20 steps a second, so the screens move with the music. */
(() => {
  const $ = s => document.querySelector(s), scr = $('#scr'), vid = $('#tv-vid'), cv = $('#tv-art'), snd = $('#tv-snd'), hold = $('#tv-hold'), aud = $('#tv-audio');
  const g = cv.getContext('2d'), W = 960, H = 640, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btns = [...document.querySelectorAll('#channels button')];
  const LEVELS = {
    bo6: ['0000000008901111210112232433397449544443322921011201191000000029310000001112100000000196110000009800000133650000000076010000010000100000970560000011179111111007900000001690000000000000000000001930000000092000112129311111111931100000011222211217319711111100970000102011000000010000000000000000000001000001111223320110000000000000000000000000000000000000100011001121000000000662121100094100110002111210111111770121157388111011208800000000980145100100000000008603651122446862075100037620000003910010011110111011111129511001471950000000055000000007510100100100010110142023100000000000', '0000012318017467633463553453472252234259487555457410865799985171156763119994413132211787676743323016979744662579999372276442013222211211300953610153372252223007001113354600357787797664322321017246002755876355585424337354234348659931767662345664567454424786656885543152222235165234644544448532365385794978966644100546522454656646463135345426561536466532365678666534124421243223774421331553351047174528643343411524545552554332456245413227522944400433645283216359213411946924223120195374552148326354424520452143555163554117553100221000165542165644483205100213310230410020010000000000', '0000112102478855533420110341142000002009453122421400113342382010259655512642321412110222344439321102454735444655545521196321013214777763426769494595421246756664321213651211382665453222113113114131311975433251155612125234214336934322111120043256101223002904335522120033332255132117856885665533132144742737898721000563521355656456574314665326231537448933565679987653346647688446764632232392331123395219732469812424686331286212135357212745322764110350675059616355011322610202333174122233547266226949733611261195364232366236520111750201122251267333237204000102300320100000100000000000'],
    turbo: ['0119721111971111111078511010111983111198301112113971110000098411117851972110098211101116961101496101111119831111010297111119711111110785110101119831111973010121139711100000984111178519721101982111001169611014961011111111111119841971000097100000007850000000098200009830000000397100000009841971884097200009720000000696000059610000000000000000019710000971000000078500000000982000098300000003961000000000000000000000000000000000000000000000000000000000000000197111', '1128433336774331172291312313400744230076300026007411466643695543539342743704363330007009420040723402022348200375444383333536322332353915005340407331330716002060595218645435957333493437357343630040053192111208350032445130002249434743333373225556669435353665684235459332237854754587866549766944932275596447545333554943213395434535123276767776537345664855556568396675347433934557593123436437645834666555664576554557888877667654453356555342333272211122321111383333', '0001221021102220083425300209200153121012222129224100123521212310201121121911010030008001330110104200073320001123101101230201300220622001003391101220000103001092432111215412123310111310029100010121080001541201120020732011000122110221112111115559411053332922110014314100243921115394444422222231311114494001254111865530105421111448211244744444313333323223124583415333119332110013321111229333344933212334444445334434443444344444444444444322222292222222232222111112'],
    dreaming: ['9964556666666621000000000085528711243883211210011202445665695566669666653100064211005431852233375213433100843133344229743434444444421100000000084338522333793133332116733334945896676666666661100000000007645952134432016654201865332223337844566667666621000000000186539613344783111220011121334555569655669946665210016621001742452323335413334210553224316214753434444444422100000000045438323333964333342118643334975694666665666655200000000002744752124521017942200862223456629755555555555555555555555567359633333763233333333332345556689467767886666655554965555475596344449933444333354643336632883434444444444344444444446446464333865243433339521444965597355444444444444444444333934486222332228532222653322122225655566777777777666666666669666346455665444431212110234433466434343494333333338522333943295322228802222212296431118421891121211111111111111111117322673111256221111115531111252188211111111100010000000000841175311001003541000255210001000995', '3411111111131144110000210032101003111110321092012101111651211110003200200352151002214210610711061013104510510011040005212111111112109421000110041102005110210211252021100111211621110000000100932110000006211400811192002119311210022223316211111111131108212110121153103119211311332393122210235655332111016300100092231132423210510231151003110921634011021238322111222113109531005212352205009111521111193201100111524541111132200200743432000003324622241092103116420411011133536321113421121109343310021053636329000610010194100000113323452100015310010092102100310313224170001103100921210000024013311111221112219521100011042225327100720010093104000112601222000121100110082210000000210410081043005100820610017569657456545566544349755664339635524266446645655466868864569988897676567765543396855333666547245895674466333933476422498675457734886454434677238846734723355345558422496545322228767796784577743444394764233222434354393228746236977422222589466675', '0000000011110029100000200020010005101000210092021002110222200000000000000291010001000100100430010011002910000021000001000000011000009200000210010010007000000100192000001110000100000002110100651000001002000000440072001006611000211002321000000011010009467330213311200166101005672484258531377578973710022100000092210235984010201282330111000921575022173657974201243101007334014414631410026233183111296411000111445555392066411110383656002111055677861155431016920010013464475100015441110008778520111114534877210123300276100000134422431000065410000073100001000014335981111121013841000011243114200003352100005610000010000452787310113300187100000124401610000355311010092000002100000200071037100000920100017885231212222222332226798432244423312555423325754549788443778777988874447655543366633444599335143575332354332773587545398878777545477354223948225539943434356697886432599822222476889798783369965534394999344546449999973429542135962212123776356412'],
  };
  const pics = {}, pic = n => pics[n] || (pics[n] = Object.assign(new Image(), { src: `assets/${n}.webp`, onload: () => art && paint() }));
  const ready = i => i.complete && i.naturalWidth;
  let cur = btns[0], art = null, playing = false, seen = false, held = false, raf = 0, t = 0, last = 0;
  const lv = k => { const s = LEVELS[art][k], p = aud.currentTime * 20, i = Math.floor(p) % s.length, f = p % 1; return (s[i] * (1 - f) + (s[i + 1] ?? s[0]) * f) / 9; };
  const put = (n, x, y, w, rot = 0, flip = 1) => { const i = pic(n); if (!ready(i)) return; const h = w * i.naturalHeight / i.naturalWidth; g.save(); g.translate(x, y); g.rotate(rot); g.scale(flip, 1); g.drawImage(i, -w / 2, -h / 2, w, h); g.restore(); };
  const fill = c => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
  const ray = (cx, cy, n, spin, c) => { g.fillStyle = c; for (let i = 0; i < n; i++) { const a = spin + i * 2 * Math.PI / n, b = a + Math.PI / n; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 900 * Math.cos(a), cy + 900 * Math.sin(a)); g.lineTo(cx + 900 * Math.cos(b), cy + 900 * Math.sin(b)); g.fill(); } };

  const ART = {
    // BO6: the cover in front of spinning paint, with level bars along the bottom
    bo6(b, m, h) {
      fill('#1236c9'); ray(W / 2, H / 2, 12, t * .25, '#1d53ee');
      const paints = ['#ff2e7e', '#27c43a', '#ff7a1a', '#0a1c48'];
      for (let i = 0; i < 12; i++) { const a = i * .5236 - t * .35, r = 330 + (i % 3) * 50 + b * 60; g.fillStyle = paints[i % 4]; g.beginPath(); g.arc(W / 2 + r * 1.15 * Math.cos(a), H / 2 + r * .8 * Math.sin(a), 16 + (i % 4) * 8 + m * 26, 0, 7); g.fill(); }
      for (let i = 0; i < 24; i++) { const v = [b, m, h][i % 3] * (.55 + .45 * Math.sin(i * 2.1 + t * 5)), y = 18 + Math.max(0, v) * 190; g.fillStyle = i % 2 ? '#ffd31a' : '#ff7a1a'; g.fillRect(i * 40 + 4, H - y, 32, y); }
      const w = 400 + b * 46; g.save(); g.translate(W / 2, H / 2 - 20); g.rotate(Math.sin(t * 1.4) * .05); g.fillStyle = '#0a1c48'; g.fillRect(-w / 2 + 14, -w / 2 + 16, w, w); g.restore();
      put('cover-bo6', W / 2, H / 2 - 20, w, Math.sin(t * 1.4) * .05);
    },
    // Turbo: TURBO fills the screen and slams on the beat, doodle-face wallpaper behind, creature firing in front
    turbo(b, m, h) {
      const k = b > .55 ? b : 0, q = 120, o = (t * 50) % (q * 2);
      fill('#a6e22e');
      for (let y = -2; y < 7; y++) for (let x = -2; x < 11; x++) if ((x + y) & 1) { const px = x * q + o, py = y * q + o / 2; g.fillStyle = '#8fcf1c'; g.fillRect(px, py, q, q); g.globalAlpha = .5; put('tv-face', px + q / 2, py + q / 2, 84 + m * 18, Math.sin(t * 2 + x) * .25); g.globalAlpha = 1; }
      g.font = '400 300px "Titan One", sans-serif'; g.textBaseline = 'alphabetic'; g.textAlign = 'center'; g.lineJoin = 'round';
      const word = 'TURBO', ws = [...word].map(c => g.measureText(c).width), sx = 900 / ws.reduce((a, c) => a + c, 0), hues = ['#ff7a1a', '#ffd31a', '#ff6f9c', '#fff', '#ff7a1a'];
      let x = 30;
      [...word].forEach((c, n) => {
        const w = ws[n] * sx, v = [b, m, b, h, b][n];
        g.save(); g.translate(x + w / 2, 430 - Math.max(0, Math.sin(t * 6 - n * .9)) * 16 - v * 34); g.rotate(Math.sin(t * 2.4 + n * 1.3) * .035 + (n % 2 ? -k : k) * .03); g.scale(sx * .97, 1.62 + v * .2);
        g.fillStyle = g.strokeStyle = '#0a1c48'; g.lineWidth = 26; for (let d = 22; d >= 0; d -= 5.5) { g.strokeText(c, d * .6, d); g.fillText(c, d * .6, d); }
        g.fillStyle = hues[n]; g.fillText(c, 0, 0); g.restore(); x += w;
      });
      if (k) { g.strokeStyle = '#fff'; g.lineWidth = 12 * k; g.lineCap = 'round'; g.setLineDash([60, 34]); g.lineDashOffset = -t * 1500; g.beginPath(); g.moveTo(460, 462); g.lineTo(-20, 462); g.stroke(); g.setLineDash([]); }
      put('tv-ogre', 690 + k * 20, 522 + k * 4, 380, k * .03);
      if (k) for (const [c, s] of [['#0a1c48', 1.25], ['#ffd31a', 1], ['#fff', .5]]) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 18; i++) { const r = (i % 2 ? 24 : 66) * (.6 + k * .5) * s, a = i * Math.PI / 9 + t * 9; g.lineTo(478 + k * 20 + r * Math.cos(a), 462 + r * Math.sin(a)); } g.fill(); }
    },
    // Dreaming: a red web that trembles with the song, the Limerence cover and its echoes
    dreaming(b, m, h) {
      fill('#0b0a0c');
      const cx = W / 2, cy = H / 2, N = 14, R = i => 70 + i * 74 + Math.sin(t * .8 + i) * 8;
      const at = (s, r, j) => { const a = s * 2 * Math.PI / N + t * .03; return [cx + (r + Math.sin(t * 7 + s * 2) * j) * Math.cos(a) * 1.15, cy + (r + Math.sin(t * 7 + s * 2) * j) * Math.sin(a)]; };
      g.strokeStyle = '#f0564f'; g.lineWidth = 2;
      g.globalAlpha = .35 + m * .4; for (let s = 0; s < N; s++) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(...at(s, 760, 0)); g.stroke(); }
      for (let i = 1; i < 9; i++) { g.globalAlpha = .3 + b * .6 * (1 - i / 10); g.beginPath(); for (let s = 0; s <= N; s++) { const p = at(s % N, R(i), b * 12); if (!s) g.moveTo(...p); else { const q = at(s - .5, R(i) * .9, 0); g.quadraticCurveTo(...q, ...p); } } g.stroke(); }
      const y = cy + Math.sin(t * .9) * 12;
      for (let i = 3; i; i--) { g.globalAlpha = .16; put('cover-limerence', cx + Math.sin(t * .7) * i * 34, y, 330 + i * 30 * (.4 + b)); }
      g.globalAlpha = 1; put('cover-limerence', cx, y, 340 + b * 16);
      const sy = 190 + Math.sin(t * .6) * 120 + h * 14, sx = 846; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(sx, 0); g.lineTo(sx, sy); g.stroke();
      g.strokeStyle = g.fillStyle = '#f0564f'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round';
      for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { const w = Math.sin(t * 5 + i) * 4; g.beginPath(); g.moveTo(sx, sy + 12 + i * 5); g.lineTo(sx + d * 34, sy - 12 + i * 15 + w); g.lineTo(sx + d * 44, sy + 12 + i * 17 + w); g.stroke(); }
      g.beginPath(); g.ellipse(sx, sy + 24, 17, 22, 0, 0, 7); g.fill(); g.beginPath(); g.arc(sx, sy, 11, 0, 7); g.fill();
    }
  };
  const paint = () => { g.globalAlpha = 1; aud.paused ? ART[art](.25, .25, .25) : ART[art](lv(0), lv(1), lv(2)); };
  const loop = now => { raf = 0; if (!art) return; t += Math.min(.05, (now - last) / 1000); last = now; paint(); run(); };
  const run = () => { if (art && playing && seen && !calm && !raf) { last ||= performance.now(); raf = requestAnimationFrame(loop); } else if (!raf) last = 0; };

  const say = () => { hold.textContent = playing ? 'Pause' : 'Play'; snd.textContent = aud.paused ? 'Sound on' : 'Mute'; };
  const sing = () => { if (!aud.src) aud.src = cur.dataset.src; return aud.play().catch(() => {}); };
  const roll = () => { playing = true; if (!art && seen) vid.play().catch(() => {}); last = 0; run(); say(); };
  const stop = () => { playing = false; aud.pause(); vid.pause(); say(); };
  ['play', 'pause'].forEach(e => aud.addEventListener(e, say));
  hold.addEventListener('click', () => { if (playing) { held = true; stop(); } else { held = false; roll(); sing(); } });
  snd.addEventListener('click', () => { if (aud.paused) { held = false; sing(); roll(); } else aud.pause(); });

  // The picture starts by itself when it scrolls into view. Sound waits for a tap. Music keeps going while you scroll.
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (!seen) vid.pause(); else if (!cur.dataset.yt && !held && (playing || !calm)) roll();
  }, { threshold: .25 }).observe(scr);

  btns.forEach((b, i) => b.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#scr iframe')?.remove(); stop(); held = false;
    const d = b.dataset, yt = d.yt; cur = b; art = d.art || null; t = 0;
    vid.hidden = !!(yt || art); cv.hidden = !art; snd.hidden = hold.hidden = !!yt;
    const osd = $('#tv-osd'), out = $('#tv-out'); osd.textContent = `CH ${String(i + 1).padStart(2, '0')}`; osd.hidden = !!yt || art === 'turbo'; // TURBO needs that corner
    out.hidden = !yt;
    $('#tv-now').textContent = d.now;
    if (yt) {
      aud.removeAttribute('src'); out.href = `https://www.youtube.com/watch?v=${yt}`;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1`; f.title = d.now;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; scr.append(f);
    } else { aud.src = d.src; sing(); if (art) paint(); roll(); }
    scr.classList.remove('flip'); void scr.offsetWidth; scr.classList.add('flip');
    const r = scr.getBoundingClientRect(); // on phones the screen sits above the list, so bring it back into view
    if (r.top < 0 || r.bottom > innerHeight) $('.tv').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  }));
  say();
})();
