/* PMA Life - Variation D "Editorial": the site as a premium lifestyle magazine.
   Shell: router, masthead bar, "Contents" overlay menu, phone tab bar, back-cover footer, cart, toasts, modal.
   Pages register with PMA.route(name, render) or PMA.route('prefix-*', render); render may return a cleanup. */
{
const PMA = window.PMA = window.PMA || {};
PMA.routes = PMA.routes || {};
PMA.route = (name, fn) => { PMA.routes[name] = fn; };
PMA.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
PMA.money = n => '£' + Math.round(n / 60).toLocaleString('en-GB');
PMA.img = p => 'assets/' + p;
PMA.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('pma.' + k)) ?? d; } catch { return d; } },
                set(k, v) { try { localStorage.setItem('pma.' + k, JSON.stringify(v)); } catch {} } };
PMA.store = store;

/* ---- line icons (shared by every D page) ---- */
const ICONS = {
  business: 'M3 8h18v12H3zM8 8V5h8v3M3 13h18',
  confidence: 'M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3M8 21h8',
  health: 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15zM5 19l8-8',
  fitness: 'M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12',
  trips: 'M2 16l20-8-6 12-3-5-5-1z',
  shop: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2',
  community: 'M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 3-5 6-5s4 2 4 5',
  home: 'M3 11l9-7 9 7v9h-6v-6H9v6H3z',
  contents: 'M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  play: 'M8 5l11 7-11 7z',
  close: 'M6 6l12 12M18 6L6 18',
  scissors: 'M6 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM8.6 7.6L20 18M8.6 16.4L20 6',
  quote: 'M10 7H6a2 2 0 00-2 2v4h5v5H4M20 7h-4a2 2 0 00-2 2v4h5v5h-5',
  cart: 'M3 4h2l2.4 11h11l2-8H6.2M9 19.5h.01M17 19.5h.01',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  tag: 'M3 12V4h8l10 10-8 8zM7.5 8.5h.01',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  heart: 'M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 4 4 7.3 4c2 0 3.6 1.1 4.7 2.8C13.1 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.6 19.5 15.4 12 20 12 20z',
  check: 'M4 12l5 5L20 6'
};
PMA.icon = (k, s = 22, cls = '') => `<svg class="di ${cls}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${ICONS[k] || ICONS.arrow}" fill="${k === 'play' || k === 'star' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const I = PMA.icon;

/* ---- nav ---- */
PMA.nav = [
  ['home', 'Home'], ['business', 'Business'], ['confidence', 'Confidence'], ['health', 'Health & Food'],
  ['fitness', 'Fitness'], ['trips', 'Trips'], ['shop', 'Shop'], ['community', 'Community']
];
function shell() {
  document.getElementById('top').innerHTML = `
    <button class="dm-open" id="burger" aria-label="Open contents" aria-expanded="false">${I('contents', 22)}<span>Contents</span></button>
    <a class="brand" href="#home" aria-label="PMA Life home"><img src="assets/brand/logo.png" alt="" width="40" height="36"><span>PMA <i>Life</i></span></a>
    <nav class="links" aria-label="Sections">${PMA.nav.slice(1).map(([h, t]) => `<a href="#${h}" data-r="${h}">${t}</a>`).join('')}</nav>
    <div class="actions">
      <button class="cartbtn" id="cartbtn" aria-label="Cart" data-carttarget>${I('cart', 22)}<i id="cartn" class="cartn">0</i></button>
      <a class="cta" href="#community">Join free</a>
    </div>`;
  buildMenu();
  paintTabs(false);
  document.getElementById('foot').innerHTML = `
    <div class="df-in">
      <p class="df-big">A way to <em>live life.</em></p>
      <div class="df-grid">
        <div class="df-brand"><img src="assets/brand/logo-light.png" alt="PMA Life" width="88" height="80"><p>Matt Milchard's magazine for men who want more from business, body and mind.</p></div>
        <div><h4>Read</h4><a href="#business">Business</a><a href="#confidence">Confidence</a><a href="#health">Health & Food</a><a href="#fitness">Fitness</a></div>
        <div><h4>Go</h4><a href="#trips">Trips & retreats</a><a href="#shop">The Edit shop</a><a href="#community">Free community</a><a href="#community-pricing">Inner Circle</a></div>
        <div class="df-news"><h4>Get the next issue</h4><p>One email a week. Nothing else.</p><form class="news" id="news"><input type="email" required placeholder="Your email" aria-label="Email"><button>Subscribe</button></form></div>
      </div>
      <div class="df-base"><span>PMA Life · Kent, England</span><span>Positive Mental Attitude</span></div>
    </div>`;
  document.getElementById('news').addEventListener('submit', e => { e.preventDefault(); PMA.toast('You are on the list. See you next week.'); e.target.reset(); });
  document.getElementById('cartbtn').addEventListener('click', () => PMA.go('cart'));
  PMA.cart.paint();
}

/* ---- "Contents" overlay: the magazine's contents page ---- */
function buildMenu() {
  const sec = [
    ['business', 'Business', 'Build it without losing your life'],
    ['confidence', 'Confidence', 'It comes after the action'],
    ['health', 'Health & Food', 'Food that gives energy back'],
    ['fitness', 'Fitness', 'Strong for life'],
    ['trips', 'Trips', 'Ten places to reset'],
    ['shop', 'The Edit', 'The kit Matt actually uses'],
    ['community', 'The Club', 'Free to join, today']
  ];
  const el = document.getElementById('menu');
  el.innerHTML = `<div class="dm-wrap">
    <div class="dm-head"><span class="dm-kick">${I('contents', 18)} In this issue</span><button class="dm-x" id="dm-x" aria-label="Close contents">${I('close', 24)}</button></div>
    <div class="dm-body">
      <ol class="dm-list">${sec.map(([h, t, s], i) => `<li style="--d:${80 + i * 55}ms"><a href="#${h}"><span class="dm-ic">${I(h, 22)}</span><b>${t}</b><small>${s}</small>${I('arrow', 20, 'dm-ar')}</a></li>`).join('')}</ol>
      <a class="dm-feature" href="#community-pricing" style="--d:520ms">
        <img src="assets/img/matt/pro-host.webp" alt="Matt Milchard" loading="lazy">
        <span><small>Inner Circle</small><b>Every course, and calls with Matt.</b><em>Try 7 days free ${I('arrow', 16)}</em></span>
      </a>
    </div>
    <p class="dm-foot" style="--d:600ms"><a href="#home">Cover</a><a href="#cart">Your bag</a><a href="#community-app">Open the community</a></p>
  </div>`;
  const b = document.getElementById('burger');
  const set = open => { document.body.classList.toggle('menu-open', open); b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Close contents' : 'Open contents'); };
  b.onclick = () => set(!document.body.classList.contains('menu-open'));
  document.getElementById('dm-x').onclick = () => set(false);
  el.onclick = e => { if (e.target.closest('a') || e.target === el) set(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  PMA.closeMenu = () => set(false);
}

/* ---- router ---- */
let cleanup = null;
/* ---- bottom tab bar: the site's tabs, or the store's own Noon-style tabs on store pages (round 5) ---- */
const STORE_ROUTE = /^(shop|product|cart|checkout|order)/;
const SITE_TABS = [['home', 'Home', 'home'], ['pillars', 'Contents', 'contents'], ['trips', 'Trips', 'trips'], ['shop', 'Shop', 'shop'], ['community', 'Club', 'community']];
const STORE_TABS = [['shop', 'Home', 'home'], ['shop-categories', 'Categories', 'grid'], ['shop-deals', 'Deals', 'tag'], ['account', 'Account', 'user'], ['cart', 'Cart', 'cart']];
function paintTabs(isStore) {
  const t = document.getElementById('tabs'), mode = isStore ? 'store' : 'site';
  if (t.dataset.mode === mode) return;
  t.dataset.mode = mode; t.setAttribute('aria-label', isStore ? 'Store' : 'Sections');
  document.body.classList.toggle('store-tabs', isStore);
  t.innerHTML = (isStore ? STORE_TABS : SITE_TABS).map(([h, l, k]) => `<a href="#${h}" data-${isStore ? 'st' : 'r'}="${h}"${h === 'cart' ? ' data-carttarget' : ''}><span class="ti">${I(k, 22)}${h === 'cart' ? '<i class="cartn tabn">0</i>' : ''}</span><span>${l}</span></a>`).join('');
  if (isStore) t.querySelector('[data-st=account]').addEventListener('click', e => { e.preventDefault(); PMA.account(); });
  else t.querySelector('[data-r=pillars]').addEventListener('click', e => { e.preventDefault(); document.getElementById('burger').click(); });
  PMA.cart.paint(true);
}
/* simple account sheet for the store tab bar */
PMA.account = () => {
  const last = store.get('lastOrder', null), saved = store.get('wish', []).length;
  const row = (h, k, t, sub) => `<a class="acc-row" href="#${h}">${I(k, 20)}<span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span><em>${I('arrow', 16)}</em></a>`;
  const box = PMA.modal(`<div class="acc-head"><span class="acc-av">${I('user', 26)}</span><div><h3>Your account</h3><p>Sign in to track orders and keep your saved kit.</p></div></div>
    <form class="acc-form"><input type="email" required placeholder="Your email" aria-label="Email" autocomplete="email"><button class="btn">Continue</button></form>
    <nav class="acc-list">${row(last ? 'order-done' : 'shop', 'shop', 'Orders', last ? 'Last order ' + PMA.esc(last.no) : 'No orders yet')}
      ${row('shop-saved', 'heart', 'Saved items', saved ? saved + ' saved' : '')}
      ${row('cart', 'cart', 'Cart', PMA.cart.count() ? PMA.cart.count() + ' in your cart' : '')}
      ${row('community', 'community', 'Free community', 'Join in 10 seconds')}
      ${row('home', 'home', 'Back to PMA Life', '')}</nav>`, 'acc-sheet');
  box.querySelector('.acc-form').onsubmit = e => { e.preventDefault(); PMA.closeModal(); PMA.toast('Check your inbox for a sign-in link.'); };
  box.querySelector('.acc-list').onclick = e => { if (e.target.closest('a')) PMA.closeModal(); };
};

function render() {
  const raw = (location.hash || '#home').slice(1) || 'home';
  let fn = PMA.routes[raw], param = null, key = raw;
  if (!fn) for (const k of Object.keys(PMA.routes)) if (k.endsWith('*') && raw.startsWith(k.slice(0, -1))) { fn = PMA.routes[k]; param = raw.slice(k.length - 1); key = k; break; }
  if (!fn) { fn = PMA.routes.home; key = 'home'; }
  document.body.classList.remove('menu-open');
  if (typeof cleanup === 'function') { try { cleanup(); } catch {} }
  const el = document.getElementById('view');
  el.className = 'view r-' + key.replace('*', '');
  el.removeAttribute('style');
  document.body.dataset.route = key.replace('*', '');
  el.innerHTML = '';
  try { cleanup = fn(el, param); } catch (err) { console.error(err); el.innerHTML = `<section class="band"><h2>This page is loading content</h2><p>${PMA.esc(err.message)}</p></section>`; }
  const top = raw.split('-')[0], inStore = STORE_ROUTE.test(raw) && fn !== PMA.routes.home;
  paintTabs(inStore);
  const st = raw === 'shop' ? 'shop' : raw === 'shop-categories' ? 'shop-categories' : raw === 'shop-deals' ? 'shop-deals' : /^(cart|checkout)/.test(raw) ? 'cart' : '';
  document.querySelectorAll('[data-st]').forEach(a => a.classList.toggle('on', a.dataset.st === st));
  document.querySelectorAll('[data-r]').forEach(a => a.classList.toggle('on', a.dataset.r === top || (a.dataset.r === 'pillars' && ['business','confidence','health','fitness'].includes(top))));
  window.scrollTo({ top: 0, behavior: 'instant' });
  PMA.reveal(el);
}
PMA.go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };

/* ---- reveal on scroll: content is visible by default; hidden only once JS marks <html> ---- */
document.documentElement.classList.add('d-anim');
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
PMA.reveal = root => requestAnimationFrame(() => (root || document).querySelectorAll('.rv:not(.in)').forEach(n => PMA.reduced ? n.classList.add('in') : io.observe(n)));

/* ---- toast + modal ---- */
PMA.toast = (msg, icon = '✓') => {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<b>${PMA.esc(icon)}</b><span>${PMA.esc(msg)}</span>`;
  document.getElementById('toasts').appendChild(t); setTimeout(() => t.classList.add('out'), 2800); setTimeout(() => t.remove(), 3300);
};
PMA.modal = (html, cls = '') => {
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="mbox ${cls}" role="dialog" aria-modal="true"><button class="mx" aria-label="Close">${I('close', 22)}</button>${html}</div>`;
  m.classList.add('open'); document.body.style.overflow = 'hidden';
  m.querySelector('.mx').onclick = PMA.closeModal; m.onclick = e => { if (e.target === m) PMA.closeModal(); };
  return m.querySelector('.mbox');
};
PMA.closeModal = () => { const m = document.getElementById('modal'); m.querySelectorAll('video').forEach(v => v.pause()); m.classList.remove('open'); m.innerHTML = ''; document.body.style.overflow = ''; };
addEventListener('keydown', e => { if (e.key === 'Escape') PMA.closeModal(); });

/* ---- one shared video player (modal) for Matt's talks ---- */
PMA.playTalk = (r) => {
  const box = PMA.modal(`<div class="dv-player"><video src="assets/${r.file}" poster="assets/${r.poster}" controls playsinline autoplay></video><p><b>${PMA.esc(r.title)}</b><span>Matt Milchard</span></p></div>`, 'dv-modal');
  const v = box.querySelector('video'); const p = v.play(); if (p && p.catch) p.catch(() => {});
};

/* ---- cart (kept in this browser) ---- */
PMA.cart = {
  items: store.get('cart', []),
  save() { store.set('cart', this.items); this.paint(); },
  add(id, qty = 1, opt = '') { const f = this.items.find(i => i.id === id && i.opt === opt); f ? f.qty += qty : this.items.push({ id, qty, opt }); this.save(); },
  set(id, opt, qty) { this.items = this.items.map(i => i.id === id && i.opt === opt ? { ...i, qty } : i).filter(i => i.qty > 0); this.save(); },
  count() { return this.items.reduce((a, i) => a + i.qty, 0); },
  paint(quiet) { const c = this.count(); document.querySelectorAll('.cartn').forEach(n => { n.textContent = c; n.classList.toggle('has', c > 0); if (quiet) return; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }); }
};

addEventListener('hashchange', render);
addEventListener('DOMContentLoaded', () => { shell(); render(); });
}
