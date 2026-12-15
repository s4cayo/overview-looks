/* PMA Life - HOME page, Variation C "Simple" (CSS prefix h-).
   A calm, lighter version of B: seven sections, real photos, gentle fade-up reveals only (class rv, handled by app.js).
   Sections: hero (studio photo of Matt), four topics, reels, trips (pop-out landmarks), shop, reviews, community offer.
   No canvas, no three.js, no parallax, no autoplay carousels, no pop-ups. Respects prefers-reduced-motion. */
(() => {
const V = 'B';
const H = () => (window.PMA_DATA && window.PMA_DATA.home) || {};
const esc = s => PMA.esc(s);
const img = p => p ? PMA.img(p) : '';
const reduced = () => PMA.reduced;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const PILLAR_NAMES = { business: 'Business', confidence: 'Confidence', health: 'Health', fitness: 'Fitness', mindset: 'Mindset' };


/* Products: images come from data_home (cut-outs that exist); names + prices come from the shop's own data when it is loaded,
   so the home teaser, the deal and the burger menu always match the store (same id rule: cut-out file base name). */
function shopProduct(x) {
  const S = window.PMA_DATA && window.PMA_DATA.shop; const q = S && S.products && S.products.find(p => p.id === x.id);
  const t = q ? q.n || x.t : x.t, br = (q && q.br) || x.br || '';
  const short = (br && t.startsWith(br) ? t.slice(br.length).trim() : t).replace(/^PMA\s+/, '').split(' - ')[0].split(' ').slice(0, 3).join(' ');
  return q ? { ...x, t, br, short, price: q.p || x.price, was: q.w || x.was || 0 } : { ...x, short };
}
(() => { // runs before app.js builds the menu (DOMContentLoaded)
  const M = window.PMA_DATA && window.PMA_DATA.menu;
  /* C: studio photos of Matt only; the Health tile gets a food photo instead of a kitchen phone still */
  if (M && M.pillars) M.pillars = M.pillars.map(x => x.h === 'health' ? { ...x, img: 'img/smoothies/green-sunlit.webp' } : x);
  if (M && M.shop) M.shop = M.shop.map(m => { const id = m.h.replace('product-', ''); const q = shopProduct({ id, t: m.t, price: 0 });
    return q.price ? { ...m, t: q.t.replace(/^PMA\s+/, '').split(' - ')[0], sub: PMA.money(q.price) } : m; });
})();

/* Burger menu pop-out: app.js builds the menu on DOMContentLoaded (its listener is registered first, so this runs after it).
   Escape tiles get the landmark cut-out over the tile's top edge; Shop tiles lift the product cut-out out of the tile. */
window.addEventListener('DOMContentLoaded', () => { // window listener: runs after app.js's (registered first on window); document listeners would run BEFORE it
  const M = window.PMA_DATA && window.PMA_DATA.menu; if (!M) return;
  (M.trips || []).forEach(t => { if (!t.fg) return; const a = document.querySelector(`#menu .m-trips .mt[href="#${t.h}"]`); if (!a) return;
    a.classList.add('h-poptile'); const f = document.createElement('span'); f.className = 'h-popfg'; f.innerHTML = `<img src="assets/${t.fg}" alt="" loading="lazy">`;
    a.querySelector('.mi').after(f); });
  (M.shop || []).forEach(t => { const a = document.querySelector(`#menu .m-shop .mt[href="#${t.h}"]`); if (a) a.classList.add('h-popprod'); });
});


/* Run fn when el is on screen; returns {on, stop}. Used to pause canvas / three.js / video work off-screen. */
function visible(el, fn, margin = '120px') {
  const st = { on: false };
  const io = new IntersectionObserver(es => es.forEach(e => { st.on = e.isIntersecting; fn && fn(st.on); }), { rootMargin: margin });
  io.observe(el); st.stop = () => io.disconnect(); return st;
}

const svgArrow = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PILLAR_ICONS = {
  business: 'M3 20h18M6 16v-5M11 16V8M16 16v-8M20 5l-6 5-4-3-6 5',
  confidence: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z',
  health: 'M7 3h10l-1.5 18h-7zM7.5 8h9M12 3c0-1 1-2 3-2',
  fitness: 'M2 12h3M19 12h3M5 8v8M19 8v8M8 6v12M16 6v12M8 12h8'
};
Object.assign(PILLAR_ICONS, {
  users: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 010 6.4M18 14.2c2.1.6 3.5 2.6 3.5 5.8',
  target: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12l7-7M16 5h3v3',
  trophy: 'M8 4h8v5a4 4 0 01-8 0zM8 6H4.5a3 3 0 003.5 4M16 6h3.5a3 3 0 01-3.5 4M12 13v4M8.5 20h7M10 17h4v3h-4z',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5zM5 21h14'
});
const icon = (k, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${PILLAR_ICONS[k] || PILLAR_ICONS.confidence}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ph = (g, extra = '') => `style="--g1:${g[0]};--g2:${g[1]};${extra}"`;

/* real member photos in the hero avatar stack (same photos as the community page); initials underneath as a fallback */
const HERO_FACES = ['img/people/ali.webp', 'img/people/chris.webp', 'img/people/daniel.webp', 'img/people/liam.webp', 'img/people/george.webp'];
function heroHTML(d) {
  const p = d.hero.proof;
  return `<section class="h-hero">
    <div class="wrap h-hero-in">
      <div class="h-hero-copy rv">
        <h1 class="h-title">A way to <span class="acc">live life.</span></h1>
        <p class="h-sub">Business, confidence, health and fitness, with Matt Milchard.</p>
        <div class="h-ctas">
          <a class="btn" href="#community">Join the free community</a>
          <a class="h-link" href="#h-topics" data-scroll="h-topics">See what is inside ${svgArrow}</a>
        </div>
        <p class="h-proof"><span class="h-avs" aria-hidden="true">${(p.initials || []).map(([i, c], k) => `<i style="--c:${c}">${esc(i)}${HERO_FACES[k] ? `<img src="${img(HERO_FACES[k])}" alt="" width="34" height="34" decoding="async" onerror="this.remove()">` : ''}</i>`).join('')}</span><span class="h-stars" aria-hidden="true">★★★★★</span> <b>${esc(p.rating)}</b> from ${esc(p.reviews)} reviews · ${esc(p.members)} members</p>
      </div>
      <figure class="h-hero-photo rv">
        <img src="${img('img/matt/pro-hero-b.webp')}" alt="Matt Milchard, founder of PMA Life" fetchpriority="high">
        <figcaption><b>Matt Milchard</b><small>Founder, PMA Life</small></figcaption>
      </figure>
    </div>
  </section>`;
}

function topicsHTML(d) {
  return `<section class="band h-topics" id="h-topics">
    <div class="wrap">
      <header class="h-head rv"><h2>Four ways to <span class="acc">live better</span></h2><p>Start with the one you need most.</p></header>
      <div class="h-tgrid">
        ${d.pillars.map((p, i) => `<a class="h-topic rv" href="#${p.h}" style="transition-delay:${i * 70}ms">
          <span class="h-topic-img"><img src="${img(p.img)}" alt="" loading="lazy"></span>
          <span class="h-topic-body"><b>${esc(p.t)}</b><span>${esc(p.promise)}</span><em>Explore ${svgArrow}</em></span>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}

function reelsHTML(d) {
  const R = d.reels || [];
  return `<section class="band h-reels" id="h-reels">
    <div class="wrap">
      <header class="h-head rv"><h2>Short talks <span class="acc">from Matt</span></h2><p>Tap one to watch with sound.</p></header>
      <div class="rail h-rrail" id="h-rrail">
        ${R.map((r, i) => `<button class="h-reel" data-i="${i}" aria-label="Play reel: ${esc(r.title)}">
          <img src="${img(r.poster)}" alt="" width="220" height="391" loading="lazy" decoding="async">
          <video muted loop playsinline preload="none" poster="${img(r.poster)}" data-src="${img(r.file)}"></video>
          <span class="h-reel-shade"></span>
          <span class="h-reel-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
          <span class="h-reel-t"><small>${esc(PILLAR_NAMES[r.pillar] || r.pillar)}</small><b>${esc(r.title)}</b></span>
        </button>`).join('')}
      </div>
    </div>
  </section>`;
}

/* trip facts come from the trips page data when loaded, so prices / nights / names match #trip-<city> exactly */
function tripFacts(t) {
  const L = window.PMA_DATA && window.PMA_DATA.trips && window.PMA_DATA.trips.list; const q = L && L.find(x => x.id === t.id);
  return q ? { ...t, c: q.name && !q.name.startsWith(t.t) ? q.name : (q.country || t.c), nights: q.nights || t.nights, from: q.priceFrom || t.from, badge: q.badge || '' } : t;
}
function tripsHTML(d) {
  const T = d.trips.map(tripFacts);
  return `<section class="band h-trips">
    <div class="wrap">
      <header class="h-head h-row rv"><div><h2>Trips to <span class="acc">reset</span></h2><p>Small groups, training and good food. We arrange it all.</p></div>
        <a class="h-link" href="#trips">All trips ${svgArrow}</a></header>
    </div>
    <div class="rail h-ttrack">
      ${T.map(t => { const pop = t.pop && t.pop.fg; return `<a class="h-trip${pop ? ' h-pop' : ''}" href="#trip-${t.id}" ${ph(t.g, pop ? `--ft:${+t.pop.ft || 18}%;--ox:${+t.pop.ox || 50}%;--oy:${+t.pop.oy || 100}%;` : '')}>
        <span class="h-trip-3d"><span class="h-trip-bg">${(t.pop && t.pop.bg) || t.img ? `<img src="${img((t.pop && t.pop.bg) || t.img)}" alt="" width="900" height="1125" loading="lazy" decoding="async">` : ''}</span><span class="h-trip-shade"></span></span>
        ${pop ? `<span class="h-trip-fg"><img src="${img(t.pop.fg)}" alt="" width="900" height="1125" loading="lazy" decoding="async"></span>` : ''}
        <span class="h-trip-txt"><small>${t.nights} nights</small><b>${esc(t.t)}</b><em>from ${PMA.money(t.from)}</em></span>
      </a>`; }).join('')}
    </div>
  </section>`;
}

function shopHTML(d) {
  const P = (d.products || []).map(shopProduct).slice(0, 4);
  return `<section class="band h-shop">
    <div class="wrap">
      <header class="h-head h-row rv"><div><h2>The <span class="acc">PMA store</span></h2><p>The kit and supplements Matt actually uses.</p></div>
        <a class="h-link" href="#shop">Open the store ${svgArrow}</a></header>
      <div class="h-pgrid">
        ${P.map((p, i) => `<a class="h-prod rv" href="#product-${p.id}" style="transition-delay:${i * 70}ms">
          <span class="h-prod-img"><img src="${img(p.img)}" alt="" loading="lazy"></span>
          <span class="h-prod-txt">${p.br ? `<small>${esc(p.br)}</small>` : ''}<b>${esc((p.br && p.t.startsWith(p.br) ? p.t.slice(p.br.length).trim() : p.t).split(' - ')[0].replace(/\s*\(.*\)$/, ''))}</b><span>${PMA.money(p.price)}${p.was > p.price ? ` <s>${PMA.money(p.was)}</s>` : ''}</span></span>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}

function reviewsHTML(d) {
  return `<section class="band h-revs">
    <div class="wrap">
      <header class="h-head rv"><h2>What members <span class="acc">say</span></h2></header>
      <div class="h-rgrid">
        ${d.testimonials.slice(0, 3).map((t, i) => `<figure class="h-rev rv" style="transition-delay:${i * 70}ms"><span class="h-stars" aria-label="5 stars">★★★★★</span><blockquote>${esc(t.q)}</blockquote>
          <figcaption><i style="--c:${t.c}">${esc(t.n.split(' ').map(x => x[0]).join(''))}</i><span><b>${esc(t.n)}</b><small>${esc(t.r)}</small></span></figcaption></figure>`).join('')}
      </div>
    </div>
  </section>`;
}

function joinHTML(d) {
  const C = (window.PMA_DATA && window.PMA_DATA.community && window.PMA_DATA.community.plans) || null;
  const pl = C && C.inner ? { free: C.free.items.slice(0, 4), paid: C.inner.items.slice(0, 4), price: C.inner.monthly, trial: C.inner.trial } : { free: d.plans.free.slice(0, 4), paid: d.plans.paid.slice(0, 4), price: d.plans.price, trial: 7 };
  const li = a => a.map(x => `<li><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(x)}</li>`).join('');
  return `<section class="band h-join">
    <div class="wrap">
      <header class="h-head h-center rv"><h2>Start free. <span class="acc">Go all in later.</span></h2></header>
      <div class="h-plans">
        <div class="h-plan rv"><small>PMA Life Community</small><div class="h-pprice">Free</div><ul>${li(pl.free)}</ul>
          <a class="btn" href="#community">Join free</a></div>
        <div class="h-plan h-inner rv" style="transition-delay:90ms"><small>PMA Inner Circle</small><div class="h-pprice">${PMA.money(pl.price)}<span>/ month</span></div><ul>${li(pl.paid)}</ul>
          <a class="btn ghost" href="#community-pricing">Try ${pl.trial} days free</a></div>
      </div>
    </div>
  </section>`;
}

function reelsBlock(root, d) {
  const R = d.reels || []; const rail = root.querySelector('#h-rrail'); if (!rail) return;
  const cards = [...rail.querySelectorAll('.h-reel')];
  /* light autoplay (Sam: the page stuck when a finger was on the reels): ONE muted preview plays at a time, the most visible
     card, and only after the rail has stopped moving. Everything else stays a poster; no listeners block touch scrolling. */
  const ratio = new Map(); let settleT = 0, live = null, railOn = false, hovered = null;
  const pick = () => {
    let best = null, br = 0.6; if (railOn && !reduced()) ratio.forEach((r, c) => { if (r > br + 0.01) { br = r; best = c; } }); if (hovered && railOn) best = hovered;
    if (best === live) return;
    if (live) { const v = live.querySelector('video'); v.pause(); live.classList.remove('playing'); }
    live = best;
    if (best) { const v = best.querySelector('video'); v.muted = true; v.defaultMuted = true; v.playsInline = true; if (!v.getAttribute('src')) { v.preload = 'auto'; v.src = v.dataset.src; v.onerror = () => { v.removeAttribute('src'); best.classList.remove('playing'); }; } v.play().then(() => { if (live === best) best.classList.add('playing'); }).catch(() => {}); }
  };
  const later = () => { clearTimeout(settleT); settleT = setTimeout(pick, 260); };
  const io = new IntersectionObserver(es => { es.forEach(e => ratio.set(e.target, e.isIntersecting ? e.intersectionRatio : 0)); later(); }, { root: rail, threshold: [0, 0.6, 0.95] });
  cards.forEach(c => io.observe(c));
  const rv = visible(rail, on => { railOn = on && !document.hidden; later(); }, '0px');
  // C: no scroll listener; the IntersectionObserver above already reacts when the rail moves
  // desktop: the reel under the mouse plays its muted preview straight away
  cards.forEach(c => { c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hovered = c; pick(); } }); c.addEventListener('pointerleave', e => { if (hovered === c) { hovered = null; later(); } }); });
  rail.onclick = e => { const c = e.target.closest('.h-reel'); if (c) openPlayer(R, +c.dataset.i, cards); };
  return () => { io.disconnect(); rv.stop(); clearTimeout(settleT); cards.forEach(c => { const v = c.querySelector('video'); v.pause(); v.removeAttribute('src'); v.load(); }); closePlayer(); };
}

/* full-screen vertical reel player (TikTok-like): scroll-snap vertical, swipe / arrows / wheel to the next one.
   ONE <video> element moves from slide to slide (Sam, round 5: "make every reel work, sound on"): the tap that opens the
   player unlocks sound for that element, so on iPhone every next reel keeps its sound (a fresh element per slide was
   blocked and fell back to muted). Slides show their poster until the video arrives. */
let playerCleanup = null;
function closePlayer() { if (playerCleanup) { const f = playerCleanup; playerCleanup = null; f(); } }
function openPlayer(R, start, cards) {
  closePlayer();
  cards.forEach(c => { c.querySelector('video').pause(); c.classList.remove('playing'); });
  const ov = document.createElement('div'); ov.className = 'h-player'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Reels player');
  ov.innerHTML = `<div class="h-pl-scroll">${R.map((r, i) => `<section class="h-pl-slide" data-i="${i}">
      <div class="h-pl-frame"><img class="h-pl-poster" src="${img(r.poster)}" alt="" loading="${Math.abs(i - start) <= 1 ? 'eager' : 'lazy'}" decoding="async">
        <div class="h-pl-bar"><i></i></div>
        <div class="h-pl-info"><span class="h-chip h-chip-${esc(r.pillar)}">${esc(PILLAR_NAMES[r.pillar] || r.pillar)}</span><b>${esc(r.title)}</b><small>Matt Milchard · PMA Life</small>
          <a class="h-pl-cta" href="#${['business', 'confidence', 'health', 'fitness'].includes(r.pillar) ? r.pillar : 'community'}">${['business', 'confidence', 'health', 'fitness'].includes(r.pillar) ? 'Explore ' + PILLAR_NAMES[r.pillar] : 'Join the community'} ${svgArrow}</a></div>
        <button class="h-pl-tap" aria-label="Pause or play"></button>
      </div></section>`).join('')}</div>
    <button class="h-pl-x" aria-label="Close player">×</button>
    <button class="h-pl-mute" aria-label="Mute">${'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w" d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="x" d="M17 9l5 6M22 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'}</button>
    <div class="h-pl-nav"><button data-d="-1" aria-label="Previous reel">↑</button><button data-d="1" aria-label="Next reel">↓</button></div>
    <span class="h-pl-hint">Swipe up for the next reel</span>`;
  const pv = document.createElement('video'); pv.className = 'h-pl-video'; pv.playsInline = true; pv.setAttribute('playsinline', ''); pv.setAttribute('webkit-playsinline', ''); pv.loop = true; pv.preload = 'auto';
  document.body.appendChild(ov); document.body.classList.add('h-noscroll');
  requestAnimationFrame(() => ov.classList.add('open'));
  const sc = ov.querySelector('.h-pl-scroll'); const slides = [...ov.querySelectorAll('.h-pl-slide')];
  let muted = false, cur = -1, raf = 0, retry = 0;
  const paintMute = () => ov.classList.toggle('muted', muted);
  const play = () => { pv.muted = muted; const pr = pv.play(); if (pr) pr.then(() => ov.classList.remove('paused')).catch(err => {
    if (err && err.name === 'NotAllowedError' && !muted) { muted = true; paintMute(); pv.muted = true; pv.play().catch(() => {}); } }); };
  function activate(i) {
    if (i === cur || i < 0 || i >= slides.length) return; cur = i;
    const fr = slides[i].querySelector('.h-pl-frame'); fr.insertBefore(pv, fr.querySelector('.h-pl-bar'));
    slides[i].querySelector('.h-pl-bar i').style.transform = 'scaleX(0)'; ov.classList.remove('paused'); retry = 0;
    pv.poster = img(R[i].poster); pv.src = img(R[i].file); play();
    [i - 1, i + 1].forEach(j => { const im = slides[j] && slides[j].querySelector('.h-pl-poster'); if (im) im.loading = 'eager'; });
  }
  // a stalled or failed load gets one fresh retry, so no reel stays black
  pv.addEventListener('error', () => { if (retry++ < 1 && cur >= 0) { const t = pv.currentTime; pv.src = img(R[cur].file) + '?r=' + Date.now(); pv.currentTime = t; play(); } });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > 0.6) activate(+e.target.dataset.i); }), { root: sc, threshold: [0.6] });
  slides.forEach(s => io.observe(s));
  sc.scrollTop = start * sc.clientHeight; activate(start);
  const go = d => { const t = clamp(cur + d, 0, slides.length - 1); sc.scrollTo({ top: t * sc.clientHeight, behavior: 'smooth' }); activate(t); };
  // a short or slow swipe still moves one reel (native snap alone springs back below half a screen)
  let ty = null, t0 = 0, from = 0;
  const ts = e => { ty = e.touches[0].clientY; t0 = Date.now(); from = Math.round(sc.scrollTop / sc.clientHeight); };
  const te = e => { if (ty === null) return; const dy = ty - e.changedTouches[0].clientY; ty = null; if (Math.abs(dy) < 50 || Date.now() - t0 > 900) return;
    const t = clamp(from + Math.sign(dy), 0, slides.length - 1); setTimeout(() => { if (Math.round(sc.scrollTop / sc.clientHeight) !== t || Math.abs(sc.scrollTop - t * sc.clientHeight) > 2) sc.scrollTo({ top: t * sc.clientHeight, behavior: 'smooth' }); activate(t); }, 60); };
  sc.addEventListener('touchstart', ts, { passive: true }); sc.addEventListener('touchend', te, { passive: true });
  const tick = () => { if (cur >= 0 && pv.duration) slides[cur].querySelector('.h-pl-bar i').style.transform = `scaleX(${pv.currentTime / pv.duration})`; raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  const key = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } else if (e.key === 'Escape') closePlayer(); else if (e.key === 'm') { muted = !muted; pv.muted = muted; paintMute(); } };
  addEventListener('keydown', key);
  ov.onclick = e => {
    if (e.target.closest('.h-pl-x')) return closePlayer();
    if (e.target.closest('.h-pl-mute')) { muted = !muted; pv.muted = muted; if (!muted && pv.paused) play(); paintMute(); return; }
    const nb = e.target.closest('.h-pl-nav button'); if (nb) return go(+nb.dataset.d);
    if (e.target.closest('.h-pl-tap')) { if (pv.paused) play(); else pv.pause(); ov.classList.toggle('paused', pv.paused); return; }
    if (e.target.closest('.h-pl-cta')) closePlayer();
  };
  paintMute();
  playerCleanup = () => {
    io.disconnect(); cancelAnimationFrame(raf); removeEventListener('keydown', key);
    pv.pause(); pv.removeAttribute('src'); pv.load();
    ov.classList.remove('open'); document.body.classList.remove('h-noscroll'); setTimeout(() => ov.remove(), 300);
  };
}

/* reels rail: mix the topics so the first cards are not all the same (round robin over the topics) */
function mixReels(R) {
  const by = {}; R.forEach(r => (by[r.pillar] = by[r.pillar] || []).push(r));
  const keys = ['confidence', 'business', 'health', 'fitness', 'mindset'].filter(k => by[k]).concat(Object.keys(by).filter(k => !['confidence', 'business', 'health', 'fitness', 'mindset'].includes(k)));
  const out = []; while (out.length < R.length) keys.forEach(k => { const x = by[k].shift(); if (x) out.push(x); });
  return out;
}
PMA.route('home', el => {
  const d = { ...H(), reels: mixReels(H().reels || []).slice(0, 10) };
  el.innerHTML = `<div class="h-page h-C">${heroHTML(d)}${topicsHTML(d)}${reelsHTML(d)}${tripsHTML(d)}${shopHTML(d)}${reviewsHTML(d)}${joinHTML(d)}</div>`;
  el.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById(a.dataset.scroll); t && t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); }));
  let off = null;
  try { off = reelsBlock(el, d); } catch (err) { console.error('[home] reels', err); }
  return () => { if (off) off(); };
});
})();
