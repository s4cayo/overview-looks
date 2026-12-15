/* PMA Life - Variation D "Editorial" home: the cover and the issue.
   Cover (Matt breaks the masthead) -> Inside this issue -> four chapters (horizontal rail on desktop, stacked on
   phones) -> pull-quote spread -> Watch index -> Departures -> The Edit -> Letters -> Subscribe. */
(() => {
const PMA = window.PMA, esc = s => PMA.esc(s), I = (k, s, c) => PMA.icon(k, s, c);
const DATA = () => window.PMA_DATA || {};
const H = () => DATA().home || {};

/* real lines from Matt's reels (transcripts), one per chapter */
const CH = [
  { k: 'business', t: 'Business', word: 'Build it', img: 'img/matt/pro-business.webp', q: 'A full calendar can still produce an empty life.', src: 'Busy is not a flex', line: 'A business that runs without you in the room.', reel: '09-busy-is-not-a-flex' },
  { k: 'confidence', t: 'Confidence', word: 'Own the room', img: 'img/matt/pro-confidence.webp', q: 'Confidence isn’t always the reason you act. Sometimes it’s the reward.', src: 'Confidence comes after action', line: 'Walk in, speak up, be remembered.', reel: '14-confidence-after-action' },
  { k: 'health', t: 'Health & Food', word: 'Fuel it', img: 'img/smoothies/green-sunlit.webp', q: 'Your stress affects your health. Your health affects your energy.', src: 'Winning in business, losing at life', line: 'Simple food and smoothies for steady energy.', reel: '18-winning-business-losing-life' },
  { k: 'fitness', t: 'Fitness', word: 'Earn it', img: 'img/fitness/deadlift-dark.webp', q: 'Potential is not a result. It’s a responsibility.', src: 'Your potential is dangerous', line: 'Strength for the gym, the hotel room and the park.', reel: '04-potential-dangerous' }
];
const reel = id => (H().reels || []).find(r => r.id === id);
/* real member photos (assets/img/people/<id>.webp); initials stay underneath as the fallback */
const PEOPLE = ['ahmed', 'ali', 'ben', 'chris', 'daniel', 'george', 'hassan', 'james', 'karim', 'liam', 'mark', 'mostafa', 'nour', 'omar', 'ryan', 'sarah', 'tarek', 'tom', 'youssef'];
const FACES = [['ali', 'Ali'], ['chris', 'Chris'], ['daniel', 'Daniel'], ['liam', 'Liam'], ['george', 'George']];
const face = (id, n, c) => `<i class="dh-face" style="--c:${c || '#0F2418'}">${esc(n.split(' ').map(w => w[0]).join('').slice(0, 2))}${id ? `<img src="assets/img/people/${id}.webp" alt="" width="40" height="40" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</i>`;
const personId = n => { const f = String(n).split(' ')[0].toLowerCase(); return PEOPLE.includes(f) ? f : ''; };
/* the Watch list, in order; the player continues through every other reel after it */
const WATCH = ['14-confidence-after-action', '09-busy-is-not-a-flex', '03-the-day-i-nearly-died', '01-time-vs-priority', '19-just-work-harder', '10-restore-your-life', '15-whose-life'];
const playlist = () => { const R = H().reels || []; return [...WATCH.map(reel).filter(Boolean), ...R.filter(r => !WATCH.includes(r.id))]; };

function cover() {
  const club = (DATA().community || {}).memberCount || 2418;
  return `<section class="dh-cover" aria-label="Cover">
    <div class="dh-cv-photo">
      <img class="dh-cv-bg" src="assets/img/matt/pro-hero-a.webp" alt="" width="1080" height="1350" fetchpriority="high" decoding="async">
      <p class="dh-mast" aria-hidden="true">PMA <em>Life</em></p>
      <img class="dh-cv-fg" src="assets/img/matt/pro-hero-a-cut.webp" alt="Matt Milchard, founder of PMA Life" width="1080" height="1350" decoding="async">
    </div>
    <div class="dh-cv-top"><span>The Winter Issue</span><span>A way to live life</span></div>
    <ul class="dh-cv-lines" aria-label="In this issue">
      <li><a href="#business"><small>${I('business', 16)} Business</small>Busy is not a flex</a></li>
      <li><a href="#confidence"><small>${I('confidence', 16)} Confidence</small>It comes after the action</a></li>
      <li><a href="#trips"><small>${I('trips', 16)} Trips</small>Ten places to reset</a></li>
    </ul>
    <div class="dh-cv-main">
      <p class="dh-cv-kick">Cover story · Matt Milchard</p>
      <h1>You don’t have a time problem. <em>You have a priority problem.</em></h1>
      <div class="dh-cv-cta"><a class="btn" href="#community">Join free</a><a class="dh-tl" href="#dh-inside">Read the issue ${I('arrow', 18)}</a></div>
      <p class="dh-cv-proof"><span class="dh-faces" aria-hidden="true">${FACES.map(([id, n]) => face(id, n)).join('')}</span>${club.toLocaleString('en-GB')} members · rated 4.9 by 380 of them</p>
    </div>
  </section>`;
}

function inside() {
  const club = (DATA().community || {}).memberCount || 2418;
  const rows = [
    ['business', 'Business', 'Busy is not a flex'],
    ['confidence', 'Confidence', 'It comes after the action'],
    ['health', 'Health & Food', 'Food that gives energy back'],
    ['fitness', 'Fitness', 'Strong for life, from today'],
    ['trips', 'Trips', 'Ten places to reset'],
    ['shop', 'The Edit', 'The kit Matt actually uses'],
    ['community', 'The Club', `${club.toLocaleString('en-GB')} people who show up`]
  ];
  return `<section class="dh-inside band" id="dh-inside">
    <div class="wrap dh-in-grid">
      <figure class="dh-in-fig rv">
        <img src="assets/img/matt/pro-host.webp" alt="Matt Milchard in the studio" loading="lazy" width="1080" height="1350">
        <figcaption><b>Matt Milchard</b> Founder. Kent born, business owner, survivor of the day he nearly died.</figcaption>
      </figure>
      <div class="dh-in-list">
        <h2 class="dh-huge rv">Inside</h2>
        <p class="dh-lede rv">Business, confidence, health and fitness. Read one, live all four.</p>
        <ol class="dh-toc">${rows.map(([h, t, s], i) => `<li class="rv" style="--i:${i}"><a href="#${h}"><span class="dh-toc-ic">${I(h, 22)}</span><span class="dh-toc-t"><small>${t}</small><b>${s}</b></span>${I('arrow', 20, 'dh-toc-ar')}</a></li>`).join('')}</ol>
      </div>
    </div>
  </section>`;
}

function chapters() {
  const P = H().pillars || [];
  return `<section class="dh-chap" id="dh-chap" aria-label="Four ways to live better">
    <div class="dh-chap-pin">
      <header class="dh-chap-head"><h2>Four ways to <em>live better</em></h2><p>Start with the one you need most.</p></header>
      <div class="dh-chap-track">
        ${CH.map((c, i) => { const p = P.find(x => x.h === c.k) || {}; return `<article class="dh-spread" style="--i:${i}">
          <a class="dh-sp-photo" href="#${c.k}" aria-label="${esc(c.t)}"><img src="assets/${c.img}" alt="" loading="${i ? 'lazy' : 'eager'}" decoding="async"></a>
          <div class="dh-sp-page">
            <p class="dh-sp-kick">${I(c.k, 18)} ${esc(c.word)}</p>
            <h3 class="dh-sp-title"><a href="#${c.k}">${esc(c.t)}</a></h3>
            <blockquote><p>“${esc(c.q)}”</p><cite>Matt, in “${esc(c.src)}”</cite></blockquote>
            <p class="dh-sp-line">${esc(c.line)}</p>
            <div class="dh-sp-foot"><span>${esc(p.count || '')}</span><a class="dh-tl" href="#${c.k}">Open the chapter ${I('arrow', 18)}</a></div>
          </div>
        </article>`; }).join('')}
      </div>
      <div class="dh-chap-bar" aria-hidden="true"><i></i></div>
    </div>
  </section>`;
}

function quoteSpread() {
  return `<section class="dh-qs" aria-label="Pull quote">
    <div class="dh-qs-in wrap">
      <div class="dh-qs-pop rv">
        <div class="dh-qs-frame"><img src="assets/img/matt/pro-confidence-2.webp" alt="" loading="lazy" width="1080" height="1350"></div>
        <img class="dh-qs-fg" src="assets/img/matt/pro-confidence-2-cut.webp" alt="Matt Milchard" loading="lazy" width="1080" height="1350">
      </div>
      <div class="dh-qs-copy rv">
        <span class="dh-qs-mark" aria-hidden="true">\u201c</span>
        <blockquote>A successful life isn’t always an impressive life. <em>It just has to belong to you.</em></blockquote>
        <p class="dh-qs-src">Matt Milchard, on whose life you are living</p>
        <button class="dh-play" data-reel="15-whose-life">${I('play', 18)} Watch the talk</button>
      </div>
    </div>
  </section>`;
}

function watch() {
  const R = H().reels || [];
  const L = WATCH.map(reel).filter(Boolean);
  const lead = L[0], rest = L.slice(1);
  const tag = { business: 'Business', confidence: 'Confidence', health: 'Health', mindset: 'Mindset' };
  if (!lead) return '';
  return `<section class="dh-watch band" aria-label="Watch">
    <div class="wrap">
      <header class="dh-sh rv"><h2 class="dh-huge">Watch</h2><p>Short talks from Matt. Tap one, sound on.</p></header>
      <div class="dh-w-grid">
        <button class="dh-w-lead rv" data-reel="${lead.id}" aria-label="Play: ${esc(lead.title)}">
          <img src="assets/${lead.poster}" alt="" loading="lazy" width="720" height="1280">
          <video muted loop playsinline preload="none" poster="assets/${lead.poster}" data-src="assets/${lead.file}" aria-hidden="true"></video>
          <span class="dh-w-play">${I('play', 26)}</span>
          <span class="dh-w-cap"><small>${tag[lead.pillar] || 'Talk'}</small><b>${esc(lead.title)}</b></span>
        </button>
        <ol class="dh-w-list">${rest.map((r, i) => `<li class="rv" style="--i:${i}"><button data-reel="${r.id}" aria-label="Play: ${esc(r.title)}"><span class="dh-w-th"><img src="assets/${r.poster}" alt="" loading="lazy" width="64" height="80"><video muted loop playsinline preload="none" data-src="assets/${r.file}" aria-hidden="true"></video></span><span><small>${tag[r.pillar] || 'Talk'}</small><b>${esc(r.title)}</b></span>${I('play', 18, 'dh-w-pi')}</button></li>`).join('')}</ol>
      </div>
    </div>
  </section>`;
}

function departures() {
  const T = ((DATA().trips || {}).list) || [];
  const lead = T.find(t => t.id === 'cairo') || T[0];
  if (!lead) return '';
  return `<section class="dh-dep" aria-label="Trips">
    <div class="wrap dh-dep-grid">
      <a class="dh-dep-pop rv" href="#trip-${lead.id}" aria-label="${esc(lead.name)}">
        <span class="dh-dep-frame"><img src="assets/img/popout/${lead.id}-bg.webp" alt="" loading="lazy" width="900" height="1125"></span>
        <img class="dh-dep-fg" src="assets/img/popout/${lead.id}-fg.webp" alt="" loading="lazy" width="900" height="1125">
        <span class="dh-dep-cap"><small>Next departure</small><b>${esc(lead.name)}</b><em>${lead.nights} nights · from ${PMA.money(lead.priceFrom)}</em></span>
      </a>
      <div class="dh-dep-copy">
        <p class="dh-kick rv">${I('trips', 18)} Departures</p>
        <h2 class="rv">Ten places to <em>reset.</em></h2>
        <p class="dh-lede rv">Small groups, morning training, good food. We arrange the lot.</p>
        <ul class="dh-dep-list">${T.map((t, i) => `<li class="rv" style="--i:${i}"><a href="#trip-${t.id}"><img src="assets/img/popout/${t.id}-bg.webp" alt="" loading="lazy" decoding="async" width="56" height="56"><b>${esc(t.name)}</b><span>${esc(t.country)}</span><em>${t.nights} nights</em><strong>${PMA.money(t.priceFrom)}</strong></a></li>`).join('')}</ul>
        <a class="btn ghost" href="#trips">All trips and dates ${I('arrow', 18)}</a>
      </div>
    </div>
  </section>`;
}

function theEdit() {
  const S = DATA().shop || {}, img = S.img || {};
  const by = {}; (S.products || []).forEach(p => by[p.id] = p);
  const ids = ['whoop', 'atomic-habits', 'rogue-kettlebell', 'ag1-greens', 'theragun'];
  const L = ids.map(i => by[i]).filter(p => p && img[p.id]);
  if (!L.length) return '';
  const names = { whoop: 'WHOOP 4.0 and a year\u2019s membership', 'atomic-habits': 'Atomic Habits', 'rogue-kettlebell': 'Rogue Kettlebell, 16kg', 'ag1-greens': 'AG1 Daily Greens', theragun: 'Theragun Prime' };
  const short = p => names[p.id] || p.n;
  const why = { whoop: 'Tells me when to push and when to rest.', 'atomic-habits': 'The book I give to every new client.', 'rogue-kettlebell': 'One bell, a whole gym.', 'ag1-greens': 'My first glass every morning.', theragun: 'Ten minutes after every session.' };
  return `<section class="dh-edit band" aria-label="The Edit">
    <div class="wrap">
      <header class="dh-edit-head rv"><h2 class="dh-huge">The <em>Edit</em></h2><p>“If I don’t use it, I don’t sell it.” <span>Matt</span></p></header>
      <div class="dh-edit-grid">${L.map((p, i) => `<article class="dh-pr dh-pr${i} rv" style="--i:${i}">
        <a class="dh-pr-img" href="#product-${p.id}" aria-label="${esc(p.n)}"><img src="assets/${img[p.id]}" alt="" loading="lazy"><i class="dh-pr-shadow" aria-hidden="true"></i></a>
        <div class="dh-pr-cap"><small>${esc(p.br || 'PMA Life')}</small><a href="#product-${p.id}"><b>${esc(short(p))}</b></a><p>${esc(why[p.id] || '')}</p>
          <div class="dh-pr-buy"><span>${PMA.money(p.p)}${p.w ? ` <s>${PMA.money(p.w)}</s>` : ''}</span><button data-add="${p.id}" data-opt="${esc(p.v ? p.v[1][0][0] : 'Standard')}" aria-label="Add ${esc(p.n)} to bag">Add to bag</button></div></div>
      </article>`).join('')}</div>
      <div class="dh-edit-more rv"><a class="btn" href="#shop">Open the shop ${I('arrow', 18)}</a><a class="dh-tl" href="#shop-matts-picks">All of Matt’s picks ${I('arrow', 18)}</a></div>
    </div>
  </section>`;
}

function letters() {
  const T = (H().testimonials || []).slice(0, 3);
  return `<section class="dh-letters band" aria-label="Letters">
    <div class="wrap">
      <header class="dh-sh rv"><h2 class="dh-huge">Letters</h2><p>From members, unedited.</p></header>
      <div class="dh-l-grid">${T.map((t, i) => `<figure class="dh-letter rv" style="--i:${i}"><span class="dh-l-q" aria-hidden="true">\u201c</span><blockquote>${esc(t.q)}</blockquote><figcaption><span class="dh-av" style="--c:${t.c}">${esc(t.n.split(' ').map(w => w[0]).join(''))}${personId(t.n) ? `<img src="assets/img/people/${personId(t.n)}.webp" alt="" width="48" height="48" loading="lazy" onerror="this.remove()">` : ''}</span><span><b>${esc(t.n)}</b><small>${esc(t.r)}</small></span></figcaption></figure>`).join('')}</div>
    </div>
  </section>`;
}

function subscribe() {
  const C = (DATA().community || {}).plans || {};
  const free = (C.free && C.free.items) || [], inner = (C.inner && C.inner.items) || [];
  const month = C.inner ? PMA.money(C.inner.monthly) : '£25';
  return `<section class="dh-sub band" aria-label="Subscribe">
    <div class="wrap">
      <header class="dh-sh rv"><h2 class="dh-huge">Subscribe</h2><p>Start free. Go all in later.</p></header>
      <div class="dh-sub-grid">
        <article class="dh-coupon rv">
          <span class="dh-cut">${I('scissors', 18)}</span>
          <small>PMA Life Community</small><p class="dh-price">Free</p>
          <ul>${free.slice(0, 4).map(x => `<li>${I('check', 16)}${esc(x)}</li>`).join('')}</ul>
          <a class="btn ghost" href="#community">Join free</a>
        </article>
        <article class="dh-coupon dh-coupon-in rv">
          <span class="dh-cut">${I('scissors', 18)}</span>
          <small>PMA Inner Circle</small><p class="dh-price">${month}<span>/month</span></p>
          <ul>${inner.slice(1, 5).map(x => `<li>${I('check', 16)}${esc(x)}</li>`).join('')}</ul>
          <a class="btn" href="#community-pricing">Try 7 days free</a>
        </article>
      </div>
    </div>
  </section>`;
}

/* desktop only: the chapter rail follows the vertical scroll (sticky + translate). Phones get a plain stack. */
function pinRail(el) {
  const sec = el.querySelector('#dh-chap'); if (!sec) return () => {};
  const mq = matchMedia('(min-width: 1024px) and (hover: hover)');
  let raf = 0, on = false, hh = 68;
  const track = sec.querySelector('.dh-chap-track'), bar = sec.querySelector('.dh-chap-bar i');
  const size = () => {
    on = mq.matches && !PMA.reduced;
    sec.classList.toggle('is-pinned', on);
    if (!on) { sec.style.height = ''; track.style.transform = ''; return; }
    const dist = Math.max(0, track.scrollWidth - innerWidth);
    hh = document.getElementById('top').offsetHeight;
    sec.style.setProperty('--dist', dist);
    sec.style.height = (innerHeight - hh + dist) + 'px';
    paint();
  };
  const paint = () => {
    raf = 0; if (!on) return;
    const r = sec.getBoundingClientRect(), dist = +sec.style.getPropertyValue('--dist') || 0;
    const k = Math.min(1, Math.max(0, (hh - r.top) / Math.max(1, dist)));
    track.style.transform = `translate3d(${(-k * dist).toFixed(1)}px,0,0)`;
    if (bar) bar.style.transform = `scaleX(${Math.max(.04, k).toFixed(3)})`;
  };
  const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(paint); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', size, { passive: true });
  const imgs = [...track.querySelectorAll('img')]; imgs.forEach(i => i.complete || i.addEventListener('load', size, { once: true }));
  size();
  return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', size); cancelAnimationFrame(raf); };
}

/* Watch: muted previews. The lead card plays its muted preview while it is on screen (one video at a time); on desktop the
   row under the mouse previews in its thumbnail. Nothing runs on scroll: one IntersectionObserver. */
function watchPreviews(el) {
  const sec = el.querySelector('.dh-watch'); if (!sec) return () => {};
  const lead = sec.querySelector('.dh-w-lead');
  const start = (box, v) => { if (!v) return; v.muted = true; v.defaultMuted = true; v.playsInline = true;
    if (!v.getAttribute('src')) { v.preload = 'auto'; v.src = v.dataset.src; v.onerror = () => { v.removeAttribute('src'); box.classList.remove('playing'); }; }
    v.play().then(() => box.classList.add('playing')).catch(() => {}); };
  const stop = (box, v) => { if (v) v.pause(); box.classList.remove('playing'); };
  let io = null;
  if (lead && !PMA.reduced) {
    const v = lead.querySelector('video');
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !document.hidden && !document.querySelector('.dh-player')) start(lead, v); else stop(lead, v); }), { threshold: .55 });
    io.observe(lead);
  }
  const rows = [...sec.querySelectorAll('.dh-w-list button')], offs = [];
  rows.forEach(b => { const v = b.querySelector('video');
    const en = e => { if (e.pointerType === 'mouse' && !PMA.reduced) start(b, v); }, lv = () => stop(b, v);
    b.addEventListener('pointerenter', en); b.addEventListener('pointerleave', lv); offs.push(() => { b.removeEventListener('pointerenter', en); b.removeEventListener('pointerleave', lv); }); });
  return () => { if (io) io.disconnect(); offs.forEach(f => f()); sec.querySelectorAll('video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); }); };
}

/* full-screen reel player: vertical scroll-snap, one reel per swipe. ONE <video> element moves from slide to slide, so the
   tap that opened the player unlocks sound for it and every next reel keeps its sound on iPhone Safari. A swipe of more
   than 50px is enough to move one reel; a failed load retries once. */
let playerCleanup = null;
function closePlayer() { if (playerCleanup) { const f = playerCleanup; playerCleanup = null; f(); } }
function openPlayer(R, start) {
  closePlayer();
  document.querySelectorAll('.dh-watch video').forEach(v => v.pause());
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const tag = { business: 'Business', confidence: 'Confidence', health: 'Health & Food', fitness: 'Fitness', mindset: 'Mindset' };
  const go2 = k => ['business', 'confidence', 'health', 'fitness'].includes(k) ? k : 'community';
  const ov = document.createElement('div'); ov.className = 'dh-player'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Talks player');
  ov.innerHTML = `<div class="dh-pl-scroll">${R.map((r, i) => `<section class="dh-pl-slide" data-i="${i}">
      <div class="dh-pl-frame"><img class="dh-pl-poster" src="assets/${r.poster}" alt="" loading="${Math.abs(i - start) <= 1 ? 'eager' : 'lazy'}" decoding="async">
        <div class="dh-pl-bar"><i></i></div>
        <div class="dh-pl-info"><small>${esc(tag[r.pillar] || 'Talk')}</small><b>${esc(r.title)}</b><span>Matt Milchard · PMA Life</span>
          <a class="dh-pl-cta" href="#${go2(r.pillar)}">${go2(r.pillar) === 'community' ? 'Join the club' : 'Open ' + esc(tag[r.pillar])} ${I('arrow', 16)}</a></div>
        <button class="dh-pl-tap" aria-label="Pause or play"></button>
      </div></section>`).join('')}</div>
    <button class="dh-pl-x" aria-label="Close player">×</button>
    <button class="dh-pl-mute" aria-label="Sound on or off"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w" d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="x" d="M17 9l5 6M22 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <div class="dh-pl-nav"><button data-d="-1" aria-label="Previous talk">↑</button><button data-d="1" aria-label="Next talk">↓</button></div>`;
  const pv = document.createElement('video'); pv.className = 'dh-pl-video'; pv.playsInline = true; pv.setAttribute('playsinline', ''); pv.setAttribute('webkit-playsinline', ''); pv.loop = true; pv.preload = 'auto';
  document.body.appendChild(ov); document.body.classList.add('dh-noscroll');
  requestAnimationFrame(() => ov.classList.add('open'));
  const sc = ov.querySelector('.dh-pl-scroll'), slides = [...ov.querySelectorAll('.dh-pl-slide')];
  let muted = false, cur = -1, raf = 0, retry = 0;
  const paintMute = () => ov.classList.toggle('muted', muted);
  const play = () => { pv.muted = muted; const pr = pv.play(); if (pr) pr.then(() => ov.classList.remove('paused')).catch(err => {
    if (err && err.name === 'NotAllowedError' && !muted) { muted = true; paintMute(); pv.muted = true; pv.play().catch(() => {}); } }); };
  function activate(i) {
    if (i === cur || i < 0 || i >= slides.length) return; cur = i;
    const fr = slides[i].querySelector('.dh-pl-frame'); fr.insertBefore(pv, fr.querySelector('.dh-pl-bar'));
    slides[i].querySelector('.dh-pl-bar i').style.transform = 'scaleX(0)'; ov.classList.remove('paused'); retry = 0;
    pv.poster = 'assets/' + R[i].poster; pv.src = 'assets/' + R[i].file; play();
    [i - 1, i + 1].forEach(j => { const im = slides[j] && slides[j].querySelector('.dh-pl-poster'); if (im) im.loading = 'eager'; });
  }
  pv.addEventListener('error', () => { if (retry++ < 1 && cur >= 0) { const t = pv.currentTime; pv.src = 'assets/' + R[cur].file + '?r=' + Date.now(); pv.currentTime = t; play(); } });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > 0.6) activate(+e.target.dataset.i); }), { root: sc, threshold: [0.6] });
  slides.forEach(sl => io.observe(sl));
  sc.scrollTop = start * sc.clientHeight; activate(start);
  const go = d => { const t = clamp(cur + d, 0, slides.length - 1); sc.scrollTo({ top: t * sc.clientHeight, behavior: 'smooth' }); activate(t); };
  let ty = null, t0 = 0, from = 0;
  const ts = e => { ty = e.touches[0].clientY; t0 = Date.now(); from = Math.round(sc.scrollTop / sc.clientHeight); };
  const te = e => { if (ty === null) return; const dy = ty - e.changedTouches[0].clientY; ty = null; if (Math.abs(dy) < 50 || Date.now() - t0 > 900) return;
    const t = clamp(from + Math.sign(dy), 0, slides.length - 1); setTimeout(() => { if (Math.abs(sc.scrollTop - t * sc.clientHeight) > 2) sc.scrollTo({ top: t * sc.clientHeight, behavior: 'smooth' }); activate(t); }, 60); };
  sc.addEventListener('touchstart', ts, { passive: true }); sc.addEventListener('touchend', te, { passive: true });
  const tick = () => { if (cur >= 0 && pv.duration) slides[cur].querySelector('.dh-pl-bar i').style.transform = `scaleX(${pv.currentTime / pv.duration})`; raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  const key = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } else if (e.key === 'Escape') closePlayer(); else if (e.key === 'm') { muted = !muted; pv.muted = muted; paintMute(); } };
  addEventListener('keydown', key);
  ov.onclick = e => {
    if (e.target.closest('.dh-pl-x')) return closePlayer();
    if (e.target.closest('.dh-pl-mute')) { muted = !muted; pv.muted = muted; if (!muted && pv.paused) play(); paintMute(); return; }
    const nb = e.target.closest('.dh-pl-nav button'); if (nb) return go(+nb.dataset.d);
    if (e.target.closest('.dh-pl-tap')) { if (pv.paused) play(); else pv.pause(); ov.classList.toggle('paused', pv.paused); return; }
    if (e.target.closest('.dh-pl-cta')) closePlayer();
  };
  paintMute();
  playerCleanup = () => {
    io.disconnect(); cancelAnimationFrame(raf); removeEventListener('keydown', key);
    pv.pause(); pv.removeAttribute('src'); pv.load();
    ov.classList.remove('open'); document.body.classList.remove('dh-noscroll'); setTimeout(() => ov.remove(), 300);
  };
}

PMA.route('home', el => {
  el.innerHTML = cover() + inside() + chapters() + quoteSpread() + watch() + departures() + theEdit() + letters() + subscribe();
  el.addEventListener('click', e => {
    const r = e.target.closest('[data-reel]'); if (r) { const L = playlist(), i = L.findIndex(x => x.id === r.dataset.reel); if (i >= 0) openPlayer(L, i); return; }
    const a = e.target.closest('[data-add]');
    if (a) { PMA.cart.add(a.dataset.add, 1, a.dataset.opt || 'Standard'); a.textContent = 'Added'; a.classList.add('on'); PMA.toast('Added to your bag'); setTimeout(() => { a.textContent = 'Add to bag'; a.classList.remove('on'); }, 1800); }
    const t = e.target.closest('a[href="#dh-inside"]'); if (t) { e.preventDefault(); el.querySelector('#dh-inside').scrollIntoView({ behavior: PMA.reduced ? 'auto' : 'smooth' }); }
  });
  const off = pinRail(el), offW = watchPreviews(el);
  return () => { off(); offW(); closePlayer(); };
});
})();
