/* PMA Life - pillar pages (#business #confidence #health #fitness) and the video/course detail page (#watch-<id>).
   One script for both variations; design differences live in css/pillars.css, plus a few variant touches
   (A: three.js particle hero + cursor glow + parallax; B: countdown stickers, 3D tilt cards, bouncy pops).
   Every interactive block here is a GHL Custom Code element on the real site. */
(() => {
const P = window.PMA;
const D = () => (window.PMA_DATA && window.PMA_DATA.pillars) || null;
const V = () => (document.body.dataset.variant === 'B' ? 'B' : 'A'); // F (light) runs A's layout and motion
const esc = s => P.esc(s);
const sget = (k, d) => P.store.get('pl.' + k, d), sset = (k, v) => P.store.set('pl.' + k, v);
const today = () => new Date().toISOString().slice(0, 10);
const dayNum = () => Math.floor(Date.now() / 864e5);
const fmt = n => Math.round(n).toLocaleString('en-US');
const fmt1 = n => (Math.round(n * 10) / 10).toLocaleString('en-US');

/* ---------- media helpers ---------- */
const pick = (L, i) => L && L.length ? L[((i % L.length) + L.length) % L.length] : '';
const img = (group, i) => { const f = pick((D().imgs || {})[group], i); return f ? 'assets/' + f : ''; };
const clip = (key, i) => pick((D().clips || {})[key], i) || null;           /* {v, p, t} paths relative to assets/ */
const imgBy = (group, key, i) => { const L = (D().imgs || {})[group] || []; const f = key && L.find(x => x.includes(key)); return f ? 'assets/' + f : img(group, i || 0); };
const ingImg = x => { const f = x.img && (D().imgs.ing || {})[x.img]; return f ? 'assets/' + f : ''; };
function locate(id) {
  const d = D(); if (!d) return null;
  for (const k of d.order) { const pd = d[k]; const i = pd.items.findIndex(x => x.id === id); if (i > -1) return { pd, item: pd.items[i], idx: i }; }
  return null;
}
const media = (pd, idx) => {
  const c = clip(pd.key, idx);
  const still = idx % 2 ? img('matt_' + pd.key, (idx - 1) / 2) : '';
  const photo = img(pd.key, idx);
  return { clip: c ? 'assets/' + c.v : '', poster: c ? 'assets/' + c.p : (still || photo), photo: still || photo || (c ? 'assets/' + c.p : '') };
};
const imgTag = (src, cls = '', alt = '') => src ? `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : '';
/* hide broken images so the gradient placeholder shows */
addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.closest && t.closest('.p-page,.p-watch')) t.style.visibility = 'hidden'; }, true);

const ICON = {
  play: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 11V8a5 5 0 0110 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  flame: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2c1 4 5 6 5 11a5 5 0 01-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" fill="currentColor"/></svg>',
  arrowL: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrowR: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z" fill="currentColor"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 20s-7-4.4-9-9a4.8 4.8 0 019-3 4.8 4.8 0 019 3c-2 4.6-9 9-9 9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  minus: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M5 12h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'
};
const TOPIC_P = {"brain": "M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V4a3 3 0 00-3 0zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1", "tag": "M3 12V4h8l10 10-8 8zM7.5 8.5h.01", "chat": "M4 5h16v11H9l-5 4z", "gear": "M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2", "rocket": "M12 3c4 2 6 6 5 11l-5 4-5-4C6 9 8 5 12 3zM12 10h.01M7 14l-3 2 1 3 3-1M17 14l3 2-1 3-3-1", "mic": "M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM6 11a6 6 0 0012 0M12 17v4", "user": "M12 4a4 4 0 110 8 4 4 0 010-8zM4 21c1-4 4-6 8-6s7 2 8 6", "users": "M9 5a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM2 20c.7-3.5 3.3-5.5 7-5.5s6.3 2 7 5.5M16 5.2a3.5 3.5 0 010 6.6M18 14.8c2 .7 3.4 2.4 4 5.2", "crown": "M3 8l4 4 5-7 5 7 4-4-2 11H5z", "drop": "M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z", "cup": "M6 8h12l-1.5 13h-9zM5 8h14M9 8l1-5h5", "leaf": "M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8", "moon": "M20 14A8 8 0 1110 4a6 6 0 0010 10z", "heart": "M12 20s-7-4.4-9-9a4.8 4.8 0 019-3 4.8 4.8 0 019 3c-2 4.6-9 9-9 9z", "walk": "M13 4a2 2 0 110 .1M10 21l2-6 3 2v4M9 12l2-4 4 2 2 3M8 9l3-1", "dumbbell": "M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12", "clipboard": "M8 4h8v3H8zM6 5H5v16h14V5h-1M9 12l2 2 4-4", "battery": "M3 8h15v8H3zM21 11v2M6 11v2M9 11v2", "chart": "M4 20V10M10 20V4M16 20v-7M2 20h20", "zap": "M13 2L4 14h7l-1 8 9-12h-7z", "bolt": "M13 2L4 14h7l-1 8 9-12h-7z", "target": "M12 3a9 9 0 110 18 9 9 0 010-18zM12 7a5 5 0 110 10 5 5 0 010-10zM12 11h.01", "clock": "M12 3a9 9 0 110 18 9 9 0 010-18zM12 7v5l3 2"};
const TOPIC_K = [["mind", "brain"], ["offer", "tag"], ["sales", "chat"], ["system", "gear"], ["scale", "rocket"], ["self-talk", "mic"], ["body", "user"], ["conversation", "chat"], ["social", "users"], ["leader", "crown"], ["hydrat", "drop"], ["smoothie", "cup"], ["food", "leaf"], ["sleep", "moon"], ["life", "heart"], ["move", "walk"], ["lift", "dumbbell"], ["plan", "clipboard"], ["recover", "battery"], ["progress", "chart"], ["training", "dumbbell"], ["protein", "zap"], ["steps", "walk"], ["legs", "walk"], ["back", "user"], ["chest", "dumbbell"], ["shoulder", "dumbbell"], ["arm", "dumbbell"], ["core", "target"], ["full", "bolt"]];
const topicIcon = (t, s = 26) => { const k = (TOPIC_K.find(([w]) => String(t).toLowerCase().includes(w)) || [0, 'target'])[1]; return `<svg class="p-tic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${TOPIC_P[k]}"/></svg>`; };
const avatarColors = ['#3CF04A', '#F2B84B', '#8C9BFF', '#FF5A4E', '#FFA24C', '#4cc9f0', '#c77dff', '#2ec4b6'];
const initials = n => n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const avatar = (n, i) => `<span class="p-av" style="--c:${avatarColors[i % avatarColors.length]}">${esc(initials(n))}</span>`;

/* ---------- badges + cards ---------- */
function badges(it, big) {
  const b = [];
  if (it.access === 'free') b.push('<b class="p-bd p-free">FREE</b>'); else b.push(`<b class="p-bd p-inner">${ICON.lock}INNER CIRCLE</b>`);
  if (it.isNew) b.push('<b class="p-bd p-new">NEW</b>');
  if (big && it.trend) b.push('<b class="p-bd p-hot">TRENDING</b>');
  return b.join('');
}
const metaLine = it => it.type === 'course' ? `${it.lessons} lessons · ${it.dur}` : `${it.dur} video`;
function card(pd, it, idx, cls = '') {
  const m = media(pd, idx);
  const src = it.type === 'course' ? m.photo : m.poster;
  return `<a class="p-card ${cls} ${it.access === 'inner' ? 'is-inner' : ''}" href="#watch-${it.id}" data-clip="${esc(m.clip)}" aria-label="${esc(it.title)}">
    <span class="p-thumb">${imgTag(src, 'p-ti')}<video class="p-tv" muted loop playsinline preload="none"></video>
      <span class="p-badges">${badges(it)}</span>
      <span class="p-dur">${it.type === 'course' ? `<i>COURSE</i>${it.lessons} lessons` : ICON.play + it.dur}</span>
      <span class="p-playbig">${ICON.play}</span>
    </span>
    <span class="p-cbody"><small>${it.type === 'course' ? 'Course' : 'Video'} · ${esc(it.level)}${it.type === 'course' ? ' · ' + esc(it.dur) : ''}</small>
      <b>${esc(it.title)}</b><span class="p-sum">${esc(it.sum)}</span></span>
  </a>`;
}
/* hover preview of Matt's clip on cards (mouse only); touch devices get the autoplaying spotlight instead */
function wirePreviews(root, offs) {
  if (P.reduced) return;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (!fine) return;
  const on = e => { const c = e.target.closest && e.target.closest('.p-card'); if (!c || !c.dataset.clip) return; const v = c.querySelector('.p-tv'); if (!v) return;
    if (!v.src) v.src = c.dataset.clip; c.classList.add('is-prev'); const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); };
  const off = e => { const c = e.target.closest && e.target.closest('.p-card'); if (!c) return; if (e.relatedTarget && c.contains(e.relatedTarget)) return; const v = c.querySelector('.p-tv'); c.classList.remove('is-prev'); if (v) v.pause(); };
  root.addEventListener('mouseover', on); root.addEventListener('mouseout', off);
  offs.push(() => { root.removeEventListener('mouseover', on); root.removeEventListener('mouseout', off); });
}
/* B: playful 3D tilt on cards */
function wireTilt(root, offs) {
  if (V() !== 'B' || P.reduced || !matchMedia('(hover:hover)').matches) return;
  const mv = e => { const c = e.target.closest && e.target.closest('.p-tilt'); if (!c) return; const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`; };
  const lv = e => { const c = e.target.closest && e.target.closest('.p-tilt'); if (c && !(e.relatedTarget && c.contains(e.relatedTarget))) c.style.transform = ''; };
  root.addEventListener('pointermove', mv); root.addEventListener('pointerout', lv);
  offs.push(() => { root.removeEventListener('pointermove', mv); root.removeEventListener('pointerout', lv); });
}

/* count-up numbers when visible */
function countUps(root, offs) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, dec = String(el.dataset.count).includes('.') ? 1 : 0, t0 = performance.now(), dur = P.reduced ? 1 : 1400;
    const step = t => { const k = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = dec ? v.toFixed(1) : fmt(v) + (el.dataset.plus && k === 1 ? '+' : ''); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  root.querySelectorAll('[data-count]').forEach(n => io.observe(n));
  offs.push(() => io.disconnect());
}

/* thin progress bar under every horizontal scroller (no arrows, no dots) */
const PROG = '<div class="p-rprog" aria-hidden="true"><i></i></div>';
function railProgress(root, offs) {
  root.querySelectorAll('.p-rprog').forEach(bar => {
    const r = bar.previousElementSibling; if (!r || r.dataset.pw) return; r.dataset.pw = 1;
    const i = bar.firstElementChild;
    const paint = () => { const max = r.scrollWidth - r.clientWidth; bar.hidden = max < 8; const w = r.clientWidth / (r.scrollWidth || 1); i.style.width = (w * 100) + '%'; i.style.transform = `translateX(${max > 0 ? r.scrollLeft / max * (1 / w - 1) * 100 : 0}%)`; };
    r.addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint); paint();
    offs.push(() => removeEventListener('resize', paint));
  });
}

/* ---------- A: three.js particle field behind the hero ---------- */
function heroThree(host, color, offs) {
  if (!host || V() !== 'A' || P.reduced || typeof THREE === 'undefined') return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' }); } catch { return; }
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 1, .1, 100); cam.position.z = 14;
  const N = innerWidth < 700 ? 420 : 900, pos = new Float32Array(N * 3), sp = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * 34; pos[i * 3 + 1] = (Math.random() - .5) * 20; pos[i * 3 + 2] = (Math.random() - .5) * 16; sp[i] = .2 + Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const col = new THREE.Color(color);
  const mat = new THREE.PointsMaterial({ color: col, size: .09, transparent: true, opacity: .85, depthWrite: false, blending: THREE.AdditiveBlending });
  const pts = new THREE.Points(g, mat); scene.add(pts);
  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(4.2, 1), new THREE.MeshBasicMaterial({ color: col, wireframe: true, transparent: true, opacity: .16 }));
  ico.position.set(7, .5, -3); scene.add(ico);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(6.2, .02, 6, 120), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .35 }));
  ring.position.copy(ico.position); ring.rotation.x = 1.2; scene.add(ring);
  host.appendChild(renderer.domElement);
  const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (w < 700) { ico.position.set(3, 4, -4); ring.position.copy(ico.position); } };
  size(); addEventListener('resize', size);
  let mx = 0, my = 0, vis = true, raf = 0;
  const mm = e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }; addEventListener('pointermove', mm);
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); }); io.observe(host);
  const t0 = performance.now();
  function loop(t) {
    raf = 0; if (!vis || document.hidden) return;
    const s = (t - t0) / 1000, a = g.attributes.position.array;
    for (let i = 0; i < N; i++) { a[i * 3 + 1] += .004 * sp[i]; if (a[i * 3 + 1] > 10) a[i * 3 + 1] = -10; }
    g.attributes.position.needsUpdate = true;
    ico.rotation.y = s * .15; ico.rotation.x = s * .07; ring.rotation.z = s * .2;
    scene.rotation.y += (mx * .25 - scene.rotation.y) * .04; scene.rotation.x += (my * .15 - scene.rotation.x) * .04;
    renderer.render(scene, cam); raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  const vc = () => { if (!document.hidden && vis && !raf) raf = requestAnimationFrame(loop); }; document.addEventListener('visibilitychange', vc);
  offs.push(() => { cancelAnimationFrame(raf); vis = false; io.disconnect(); removeEventListener('resize', size); removeEventListener('pointermove', mm); document.removeEventListener('visibilitychange', vc);
    g.dispose(); mat.dispose(); ico.geometry.dispose(); ico.material.dispose(); ring.geometry.dispose(); ring.material.dispose(); renderer.dispose(); renderer.domElement.remove(); });
}

/* ---------- streaks ---------- */
function streakOf(key) {
  const done = new Set(sget('ch.' + key, []));
  let n = 0, d = new Date(); if (!done.has(today())) d.setDate(d.getDate() - 1);
  while (done.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return { n, done };
}

/* =====================================================================================
   PILLAR PAGE
   ===================================================================================== */
function pillarPage(key) {
  return (el) => {
    const d = D();
    if (!d || !d[key]) { el.innerHTML = '<section class="band"><div class="wrap"><h2>Loading…</h2></div></section>'; return; }
    const pd = d[key], offs = [], acc = V() === 'B' ? pd.mood.b : pd.mood.a;
    el.classList.add('p-page', 'p-' + key);
    el.style.setProperty('--pa', acc); el.style.setProperty('--pa2', pd.mood.a2);
    const tools = { business: ['Business tools', 'p-tool'], confidence: ['Confidence check', 'p-tool'], health: ['Smoothie builder', 'p-tool'], fitness: ['Transform', 'p-tool'] };
    const extra = key === 'health' ? [['Recipes', 'p-recipes'], ['7-day plan', 'p-plan']] : key === 'fitness' ? [['Programmes', 'p-progs'], ['Exercises', 'p-ex'], ['1RM calculator', 'p-rm']] : key === 'confidence' ? [['30-day challenge', 'p-cal']] : [];
    const secs = [['Start here', 'p-path'], ['Library', 'p-coll'], ['Daily', 'p-daily'], tools[key], ...extra, ['Reviews', 'p-revs'], ['FAQ', 'p-faq'], ['Join', 'p-join']];
    /* Matt's own b-roll first (no burned-in captions), then his talk clips */
    const heroClip = clip('broll_' + key, 0) || clip(key, 0), m0 = media(pd, 0);
    const mattStill = img('matthero_' + key, 0) || img('matt_' + key, pd.mattHero || 0), stock = img(key, pd.heroImg || 0);
    const heroPhoto = V() === 'B' && key !== 'fitness' ? (mattStill || stock) : (stock || mattStill);
    const words = pd.title.split(' ');
    el.innerHTML = `
    <section class="p-hero" id="p-top">
      <div class="p-hbg">${imgTag(heroPhoto, 'p-hphoto', '')}${heroClip ? `<video class="p-hvid" src="assets/${esc(heroClip.v)}" poster="assets/${esc(heroClip.p)}" muted loop playsinline autoplay preload="metadata"></video>` : ''}</div>
      <div class="p-h3d"></div><div class="p-hglow"></div><div class="p-hshade"></div>
      <div class="p-hin wrap">
        <div class="p-htext">
          <span class="p-kick">${esc(pd.kicker)}</span>
          <h1 class="p-htitle">${words.map((w, i) => `<span class="p-w" style="--i:${i}">${esc(w)}</span>`).join(' ')} <span class="acc p-w" style="--i:${words.length}">${esc(pd.titleAcc)}</span></h1>
          <p class="p-lead">${esc(pd.lead)}</p>
          <div class="p-hcta"><button class="btn p-go" data-to="p-path">Start the path</button><a class="btn ghost" href="#community">Join the free community</a></div>
          <div class="p-stats">${pd.stats.map(([n, l], i) => `<div class="p-stat" style="--i:${i}"><b data-count="${n}" ${n > 99 ? 'data-plus="1"' : ''}>0</b><span>${esc(l)}</span></div>`).join('')}</div>
        </div>
        ${heroClip ? `<button class="p-hframe" data-watch="${pd.items[0].id}" aria-label="Watch Matt">
          <video src="assets/${esc(heroClip.v)}" poster="assets/${esc(heroClip.p)}" muted loop playsinline autoplay preload="metadata"></video>
          <span class="p-hlive">Matt on ${esc(pd.label.split(' ')[0])}</span><span class="p-hcap">${esc(heroClip.t || pd.items[0].title)}</span></button>` : ''}
      </div>
      <div class="p-scrollcue"><i></i></div>
    </section>
    <nav class="p-subnav" aria-label="On this page"><div class="p-subin">
      <div class="p-pills">${d.order.map(k => `<a href="#${k}" class="${k === key ? 'on' : ''}" style="--pc:${V() === 'B' ? d[k].mood.b : d[k].mood.a}">${esc(d[k].label)}</a>`).join('')}</div>
      <div class="p-secs">${secs.map(([t, id]) => `<button data-to="${id}">${esc(t)}</button>`).join('')}</div>
    </div></nav>
    ${pathHTML(pd)}
    ${collHTML(pd)}
    ${dailyHTML(pd)}
    <section class="p-band p-toolband" id="p-tool"></section>
    ${key === 'health' ? '<section class="p-band" id="p-recipes"></section><section class="p-band" id="p-plan"></section>' : ''}
    ${key === 'fitness' ? '<section class="p-band" id="p-progs"></section><section class="p-band" id="p-ex"></section><section class="p-band" id="p-rm"></section>' : ''}
    ${key === 'confidence' ? '<section class="p-band" id="p-cal"></section>' : ''}
    ${reviewsHTML(pd)}
    ${faqHTML(pd)}
    ${joinHTML(pd)}
    ${othersHTML(pd)}`;

    if (key === 'business' && window.PMA_BIZ) window.PMA_BIZ(el, pd, offs); /* Business: the 'Break the chain' hero (js/biz.js) */
    /* hero */
    heroThree(el.querySelector('.p-h3d'), acc, offs);
    countUps(el, offs);
    const hero = el.querySelector('.p-hero');
    if (!P.reduced) {
      const onScroll = () => { const y = scrollY; if (y < innerHeight * 1.2) hero.style.setProperty('--py', y); };
      addEventListener('scroll', onScroll, { passive: true }); offs.push(() => removeEventListener('scroll', onScroll));
      const pm = e => { const r = hero.getBoundingClientRect(); hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); };
      hero.addEventListener('pointermove', pm);
    }
    el.querySelectorAll('.p-hero video').forEach(v => { v.muted = true; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); });
    if (P.reduced) el.querySelectorAll('.p-hero video').forEach(v => v.pause());

    /* sub-nav scroll + active */
    const scrollTo = id => { const t = el.querySelector('#' + id); if (t) { const y = t.getBoundingClientRect().top + scrollY - 128; scrollTo0(y); } };
    const scrollTo0 = y => window.scrollTo({ top: y, behavior: P.reduced ? 'auto' : 'smooth' });
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-to]'); if (b && b.tagName === 'BUTTON') { scrollTo(b.dataset.to); return; }
      const w = e.target.closest('[data-watch]'); if (w) { P.go('watch-' + w.dataset.watch); }
    });
    const navBtns = [...el.querySelectorAll('.p-secs button')];
    const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { navBtns.forEach(b => b.classList.toggle('on', b.dataset.to === e.target.id));
      const on = navBtns.find(b => b.classList.contains('on')); if (on) { const box = on.parentElement; box.scrollTo({ left: on.offsetLeft - box.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' }); } } }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(([, id]) => { const s = el.querySelector('#' + id); if (s) sio.observe(s); });
    offs.push(() => sio.disconnect());
    const sub = el.querySelector('.p-subnav');
    const sobs = new IntersectionObserver(([e]) => sub.classList.toggle('stuck', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    sobs.observe(hero); offs.push(() => sobs.disconnect());

    wirePath(el, pd);
    wireColl(el, pd, offs);
    wireDaily(el, pd);
    ({ business: toolBusiness, confidence: toolConfidence, health: toolHealth, fitness: toolFitness })[key](el, pd, offs);
    wireReviews(el, offs);
    railProgress(el, offs);
    wireJoin(el);
    wirePreviews(el, offs);
    wireTilt(el, offs);
    if (V() === 'B') countdown(el, offs);
    requestAnimationFrame(() => P.reveal(el));
    return () => offs.forEach(f => { try { f(); } catch {} });
  };
}

/* ---------- Start-here path ---------- */
function pathHTML(pd) {
  return `<section class="p-band p-pathband" id="p-path"><div class="wrap">
    <div class="p-head rv"><span class="kicker">Start here</span><h2>Your path, <span class="acc">step by step</span></h2></div>
    <div class="p-prog rv"><div class="p-progbar"><i></i></div><b class="p-progtxt"></b></div>
    <ol class="p-steps">${pd.path.map((s, i) => `<li class="p-step rv p-tilt" style="--i:${i};transition-delay:${i * 80}ms">
      <button class="p-stepbtn" data-step="${i}" aria-expanded="false"><span class="p-sn">${topicIcon(s.t, 30)}</span><span class="p-sdone">${ICON.check}</span>
      <b>${esc(s.t)}</b><small>${esc(s.s)}</small><em>${s.ids.length} videos ${ICON.arrowR}</em></button></li>`).join('')}</ol>
    <div class="p-steppanel" hidden></div>
  </div></section>`;
}
function wirePath(el, pd) {
  const k = 'path.' + pd.key, panel = el.querySelector('.p-steppanel');
  let open = -1;
  const paint = () => {
    const done = sget(k, []);
    el.querySelectorAll('.p-step').forEach((li, i) => { li.classList.toggle('done', done.includes(i)); li.classList.toggle('open', i === open); li.querySelector('button').setAttribute('aria-expanded', i === open); });
    const pct = Math.round(done.length / pd.path.length * 100);
    el.querySelector('.p-progbar i').style.width = pct + '%';
    el.querySelector('.p-progtxt').innerHTML = done.length === pd.path.length ? `Path complete. Legend. ${ICON.check}` : `${done.length} of ${pd.path.length} steps done · ${pct}%`;
  };
  const show = i => {
    open = open === i ? -1 : i; paint();
    if (open < 0) { panel.hidden = true; return; }
    const s = pd.path[i], done = sget(k, []).includes(i);
    panel.hidden = false;
    panel.innerHTML = `<div class="p-sphead"><div><span class="kicker">Step ${i + 1} · ${esc(s.t)}</span><h3>${esc(s.s)}</h3></div>
      <button class="btn p-markstep ${done ? 'ghost' : ''}" data-i="${i}">${done ? 'Done. Undo?' : 'Mark step complete'}</button></div>
      <div class="p-spitems">${s.ids.map(id => { const L = locate(id); return L ? card(L.pd, L.item, L.idx, 'p-mini') : ''; }).join('')}</div>`;
    panel.classList.remove('p-pop'); void panel.offsetWidth; panel.classList.add('p-pop');
  };
  el.querySelectorAll('.p-stepbtn').forEach(b => b.addEventListener('click', () => show(+b.dataset.step)));
  panel.addEventListener('click', e => {
    const b = e.target.closest('.p-markstep'); if (!b) return;
    const i = +b.dataset.i; let done = sget(k, []);
    if (done.includes(i)) done = done.filter(x => x !== i); else { done.push(i); P.toast(`Step ${i + 1} done. Keep going.`, '★'); }
    sset(k, done); open = -1; show(i);
  });
  paint();
}

/* ---------- collection (store-like) ---------- */
const CHIPS = [['all', 'All'], ['video', 'Videos'], ['course', 'Courses'], ['free', 'Free'], ['inner', 'Inner Circle'], ['new', 'New'], ['Beginner', 'Beginner'], ['Advanced', 'Advanced']];
function collHTML(pd) {
  const it = pd.items, idx = x => it.indexOf(x);
  const spot = it.find(x => x.type === 'course' && x.trend && x.access === 'inner') || it[1];
  const m = media(pd, idx(spot));
  const rails = [
    ['Trending this week', 'Most watched', it.filter(x => x.trend)],
    ['Start with these', 'Good first watches', it.filter(x => x.start)],
    ['Deep-dive courses', 'With a Certificate at the end', it.filter(x => x.type === 'course')],
    ['Free in the community', 'Join free to watch', it.filter(x => x.access === 'free')],
    ['Inner Circle only', '7-day free trial', it.filter(x => x.access === 'inner'), 'lock']
  ];
  return `<section class="p-band p-collband" id="p-coll"><div class="wrap">
    <div class="p-head rv"><span class="kicker">The ${esc(pd.label)} library</span><h2>Videos, courses and <span class="acc">offers</span></h2>
      <p>Hover to preview, tap to watch.</p></div>
    <div class="p-tools rv">
      <label class="p-search">${ICON.search}<input type="search" placeholder="Search ${esc(pd.label.toLowerCase())} videos and courses" aria-label="Search the library"></label>
      <div class="p-chips">${CHIPS.map(([v, t], i) => `<button class="chip ${i ? '' : 'on'}" data-f="${v}">${t}</button>`).join('')}</div>
    </div>
    <div class="p-spot rv">
      <div class="p-spotmedia">${imgTag(m.poster, 'p-spotimg')}${m.clip ? `<video class="p-spotvid" data-src="${esc(m.clip)}" muted loop playsinline preload="none" poster="${esc(m.poster)}"></video>` : ''}</div>
      <div class="p-spotbody">
        <span class="p-spottag">Featured course</span>${V() === 'B' ? '<span class="p-sticker">Members save 40% yearly</span>' : ''}
        <h3>${esc(spot.title)}</h3><p>${esc(spot.sum)}</p>
        <div class="p-spotmeta"><span>${spot.lessons} lessons</span><span>${esc(spot.dur)}</span><span>${esc(spot.level)}</span><span class="p-stars">${ICON.star}4.9</span></div>
        ${V() === 'B' ? '<div class="p-cd">New lessons drop in <b data-cd>--:--:--</b></div>' : ''}
        <div class="p-hcta"><a class="btn" href="#watch-${spot.id}">${ICON.play} Watch the trailer</a><a class="btn ghost" href="#community-pricing">Join the Inner Circle</a></div>
      </div>
    </div>
    <div class="p-continue"></div>
    <div class="p-rails">${rails.map(([t, s, list, lock]) => `<div class="p-railbox rv ${lock ? 'p-lockrail' : ''}">
      <div class="p-railhead"><div><h3>${lock ? ICON.lock + ' ' : ''}${esc(t)} <span>${list.length}</span></h3><small>${esc(s)}</small></div>
      </div>
      <div class="rail p-rail">${list.map(x => card(pd, x, idx(x), 'p-tilt')).join('')}${lock ? `<a class="p-card p-unlock" href="#community-pricing"><span class="p-unl">${ICON.lock}<b>All ${it.filter(x => x.access === 'inner').length} sessions</b><small>7-day free trial</small><em class="btn">See Inner Circle</em></span></a>` : ''}</div>${PROG}</div>`).join('')}</div>
    <div class="p-results" hidden><div class="p-reshead"><b></b><button class="p-clear">Clear filters</button></div><div class="p-grid"></div></div>
  </div></section>`;
}
function wireColl(el, pd, offs) {
  const box = el.querySelector('#p-coll'), q = box.querySelector('.p-search input'), rails = box.querySelector('.p-rails'), res = box.querySelector('.p-results'), spot = box.querySelector('.p-spot');
  let f = 'all';
  const run = () => {
    const s = q.value.trim().toLowerCase();
    const cw = box.querySelector('.p-continue');
    if (f === 'all' && !s) { rails.hidden = false; spot.hidden = false; cw.hidden = false; res.hidden = true; return; }
    cw.hidden = true;
    const list = pd.items.map((x, i) => [x, i]).filter(([x]) => {
      if (f === 'video' || f === 'course') { if (x.type !== f) return false; }
      else if (f === 'free' || f === 'inner') { if (x.access !== f) return false; }
      else if (f === 'new') { if (!x.isNew) return false; }
      else if (f !== 'all' && x.level !== f) return false;
      return !s || (x.title + ' ' + x.sum + ' ' + x.take.join(' ')).toLowerCase().includes(s);
    });
    rails.hidden = true; spot.hidden = true; res.hidden = false;
    res.querySelector('b').textContent = `${list.length} result${list.length === 1 ? '' : 's'}${s ? ` for "${q.value.trim()}"` : ''}`;
    res.querySelector('.p-grid').innerHTML = list.length ? list.map(([x, i]) => card(pd, x, i, 'p-tilt p-gpop')).join('')
      : `<div class="p-empty"><b>Nothing for that yet.</b><p>Try "sales" or "protein", or ask in the community.</p><a class="btn ghost" href="#community">Ask in the community</a></div>`;
  };
  box.querySelectorAll('.p-chips .chip').forEach(c => c.addEventListener('click', () => { f = c.dataset.f; box.querySelectorAll('.p-chips .chip').forEach(x => x.classList.toggle('on', x === c)); run(); }));
  q.addEventListener('input', run);
  res.querySelector('.p-clear').addEventListener('click', () => { q.value = ''; f = 'all'; box.querySelectorAll('.p-chips .chip').forEach((x, i) => x.classList.toggle('on', !i)); run(); });
  /* continue watching */
  const seen = sget('watched', []).map(locate).filter(L => L && L.pd.key === pd.key).slice(0, 8);
  if (seen.length) {
    const c = box.querySelector('.p-continue');
    c.innerHTML = `<div class="p-railbox"><div class="p-railhead"><div><h3>Continue watching <span>${seen.length}</span></h3><small>Pick up where you left off</small></div></div>
      <div class="rail p-rail">${seen.map(L => card(L.pd, L.item, L.idx, 'p-cw')).join('')}</div>${PROG}</div>`;
    railProgress(c, offs);
  }
  /* spotlight autoplays when visible (this is the phone-friendly preview) */
  const sv = box.querySelector('.p-spotvid');
  if (sv && !P.reduced) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!sv.src) sv.src = sv.dataset.src; sv.classList.add('on'); const pr = sv.play(); if (pr && pr.catch) pr.catch(() => {}); } else sv.pause(); }, { threshold: .35 });
    io.observe(sv); offs.push(() => io.disconnect());
  }
}

/* ---------- daily: quote + challenge + today's pick ---------- */
function dailyHTML(pd) {
  const qi = dayNum() % pd.quotes.length, ci = dayNum() % pd.challenges.length, pick = pd.items[dayNum() % pd.items.length];
  const date = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<section class="p-band p-dailyband" id="p-daily"><div class="wrap">
    <div class="p-head rv"><span class="kicker">${esc(date)}</span><h2>Your daily <span class="acc">dose</span></h2></div>
    <div class="p-bento">
      <article class="p-quote rv p-tilt"><span class="p-qlabel">Quote of the day</span>
        <blockquote data-q="${qi}"><span class="p-qtext">${esc(pd.quotes[qi][0])}</span><cite>${esc(pd.quotes[qi][1])}</cite></blockquote>
        <div class="p-qact"><button class="chip p-qnext">Another one</button><button class="chip p-qlike" aria-pressed="false">${ICON.heart}<span>Save</span></button></div></article>
      <article class="p-chal rv p-tilt"><span class="p-qlabel">Daily challenge</span>
        <h3 class="p-ctext">${esc(pd.challenges[ci])}</h3>
        <div class="p-streak"><span class="p-flame">${ICON.flame}</span><b class="p-sn2">0</b><small>day streak</small></div>
        <div class="p-week"></div>
        <button class="btn p-accept">Accept the challenge</button></article>
      <a class="p-pick rv p-tilt" href="#watch-${pick.id}"><span class="p-qlabel">Today's pick</span>${imgTag(media(pd, pd.items.indexOf(pick)).photo, 'p-pickimg')}
        <span class="p-pickbody"><b>${esc(pick.title)}</b><small>${metaLine(pick)} · ${pick.access === 'free' ? 'Free' : 'Inner Circle'}</small><em>${ICON.play} Watch now</em></span></a>
    </div></div></section>`;
}
function wireDaily(el, pd) {
  const bq = el.querySelector('.p-quote blockquote'), like = el.querySelector('.p-qlike');
  let qi = +bq.dataset.q;
  const paintLike = () => { const saved = sget('quotes', []); const on = saved.includes(pd.quotes[qi][0]); like.setAttribute('aria-pressed', on); like.classList.toggle('on', on); like.querySelector('span').textContent = on ? 'Saved' : 'Save'; };
  el.querySelector('.p-qnext').addEventListener('click', () => {
    qi = (qi + 1) % pd.quotes.length; bq.classList.remove('p-qin'); void bq.offsetWidth; bq.classList.add('p-qin');
    bq.querySelector('.p-qtext').textContent = pd.quotes[qi][0]; paintLike();
  });
  like.addEventListener('click', () => { let s = sget('quotes', []); const q = pd.quotes[qi][0]; s = s.includes(q) ? s.filter(x => x !== q) : [...s, q]; sset('quotes', s); paintLike(); if (s.includes(q)) P.toast('Quote saved to your favourites', '♥'); });
  paintLike();
  const btn = el.querySelector('.p-accept');
  const paint = () => {
    const { n, done } = streakOf(pd.key);
    el.querySelector('.p-sn2').textContent = n;
    const isDone = done.has(today());
    btn.textContent = isDone ? 'Done today. Back tomorrow' : 'Accept the challenge';
    btn.classList.toggle('ghost', isDone); el.querySelector('.p-chal').classList.toggle('is-done', isDone);
    const days = []; for (let i = 6; i >= 0; i--) { const dt = new Date(); dt.setDate(dt.getDate() - i); const s = dt.toISOString().slice(0, 10); days.push(`<i class="${done.has(s) ? 'on' : ''} ${i === 0 ? 'now' : ''}" title="${s}">${'MTWTFSS'[(dt.getDay() + 6) % 7]}</i>`); }
    el.querySelector('.p-week').innerHTML = days.join('');
  };
  btn.addEventListener('click', () => {
    const arr = sget('ch.' + pd.key, []);
    if (arr.includes(today())) { P.toast('Already smashed today. See you tomorrow.', '★'); return; }
    arr.push(today()); sset('ch.' + pd.key, arr); paint();
    const f = el.querySelector('.p-flame'); f.classList.remove('p-burst'); void f.offsetWidth; f.classList.add('p-burst');
    P.toast(`Challenge accepted. Streak: ${streakOf(pd.key).n} day${streakOf(pd.key).n > 1 ? 's' : ''}`, '🔥');
  });
  paint();
}

/* ---------- reviews swipe ---------- */
function reviewsHTML(pd) {
  return `<section class="p-band p-revband" id="p-revs"><div class="wrap">
    <div class="p-head rv"><span class="kicker">Members say</span><h2>Real talk from <span class="acc">the community</span></h2></div>
    <div class="p-revs rv">${pd.reviews.map(([n, c, t, s], i) => `<figure class="p-rev p-tilt"><div class="p-rstars">${ICON.star.repeat(s)}${('<i class="off">' + ICON.star + '</i>').repeat(5 - s)}</div>
      <blockquote>${esc(t)}</blockquote><figcaption>${avatar(n, i)}<span><b>${esc(n)}</b><small>${esc(c)} · Member</small></span></figcaption></figure>`).join('')}</div>
    ${PROG}
  </div></section>`;
}
function wireReviews(el, offs) {
  const tr = el.querySelector('.p-revs');
  const cards = [...tr.children];
  const cur = () => { const x = tr.scrollLeft; let best = 0, bd = 1e9; cards.forEach((c, i) => { const dd = Math.abs(c.offsetLeft - tr.offsetLeft - x); if (dd < bd) { bd = dd; best = i; } }); return best; };
  const go = i => { const c = cards[(i + cards.length) % cards.length]; tr.scrollTo({ left: c.offsetLeft - tr.offsetLeft, behavior: 'smooth' }); };
  let hold = false; tr.addEventListener('pointerenter', () => hold = true); tr.addEventListener('pointerleave', () => hold = false); tr.addEventListener('touchstart', () => hold = true, { passive: true });
  if (!P.reduced) { const iv = setInterval(() => { if (hold || document.hidden) return; const r = tr.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const i = cur(); go(tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4 ? 0 : i + 1); }, 5000); offs.push(() => clearInterval(iv)); }
}

/* ---------- FAQ, join band, other pillars ---------- */
function faqHTML(pd) {
  return `<section class="p-band p-faqband" id="p-faq"><div class="wrap p-faqwrap">
    <div class="p-head rv"><span class="kicker">Questions</span><h2>Good <span class="acc">questions</span></h2><p>Anything else, ask in the free community.</p></div>
    <div class="p-faqs rv">${pd.faqs.map(([q, a], i) => `<details class="p-faq" ${i ? '' : 'open'}><summary>${esc(q)}<i>${ICON.plus}</i></summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div></section>`;
}
function joinHTML(pd) {
  const o = D().offer, inner = pd.items.filter(x => x.access === 'inner').length, free = pd.items.length - inner;
  return `<section class="p-band p-joinband" id="p-join"><div class="wrap">
    <div class="p-head rv p-center"><span class="kicker">Two ways in</span><h2>Start free. <span class="acc">Go all in</span> when you’re ready.</h2>
      <div class="p-bill" role="group" aria-label="Billing"><button class="on" data-b="m">Monthly</button><button data-b="y">Yearly <em>2 months free</em></button></div></div>
    <div class="p-plans">
      <article class="p-plan rv p-tilt"><span class="p-ptag">Free group</span><h3>${esc(o.freeName)}</h3>
        <div class="p-price"><b>£0</b><small>free forever</small></div>
        <ul>${o.free.map(x => `<li>${ICON.check}${esc(x)}</li>`).join('')}<li>${ICON.check}${free} free ${esc(pd.label)} videos and courses</li></ul>
        <a class="btn ghost" href="#community">Join the free community</a></article>
      <article class="p-plan p-gold rv p-tilt"><span class="p-ptag">Paid group · most popular</span><h3>${esc(o.paidName)}</h3>
        <div class="p-price"><b class="p-pval">${P.money(o.monthly)}</b><small class="p-pper">per month</small></div>
        <p class="p-trial">${o.trial}-day free trial. Cancel any time.</p>
        <ul>${o.paid.map(x => `<li>${ICON.check}${esc(x)}</li>`).join('')}<li>${ICON.check}All ${inner} Inner Circle ${esc(pd.label)} sessions</li></ul>
        <a class="btn" href="#community-pricing">Start my ${o.trial}-day free trial</a><small class="p-gok">£ / $ pricing too.</small></article>
    </div></div></section>`;
}
function wireJoin(el) {
  const o = D().offer;
  el.querySelectorAll('.p-bill button').forEach(b => b.addEventListener('click', () => {
    el.querySelectorAll('.p-bill button').forEach(x => x.classList.toggle('on', x === b));
    const y = b.dataset.b === 'y', v = el.querySelector('.p-pval');
    v.textContent = P.money(y ? o.yearly : o.monthly); el.querySelector('.p-pper').textContent = y ? `per year (${P.money(o.yearly / 12)}/month)` : 'per month';
    v.classList.remove('p-bounce'); void v.offsetWidth; v.classList.add('p-bounce');
  }));
}
function othersHTML(pd) {
  const d = D();
  return `<section class="p-band p-others"><div class="wrap"><div class="p-head rv"><span class="kicker">Keep exploring</span><h2>More ways to <span class="acc">live better</span></h2></div>
    <div class="p-otgrid">${d.order.filter(k => k !== pd.key).map((k, i) => { const o = d[k]; return `<a class="p-ot rv p-tilt" href="#${k}" style="--pc:${V() === 'B' ? o.mood.b : o.mood.a};transition-delay:${i * 90}ms">
      ${imgTag(img('matt_' + k, o.mattHero || 0) || img(k, o.heroImg || 0), 'p-otimg')}<span><small>${esc(o.kicker)}</small><b>${esc(o.label)}</b><em>${esc(o.title)} ${esc(o.titleAcc)}</em></span></a>`; }).join('')}</div></div></section>`;
}
function countdown(el, offs) {
  const n = el.querySelectorAll('[data-cd]'); if (!n.length) return;
  const end = new Date(); end.setHours(24 + 47, 0, 0, 0);
  const t = () => { let s = Math.max(0, Math.floor((end - Date.now()) / 1000)); const dd = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const txt = `${dd ? dd + 'd ' : ''}${String(h).padStart(2, '0')}:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; n.forEach(x => x.textContent = txt); };
  t(); const iv = setInterval(t, 1000); offs.push(() => clearInterval(iv));
}
const head = (kick, h, acc, p) => `<div class="p-head rv"><span class="kicker">${kick}</span><h2>${h} <span class="acc">${acc}</span></h2>${p ? `<p>${p}</p>` : ''}</div>`;

/* =====================================================================================
   TOOLS
   ===================================================================================== */
/* ---- Business: time audit + offer builder ---- */
function toolBusiness(el, pd) {
  const T = pd.tool, box = el.querySelector('#p-tool');
  const st = sget('biz', { audit: T.audit.map(a => a[1]), ...T.offer });
  box.innerHTML = `<div class="wrap">${head('Custom-built tools', 'Run the numbers on', 'your week', 'Two tools Matt uses with every new client.')}
    <div class="p-tabs rv" role="tablist"><button class="on" data-t="audit" role="tab">Time audit</button><button data-t="offer" role="tab">Offer builder</button></div>
    <div class="p-tpane p-audit rv" data-p="audit">
      <div class="p-sliders">${T.audit.map(([n, , c], i) => `<label class="p-sl" style="--c:${c}"><span><i></i>${esc(n)}<b data-v="${i}">0 h</b></span><input type="range" min="0" max="40" step="1" value="${st.audit[i]}" data-i="${i}" aria-label="${esc(n)} hours per week"></label>`).join('')}</div>
      <div class="p-donutbox"><div class="p-dwrap"><svg class="p-donut" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="72" class="p-dtrack"/>${T.audit.map((a, i) => `<circle cx="100" cy="100" r="72" class="p-dseg" data-s="${i}" style="stroke:${a[2]}"/>`).join('')}</svg>
        <div class="p-dmid"><b class="p-dtot">0</b><small>hours a week</small></div></div>
        <div class="p-insight"></div></div>
    </div>
    <div class="p-tpane p-offer" data-p="offer" hidden>
      <div class="p-sliders">
        <label class="p-sl2"><span>Price per client <b class="p-ov" data-o="price"></b></span><input type="range" min="500" max="50000" step="500" data-k="price" value="${st.price}"></label>
        <label class="p-sl2"><span>Clients per month <b class="p-ov" data-o="clients"></b></span><input type="range" min="1" max="60" step="1" data-k="clients" value="${st.clients}"></label>
        <label class="p-sl2"><span>Costs (% of revenue) <b class="p-ov" data-o="cost"></b></span><input type="range" min="0" max="80" step="1" data-k="cost" value="${st.cost}"></label>
        <label class="p-sl2"><span>Monthly profit goal <b class="p-ov" data-o="target"></b></span><input type="range" min="10000" max="500000" step="5000" data-k="target" value="${st.target}"></label>
      </div>
      <div class="p-ores">
        <div class="p-obig"><small>Monthly revenue</small><b class="p-orev"></b></div>
        <div class="p-orow"><div><small>Profit / month</small><b class="p-oprof"></b></div><div><small>Profit / year</small><b class="p-oyear"></b></div></div>
        <div class="p-goal"><div class="p-goalbar"><i></i></div><small class="p-goaltxt"></small></div>
        <div class="p-tiers"><small>Matt's Good / Better / Best ladder</small><div>${['Good', 'Better', 'Best'].map((t, i) => `<span><em>${t}</em><b data-tier="${i}"></b></span>`).join('')}</div></div>
      </div>
    </div></div>`;
  const tabs = box.querySelectorAll('.p-tabs button');
  tabs.forEach(b => b.addEventListener('click', () => { tabs.forEach(x => x.classList.toggle('on', x === b)); box.querySelectorAll('.p-tpane').forEach(p => { p.hidden = p.dataset.p !== b.dataset.t; if (!p.hidden) { p.classList.add('in'); p.classList.remove('p-pop'); void p.offsetWidth; p.classList.add('p-pop'); } }); }));
  const C = 2 * Math.PI * 72;
  const paintAudit = () => {
    const v = [...box.querySelectorAll('.p-audit input')].map(i => +i.value), tot = v.reduce((a, b) => a + b, 0) || 1;
    let off = 0;
    v.forEach((h, i) => { const s = box.querySelector(`.p-dseg[data-s="${i}"]`), len = h / tot * C; s.style.strokeDasharray = `${Math.max(0, len - 2)} ${C}`; s.style.strokeDashoffset = -off; off += len; box.querySelector(`[data-v="${i}"]`).textContent = h + ' h'; });
    box.querySelector('.p-dtot').textContent = v.reduce((a, b) => a + b, 0);
    const scroll = v[5], deep = v[0], sales = v[3];
    box.querySelector('.p-insight').innerHTML = `<p><b>${scroll} h</b> of scrolling a week is <b>${Math.round(scroll * 52 / 24)} full days</b> a year.</p>
      <p>${deep >= 10 ? 'Good deep-work habit. Protect it.' : 'Aim for 10+ hours of deep work.'} ${sales < 8 ? 'Book more client time.' : 'Client time looks right.'}</p>
      <a class="p-link" href="#watch-b13">Watch: Focus blocks, the 90-minute rule ${ICON.arrowR}</a>`;
    st.audit = v; sset('biz', st);
  };
  const paintOffer = () => {
    box.querySelectorAll('.p-offer input').forEach(i => st[i.dataset.k] = +i.value);
    const rev = st.price * st.clients, prof = rev * (1 - st.cost / 100), need = Math.ceil(st.target / (st.price * (1 - st.cost / 100) || 1));
    const o = k => box.querySelector(`[data-o="${k}"]`);
    o('price').textContent = P.money(st.price); o('clients').textContent = st.clients; o('cost').textContent = st.cost + '%'; o('target').textContent = P.money(st.target);
    box.querySelector('.p-orev').textContent = P.money(rev); box.querySelector('.p-oprof').textContent = P.money(prof); box.querySelector('.p-oyear').textContent = P.money(prof * 12);
    const pct = Math.min(100, prof / st.target * 100);
    box.querySelector('.p-goalbar i').style.width = pct + '%'; box.querySelector('.p-goal').classList.toggle('hit', pct >= 100);
    box.querySelector('.p-goaltxt').innerHTML = pct >= 100 ? `Goal hit. ${ICON.check} Raise prices or take time back.` : `<b>${need} clients</b> at this price, or <b>${P.money(st.target / (1 - st.cost / 100 || 1) / st.clients)}</b> with ${st.clients}.`;
    [1, 2.2, 4].forEach((m, i) => box.querySelector(`[data-tier="${i}"]`).textContent = P.money(Math.round(st.price * m / 100) * 100));
    sset('biz', st);
  };
  box.querySelectorAll('.p-audit input').forEach(i => i.addEventListener('input', paintAudit));
  box.querySelectorAll('.p-offer input').forEach(i => i.addEventListener('input', paintOffer));
  paintAudit(); paintOffer();
}

/* ---- Confidence: 6-question check + 30-day challenge ---- */
function toolConfidence(el, pd) {
  const T = pd.tool, box = el.querySelector('#p-tool');
  let qi = 0, score = 0, answers = [];
  box.innerHTML = `<div class="wrap">${head('Confidence check', 'Where are you', 'right now?', 'Six questions. Takes a minute.')}
    <div class="p-quiz rv"></div></div>`;
  const q = box.querySelector('.p-quiz');
  const paint = () => {
    if (qi >= T.quiz.length) return result();
    const it = T.quiz[qi];
    q.innerHTML = `<div class="p-qbar"><i style="width:${qi / T.quiz.length * 100}%"></i></div><small class="p-qn">Question ${qi + 1} of ${T.quiz.length}</small>
      <h3 class="p-qq">${esc(it.q)}</h3><div class="p-qa">${it.a.map(([t, s], i) => `<button data-s="${s}" style="--i:${i}"><span>${'ABCD'[i]}</span>${esc(t)}</button>`).join('')}</div>
      ${qi ? '<button class="p-qback">Back</button>' : ''}`;
  };
  const result = () => {
    const max = T.quiz.length * 3, pr = [...T.profiles].reverse().find(p => score >= p.min);
    sset('conf', { score, name: pr.name });
    q.innerHTML = `<div class="p-qres"><div class="p-gauge" style="--v:${score / max}"><svg viewBox="0 0 120 70"><path d="M10 64a50 50 0 01100 0" class="p-gt"/><path d="M10 64a50 50 0 01100 0" class="p-gv" pathLength="100"/></svg><b>${Math.round(score / max * 100)}</b><small>confidence score</small></div>
      <div><span class="kicker">Your profile</span><h3 class="p-pname">${esc(pr.name)}</h3><p>${esc(pr.s)}</p>
      <div class="p-recs">${pr.rec.map(id => { const L = locate(id); return L ? card(L.pd, L.item, L.idx, 'p-mini') : ''; }).join('')}</div>
      <div class="p-hcta"><button class="btn ghost p-retake">Retake the check</button><button class="btn" data-to="p-cal">Start the 30-day challenge</button></div></div></div>`;
    P.toast('Your profile: ' + pr.name, '★');
  };
  q.addEventListener('click', e => {
    const a = e.target.closest('.p-qa button');
    if (a) { a.classList.add('picked'); answers.push(+a.dataset.s); score += +a.dataset.s; setTimeout(() => { qi++; paint(); }, P.reduced ? 0 : 280); return; }
    if (e.target.closest('.p-qback')) { qi--; score -= answers.pop() || 0; paint(); return; }
    if (e.target.closest('.p-retake')) { qi = 0; score = 0; answers = []; paint(); }
  });
  paint();
  /* 30-day calendar */
  const cal = el.querySelector('#p-cal');
  cal.innerHTML = `<div class="wrap">${head('30-day social challenge', 'Thirty small', 'brave things', 'One dare a day. Tap it when it’s done.')}
    <div class="p-calbar rv"><div class="p-progbar"><i></i></div><b class="p-caltxt"></b><button class="chip p-calreset">Reset</button></div>
    <div class="p-calgrid rv">${T.days.map((t, i) => `<button class="p-day ${/Rest/.test(t) ? 'rest' : ''}" data-d="${i}" style="--i:${i}"><small>Day ${i + 1}</small><b>${esc(t)}</b><span class="p-stamp">${ICON.check}</span></button>`).join('')}</div></div>`;
  const paintCal = () => {
    const done = sget('cal', []);
    cal.querySelectorAll('.p-day').forEach((b, i) => b.classList.toggle('done', done.includes(i)));
    cal.querySelector('.p-progbar i').style.width = (done.length / 30 * 100) + '%';
    cal.querySelector('.p-caltxt').textContent = done.length === 30 ? '30 of 30. You are not the same man who started.' : `${done.length} of 30 days done`;
  };
  cal.addEventListener('click', e => {
    const b = e.target.closest('.p-day');
    if (b) { let d = sget('cal', []); const i = +b.dataset.d; if (d.includes(i)) d = d.filter(x => x !== i); else { d.push(i); if (d.length % 5 === 0) P.toast(`${d.length} days in. Post it in the Wins channel.`, '★'); } sset('cal', d); paintCal(); return; }
    if (e.target.closest('.p-calreset')) { sset('cal', []); paintCal(); }
  });
  paintCal();
}

/* ---- Health: smoothie builder + recipes + 7-day plan ---- */
function mixTotals(mix) {
  const I = D().health.tool.ingredients, t = { k: 0, pr: 0, cb: 0, f: 0, s: 0, ml: 0 };
  Object.entries(mix).forEach(([id, q]) => { const x = I.find(i => i.id === id); if (!x) return; ['k', 'pr', 'cb', 'f', 's', 'ml'].forEach(k => t[k] += x[k] * q); });
  return t;
}
function ingIcon(x, cls = '') {
  const src = ingImg(x);
  return `<span class="p-ing ${cls} ${src ? 'has' : ''}" style="--c:${x.c}">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : (x.g === 'base' ? `<svg viewBox="0 0 40 48" class="p-drop"><path d="M20 2C20 2 4 20 4 31a16 16 0 0032 0C36 20 20 2 20 2z" fill="${x.c}" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/><ellipse cx="13" cy="30" rx="3.5" ry="6" fill="#fff" opacity=".55"/></svg>` : `<svg viewBox="0 0 40 40" class="p-drop"><circle cx="20" cy="21" r="15" fill="${x.c}" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/><path d="M20 6c2-4 7-5 9-3-2 3-6 4-9 3z" fill="#3f9a3c"/><circle cx="14" cy="16" r="3.5" fill="#fff" opacity=".5"/></svg>`)}</span>`;
}
function toolHealth(el, pd, offs) {
  const T = pd.tool, I = T.ingredients, box = el.querySelector('#p-tool');
  const CAP = 750;
  box.addEventListener('click', e => { const m = e.target.closest('.p-mattgo'); if (m) { const c = el.querySelector(`.p-custom[data-r="${m.dataset.r}"]`); if (c) c.click(); } });
  let state = sget('sm.cur', { mix: {}, order: [], name: '', goal: '' }), grp = 'base', blended = false;
  box.innerHTML = `<div class="wrap">${head('The smoothie builder', 'Build your', 'perfect smoothie', 'Pick a goal or start from scratch.')}
    ${(() => { const bc = clip('broll_health', 0), ph = img('matt_health', 1); if (!bc && !ph) return '';
      return `<div class="p-mattk rv">${bc ? `<video src="assets/${esc(bc.v)}" poster="assets/${esc(bc.p)}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(bc.t)}"></video>` : imgTag(ph, '', 'Matt with a berry smoothie')}
        <div><small>From Matt's kitchen</small><b>"Berries, oats, protein, milk. Two minutes, out the door."</b>
        <button class="btn p-mattgo" data-r="r3">Load Matt's smoothie</button></div></div>`; })()}
    <div class="p-goals rv">${T.goals.map(g => `<button class="p-goalbtn" data-g="${g.id}"><b>${esc(g.n)}</b><small>${esc(g.s)}</small></button>`).join('')}</div>
    <div class="p-builder rv">
      <div class="p-picker">
        <div class="p-gtabs" role="tablist">${T.groups.map(([id, n], i) => `<button class="${i ? '' : 'on'}" data-gr="${id}" role="tab">${esc(n)}<i data-cnt="${id}"></i></button>`).join('')}</div>
        <small class="p-ghint"></small>
        <div class="p-ingrid"></div>
      </div>
      <div class="p-glassbox">
        <div class="p-glasswrap"><div class="p-straw"></div><div class="p-glass"><div class="p-fill"></div><div class="p-bub"></div><div class="p-shine"></div><svg class="p-gout" viewBox="0 0 170 250" preserveAspectRatio="none" aria-hidden="true"><path d="M3 3H167L149 244Q148 247 144 247H26Q22 247 21 244Z"/></svg></div><div class="p-coaster"></div>
          <div class="p-empty-g">Tap an ingredient<br>to start</div></div>
        <div class="p-full" hidden>Glass is full. Take something out.</div>
        <input class="p-smname" maxlength="32" placeholder="Name your smoothie" aria-label="Smoothie name" value="${esc(state.name)}">
        <div class="p-gbtns"><button class="btn p-blend">Blend it</button><button class="btn ghost p-clear2">Clear</button></div>
      </div>
      <div class="p-nutri">
        <div class="p-kcal"><b class="p-kv">0</b><small>kcal</small><span class="p-ml">0 ml</span></div>
        ${[['pr', 'Protein', 60], ['cb', 'Carbs', 90], ['f', 'Fat', 40], ['s', 'Sugar', 50]].map(([k, n, mx]) => `<div class="p-mac p-m-${k}" data-max="${mx}"><span>${n}<b data-m="${k}">0 g</b></span><div><i></i></div></div>`).join('')}
        <div class="p-split"><i class="pr"></i><i class="cb"></i><i class="f"></i></div><small class="p-splitlbl">Calories from protein / carbs / fat</small>
        <div class="p-match"></div>
        <ul class="p-inglist"></ul>
        <div class="p-gbtns"><button class="btn p-save">Save to My recipes</button><button class="btn ghost p-share">Share card</button></div>
        <small class="p-disc">Rounded values. Guidance only, not medical advice.</small>
      </div>
    </div>
    <div class="p-mine rv"></div></div>`;

  const grid = box.querySelector('.p-ingrid'), fill = box.querySelector('.p-fill');
  const save = () => sset('sm.cur', state);
  const paintGrid = () => {
    const g = T.groups.find(x => x[0] === grp);
    box.querySelector('.p-ghint').textContent = g[2];
    grid.innerHTML = I.filter(x => x.g === grp).map((x, i) => `<button class="p-ingbtn ${state.mix[x.id] ? 'on' : ''}" data-id="${x.id}" style="--i:${i};--c:${x.c}">
      ${ingIcon(x)}<b>${esc(x.n)}</b><small>${esc(x.p)}</small><em>${x.k} kcal · ${x.pr} g protein</em>${state.mix[x.id] ? `<span class="p-qty">×${state.mix[x.id]}</span>` : ''}</button>`).join('');
    box.querySelectorAll('.p-gtabs button').forEach(b => b.classList.toggle('on', b.dataset.gr === grp));
    T.groups.forEach(([id]) => { const n = I.filter(x => x.g === id).reduce((a, x) => a + (state.mix[x.id] || 0), 0); box.querySelector(`[data-cnt="${id}"]`).textContent = n || ''; });
  };
  const paint = () => {
    const t = mixTotals(state.mix), has = state.order.length > 0;
    box.querySelector('.p-glasswrap').classList.toggle('has', has);
    /* glass layers */
    if (blended && has) {
      let r = 0, g2 = 0, b = 0, w = 0;
      state.order.forEach(id => { const x = I.find(i => i.id === id), q = state.mix[id] || 0, c = x.c.match(/\w\w/g).map(h => parseInt(h, 16)), ww = x.ml * q * ({ base: .3, fruit: 1.6, greens: 2.2, protein: .4, extra: .3 })[x.g]; r += c[0] * ww; g2 += c[1] * ww; b += c[2] * ww; w += ww; });
      const col = `rgb(${r / w | 0},${g2 / w | 0},${b / w | 0})`;
      fill.innerHTML = `<i class="p-layer p-blended" style="height:${Math.min(100, t.ml / CAP * 100)}%;--c:${col}"></i>`;
    } else {
      fill.innerHTML = state.order.map(id => { const x = I.find(i => i.id === id), q = state.mix[id] || 0; return `<i class="p-layer" style="height:${Math.max(3, x.ml * q / CAP * 100)}%;--c:${x.c}"></i>`; }).join('');
    }
    box.querySelector('.p-full').hidden = t.ml <= CAP;
    box.querySelector('.p-kv').textContent = fmt(t.k); box.querySelector('.p-ml').textContent = fmt(t.ml) + ' ml';
    box.querySelectorAll('.p-mac').forEach(m => { const k = m.className.match(/p-m-(\w+)/)[1]; m.querySelector('b').textContent = fmt1(t[k]) + ' g'; m.querySelector('i').style.width = Math.min(100, t[k] / +m.dataset.max * 100) + '%'; });
    const kc = t.pr * 4 + t.cb * 4 + t.f * 9 || 1;
    const sp = box.querySelector('.p-split'); sp.querySelector('.pr').style.flex = t.pr * 4 / kc; sp.querySelector('.cb').style.flex = t.cb * 4 / kc; sp.querySelector('.f').style.flex = t.f * 9 / kc;
    box.querySelector('.p-splitlbl').textContent = has ? `Calories from protein ${Math.round(t.pr * 400 / kc)}% / carbs ${Math.round(t.cb * 400 / kc)}% / fat ${Math.round(t.f * 900 / kc)}%` : 'Calories from protein / carbs / fat';
    const g = T.goals.find(x => x.id === state.goal);
    box.querySelectorAll('.p-goalbtn').forEach(b => b.classList.toggle('on', b.dataset.g === state.goal));
    if (g && has) {
      const okK = t.k >= g.t.k[0] && t.k <= g.t.k[1], okP = t.pr >= g.t.pr[0];
      box.querySelector('.p-match').innerHTML = `<b>${esc(g.n)} goal</b><span class="${okK ? 'ok' : ''}">${okK ? ICON.check : '•'} ${g.t.k[0]}-${g.t.k[1]} kcal</span><span class="${okP ? 'ok' : ''}">${okP ? ICON.check : '•'} ${g.t.pr[0]} g+ protein</span>`;
    } else box.querySelector('.p-match').innerHTML = has ? `<b>Tip</b><span>${t.pr < 15 ? 'Add a protein to keep you full till lunch.' : t.s > 35 ? 'Quite sweet: swap a fruit for greens.' : 'Nicely balanced. Blend it.'}</span>` : '';
    box.querySelector('.p-inglist').innerHTML = has ? state.order.map(id => { const x = I.find(i => i.id === id); return `<li>${ingIcon(x, 'sm')}<span><b>${esc(x.n)}</b><small>${state.mix[id]} × ${esc(x.p)}</small></span>
      <button data-dec="${id}" aria-label="Less ${esc(x.n)}">${ICON.minus}</button><em>${state.mix[id]}</em><button data-inc="${id}" aria-label="More ${esc(x.n)}">${ICON.plus}</button></li>`; }).join('') : '<li class="p-none">Your glass is empty. Start with a base.</li>';
    box.querySelector('.p-blend').textContent = blended ? 'Unblend (see layers)' : 'Blend it';
    paintGrid(); save();
  };
  const add = (id, d = 1) => {
    const x = I.find(i => i.id === id);
    if (d > 0 && x.g === 'base') Object.keys(state.mix).forEach(k => { if (k !== id && I.find(i => i.id === k).g === 'base') { delete state.mix[k]; state.order = state.order.filter(o => o !== k); } });
    const q = (state.mix[id] || 0) + d;
    if (q <= 0) { delete state.mix[id]; state.order = state.order.filter(o => o !== id); }
    else { if (q > 3) { P.toast('Three is plenty of that one', '!'); return; } state.mix[id] = q; if (!state.order.includes(id)) state.order.push(id); }
    blended = false; paint();
    if (d > 0) { const g = box.querySelector('.p-glass'); g.classList.remove('p-plop'); void g.offsetWidth; g.classList.add('p-plop'); }
  };
  box.querySelector('.p-gtabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { grp = b.dataset.gr; paintGrid(); } });
  grid.addEventListener('click', e => { const b = e.target.closest('.p-ingbtn'); if (b) add(b.dataset.id, 1); });
  box.querySelector('.p-inglist').addEventListener('click', e => { const i = e.target.closest('[data-inc]'), d = e.target.closest('[data-dec]'); if (i) add(i.dataset.inc, 1); if (d) add(d.dataset.dec, -1); });
  const loadMix = (mix, name, goal = '') => { state = { mix: { ...mix }, order: Object.keys(mix).sort((a, b) => ['base', 'fruit', 'greens', 'protein', 'extra'].indexOf(I.find(i => i.id === a).g) - ['base', 'fruit', 'greens', 'protein', 'extra'].indexOf(I.find(i => i.id === b).g)), name: name || '', goal }; blended = false; box.querySelector('.p-smname').value = state.name; paint(); };
  box.querySelector('.p-goals').addEventListener('click', e => { const b = e.target.closest('.p-goalbtn'); if (!b) return; const g = T.goals.find(x => x.id === b.dataset.g); loadMix(g.mix, `My ${g.n} blend`, g.id); P.toast(`${g.n} preset loaded. Make it yours.`, '★'); });
  box.querySelector('.p-smname').addEventListener('input', e => { state.name = e.target.value; save(); });
  box.querySelector('.p-clear2').addEventListener('click', () => { loadMix({}, ''); });
  box.querySelector('.p-blend').addEventListener('click', () => {
    if (!state.order.length) { P.toast('Add something to blend first', '!'); return; }
    const g = box.querySelector('.p-glasswrap');
    if (blended) { blended = false; paint(); return; }
    g.classList.remove('p-shake'); void g.offsetWidth; g.classList.add('p-shake');
    setTimeout(() => { blended = true; paint(); }, P.reduced ? 0 : 650);
  });
  const nameOf = () => (state.name || '').trim() || 'My PMA smoothie';
  box.querySelector('.p-save').addEventListener('click', () => {
    if (!state.order.length) { P.toast('Your glass is empty', '!'); return; }
    const mine = sget('sm.mine', []); mine.unshift({ id: 's' + Date.now(), name: nameOf(), mix: { ...state.mix }, d: today() }); sset('sm.mine', mine.slice(0, 12));
    P.toast(`"${nameOf()}" saved to My recipes`, '✓'); paintMine();
  });
  const shareCard = (name, mix) => {
    const t = mixTotals(mix), ids = Object.keys(mix);
    P.modal(`<div class="p-sharecard p-${V()}"><div class="p-scbg"></div>
      <img class="p-sclogo" src="assets/brand/logo.png" alt="PMA Life"><span class="p-sctag">PMA Life smoothie</span>
      <h3>${esc(name)}</h3>
      <div class="p-scglass">${ids.map(id => { const x = I.find(i => i.id === id); return `<i style="--c:${x.c};flex:${x.ml * mix[id]}"></i>`; }).join('')}</div>
      <div class="p-scnums"><span><b>${fmt(t.k)}</b>kcal</span><span><b>${fmt1(t.pr)}g</b>protein</span><span><b>${fmt1(t.cb)}g</b>carbs</span><span><b>${fmt1(t.f)}g</b>fat</span></div>
      <p>${ids.map(id => `${mix[id] > 1 ? mix[id] + ' × ' : ''}${esc(I.find(i => i.id === id).n)}`).join(' · ')}</p>
      <small>Built with Matt's smoothie builder · pmalife</small></div>
      <p class="p-schint">Screenshot this card to share it, or post it in the Health channel of the free community.</p>
      <a class="btn" href="#community" onclick="PMA.closeModal()">Post it in the Health channel</a>`, 'p-sharemodal');
  };
  box.querySelector('.p-share').addEventListener('click', () => { if (!state.order.length) { P.toast('Build a smoothie first', '!'); return; } shareCard(nameOf(), state.mix); });
  const paintMine = () => {
    const mine = sget('sm.mine', []), m = box.querySelector('.p-mine');
    m.innerHTML = `<div class="p-railhead"><div><h3>My recipes <span>${mine.length}</span></h3><small>Saved on this device</small></div></div>` + (mine.length ? `<div class="rail p-rail">${mine.map(r => { const t = mixTotals(r.mix); return `<article class="p-myr">
      <div class="p-mglass">${Object.keys(r.mix).map(id => { const x = I.find(i => i.id === id); return x ? `<i style="--c:${x.c};flex:${x.ml * r.mix[id]}"></i>` : ''; }).join('')}</div>
      <div><b>${esc(r.name)}</b><small>${fmt(t.k)} kcal · ${fmt1(t.pr)} g protein</small><div class="p-myact"><button class="chip" data-load="${r.id}">Load</button><button class="chip" data-sh="${r.id}">Share</button><button class="chip" data-del="${r.id}" aria-label="Delete">×</button></div></div></article>`; }).join('')}</div>`
      : '<div class="p-emptymine">Nothing saved yet.</div>');
  };
  box.querySelector('.p-mine').addEventListener('click', e => {
    const mine = sget('sm.mine', []), id = e.target.closest('[data-load],[data-sh],[data-del]'); if (!id) return;
    const r = mine.find(x => x.id === (id.dataset.load || id.dataset.sh || id.dataset.del)); if (!r) return;
    if (id.dataset.load) { loadMix(r.mix, r.name); box.scrollIntoView({ behavior: 'smooth' }); }
    if (id.dataset.sh) shareCard(r.name, r.mix);
    if (id.dataset.del) { sset('sm.mine', mine.filter(x => x !== r)); paintMine(); P.toast('Recipe removed'); }
  });
  paint(); paintMine();

  /* recipe library */
  const rec = el.querySelector('#p-recipes');
  const tags = ['All', ...new Set(pd.recipes.map(r => r.tag))];
  rec.innerHTML = `<div class="wrap">${head("Matt's smoothies", 'The recipe', 'library', 'Tap Customise to load one into the builder.')}
    <div class="p-chips rv">${tags.map((t, i) => `<button class="chip ${i ? '' : 'on'}" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <div class="p-recgrid">${pd.recipes.map((r, i) => { const t = mixTotals(r.mix); return `<article class="p-recipe rv p-tilt" data-tag="${esc(r.tag)}" style="transition-delay:${(i % 4) * 70}ms">
      <div class="p-recimg" style="--c:${I.find(x => x.id === Object.keys(r.mix)[1]).c}">${imgTag(imgBy('smoothies', r.ph, i), '')}<span class="p-rtag">${esc(r.tag)}</span><span class="p-rmins">${r.mins} min</span></div>
      <div class="p-recbody"><h3>${esc(r.n)}</h3><p>${esc(r.note)}</p>
        <div class="p-recnums"><span><b>${fmt(t.k)}</b> kcal</span><span><b>${fmt1(t.pr)}g</b> protein</span><span><b>${fmt1(t.s)}g</b> sugar</span></div>
        <div class="p-recings">${Object.keys(r.mix).map(id => ingIcon(I.find(x => x.id === id), 'sm')).join('')}</div>
        <div class="p-recact"><button class="btn p-custom" data-r="${r.id}">Customise</button><button class="btn ghost p-steps-btn" data-r="${r.id}">Method</button></div></div></article>`; }).join('')}</div></div>`;
  rec.querySelectorAll('.p-chips .chip').forEach(c => c.addEventListener('click', () => { rec.querySelectorAll('.p-chips .chip').forEach(x => x.classList.toggle('on', x === c)); rec.querySelectorAll('.p-recipe').forEach(a => { a.hidden = c.dataset.tag !== 'All' && a.dataset.tag !== c.dataset.tag; }); }));
  rec.addEventListener('click', e => {
    const c = e.target.closest('.p-custom'), s = e.target.closest('.p-steps-btn');
    if (c) { const r = pd.recipes.find(x => x.id === c.dataset.r); loadMix(r.mix, r.n); const y = box.querySelector('.p-builder').getBoundingClientRect().top + scrollY - 130; window.scrollTo({ top: y, behavior: P.reduced ? 'auto' : 'smooth' }); P.toast(`${r.n} is in the builder. Make it yours.`, '★'); }
    if (s) { const r = pd.recipes.find(x => x.id === s.dataset.r), t = mixTotals(r.mix);
      const mb = P.modal(`<div class="p-method"><span class="kicker">${esc(r.tag)} · ${r.mins} min</span><h3>${esc(r.n)}</h3><p>${esc(r.note)}</p>
        <h4>Ingredients</h4><ul class="p-mlist">${Object.entries(r.mix).map(([id, q]) => { const x = I.find(i => i.id === id); return `<li>${ingIcon(x, 'sm')}<span>${q > 1 ? q + ' × ' : ''}${esc(x.p)} <b>${esc(x.n)}</b></span></li>`; }).join('')}</ul>
        <h4>Method</h4><ol>${r.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
        <div class="p-recnums"><span><b>${fmt(t.k)}</b> kcal</span><span><b>${fmt1(t.pr)}g</b> protein</span><span><b>${fmt1(t.cb)}g</b> carbs</span><span><b>${fmt1(t.f)}g</b> fat</span></div>
        <button class="btn p-mcustom">Customise this in the builder</button></div>`, 'p-modal');
      mb.querySelector('.p-mcustom').addEventListener('click', () => { P.closeModal(); rec.querySelector(`.p-custom[data-r="${r.id}"]`).click(); }); }
  });

  /* 7-day plan */
  const plan = el.querySelector('#p-plan'), di = (new Date().getDay() + 6) % 7;
  plan.innerHTML = `<div class="wrap">${head('A week of food', 'Your 7-day', 'eating plan', 'Easy, not perfect. Shopping lists are in the Inner Circle.')}
    <div class="p-days rv" role="tablist">${pd.plan.map((p, i) => `<button class="${i === di ? 'on' : ''}" data-d="${i}" role="tab">${p.d}${i === di ? '<i>Today</i>' : ''}</button>`).join('')}</div>
    <div class="p-dayview rv"></div></div>`;
  const paintDay = i => {
    const p = pd.plan[i], r = pd.recipes.find(x => x.id === p.sm), t = mixTotals(r.mix), ri = pd.recipes.indexOf(r);
    plan.querySelector('.p-dayview').innerHTML = `<div class="p-dsm p-tilt"><div class="p-dsmimg">${imgTag(imgBy('smoothies', r.ph, ri), '')}</div><div><small>Breakfast smoothie</small><b>${esc(p.b)}</b><span>${fmt(t.k)} kcal · ${fmt1(t.pr)} g protein</span><button class="chip p-dcust" data-r="${r.id}">Customise</button></div></div>
      ${[['Lunch', p.l, p.li], ['Dinner', p.dn, p.di], ['Snack', p.sn, p.si]].map(([n, v, ph]) => `<div class="p-dmeal p-tilt">${imgTag(imgBy(ph[0], ph[1]), '')}<span><small>${n}</small><b>${esc(v)}</b></span></div>`).join('')}`;
    plan.querySelector('.p-dayview').classList.remove('p-pop'); void plan.offsetWidth; plan.querySelector('.p-dayview').classList.add('p-pop');
  };
  plan.querySelector('.p-days').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; plan.querySelectorAll('.p-days button').forEach(x => x.classList.toggle('on', x === b)); paintDay(+b.dataset.d); });
  plan.addEventListener('click', e => { const c = e.target.closest('.p-dcust'); if (c) rec.querySelector(`.p-custom[data-r="${c.dataset.r}"]`).click(); });
  paintDay(di);
}

/* ---- Fitness: before/after + focus + programmes + exercise library + 1RM ---- */
function toolFitness(el, pd, offs) {
  const T = pd.tool, box = el.querySelector('#p-tool');
  const pairs = (D().imgs.before_after_pairs || []);
  box.innerHTML = `<div class="wrap">${head('How to change your body', 'Before. After.', 'Built, not bought.', 'Drag the handle. Twelve weeks, no magic.')}
    <div class="p-fitgrid">
      <div class="p-ba rv"><div class="p-bastage" style="--x:50%">
        <div class="p-bimg p-after">${imgTag(pairs[0] ? 'assets/' + pairs[0][1] : '', '', 'After')}<span class="p-blab r">After · week 12</span></div>
        <div class="p-bimg p-before">${imgTag(pairs[0] ? 'assets/' + pairs[0][0] : '', '', 'Before')}<span class="p-blab">Before · week 0</span></div>
        <div class="p-bhandle"><i>${ICON.arrowL}${ICON.arrowR}</i></div>
        <input type="range" min="0" max="100" value="50" class="p-brange" aria-label="Drag to compare before and after"></div>
        <div class="p-bafoot"><small class="p-illus">Illustrative transformation</small><div class="p-bapairs">${pairs.map((_, i) => `<button class="chip ${i ? '' : 'on'}" data-pair="${i}">Story ${i + 1}</button>`).join('')}</div></div></div>
      <div class="p-focus">${T.focus.map(([n, s, big, small], i) => `<div class="p-fc rv p-tilt" style="transition-delay:${i * 80}ms"><span class="p-fcn">${topicIcon(n, 40)}</span><b class="p-fbig">${esc(big)}</b><small>${esc(small)}</small><h3>${esc(n)}</h3><p>${esc(s)}</p></div>`).join('')}</div>
    </div></div>`;
  const stage = box.querySelector('.p-bastage'), rg = box.querySelector('.p-brange');
  rg.addEventListener('input', () => stage.style.setProperty('--x', rg.value + '%'));
  box.querySelectorAll('[data-pair]').forEach(b => b.addEventListener('click', () => {
    const p = pairs[+b.dataset.pair]; box.querySelectorAll('[data-pair]').forEach(x => x.classList.toggle('on', x === b));
    stage.querySelector('.p-after img').src = 'assets/' + p[1]; stage.querySelector('.p-before img').src = 'assets/' + p[0];
    stage.querySelectorAll('img').forEach(i => i.style.visibility = '');
  }));
  /* hint animation: sweep once when visible */
  if (!P.reduced) { const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); let t0 = performance.now(); const sw = t => { const k = Math.min(1, (t - t0) / 1600), v = 50 + Math.sin(k * Math.PI * 2) * 22 * (1 - k); stage.style.setProperty('--x', v + '%'); rg.value = v; if (k < 1) requestAnimationFrame(sw); }; requestAnimationFrame(sw); }, { threshold: .6 }); io.observe(stage); offs.push(() => io.disconnect()); }

  /* programmes */
  const pr = el.querySelector('#p-progs');
  pr.innerHTML = `<div class="wrap">${head('Programmes', 'Pick your', 'programme', 'Each one is a course in the community.')}
    <div class="p-progcards">${T.programmes.map((p, i) => { const L = locate(p.course); return `<article class="p-progc rv p-tilt" style="transition-delay:${i * 80}ms">
      <div class="p-pimg">${imgTag(img('fitness', i * 2 + 1), '')}<span class="p-plvl">${esc(p.lvl)}</span>${L && L.item.access === 'free' ? '<b class="p-bd p-free">FREE</b>' : `<b class="p-bd p-inner">${ICON.lock}INNER CIRCLE</b>`}</div>
      <div class="p-pbody"><h3>${esc(p.n)}</h3><p>${esc(p.s)}</p>
      <div class="p-pnums"><span><b>${p.wk}</b>weeks</span><span><b>${p.days}</b>days/wk</span><span><b>${p.mins}</b>min</span></div>
      <details class="p-pweek"><summary>See a typical week</summary><ul>${p.week.map(w => `<li>${esc(w)}</li>`).join('')}</ul></details>
      <a class="btn" href="#watch-${p.course}">Start programme</a></div></article>`; }).join('')}</div></div>`;

  /* exercise library */
  const ex = el.querySelector('#p-ex');
  ex.innerHTML = `<div class="wrap">${head('Exercise library', 'Every lift,', 'explained', 'The one cue that matters for each lift.')}
    <div class="p-chips rv">${T.muscles.map((m, i) => `<button class="chip ${i ? '' : 'on'}" data-m="${m}">${m}</button>`).join('')}</div>
    <div class="p-exgrid rv">${T.exercises.map((x, i) => `<article class="p-exc" data-m="${x.m}"><div class="p-exn"><span class="p-exi">${topicIcon(x.m, 22)}</span><div><b>${esc(x.n)}</b><small>${esc(x.m)} · ${esc(x.eq)}</small></div></div>
      <div class="p-exs"><span><b>${esc(x.sets)}</b>sets</span><span><b>${esc(x.reps)}</b>reps</span><span><b>${esc(x.rest)}</b>rest</span></div>
      <p>${esc(x.cue)}</p><a class="p-link" href="#watch-${x.vid}">${ICON.play} Watch the form</a></article>`).join('')}</div></div>`;
  ex.querySelectorAll('.p-chips .chip').forEach(c => c.addEventListener('click', () => {
    ex.querySelectorAll('.p-chips .chip').forEach(x => x.classList.toggle('on', x === c));
    ex.querySelectorAll('.p-exc').forEach((a, i) => { a.hidden = c.dataset.m !== 'All' && a.dataset.m !== c.dataset.m; if (!a.hidden) { a.classList.remove('p-gpop'); void a.offsetWidth; a.classList.add('p-gpop'); } });
  }));

  /* 1RM + strength standards */
  const rm = el.querySelector('#p-rm'), lifts = Object.keys(T.standards);
  const st = sget('rm', { lift: 'Squat', w: 80, r: 5, bw: 82 });
  rm.innerHTML = `<div class="wrap">${head('Strength calculator', 'How strong', 'are you really?', 'Enter a recent set to estimate your one-rep max.')}
    <div class="p-rmbox rv">
      <div class="p-rmin">
        <div class="p-lifts">${lifts.map(l => `<button class="chip ${l === st.lift ? 'on' : ''}" data-l="${l}">${l}</button>`).join('')}</div>
        <label class="p-num"><span>Weight lifted</span><div><button data-adj="w" data-v="-2.5">${ICON.minus}</button><input type="number" inputmode="decimal" min="1" max="500" step="2.5" data-k="w" value="${st.w}"><em>kg</em><button data-adj="w" data-v="2.5">${ICON.plus}</button></div></label>
        <label class="p-num"><span>Reps done</span><div><button data-adj="r" data-v="-1">${ICON.minus}</button><input type="number" inputmode="numeric" min="1" max="15" step="1" data-k="r" value="${st.r}"><em>reps</em><button data-adj="r" data-v="1">${ICON.plus}</button></div></label>
        <label class="p-num"><span>Your bodyweight</span><div><button data-adj="bw" data-v="-1">${ICON.minus}</button><input type="number" inputmode="decimal" min="35" max="250" step="1" data-k="bw" value="${st.bw}"><em>kg</em><button data-adj="bw" data-v="1">${ICON.plus}</button></div></label>
      </div>
      <div class="p-rmout">
        <div class="p-rmbig"><small>Estimated 1-rep max</small><b class="p-rmv">0</b><span class="p-rmx"></span></div>
        <div class="p-std"><div class="p-stdbar"><i style="--l:0"></i><i style="--l:1"></i><i style="--l:2"></i><i style="--l:3"></i><span class="p-stdmark"><b></b></span></div>
          <div class="p-stdlab"><span>Novice</span><span>Intermediate</span><span>Advanced</span><span>Elite</span></div></div>
        <p class="p-stdtxt"></p>
        <div class="p-rmtable"></div>
      </div></div></div>`;
  const paintRM = () => {
    rm.querySelectorAll('input').forEach(i => { let v = parseFloat(i.value); if (!isFinite(v)) v = +i.min; st[i.dataset.k] = Math.min(+i.max, Math.max(+i.min, v)); });
    sset('rm', st);
    const one = st.r === 1 ? st.w : st.w * (1 + st.r / 30), ratio = one / st.bw, S = T.standards[st.lift];
    rm.querySelector('.p-rmv').textContent = fmt1(one) + ' kg';
    rm.querySelector('.p-rmx').textContent = ratio.toFixed(2) + ' × bodyweight';
    let pos = 0, lvl = 'Beginner';
    if (ratio >= S[0]) { let i = 0; while (i < 3 && ratio >= S[i + 1]) i++; const top = i < 3 ? S[i + 1] : S[3] * 1.3; pos = Math.min(4, i + (ratio - S[i]) / (top - S[i])); lvl = ['Novice', 'Intermediate', 'Advanced', 'Elite'][i]; }
    else pos = Math.max(0.02, ratio / S[0] * 0.2);
    const mk = rm.querySelector('.p-stdmark'); mk.style.left = (pos / 4 * 100) + '%'; mk.querySelector('b').textContent = lvl;
    const next = S.find(x => x > ratio);
    rm.querySelector('.p-stdtxt').innerHTML = next ? `Next level: <b>${fmt1(next * st.bw)} kg</b>. About ${Math.max(1, Math.ceil((next * st.bw - one) / 2.5))} weeks at +2.5 kg.` : 'Elite territory. Matt wants a word.';
    rm.querySelector('.p-rmtable').innerHTML = `<small>Your working weights</small><div>${[[95, 2], [90, 4], [85, 6], [80, 8], [75, 10], [70, 12]].map(([p, r]) => `<span><b>${Math.round(one * p / 100 / 2.5) * 2.5} kg</b><em>${r} reps · ${p}%</em></span>`).join('')}</div>`;
  };
  rm.addEventListener('input', e => { if (e.target.matches('input')) paintRM(); });
  rm.addEventListener('click', e => {
    const l = e.target.closest('[data-l]'), a = e.target.closest('[data-adj]');
    if (l) { st.lift = l.dataset.l; rm.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('on', x === l)); paintRM(); }
    if (a) { e.preventDefault(); const i = rm.querySelector(`input[data-k="${a.dataset.adj}"]`); i.value = Math.round((parseFloat(i.value || 0) + +a.dataset.v) * 10) / 10; paintRM(); }
  });
  paintRM();
}

/* =====================================================================================
   WATCH PAGE  #watch-<id>
   ===================================================================================== */
function watchPage(el, id) {
  const L = locate(id || ''), offs = [];
  el.classList.add('p-watch');
  if (!L) {
    el.innerHTML = `<section class="band"><div class="wrap p-nf"><h2>That video has moved</h2><p>Pick a topic and dive into the library.</p>
      <div class="p-hcta">${(D() ? D().order : []).map(k => `<a class="btn ghost" href="#${k}">${esc(D()[k].label)}</a>`).join('')}</div></div></section>`;
    return;
  }
  const { pd, item: it, idx } = L, m = media(pd, idx), acc = V() === 'B' ? pd.mood.b : pd.mood.a, free = it.access === 'free';
  el.style.setProperty('--pa', acc); el.style.setProperty('--pa2', pd.mood.a2);
  const saved = sget('saved', []).includes(it.id);
  const w = sget('watched', []).filter(x => x !== it.id); w.unshift(it.id); sset('watched', w.slice(0, 20));
  const lessons = it.type === 'course' ? it.ch : it.ch.map((c, i) => c);
  const lessonCount = it.type === 'course' ? it.lessons : it.ch.length;
  const related = pd.items.map((x, i) => [x, i]).filter(([x]) => x.id !== it.id).sort((a, b) => (b[0].type === it.type) - (a[0].type === it.type)).slice(0, 8);
  const comments = [['Aaron R.', '2 days ago', 'Watched it twice. Takeaways are on my fridge.', 24], ['Dan W.', '4 days ago', `"${it.take[0]}" - simple, but I needed to hear it today.`, 17], ['Owen S.', '1 week ago', 'Did the exercise with my brother. Proper eye-opener.', 9]];
  const lenTot = it.type === 'course' ? it.dur : it.dur;
  el.innerHTML = `
  <section class="p-wtop"><div class="wrap">
    <nav class="p-crumb"><a href="#${pd.key}">${esc(pd.label)}</a>${ICON.arrowR}<a href="#${pd.key}" data-coll="1">Library</a>${ICON.arrowR}<span>${esc(it.title)}</span></nav>
    <div class="p-wgrid">
      <div class="p-player">
        <div class="p-pbg">${imgTag(m.poster, '')}</div>
        ${m.clip ? `<video class="p-pv" src="${esc(m.clip)}" poster="${esc(m.poster)}" playsinline preload="metadata"></video>` : `<div class="p-pv p-pvph">${imgTag(m.photo, '')}</div>`}
        <button class="p-pplay" aria-label="Play preview">${ICON.play}<span>Play preview</span></button>
        <div class="p-pbar"><i></i></div>
        <span class="p-ptag">${free ? 'Free preview' : 'Inner Circle preview'} · ${esc(it.type === 'course' ? 'Lesson 1' : 'Trailer')}</span>
        <div class="p-gate" hidden><div>
          ${free ? `<span class="p-bd p-free">FREE</span><h3>Enjoyed the preview?</h3><p>Join the free community to watch all ${lessonCount} ${it.type === 'course' ? 'lessons' : 'chapters'}.</p>
          <a class="btn" href="#community">Join free to watch the full ${it.type}</a>`
          : `<span class="p-bd p-inner">${ICON.lock}INNER CIRCLE</span><h3>The rest is in the Inner Circle</h3><p>All ${lessonCount} ${it.type === 'course' ? 'lessons' : 'chapters'} plus a Certificate. ${D().offer.trial}-day free trial.</p>
          <a class="btn" href="#community-pricing">Start my free trial</a><a class="btn ghost" href="#community">Join the free community first</a>`}
          <button class="p-replay">Replay preview</button></div></div>
      </div>
      <aside class="p-winfo">
        <div class="p-wbadges">${badges(it, true)}<span class="p-wtype">${it.type === 'course' ? 'Course' : 'Video'}</span></div>
        <h1 class="p-wtitle">${esc(it.title)}</h1>
        <div class="p-wmeta"><span>${it.type === 'course' ? `${it.lessons} lessons` : 'Video'}</span><span>${esc(lenTot)}</span><span>${esc(it.level)}</span><span class="p-stars">${ICON.star}4.${8 + idx % 2} (${120 + idx * 37})</span></div>
        <p class="p-wsum">${esc(it.sum)}</p>
        <div class="p-wby">${avatar('Matt Milchard', 0)}<span><b>Matt Milchard</b><small>Entrepreneur · ${esc(pd.label)}</small></span></div>
        <div class="p-wcta">${free ? `<a class="btn" href="#community">Join free to watch the full ${it.type}</a>` : `<a class="btn" href="#community-pricing">Join the Inner Circle</a><a class="btn ghost" href="#community">Join free first</a>`}</div>
        <div class="p-wact"><button class="chip p-save2 ${saved ? 'on' : ''}">${ICON.heart}<span>${saved ? 'Saved' : 'Save to my list'}</span></button><button class="chip p-share2">Share</button></div>
        <small class="p-ghl">Inside the community: ${it.type === 'course' ? 'Learning tab · progress tracking · Assessment · Certificate' : `${esc(pd.label.split(' ')[0])} channel · comments · likes`}</small>
      </aside>
    </div></div></section>
  <section class="p-band p-wbody"><div class="wrap p-wcols">
    <div>
      <div class="p-tabs" role="tablist"><button class="on" data-t="lessons">${it.type === 'course' ? 'Lessons' : 'Chapters'}</button><button data-t="notes">Lesson notes</button><button data-t="take">Key takeaways</button></div>
      <div class="p-tpane" data-p="lessons"><ol class="p-lessons">${lessons.map((t, i) => { const open = i < (it.type === 'course' ? 1 : 2); return `<li class="${open ? 'open' : 'locked'}"><span class="p-ln">${open ? ICON.play : ICON.lock}</span><span><b>${esc(t)}</b><small>${it.type === 'course' ? `Lesson ${i + 1} · ${6 + (i * 7 + idx) % 12} min` : `${String(i * 2 + (idx % 3)).padStart(2, '0')}:${String((i * 17 + 5) % 60).padStart(2, '0')}`}</small></span><em>${open ? (i ? 'Preview' : 'Playing') : free ? 'Free with account' : 'Inner Circle'}</em></li>`; }).join('')}
        ${it.type === 'course' && it.lessons > lessons.length ? `<li class="locked p-more"><span class="p-ln">+${it.lessons - lessons.length}</span><span><b>More lessons, Assessment and Certificate</b><small>A new lesson opens every 3 days</small></span></li>` : ''}
        ${it.type === 'course' ? `<li class="locked"><span class="p-ln">★</span><span><b>Assessment + Certificate</b><small>Pass the quiz, get your Certificate and Badge</small></span><em>On completion</em></li>` : ''}</ol></div>
      <div class="p-tpane" data-p="notes" hidden><div class="p-notes"><p><b>What this is about.</b> ${esc(it.sum)}</p>
        <p><b>How to use it.</b> Watch it twice, the second time with a notebook. Act within 48 hours.</p>
        <p><b>In this ${it.type}:</b></p><ul>${it.ch.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
        <p><b>Your homework.</b> Do one takeaway today. Post how it went in the ${esc(pd.label.split(' ')[0])} channel.</p></div></div>
      <div class="p-tpane" data-p="take" hidden><div class="p-takes">${it.take.map((t, i) => `<div class="p-take"><span>${i + 1}</span><b>${esc(t)}</b></div>`).join('')}</div></div>
      <div class="p-comments"><h3>Comments <span>${comments.length + 28}</span></h3>
        <form class="p-cform">${avatar('You', 3)}<input placeholder="Join the community to comment" aria-label="Comment"><button class="btn">Post</button></form>
        ${comments.map(([n, t, c, l], i) => `<div class="p-cm">${avatar(n, i + 1)}<div><b>${esc(n)} <small>${t} · Level ${3 + i}</small></b><p>${esc(c)}</p><span class="p-cmact"><button class="p-like" data-n="${l}">${ICON.heart}<i>${l}</i></button><span>Reply</span></span></div></div>`).join('')}
      </div>
    </div>
    <aside class="p-wside">
      <div class="p-upbox"><span class="p-ptag">${esc(D().offer.paidName)}</span><h3>Get every ${esc(pd.label)} course</h3>
        <ul><li>${ICON.check}All ${pd.items.length} sessions in this library</li><li>${ICON.check}Weekly live calls with Matt</li><li>${ICON.check}Certificates and Badges</li></ul>
        <div class="p-price"><b>${P.money(D().offer.monthly)}</b><small>/ month · ${D().offer.trial}-day free trial</small></div><a class="btn" href="#community-pricing">Start free trial</a></div>
      <div class="p-uplist"><h4>Up next</h4>${related.slice(0, 4).map(([x, i]) => `<a class="p-upn" href="#watch-${x.id}">${imgTag(media(pd, i).poster, '')}<span><b>${esc(x.title)}</b><small>${metaLine(x)}</small></span></a>`).join('')}</div>
    </aside>
  </div></section>
  <section class="p-band p-related"><div class="wrap"><div class="p-railbox"><div class="p-railhead"><div><h3>More from ${esc(pd.label)} <span>${related.length}</span></h3><small>Keep the momentum going</small></div>
    </div>
    <div class="rail p-rail">${related.map(([x, i]) => card(pd, x, i, 'p-tilt')).join('')}</div>${PROG}</div></div></section>
  ${joinHTML(pd)}`;

  const v = el.querySelector('video.p-pv'), pl = el.querySelector('.p-pplay'), gate = el.querySelector('.p-gate'), bar = el.querySelector('.p-pbar i'), player = el.querySelector('.p-player');
  if (v) {
    const start = () => { gate.hidden = true; player.classList.add('playing'); v.muted = false; const p = v.play(); if (p && p.catch) p.catch(() => { v.muted = true; v.play().catch(() => {}); }); };
    pl.addEventListener('click', start);
    v.addEventListener('click', () => { if (v.paused) start(); else { v.pause(); player.classList.remove('playing'); } });
    v.addEventListener('timeupdate', () => { if (v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%'; });
    v.addEventListener('ended', () => { player.classList.remove('playing'); gate.hidden = false; gate.classList.remove('p-pop'); void gate.offsetWidth; gate.classList.add('p-pop'); });
    el.querySelector('.p-replay').addEventListener('click', () => { v.currentTime = 0; start(); });
    offs.push(() => { v.pause(); v.removeAttribute('src'); v.load(); });
  } else pl.addEventListener('click', () => { gate.hidden = false; });
  const tabs = el.querySelectorAll('.p-wbody .p-tabs button');
  tabs.forEach(b => b.addEventListener('click', () => { tabs.forEach(x => x.classList.toggle('on', x === b)); el.querySelectorAll('.p-wbody .p-tpane').forEach(p => { p.hidden = p.dataset.p !== b.dataset.t; if (!p.hidden) { p.classList.remove('p-pop'); void p.offsetWidth; p.classList.add('p-pop'); } }); }));
  el.querySelector('.p-lessons').addEventListener('click', e => { const li = e.target.closest('li'); if (!li) return; if (li.classList.contains('open')) { if (v) { v.currentTime = 0; pl.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); } } else { P.toast(free ? 'Join the free community to watch every lesson' : 'Inner Circle lesson: start your 7-day free trial', '🔒'); } });
  el.querySelector('.p-save2').addEventListener('click', e => { let s = sget('saved', []); const on = !s.includes(it.id); s = on ? [...s, it.id] : s.filter(x => x !== it.id); sset('saved', s); e.currentTarget.classList.toggle('on', on); e.currentTarget.querySelector('span').textContent = on ? 'Saved' : 'Save to my list'; P.toast(on ? 'Saved to your list' : 'Removed from your list', on ? '♥' : '✓'); });
  el.querySelector('.p-share2').addEventListener('click', () => P.toast('Link ready to share with a mate', '↗'));
  el.querySelector('.p-cform').addEventListener('submit', e => { e.preventDefault(); P.toast('Join the free community to post comments', '💬'); });
  el.querySelectorAll('.p-like').forEach(b => b.addEventListener('click', () => { const on = b.classList.toggle('on'); b.querySelector('i').textContent = +b.dataset.n + (on ? 1 : 0); }));
  railProgress(el, offs);
  el.querySelector('[data-coll]').addEventListener('click', e => { e.preventDefault(); P.go(pd.key); setTimeout(() => { const c = document.getElementById('p-coll'); if (c) window.scrollTo({ top: c.getBoundingClientRect().top + scrollY - 120 }); }, 60); });
  wireJoin(el); wirePreviews(el, offs); wireTilt(el, offs);
  requestAnimationFrame(() => P.reveal(el));
  return () => offs.forEach(f => { try { f(); } catch {} });
}

['business', 'confidence', 'health', 'fitness'].forEach(k => P.route(k, pillarPage(k)));
P.route('watch-*', watchPage);
})();
