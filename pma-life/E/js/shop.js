/* PMA Life Store (section "shop", CSS prefix s-). GHL Store mapping: Products, Collections, Variants (own price /
   compare-at / stock), Reviews & Ratings, Related Products, Cart, Checkout, Coupons, post-purchase Upsell.
   No order-bump checkbox in checkout. No "pay in 3" anywhere (Sam, round 5: "it looks weird").
   Store home = Noon-app style (round 5): slim search, thin offer strip, swipeable image banners, category tiles, offer rows.
   Store pages get their own bottom tab bar (Home, Categories, Deals, Account, Cart) from app.js.
   Floating products on the hero banner + collection heroes; product page stays clean.
   Variation A ("Obsidian") floats layered real cut-outs with pointer parallax; B ("Daylight") uses CSS 3D cards. Same features. */
(() => {
const PMA = window.PMA;
const VAR = () => document.body.dataset.variant || 'A';
let D, P = {}, LIST = [], COLS = {};
const money = n => PMA.money(n), esc = s => PMA.esc(s);
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

function init() {
  if (D) return;
  D = (window.PMA_DATA && window.PMA_DATA.shop) || { products: [], bundles: [], collections: [], shelves: {}, promos: [], img: {}, reviews: { any: [] }, names: ['A. B.'] };
  D.img = D.img || {};
  D.products.forEach(p => {
    p.vars = (p.v ? p.v[1] : [['Standard', p.p, p.w, 20]]).map(([n, pr, w, s]) => ({ n, p: pr, w, s }));
    p.vlabel = p.v ? p.v[0] : 'Option';
    P[p.id] = p; LIST.push(p);
  });
  (D.bundles || []).forEach(b => {
    b.c = ['bundles']; b.bundle = true; b.vlabel = 'Kit';
    b.vars = [{ n: 'Complete kit', p: b.p, w: b.w, s: 24 }];
    b.hl = ['Includes: ' + b.items.map(i => P[i] ? P[i].n : i).join(', '), 'Save ' + money(b.w - b.p) + ' vs buying separately', 'Ships together in one PMA box', 'Free delivery on this kit'];
    b.how = 'Open the box, start with the item Matt marks on the welcome card, and post your first day in the community Wins channel.';
    b.spec = b.items.filter(i => P[i]).map(i => [P[i].n, money(P[i].p)]);
    P[b.id] = b; LIST.push(b);
  });
  D.collections.forEach(c => COLS[c.id] = c);
  LIST.forEach((p, i) => { p.idx = i; p.stock = p.vars.reduce((a, v) => a + v.s, 0); p.low = p.vars.some(v => v.s > 0 && v.s <= 6); });
}

/* ---------- small helpers ---------- */
const off = p => p.w ? Math.round((1 - p.p / p.w) * 100) : 0;
const stars = (r, cls = '') => `<span class="s-stars ${cls}" style="--v:${(r / 5) * 100}%" aria-label="${r} out of 5">★★★★★</span>`;
const hue = id => hash(id) % 360;
const initials = n => n.replace(/^PMA (Life )?/, '').split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const imgOf = id => D.img[id] ? 'assets/' + D.img[id] : '';
function pic(p, cls = '') {
  if (p.bundle) return `<span class="s-pic s-bpic ${cls}">${p.items.slice(0, 3).map((i, k) => `<span class="s-bi s-bi${k}">${pic(P[i] || { id: i, n: i })}</span>`).join('')}</span>`;
  const src = imgOf(p.id);
  return src ? `<span class="s-pic ${cls}"><img src="${src}" alt="${esc(p.n)}" loading="lazy" draggable="false"></span>`
    : `<span class="s-pic ${cls}"><span class="s-ph" style="--hu:${hue(p.id)}"><b>${esc(initials(p.n || '?'))}</b></span></span>`;
}
function badges(p, deal) {
  const b = [];
  if (off(p) >= 5) b.push(`<i class="s-bd s-bd-off">-${off(p)}%</i>`);
  if (p.b === 'best') b.push('<i class="s-bd s-bd-best">Best seller</i>');
  if (p.b === 'new') b.push('<i class="s-bd s-bd-new">New</i>');
  if (p.bundle) b.push('<i class="s-bd s-bd-kit">Bundle</i>');
  return b.length ? `<span class="s-badges">${b[0]}</span>` : '';
}
const heart = id => `<button class="s-heart ${wish().includes(id) ? 'on' : ''}" data-wish="${id}" aria-label="Save to wishlist"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 4 4 7.3 4c2 0 3.6 1.1 4.7 2.8C13.1 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.6 19.5 15.4 12 20 12 20z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></button>`;
const short = p => { if (!p.br) return p.n; let n = p.n.startsWith(p.br + ' ') ? p.n.slice(p.br.length + 1) : p.n; return n.replace(' - ' + p.br, ''); };
const claimed = id => 38 + (hash(id + 'c') % 55);
function card(p, o = {}) {
  if (!p) return '';
  return `<article class="s-card ${o.cls || ''}" data-id="${p.id}">
    <a class="s-cimg" href="#product-${p.id}" aria-label="${esc(p.n)}">${pic(p)}${badges(p, o.deal)}</a>${heart(p.id)}
    <div class="s-cbody">
      ${p.br ? `<small class="s-cbr">${esc(p.br)}</small>` : ''}<a class="s-cname" href="#product-${p.id}">${esc(short(p))}</a>
      <div class="s-rate">${stars(p.r)}<b>${p.r.toFixed(1)}</b><span>(${p.rc.toLocaleString('en-US')})</span></div>
      <div class="s-price"><b>${money(p.p)}</b>${p.w ? `<s>${money(p.w)}</s>` : ''}</div>
      ${o.deal ? `<div class="s-claim"><span style="--c:${claimed(p.id)}%"></span><small>${claimed(p.id)}% claimed</small></div>` : ''}
      <button class="s-add" data-add="${p.id}" aria-label="Add ${esc(p.n)} to cart"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>Add</span></button>
    </div></article>`;
}
const shelf = (id, title, sub, items, o = {}) => items.length ? `<section class="s-shelf s-sec rv ${o.cls || ''}"><header class="s-sh"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${id ? `<a class="s-all" href="#shop-${id}">See all <span>→</span></a>` : ''}</header>
  <div class="rail s-rail">${items.map(p => card(p, o)).join('')}</div></section>` : '';

/* contact shadows follow the real width of each cut-out (--pw = share of its box the product fills) */
const SHADOW_IMG = '.s-lyb img, .s-cimg>.s-pic img, .s-cimg2>.s-pic img, .s-flin .s-pic img, .s-gslide>.s-pic:not(.s-life) img';
function fitShadows(root) {
  root.querySelectorAll(SHADOW_IMG).forEach(img => {
    const set = () => { const w = img.clientWidth, h = img.clientHeight; if (!w || !h || !img.naturalWidth) return;
      const host = img.closest('.s-ly, .s-cimg, .s-cimg2, .s-fl, .s-gslide'); if (host) host.style.setProperty('--pw', Math.min(1, img.naturalWidth / img.naturalHeight * h / w).toFixed(3)); };
    if (img.complete && img.naturalWidth) set(); else img.addEventListener('load', set, { once: true });
  });
}

/* ---------- wishlist, recently viewed, cart maths ---------- */
const wish = () => PMA.store.get('wish', []);
const recent = () => PMA.store.get('recent', []).filter(id => P[id]);
function variantOf(p, opt) { return p.vars.find(v => v.n === opt) || p.vars[0]; }
function cartLines() { return PMA.cart.items.filter(i => P[i.id]).map(i => { const p = P[i.id], v = variantOf(p, i.opt); return { ...i, p, v, line: v.p * i.qty }; }); }
const subtotal = () => cartLines().reduce((a, l) => a + l.line, 0);
function totals(lines, o = {}) {
  const sub = lines.reduce((a, l) => a + l.line, 0), cp = D.coupons[PMA.store.get('coupon', '')];
  const disc = cp ? Math.round(sub * cp.pct / 100) : 0;
  let ship = sub - disc >= D.freeShip || !sub ? 0 : D.shipFee;
  if (o.ship === 'exp') ship = D.expressFee;
  const cod = o.pay === 'cod' ? D.codFee : 0;
  return { sub, disc, ship, cod, total: sub - disc + ship + cod, cp };
}
const fsBar = () => `<div class="s-fs" role="status"></div>`;
function paintFS(root) {
  const sub = subtotal(), left = D.freeShip - sub, pct = Math.min(100, sub / D.freeShip * 100);
  (root || document).querySelectorAll('.s-fs').forEach(el => {
    el.innerHTML = `<div class="s-fst">${left > 0 ? `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.7" fill="currentColor"/><circle cx="17" cy="17.5" r="1.7" fill="currentColor"/></svg><span><b>${money(left)}</b> away from free delivery</span>` : `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12l5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Free delivery</b> on this order</span>`}</div>
      <div class="s-fsb"><i style="width:${pct}%"></i></div>`;
    el.classList.toggle('done', left <= 0);
  });
}

/* ---------- add to cart: fly animation + toast ---------- */
function flyToCart(fromEl) {
  const cart = [...document.querySelectorAll('[data-carttarget]')].find(c => c.getBoundingClientRect().width > 0); if (!fromEl || !cart || PMA.reduced) return;
  const a = fromEl.getBoundingClientRect(), b = cart.getBoundingClientRect(); if (!a.width) return;
  const g = fromEl.cloneNode(true); g.classList.add('s-fly');
  Object.assign(g.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.appendChild(g);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = g.animate([{ transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
    { transform: `translate(${dx * .55}px,${dy * .55 - 90}px) scale(.55) rotate(-14deg)`, opacity: 1, offset: .55 },
    { transform: `translate(${dx}px,${dy}px) scale(.08) rotate(-30deg)`, opacity: .4 }], { duration: 850, easing: 'cubic-bezier(.45,.05,.4,1)' });
  anim.onfinish = () => { g.remove(); cart.classList.remove('s-shake'); void cart.offsetWidth; cart.classList.add('s-shake'); };
}
function addToCart(id, opt, qty = 1, fromEl, quiet) {
  const p = P[id]; if (!p) return;
  const v = opt ? variantOf(p, opt) : p.vars.find(x => x.s > 0 && x.p === p.p) || p.vars.find(x => x.s > 0) || p.vars[0];
  PMA.cart.add(id, qty, v.n);
  flyToCart(fromEl);
  if (!quiet) addedToast(p, v, qty);
  paintFS();
}
function addedToast(p, v, qty) {
  document.querySelectorAll('.s-added').forEach(n => n.remove());
  const t = document.createElement('div'); t.className = 's-added';
  t.innerHTML = `<span class="s-adi">${pic(p)}</span><div><b>Added to cart</b><small>${qty > 1 ? qty + ' x ' : ''}${esc(p.n)}${p.vars.length > 1 ? ' · ' + esc(v.n) : ''}</small></div><a href="#cart" class="s-adb">View cart</a>`;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3100);
}

/* ---------- shared delegation for cards (add, wishlist) ---------- */
function wire(el) {
  const onClick = e => {
    if (e.target.closest('[data-sopen]')) { e.preventDefault(); openSearch(); return; }
    const add = e.target.closest('[data-add]');
    if (add) { e.preventDefault(); const c = add.closest('.s-card'); addToCart(add.dataset.add, null, 1, c && c.querySelector('.s-pic')); add.classList.add('ok'); setTimeout(() => add.classList.remove('ok'), 900); return; }
    const w = e.target.closest('[data-wish]');
    if (w) { e.preventDefault(); const id = w.dataset.wish; let l = wish(); const on = !l.includes(id); l = on ? [id, ...l] : l.filter(x => x !== id); PMA.store.set('wish', l);
      el.querySelectorAll(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
      PMA.toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist', on ? '♥' : '✓'); }
  };
  el.addEventListener('click', onClick);
}

/* ---------- compact store header (round 5): section tabs + a search icon that opens a search sheet ---------- */
let QUERY = '';
const GRID_IC = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
const SEARCH_IC = '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const HEART_IC = '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 4 4 7.3 4c2 0 3.6 1.1 4.7 2.8C13.1 5.1 14.7 4 16.7 4 20 4 22.4 7.2 21.2 10.6 19.5 15.4 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
function subNav(cur) {
  const items = [['shop', 'Store'], ['shop-all', 'Shop all'], ['shop-deals', 'Deals'], ['shop-best', 'Best sellers'], ['shop-new', 'New in'], ['shop-bundles', 'Bundles'], ...D.collections.map(c => ['shop-' + c.id, c.n])];
  return `<nav class="s-subnav" aria-label="Store sections"><div class="s-subin">${items.map(([h, t]) => `<a href="#${h}" class="${h === 'shop-all' ? 's-sn-all ' : ''}${h === cur ? 'on' : ''}"${h === cur ? ' aria-current="page"' : ''}>${h === 'shop-all' ? GRID_IC : ''}${esc(t)}</a>`).join('')}</div></nav>`;
}
/* home: one slim search field (like Noon); every other store page: tabs + a search icon */
function searchBar(cur = '', home = false) {
  return `<div class="s-sbar ${home ? 's-sbhome' : ''}"><div class="s-sbrow">
    ${home ? `<button class="s-sfake" data-sopen>${SEARCH_IC}<span>Search ${LIST.length} products</span></button>` : subNav(cur) + `<button class="s-sic" data-sopen aria-label="Search the store">${SEARCH_IC}</button>`}
    <a class="s-saved" href="#shop-saved" aria-label="Saved items">${HEART_IC}</a></div></div>`;
}
function wireSubNav(el) { const on = el.querySelector('.s-subnav .on'), box = el.querySelector('.s-subin'); if (on && box && on.offsetLeft + on.offsetWidth > box.clientWidth - 30) box.scrollLeft = on.offsetLeft - box.clientWidth / 2 + on.offsetWidth / 2; }
const shopAllBtn = (cls = '', ghost = true) => `<a class="btn ${ghost ? 'ghost ' : ''}s-allbtn ${cls}" href="#shop-all">${GRID_IC}Shop all products</a>`;
const crumb = (...parts) => `<nav class="s-crumb" aria-label="Breadcrumb"><a href="#shop">Store</a>${parts.map(([h, t]) => `<span>/</span>${h ? `<a href="#${h}">${esc(t)}</a>` : `<b>${esc(t)}</b>`}`).join('')}</nav>`;
function closeSearch() {
  const ov = document.querySelector('.s-sov'); if (!ov) return;
  document.body.classList.remove('s-sopen'); ov.classList.remove('open'); setTimeout(() => ov.remove(), 260);
}
function openSearch() {
  init(); document.querySelector('.s-sov')?.remove();
  const ov = document.createElement('div'); ov.className = 's-sov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Search the store');
  ov.innerHTML = `<div class="s-sovin"><form class="s-search" role="search" autocomplete="off">${SEARCH_IC}
    <input type="search" name="q" placeholder="Search the store" aria-label="Search the store" value="${esc(QUERY)}" enterkeyhint="search">
    <button type="button" class="s-sx">Cancel</button></form><div class="s-sugg"></div></div>`;
  document.body.appendChild(ov); document.body.classList.add('s-sopen');
  const f = ov.querySelector('form'), inp = f.q, box = ov.querySelector('.s-sugg');
  const show = () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) { box.innerHTML = `<div class="s-sgh">Popular right now</div><div class="s-sgtags">` + ['whey', 'stanley', 'nike', 'atomic habits', 'kettlebell', 'theragun'].map(t => `<button type="button" class="s-sgt" data-q="${t}">${t}</button>`).join('') + `</div><div class="s-sgh">Categories</div><div class="s-sgtags">` + D.collections.map(c => `<a class="s-sgt" href="#shop-${c.id}">${esc(c.n)}</a>`).join('') + '</div>'; return; }
    const ps = LIST.filter(p => (p.n + ' ' + (p.br || '') + ' ' + p.c.join(' ') + ' ' + (p.d || '')).toLowerCase().includes(q)).sort((a, b) => (b.n.toLowerCase().includes(q) - a.n.toLowerCase().includes(q)) || b.sold - a.sold).slice(0, 6);
    const cs = D.collections.filter(c => c.n.toLowerCase().includes(q) || c.id.includes(q)).slice(0, 3);
    box.innerHTML = (cs.length ? `<div class="s-sgh">Collections</div><div class="s-sgtags">` + cs.map(c => `<a class="s-sgt" href="#shop-${c.id}">${esc(c.n)}</a>`).join('') + '</div>' : '') +
      (ps.length ? `<div class="s-sgh">Products</div>` + ps.map(p => `<a class="s-sgr" href="#product-${p.id}">${pic(p)}<span><i class="s-sgn">${esc(p.n).replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'), '<mark>$1</mark>')}</i><small>${money(p.p)} · ${stars(p.r)}</small></span></a>`).join('') : `<div class="s-sge">No products match "${esc(inp.value)}". Try "protein" or "bottle".</div>`);
  };
  show(); inp.addEventListener('input', show);
  box.addEventListener('click', e => { const t = e.target.closest('[data-q]'); if (t) { inp.value = t.dataset.q; show(); inp.focus(); } else if (e.target.closest('a')) closeSearch(); });
  ov.querySelector('.s-sx').onclick = closeSearch;
  ov.addEventListener('click', e => { if (e.target === ov) closeSearch(); });
  f.addEventListener('submit', e => { e.preventDefault(); QUERY = inp.value.trim(); closeSearch(); PMA.go('shop-all'); });
  requestAnimationFrame(() => { ov.classList.add('open'); inp.focus({ preventScroll: true }); });
}
addEventListener('hashchange', closeSearch);
addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

/* ---------- countdown to midnight ---------- */
function cdText() { const n = new Date(), m = new Date(n); m.setHours(24, 0, 0, 0); let s = Math.floor((m - n) / 1000);
  const h = Math.floor(s / 3600); s %= 3600; const mi = Math.floor(s / 60); s %= 60; return [h, mi, s].map(x => String(x).padStart(2, '0')); }
const cdHTML = () => `<span class="s-cd" aria-label="Time left today">${cdText().map((x, i) => `<b>${x}</b>${i < 2 ? '<i>:</i>' : ''}`).join('')}</span>`;

/* ---------- floating 3D products: CSS stage (B, collection heroes, A fallback) ---------- */
function cssStage(ids, cls = '') {
  return `<div class="s-stage ${cls}" aria-hidden="true"><div class="s-orbit">${ids.filter(i => P[i]).map((id, k) => `<a class="s-fl s-fl${k}" href="#product-${id}" tabindex="-1" style="--k:${k}">
    <span class="s-flin">${pic(P[id])}</span><span class="s-shadow"></span>${k === 0 && off(P[id]) ? `<i class="s-stk">-${off(P[id])}%</i>` : ''}</a>`).join('')}</div></div>`;
}
function tiltStage(stage, bag) {
  if (!stage || PMA.reduced) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf, vis = true;
  const move = e => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; };
  const tick = t => { if (vis) { const auto = matchMedia('(hover:none)').matches; const ax = auto ? Math.sin(t / 2200) * .7 : tx, ay = auto ? Math.cos(t / 2900) * .4 : ty;
    cx += (ax - cx) * .06; cy += (ay - cy) * .06; stage.style.setProperty('--rx', (-cy * 9).toFixed(2) + 'deg'); stage.style.setProperty('--ry', (cx * 14).toFixed(2) + 'deg');
    stage.style.setProperty('--mx', cx.toFixed(3)); stage.style.setProperty('--my', cy.toFixed(3)); } raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(es => vis = es[0].isIntersecting); io.observe(stage);
  addEventListener('pointermove', move); raf = requestAnimationFrame(tick);
  bag.push(() => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); io.disconnect(); });
}

/* ---------- A: layered real cut-outs (2D layers, no preserve-3d, so drop-shadows render cleanly) ---------- */
const LAY = [[50, 54, 44, 1], [17, 33, 25, .6], [83, 31, 25, .65], [17, 76, 27, .85], [84, 73, 21, .85], [37, 13, 15, .35], [63, 13, 15, .35]];
function layerStage(ids, inLink) { // inLink: the stage sits inside a banner link, so no nested links (spans instead)
  const tag = inLink ? 'span' : 'a';
  return `<${inLink ? 'span' : 'div'} class="s-lay" aria-hidden="true"><span class="s-laglow"></span>${ids.filter(i => P[i] && imgOf(i)).slice(0, LAY.length).map((id, k) => { const [x, y, w, d] = LAY[k];
    return `<${tag} class="s-ly s-ly${k}"${inLink ? '' : ` href="#product-${id}" tabindex="-1"`} style="--x:${x}%;--y:${y}%;--w:${w}%;--d:${d};--k:${k}"><span class="s-lyb"><img src="${imgOf(id)}" alt="" draggable="false"></span><span class="s-lysh"></span>${k === 0 && off(P[id]) ? `<i class="s-stk">-${off(P[id])}%</i>` : ''}</${tag}>`; }).join('')}</${inLink ? 'span' : 'div'}>`;
}

/* ---------- Noon-style banner carousel: native swipe (scroll-snap), the next banner peeks in, no dots, no arrows ---------- */
function bannerTag(b) {
  if (b.h.startsWith('product-')) { const p = P[b.h.slice(8)]; return p && p.w ? 'Save ' + money(p.w - p.p) : ''; }
  const l = shelfItems(b.h.slice(5)), m = Math.max(0, ...l.map(off));
  return m >= 5 ? `Up to ${m}% off` : '';
}
function bannersHTML() {
  return `<section class="s-bnr" aria-label="Offers"><div class="s-btrack">${(D.banners || []).map((b, i) => {
    const ids = b.ids.filter(id => P[id] && imgOf(id)), tag = b.hero ? 'The PMA Life Store' : bannerTag(b);
    return `<a class="s-bn ${b.hero ? 's-bnhero' : ''}" href="#${b.h}" style="--i:${i}" aria-label="${esc(b.t)}">
      ${b.bg ? `<img class="s-bnbg" src="assets/${b.bg}" alt="" ${i > 1 ? 'loading="lazy"' : ''} draggable="false">` : ''}
      ${b.hero ? layerStage(ids, true) : `<span class="s-bnart s-bnart${ids.length}">${ids.map((id, k) => `<span class="s-bnp s-bnp${k}" style="--k:${k}"><img src="${imgOf(id)}" alt="" draggable="false"><i></i></span>`).join('')}</span>`}
      <span class="s-bntx">${tag ? `<small>${esc(tag)}</small>` : ''}<b>${b.hero ? 'Gear up for <em class="acc">a way to live life</em>' : esc(b.t)}</b><span>${esc(b.s)}</span><u>${esc(b.cta)} <i>→</i></u></span></a>`; }).join('')}</div></section>`;
}
function wireBanners(el, bag) {
  const tr = el.querySelector('.s-btrack'); if (!tr) return;
  const slides = [...tr.children]; let cur = 0, stop = PMA.reduced, vis = true;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) cur = slides.indexOf(e.target); }), { root: tr, threshold: .6 });
  slides.forEach(s => io.observe(s));
  const io2 = new IntersectionObserver(es => vis = es[0].isIntersecting); io2.observe(tr);
  const halt = () => { stop = true; };
  ['pointerdown', 'touchstart', 'wheel'].forEach(t => tr.addEventListener(t, halt, { passive: true, once: true }));
  const timer = setInterval(() => { if (stop || !vis || document.hidden) return; const n = slides[(cur + 1) % slides.length];
    tr.scrollTo({ left: n.offsetLeft - slides[0].offsetLeft, behavior: 'smooth' }); }, 5200);
  bag.push(() => { clearInterval(timer); io.disconnect(); io2.disconnect(); });
}

/* =================================================================== STORE FRONT */
const CAT_PIC = { supplements: 'on-gold-whey', shakers: 'stanley-quencher', training: 'rogue-kettlebell', apparel: 'nike-metcon', recovery: 'theragun', tech: 'apple-watch', books: 'atomic-habits', smoothie: 'nutribullet', travel: 'samsonite' };
const byC = c => LIST.filter(p => p.c.includes(c));
function shelfItems(id) {
  if (id === 'best') return LIST.filter(p => !p.bundle).sort((a, b) => b.sold - a.sold);
  if (id === 'new') return LIST.filter(p => p.b === 'new').concat(LIST.filter(p => !p.bundle && p.b !== 'new').sort((a, b) => hash(a.id) - hash(b.id)).slice(0, 5));
  if (id === 'bundles') return LIST.filter(p => p.bundle);
  if (id === 'under-1000') return LIST.filter(p => p.p < 1000).sort((a, b) => a.p - b.p);
  if (id === 'matts-picks') return (D.matt || []).map(i => P[i]).filter(Boolean);
  if (id === 'deals') return (D.deals || []).map(i => P[i]).filter(Boolean).concat(LIST.filter(p => off(p) >= 20 && !(D.deals || []).includes(p.id)));
  if (id === 'saved') return wish().map(i => P[i]).filter(Boolean);
  if (id === 'all') return LIST.slice();
  return byC(id);
}

const PCT_IC = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M19 5L5 19" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="7" cy="7" r="2.6" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17" cy="17" r="2.6" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
/* Noon-style "Shop by category" tiles: rounded squares with a real product, label under */
function catTiles() {
  const t = (h, inner, label, cls = '', i = 0) => `<a class="s-nc ${cls}" href="#${h}" style="--i:${i}"><span class="s-ncim">${inner}</span><b>${esc(label)}</b></a>`;
  const prod = id => P[id] ? `<img src="${imgOf(id)}" alt="" loading="lazy" draggable="false"><i></i>` : '';
  return t('shop-deals', `<span class="s-ncic">${PCT_IC}</span>`, 'Deals', 's-ncdeal', 0) + t('shop-all', `<span class="s-ncic">${GRID_IC}</span>`, 'Shop all', 's-ncall', 1) +
    D.collections.map((c, i) => t('shop-' + c.id, prod(CAT_PIC[c.id]), c.n, '', i + 2)).join('') + t('shop-bundles', prod('blenderbottle') , 'Bundles', '', 12);
}
/* small image-led offer tiles (2 x 2 on phones), each opens its own shelf */
function offerTiles() {
  const o = [['shop-best', 'Best sellers', 'Most loved', ['on-gold-whey', 'stanley-quencher']], ['shop-new', 'New in', 'Fresh this month', ['whoop', 'owala-freesip']],
    ['shop-under-1000', 'Under £20', 'Small habits', ['moleskine', 'speed-rope']], ['shop-matts-picks', "Matt's picks", 'What he uses', ['atomic-habits', 'rogue-kettlebell']]];
  return `<section class="s-offers s-sec rv" aria-label="Offers"><div class="s-ogrid">${o.map(([h, t, sub, ids], i) => `<a class="s-of s-of${i}" href="#${h}"><span class="s-oftx"><b>${t}</b><small>${sub}</small></span>
    <span class="s-ofart">${ids.filter(id => P[id] && imgOf(id)).map((id, k) => `<span class="s-ofp s-ofp${k}"><img src="${imgOf(id)}" alt="" loading="lazy" draggable="false"></span>`).join('')}</span></a>`).join('')}</div></section>`;
}
PMA.route('shop', el => {
  init(); const bag = [];
  const deals = shelfItems('deals').slice(0, 8);
  el.innerHTML = `
  ${searchBar('shop', true)}
  <a class="s-strip" href="#shop-all"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 12V4h8l10 10-8 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.5" fill="currentColor"/></svg><span><b>10% off</b> your first order with <b>PMA10</b></span><em>Free delivery over ${money(D.freeShip)}</em></a>
  ${bannersHTML()}
  <section class="s-ncats" aria-label="Shop by category"><header class="s-sh"><div><h2>Shop by category</h2></div><a class="s-all" href="#shop-categories">See all <span>→</span></a></header>
    <div class="s-ncrail">${catTiles()}</div></section>
  <section class="s-deals s-sec rv"><header class="s-sh"><div><h2><span class="s-bolt">⚡</span> Deals of the day</h2><p>Ends in ${cdHTML()}</p></div><a class="s-all" href="#shop-deals">See all <span>→</span></a></header>
    <div class="rail s-rail">${deals.map(p => card(p, { deal: true, cls: 's-dealc' })).join('')}</div></section>
  ${offerTiles()}
  ${shelf('best', 'Best sellers', 'What the community buys most', shelfItems('best').slice(0, 10))}
  <section class="s-bundles s-sec rv"><header class="s-sh"><div><h2>Bundles</h2><p>Pick a kit, save more.</p></div><a class="s-all" href="#shop-bundles">See all <span>→</span></a></header>
    <div class="s-bgrid">${shelfItems('bundles').map((b, i) => `<a class="s-bcard ${i === 0 ? 's-bhero' : ''}" href="#product-${b.id}">${pic(b)}<div><i class="s-bd s-bd-off">Save ${money(b.w - b.p)}</i><h3>${esc(b.n)}</h3><p>${b.items.map(x => P[x] ? esc(short(P[x])) : '').join(' + ')}</p><b>${money(b.p)} <s>${money(b.w)}</s></b></div></a>`).join('')}</div></section>
  ${shelf('new', 'New in', 'Fresh this month', shelfItems('new').slice(0, 10))}
  <section class="s-matt s-sec rv"><div class="s-mq"><span class="kicker">Matt's picks</span><blockquote>"If I don't use it, I don't sell it."</blockquote><b>Matt Milchard</b><small>Founder, PMA Life</small></div>
    <div class="rail s-rail">${shelfItems('matts-picks').map(p => card(p)).join('')}</div></section>
  ${shelf('under-1000', 'Under £20', 'Small things, big habits', shelfItems('under-1000').slice(0, 10))}
  ${recent().length ? shelf('', 'Recently viewed', '', recent().map(i => P[i]).slice(0, 10)) : ''}
  <section class="s-allband s-sec rv"><h2>Looking for something else?</h2><p>${LIST.length} products across ${D.collections.length} categories.</p>${shopAllBtn('s-allbig', false)}</section>`;
  if (matchMedia('(hover:hover)').matches) tiltStage(el.querySelector('.s-lay'), bag);
  wire(el); wireBanners(el, bag); fitShadows(el);
  const cdt = setInterval(() => el.querySelectorAll('.s-cd').forEach(c => { const t = cdText(); c.querySelectorAll('b').forEach((b, i) => b.textContent = t[i]); }), 1000);
  bag.push(() => clearInterval(cdt));
  return () => bag.forEach(f => f());
});

/* =================================================================== CATEGORIES (Noon-style: list on the left, grid on the right) */
PMA.route('shop-categories', el => {
  init();
  const groups = [['deals', 'Deals', PCT_IC], ['best', 'Best sellers'], ['new', 'New in'], ...D.collections.map(c => [c.id, c.n]), ['bundles', 'Bundles'], ['under-1000', 'Under £20']];
  let cur = PMA.store.get('lastCat', 'supplements'); if (!groups.some(g => g[0] === cur)) cur = 'supplements';
  el.innerHTML = `${searchBar('shop-categories')}<section class="s-cx"><nav class="s-cxl" aria-label="Categories">${groups.map(([id, n]) => {
      const ps = shelfItems(id).filter(p => imgOf(p.id)); return `<button data-cx="${id}" class="${id === cur ? 'on' : ''}"><span class="s-cxi">${id === 'deals' ? PCT_IC : ps[0] ? `<img src="${imgOf((P[CAT_PIC[id]] ? P[CAT_PIC[id]] : ps[0]).id)}" alt="" loading="lazy">` : ''}</span><b>${esc(n)}</b></button>`; }).join('')}</nav>
    <div class="s-cxr" aria-live="polite"></div></section>`;
  const right = el.querySelector('.s-cxr');
  const paint = () => {
    const c = COLS[cur] || D.shelves[cur], l = shelfItems(cur), ids = l.filter(p => imgOf(p.id)).slice(0, 3).map(p => p.id);
    right.innerHTML = `<a class="s-cxh" href="#shop-${cur}"><span><b>${esc(c.n)}</b><small>${l.length} products</small><u>See all →</u></span><span class="s-cxart">${ids.map((id, k) => `<img class="s-cxp${k}" src="${imgOf(id)}" alt="" draggable="false">`).join('')}</span></a>
      <div class="s-cxg">${l.slice(0, 12).map(p => `<a class="s-cxt" href="#product-${p.id}"><span class="s-cxti">${pic(p)}</span><b>${esc(short(p))}</b><small>${money(p.p)}</small></a>`).join('')}</div>
      ${l.length > 12 ? `<a class="btn ghost s-cxall" href="#shop-${cur}">See all ${l.length}</a>` : ''}`;
  };
  paint();
  el.querySelector('.s-cxl').addEventListener('click', e => { const b = e.target.closest('[data-cx]'); if (!b) return; cur = b.dataset.cx; PMA.store.set('lastCat', cur);
    el.querySelectorAll('[data-cx]').forEach(x => x.classList.toggle('on', x === b)); paint(); if (right.getBoundingClientRect().top < 0) scrollTo({ top: 0, behavior: 'smooth' }); });
  wire(el); wireSubNav(el);
});

/* =================================================================== COLLECTION */
PMA.route('shop-*', (el, id) => {
  init(); const bag = [];
  const c = COLS[id] || D.shelves[id] || D.shelves.all; id = COLS[id] || D.shelves[id] ? id : 'all';
  const base = shelfItems(id);
  const prices = base.map(p => p.p), pmax = Math.max(500, ...prices.length ? prices : [500]), step = pmax > 3000 ? 100 : 10;
  const st = { max: Math.ceil(pmax / step) * step, rate: 0, stock: false, sort: 'feat', sale: false };
  const heroIds = (base.length ? base : LIST).filter(p => !p.bundle).slice(0, 3).map(p => p.id);
  const isAll = id === 'all';
  el.innerHTML = `${searchBar('shop-' + id)}
  <section class="s-chero">
    <div class="s-chx">${crumb(...(isAll ? [] : [['shop-all', 'Shop all']]), ['', c.n])}
      <h1>${esc(c.n)}${QUERY && isAll ? `: <span class="acc">"${esc(QUERY)}"</span>` : ''}</h1><p>${esc(c.sub || '')}</p>
      ${id === 'deals' ? `<p class="s-cdl">Ends in ${cdHTML()}</p>` : ''}</div>
    ${heroIds.length ? cssStage(heroIds, 's-mini') : ''}
  </section>
  <div class="s-cwrap">
    <aside class="s-filters" aria-label="Filters"><div class="s-fhead"><b>Filters</b><button class="s-fclose" aria-label="Close filters">×</button></div>
      <div class="s-fg"><label for="s-pr">Max price <output>${money(st.max)}</output></label><input id="s-pr" type="range" min="${step * 2}" max="${st.max}" step="${step}" value="${st.max}"><div class="s-frange"><span>${money(step * 2)}</span><span>${money(st.max)}</span></div></div>
      <div class="s-fg"><span class="s-fl2">Rating</span><div class="s-utabs">${[[0, 'Any'], [4.5, '4.5+'], [4.7, '4.7+']].map(([r, t]) => `<button class="${r === 0 ? 'on' : ''}" data-rate="${r}">${r ? '★ ' : ''}${t}</button>`).join('')}</div></div>
      <div class="s-fg"><label class="s-chk"><input type="checkbox" data-f="stock">In stock</label><label class="s-chk"><input type="checkbox" data-f="sale">On sale</label></div>
      <button class="btn s-fapply">Show results</button>
    </aside>
    <div class="s-cmain">
      <div class="s-tool"><button class="s-fbtn"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Filters</button>
        <span class="s-count"></span>
        <label class="s-sort"><span>Sort</span><select aria-label="Sort products"><option value="feat">Featured</option><option value="best">Best selling</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rate">Top rated</option><option value="off">Biggest saving</option></select></label></div>
      <div class="s-grid"></div>
    </div>
  </div>`;
  const grid = el.querySelector('.s-grid'), cnt = el.querySelector('.s-count');
  const paint = () => {
    let l = base.filter(p => p.p <= st.max && p.r >= st.rate && (!st.stock || p.stock > 0) && (!st.sale || off(p) > 0));
    if (id === 'all' && QUERY) { const q = QUERY.toLowerCase(); l = l.filter(p => (p.n + ' ' + (p.br || '') + ' ' + p.c.join(' ') + ' ' + (p.d || '')).toLowerCase().includes(q)); }
    const s = { best: (a, b) => b.sold - a.sold, low: (a, b) => a.p - b.p, high: (a, b) => b.p - a.p, rate: (a, b) => b.r - a.r || b.rc - a.rc, off: (a, b) => off(b) - off(a) }[st.sort];
    if (s) l.sort(s);
    cnt.innerHTML = `<b>${l.length}</b> product${l.length === 1 ? '' : 's'}`;
    grid.innerHTML = l.length ? l.map((p, i) => card(p, { deal: id === 'deals', cls: 's-gi' }).replace('class="s-card', `style="--i:${Math.min(i, 12)}" class="s-card`)).join('')
      : `<div class="s-empty"><div class="s-eic">${id === 'saved' ? '♥' : '?'}</div><h3>${id === 'saved' ? 'No saved items yet' : 'Nothing matches those filters'}</h3><p>${id === 'saved' ? 'Tap the heart on any product to keep it here.' : 'Try a higher price or any rating.'}</p>${shopAllBtn('', false)}</div>`;
    fitShadows(grid);
  };
  const pr = el.querySelector('#s-pr'); pr.oninput = () => { st.max = +pr.value; el.querySelector('.s-fg output').textContent = money(st.max); paint(); };
  el.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => { st.rate = +b.dataset.rate; el.querySelectorAll('[data-rate]').forEach(x => x.classList.toggle('on', x === b)); paint(); });
  el.querySelectorAll('[data-f]').forEach(b => b.onchange = () => { st[b.dataset.f] = b.checked; paint(); });
  el.querySelector('.s-sort select').onchange = e => { st.sort = e.target.value; paint(); };
  const fl = el.querySelector('.s-filters');
  el.querySelector('.s-fbtn').onclick = () => fl.classList.add('open');
  el.querySelectorAll('.s-fclose,.s-fapply').forEach(b => b.onclick = () => fl.classList.remove('open'));
  paint(); wire(el); wireSubNav(el); fitShadows(el); if (matchMedia('(hover:hover)').matches) tiltStage(el.querySelector('.s-stage'), bag);
  if (id === 'deals') { const t = setInterval(() => el.querySelectorAll('.s-cd').forEach(c => { const x = cdText(); c.querySelectorAll('b').forEach((b, i) => b.textContent = x[i]); }), 1000); bag.push(() => clearInterval(t)); }
  if (id !== 'all') bag.push(() => { QUERY = ''; });
  return () => { bag.forEach(f => f()); if (!/^#shop-all/.test(location.hash)) QUERY = ''; };
});

/* =================================================================== PRODUCT PAGE (clean: no 3D) */
function reviewsFor(p) {
  const R = rng(hash(p.id)), pool = (D.reviews[p.rv] || []).concat(D.reviews.any), n = 4 + Math.floor(R() * 3), used = new Set(), out = [];
  for (let i = 0; i < n; i++) {
    let k; do { k = Math.floor(R() * pool.length); } while (used.has(k) && used.size < pool.length); used.add(k);
    const s = R() < (p.r - 4) * 1.1 ? 5 : R() < .8 ? 4 : 3;
    out.push({ who: D.names[Math.floor(R() * D.names.length)], town: (D.towns || ['London'])[Math.floor(R() * (D.towns || [1]).length)], s: i === 0 ? 5 : s, t: pool[k][0], b: pool[k][1], days: 2 + Math.floor(R() * 80) + i * 6,
      v: p.vars.length > 1 ? p.vars[Math.floor(R() * p.vars.length)].n : '', help: Math.floor(R() * 40), ph: [] });
  }
  out.sort((a, b) => a.days - b.days);
  /* homemade customer photos on about a third of the reviews (1-3 each, one always in the first three shown),
     never the same photo twice on one page */
  const pics = ((D.revPics || {})[p.rv] || (D.revPics || {}).gear || []).slice(), want = Math.max(1, Math.round(out.length / 3));
  for (let i = pics.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [pics[i], pics[j]] = [pics[j], pics[i]]; }
  const who = [1 + Math.floor(R() * 2), ...out.map((_, i) => i).filter(i => i > 2).sort(() => R() - .5)].slice(0, want);
  who.forEach((i, k) => { if (out[i]) out[i].ph = pics.splice(0, k === 0 ? 2 : 1 + Math.floor(R() * 3)); });
  return out;
}
function dist(r) { const p5 = Math.max(10, Math.min(92, Math.round((r - 3.9) * 85))), p4 = Math.round((100 - p5) * .62), p3 = Math.round((100 - p5 - p4) * .55), p2 = Math.round((100 - p5 - p4 - p3) * .5); return [p5, p4, p3, p2, 100 - p5 - p4 - p3 - p2]; }
const SW = { green: '#1f6b3a', forest: '#1f5a34', black: '#151515', sand: '#d9c7a1', white: '#f1f1ee', arctic: '#eef3f5', grey: '#8b8f8c', stone: '#a7a294', graphite: '#4a4d4f', charcoal: '#3b3d3c', olive: '#6b6b3d', smoke: '#3c3c3c' };
const swatch = n => { const k = Object.keys(SW).find(k => n.toLowerCase().includes(k)); return k ? SW[k] : ''; };
function dayStr(add) { const d = new Date(); d.setDate(d.getDate() + add); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
function relatedOf(p, n = 10) { const cs = p.bundle ? p.items.flatMap(i => P[i] ? P[i].c : []) : p.c; return LIST.filter(x => x.id !== p.id && x.c.some(c => cs.includes(c))).sort((a, b) => (hash(p.id + a.id) % 97) - (hash(p.id + b.id) % 97)).slice(0, n); }
function views(p) {
  const l = (D.life || {})[p.id], life = l ? [`<span class="s-pic s-life"><img src="assets/${l}" alt="${esc(p.n)} in use" loading="lazy" draggable="false"><i>In use</i></span>`] : [];
  if (p.bundle) return [pic(p, 's-gbundle'), ...p.items.filter(i => P[i]).map(i => pic(P[i])), ...life];
  return [pic(p), pic(p, 's-gv2'), ...life, pic(p, 's-gv4')].slice(0, 4);
}

PMA.route('product-*', (el, id) => {
  init(); const bag = [];
  const p = P[id];
  if (!p) { el.innerHTML = `${searchBar()}<section class="s-cartpg s-cempty"><div class="s-eic">?</div><h1>We could not find that product</h1><p>It may have sold out or moved.</p>${shopAllBtn('', false)}</section>${shelf('best', 'Best sellers', '', shelfItems('best').slice(0, 10))}`; wire(el); wireSubNav(el); return; }
  PMA.store.set('recent', [id, ...recent().filter(x => x !== id)].slice(0, 12));
  let vi = p.vars.findIndex(v => v.s > 0 && v.p === p.p); if (vi < 0) vi = Math.max(0, p.vars.findIndex(v => v.s > 0)); let qty = 1;
  const revs = reviewsFor(p), ds = dist(p.r), col = COLS[p.c[0]] || D.shelves[p.c[0]] || D.shelves.all;
  const rel = relatedOf(p), vs = views(p), sw = p.vlabel === 'Colour';
  const RV = 3;
  el.innerHTML = `${searchBar('shop-' + p.c[0])}
  <div class="s-pwrap">
    <div class="s-ptop">${crumb(['shop-all', 'Shop all'], ['shop-' + p.c[0], col.n])}</div>
    <div class="s-pgrid">
      <div class="s-gal">
        <div class="s-gmain"><div class="s-gtrack">${vs.map((h, i) => `<div class="s-gslide" data-i="${i}">${h}</div>`).join('')}</div>${off(p) >= 5 ? `<span class="s-badges"><i class="s-bd s-bd-off">-${off(p)}%</i></span>` : ''}${heart(p.id)}</div>
        <div class="s-thumbs">${vs.map((h, i) => `<button class="s-thumb ${i ? '' : 'on'}" data-t="${i}" aria-label="Photo ${i + 1}">${h}</button>`).join('')}</div>
      </div>
      <div class="s-info">
        <a class="s-brand" href="#shop-${p.c[0]}">${esc(p.br || 'PMA Life')}</a>
        <h1 class="s-pt">${esc(p.bundle ? p.n : short(p))}</h1>
        <a class="s-prate" href="#s-reviews" onclick="event.preventDefault();var r=document.getElementById('s-reviews');if(r)r.scrollIntoView({behavior:PMA.reduced?'auto':'smooth'})">${stars(p.r)}<b>${p.r.toFixed(1)}</b><span>${p.rc.toLocaleString('en-US')} reviews</span></a>
        <div class="s-pprice"></div>
        ${p.vars.length > 1 ? `<div class="s-var"><div class="s-vl">${esc(p.vlabel)}: <b></b></div><div class="s-vopts">${p.vars.map((v, i) => `<button class="s-vo ${swatch(v.n) && sw ? 's-vsw' : ''}" data-v="${i}" ${v.s ? '' : 'disabled'}>${swatch(v.n) && sw ? `<i style="background:${swatch(v.n)}"></i>` : ''}<span>${esc(v.n)}</span></button>`).join('')}</div></div>` : ''}
        <div class="s-buy"><div class="s-qty" role="group" aria-label="Quantity"><button data-q="-1" aria-label="Less">−</button><output>1</output><button data-q="1" aria-label="More">+</button></div>
          <button class="btn s-addb">Add to cart</button></div>
        <p class="s-pmeta"><span class="s-stock"></span> · Free delivery over ${money(D.freeShip)} · 14-day returns</p>
      </div>
    </div>
    <section class="s-blk rv"><h2>Description</h2><div class="s-blkb"><p class="s-lead">${esc(p.d)}</p>${(p.hl || []).length ? `<ul class="s-dl">${p.hl.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}</div></section>
    <section class="s-blk rv"><h2>${p.bundle ? 'In the kit' : 'Specs'}</h2><div class="s-blkb">
      <table class="s-spec">${(p.spec || []).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}<tr><th>SKU</th><td>PMA-${String(hash(p.id) % 90000 + 10000)}</td></tr></table>
      <div class="s-acc">
        ${p.how ? `<details><summary>How to use</summary><p>${esc(p.how)}</p></details>` : ''}
        <details><summary>Delivery & returns</summary><ul class="s-dl"><li>Standard: 2-4 working days, ${money(D.shipFee)}. Free over ${money(D.freeShip)}.</li><li>Express: next working day, ${money(D.expressFee)}.</li><li>Cash on delivery: +${money(D.codFee)}.</li><li>Returns within 14 days. Refund in 5 working days.</li></ul></details>
        <details><summary>Payment</summary><p>Card or cash on delivery.</p></details>
      </div></div></section>
    <section class="s-blk s-rev rv" id="s-reviews"><h2>Reviews</h2><div class="s-blkb">
      <div class="s-rgrid"><div class="s-rsum"><div class="s-rbig"><b>${p.r.toFixed(1)}</b>${stars(p.r, 's-lg')}<span>${p.rc.toLocaleString('en-US')} reviews</span></div>
        ${ds.map((d, i) => `<button class="s-rbar" data-rs="${5 - i}"><span>${5 - i} ★</span><i><u style="--w:${d}%"></u></i><em>${d}%</em></button>`).join('')}
        <button class="s-write">Write a review</button></div>
        <div class="s-rlist"><div class="s-utabs s-rfil">${[['all', 'All'], ['5', '5 ★'], ['4', '4 ★'], ['3', '3 ★ and below']].map(([k, t]) => `<button class="${k === 'all' ? 'on' : ''}" data-rf="${k}">${t}</button>`).join('')}</div><div class="s-rl"></div><button class="s-more" hidden></button></div></div></div></section>
    ${shelf(p.c[0], 'You may also like', '', rel)}
  </div>
  <div class="s-sticky"><div class="s-stx2"><b></b><small></small></div><button class="btn s-addb2">Add to cart</button></div>`;
  const $ = s => el.querySelector(s);
  const paintV = () => {
    const v = p.vars[vi];
    $('.s-pprice').innerHTML = `<b>${money(v.p)}</b>${v.w ? `<s>${money(v.w)}</s><em>Save ${money(v.w - v.p)}</em>` : ''}`;
    $('.s-stock').innerHTML = v.s === 0 ? '<span class="s-out">Out of stock</span>' : v.s <= 6 ? `<span class="s-lowl">Only ${v.s} left</span>` : '<span class="s-inl">In stock</span>';
    const vl = $('.s-vl b'); if (vl) vl.textContent = v.n;
    el.querySelectorAll('.s-vo').forEach((b, i) => b.classList.toggle('on', i === vi));
    $('.s-stx2 b').textContent = money(v.p * qty); $('.s-stx2 small').textContent = p.vars.length > 1 ? v.n : esc(short(p));
  };
  paintV();
  el.querySelectorAll('.s-vo').forEach(b => b.onclick = () => { vi = +b.dataset.v; paintV(); const c = swatch(p.vars[vi].n); $('.s-gmain').style.setProperty('--tint', c || 'transparent'); });
  el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { qty = Math.max(1, Math.min(10, qty + +b.dataset.q)); $('.s-qty output').textContent = qty; paintV(); });
  const add = () => addToCart(p.id, p.vars[vi].n, qty, el.querySelector('.s-gslide .s-pic'));
  $('.s-addb').onclick = add; $('.s-addb2').onclick = add;
  /* gallery: swipe (scroll-snap), thumbs, zoom on hover */
  const tr = $('.s-gtrack'), th = [...el.querySelectorAll('.s-thumb')];
  th.forEach(b => b.onclick = () => tr.scrollTo({ left: tr.clientWidth * +b.dataset.t, behavior: 'smooth' }));
  tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); th.forEach((b, j) => b.classList.toggle('on', i === j)); }, { passive: true });
  el.querySelectorAll('.s-gslide').forEach(s => {
    s.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = s.getBoundingClientRect(); s.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%'); s.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%'); s.classList.add('zoom'); }, { passive: true });
    s.addEventListener('pointerleave', () => s.classList.remove('zoom'));
  });
  /* reviews */
  const helpful = PMA.store.get('helpful', {});
  let rf = 'all', all = false;
  const paintR = () => {
    const l = revs.filter(r => rf === 'all' || (rf === '3' ? r.s <= 3 : r.s === +rf)), shown = all ? l : l.slice(0, RV);
    $('.s-rl').innerHTML = shown.length ? shown.map(r => { const i = revs.indexOf(r), key = p.id + i, voted = helpful[key]; return `<article class="s-ri">
      <header><span class="s-av" style="--hu:${hue(r.who)}">${r.who.split(' ').map(w => w[0]).join('')}</span><div><b>${esc(r.who)}</b><small>${esc(r.town)}</small></div>${stars(r.s)}</header>
      <h3>${esc(r.t)}</h3><p>${esc(r.b)}</p>
      ${r.ph.length ? `<div class="s-rph">${r.ph.map((src, k) => `<button class="s-rpt" data-rp="${i}" data-k="${k}" aria-label="Open customer photo ${k + 1}"><img src="assets/${src}" alt="Customer photo" loading="lazy" draggable="false"></button>`).join('')}</div>` : ''}
      <footer><small>Verified purchase · ${r.days} days ago${r.v ? ' · ' + esc(r.v) : ''}</small><button class="s-help ${voted ? 'on' : ''}" data-h="${key}" data-n="${r.help}">Helpful (<span>${r.help + (voted ? 1 : 0)}</span>)</button></footer></article>`; }).join('')
      : '<p class="s-rnone">No reviews with that filter yet.</p>';
    const more = $('.s-more'); more.hidden = all || l.length <= RV; more.textContent = `Show all ${l.length} reviews`;
  };
  paintR();
  $('.s-more').onclick = () => { all = true; paintR(); };
  el.querySelectorAll('[data-rf]').forEach(b => b.onclick = () => { el.querySelectorAll('[data-rf]').forEach(x => x.classList.toggle('on', x === b)); rf = b.dataset.rf; paintR(); });
  el.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => { const k = b.dataset.rs >= 4 ? b.dataset.rs : '3'; const c = el.querySelector(`[data-rf="${k}"]`); c && c.click(); });
  $('.s-rl').addEventListener('click', e => { const ph = e.target.closest('[data-rp]');
    if (ph) { const r = revs[+ph.dataset.rp]; let k = +ph.dataset.k;
      const box = PMA.modal(`<figure class="s-lbx"><img alt="Customer photo from ${esc(r.who)}"><figcaption><b>${esc(r.who)}</b>${stars(r.s)}<span>${esc(r.t)}</span></figcaption>${r.ph.length > 1 ? `<div class="s-lbt">${r.ph.map((src, j) => `<button data-j="${j}" aria-label="Photo ${j + 1}"><img src="assets/${src}" alt=""></button>`).join('')}</div>` : ''}</figure>`, 's-lbox');
      const show = j => { k = j; box.querySelector('.s-lbx>img').src = 'assets/' + r.ph[j]; box.querySelectorAll('[data-j]').forEach(b => b.classList.toggle('on', +b.dataset.j === j)); };
      show(k); box.querySelectorAll('[data-j]').forEach(b => b.onclick = () => show(+b.dataset.j)); return; }
    const b = e.target.closest('[data-h]'); if (!b) return; const k = b.dataset.h; helpful[k] = !helpful[k]; PMA.store.set('helpful', helpful);
    b.classList.toggle('on', !!helpful[k]); b.querySelector('span').textContent = +b.dataset.n + (helpful[k] ? 1 : 0); });
  $('.s-write').onclick = () => {
    const box = PMA.modal(`<h3>Review ${esc(short(p))}</h3><form class="s-wform"><div class="s-wstars" role="radiogroup" aria-label="Your rating">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-ws="${i}" aria-label="${i} stars">★</button>`).join('')}</div>
      <input required placeholder="Headline" aria-label="Headline"><textarea required rows="4" placeholder="What did you like?" aria-label="Your review"></textarea>
      <input required placeholder="First name and last initial" aria-label="Name"><button class="btn">Submit review</button><small class="s-fine">Reviews are checked before they go live.</small></form>`, 's-wbox');
    let rate = 5; const paintS = () => box.querySelectorAll('[data-ws]').forEach(b => b.classList.toggle('on', +b.dataset.ws <= rate)); paintS();
    box.querySelectorAll('[data-ws]').forEach(b => b.onclick = () => { rate = +b.dataset.ws; paintS(); });
    box.querySelector('form').onsubmit = e => { e.preventDefault(); PMA.closeModal(); PMA.toast('Thank you! Your review is waiting for approval.'); };
  };
  /* sticky buy bar on phones once the main button scrolls away */
  const foot = document.getElementById('foot'); let buyGone = false, footIn = false;
  const io = new IntersectionObserver(es => { es.forEach(e => { if (e.target === foot) footIn = e.isIntersecting; }); buyGone = $('.s-buy').getBoundingClientRect().bottom < 0;
    $('.s-sticky').classList.toggle('show', buyGone && !footIn); });
  [$('.s-buy'), $('.s-pgrid'), foot].forEach(n => n && io.observe(n)); // the grid too, so a long jump past the button still fires
  wire(el); wireSubNav(el); fitShadows(el);
  bag.push(() => io.disconnect());
  return () => bag.forEach(f => f());
});

/* =================================================================== CART */
function lineHTML(l, i) {
  return `<article class="s-line" data-l="${i}" style="--i:${i}"><a class="s-limg" href="#product-${l.p.id}">${pic(l.p)}</a>
    <div class="s-linfo"><a href="#product-${l.p.id}">${esc(l.p.n)}</a>${l.p.vars.length > 1 ? `<small>${esc(l.p.vlabel)}: ${esc(l.v.n)}</small>` : ''}
      ${l.v.s <= 6 ? `<small class="s-lstock">Only ${l.v.s} left</small>` : ''}
      <div class="s-lrow"><div class="s-qty s-qsm"><button data-lq="-1" aria-label="Less">−</button><output>${l.qty}</output><button data-lq="1" aria-label="More">+</button></div>
        <button class="s-rm" data-rm aria-label="Remove">Remove</button></div></div>
    <div class="s-lp"><b>${money(l.line)}</b>${l.v.w ? `<s>${money(l.v.w * l.qty)}</s>` : ''}</div></article>`;
}
function summaryHTML(t, o = {}) {
  return `<div class="s-srow"><span>Subtotal</span><b>${money(t.sub)}</b></div>
    ${t.disc ? `<div class="s-srow s-disc"><span>Coupon ${esc(PMA.store.get('coupon', ''))}</span><b>−${money(t.disc)}</b></div>` : ''}
    <div class="s-srow"><span>Delivery${o.ship === 'exp' ? ' (Express)' : ''}</span><b>${t.ship ? money(t.ship) : '<em>Free</em>'}</b></div>
    ${t.cod ? `<div class="s-srow"><span>Cash on delivery fee</span><b>${money(t.cod)}</b></div>` : ''}
    <div class="s-srow s-tot"><span>Total</span><b>${money(t.total)}</b></div>`;
}
function couponHTML() {
  const c = PMA.store.get('coupon', '');
  return `<form class="s-coupon"><label for="s-cp">Coupon code</label><div><input id="s-cp" placeholder="Try PMA10" value="${esc(c)}" autocapitalize="characters" ${c ? 'readonly' : ''}><button class="btn ghost">${c ? 'Remove' : 'Apply'}</button></div><small class="s-cmsg ${c ? 'ok' : ''}">${c ? `✓ ${esc(D.coupons[c] ? D.coupons[c].label : '')} applied` : ''}</small></form>`;
}
function wireCoupon(el, after) {
  const f = el.querySelector('.s-coupon'); if (!f) return;
  f.onsubmit = e => { e.preventDefault(); const inp = f.querySelector('input'), msg = f.querySelector('.s-cmsg');
    if (PMA.store.get('coupon', '')) { PMA.store.set('coupon', ''); after(); return; }
    const code = inp.value.trim().toUpperCase();
    if (D.coupons[code]) { PMA.store.set('coupon', code); PMA.toast(`${code} applied: ${D.coupons[code].label}`); after(); }
    else { msg.className = 's-cmsg bad'; msg.textContent = code ? `"${code}" is not a valid code. Try PMA10.` : 'Enter a coupon code.'; f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); } };
}
PMA.route('cart', el => {
  init();
  const paint = () => {
    const ls = cartLines(), t = totals(ls);
    if (!ls.length) {
      el.innerHTML = `${searchBar()}<section class="s-cartpg s-cempty"><div class="s-ebag"><svg viewBox="0 0 24 24" width="64" height="64"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></div>
        <h1>Your cart is empty</h1><p>Start with what the community loves most.</p>${shopAllBtn('', false)}</section>
        ${shelf('best', 'Best sellers', '', shelfItems('best').slice(0, 10))}`;
      fitShadows(el); PMA.reveal(el); return;
    }
    el.innerHTML = `${searchBar()}<section class="s-cartpg"><div class="s-ptop">${crumb(['shop-all', 'Shop all'], ['', 'Cart'])}<a class="s-all" href="#shop-all">Continue shopping <span>→</span></a></div>
      <h1>Your cart <small>(${PMA.cart.count()} item${PMA.cart.count() > 1 ? 's' : ''})</small></h1>
      <div class="s-cgrid"><div class="s-lines">${fsBar()}${ls.map(lineHTML).join('')}</div>
        <aside class="s-sum"><h3>Order summary</h3>${couponHTML()}${summaryHTML(t)}
          <a class="btn s-cobtn" href="#checkout">Checkout securely</a>
          <div class="s-pays"><span>Card</span><span>Cash on delivery</span></div></aside></div></section>
      ${shelf('', 'You might also like', '', relatedOf(ls[0].p, 10).filter(p => !PMA.cart.items.some(i => i.id === p.id)))}`;
    el.querySelectorAll('.s-line').forEach(row => { const l = ls[+row.dataset.l];
      row.querySelectorAll('[data-lq]').forEach(b => b.onclick = () => { PMA.cart.set(l.id, l.opt, Math.min(10, l.qty + +b.dataset.lq)); paint(); });
      row.querySelector('[data-rm]').onclick = () => { row.classList.add('gone'); setTimeout(() => { PMA.cart.set(l.id, l.opt, 0); PMA.toast('Removed ' + l.p.n); paint(); }, 280); }; });
    wireCoupon(el, paint); paintFS(el); fitShadows(el); PMA.reveal(el);
  };
  paint(); wire(el);
});

/* =================================================================== CHECKOUT */
const CITIES = ['London', 'Margate', 'Canterbury', 'Ramsgate', 'Broadstairs', 'Maidstone', 'Ashford', 'Dover', 'Folkestone', 'Brighton', 'Other'];
PMA.route('checkout', el => {
  init();
  const ls = cartLines();
  if (!ls.length) { el.innerHTML = `<section class="s-cartpg s-cempty"><h1>Nothing to check out yet</h1><p>Your cart is empty.</p>${shopAllBtn('', false)}</section>`; return; }
  const o = { ship: 'std', pay: 'card' };
  el.innerHTML = `<section class="s-co">${crumb(['cart', 'Cart'], ['', 'Checkout'])}
    <ol class="s-steps"><li class="done"><i><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12l5 5 9-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>Cart</li><li class="on"><i><svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 6h18v12H3zM3 10h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>Details & payment</li><li><i><svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12l5 5 9-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>Done</li></ol>
    <div class="s-cogrid"><form class="s-cof" novalidate>
      <fieldset><legend><i><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>Contact</legend><div class="s-f2"><label>Email<input name="email" type="email" required autocomplete="email" placeholder="you@email.com"></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" required autocomplete="tel" placeholder="+44 7700 900000"></label></div>
        <button type="button" class="s-demo">Use saved details</button></fieldset>
      <fieldset><legend><i><svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>Delivery address</legend><div class="s-f2"><label>First name<input name="first" required autocomplete="given-name"></label><label>Last name<input name="last" required autocomplete="family-name"></label></div>
        <label>Street address<input name="addr" required autocomplete="street-address" placeholder="Building, street, apartment"></label>
        <div class="s-f2"><label>Postcode<input name="area" required placeholder="e.g. CT9 1AA"></label><label>City<select name="city" required>${CITIES.map(c => `<option>${c}</option>`).join('')}</select></label></div></fieldset>
      <fieldset><legend><i><svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19h.01M17 19h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>Delivery option</legend>
        <label class="s-opt"><input type="radio" name="ship" value="std" checked><span><b>Standard</b><small>2-4 working days · arrives ${dayStr(2)} - ${dayStr(4)}</small></span><em class="s-shipstd"></em></label>
        <label class="s-opt"><input type="radio" name="ship" value="exp"><span><b>Express</b><small>Next working day across Kent & London · ${dayStr(1)}</small></span><em>${money(D.expressFee)}</em></label></fieldset>
      <fieldset><legend><i><svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 6h18v12H3zM3 10h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>Payment</legend>
        <label class="s-opt"><input type="radio" name="pay" value="card" checked><span><b>Credit / debit card</b><small>Visa, Mastercard, Amex</small></span><em class="s-cards"><i>VISA</i><i>MC</i></em></label>
        <div class="s-card-f" data-for="card"><label>Card number<input name="cc" inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="cc-number"></label><div class="s-f2"><label>Expiry<input name="exp" placeholder="MM / YY" autocomplete="cc-exp"></label><label>CVC<input name="cvc" inputmode="numeric" placeholder="123" autocomplete="cc-csc"></label></div></div>
        <label class="s-opt"><input type="radio" name="pay" value="cod"><span><b>Cash on delivery</b><small>Pay the courier (+${money(D.codFee)})</small></span></label></fieldset>
      <button class="btn s-place">Place order</button>
      <p class="s-legal">By placing your order you agree to the store terms.</p>
    </form>
    <aside class="s-sum s-cosum"><h3>Order summary</h3><div class="s-omini">${ls.map(l => `<div class="s-mi"><span class="s-mimg">${pic(l.p)}<i>${l.qty}</i></span><span><b>${esc(l.p.n)}</b>${l.p.vars.length > 1 ? `<small>${esc(l.v.n)}</small>` : ''}</span><em>${money(l.line)}</em></div>`).join('')}</div>
      ${couponHTML()}<div class="s-tots"></div><div class="s-secure">Secure, encrypted checkout</div></aside></div></section>`;
  const f = el.querySelector('.s-cof');
  const paint = () => {
    const t = totals(ls, o);
    el.querySelector('.s-tots').innerHTML = summaryHTML(t, o);
    el.querySelector('.s-shipstd').innerHTML = t.sub - t.disc >= D.freeShip ? '<b>Free</b>' : money(D.shipFee);
    el.querySelector('.s-card-f').hidden = o.pay === 'cod';
    el.querySelector('.s-place').textContent = `Place order · ${money(t.total)}`;
    el.querySelectorAll('.s-opt').forEach(x => x.classList.toggle('on', x.querySelector('input').checked));
  };
  f.addEventListener('change', e => { if (e.target.name === 'ship' || e.target.name === 'pay') { o[e.target.name] = e.target.value; paint(); } });
  const recoup = () => { el.querySelector('.s-coupon').outerHTML = couponHTML(); wireCoupon(el, recoup); paint(); };
  wireCoupon(el, recoup);
  el.querySelector('.s-demo').onclick = () => { Object.entries({ email: 'james.carter@example.com', phone: '+44 7700 900123', first: 'James', last: 'Carter', addr: '14 Harbour Street', area: 'CT9 1AA', cc: '4242 4242 4242 4242', exp: '08 / 28', cvc: '123' }).forEach(([k, v]) => f[k].value = v); f.querySelectorAll('.bad').forEach(x => x.classList.remove('bad')); };
  f.onsubmit = e => {
    e.preventDefault();
    const need = ['email', 'phone', 'first', 'last', 'addr', 'area'].concat(o.pay === 'cod' ? [] : ['cc', 'exp', 'cvc']);
    const bad = need.filter(k => !f[k].value.trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(f[k].value)));
    f.querySelectorAll('input').forEach(i => i.classList.toggle('bad', bad.includes(i.name)));
    if (bad.length) { f[bad[0]].focus(); PMA.toast('Please complete the highlighted fields', '!'); return; }
    const t = totals(ls, o);
    const order = { no: 'PMA-' + (10000 + Math.floor(Math.random() * 89999)), items: ls.map(l => ({ id: l.id, opt: l.opt, qty: l.qty, line: l.line })), t, o,
      name: f.first.value.trim(), city: f.city.value, area: f.area.value.trim(), phone: f.phone.value.trim(), coupon: PMA.store.get('coupon', ''), at: Date.now() };
    PMA.store.set('lastOrder', order); PMA.cart.items = []; PMA.cart.save(); PMA.store.set('coupon', '');
    el.querySelector('.s-place').classList.add('busy'); el.querySelector('.s-place').textContent = 'Placing your order…';
    setTimeout(() => upsell(order), 700);
  };
  paint();
});

/* post-purchase Upsell (GHL Store: "Upsell products in store checkout") - one click, same payment */
function upsell(order) {
  const have = order.items.map(i => i.id);
  const pick = ['blenderbottle', 'now-omega-3', 'resistance-bands', 'on-creatine', 'nike-cap', 'atomic-habits', 'moleskine'].map(i => P[i]).find(p => p && !have.includes(p.id)) || LIST[0];
  const price = Math.round(pick.p * .75);
  let done = false, left = 300;
  const finish = () => { if (done) return; done = true; clearInterval(tm); removeEventListener('keydown', esc2); PMA.closeModal(); PMA.go('order-done'); };
  const esc2 = e => { if (e.key === 'Escape') finish(); };
  const box = PMA.modal(`<div class="s-up"><span class="s-upk">Order ${esc(order.no)} confirmed ✓</span><h2>Wait, one-time offer</h2>
    <p>Add it to the same order for <b>25% off</b>. One click, same box.</p>
    <div class="s-upp">${pic(pick)}<div><b>${esc(pick.n)}</b>${stars(pick.r)}<div class="s-price"><b>${money(price)}</b><s>${money(pick.p)}</s></div><small>${esc(pick.hl ? pick.hl[0] : '')}</small></div></div>
    <div class="s-uptime">Offer ends in <b>5:00</b></div>
    <button class="btn s-upyes">Yes, add it for ${money(price)}</button><button class="s-upno">No thanks, finish my order</button></div>`, 's-upbox');
  const tm = setInterval(() => { left--; const b = box.querySelector('.s-uptime b'); if (b) b.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; if (left <= 0) finish(); }, 1000);
  addEventListener('keydown', esc2);
  box.querySelector('.mx').onclick = finish; document.getElementById('modal').onclick = e => { if (e.target.id === 'modal') finish(); };
  box.querySelector('.s-upno').onclick = finish;
  box.querySelector('.s-upyes').onclick = () => {
    order.items.push({ id: pick.id, opt: pick.vars[0].n, qty: 1, line: price, up: true });
    order.t.sub += price; order.t.total += price; PMA.store.set('lastOrder', order);
    box.querySelector('.s-upyes').textContent = 'Added ✓'; setTimeout(finish, 500);
  };
}

/* =================================================================== ORDER DONE */
PMA.route('order-done', el => {
  init();
  const o = PMA.store.get('lastOrder', null);
  if (!o) { el.innerHTML = `<section class="s-cartpg s-cempty"><h1>No recent order</h1><p>When you place an order it will show here.</p><a class="btn" href="#shop">Go to the store</a></section>`; return; }
  const items = o.items.filter(i => P[i.id]), t = o.t;
  const conf = PMA.reduced ? '' : Array.from({ length: 36 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 9) * .12}s;--r:${(i * 47) % 360}deg;--c:${i % 3}"></i>`).join('');
  el.innerHTML = `<section class="s-done"><div class="s-conf" aria-hidden="true">${conf}</div>
    <div class="s-dcard"><svg class="s-check" viewBox="0 0 80 80" width="96" height="96"><circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" stroke-width="5"/><path d="M24 41l11 11 22-24" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h1>Thank you, ${esc(o.name)}!</h1><p>Order <b class="s-ono">${esc(o.no)}</b> is confirmed. Details sent to ${esc(o.phone)}.</p>
      <ol class="s-track"><li class="done">Placed</li><li class="on">Packing</li><li>On the way</li><li>Delivered ${o.o.ship === 'exp' ? dayStr(1) : dayStr(3)}</li></ol>
      <div class="s-dsum">${items.map(i => `<div class="s-mi"><span class="s-mimg">${pic(P[i.id])}<i>${i.qty}</i></span><span><b>${esc(P[i.id].n)}</b>${i.up ? '<small class="s-uptag">One-time offer, 25% off</small>' : P[i.id].vars.length > 1 ? `<small>${esc(i.opt)}</small>` : ''}</span><em>${money(i.line)}</em></div>`).join('')}
        <div class="s-srow s-tot"><span>Total paid${o.o.pay === 'cod' ? ' on delivery' : ''}</span><b>${money(t.total)}</b></div>
        <small>Delivering to ${esc(o.area)}, ${esc(o.city)} · ${o.o.pay === 'cod' ? 'Cash on delivery' : 'Paid by card'}</small></div>
      <div class="s-dbtn">${shopAllBtn('', false)}<a class="btn ghost" href="#community">Join the free community</a></div></div></section>
    ${shelf('best', 'Complete your kit', '', shelfItems('best').filter(p => !items.some(i => i.id === p.id)).slice(0, 10))}`;
  wire(el); fitShadows(el);
});
})();
