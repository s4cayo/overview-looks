/* PMA Life demo site - shared shell (router, nav, cart, toasts, modal, pop-ups, reveal-on-scroll).
   Identical in variation A and B; each variation styles it with its own css/app.css.
   Pages register with PMA.route(name, render) or PMA.route('prefix-*', render). render(el, param) fills el and may
   return a cleanup function (stop three.js loops, timers). Routes are plain #names only (letters, digits, hyphens). */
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

/* ---- nav ---- */
PMA.nav = [
  ['home', 'Home'], ['business', 'Business'], ['confidence', 'Confidence'], ['health', 'Health & Food'],
  ['fitness', 'Fitness'], ['trips', 'Trips'], ['shop', 'Shop'], ['community', 'Community']
];
function shell() {
  const v = document.body.dataset.variant;
  document.getElementById('top').innerHTML = `
    <a class="brand" href="#home" aria-label="PMA Life home"><img src="assets/brand/logo.png" alt=""><span>PMA Life</span></a>
    <nav class="links">${PMA.nav.slice(1).map(([h, t]) => `<a href="#${h}" data-r="${h}">${t}</a>`).join('')}</nav>
    <div class="actions">
      <button class="cartbtn" id="cartbtn" aria-label="Cart" data-carttarget><svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 4h2l2.4 11h11l2-8H6.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="19.5" r="1.6" fill="currentColor"/><circle cx="17" cy="19.5" r="1.6" fill="currentColor"/></svg><i id="cartn" class="cartn">0</i></button>
      <a class="cta" href="#community">Join free</a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button>
    </div>`;
  buildMenu();
  paintTabs(false);
  document.getElementById('foot').innerHTML = `
    <div class="fgrid">
      <div><img class="flogo" src="assets/brand/logo-light.png" alt="PMA Life"><p>A way to live life.</p></div>
      <div><h4>Live better</h4><a href="#business">Business</a><a href="#confidence">Confidence</a><a href="#health">Health & Food</a><a href="#fitness">Physical Fitness</a></div>
      <div><h4>Explore</h4><a href="#trips">Trips & retreats</a><a href="#shop">Shop</a><a href="#community">Free community</a><a href="#community-pricing">Inner Circle</a></div>
      <div><h4>Stay close</h4><form class="news" id="news"><input type="email" required placeholder="Your email" aria-label="Email"><button>Join</button></form></div>
    </div>`;
  document.getElementById('news').addEventListener('submit', e => { e.preventDefault(); PMA.toast('You are on the list. Welcome to PMA Life.'); e.target.reset(); });
  document.getElementById('cartbtn').addEventListener('click', () => PMA.go('cart'));
  PMA.cart.paint();
}


/* ---- bottom tab bar: the site's normal tabs, or the store's own Noon-style tabs on store pages (round 5) ---- */
const STORE_ROUTE = /^(shop|product|cart|checkout|order)/;
const SITE_TABS = [['home','Home','M3 11l9-7 9 7v9h-6v-6H9v6H3z'],['pillars','Explore','M4 4h7v7H4zM13 4h7v4h-7zM4 13h7v7H4zM13 10h7v10h-7z'],
  ['trips','Trips','M2 16l20-8-6 12-3-5-5-1z'],['shop','Shop','M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2'],['community','Community','M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 3-5 6-5s4 2 4 5']];
const STORE_TABS = [['shop','Home','M3 11l9-7 9 7v9h-6v-6H9v6H3z'],['shop-categories','Categories','M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
  ['shop-deals','Deals','M3 12V4h8l10 10-8 8zM7.5 8.5h.01'],['account','Account','M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6'],
  ['cart','Cart','M3 4h2l2.4 11h11l2-8H6.2M9 19.5h.01M17 19.5h.01']];
function paintTabs(store) {
  const t = document.getElementById('tabs'), mode = store ? 'store' : 'site';
  if (t.dataset.mode === mode) return;
  t.dataset.mode = mode; t.setAttribute('aria-label', store ? 'Store' : 'Sections');
  document.body.classList.toggle('store-tabs', store);
  t.innerHTML = (store ? STORE_TABS : SITE_TABS).map(([h, l, d]) => `<a href="#${h}" data-${store ? 'st' : 'r'}="${h}"${h === 'cart' ? ' data-carttarget' : ''}><span class="ti"><svg viewBox="0 0 24 24" width="22" height="22"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>${h === 'cart' ? '<i class="cartn tabn">0</i>' : ''}</span><span>${l}</span></a>`).join('');
  if (store) t.querySelector('[data-st=account]').addEventListener('click', e => { e.preventDefault(); PMA.account(); });
  else t.querySelector('[data-r=pillars]').addEventListener('click', e => { e.preventDefault(); document.getElementById('burger').click(); });
  PMA.cart.paint(true);
}
/* simple account sheet for the store tab bar */
PMA.account = () => {
  const last = store.get('lastOrder', null), saved = store.get('wish', []).length;
  const ic = d => `<svg viewBox="0 0 24 24" width="20" height="20"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const row = (h, d, t, sub) => `<a class="acc-row" href="#${h}">${ic(d)}<span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span><em>→</em></a>`;
  const box = PMA.modal(`<div class="acc-head"><span class="acc-av">${ic('M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6')}</span><div><h3>Your account</h3><p>Sign in to track orders and keep your saved kit.</p></div></div>
    <form class="acc-form"><input type="email" required placeholder="Your email" aria-label="Email" autocomplete="email"><button class="btn">Continue</button></form>
    <nav class="acc-list">${row(last ? 'order-done' : 'shop', 'M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2', 'Orders', last ? 'Last order ' + PMA.esc(last.no) : 'No orders yet')}
      ${row('shop-saved', 'M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 4 4 7.3 4c2 0 3.6 1.1 4.7 2.8C13.1 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.6 19.5 15.4 12 20 12 20z', 'Saved items', saved ? saved + ' saved' : '')}
      ${row('cart', 'M3 4h2l2.4 11h11l2-8H6.2', 'Cart', PMA.cart.count() ? PMA.cart.count() + ' in your cart' : '')}
      ${row('community', 'M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 3-5 6-5s4 2 4 5', 'Free community', 'Join in 10 seconds')}
      ${row('home', 'M3 11l9-7 9 7v9h-6v-6H9v6H3z', 'Back to PMA Life', '')}</nav>`, 'acc-sheet');
  box.querySelector('.acc-form').onsubmit = e => { e.preventDefault(); PMA.closeModal(); PMA.toast('Check your inbox for a sign-in link.'); };
  box.querySelector('.acc-list').onclick = e => { if (e.target.closest('a')) PMA.closeModal(); };
};

/* ---- visual mega menu (burger): image tiles per group, not a text list ---- */
function buildMenu() {
  const M = (window.PMA_DATA && window.PMA_DATA.menu) || {};
  const tile = (h, img, t, sub, cls = '') => `<a class="mt ${cls}" href="#${h}" style="--d:${(tile.n = (tile.n || 0) + 1) * 45}ms">
      <span class="mi">${img ? `<img src="assets/${img}" alt="" loading="lazy">` : ''}</span><span class="mtx"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span></a>`;
  tile.n = 0;
  const g = (title, lead, body, cls) => `<section class="mg ${cls}"><header><h3>${title}</h3><p>${lead}</p></header><div class="mgrid">${body}</div></section>`;
  const P = M.pillars || [], T = M.trips || [], S = M.shop || [];
  const el = document.getElementById('menu');
  el.innerHTML = `<div class="mwrap">
    ${g('Improve', 'One way to live life.', P.map(x => tile(x.h, x.img, x.t, x.sub, 'big')).join(''), 'm-improve')}
    ${g('Escape', 'Trips and retreats we arrange end to end.', T.map(x => tile(x.h, x.img, x.t, x.sub)).join('') + tile('trips', '', 'All destinations', 'See every trip', 'all'), 'm-trips')}
    ${g('Shop', 'Gear, fuel and tools for the path.', S.map(x => tile(x.h, x.img, x.t, x.sub, 'prod')).join('') + tile('shop', '', 'Open the store', 'Offers and new in', 'all'), 'm-shop')}
    ${g('Belong', 'You are not doing this alone.', tile('community', M.free || '', 'Free community', 'Join in 10 seconds') + tile('community-pricing', M.paid || '', 'Inner Circle', 'Courses, coaching, live calls', 'gold') + tile('home', M.home || '', 'Home', 'Start here'), 'm-belong')}
  </div>`;
  const b = document.getElementById('burger');
  const set = open => { document.body.classList.toggle('menu-open', open); b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  b.onclick = () => set(!document.body.classList.contains('menu-open'));
  el.onclick = e => { if (e.target.closest('a')) set(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  PMA.closeMenu = () => set(false);
}

/* ---- router ---- */
let cleanup = null, lastRaw = null;
const HERO_SEL = '.p-hero,.c-hero,.c-prhero,.c-app,.t-hero,.t-eq,.t-ty,.s-hero,.s-chero,.s-ptop,.s-cartpg,.b-main';
function render() {
  const raw = (location.hash || '#home').slice(1) || 'home';
  lastRaw = raw;
  let fn = PMA.routes[raw], param = null, key = raw;
  if (!fn) for (const k of Object.keys(PMA.routes)) if (k.endsWith('*') && raw.startsWith(k.slice(0, -1))) { fn = PMA.routes[k]; param = raw.slice(k.length - 1); key = k; break; }
  if (!fn) { fn = PMA.routes.home; key = 'home'; }
  document.body.classList.remove('menu-open');
  if (typeof cleanup === 'function') { try { cleanup(); } catch {} }
  const el = document.getElementById('view');
  el.className = 'view r-' + key.replace('*', '');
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
/* Tile -> page morph. The tapped tile and the new page's first block share one view-transition-name ("expand"),
   so the browser grows the tile into the page. Without the API (or with reduced motion) the page fades up instead. */
const canVT = () => !!document.startViewTransition && !PMA.reduced;
function swap(tile) {
  if (!canVT()) { render(); const v = document.getElementById('view'); v.classList.remove('enter'); void v.offsetWidth; v.classList.add('enter'); return; }
  lastRaw = (location.hash || '#home').slice(1) || 'home';
  if (tile) tile.style.viewTransitionName = 'expand';
  document.documentElement.classList.toggle('vt-tile', !!tile);
  const t = document.startViewTransition(() => {
    if (tile) tile.style.viewTransitionName = '';
    render();
    if (tile) { const h = document.querySelector('#view ' + HERO_SEL.split(',').join(',#view ')); if (h) { h.style.viewTransitionName = 'expand'; PMA._vtHero = h; } }
  });
  t.ready.catch(() => {}); t.updateCallbackDone.catch(err => console.error(err));
  t.finished.catch(() => {}).finally(() => { if (PMA._vtHero) { PMA._vtHero.style.viewTransitionName = ''; PMA._vtHero = null; } document.documentElement.classList.remove('vt-tile'); });
}
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute('href').slice(1); if (!h || !/^[a-z0-9-]+$/i.test(h)) return;
  if (h === lastRaw) return;
  if (!PMA.routes[h] && !Object.keys(PMA.routes).some(k => k.endsWith('*') && h.startsWith(k.slice(0, -1)))) return; // in-page anchors
  e.preventDefault();
  history.pushState(null, '', '#' + h);
  swap(a.closest('.tile,.mt'));
});
PMA.go = h => { if (location.hash === '#' + h) render(); else { history.pushState(null, '', '#' + h); swap(null); } };

/* ---- reveal on scroll: add class "rv" to anything; it gets "in" when visible ---- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
PMA.reveal = root => requestAnimationFrame(() => (root || document).querySelectorAll('.rv:not(.in)').forEach(n => PMA.reduced ? n.classList.add('in') : io.observe(n)));

/* ---- toast + modal + promo pop-up ---- */
PMA.toast = (msg, icon = '✓') => {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<b>${PMA.esc(icon)}</b><span>${PMA.esc(msg)}</span>`;
  document.getElementById('toasts').appendChild(t); setTimeout(() => t.classList.add('out'), 2800); setTimeout(() => t.remove(), 3300);
};
PMA.modal = (html, cls = '') => {
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="mbox ${cls}" role="dialog" aria-modal="true"><button class="mx" aria-label="Close">×</button>${html}</div>`;
  m.classList.add('open'); document.body.style.overflow = 'hidden';
  m.querySelector('.mx').onclick = PMA.closeModal; m.onclick = e => { if (e.target === m) PMA.closeModal(); };
  return m.querySelector('.mbox');
};
PMA.closeModal = () => { const m = document.getElementById('modal'); m.classList.remove('open'); m.innerHTML = ''; document.body.style.overflow = ''; };
addEventListener('keydown', e => { if (e.key === 'Escape') PMA.closeModal(); });

/* ---- cart (demo, kept in this browser) ---- */
PMA.cart = {
  items: store.get('cart', []),
  save() { store.set('cart', this.items); this.paint(); },
  add(id, qty = 1, opt = '') { const f = this.items.find(i => i.id === id && i.opt === opt); f ? f.qty += qty : this.items.push({ id, qty, opt }); this.save(); },
  set(id, opt, qty) { this.items = this.items.map(i => i.id === id && i.opt === opt ? { ...i, qty } : i).filter(i => i.qty > 0); this.save(); },
  count() { return this.items.reduce((a, i) => a + i.qty, 0); },
  paint(quiet) { const c = this.count(); document.querySelectorAll('.cartn').forEach(n => { n.textContent = c; n.classList.toggle('has', c > 0); if (quiet) return; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }); }
};

addEventListener('hashchange', () => { const raw = (location.hash || '#home').slice(1) || 'home'; if (raw !== lastRaw) swap(null); });
addEventListener('DOMContentLoaded', () => { shell(); render(); });
}
