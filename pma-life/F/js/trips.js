/* PMA Life - TRIPS & RETREATS (section "trips", CSS prefix t-).
   Routes: #trips, #trip-<id>, #enquire-<id>, #thanks-<id>. Same file in A and B; the variation changes the
   look (A = dark neon, B = daylight store); the landmarks are real photos with a cut-out that pops out of the frame. */
(() => {
const PMA = window.PMA;
const V = document.body.dataset.variant === 'B' ? 'B' : 'A'; // F (light) runs A's layout
const esc = s => PMA.esc(s);
const D = () => (window.PMA_DATA && window.PMA_DATA.trips) || { list: [], features: [], steps: [], filters: [], photos: {}, features_photos: {} };
const byId = id => D().list.find(t => t.id === id);
const pics = t => ((D().photos || {})[t.id] || []);
// backdrop photo behind the detail-page pop-out: never one that shows the same landmark (it read as a ghost double, Sam 2026-12-14)
const HERO_BACK = { malaysia: 2 };
const ss = { get(k, d) { try { return JSON.parse(sessionStorage.getItem('pma.' + k)) ?? d; } catch { return d; } },
             set(k, v) { try { sessionStorage.setItem('pma.' + k, JSON.stringify(v)); } catch {} } };
const fmtD = (iso, add = 0) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + add); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
const fmtS = iso => new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const range = (t, iso) => `${fmtS(iso)} - ${fmtD(iso, t.nights)}`;
const moodVars = t => `--a:${t.mood.a};--b:${t.mood.b};--c:${t.mood.c}`;
const bgUrl = p => p ? `background-image:url('${PMA.img(p)}')` : '';
const stars = r => { let s = ''; for (let i = 1; i <= 5; i++) s += `<i class="${r >= i ? 'f' : r >= i - .5 ? 'h' : ''}">★</i>`; return `<span class="t-stars" aria-label="${r} out of 5">${s}</span>`; };
const initials = n => n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const hue = n => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const avatar = n => `<span class="t-av" style="--hue:${hue(n)}">${esc(initials(n))}</span>`;
const kicker = t => `<span class="kicker">${esc(t)}</span>`;
const featuredIds = ['cairo', 'bali', 'maldives', 'turkey', 'japan', 'dubai', 'morocco'];


/* ---------------- icons ---------------- */
const IC = {
  hotel: 'M3 18V7M3 13h18v5M21 18v-5a3 3 0 00-3-3h-7v3M7 11.5a1.5 1.5 0 100-.01',
  breakfast: 'M4 9h12v5a5 5 0 01-5 5H9a5 5 0 01-5-5zM16 10h2a2 2 0 010 4h-2M8 3c-1 1 1 2 0 3M12 3c-1 1 1 2 0 3',
  guide: 'M6 21V4M6 4h11l-2 4 2 4H6M14 21h-8',
  transfer: 'M3 16V11l2-5h12l3 5v5zM3 16h18M7 19.5a1.5 1.5 0 100-.01M17 19.5a1.5 1.5 0 100-.01M3 11h18',
  morning: 'M3 18h18M7 18a5 5 0 0110 0M12 4v3M4.9 8.9l2 2M19.1 8.9l-2 2M2 14h2M20 14h2',
  dinner: 'M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10',
  support: 'M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-3.8-1zM9 10h.01M12 10h.01M15 10h.01',
  check: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6L6 18', pin: 'M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5',
  moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z', users: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 100-6M18 15c2.5.5 4 2.5 4 6',
  sun: 'M12 17a5 5 0 100-10 5 5 0 000 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  plane: 'M2 16l20-8-6 12-3-5-5-1z', arrow: 'M5 12h14M13 6l6 6-6 6', back: 'M19 12H5M11 6l-6 6 6 6', star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z',
  chat: 'M21 12a8 8 0 01-11.6 7.1L4 21l1.9-5.4A8 8 0 1121 12z', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2', home: 'M3 11l9-7 9 7v9h-6v-6H9v6H3z',
  compass: 'M12 21a9 9 0 100-18 9 9 0 000 18zM15.5 8.5l-2 5-5 2 2-5z',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7',
  mountain: 'M2 20l7-12 4 6 3-4 6 10zM9 8l2 3',
  boat: 'M3 15h18l-3 5H6zM12 15V4l6 9M12 6l-5 7h5',
  wave: 'M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M12 10a3 3 0 100-6 3 3 0 000 6',
  temple: 'M3 21h18M5 21V11M19 21V11M9 21v-6h6v6M2 11h20M4 11l8-7 8 7',
  balloon: 'M12 15c3.5 0 6-3.2 6-6.5a6 6 0 00-12 0C6 11.8 8.5 15 12 15zM10 15l.5 3h3l.5-3M10.5 18h3v3h-3z',
  train: 'M6 4h12a2 2 0 012 2v9a3 3 0 01-3 3H7a3 3 0 01-3-3V6a2 2 0 012-2zM4 11h16M8 21l2-3M16 21l-2-3M8 15h.01M16 15h.01',
  tower: 'M12 2v4M10 6h4l1 15H9zM9.5 12h5M7 21h10',
  bowl: 'M3 11h18a9 9 0 01-18 0zM8 7c0-1 1-1.5 1-3M12 7c0-1 1-1.5 1-3M16 7c0-1 1-1.5 1-3M9 20h6',
  leaf: 'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8',
  fist: 'M7 10V6.5a1.5 1.5 0 013 0V9M10 9V5.5a1.5 1.5 0 013 0V9M13 9V6a1.5 1.5 0 013 0v4M16 10V8a1.5 1.5 0 013 0v5a7 7 0 01-7 7h-1a6 6 0 01-6-6v-2a2 2 0 012-2h3',
  moonstar: 'M20 14A8 8 0 1110 4a7 7 0 0010 10zM17 3v4M15 5h4',
  people: 'M8 11a3 3 0 100-6 3 3 0 000 6zM16 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 2.5-5 6-5s6 2 6 5M14 15.2c.6-.1 1.3-.2 2-.2 3.5 0 6 2 6 5',
  animal: 'M5 18v-6c0-4 3-7 7-7h2c3 0 5 2 5 5v8M9 18v-4M15 18v-4M19 10h2v3M5 12c-1.5 0-2 1-2 2.5',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'
};
const ic = (k, s = 22) => `<svg class="t-ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${IC[k] || ''}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// icon for a highlight / itinerary day, picked by keyword (no numbered labels anywhere)
const KW = [[/balloon/i, 'balloon'], [/train|bullet/i, 'train'], [/muay|boxing|camp session/i, 'fist'], [/elephant|turtle|dolphin|camel/i, 'animal'],
  [/boat|felucca|cruise|dhow|kayak|island|sandbank|snorkel|villa|amalfi|bosphorus|phi phi|marina|nile/i, 'boat'],
  [/trek|mount|atlas|cliff|cave|terrace|sky bridge|batu|desert|dune|safari/i, 'mountain'],
  [/temple|mosque|sophia|palace|wat |vatican|duomo|inari|kasbah|zen|museum|colosseum|pyramid|sphinx|saqqara/i, 'temple'],
  [/tower|burj|petronas|skyline/i, 'tower'], [/food|breakfast|feast|dinner|wine|tasting/i, 'bowl'],
  [/yoga|breath|meditat|hammam|onsen|spa|ritual|blessing/i, 'leaf'], [/sunrise|sunset|dawn|dusk/i, 'sun'],
  [/night|stars|ryokan/i, 'moonstar'], [/souk|market|khan|jemaa|shibuya|old /i, 'bag'], [/meetup|founder|group/i, 'people'], [/workout|training/i, 'fist']];
const hlIcon = h => (KW.find(([r]) => r.test(h)) || [0, 'camera'])[1];
const dayIcon = (d, k, n) => k === 0 ? 'plane' : k === n - 1 && /depart|home|fly/i.test(d.t) ? 'home' : hlIcon(d.t + ' ' + (d.x || ''));

/* ---------------- shared behaviours ---------------- */
// 3D tilt on desktop pointers only (phones scroll natively, nothing runs on scroll)
function tilt(root, sel) {
  const cards = [...root.querySelectorAll(sel)];
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const offs = [];
  if (PMA.reduced) return () => {};
  if (fine) cards.forEach(c => {
    const mv = e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg'); c.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
      c.style.setProperty('--mx', x.toFixed(3)); c.style.setProperty('--my', y.toFixed(3)); c.classList.add('t-hot'); };
    const lv = () => { ['--rx', '--ry', '--mx', '--my'].forEach(p => c.style.removeProperty(p)); c.classList.remove('t-hot'); };
    c.addEventListener('pointermove', mv); c.addEventListener('pointerleave', lv);
    offs.push(() => { c.removeEventListener('pointermove', mv); c.removeEventListener('pointerleave', lv); });
  });
  return () => offs.forEach(f => f());
}

// swipe rail: native scroll-snap does the swiping. JS only reads scrollLeft (geometry cached, re-measured on
// resize), moves a thin progress bar with transform, and auto-advances while nobody is touching it.
function autoRail(rail, bar, ms = 4200) {
  const slides = [...rail.children]; let i = 0, timer = 0, hold = 0, raf = 0, step = 1, max = 1;
  const measure = () => { step = slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : 1; max = Math.max(1, rail.scrollWidth - rail.clientWidth); };
  const paint = () => slides.forEach((s, k) => s.classList.toggle('on', k === i));
  const go = k => { i = (k + slides.length) % slides.length; rail.scrollTo({ left: Math.min(max, Math.max(0, i * step)), behavior: PMA.reduced ? 'auto' : 'smooth' }); paint(); };
  const sync = () => { raf = 0; const x = rail.scrollLeft; if (bar) bar.style.transform = `scaleX(${Math.max(.08, Math.min(1, x / max)).toFixed(3)})`;
    const k = x >= max - 2 ? slides.length - 1 : Math.round(x / step); if (k !== i) { i = k; paint(); } };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync); };
  const pause = () => { hold = Date.now() + 8000; };
  measure(); addEventListener('resize', measure, { passive: true });
  rail.addEventListener('scroll', onScroll, { passive: true });
  ['pointerdown', 'wheel', 'touchstart', 'mouseenter', 'focusin'].forEach(ev => rail.addEventListener(ev, pause, { passive: true }));
  paint(); sync();
  if (!PMA.reduced && ms) timer = setInterval(() => { if (Date.now() < hold || document.hidden) return; const r = rail.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; go(i + 1); }, ms);
  return { stop: () => { clearInterval(timer); cancelAnimationFrame(raf); rail.removeEventListener('scroll', onScroll); removeEventListener('resize', measure); } };
}
const railBar = id => `<div class="t-rbar" aria-hidden="true"><i id="${id}"></i></div>`;

// scroll parallax for [data-par] background layers, desktop only (never on phones)
function parallax(root) {
  if (PMA.reduced || !matchMedia('(hover:hover) and (pointer:fine) and (min-width:900px)').matches) return () => {};
  const els = [...root.querySelectorAll('[data-par]')]; let raf = 0;
  const tick = () => { raf = 0; const y = scrollY; els.forEach(e => { e.style.transform = `translate3d(0,${(y * +e.dataset.par).toFixed(1)}px,0)`; }); };
  const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', on, { passive: true }); tick();
  return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
}

// animated number
function countTo(el, to, ms = 700) {
  const from = +(el.dataset.v || 0); el.dataset.v = to;
  if (PMA.reduced || from === to) { el.textContent = PMA.money(to); return; }
  const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
    el.textContent = PMA.money(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); el.classList.remove('t-bump'); void el.offsetWidth; el.classList.add('t-bump');
}

/* ---------------- pop-out landmarks: a real photo in a rounded frame and its own cut-out laid EXACTLY over it
   (same image size, same position, no scale, no parallax), so nothing doubles. The frame clips the photo below
   its top edge; only the part of the cut-out above that edge shows, so the landmark rises out of its picture.
   assets/img/popout/<id>-bg.webp + <id>-fg.webp are the same 900x1125 crop. ---------------- */
const popM = t => (D().pop || {})[t.id];
const po = (t, cls = '', inner = '', eager = false) => { const m = popM(t);
  const L = eager ? ' decoding="async" fetchpriority="high"' : ' loading="lazy" decoding="async"';
  if (!m) return `<div class="t-po t-poflat ${cls}" style="--ft:0%"><div class="t-pobg t-ph" style="${phStyle(t)}"></div>${inner}</div>`;
  return `<div class="t-po ${cls}" style="--ft:${m.ft}%">
    <div class="t-pobg"><img src="${PMA.img('img/popout/' + t.id + '-bg.webp')}" alt="" width="900" height="1125"${L}></div>
    <div class="t-pofw"><img class="t-pofg" src="${PMA.img('img/popout/' + t.id + '-fg.webp')}" alt="${esc(t.name)}" width="900" height="1125"${L}></div>${inner}</div>`; };

/* ---------------- pieces ---------------- */
const phStyle = (t, i = 0) => { const p = pics(t); return `${moodVars(t)};${bgUrl(p.length ? p[i % p.length] : '')}`; };
const card = (t, k = 0) => `<a class="t-card rv" href="#trip-${t.id}" style="${moodVars(t)};--i:${k}" data-tags="${t.tags.join(' ')}">
  <div class="t-cin">${po(t, 't-cpo', t.badge ? `<span class="t-badge">${esc(t.badge)}</span>` : '')}
    <div class="t-cbody">
      <small>${esc(t.country)}</small>
      <h3>${esc(t.name)}</h3>
      <div class="t-cmeta"><span>${t.nights} nights</span><span class="t-rt">${ic('star', 14)}${t.rating.toFixed(1)}</span></div>
      <div class="t-cfoot">from <b>${PMA.money(t.priceFrom)}</b></div>
    </div>
  </div></a>`;
const slide = t => `<a class="t-slide" href="#trip-${t.id}" style="${moodVars(t)}">
  <div class="t-sph t-ph" style="${moodVars(t)}">${pics(t).length ? `<img src="${PMA.img(pics(t)[1 % pics(t).length])}" alt="" loading="lazy" decoding="async">` : ''}</div><div class="t-sshade"></div>
  <div class="t-smk">${po(t, 't-spo')}</div>
  <div class="t-sbody">
    ${t.badge ? `<div class="t-stags"><span class="t-badge">${esc(t.badge)}</span></div>` : ''}
    <small>${esc(t.country)} · ${t.nights} nights</small>
    <h3>${esc(t.name)}</h3><p>${esc(t.tagline)}</p>
    <div class="t-sfoot"><span>from <b>${PMA.money(t.priceFrom)}</b></span><span class="t-rt">${ic('star', 15)} ${t.rating.toFixed(1)}</span></div>
  </div></a>`;
const reviewCard = (r, t) => `<figure class="t-rev">
  <div class="t-rh">${avatar(r.n)}<div><b>${esc(r.n)}</b><small>${esc(r.from)}${t ? ` · ${esc(t.name)}` : ''}</small></div></div>
  ${stars(r.r)}<blockquote>"${esc(r.t)}"</blockquote></figure>`;
const featureCards = () => { const F = D().features, FP = D().features_photos || {};
  return F.map((f, k) => `<div class="t-feat rv" style="--i:${k}">${FP[f.k] ? `<div class="t-fph" style="${bgUrl(FP[f.k])}"></div>` : ''}<span class="t-fic">${ic(f.k, 26)}</span><h3>${esc(f.t)}</h3><p>${esc(f.d)}</p></div>`).join(''); };
const stepsHtml = () => D().steps.map((s, k) => `<li class="rv" style="--i:${k}"><span class="t-stn">${ic(['compass', 'chat', 'cal', 'plane'][k] || 'check', 24)}</span><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></li>`).join('');
const nextDep = t => t.departures.find(d => new Date(d.d) > new Date()) || t.departures[0];
const countdown = (el, iso) => { const end = new Date(iso + 'T06:00:00').getTime();
  const tick = () => { let s = Math.max(0, (end - Date.now()) / 1000); const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60), sec = Math.floor(s - m * 60);
    el.innerHTML = [[d, 'd'], [h, 'h'], [m, 'm'], [sec, 's']].map(([n, u]) => `<b>${String(n).padStart(2, '0')}<i>${u}</i></b>`).join(''); };
  tick(); const iv = setInterval(tick, 1000); return () => clearInterval(iv); };

/* ============================== #trips ============================== */
PMA.route('trips', el => {
  const L = D().list; const offs = [];
  const allPics = []; L.forEach(t => pics(t).forEach(p => allPics.push([p, t])));
  const wall = allPics.length ? allPics : L.map(t => ['', t]);
  const half = Math.ceil(wall.length / 2);
  const wallRow = (arr, cls) => `<div class="t-wrow ${cls}"><div class="t-wtrack">${[...arr, ...arr].map(([p, t]) => `<a href="#trip-${t.id}" class="t-wimg t-ph" style="${moodVars(t)};${bgUrl(p)}" tabindex="-1"><span>${esc(t.name.split(/[,&]/)[0])}</span></a>`).join('')}</div></div>`;
  const allRev = []; L.forEach(t => t.reviews.slice(0, 2).forEach(r => allRev.push([r, t])));
  const feat = featuredIds.map(byId).filter(Boolean);
  el.innerHTML = `
  <section class="t-hero t-hero-main">
    <div class="t-hstage" aria-hidden="true"></div>
    <div class="t-hover">
      <div class="t-hpo">${byId('cairo') ? po(byId('cairo'), 't-pobig', `<span class="t-potag">Cairo &amp; Giza · ${byId('cairo').nights} nights</span>`, true) : ''}</div>
      <div class="t-hcopy">
        ${kicker('PMA Life · Trips & retreats')}
        <h1>Go somewhere that <span class="acc">changes you.</span></h1>
        <p>Ten destinations, every detail handled. You bring the passport.</p>
        <div class="t-hbtns"><a class="btn" href="#t-grid" data-scroll="t-grid">Find your trip</a><a class="btn ghost" href="#t-how" data-scroll="t-how">How it works</a></div>
      </div>
      <div class="t-hstats"><span><b>10</b>destinations</span><span><b>4.9</b>${stars(5)}</span><span><b>24/7</b>WhatsApp</span></div>
    </div>
  </section>

  <section class="band t-featured">
    <div class="wrap">
      <div class="t-head rv"><div>${kicker('Featured this season')}<h2>Where the group is <span class="acc">heading next</span></h2></div></div>
    </div>
    <div class="t-srail" id="t-srail">${feat.map(slide).join('')}</div>
    <div class="wrap">${railBar('t-sbar')}</div>
  </section>

  <section class="band t-all" id="t-grid">
    <div class="wrap">
      <div class="t-head rv"><div>${kicker('All destinations')}<h2>Pick your <span class="acc">world</span></h2><p>Prices per person, sharing, flights extra.</p></div></div>
      <div class="t-chips rv" role="tablist">${D().filters.map((f, k) => `<button class="t-chip${k ? '' : ' on'}" data-f="${f}" role="tab" aria-selected="${!k}">${esc(f)}</button>`).join('')}</div>
      <div class="t-grid" id="t-cards">${L.map(card).join('')}</div>
    </div>
  </section>

  <section class="band t-inc">
    <div class="wrap">
      <div class="t-head rv"><div>${kicker('Everything handled')}<h2>What every trip <span class="acc">includes</span></h2></div></div>
      <div class="t-feats">${featureCards()}</div>
    </div>
  </section>

  <section class="band t-how" id="t-how">
    <div class="wrap">
      <div class="t-head rv"><div>${kicker('How it works')}<h2>We sort it all. <span class="acc">Zero stress.</span></h2></div></div>
      <ol class="t-steps">${stepsHtml()}</ol>
    </div>
  </section>

  <section class="t-wall" aria-label="Photos from our trips">
    <div class="band t-wallhead"><div class="wrap"><div class="t-head rv"><div>${kicker('Straight from the camera roll')}<h2>A thousand <span class="acc">pictures</span> later</h2></div></div></div>
    ${wallRow(wall.slice(0, half), 'r1')}${wallRow(wall.slice(half), 'r2')}
  </section>

  <section class="band t-revs">
    <div class="wrap">
      <div class="t-head rv"><div>${kicker('Travellers')}<h2>They went. <span class="acc">They came back different.</span></h2></div>
        <div class="t-score rv"><b>4.9</b>${stars(5)}<small>from 1,200+ trip reviews</small></div></div>
      <div class="t-rrail rail" id="t-rrail">${allRev.map(([r, t]) => reviewCard(r, t)).join('')}</div>
      ${railBar('t-rbar1')}
    </div>
  </section>

  <section class="band t-cta">
    <div class="wrap t-ctabox rv">
      <div>${kicker('Not sure where yet?')}<h2>Tell us how you want to <span class="acc">feel</span>. We will pick the place.</h2>
      <p>Two minutes, no payment. Ideas on WhatsApp within 24 hours.</p></div>
      <a class="btn" href="#enquire-help">Help me choose</a>
    </div>
  </section>`;

    if (V === 'B') { const nd = nextDep(byId('turkey') || L[0]); el.querySelector('.t-hcopy').insertAdjacentHTML('beforeend', `<div class="t-promo"><span class="t-stick">Early bird</span><div><small>Next departure: Istanbul & Cappadocia</small><div class="t-cd" id="t-hcd"></div></div></div>`); offs.push(countdown(el.querySelector('#t-hcd'), nd.d)); }
  el.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.scroll).scrollIntoView({ behavior: PMA.reduced ? 'auto' : 'smooth' }); }));

  const ar = autoRail(el.querySelector('#t-srail'), el.querySelector('#t-sbar')); offs.push(ar.stop);
  const rr = autoRail(el.querySelector('#t-rrail'), el.querySelector('#t-rbar1'), 0); offs.push(rr.stop);
  offs.push(tilt(el, '.t-card'));

  // filters
  const cards = [...el.querySelectorAll('.t-card')];
  el.querySelectorAll('.t-chip').forEach(c => c.addEventListener('click', () => {
    el.querySelectorAll('.t-chip').forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-selected', x === c); });
    const f = c.dataset.f; let n = 0;
    cards.forEach(cd => { const show = f === 'All' || cd.dataset.tags.split(' ').includes(f); cd.hidden = !show; if (show) { cd.style.setProperty('--i', n++); cd.classList.remove('t-pop'); void cd.offsetWidth; cd.classList.add('t-pop', 'in'); } });
  }));
  return () => offs.forEach(f => { try { f && f(); } catch {} });
});

/* ============================== #trip-<id> ============================== */
PMA.route('trip-*', (el, id) => {
  const t = byId(id);
  if (!t) { el.innerHTML = `<section class="band"><div class="wrap t-miss"><h2>That trip has sailed.</h2><p>Have a look at every destination instead.</p><a class="btn" href="#trips">All trips</a></div></section>`; return; }
  const offs = [], P = pics(t);
  const sel = { dep: 0, n: 2, room: 'shared' };
  const prev = ss.get('trip.sel', null); if (prev && prev.id === t.id) Object.assign(sel, { dep: prev.dep || 0, n: prev.n || 2, room: prev.room || 'shared' });
  const gal = P.length ? P : t.highlights.map(() => '');
  const others = D().list.filter(x => x.id !== t.id).slice(0, 6);
  const isCairo = t.id === 'cairo';
  el.innerHTML = `
  <section class="t-hero t-dhero ${isCairo ? 't-hcairo' : ''}" style="${moodVars(t)}">
    <div class="t-hstage"><div class="t-dph t-ph" data-par=".35" style="${phStyle(t, HERO_BACK[t.id] || 1)}"></div></div>
    <div class="t-dshade"></div>
    <div class="t-script" data-par=".15" aria-hidden="true">${esc(t.script)}</div>
    <div class="t-hover">
      <div class="t-hpo">${po(t, 't-pobig', '', true)}</div>
      <nav class="t-crumb"><a href="#trips">All trips</a><span>${esc(t.country)}</span></nav>
      <div class="t-hcopy">
        <span class="t-mood">${esc(t.mood.word)}</span>
        <h1>${esc(t.name)}</h1>
        <p>${esc(t.tagline)}</p>
        <div class="t-dmeta"><span>${ic('moon', 18)}${t.nights} nights</span><span>${stars(t.rating)} ${t.rating.toFixed(1)} <small>(${t.reviewsCount})</small></span>${t.badge ? `<span class="t-badge">${esc(t.badge)}</span>` : ''}</div>
        <div class="t-hbtns"><a class="btn" href="#enquire-${t.id}">Enquire now</a><a class="btn ghost" href="#t-dates" data-scroll="t-dates">from ${PMA.money(t.priceFrom)}</a></div>
      </div>
    </div>
  </section>

  <section class="t-facts" style="${moodVars(t)}"><div class="wrap t-factrow">
    <div class="rv">${ic('cal')}<b>${t.nights + 1} days</b><small>${t.nights} nights</small></div>
    <div class="rv">${ic('users')}<b>${esc(t.group)}</b><small>group size</small></div>
    <div class="rv">${ic('sun')}<b>${esc(t.season)}</b><small>best season</small></div>
    <div class="rv">${ic('plane')}<b>${esc(t.flight)}</b><small>flight</small></div>
  </div></section>

  <section class="band t-hl" style="${moodVars(t)}"><div class="wrap">
    <div class="t-head rv"><div>${kicker('Highlights')}<h2>The moments you will <span class="acc">talk about</span></h2></div></div>
    <div class="t-hls">${t.highlights.map((h, k) => `<div class="t-hli rv" style="--i:${k}"><i>${ic(hlIcon(h), 24)}</i><b>${esc(h)}</b></div>`).join('')}</div>
  </div></section>

  <section class="band t-gal" style="${moodVars(t)}"><div class="wrap">
    <div class="t-head rv"><div>${kicker('Gallery')}<h2>See it <span class="acc">before you go</span></h2></div><span class="t-gcount">${gal.length} photos</span></div>
    <div class="t-ggrid${gal.length >= 8 ? ' t-many' : ''}">${gal.map((p, k) => `<button class="t-gi t-ph rv" style="${moodVars(t)};${bgUrl(p)};--i:${k}${k === gal.length - 1 && k > 0 && gal.length < 8 ? `;--sd:${(gal.length - 1) % 4 ? 5 - (gal.length - 1) % 4 : 1};--sm:${(gal.length - 1) % 2 ? 2 : 1}` : ''}" data-k="${k}" aria-label="Open photo ${k + 1}">${p ? '' : `<span>${esc(t.highlights[k] || t.name)}</span>`}</button>`).join('')}</div>
  </div></section>

  <section class="band t-itin" style="${moodVars(t)}"><div class="wrap t-two">
    <div class="t-head rv"><div>${kicker('Day by day')}<h2>The <span class="acc">plan</span></h2><p>Every day has a shape and space to breathe.</p>
      <button class="btn ghost t-openall">Open all days</button></div></div>
    <div class="t-acc">${t.itinerary.map((d, k) => `<div class="t-day rv${k === 0 ? ' open' : ''}">
      <button class="t-dbtn" aria-expanded="${k === 0}"><span class="t-dn">${ic(dayIcon(d, k, t.itinerary.length), 20)}<small>Day ${k + 1}</small></span><b>${esc(d.t)}</b><i class="t-pl"></i></button>
      <div class="t-dbody"><div><p>${esc(d.x)}</p><span class="t-meal">${ic('breakfast', 16)}${esc(d.m)}</span></div></div></div>`).join('')}</div>
  </div></section>

  <section class="band t-incx" style="${moodVars(t)}"><div class="wrap">
    <div class="t-head rv"><div>${kicker('The small print')}<h2>Included, and <span class="acc">not</span></h2></div></div>
    <div class="t-incg">
      <div class="t-yes rv"><h3>${ic('check')} Included</h3><ul>${t.included.map(x => `<li>${ic('check', 18)}${esc(x)}</li>`).join('')}</ul></div>
      <div class="t-no rv"><h3>${ic('x')} Not included</h3><ul>${t.excluded.map(x => `<li>${ic('x', 18)}${esc(x)}</li>`).join('')}</ul>
        <p class="t-fly">${ic('plane', 18)} Want flights from the UK? We book them at cost.</p></div>
      <div class="t-hotel rv">
        <div class="t-hph t-ph" style="${moodVars(t)};${bgUrl(P.find(p => /hotel/.test(p)) || P[2] || '')}"></div>
        <div class="t-hbody"><small>Where you sleep</small><h3>${esc(t.hotel.name)}</h3><div class="t-hst">${'★'.repeat(t.hotel.stars)}</div><p>${esc(t.hotel.d)}</p>
          <div class="t-perks">${t.hotel.perks.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
      </div>
    </div>
  </div></section>

  <section class="band t-dates" id="t-dates" style="${moodVars(t)}"><div class="wrap">
    <div class="t-book rv">
      <div class="t-bl">
        ${kicker('Dates & price')}<h2>Pick your <span class="acc">departure</span></h2>
        <div class="t-deps" role="radiogroup" aria-label="Departure date">${t.departures.map((d, k) => `<button class="t-dep" role="radio" data-k="${k}" aria-checked="false">
          <b>${fmtS(d.d)}</b><small>${fmtD(d.d, t.nights)}</small><span class="${d.spots <= 4 ? 'low' : ''}">${d.spots <= 4 ? `Only ${d.spots} spots left` : `${d.spots} spots`}</span>${d.add ? `<em>+${PMA.money(d.add)}</em>` : ''}</button>`).join('')}</div>
        <div class="t-brow">
          <div><label>Travellers</label><div class="t-step"><button data-n="-1" aria-label="Fewer travellers">−</button><output id="t-n">${sel.n}</output><button data-n="1" aria-label="More travellers">+</button></div></div>
          <div><label>Room</label><div class="t-seg"><button data-room="shared">Sharing</button><button data-room="single">Single +${PMA.money(t.single)}</button></div></div>
        </div>
      </div>
      <div class="t-br">
        <small>Estimated total</small><div class="t-total" id="t-total">${PMA.money(0)}</div>
        <div class="t-per" id="t-per"></div>
        ${V === 'B' ? `<div class="t-cdwrap"><small>Departure in</small><div class="t-cd" id="t-dcd"></div></div>` : ''}
        <a class="btn t-bgo" href="#enquire-${t.id}">Enquire about these dates</a>
        <p class="t-nopay">${ic('shield', 16)} No payment today. 20% deposit once we confirm.</p>
      </div>
    </div>
  </div></section>

  <section class="band t-revs" style="${moodVars(t)}"><div class="wrap">
    <div class="t-head rv"><div>${kicker('Reviews')}<h2>From the last <span class="acc">groups</span></h2></div>
      <div class="t-score rv"><b>${t.rating.toFixed(1)}</b>${stars(t.rating)}<small>${t.reviewsCount} reviews</small></div></div>
    <div class="t-rrail rail" id="t-rrail">${t.reviews.map(r => reviewCard(r)).join('')}</div>
    ${railBar('t-rbar2')}
  </div></section>

  <section class="band t-faq" style="${moodVars(t)}"><div class="wrap t-two">
    <div class="t-head rv"><div>${kicker('FAQ')}<h2>Good <span class="acc">questions</span></h2><p>Anything else? Ask us on WhatsApp, 24/7.</p></div></div>
    <div>${[...t.faq, ['What happens after I enquire?', 'We WhatsApp you within 24 hours with a plan and quote. Nothing is booked until you say yes.']].map(([q, a]) => `<details class="t-q rv"><summary>${esc(q)}<i class="t-pl"></i></summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div></section>

  <section class="band t-more"><div class="wrap">
    <div class="t-head rv"><div>${kicker('Keep exploring')}<h2>More <span class="acc">worlds</span></h2></div><a class="btn ghost" href="#trips">All trips</a></div>
    <div class="rail t-mrail" id="t-mrail">${others.map(card).join('')}</div>
    ${railBar('t-mbar')}
  </div></section>

  <div class="t-sticky" id="t-sticky" style="${moodVars(t)}"><div><small>${esc(t.name)}</small><b id="t-sprice">from ${PMA.money(t.priceFrom)}</b></div><a class="btn" href="#enquire-${t.id}">Enquire now</a></div>`;

    offs.push(parallax(el));
  offs.push(tilt(el, '.t-card'));
  el.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.scroll).scrollIntoView({ behavior: PMA.reduced ? 'auto' : 'smooth' }); }));

  // itinerary accordion
  const days = [...el.querySelectorAll('.t-day')];
  const setDay = (d, open) => { d.classList.toggle('open', open); d.querySelector('.t-dbtn').setAttribute('aria-expanded', open); };
  days.forEach(d => d.querySelector('.t-dbtn').addEventListener('click', () => setDay(d, !d.classList.contains('open'))));
  const oa = el.querySelector('.t-openall'); oa.addEventListener('click', () => { const all = days.some(d => !d.classList.contains('open')); days.forEach(d => setDay(d, all)); oa.textContent = all ? 'Close all days' : 'Open all days'; });

  // price selector
  const totalEl = el.querySelector('#t-total'), perEl = el.querySelector('#t-per'), nEl = el.querySelector('#t-n');
  let stopCd = null;
  const paint = () => {
    const dep = t.departures[sel.dep] || t.departures[0];
    el.querySelectorAll('.t-dep').forEach((b, k) => { b.classList.toggle('on', k === sel.dep); b.setAttribute('aria-checked', k === sel.dep); });
    el.querySelectorAll('[data-room]').forEach(b => b.classList.toggle('on', b.dataset.room === sel.room));
    nEl.textContent = sel.n;
    const pp = t.priceFrom + dep.add + (sel.room === 'single' ? t.single : 0);
    countTo(totalEl, pp * sel.n);
    perEl.innerHTML = `${PMA.money(pp)} per person × ${sel.n} · ${range(t, dep.d)}`;
    el.querySelector('#t-sprice').textContent = PMA.money(pp * sel.n) + ` · ${sel.n} ${sel.n > 1 ? 'people' : 'person'}`;
    ss.set('trip.sel', { id: t.id, ...sel });
    if (V === 'B') { stopCd && stopCd(); stopCd = countdown(el.querySelector('#t-dcd'), dep.d); }
  };
  el.querySelectorAll('.t-dep').forEach(b => b.addEventListener('click', () => { sel.dep = +b.dataset.k; paint(); }));
  el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { sel.n = Math.max(1, Math.min(16, sel.n + +b.dataset.n)); paint(); }));
  el.querySelectorAll('[data-room]').forEach(b => b.addEventListener('click', () => { sel.room = b.dataset.room; paint(); }));
  paint(); offs.push(() => stopCd && stopCd());

  const rr = autoRail(el.querySelector('#t-rrail'), el.querySelector('#t-rbar2'), 0); offs.push(rr.stop);
  const mr = autoRail(el.querySelector('#t-mrail'), el.querySelector('#t-mbar'), 0); offs.push(mr.stop);

  // sticky bar visibility: after the hero, hidden near the booking panel
  const sticky = el.querySelector('#t-sticky'), hero = el.querySelector('.t-dhero'), book = el.querySelector('.t-book');
  const vis = { hero: true, book: false };
  const io = new IntersectionObserver(es => { es.forEach(e => { vis[e.target === hero ? 'hero' : 'book'] = e.isIntersecting; }); sticky.classList.toggle('on', !vis.hero && !vis.book); }, { rootMargin: '-80px 0px 0px 0px' });
  io.observe(hero); io.observe(book); offs.push(() => io.disconnect());

  // lightbox
  el.querySelectorAll('.t-gi').forEach(b => b.addEventListener('click', () => offs.push(lightbox(el, t, gal, +b.dataset.k))));
  return () => offs.forEach(f => { try { f && f(); } catch {} });
});

function lightbox(root, t, gal, start) {
  const box = document.createElement('div'); box.className = 't-lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', t.name + ' photos');
  box.style.cssText = moodVars(t);
  box.innerHTML = `<div class="t-lbtop"><span id="t-lbc"></span><b>${esc(t.name)}</b><button class="t-lbx" aria-label="Close">${ic('x', 22)}</button></div>
    <div class="t-lbstage"><div class="t-lbtrack">${gal.map((p, k) => `<div class="t-lbs t-ph" style="${bgUrl(p)}">${p ? '' : `<span>${esc(t.highlights[k] || t.name)}</span>`}</div>`).join('')}</div></div>
    <div class="t-lbthumbs">${gal.map((p, k) => `<button class="t-ph" style="${bgUrl(p)}" data-k="${k}" aria-label="Photo ${k + 1}"></button>`).join('')}</div>`;
  root.appendChild(box); document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => box.classList.add('open'));
  const track = box.querySelector('.t-lbtrack'), thumbs = [...box.querySelectorAll('.t-lbthumbs button')];
  let i = start, dx = 0, x0 = null;
  const go = k => { i = (k + gal.length) % gal.length; track.style.transition = ''; track.style.transform = `translate3d(${-i * 100}%,0,0)`; box.querySelector('#t-lbc').textContent = `${i + 1} / ${gal.length}`;
    thumbs.forEach((b, n) => b.classList.toggle('on', n === i)); thumbs[i].scrollIntoView({ block: 'nearest', inline: 'center' }); };
  go(i);
  const close = () => { box.classList.remove('open'); document.body.style.overflow = ''; removeEventListener('keydown', key); setTimeout(() => box.remove(), 300); };
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); };
  addEventListener('keydown', key);
  box.querySelector('.t-lbx').onclick = close;
  thumbs.forEach(b => b.onclick = () => go(+b.dataset.k));
  const st = box.querySelector('.t-lbstage');
  st.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; x0 = e.clientX; dx = 0; track.style.transition = 'none'; st.setPointerCapture(e.pointerId); });
  st.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; track.style.transform = `translate3d(calc(${-i * 100}% + ${dx}px),0,0)`; });
  const end = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); else go(i); };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  return () => { if (box.isConnected) { document.body.style.overflow = ''; box.remove(); } removeEventListener('keydown', key); };
}

/* ============================== #enquire-<id> ============================== */
PMA.route('enquire-*', (el, id) => {
  const L = D().list; let t = byId(id) || null;
  const prevSel = ss.get('trip.sel', null);
  const draft = ss.get('trip.draft', {});
  const f = Object.assign({ dest: t ? t.id : 'help', dep: '', n: 2, first: '', last: '', cc: '+44', phone: '', email: '', budget: '', room: '', notes: '', consent: false }, draft.dest === (t ? t.id : 'help') ? draft : {});
  if (t && prevSel && prevSel.id === t.id) { const d = t.departures[prevSel.dep]; if (d && !f.dep) f.dep = d.d; if (prevSel.n) f.n = prevSel.n; if (prevSel.room === 'single' && !f.room) f.room = 'single'; }
  let step = 1; const offs = [];
  const cur = () => byId(f.dest);
  el.innerHTML = `
  <section class="t-eq" style="${t ? moodVars(t) : '--a:#0b2a18;--b:#1c7a3c;--c:#3CF04A'}">
    <div class="t-eqbg t-ph" style="${t ? phStyle(t) : ''}"></div>
    <div class="wrap t-eqwrap">
      <div class="t-eqhead">
        <a class="t-back" href="${t ? '#trip-' + t.id : '#trips'}">${t ? esc(t.name) : 'All trips'}</a>
        ${kicker('Enquiry · 2 minutes, no payment')}
        <h1>${t ? `Let's plan <span class="acc">${esc(t.name.split(/ [&,]/)[0])}</span>` : `Let's find your <span class="acc">place</span>`}</h1>
      </div>
      <div class="t-eqgrid">
        <form class="t-form" id="t-form" novalidate>
          <div class="t-prog"><div class="t-pbar"><i id="t-pfill"></i></div>
            <ol>${['Trip', 'You', 'Details'].map((s, k) => `<li data-s="${k + 1}"><b>${ic(['pin', 'users', 'chat'][k], 16)}</b>${s}</li>`).join('')}</ol></div>
          <div class="t-steps3">
            <fieldset class="t-fs" data-s="1"><legend>Your trip</legend>
              <label class="t-fl">Destination<select name="dest" id="t-dest"><option value="help">Not sure yet, help me choose</option>${L.map(x => `<option value="${x.id}">${esc(x.name)} · ${esc(x.country)}</option>`).join('')}</select></label>
              <div class="t-fl"><span>Departure date</span><div class="t-depc" id="t-depc" role="radiogroup" aria-label="Departure date"></div><em class="t-err" data-for="dep"></em></div>
              <div class="t-fl"><span>Travellers</span><div class="t-step big"><button type="button" data-n="-1" aria-label="Fewer travellers">−</button><output id="t-en">${f.n}</output><button type="button" data-n="1" aria-label="More travellers">+</button></div></div>
            </fieldset>
            <fieldset class="t-fs" data-s="2"><legend>About you</legend>
              <div class="t-r2"><label class="t-fl">First name<input name="first" autocomplete="given-name" placeholder="James"><em class="t-err" data-for="first"></em></label>
              <label class="t-fl">Last name<input name="last" autocomplete="family-name" placeholder="Wilson"><em class="t-err" data-for="last"></em></label></div>
              <label class="t-fl">WhatsApp number<div class="t-phone"><select name="cc" aria-label="Country code">${[['+44', 'UK'], ['+20', 'EG'], ['+971', 'AE'], ['+966', 'SA'], ['+965', 'KW'], ['+974', 'QA'], ['+1', 'US']].map(([c, n]) => `<option value="${c}">${n} ${c}</option>`).join('')}</select><input name="phone" inputmode="tel" autocomplete="tel-national" placeholder="7700 900123"></div><em class="t-err" data-for="phone"></em></label>
              <label class="t-fl">Email<input name="email" type="email" autocomplete="email" placeholder="you@example.com"><em class="t-err" data-for="email"></em></label>
              <p class="t-hint">${ic('chat', 16)} We reply on WhatsApp first. No spam, ever.</p>
            </fieldset>
            <fieldset class="t-fs" data-s="3"><legend>A few details</legend>
              <div class="t-fl"><span>Budget per person</span><div class="t-opts" data-g="budget">${['Under £1,000', '£1,000 - £2,000', '£2,000 - £4,000', '£4,000 +'].map(b => `<button type="button" data-v="${b}">${b}</button>`).join('')}</div><em class="t-err" data-for="budget"></em></div>
              <div class="t-fl"><span>Room type</span><div class="t-opts" data-g="room">${[['shared', 'Sharing (twin)'], ['double', 'Double, with partner'], ['single', 'Single room']].map(([v, l]) => `<button type="button" data-v="${v}">${l}</button>`).join('')}</div><em class="t-err" data-for="room"></em></div>
              <label class="t-fl">Anything we should know?<textarea name="notes" rows="3" placeholder="Dietary needs, flights from the UK, private dates..."></textarea></label>
              <label class="t-consent"><input type="checkbox" name="consent"><span>I agree PMA Life can contact me on WhatsApp, SMS and email about this trip.</span></label><em class="t-err" data-for="consent"></em>
            </fieldset>
          </div>
          <div class="t-nav"><button type="button" class="btn ghost" id="t-prev">Back</button><button type="submit" class="btn" id="t-next">Continue</button></div>
        </form>
        <aside class="t-sum" id="t-sum"></aside>
      </div>
    </div>
  </section>`;
  const form = el.querySelector('#t-form');
  form.dest.value = f.dest; form.first.value = f.first; form.last.value = f.last; form.cc.value = f.cc; form.phone.value = f.phone; form.email.value = f.email; form.notes.value = f.notes; form.consent.checked = !!f.consent;
  const save = () => ss.set('trip.draft', f);

  const depChips = () => { const x = cur(); const opts = x ? x.departures.map(d => [d.d, fmtS(d.d), d.spots <= 4 ? `${d.spots} left` : 'Open']) : [];
    opts.push(['flexible', "I'm flexible", 'Any date']); opts.push(['private', 'Private dates', 'Just us']);
    if (!opts.some(o => o[0] === f.dep)) f.dep = '';
    el.querySelector('#t-depc').innerHTML = opts.map(([v, a, b]) => `<button type="button" role="radio" aria-checked="${f.dep === v}" class="${f.dep === v ? 'on' : ''}" data-v="${v}"><b>${a}</b><small>${b}</small></button>`).join('');
    el.querySelectorAll('#t-depc button').forEach(b => b.onclick = () => { f.dep = b.dataset.v; err('dep', ''); depChips(); summary(); save(); }); };
  const opts = () => el.querySelectorAll('.t-opts').forEach(g => g.querySelectorAll('button').forEach(b => { b.classList.toggle('on', f[g.dataset.g] === b.dataset.v); b.onclick = () => { f[g.dataset.g] = b.dataset.v; err(g.dataset.g, ''); opts(); summary(); save(); }; }));
  const est = () => { const x = cur(); if (!x) return 0; const d = x.departures.find(q => q.d === f.dep); return (x.priceFrom + (d ? d.add : 0) + (f.room === 'single' ? x.single : 0)) * f.n; };
  const summary = () => { const x = cur(); const s = el.querySelector('#t-sum');
    const depTxt = !f.dep ? 'Choose a date' : f.dep === 'flexible' ? 'Flexible dates' : f.dep === 'private' ? 'Private dates' : x ? range(x, f.dep) : '';
    s.style.cssText = x ? moodVars(x) : '';
    s.innerHTML = `<div class="t-sumph t-ph" style="${x ? phStyle(x, 1) : ''}"><span>${x ? esc(x.country) : 'Any destination'}</span></div>
      <div class="t-sumb"><small>Your trip</small><h3>${x ? esc(x.name) : 'Help me choose'}</h3>
      <ul><li>${ic('cal', 18)}<span>${esc(depTxt)}</span></li><li>${ic('users', 18)}<span>${f.n} ${f.n > 1 ? 'travellers' : 'traveller'}</span></li>
      ${x ? `<li>${ic('moon', 18)}<span>${x.nights} nights · ${esc(x.hotel.name)}</span></li>` : ''}${f.room ? `<li>${ic('hotel', 18)}<span>${f.room === 'single' ? 'Single room' : f.room === 'double' ? 'Double room' : 'Sharing (twin)'}</span></li>` : ''}</ul>
      ${x ? `<div class="t-sumtot"><small>Estimated total</small><b>${PMA.money(est())}</b></div>` : `<p>Share dates and budget, we send two or three ideas.</p>`}
      <div class="t-sumok"><span>${ic('shield', 16)} No payment today</span><span>${ic('chat', 16)} WhatsApp reply in 24h</span></div></div>`; };

  const err = (k, m) => { const e = el.querySelector(`.t-err[data-for="${k}"]`); if (e) e.textContent = m; const inp = form.elements[k]; if (inp && inp.classList) inp.classList.toggle('bad', !!m); };
  const validate = s => { let ok = true; const bad = (k, m) => { err(k, m); ok = false; };
    if (s === 1) { if (!f.dep) bad('dep', 'Pick a date, or choose "I\'m flexible".'); }
    if (s === 2) { f.first = form.first.value.trim(); f.last = form.last.value.trim(); f.phone = form.phone.value.replace(/[^\d]/g, ''); f.email = form.email.value.trim(); f.cc = form.cc.value;
      err('first', ''); err('last', ''); err('phone', ''); err('email', '');
      if (f.first.length < 2) bad('first', 'Your first name, please.');
      if (f.last.length < 1) bad('last', 'And your last name.');
      if (f.phone.length < 7 || f.phone.length > 12) bad('phone', 'A WhatsApp number we can reach, 7-12 digits.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) bad('email', 'That email does not look right.'); }
    if (s === 3) { f.notes = form.notes.value.trim(); f.consent = form.consent.checked;
      if (!f.budget) bad('budget', 'Choose a rough budget, it helps us plan.');
      if (!f.room) bad('room', 'Pick a room type.');
      if (!f.consent) bad('consent', 'We need your OK to contact you.'); else err('consent', ''); }
    save();
    if (!ok) { const fs = el.querySelector(`.t-fs[data-s="${s}"]`); fs.classList.remove('t-shake'); void fs.offsetWidth; fs.classList.add('t-shake'); const firstBad = fs.querySelector('.bad, .t-err:not(:empty)'); firstBad && firstBad.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    return ok; };
  const show = s => { step = s;
    el.querySelectorAll('.t-fs').forEach(fs => fs.classList.toggle('on', +fs.dataset.s === s));
    el.querySelectorAll('.t-prog li').forEach(li => { li.classList.toggle('on', +li.dataset.s === s); li.classList.toggle('done', +li.dataset.s < s); });
    el.querySelector('#t-pfill').style.width = ((s - 1) / 2 * 100 || 6) + '%';
    el.querySelector('#t-prev').style.visibility = s > 1 ? 'visible' : 'hidden';
    el.querySelector('#t-next').innerHTML = s < 3 ? 'Continue' : 'Send my enquiry';
    const top = form.getBoundingClientRect().top; if (top < 70) scrollBy({ top: top - 90, behavior: 'smooth' }); };

  form.dest.addEventListener('change', () => { f.dest = form.dest.value; depChips(); summary(); save(); });
  el.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { f.n = Math.max(1, Math.min(16, f.n + +b.dataset.n)); el.querySelector('#t-en').textContent = f.n; summary(); save(); }));
  ['first', 'last', 'phone', 'email', 'notes'].forEach(k => form[k].addEventListener('input', () => { f[k] = form[k].value; err(k, ''); save(); }));
  form.cc.addEventListener('change', () => { f.cc = form.cc.value; save(); });
  form.consent.addEventListener('change', () => { f.consent = form.consent.checked; if (f.consent) err('consent', ''); save(); });
  el.querySelector('#t-prev').addEventListener('click', () => show(Math.max(1, step - 1)));
  let sending = false;
  form.addEventListener('submit', e => { e.preventDefault(); if (sending) return;
    if (!validate(step)) return;
    if (step < 3) { show(step + 1); return; }
    sending = true; const b = el.querySelector('#t-next'); b.classList.add('t-loading'); b.innerHTML = '<i class="t-spin"></i> Sending…';
    const x = cur();
    const lead = { ...f, destName: x ? x.name : 'Help me choose', ref: 'PMA-TR-' + Math.floor(1000 + Math.random() * 9000), at: Date.now(), est: est(),
      depText: f.dep === 'flexible' ? 'Flexible dates' : f.dep === 'private' ? 'Private dates' : x ? range(x, f.dep) : f.dep };
    const to = setTimeout(() => { ss.set('trips.lead', lead); ss.set('trip.draft', {}); PMA.go('thanks-' + (x ? x.id : 'help')); }, 900);
    offs.push(() => clearTimeout(to)); });
  depChips(); opts(); summary(); show(1);
  return () => offs.forEach(fn => fn());
});

/* ============================== #thanks-<id> ============================== */
PMA.route('thanks-*', (el, id) => {
  const t = byId(id); const lead = ss.get('trips.lead', null); const offs = [];
  const name = lead && lead.first ? lead.first : 'friend';
  const phone = lead && lead.phone ? `${lead.cc} ${lead.phone}` : 'your WhatsApp';
  const tl = [['Within 24 hours', 'A real person WhatsApps you to say hello.', 'chat'],
    ['Within 48 hours', 'Your plan and quote in one message.', 'cal'],
    ['When you are ready', 'A 20% deposit secures your place.', 'shield'],
    ['Two weeks before', 'Group call, packing list and travel chat.', 'users'],
    ['Then', 'You go. We handle the rest.', 'plane']];
  el.innerHTML = `
  <section class="t-ty" style="${t ? moodVars(t) : '--a:#0b2a18;--b:#1c7a3c;--c:#3CF04A'}">
    <canvas class="t-conf" aria-hidden="true"></canvas>
    <div class="t-tybg t-ph" style="${t ? phStyle(t) : ''}"></div>
    <div class="wrap t-tywrap">
      <div class="t-tyhead">
        <svg class="t-check" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><path d="M36 62l16 16 32-36"/></svg>
        ${kicker(lead ? 'Enquiry received · ' + lead.ref : 'Enquiry received')}
        <h1>Thank you, <span class="acc">${esc(name)}.</span></h1>
        <p class="t-tylead">We will WhatsApp you within 24 hours on <b>${esc(phone)}</b>.</p>
      </div>
      <div class="t-tygrid">
        <div class="t-tl"><h2>What happens <span class="acc">next</span></h2><ol>${tl.map(([a, b, k], i) => `<li class="rv" style="--i:${i}"><span class="t-tlic">${ic(k, 20)}</span><div><b>${a}</b><p>${b}</p></div></li>`).join('')}</ol></div>
        <aside class="t-tysum rv">
          ${t ? `<div class="t-sumph t-ph" style="${phStyle(t, 1)}"><span>${esc(t.country)}</span></div>` : ''}
          <div class="t-sumb"><small>Your enquiry</small><h3>${esc(lead ? lead.destName : t ? t.name : 'Your trip')}</h3>
          ${lead ? `<ul><li>${ic('cal', 18)}<span>${esc(lead.depText || '')}</span></li><li>${ic('users', 18)}<span>${lead.n} ${lead.n > 1 ? 'travellers' : 'traveller'}</span></li>
            <li>${ic('chat', 18)}<span>${esc(lead.cc + ' ' + lead.phone)}</span></li><li>${ic('hotel', 18)}<span>${esc(lead.budget)} · ${lead.room === 'single' ? 'Single room' : lead.room === 'double' ? 'Double room' : 'Sharing'}</span></li></ul>
            ${lead.est ? `<div class="t-sumtot"><small>Estimated total</small><b>${PMA.money(lead.est)}</b></div>` : ''}` : `<p>Your details are with our travel team.</p>`}</div>
        </aside>
      </div>
      <div class="t-tyact rv">
        <a class="btn" href="#community">${ic('users', 18)} Join the free community</a>
        <a class="btn ghost" href="#shop">${ic('bag', 18)} Browse the shop</a>
        <a class="btn ghost" href="#home">${ic('home', 18)} Back home</a>
      </div>
      <p class="t-tyshare">Past travellers share tips in the free community.</p>
    </div>
  </section>`;
  offs.push(confetti(el.querySelector('.t-conf'), t ? [t.mood.c, t.mood.b] : []));
  return () => offs.forEach(f => f());
});

function confetti(cv, extra) {
  if (PMA.reduced) { cv.remove(); return () => {}; }
  const g = cv.getContext('2d'); const dpr = Math.min(2, devicePixelRatio || 1); let w, h, raf = 0;
  const size = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const cols = V === 'A' ? ['#3CF04A', '#19c24a', '#ffffff', '#e9c46a', ...extra] : ['#A6F23A', '#0e7a3a', '#0b3d22', '#e9c46a', '#ff7a59', ...extra];
  const P = Array.from({ length: 170 }, (_, i) => ({ x: w / 2 + (Math.random() - .5) * 60, y: h * .32, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % cols.length], sh: i % 3 }));
  const t0 = performance.now();
  const loop = now => { const el = now - t0; g.clearRect(0, 0, w, h); let alive = 0;
    P.forEach(p => { p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; if (p.y < h + 20) alive++;
      g.save(); g.globalAlpha = Math.max(0, 1 - el / 4200); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
      if (p.sh === 0) g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); else if (p.sh === 1) { g.beginPath(); g.arc(0, 0, p.s / 3, 0, 7); g.fill(); } else { g.beginPath(); g.moveTo(0, -p.s / 2); g.lineTo(p.s / 2, p.s / 2); g.lineTo(-p.s / 2, p.s / 2); g.fill(); }
      g.restore(); });
    if (alive && el < 4500) raf = requestAnimationFrame(loop); else g.clearRect(0, 0, w, h); };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
}
})();
