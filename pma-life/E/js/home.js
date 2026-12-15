/* PMA Life - HOME, Variation E "Bento" (CSS prefix b-).
   The whole home page is one modular grid of tiles in mixed sizes. Every tile is one idea and opens its page
   (app.js morphs the tile into the page with the View Transitions API, with a fade fallback).
   Tiles: Matt hero, playing reel, four topics, trips (swipe, pop-out landmark), quote, community, live event,
   store + two product tiles, join. On phones the grid drops to two columns with a bottom tab bar (app.js).
   No scroll handlers: videos play/pause with IntersectionObserver; swipe rows are native scroll-snap. */
(() => {
const H = () => (window.PMA_DATA && window.PMA_DATA.home) || {};
const D = k => (window.PMA_DATA && window.PMA_DATA[k]) || {};
const esc = s => PMA.esc(s);
const img = p => p ? PMA.img(p) : '';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const TOPIC = { business: 'Business', confidence: 'Confidence', health: 'Health & Food', fitness: 'Fitness', mindset: 'Mindset' };

const ICONS = {
  business: 'M3 20h18M6 16v-5M11 16V8M16 16v-8M20 5l-6 5-4-3-6 5',
  confidence: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z',
  health: 'M7 3h10l-1.5 18h-7zM7.5 8h9M12 3c0-1 1-2 3-2',
  fitness: 'M2 12h3M19 12h3M5 8v8M19 8v8M8 6v12M16 6v12M8 12h8',
  plane: 'M2 16l20-8-6 12-3-5-5-1z',
  users: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 010 6.4M18 14.2c2.1.6 3.5 2.6 3.5 5.8',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2',
  quote: 'M10 7H6a2 2 0 00-2 2v4h5v5H4M20 7h-4a2 2 0 00-2 2v4h5v5h-5',
  cal: 'M4 6h16v14H4zM4 10h16M9 3v5M15 3v5',
  play: 'M8 5v14l11-7z',
  sound: 'M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 010 7',
  shuffle: 'M4 7h3c5 0 5 10 10 10h3M4 17h3c1.6 0 2.6-1 3.4-2.3M13.6 9.3C14.4 8 15.4 7 17 7h3M18 4l3 3-3 3M18 14l3 3-3 3',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5zM5 21h14'
};
const ic = (k, s = 22, w = 1.9) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${ICONS[k]}" fill="${k === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const go = '<span class="b-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

/* shop + trip facts come from their own pages' data so names and prices always match */
function prod(id) {
  const S = D('shop'); const q = (S.products || []).find(p => p.id === id); if (!q) return null;
  const name = (q.br && q.n.startsWith(q.br) ? q.n.slice(q.br.length).trim() : q.n).split(' - ')[0].replace(/\s*\(.*\)$/, '');
  return { id, br: q.br || '', name, p: q.p, w: q.w || 0, img: (S.img || {})[id] || '' };
}
function trip(id) {
  const t = (H().trips || []).find(x => x.id === id) || { id, t: id };
  const L = (D('trips').list || []).find(x => x.id === id);
  return { ...t, name: L ? L.name : t.t, country: L ? L.country : t.c, nights: L ? L.nights : t.nights, from: L ? L.priceFrom : t.from, line: L ? L.tagline : t.line };
}
function mixReels(R) {
  const by = {}; R.forEach(r => (by[r.pillar] = by[r.pillar] || []).push(r));
  const keys = Object.keys(by); const out = [];
  while (out.length < R.length) keys.forEach(k => { const x = by[k].shift(); if (x) out.push(x); });
  return out;
}

/* burger menu: studio photos of Matt only, so the Health tile gets a food photo (runs before app.js builds the menu) */
(() => { const M = window.PMA_DATA && window.PMA_DATA.menu;
  if (M && M.pillars) M.pillars = M.pillars.map(x => x.h === 'health' ? { ...x, img: 'img/smoothies/green-sunlit.webp' } : x); })();

/* real member photos for the avatar stacks (round 5); initials stay underneath as the fallback */
const HERO_FACES = ['img/people/ali.webp', 'img/people/chris.webp', 'img/people/daniel.webp', 'img/people/liam.webp'];

/* ---------- tiles ---------- */
const heroTile = d => `<div class="tile bt-hero" style="grid-area:hero">
    <img class="bt-hero-img" src="${img('img/matt/pro-hero-a.webp')}" alt="Matt Milchard, founder of PMA Life" fetchpriority="high">
    <div class="bt-hero-shade"></div>
    <div class="bt-hero-copy">
      <h1>A way to<br><span>live life.</span></h1>
      <p>Business, confidence, health and fitness, with Matt Milchard.</p>
      <div class="b-ctas"><a class="b-btn lime" href="#community">Join free</a><button class="b-btn glass" data-reel="0">${ic('play', 16)} Watch Matt</button></div>
    </div>
    <div class="bt-hero-proof"><span class="b-stack">${(d.hero.proof.initials || []).slice(0, 4).map(([n, c], k) => `<i style="--c:${c}">${esc(n)}${HERO_FACES[k] ? `<img src="${img(HERO_FACES[k])}" alt="" width="26" height="26" decoding="async" onerror="this.remove()">` : ''}</i>`).join('')}</span>
      <span><b>${esc(d.hero.proof.members)}</b> members · <b>${esc(d.hero.proof.rating)}</b> ★</span></div>
  </div>`;

const reelTile = R => `<div class="tile bt-reel" style="grid-area:reel" id="b-reel">
    <video muted playsinline preload="none" poster="${img(R[0].poster)}" data-i="0"></video>
    <div class="bt-reel-shade"></div>
    <div class="bt-reel-txt"><small id="b-reel-k">${esc(TOPIC[R[0].pillar] || '')}</small><b id="b-reel-t">${esc(R[0].title)}</b></div>
    <div class="bt-reel-bar"><i id="b-reel-bar"></i></div>
    <button class="bt-reel-tap" data-reel="cur" aria-label="Watch with sound">${'<span>' + ic('sound', 18) + ' Tap for sound</span>'}</button>
  </div>`;

function topicTile(p, area) {
  const look = { business: 'ink', confidence: 'photo', health: 'lime', fitness: 'photo' }[p.h];
  const pop = p.h === 'health' ? `<span class="bt-pop bt-pop-a"><img src="${img('img/ingredients/avocado.webp')}" alt="" loading="lazy"></span><span class="bt-pop bt-pop-b"><img src="${img('img/ingredients/banana.webp')}" alt="" loading="lazy"></span>`
    : p.h === 'business' ? `<svg class="bt-spark" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="bspk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3CF04A" stop-opacity=".35"/><stop offset="1" stop-color="#3CF04A" stop-opacity="0"/></linearGradient></defs><path d="M0 80 L25 72 L50 76 L75 58 L100 62 L125 44 L150 48 L175 24 L200 10 L200 90 L0 90Z" fill="url(#bspk)"/><path class="ln" d="M0 80 L25 72 L50 76 L75 58 L100 62 L125 44 L150 48 L175 24 L200 10" fill="none" stroke="#3CF04A" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>` : '';
  return `<a class="tile bt-topic is-${look} bk-${p.h}" style="grid-area:${area}" href="#${p.h}">
    ${look === 'photo' ? `<img class="bt-bgimg" src="${img(p.img)}" alt="" loading="lazy"><span class="bt-shade"></span>` : ''}${pop}
    <span class="b-ic">${ic(p.h, 22)}</span>${go}
    <span class="bt-topic-txt"><b>${esc(p.h === 'fitness' ? 'Fitness' : p.t)}</b><small>${esc(p.promise)}</small></span>
  </a>`;
}

function tripTile() {
  const ids = ['dubai', 'japan', 'bali', 'malaysia', 'cairo'];
  const T = ids.map(trip);
  const pop = (H().auto && H().auto.pop) || {};
  return `<div class="tile bt-trips" style="grid-area:trip">
    <div class="bt-trips-head"><span class="b-ic sm">${ic('plane', 18)}</span><a href="#trips">Trips</a></div>
    <div class="bt-trips-row" tabindex="0" aria-label="Trips, swipe for more">
      ${T.map(t => { const P = pop[t.id] || t.pop || {}; return `<a class="bt-trip" href="#trip-${t.id}" style="--ft:${+P.ft || 18}%;--ox:${+P.ox || 50}%;--oy:${+P.oy || 100}%">
        <span class="bt-trip-card"><img src="${img(P.bg || ('img/popout/' + t.id + '-bg.webp'))}" alt="" width="600" height="750" loading="lazy" decoding="async"><span class="bt-shade"></span></span>
        <span class="bt-trip-fg"><img src="${img(P.fg || ('img/popout/' + t.id + '-fg.webp'))}" alt="" width="600" height="750" loading="lazy" decoding="async"></span>
        <span class="bt-trip-txt"><b>${esc(t.t)}</b><small>${t.nights} nights · from ${PMA.money(t.from)}</small></span>
      </a>`; }).join('')}
    </div>
    <div class="b-track"><i></i></div>
  </div>`;
}

function quoteTile(d) {
  const Q = d.quotes || []; const i = Math.floor(Date.now() / 864e5) % (Q.length || 1);
  return `<div class="tile bt-quote" style="grid-area:quot" data-i="${i}">
    <span class="bt-quote-mark" aria-hidden="true">“</span>
    <blockquote id="b-quote">${esc(Q[i] || '')}</blockquote>
    <div class="bt-quote-foot"><img src="${img('img/matt/pro-host.webp')}" alt="" loading="lazy"><span><b>Matt Milchard</b><small>Today's line</small></span>
      <button class="b-iconbtn" id="b-qnext" aria-label="Another line">${ic('shuffle', 18)}</button></div>
  </div>`;
}

function commTile() {
  const C = D('community'); const M = (C.members || []).filter(m => !m.admin).slice(0, 7);
  const cols = ['#3CF04A', '#FFC94D', '#7FD3FF', '#FF8A5C', '#B892FF', '#FF7EB3', '#9BE7C4'];
  return `<a class="tile bt-comm" style="grid-area:comm" href="#community">
    <span class="b-ic">${ic('users', 22)}</span>${go}
    <span class="bt-comm-faces">${M.map((m, i) => `<i style="--c:${cols[i % cols.length]};--i:${i}">${esc(m.n.split(' ').map(x => x[0]).join(''))}${m.ph ? `<img src="${img(m.ph)}" alt="" width="44" height="44" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</i>`).join('')}</span>
    <span class="bt-comm-num"><b>${(C.memberCount || 2418).toLocaleString('en-GB')}</b><small>people showing up</small></span>
    <span class="bt-comm-cta"><span class="lg">Join the free community</span><span class="sm">Join free</span></span>
  </a>`;
}

function liveTile() {
  const E = (D('community').events || [])[0] || { title: 'Monday Mindset Live', day: 'Mon', date: 15, mon: 'DEC', time: '7:00 pm UK', going: 312 };
  return `<a class="tile bt-live" style="grid-area:live" href="#community-events">
    <span class="bt-date"><small>${esc(E.day)}</small><b>${esc(E.date)}</b><small>${esc(E.mon)}</small></span>
    <span class="bt-live-txt"><small>${ic('cal', 14)} Next live with Matt</small><b>${esc(E.title)}</b><span>${esc(E.time)} · ${esc(E.going)} going</span></span>
    ${go}
  </a>`;
}

function shopTile() {
  const picks = ['atomic-habits', 'ag1-greens', 'rogue-kettlebell'].map(prod).filter(Boolean);
  return `<a class="tile bt-shop" style="grid-area:shop" href="#shop">
    <span class="bt-shop-txt"><span class="b-ic">${ic('bag', 22)}</span><b>The PMA store</b><small>The kit Matt uses every week.</small><span class="b-btn ink sm">Open the store</span></span>
    <span class="bt-shelf">${picks.map((p, i) => `<span class="bt-shelf-item" style="--i:${i}"><img src="${img(p.img)}" alt="${esc(p.name)}" loading="lazy"></span>`).join('')}</span>
  </a>`;
}

const prodTile = (id, area, tone) => { const p = prod(id); if (!p) return ''; return `<a class="tile bt-prod is-${tone}" style="grid-area:${area}" href="#product-${p.id}">
    <span class="bt-prod-stage"></span><span class="bt-prod-img"><img src="${img(p.img)}" alt="" loading="lazy"></span>
    <span class="bt-prod-txt"><small>${esc(p.br)}</small><b>${esc(p.name.split(' ').slice(0, 3).join(' '))}</b><span>${PMA.money(p.p)}${p.w > p.p ? ` <s>${PMA.money(p.w)}</s>` : ''}</span></span>
  </a>`; };

function joinTile() {
  const P = D('community').plans || {}; const inner = P.inner || { monthly: 1499, trial: 7 };
  return `<div class="tile bt-join" style="grid-area:join">
    <div class="bt-join-copy"><img src="${img('brand/logo-light.png')}" alt="" class="bt-join-logo"><h2>Start free.<br><span>Go all in later.</span></h2></div>
    <a class="bt-plan" href="#community"><span class="b-ic sm">${ic('users', 18)}</span><b>Free community</b><small>Channels, starter courses, Monday Live.</small><span class="b-btn lime">Join free</span></a>
    <a class="bt-plan is-inner" href="#community-pricing"><span class="b-ic sm">${ic('crown', 18)}</span><b>Inner Circle</b><small>${PMA.money(inner.monthly)} a month. Every course, weekly calls.</small><span class="b-btn ghost">Try ${inner.trial} days free</span></a>
  </div>`;
}

/* ---------- reel tile + full-screen player ---------- */
function reelBlock(root, R) {
  const box = root.querySelector('#b-reel'); if (!box) return () => {};
  const v = box.querySelector('video'), bar = root.querySelector('#b-reel-bar');
  let i = 0, on = false;
  const load = n => { i = (n + R.length) % R.length; v.poster = img(R[i].poster); v.src = img(R[i].file); v.dataset.i = i;
    root.querySelector('#b-reel-t').textContent = R[i].title; root.querySelector('#b-reel-k').textContent = TOPIC[R[i].pillar] || ''; };
  const play = () => { if (!v.getAttribute('src')) load(i); v.play().catch(() => {}); };
  let retry = 0; // a failed load retries once, then the tile moves on to the next reel
  v.addEventListener('error', () => { if (retry++ < 1) { v.src = img(R[i].file) + '?r=' + Date.now(); if (on) v.play().catch(() => {}); } else { retry = 0; load(i + 1); if (on) v.play().catch(() => {}); } });
  const tick = () => { if (v.duration) bar.style.transform = `scaleX(${v.currentTime / v.duration})`; };
  v.addEventListener('timeupdate', tick, { passive: true });
  v.addEventListener('ended', () => { retry = 0; load(i + 1); if (on) play(); });
  const io = new IntersectionObserver(es => es.forEach(e => { on = e.isIntersecting; if (on && !PMA.reduced) play(); else v.pause(); }), { threshold: .35 });
  io.observe(box);
  root.addEventListener('click', e => { const b = e.target.closest('[data-reel]'); if (!b) return; e.preventDefault();
    openPlayer(R, b.dataset.reel === 'cur' ? i : +b.dataset.reel, v); });
  return () => { io.disconnect(); v.pause(); v.removeAttribute('src'); v.load(); closePlayer(); };
}

/* full-screen swipe-up player. ONE <video> element moves from slide to slide (round 5, Sam: "make every reel work, sound
   on"): the tap that opens the player unlocks sound for that element, so on iPhone every next reel keeps its sound. Each
   slide shows its poster until the video arrives. A swipe of more than 50px moves exactly one reel. */
let playerCleanup = null;
function closePlayer() { if (playerCleanup) { const f = playerCleanup; playerCleanup = null; f(); } }
function openPlayer(R, start, tileVid) {
  closePlayer(); if (tileVid) tileVid.pause();
  const ov = document.createElement('div'); ov.className = 'b-player'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Matt\'s reels');
  ov.innerHTML = `<div class="b-pl-scroll">${R.map((r, n) => `<section class="b-pl-slide" data-i="${n}">
      <div class="b-pl-frame"><img class="b-pl-poster" src="${img(r.poster)}" alt="" loading="${Math.abs(n - start) <= 1 ? 'eager' : 'lazy'}" decoding="async">
        <div class="b-pl-bar"><i></i></div>
        <div class="b-pl-info"><span class="b-tag">${esc(TOPIC[r.pillar] || r.pillar)}</span><b>${esc(r.title)}</b>
          <a class="b-btn lime sm" href="#${TOPIC[r.pillar] && r.pillar !== 'mindset' ? r.pillar : 'community'}">${r.pillar !== 'mindset' && TOPIC[r.pillar] ? 'More on ' + TOPIC[r.pillar] : 'Join the community'}</a></div>
        <button class="b-pl-tap" aria-label="Pause or play"></button>
      </div></section>`).join('')}</div>
    <button class="b-pl-x" aria-label="Close">×</button>
    <button class="b-pl-mute" aria-label="Sound on or off"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w" d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="x" d="M17 9l5 6M22 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <span class="b-pl-hint">Swipe up for the next one</span>`;
  const pv = document.createElement('video'); pv.className = 'b-pl-video'; pv.playsInline = true; pv.setAttribute('playsinline', ''); pv.setAttribute('webkit-playsinline', ''); pv.loop = true; pv.preload = 'auto';
  document.body.appendChild(ov); document.body.classList.add('b-noscroll');
  requestAnimationFrame(() => ov.classList.add('open'));
  const sc = ov.querySelector('.b-pl-scroll'), slides = [...ov.querySelectorAll('.b-pl-slide')];
  let muted = false, cur = -1, raf = 0, retry = 0;
  const paint = () => ov.classList.toggle('muted', muted);
  const play = () => { pv.muted = muted; const pr = pv.play(); if (pr) pr.then(() => ov.classList.remove('paused')).catch(err => {
    if (err && err.name === 'NotAllowedError' && !muted) { muted = true; paint(); pv.muted = true; pv.play().catch(() => {}); } }); };
  function activate(n) {
    if (n === cur || n < 0 || n >= slides.length) return; cur = n;
    const fr = slides[n].querySelector('.b-pl-frame'); fr.insertBefore(pv, fr.querySelector('.b-pl-bar'));
    slides[n].querySelector('.b-pl-bar i').style.transform = 'scaleX(0)'; ov.classList.remove('paused'); retry = 0;
    pv.poster = img(R[n].poster); pv.src = img(R[n].file); play();
    [n - 1, n + 1].forEach(j => { const im = slides[j] && slides[j].querySelector('.b-pl-poster'); if (im) im.loading = 'eager'; });
  }
  // a stalled or failed load gets one fresh retry, so no reel stays black
  pv.addEventListener('error', () => { if (retry++ < 1 && cur >= 0) { pv.src = img(R[cur].file) + '?r=' + Date.now(); play(); } });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > .6) activate(+e.target.dataset.i); }), { root: sc, threshold: [.6] });
  slides.forEach(s => io.observe(s));
  sc.scrollTop = start * sc.clientHeight; activate(start);
  const step = dlt => { const t = clamp(cur + dlt, 0, slides.length - 1); sc.scrollTo({ top: t * sc.clientHeight, behavior: 'smooth' }); activate(t); };
  // a short or slow swipe (more than 50px) still moves one reel; native snap alone springs back below half a screen
  let ty = null, t0 = 0, from = 0;
  const ts = e => { ty = e.touches[0].clientY; t0 = Date.now(); from = Math.round(sc.scrollTop / sc.clientHeight); };
  const te = e => { if (ty === null) return; const dy = ty - e.changedTouches[0].clientY; ty = null; if (Math.abs(dy) < 50 || Date.now() - t0 > 900) return;
    const t = clamp(from + Math.sign(dy), 0, slides.length - 1); setTimeout(() => { if (Math.abs(sc.scrollTop - t * sc.clientHeight) > 2) sc.scrollTo({ top: t * sc.clientHeight, behavior: 'smooth' }); activate(t); }, 60); };
  sc.addEventListener('touchstart', ts, { passive: true }); sc.addEventListener('touchend', te, { passive: true });
  const tick = () => { if (cur >= 0 && pv.duration) slides[cur].querySelector('.b-pl-bar i').style.transform = `scaleX(${pv.currentTime / pv.duration})`; raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  const key = e => { if (e.key === 'ArrowDown') { e.preventDefault(); step(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); step(-1); } else if (e.key === 'Escape') closePlayer(); };
  addEventListener('keydown', key);
  ov.onclick = e => {
    if (e.target.closest('.b-pl-x')) return closePlayer();
    if (e.target.closest('.b-pl-mute')) { muted = !muted; pv.muted = muted; if (!muted && pv.paused) play(); paint(); return; }
    if (e.target.closest('.b-pl-tap')) { if (pv.paused) play(); else pv.pause(); ov.classList.toggle('paused', pv.paused); return; }
    if (e.target.closest('a')) closePlayer();
  };
  paint();
  playerCleanup = () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('keydown', key); pv.pause(); pv.removeAttribute('src'); pv.load();
    ov.classList.remove('open'); document.body.classList.remove('b-noscroll'); setTimeout(() => ov.remove(), 300); if (tileVid && document.body.contains(tileVid)) tileVid.play().catch(() => {}); };
}

/* ---------- page ---------- */
PMA.route('home', el => {
  const d = H(); const R = mixReels(d.reels || []).slice(0, 10);
  const P = {}; (d.pillars || []).forEach(p => P[p.h] = p);
  el.innerHTML = `<div class="b-home"><div class="bento b-main">
    ${heroTile(d)}${reelTile(R)}
    ${topicTile(P.business, 'biz')}${topicTile(P.confidence, 'conf')}${topicTile(P.health, 'heal')}${topicTile(P.fitness, 'fit')}
    ${tripTile()}${quoteTile(d)}${commTile()}${liveTile()}
    ${shopTile()}${prodTile('theragun', 'p1', 'mint')}${prodTile('stanley-quencher', 'p2', 'sand')}
    ${joinTile()}
  </div></div>`;
  el.querySelectorAll('.tile').forEach((t, n) => { t.classList.add('rv'); t.style.setProperty('--bd', (n % 6) * 60 + 'ms'); });
  const Q = d.quotes || [];
  const qb = el.querySelector('#b-qnext'); if (qb) qb.onclick = () => { const box = el.querySelector('.bt-quote'); const n = (+box.dataset.i + 7) % Q.length; box.dataset.i = n;
    const bq = el.querySelector('#b-quote'); bq.classList.remove('swap'); void bq.offsetWidth; bq.textContent = Q[n]; bq.classList.add('swap'); };
  let off = null; try { off = reelBlock(el, R); } catch (err) { console.error('[home] reel', err); }
  return () => { if (off) off(); };
});
})();
