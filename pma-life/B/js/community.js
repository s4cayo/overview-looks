/* PMA Life demo - COMMUNITY section (routes: community, community-pricing, community-app, community-*).
   Mirrors GoHighLevel "Communities": Groups (free + Paid Group), Channels, Posts (comments, likes, polls), Chats (1:1),
   Learning (courses, progress, Assessments, Assignments, drip, Certificates), Events (RSVP, Live Room), Members,
   Leaderboard (Levels 1-9, 1 point per like received), About, Pricing Plans. Same file in A and B; CSS does the design. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const E = s => PMA.esc(s);
const D = () => (window.PMA_DATA && window.PMA_DATA.community) || {};
const S = { get: (k, d) => PMA.store.get('c.' + k, d), set: (k, v) => PMA.store.set('c.' + k, v) };
const live = { arrived: [], idx: 0, bonus: {}, notes: 3, unread: {}, shellSeen: false };
const fmt = n => Number(n).toLocaleString('en-US');

/* ---------- icons ---------- */
const IC = {
  lv0: 'M12 20c-3 0-5-2-5-5 0-4 5-8 5-8s5 4 5 8c0 3-2 5-5 5z', lv1: 'M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-4 3-6 7-6 0 4-3 6-7 6',
  lv2: 'M12 21V9M12 13c-3 0-6-2-6-6 3 0 6 2 6 6zM12 9c0-3 2-6 6-6 0 3-2 6-6 6M8 21h8', lv3: 'M12 3v10M12 13l-5 8M12 13l5 8M12 13v8M7 7c2 0 5 2 5 6 0-4 3-6 5-6',
  lv4: 'M12 21V8M12 13l-5-4M12 11l5-4M7 9l-2-3M17 7l2-3M12 8l-1-4', lv5: 'M12 2l6 9h-3l4 6H5l4-6H6zM12 17v5',
  lv6: 'M12 21v-6M7 15a5 5 0 01-1-9 5 5 0 019-2 5 5 0 014 8 4 4 0 01-5 3z', lv7: 'M12 2l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 16.9l-5.9 3.3 1.3-6.6L2.5 9l6.6-.8z',
  lv8: 'M3 8l4 4 5-7 5 7 4-4-2 11H5z',
  like: 'M7 10v11H3V10zM7 10l4-8c1.7 0 3 1.3 3 3v4h5.5a2 2 0 012 2.3l-1.4 8A2 2 0 0118.1 21H7',
  cm: 'M21 12a8 8 0 01-11.6 7.1L4 21l1.4-4.6A8 8 0 1121 12z',
  lock: 'M6 11h12v10H6zM8 11V8a4 4 0 018 0v3',
  chat: 'M4 5h16v11H9l-5 4z',
  bell: 'M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 20a2 2 0 004 0',
  home: 'M3 11l9-7 9 7v9h-6v-6H9v6H3z',
  book: 'M4 19V5a2 2 0 012-2h14v14H6a2 2 0 00-2 2zm0 0a2 2 0 002 2h14',
  cal: 'M4 6h16v15H4zM4 10h16M9 3v5M15 3v5',
  trophy: 'M8 4h8v5a4 4 0 01-8 0zM8 6H4a4 4 0 004 4M16 6h4a4 4 0 01-4 4M12 13v4M8 21h8M9 17h6',
  users: 'M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 3-5 6-5s4 2 4 5',
  info: 'M12 22a10 10 0 110-20 10 10 0 010 20zM12 11v6M12 7.5v.5',
  send: 'M4 12l16-8-6 16-2-6z',
  mic: 'M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3',
  play: 'M7 4l13 8-13 8z', pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
  check: 'M4 12l5 5L20 6', chev: 'M6 9l6 6 6-6', back: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
  img: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6',
  poll: 'M5 20V10M12 20V4M19 20v-7', smile: 'M12 22a10 10 0 110-20 10 10 0 010 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',
  pin: 'M9 3h6l-1 6 4 4H6l4-4zM12 13v8', plus: 'M12 5v14M5 12h14', upload: 'M12 16V4M6 10l6-6 6 6M4 20h16',
  phone: 'M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2', star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  search: 'M11 18a7 7 0 110-14 7 7 0 010 14zM21 21l-5-5', gift: 'M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C9 9 7 4 9.5 4S12 9 12 9zm0 0c3 0 5-5 2.5-5S12 9 12 9',
  live: 'M2 12a10 10 0 0120 0M6 12a6 6 0 0112 0M12 12h.01', clock: 'M12 22a10 10 0 110-20 10 10 0 010 20zM12 7v5l3 2', file: 'M6 2h9l5 5v15H6zM14 2v6h6',
  shield: 'M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z', target: 'M12 22a10 10 0 110-20 10 10 0 010 20zM12 17a5 5 0 110-10 5 5 0 010 10zM12 12h.01'
};
const FILL = { play: 1, pause: 1, star: 1 };
const ic = (n, s = 20) => `<svg class="c-ic${FILL[n] ? ' f' : ''}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* ---------- people ---------- */
const me = () => S.get('me', null);
const meName = () => (me() && me().name) || 'You';
const myPts = () => (D().me ? D().me.points : 14) + S.get('pts', 0);
const lvlIdx = p => { const L = D().levelPts || [0]; let i = 0; while (i < L.length - 1 && p >= L[i + 1]) i++; return i; };
const myLevel = () => lvlIdx(myPts());
const lvlName = i => (D().levels || [])[i] || '';
function mem(id) {
  if (id === 'me') return { id: 'me', n: meName(), lvl: myLevel() + 1, me: true, on: true, p: me() ? [me().pillar] : [], bio: 'That is you. Welcome in.', joined: 'Today', pts: myPts() };
  return (D().members || []).find(m => m.id === id) || { id, n: 'Member', lvl: 1, p: [] };
}
const initials = n => (String(n).replace(/[^A-Za-z ]/g, '').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('') || 'Y').toUpperCase();
const hash = s => Math.abs([...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7));
function av(m, cls = '') {
  const photo = m.id === 'matt' ? D().mattPhoto : m.ph;
  return `<span class="c-av ${m.admin ? 'adm' : ''} ${m.me ? 'me' : ''} ${cls}" style="--hu:${hash(m.n) % 360}" aria-hidden="true">${photo ? `<img src="assets/${photo}" alt="">` : E(initials(m.n))}${m.lvl ? `<b class="c-lvb">${m.lvl}</b>` : ''}</span>`;
}
const stack = (ids, n = 4) => `<span class="c-stack">${ids.slice(0, n).map(i => av({ ...mem(i), lvl: 0, on: false }, 'xs')).join('')}</span>`;

/* ---------- misc helpers ---------- */
const ago = m => m < 1 ? 'just now' : m < 60 ? Math.round(m) + 'm' : m < 1440 ? Math.floor(m / 60) + 'h' : Math.floor(m / 1440) + 'd';
const age = p => p.ts ? (Date.now() - p.ts) / 60000 : p.t;
const im = k => (D().img || {})[k];
const appCov = () => im('appCover') || im('cover');
const chan = id => [...(D().channels || []), ...(D().premium || [])].find(c => c.id === id) || { id, name: id, icon: '#' };
const clip = i => { if (typeof i === 'string') return i; const c = D().clips || []; return c.length ? c[((i % c.length) + c.length) % c.length] : null; };
const broll = (k, f) => (D().broll || {})[k] || f;
function video(i, cls = '', auto = false) {
  const c = clip(i);
  if (!c) return `<div class="c-vid c-vph ${cls}"><span class="c-play">${ic('play', 28)}</span></div>`;
  return `<div class="c-vid ${cls}" style="--poster:url('${new URL('assets/video/' + c + '.jpg', location.href).href}')"><video src="assets/video/${c}.mp4" poster="assets/video/${c}.jpg" ${auto ? 'autoplay muted loop' : 'controls'} playsinline preload="${auto ? 'auto' : 'none'}"></video></div>`;
}
const inner = () => !!S.get('inner', false);
const timers = new Set();
const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
const clearTimers = () => { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers.clear(); };
function confetti(n = 70) {
  if (PMA.reduced) return;
  const w = document.createElement('div'); w.className = 'c-conf';
  const cols = ['#3CF04A', '#A6F23A', '#e9c46a', '#ffffff', '#19c24a'];
  for (let i = 0; i < n; i++) { const s = document.createElement('i'); s.style.cssText = `--x:${Math.random() * 100}vw;--r:${Math.random() * 900 - 450}deg;--t:${(1.1 + Math.random() * 1.4).toFixed(2)}s;--dl:${(Math.random() * .35).toFixed(2)}s;--c:${cols[i % cols.length]};--dx:${Math.round(Math.random() * 160 - 80)}px`; w.appendChild(s); }
  document.body.appendChild(w); setTimeout(() => w.remove(), 3200);
}
function countUp(node, to, ms = 1400) {
  if (PMA.reduced) { node.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / ms); node.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1 && node.isConnected) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
/* brand badge: the light circle badge on dark themes, the plain logo (in a white circle) on light themes */
const LIGHT = () => ['B', 'F'].includes(document.body.dataset.variant);
const groupLogo = (cls = '') => `<span class="c-glogo ${cls}"><img src="assets/brand/${LIGHT() ? 'logo.png' : 'logo-badge.png'}" alt="PMA Life"></span>`;

/* ===================================================================== JOIN MODAL */
function openJoin(after = 'community-app') {
  if (me()) { PMA.closeModal(); PMA.go(after); return; }
  const d = D();
  const box = PMA.modal(`<div class="c-join" data-step="1">
    <div class="c-jhead">${groupLogo('lg')}<h2>Join <span class="acc">PMA Life</span> Community</h2>
      <p>Free group · ${fmt(d.memberCount)} members · takes 10 seconds</p><div class="c-steps"><i class="on"></i><i></i><i></i></div></div>
    <div class="c-jslides">
      <form class="c-jf c-j1" novalidate>
        <label class="c-fl"><span>First name</span><input name="name" required autocomplete="given-name" placeholder="e.g. Sam"></label>
        <label class="c-fl"><span>Email</span><input name="email" type="email" required autocomplete="email" placeholder="you@email.com"></label>
        <p class="c-ferr" hidden>Add your name and a valid email.</p>
        <button class="btn c-wide">Continue ${ic('right', 18)}</button>
        <small class="c-fine">${ic('shield', 14)} We email your Client Portal login. No spam, leave any time.</small>
      </form>
      <form class="c-jf c-j2">
        <h3>What are you here for?</h3><p>We tailor your feed. Every Channel stays open.</p>
        <div class="c-pgrid">${d.pillars.map((p, i) => `<label class="c-pcard"><input type="radio" name="pillar" value="${p.id}" ${i === 0 ? 'checked' : ''}><span class="c-pi">${p.icon}</span><b>${E(p.name)}</b><small>${E(p.line)}</small><i class="c-tick">${ic('check', 14)}</i></label>`).join('')}</div>
        <button class="btn c-wide">Join free</button>
      </form>
      <div class="c-j3">
        <div class="c-okring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
        <h2 class="c-okt">You are in, <span class="acc" data-nm></span>.</h2>
        <p>Your first three steps:</p>
        <ol class="c-next"><li><b>👋</b> Introduce yourself in the Channel</li><li><b>🌱</b> Start Day 1 of The PMA Reset in Learning</li><li><b>📅</b> RSVP to Monday Mindset Live</li></ol>
        <button class="btn c-wide" data-go>Enter the community ${ic('right', 18)}</button>
      </div>
    </div></div>`, 'c-jmodal');
  const root = $('.c-join', box), dots = $$('.c-steps i', box);
  box.addEventListener('scroll', e => { if (e.target.scrollLeft) e.target.scrollLeft = 0; }, true);
  const step = n => { root.dataset.step = n; dots.forEach((d, i) => d.classList.toggle('on', i < n)); };
  let data = {};
  $('.c-j1', box).addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, name = f.name.value.trim(), email = f.email.value.trim();
    const ok = name && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    $('.c-ferr', f).hidden = ok; if (!ok) { f.classList.remove('c-shake'); void f.offsetWidth; f.classList.add('c-shake'); return; }
    data = { name: name.split(' ')[0].slice(0, 18), email }; step(2);
  });
  $('.c-j2', box).addEventListener('submit', e => {
    e.preventDefault(); data.pillar = e.target.pillar.value; data.ts = Date.now();
    const btn = $('button', e.target); btn.classList.add('c-busy'); btn.textContent = 'Joining…';
    setTimeout(() => { S.set('me', data); $('[data-nm]', box).textContent = data.name; step(3); confetti(); }, 650);
  });
  $('[data-go]', box).onclick = () => { PMA.closeModal(); PMA.go(after); };
  setTimeout(() => { const i = $('input[name=name]', box); if (i && matchMedia('(min-width:700px)').matches) i.focus(); }, 300);
}

/* ===================================================================== LANDING */
function landing(el) {
  const d = D(), joined = !!me();
  const ids = d.members.map(m => m.id);
  const peek = ['p-omar', 'p-karim', 'p-james'].map(id => d.posts.find(p => p.id === id)).filter(Boolean);
  const feats = [
    ['💬', 'A Channel for every topic', 'Post, comment, like and vote.', 'wide'],
    ['🎓', 'Learning', 'Start The PMA Reset free. Lessons, progress, a Certificate.', ''],
    ['📅', 'Events', 'Monday Mindset Live, Q&As and cook-alongs.', ''],
    ['🏆', 'Leaderboard', '1 point per like. 9 Levels to Bonsai Master.', ''],
    ['✉️', 'Chats', '1:1 messages and voice notes.', '']
  ];
  el.innerHTML = `
  <section class="c-hero">
    <div class="c-hbg" aria-hidden="true">${im('cover') ? `<img src="assets/${im('cover')}" alt="">` : ''}<i class="c-orb o1"></i><i class="c-orb o2"></i><i class="c-gridfx"></i></div>
    <div class="c-hin">
      <div class="c-hcopy">
        <span class="kicker">Free group · PMA Life Community</span>
        <h1>Grow with people who <span class="acc">show up.</span></h1>
        <p class="c-lead">A free community for people building a better business, a stronger body and a calmer mind.</p>
        <div class="c-ctas"><button class="btn c-bigbtn" data-act="join">${joined ? 'Open the community' : 'Join free'} ${ic('right', 18)}</button><a class="btn ghost" href="#community-pricing">See PMA Inner Circle</a></div>
        <div class="c-social">${stack(ids.slice(2), 5)}<div><b><span data-count="${d.memberCount}">0</span> members</b><small>${d.online} online now</small></div></div>
      </div>
      <div class="c-device" aria-label="Preview of the community feed">
        <span class="c-sticker s1">FREE</span><span class="c-sticker s2">🔥 New posts daily</span>
        <div class="c-dscreen">
          <div class="c-dbar">${groupLogo('sm')}<b>PMA Life Community</b><span class="c-dlive">Live</span></div>
          <div class="c-dchips">${d.channels.slice(1, 7).map((c, i) => `<span class="${i === 0 ? 'on' : ''}">${c.icon} ${E(c.name)}</span>`).join('')}</div>
          <div class="c-dfeed" id="c-dfeed">${d.posts.slice(1, 5).map(miniPost).join('')}</div>
        </div>
      </div>
    </div>
  </section>
  <section class="band c-sec"><div class="wrap">
    <div class="c-shead rv"><span class="kicker">What you get, free</span><h2>Everything in one <span class="acc">place.</span></h2><p>One group, clear Channels, courses and live calls. No noise.</p></div>
    <div class="c-bento">${feats.map((f, i) => `<article class="c-feat ${f[3]} rv" style="transition-delay:${i * 70}ms"><span class="c-fi">${f[0]}</span><h3>${f[1]}</h3><p>${f[2]}</p>${f[3] === 'wide' ? `<div class="c-fchips">${d.channels.map(c => `<span>${c.icon} ${E(c.name)}</span>`).join('')}<span class="lk">🔒 Inner Circle Hot Seats</span></div>` : ''}</article>`).join('')}</div>
  </div></section>
  <section class="band c-sec c-peek"><div class="wrap c-peekw">
    <div class="c-shead rv"><span class="kicker">Inside right now</span><h2>Real talk. Real <span class="acc">wins.</span></h2><p>A taste of today's feed. Join free to read the rest.</p>
      <a class="btn ghost" href="#community-app">Peek inside the app ${ic('right', 18)}</a></div>
    <div class="c-peekfeed rv">${peek.map(p => `<div class="c-peekcard">${postHead(p)}<h3>${E(p.title)}</h3><p>${E(p.body.slice(0, 150))}…</p><div class="c-peekact"><span>${ic('like', 16)} ${p.likes}</span><span>${ic('cm', 16)} ${p.comments.length}</span></div></div>`).join('')}
      <div class="c-gate"><button class="btn" data-act="join">${joined ? 'Open the community' : 'Join free to read the rest'}</button></div></div>
  </div></section>
  <section class="band c-sec c-lvls"><div class="wrap">
    <div class="c-shead rv"><span class="kicker">Leaderboard</span><h2>Grow from Seedling to <span class="acc">Bonsai Master.</span></h2><p>1 point per like. Some courses unlock at Level 3.</p></div>
    <div class="c-ladder rv">${d.levels.map((l, i) => `<div class="c-rung" style="--i:${i}"><b>${ic('lv' + i, 18)}</b><span>${E(l)}</span>${i === 2 ? '<em>Unlocks Business Mindset</em>' : ''}</div>`).join('')}</div>
  </div></section>
  <section class="band c-sec"><div class="wrap c-upg rv">
    <div><span class="kicker">Ready for more?</span><h2>PMA <span class="acc">Inner Circle</span></h2><p>Every course, weekly hot seats with Matt and the replay library. ${d.plans.inner.trial}-day free trial.</p>
      <a class="btn" href="#community-pricing">See Pricing Plans ${ic('right', 18)}</a></div>
    <ul class="c-upl">${d.plans.inner.items.slice(1, 6).map(t => `<li>${ic('check', 18)}${E(t)}</li>`).join('')}</ul>
  </div></section>
  <section class="band c-sec"><div class="wrap c-faqw">
    <div class="c-shead rv"><span class="kicker">Questions</span><h2>Good to <span class="acc">know.</span></h2></div>
    <div class="c-faq rv">${d.faq.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${E(q)}${ic('plus', 18)}</summary><p>${E(a)}</p></details>`).join('')}</div>
  </div></section>
  <section class="band c-final"><div class="wrap rv">
    ${groupLogo('xl')}<h2>Your seat is <span class="acc">saved.</span></h2><p>Join ${fmt(d.memberCount)} people building a life on a Positive Mental Attitude.</p>
    <button class="btn c-bigbtn" data-act="join">${joined ? 'Open the community' : 'Join free'} ${ic('right', 18)}</button>
  </div></section>`;
  el.addEventListener('click', e => { if (e.target.closest('[data-act=join]')) openJoin(); });
  const cnt = $('[data-count]', el); const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { countUp(cnt, +cnt.dataset.count); io.disconnect(); } }); io.observe(cnt);
  // live mini feed in the device
  let k = 0; const pool = [...d.livePool];
  const iv = setInterval(() => {
    const f = $('#c-dfeed', el); if (!f) return;
    const p = pool[k++ % pool.length]; f.insertAdjacentHTML('afterbegin', miniPost({ ...p, t: 0, likes: 1 + (k * 7) % 20, fresh: 1 }));
    while (f.children.length > 4) f.lastElementChild.remove();
  }, PMA.reduced ? 8000 : 3600);
  return () => { clearInterval(iv); io.disconnect(); };
}
function miniPost(p) {
  const a = mem(p.a), c = chan(p.ch);
  return `<div class="c-mini ${p.fresh ? 'c-new' : ''}">${av(a, 'sm')}<div><small><b>${E(a.n)}</b> · ${c.icon} ${E(c.name)} · ${ago(p.t || 0)}</small><p>${E(p.title)}</p><span>${ic('like', 13)} ${p.likes} · ${ic('cm', 13)} ${(p.comments || []).length || 2}</span></div></div>`;
}
function postHead(p) {
  const a = mem(p.a), c = chan(p.ch);
  return `<header class="c-ph">${av(a)}<div class="c-pwho"><b>${E(a.n)}${a.admin ? `<em class="c-role">${E(a.role || 'Admin')}</em>` : ''}</b><small>${ago(age(p))} · <a href="#community-ch-${c.id}">${c.icon} ${E(c.name)}</a></small></div></header>`;
}

/* ===================================================================== PRICING */
function pricing(el) {
  const d = D(), P = d.plans, yr = { v: S.get('bill', 'monthly') === 'yearly' };
  el.innerHTML = `
  <section class="c-prhero"><div class="c-hbg" aria-hidden="true"><i class="c-orb o1"></i><i class="c-orb o2"></i></div><div class="wrap">
    <a class="c-crumb" href="#community">${ic('back', 16)} PMA Life Community</a>
    <span class="kicker">Pricing Plans</span><h1>Start free. Go <span class="acc">deeper</span> when ready.</h1>
    <p class="c-lead">Free forever, or every course and weekly coaching in the Inner Circle.</p>
    <div class="c-bill" role="group" aria-label="Billing"><button data-b="monthly" class="${yr.v ? '' : 'on'}">Monthly</button><button data-b="yearly" class="${yr.v ? 'on' : ''}">Yearly <em>2 months free</em></button><i class="c-billk"></i></div>
  </div></section>
  <section class="band c-plans"><div class="wrap c-pgrid2">
    <article class="c-plan rv"><header><span class="c-ptag">Free group</span><h2>${E(P.free.name)}</h2><div class="c-price"><b>£0</b><small>free forever</small></div></header>
      <ul>${P.free.items.map(t => `<li>${ic('check', 18)}${E(t)}</li>`).join('')}</ul>
      <button class="btn ghost c-wide" data-act="join">${me() ? 'You are a member · Open' : 'Join free'}</button></article>
    <article class="c-plan pro rv"><span class="c-ribbon">Most popular</span><header><span class="c-ptag">Paid Group · ${P.inner.trial}-day free trial</span><h2>${E(P.inner.name)}</h2>
      <div class="c-price"><b data-price></b><small data-per></small></div><p class="c-save" data-save></p></header>
      <ul>${P.inner.items.map(t => `<li>${ic('check', 18)}${E(t)}</li>`).join('')}</ul>
      <button class="btn c-wide" data-act="checkout">${inner() ? 'You are in the Inner Circle' : `Start ${P.inner.trial}-day free trial`}</button>
      <small class="c-fine">Cancel any time. £ / $ available.</small></article>
  </div>
  <div class="wrap c-cmp rv"><h3>Compare the groups</h3>
    <div class="c-table" role="table">${[['', 'Free', 'Inner Circle'], ['Channels: posts, comments, likes, polls', 1, 1], ['Chats (1:1 messages)', 1, 1], ['Leaderboard & Levels 1-9', 1, 1], ['The PMA Reset + Smoothie & Fuel Guide', 1, 1], ['Monday Mindset Live (Live Room)', 1, 1], ['Business Mindset Masterclass', 'Level 3', 1], ['Confidence Blueprint', 0, 1], ['Strong at Any Age', 'Buy Now', 1], ['Premium Channels: Hot Seats, Pods', 0, 1], ['Weekly hot seat coaching with Matt', 0, 1], ['Certificates & Badges', 1, 1]].map((r, i) => `<div class="c-tr ${i ? '' : 'h'}" role="row">${r.map((c, j) => `<span role="${i ? 'cell' : 'columnheader'}">${c === 1 ? `<i class="c-yes">${ic('check', 16)}</i>` : c === 0 ? '<i class="c-no">-</i>' : E(c)}</span>`).join('')}</div>`).join('')}</div></div></section>`;
  const paint = () => {
    const y = yr.v; $('[data-price]', el).textContent = PMA.money(y ? P.inner.yearly : P.inner.monthly);
    $('[data-per]', el).textContent = y ? '/ year' : '/ month';
    $('[data-save]', el).textContent = y ? `That is ${PMA.money(P.inner.yearly / 12)} a month. You save ${PMA.money(P.inner.monthly * 12 - P.inner.yearly)}.` : `Or ${PMA.money(P.inner.yearly)} a year, 2 months free.`;
    $$('.c-bill button', el).forEach(b => b.classList.toggle('on', (b.dataset.b === 'yearly') === y));
    $('.c-bill', el).classList.toggle('y', y);
  };
  paint();
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-b]'); if (b) { yr.v = b.dataset.b === 'yearly'; S.set('bill', b.dataset.b); paint(); const pr = $('[data-price]', el); pr.classList.remove('c-flip'); void pr.offsetWidth; pr.classList.add('c-flip'); }
    if (e.target.closest('[data-act=join]')) openJoin();
    if (e.target.closest('[data-act=checkout]')) inner() ? PMA.go('community-ch-hotseats') : checkout(yr.v);
  });
}
function checkout(yearly) {
  const P = D().plans.inner, price = yearly ? P.yearly : P.monthly;
  const start = new Date(Date.now() + P.trial * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const m = me() || {};
  const box = PMA.modal(`<div class="c-co">
    <div class="c-cohead">${groupLogo('lg')}<div><small>Checkout · Paid Group</small><h2>PMA Inner Circle</h2></div></div>
    <div class="c-cosum"><div><span>${yearly ? 'Yearly plan' : 'Monthly plan'}</span><b>${PMA.money(price)}${yearly ? '/yr' : '/mo'}</b></div>
      <div><span>${P.trial}-day free trial</span><b class="c-g">- ${PMA.money(price)}</b></div>
      <div class="tot"><span>Due today</span><b>£0</b></div><small>Then ${PMA.money(price)} ${yearly ? 'a year' : 'a month'} from ${start}. Cancel any time.</small></div>
    <form class="c-coform">
      <label class="c-fl"><span>Name</span><input required name="n" value="${E(m.name || '')}" placeholder="Your name"></label>
      <label class="c-fl"><span>Email</span><input required type="email" name="e" value="${E(m.email || '')}" placeholder="you@email.com"></label>
      <label class="c-fl"><span>Card (nothing is charged)</span><input inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="off"></label>
      <div class="c-row2"><label class="c-fl"><span>Expiry</span><input placeholder="12 / 28" autocomplete="off"></label><label class="c-fl"><span>CVC</span><input placeholder="123" autocomplete="off"></label></div>
      <button class="btn c-wide">Start free trial</button>
      <small class="c-fine">${ic('shield', 14)} Secure checkout. No payment is taken here.</small>
    </form>
    <div class="c-codone"><div class="c-okring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div><h2>Welcome to the <span class="acc">Inner Circle.</span></h2>
      <p>Your trial is live. Premium Channels, every course and the hot seats are now unlocked.</p><button class="btn c-wide" data-go>Open Inner Circle Hot Seats ${ic('right', 18)}</button></div>
  </div>`, 'c-comodal');
  $('.c-coform', box).addEventListener('submit', e => {
    e.preventDefault(); const b = $('button', e.target); b.classList.add('c-busy'); b.textContent = 'Processing…';
    setTimeout(() => {
      S.set('inner', true);
      if (!me()) S.set('me', { name: (e.target.n.value || 'Member').split(' ')[0].slice(0, 18), email: e.target.e.value, pillar: 'business', ts: Date.now() });
      $('.c-co', box).classList.add('done'); confetti(90);
    }, 1100);
  });
  $('[data-go]', box).onclick = () => { PMA.closeModal(); PMA.go('community-ch-hotseats'); };
}
function upgradeModal(what = 'PMA Inner Circle') {
  const P = D().plans.inner;
  const box = PMA.modal(`<div class="c-upm">${groupLogo('lg')}<span class="c-ptag">Paid Group</span><h2>${ic('lock', 22)} ${E(what)}</h2>
    <p>Part of the PMA Inner Circle. Start a ${P.trial}-day free trial to unlock it.</p>
    <ul class="c-upl">${P.items.slice(1, 5).map(t => `<li>${ic('check', 18)}${E(t)}</li>`).join('')}</ul>
    <div class="c-upbtns"><a class="btn c-wide" href="#community-pricing">From ${PMA.money(P.monthly)}/month · see plans</a></div></div>`, 'c-upmodal');
  $('a', box).addEventListener('click', () => PMA.closeModal());
}

/* ===================================================================== APP SHELL */
const TABS = [['app', 'Community', 'home'], ['learning', 'Learning', 'book'], ['events', 'Events', 'cal'], ['members', 'Members', 'users'], ['leaderboard', 'Leaderboard', 'trophy'], ['about', 'About', 'info']];
const BTABS = [['app', 'Community', 'home'], ['learning', 'Learning', 'book'], ['events', 'Events', 'cal'], ['leaderboard', 'Ranks', 'trophy'], ['chats', 'Chats', 'chat']];
function chatUnread() { return (D().chats || []).reduce((a, c) => a + (S.get('read.' + c.id, false) ? 0 : c.unread), 0); }

function app(el, view, arg) {
  const d = D();
  document.body.classList.add('c-appmode');
  const tabOn = { feed: 'app', course: 'learning', chats: 'chats' }[view] || view;
  const first = !live.shellSeen; live.shellSeen = true;
  const cu = chatUnread();
  el.innerHTML = `<div class="c-app ${first ? 'c-first' : ''}" data-view="${view}">
    <header class="c-abar">
      <a class="c-home" href="#community" aria-label="Leave the community app">${ic('back', 20)}</a>
      <button class="c-gsw" data-act="groups" aria-haspopup="true" aria-expanded="false">${groupLogo()}<span class="c-gname"><b>${inner() && arg === 'hotseats' ? 'PMA Inner Circle' : 'PMA Life Community'}</b><small>${inner() && arg === 'hotseats' ? 'Paid Group' : 'Free group'} · ${fmt(d.memberCount)} members</small></span>${ic('chev', 16)}</button>
      <div class="c-gpop" hidden>${d.groups.map(g => `<button class="c-gitem ${g.paid ? 'paid' : 'on'}" data-act="group" data-g="${g.id}">${groupLogo(g.paid ? 'gold' : '')}<span><b>${E(g.name)}</b><small>${E(g.tag)}${g.paid ? (inner() ? ' · Unlocked' : ` · from ${PMA.money(d.plans.inner.monthly)}/mo`) : ' · Joined'}</small></span>${g.paid && !inner() ? ic('lock', 16) : ic('check', 16)}</button>`).join('')}
        <small class="c-gnote">Groups in PMA Life Communities</small></div>
      <nav class="c-tabs" aria-label="Community tabs">${TABS.map(([h, t, i]) => `<a href="#community-${h}" class="${tabOn === h ? 'on' : ''}">${ic(i, 17)}<span>${t}</span></a>`).join('')}</nav>
      <div class="c-aact">
        <button class="c-ibtn" data-act="bell" aria-label="Notifications">${ic('bell')}<i class="c-badge" data-bell>${live.notes}</i></button>
        <a class="c-ibtn" href="#community-chats" aria-label="Chats">${ic('chat')}${cu ? `<i class="c-badge">${cu}</i>` : ''}</a>
        <button class="c-meav" data-act="me" aria-label="Your profile">${av(mem('me'), 'sm')}</button>
      </div>
      <div class="c-npop" hidden></div>
    </header>
    <div class="c-body">
      <aside class="c-side">${sideHTML(view, arg)}</aside>
      <section class="c-main" id="c-main"></section>
      ${view === 'feed' ? `<aside class="c-right">${rightHTML()}</aside>` : ''}
    </div>
    <nav class="c-btabs" aria-label="App tabs">${BTABS.map(([h, t, i]) => `<a href="#community-${h}" class="${tabOn === h ? 'on' : ''}">${ic(i, 22)}<span>${t}</span>${h === 'chats' && cu ? `<i class="c-badge">${cu}</i>` : ''}</a>`).join('')}</nav>
  </div>`;
  const main = $('#c-main', el);
  const views = { feed: feedView, learning: learningView, course: courseView, events: eventsView, members: membersView, leaderboard: boardView, chats: chatsView, about: aboutView };
  const sub = (views[view] || feedView)(main, arg, el);
  PMA.reveal(main);
  const active = $('.c-tabs a.on', el); if (active && matchMedia('(max-width:1080px)').matches) active.scrollIntoView({ inline: 'center', block: 'nearest' });

  /* shell events */
  const gp = $('.c-gpop', el), np = $('.c-npop', el), gsw = $('.c-gsw', el);
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-act]'); const a = t && t.dataset.act;
    if (a !== 'groups' && !e.target.closest('.c-gpop')) { gp.hidden = true; gsw.setAttribute('aria-expanded', 'false'); }
    if (a !== 'bell' && !e.target.closest('.c-npop')) np.hidden = true;
    if (!a) return;
    if (a === 'groups') { gp.hidden = !gp.hidden; gsw.setAttribute('aria-expanded', String(!gp.hidden)); }
    if (a === 'group') { gp.hidden = true; t.dataset.g === 'inner' ? (inner() ? PMA.go('community-ch-hotseats') : upgradeModal('PMA Inner Circle')) : PMA.go('community-app'); }
    if (a === 'bell') { np.hidden = !np.hidden; live.notes = 0; const b = $('[data-bell]', el); if (b) b.remove(); np.innerHTML = notesHTML(); }
    if (a === 'me') PMA.go('community-leaderboard');
    if (a === 'upgrade') upgradeModal(t.dataset.what || 'PMA Inner Circle');
    if (a === 'join') openJoin(location.hash.slice(1));
    if (a === 'invite') PMA.toast('Invite link copied', '🔗');
    if (a === 'rsvp') rsvp(t, el);
    if (a === 'cal') PMA.toast('Added to your calendar', '📅');
  });

  /* live: new posts arrive every ~20 s */
  const tick = setInterval(() => arrive(el), PMA.reduced ? 40000 : 20000);
  const first1 = setTimeout(() => arrive(el), PMA.reduced ? 20000 : 9000);
  const likeTick = setInterval(() => {
    const posts = $$('.c-post:not(.pin)', el); if (!posts.length || document.hidden) return;
    const p = posts[Math.floor(Math.random() * Math.min(5, posts.length))]; const id = p.dataset.id;
    live.bonus[id] = (live.bonus[id] || 0) + 1; bumpCount(p);
  }, 5200);
  return () => { clearInterval(tick); clearTimeout(first1); clearInterval(likeTick); clearTimers(); document.body.classList.remove('c-appmode'); if (typeof sub === 'function') sub(); };
}
function notesHTML() {
  const rows = [['omar', 'liked your comment', '2m'], ['sarah', 'sent you a voice note in Chats', '1h'], ['matt', 'is going live Monday 7pm: Monday Mindset Live', '3h'], ['karim', 'replied to your post in Fitness', '5h']];
  return `<header><b>Notifications</b><small>All read</small></header>${rows.map(([id, t, w]) => `<div class="c-note">${av(mem(id), 'sm')}<p><b>${E(mem(id).n)}</b> ${E(t)}<small>${w}</small></p></div>`).join('')}`;
}
function sideHTML(view, arg) {
  const d = D(), cur = view === 'feed' ? (arg || 'all') : '';
  const ch = c => `<a href="#community-ch-${c.id}" class="c-chl ${cur === c.id ? 'on' : ''}"><span class="c-chi">${c.icon}</span><span class="c-chn">${E(c.name)}</span><i class="c-unr" data-u="${c.id}" ${live.unread[c.id] ? '' : 'hidden'}>${live.unread[c.id] || ''}</i></a>`;
  return `<div class="c-sblock"><div class="c-slabel">Channels</div>
      <a href="#community-app" class="c-chl ${cur === 'all' ? 'on' : ''}"><span class="c-chi">🌳</span><span class="c-chn">All posts</span></a>
      ${d.channels.map(ch).join('')}</div>
    <div class="c-sblock"><div class="c-slabel">Premium Channels ${inner() ? '' : ic('lock', 13)}</div>
      ${d.premium.map(c => `<a href="#community-ch-${c.id}" class="c-chl prem ${cur === c.id ? 'on' : ''}"><span class="c-chi">${c.icon}</span><span class="c-chn">${E(c.name)}</span>${inner() ? '' : ic('lock', 14)}</a>`).join('')}</div>
    ${inner() ? '' : `<div class="c-upcard"><span class="c-ptag">Paid Group</span><b>Unlock the PMA Inner Circle</b><small>Every course and hot seats with Matt.</small><a class="btn c-wide" href="#community-pricing">${d.plans.inner.trial}-day free trial</a></div>`}`;
}
function rightHTML() {
  const d = D(), L = myLevel(), pts = myPts(), nxt = d.levelPts[L + 1], prev = d.levelPts[L];
  const ev = d.events[0];
  const top = board('30').slice(0, 5);
  return `<div class="c-rcard c-gcard">${appCov() ? `<img class="c-gcov" src="assets/${appCov()}" alt="">` : '<div class="c-gcov"></div>'}${groupLogo('lg')}
      <h3>PMA Life Community</h3><p>${E(d.groups[0].desc)}</p>
      <div class="c-gstats"><span><b>${fmt(d.memberCount)}</b>Members</span><span><b>${d.online}</b>Online</span><span><b>2</b>Admins</span></div>
      <button class="btn ghost c-wide" data-act="invite">Invite friends</button></div>
    <div class="c-rcard"><div class="c-rh"><b>Your level</b><a href="#community-leaderboard">Leaderboard</a></div>
      <div class="c-mylv"><span class="c-lvring" style="--p:${Math.round((pts - prev) / (nxt - prev) * 100)}"><b>${L + 1}</b></span><div><b>Level ${L + 1} · ${E(lvlName(L))}</b><small>${pts} points · ${nxt - pts} to Level ${L + 2}</small></div></div>
      <small class="c-hint">Earn 1 point each time a member likes your post or comment.</small></div>
    <div class="c-rcard"><div class="c-rh"><b>Next event</b><a href="#community-events">All events</a></div>
      <div class="c-mev"><span class="c-date"><small>${ev.mon}</small><b>${ev.date}</b></span><div><b>${E(ev.title)}</b><small>${E(ev.day)} · ${E(ev.time)}</small><span class="c-livebadge">${ic('live', 13)} Live Room</span></div></div>
      ${rsvpBtn(ev)}</div>
    <div class="c-rcard"><div class="c-rh"><b>Leaderboard (30-day)</b><a href="#community-leaderboard">See all</a></div>
      ${top.map((r, i) => `<div class="c-lrow">${['🥇', '🥈', '🥉'][i] || `<i>${i + 1}</i>`}${av(r.m, 'xs')}<span>${E(r.m.n)}</span><b>+${r.s}</b></div>`).join('')}</div>`;
}

/* ---------- live arrivals ---------- */
function arrive(el) {
  const d = D(); if (!d.livePool || !d.livePool.length) return;
  const src = d.livePool[live.idx++ % d.livePool.length];
  const p = { ...src, id: 'live-' + Date.now(), ts: Date.now(), likes: 0, comments: [] };
  live.arrived.unshift(p);
  const feed = $('.c-posts', el), cur = feed && feed.dataset.ch;
  if (feed && (cur === 'all' || cur === p.ch)) {
    const anchor = $('.c-post:not(.pin)', feed);
    const html = postHTML(p, true);
    anchor ? anchor.insertAdjacentHTML('beforebegin', html) : feed.insertAdjacentHTML('beforeend', html);
    const pill = $('.c-newpill', el);
    if (pill) { pill.innerHTML = `${av({ ...mem(p.a), lvl: 0, on: false }, 'xs')} New post from ${E(mem(p.a).n)}`; pill.classList.remove('show'); void pill.offsetWidth; pill.classList.add('show'); later(() => pill.classList.remove('show'), 4200); }
  } else {
    live.unread[p.ch] = (live.unread[p.ch] || 0) + 1;
    const u = $(`[data-u="${p.ch}"]`, el); if (u) { u.hidden = false; u.textContent = live.unread[p.ch]; u.classList.remove('c-pop'); void u.offsetWidth; u.classList.add('c-pop'); }
  }
  live.notes++; const b = $('.c-aact .c-ibtn', el);
  if (b) { let x = $('[data-bell]', b); if (!x) { b.insertAdjacentHTML('beforeend', '<i class="c-badge" data-bell></i>'); x = $('[data-bell]', b); } x.textContent = live.notes; x.classList.remove('c-pop'); void x.offsetWidth; x.classList.add('c-pop'); }
}
function bumpCount(post) {
  const c = $('.c-like .c-cnt', post); if (!c) return;
  const p = findPost(post.dataset.id); if (!p) return;
  c.textContent = likeCount(p); c.classList.remove('c-roll'); void c.offsetWidth; c.classList.add('c-roll');
}

/* ===================================================================== FEED */
function allPosts() {
  const d = D();
  return [...S.get('posts', []), ...live.arrived, ...d.posts, ...(d.premiumPosts || [])];
}
const findPost = id => allPosts().find(p => p.id === id) || (live.tmp && live.tmp.id === id ? live.tmp : null);
const likeCount = p => (p.likes || 0) + (S.get('likes', {})[p.id] ? 1 : 0) + (live.bonus[p.id] || 0);
const commentsOf = p => [...(p.comments || []), ...((S.get('cm', {})[p.id]) || [])];
const mention = s => E(s).replace(/@([A-Z][a-z]+)/g, '<b class="c-men">@$1</b>');
function cmHTML(c, fresh) {
  const a = mem(c.a);
  return `<div class="c-cm ${fresh ? 'c-new' : ''}">${av(a, 'sm')}<div class="c-cmb"><div class="c-cmbody"><b>${E(a.n)}${a.admin ? `<em class="c-role">${E(a.role || 'Admin')}</em>` : ''}</b><p>${mention(c.b)}</p></div>
    <div class="c-cmact"><button data-act="cmlike">${ic('like', 14)} <span>${c.likes || ''}</span></button><button data-act="reply">Reply</button><small>${c.w || ago(((hash(c.b) % 50) + 3))}</small></div></div></div>`;
}
function pollHTML(p) {
  const v = (S.get('votes', {}))[p.id], voted = v != null;
  const opts = p.poll.map(([t, c], i) => [t, c + (v === i ? 1 : 0)]), tot = opts.reduce((a, o) => a + o[1], 0);
  return `<div class="c-poll ${voted ? 'voted' : ''}">${opts.map(([t, c], i) => { const pc = Math.round(c / tot * 100); return `<button data-act="vote" data-i="${i}" class="${v === i ? 'on' : ''}"><i class="c-pbar" data-w="${voted ? pc : 0}"></i><span>${v === i ? ic('check', 15) : ''}${E(t)}</span><b>${voted ? pc + '%' : ''}</b></button>`; }).join('')}
    <small>${fmt(tot)} votes · ${voted ? 'You voted · tap another option to change' : 'Tap an option to vote'}</small></div>`;
}
function media(p) {
  if (p.video != null) return video(p.video, 'c-pvid');
  if (p.upl) return `<figure class="c-pimg"><img src="${p.upl}" alt=""></figure>`;
  if (p.img && im(p.img)) return `<figure class="c-pimg"><img src="assets/${im(p.img)}" alt="" loading="lazy"></figure>`;
  if (p.poll) return pollHTML(p);
  return '';
}
function postHTML(p, fresh) {
  const liked = !!S.get('likes', {})[p.id], cms = commentsOf(p), rx = S.get('rx', {})[p.id], open = live.openCm && live.openCm[p.id];
  const shown = open ? cms : cms.slice(0, 2);
  return `<article class="c-post ${p.pinned ? 'pin' : ''} ${fresh ? 'c-new' : ''} ${p.ts && p.a === 'me' ? 'mine' : ''}" data-id="${p.id}">
    ${p.pinned ? `<div class="c-pinbar">${ic('pin', 14)} Pinned</div>` : ''}
    ${postHead(p)}
    ${p.title ? `<h3 class="c-pt">${E(p.title)}</h3>` : ''}
    <p class="c-pb">${mention(p.body)}</p>
    ${media(p)}
    <footer class="c-pact">
      <button class="c-like ${liked ? 'on' : ''}" data-act="like" aria-pressed="${liked}" aria-label="Like">${ic('like', 19)}<span class="c-cnt">${likeCount(p)}</span></button>
      <button class="c-cmbtn" data-act="focus" aria-label="Comment">${ic('cm', 19)}<span>${cms.length}</span></button>
      <div class="c-rx">${D().reactions.map(r => `<button data-act="rx" data-r="${r}" class="${rx === r ? 'on' : ''}" aria-label="React ${r}">${r}</button>`).join('')}</div>
      ${cms.length ? `<span class="c-who">${stack([...new Set(cms.map(c => c.a))], 3)}</span>` : ''}
    </footer>
    <div class="c-cms">${shown.map(c => cmHTML(c)).join('')}${cms.length > shown.length ? `<button class="c-morecm" data-act="morecm">View ${cms.length - shown.length} more comment${cms.length - shown.length > 1 ? 's' : ''}</button>` : ''}
      <form class="c-cmf" data-f="cm">${av(mem('me'), 'xs')}<input placeholder="Write a comment…" aria-label="Write a comment" maxlength="400"><button aria-label="Send comment">${ic('send', 17)}</button></form></div>
  </article>`;
}
function composerHTML(ch) {
  const m = me(), d = D();
  const opts = d.channels.filter(c => !c.admin);
  return `<div class="c-comp" data-open="0">
    <button class="c-compin" data-act="compose">${av(mem('me'), 'sm')}<span>${m ? `Write something, ${E(m.name)}…` : 'Write something…'}</span>${ic('img', 19)}${ic('poll', 19)}</button>
    <form class="c-compf" data-f="post">
      <div class="c-comphd">${av(mem('me'), 'sm')}<div><b>${E(meName())}</b><small>posting in <select name="ch" aria-label="Channel">${opts.map(c => `<option value="${c.id}" ${c.id === ch ? 'selected' : ''}>${c.icon} ${E(c.name)}</option>`).join('')}</select></small></div></div>
      <input name="title" placeholder="Title" maxlength="90" aria-label="Title">
      <textarea name="body" rows="3" placeholder="Share a win, ask a question, or tell us what you are working on…" aria-label="Post" maxlength="1200"></textarea>
      <div class="c-uplprev" hidden></div>
      <div class="c-pollb" hidden><input name="o1" placeholder="Option 1" maxlength="60"><input name="o2" placeholder="Option 2" maxlength="60"><input name="o3" placeholder="Option 3 (optional)" maxlength="60"></div>
      <div class="c-compbar">
        <label class="c-tool" title="Photo">${ic('img', 19)}<input type="file" accept="image/*" hidden name="photo"></label>
        <button type="button" class="c-tool" data-act="addpoll" title="Poll">${ic('poll', 19)}</button>
        <button type="button" class="c-tool" data-act="emoji" title="Emoji">${ic('smile', 19)}</button>
        <span class="c-emo" hidden>${['💪', '🔥', '🙌', '🌱', '🏆', '😂', '❤️', '🎯'].map(x => `<button type="button" data-act="emo">${x}</button>`).join('')}</span>
        <span class="c-grow"></span>
        <button type="button" class="btn ghost c-sm" data-act="cancel">Cancel</button><button class="btn c-sm">Post</button>
      </div>
    </form></div>`;
}
function feedView(main, chId = 'all', root) {
  const d = D(); chId = chId || 'all';
  const c = chId === 'all' ? null : chan(chId), prem = d.premium.some(p => p.id === chId);
  const chips = `<div class="c-chiprail" role="navigation" aria-label="Channels"><a href="#community-app" class="${chId === 'all' ? 'on' : ''}">🌳 All</a>${[...d.channels, ...d.premium].map(x => `<a href="#community-ch-${x.id}" class="${chId === x.id ? 'on' : ''} ${d.premium.includes(x) && !inner() ? 'lk' : ''}">${x.icon} ${E(x.name)}${d.premium.includes(x) && !inner() ? ' 🔒' : ''}</a>`).join('')}</div>`;
  const head = c ? `<div class="c-chhead"><span class="c-chbig">${c.icon}</span><div><h2># ${E(c.name)}</h2><p>${E(c.desc)}</p></div>${prem ? '<span class="c-ptag">Premium Channel</span>' : c.admin ? '<span class="c-ptag">Announcement Channel</span>' : ''}</div>`
    : `<div class="c-banner">${appCov() ? `<img src="assets/${appCov()}" alt="">` : ''}<div class="c-bannerin">${groupLogo('lg')}<div><h2>PMA Life Community</h2><p>${fmt(d.memberCount)} members · ${d.online} online · Free group</p></div></div></div>`;
  if (prem && !inner()) {
    main.innerHTML = chips + head + `<div class="c-locked"><div class="c-lockblur">${[1, 2, 3].map(() => '<div class="c-ghost"><i></i><i></i><i></i></div>').join('')}</div>
      <div class="c-lockcard">${ic('lock', 30)}<h3>${E(c.name)} is a Premium Channel</h3><p>For PMA Inner Circle members only.</p>
        <a class="btn" href="#community-pricing">Start ${d.plans.inner.trial}-day free trial</a><button class="btn ghost" data-act="upgrade" data-what="${E(c.name)}">What is inside?</button></div></div>`;
    return;
  }
  const welcome = me() && !S.get('welcomed', false) ? onboardHTML() : (!me() ? `<div class="c-guest">${ic('users', 20)}<span>You are previewing. <b>Join free</b> to post, comment and chat.</span><button class="btn c-sm" data-act="join">Join free</button></div>` : '');
  const sort = S.get('sort', 'latest');
  main.innerHTML = chips + head + welcome + (c && c.admin ? `<div class="c-adminonly">${ic('shield', 18)} Announcement Channel: only admins can post here. You can like and comment.</div>` : composerHTML(chId === 'all' ? (me() && me().pillar) || 'general' : chId)) +
    `<div class="c-sortbar"><div class="c-seg"><button data-sort="latest" class="${sort === 'latest' ? 'on' : ''}">Latest</button><button data-sort="top" class="${sort === 'top' ? 'on' : ''}">Top</button></div><span class="c-livehint">New posts appear live</span></div>
     <div class="c-newpill" aria-live="polite"></div>
     <div class="c-posts" data-ch="${chId}"></div>`;
  const paint = () => {
    let ps = allPosts().filter(p => chId === 'all' ? !d.premium.some(x => x.id === p.ch) : p.ch === chId);
    const s = S.get('sort', 'latest');
    ps.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (s === 'top' ? likeCount(b) - likeCount(a) : age(a) - age(b)));
    $('.c-posts', main).innerHTML = ps.length ? ps.map(p => postHTML(p)).join('') : `<div class="c-empty"><span>${c ? c.icon : '🌱'}</span><h3>No posts yet</h3><p>Be the first to post in this Channel.</p></div>`;
    animBars(main);
  };
  paint();
  wireFeed(main, chId, paint, root);
}
function onboardHTML() {
  const st = S.get('onb', {});
  const items = [['intro', '👋', 'Introduce yourself', '#community-ch-intro'], ['reset', '🌱', 'Start Day 1 of The PMA Reset', '#community-course-reset'], ['rsvp', '📅', 'RSVP to Monday Mindset Live', '#community-events']];
  return `<div class="c-onb"><div class="c-onbh"><div><b>Welcome in, ${E(meName())} 👋</b><small>Three quick wins.</small></div><button class="c-x" data-act="dismiss" aria-label="Dismiss">×</button></div>
    <div class="c-onbl">${items.map(([k, e, t, h]) => `<a href="${h}" class="${st[k] ? 'done' : ''}"><span>${st[k] ? ic('check', 16) : e}</span>${t}</a>`).join('')}</div></div>`;
}
function animBars(root) { requestAnimationFrame(() => requestAnimationFrame(() => $$('.c-pbar', root).forEach(b => b.style.width = b.dataset.w + '%'))); }
function wireFeed(main, chId, paint, root) {
  main.addEventListener('click', e => {
    const t = e.target.closest('[data-act],[data-sort]'); if (!t) return;
    const post = t.closest('.c-post'), id = post && post.dataset.id, a = t.dataset.act;
    if (t.dataset.sort) { S.set('sort', t.dataset.sort); $$('.c-seg button', main).forEach(b => b.classList.toggle('on', b === t)); paint(); return; }
    if (a === 'like') {
      const L = S.get('likes', {}); L[id] ? delete L[id] : (L[id] = 1); S.set('likes', L);
      t.classList.toggle('on', !!L[id]); t.setAttribute('aria-pressed', !!L[id]);
      const c = $('.c-cnt', t); c.textContent = likeCount(findPost(id)); c.classList.remove('c-roll'); void c.offsetWidth; c.classList.add('c-roll');
      if (L[id]) burst(t);
    }
    if (a === 'rx') {
      const R = S.get('rx', {}); R[id] === t.dataset.r ? delete R[id] : (R[id] = t.dataset.r); S.set('rx', R);
      $$('.c-rx button', post).forEach(b => b.classList.toggle('on', b.dataset.r === R[id])); if (R[id]) floatEmoji(t, t.dataset.r);
    }
    if (a === 'focus') $('.c-cmf input', post).focus();
    if (a === 'morecm') { live.openCm = live.openCm || {}; live.openCm[id] = 1; post.outerHTML = postHTML(findPost(id)); }
    if (a === 'cmlike') { t.classList.toggle('on'); const s = $('span', t); s.textContent = (+s.textContent || 0) + (t.classList.contains('on') ? 1 : -1) || ''; }
    if (a === 'reply') { const i = $('.c-cmf input', post); const n = $('b', t.closest('.c-cm')).firstChild.textContent.split(' ')[0]; i.value = '@' + n + ' '; i.focus(); }
    if (a === 'vote') {
      const V = S.get('votes', {}); V[id] = +t.dataset.i; S.set('votes', V);
      const pl = $('.c-poll', post); pl.outerHTML = pollHTML(findPost(id)); animBars(post);
    }
    if (a === 'compose') { if (!me()) return openJoin(location.hash.slice(1)); const c = $('.c-comp', main); c.dataset.open = '1'; $('input[name=title]', c).focus(); }
    if (a === 'cancel') { const c = $('.c-comp', main); c.dataset.open = '0'; $('form', c).reset(); $('.c-uplprev', c).hidden = true; $('.c-pollb', c).hidden = true; }
    if (a === 'addpoll') { const b = $('.c-pollb', main); b.hidden = !b.hidden; t.classList.toggle('on', !b.hidden); }
    if (a === 'emoji') { const b = $('.c-emo', main); b.hidden = !b.hidden; }
    if (a === 'emo') { const ta = $('textarea', main); ta.value += t.textContent; ta.focus(); }
    if (a === 'dismiss') { S.set('welcomed', true); const o = $('.c-onb', main); o.classList.add('c-out'); setTimeout(() => o.remove(), 350); }
  });
  main.addEventListener('change', e => {
    if (e.target.name !== 'photo' || !e.target.files[0]) return;
    const u = URL.createObjectURL(e.target.files[0]); const pv = $('.c-uplprev', main);
    pv.hidden = false; pv.innerHTML = `<img src="${u}" alt=""><small>${E(e.target.files[0].name)}</small>`; pv.dataset.u = u;
  });
  main.addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    if (f.dataset.f === 'cm') {
      if (!me()) return openJoin(location.hash.slice(1));
      const i = $('input', f), v = i.value.trim(); if (!v) return;
      const post = f.closest('.c-post'), id = post.dataset.id;
      const C = S.get('cm', {}); (C[id] = C[id] || []).push({ a: 'me', b: v, w: 'just now' }); S.set('cm', C);
      f.insertAdjacentHTML('beforebegin', cmHTML({ a: 'me', b: v, w: 'just now' }, true)); i.value = '';
      $('.c-cmbtn span', post).textContent = commentsOf(findPost(id)).length;
      if (id === 'p-ryan' || (findPost(id) || {}).ch === 'intro') { const o = S.get('onb', {}); o.intro = 1; S.set('onb', o); }
      return;
    }
    if (f.dataset.f === 'post') {
      const title = f.title.value.trim(), body = f.body.value.trim();
      if (!title && !body) { f.classList.remove('c-shake'); void f.offsetWidth; f.classList.add('c-shake'); return; }
      const opts = ['o1', 'o2', 'o3'].map(k => f[k].value.trim()).filter(Boolean);
      const p = { id: 'me-' + Date.now(), a: 'me', ch: f.ch.value, ts: Date.now(), title, body, likes: 0, comments: [] };
      if (!$('.c-pollb', main).hidden && opts.length >= 2) p.poll = opts.map(o => [o, 0]);
      const mine = S.get('posts', []); mine.unshift(p); S.set('posts', mine.slice(0, 20));
      const pv = $('.c-uplprev', main); if (pv.dataset.u && !pv.hidden) { p.upl = pv.dataset.u; live.tmp = p; }
      if (p.ch === 'intro') { const o = S.get('onb', {}); o.intro = 1; S.set('onb', o); }
      const feed = $('.c-posts', main), anchor = $('.c-post:not(.pin)', feed);
      const html = postHTML(p, true);
      if (chId === 'all' || chId === p.ch) { anchor ? anchor.insertAdjacentHTML('beforebegin', html) : (feed.innerHTML = html); }
      $('[data-act=cancel]', main).click();
      PMA.toast(`Posted in ${chan(p.ch).name}`, '✓');
      // someone likes it -> +1 point (GHL: 1 like = 1 point)
      later(() => {
        live.bonus[p.id] = (live.bonus[p.id] || 0) + 1; S.set('pts', S.get('pts', 0) + 1);
        const el = $(`.c-post[data-id="${p.id}"]`); if (el) bumpCount(el);
        PMA.toast('Oliver K. liked your post · +1 point', '👍');
      }, 4200);
    }
  });
}
function burst(btn) {
  if (PMA.reduced) return;
  const b = document.createElement('span'); b.className = 'c-burst';
  for (let i = 0; i < 8; i++) { const s = document.createElement('i'); s.style.setProperty('--a', (i * 45) + 'deg'); b.appendChild(s); }
  btn.appendChild(b); setTimeout(() => b.remove(), 700);
}
function floatEmoji(btn, em) {
  if (PMA.reduced) return;
  const f = document.createElement('span'); f.className = 'c-float'; f.textContent = em; btn.appendChild(f); setTimeout(() => f.remove(), 900);
}

/* ===================================================================== LEARNING */
const prog = () => S.get('prog', null) || (() => { const p = {}; (D().courses || []).forEach(c => p[c.id] = [...(c.start || [])]); S.set('prog', p); return p; })();
const lessons = c => c.modules.flatMap(m => m.lessons);
const pct = c => { const L = lessons(c), done = (prog()[c.id] || []).filter(id => L.some(l => l.id === id)); return Math.round(done.length / L.length * 100); };
function courseLock(c) {
  if (c.access === 'level' && myLevel() + 1 < c.unlockLevel && !inner()) return `Unlocks at Level ${c.unlockLevel}`;
  if (c.access === 'inner' && !inner()) return 'PMA Inner Circle';
  if (c.access === 'buy' && !inner() && !S.get('owned', {})[c.id]) return `Buy Now · ${PMA.money(c.price)}`;
  return '';
}
function goalsHTML() {
  const g = S.get('goals', null) || D().goals, done = g.filter(x => x.done).length;
  const p = g.length ? Math.round(done / g.length * 100) : 0;
  return `<div class="c-goals rv"><div class="c-goalh"><span class="c-lvring big" style="--p:${p}"><b>${done}/${g.length}</b></span><div><span class="c-ptag">This week</span><h3>Weekly goals</h3><p>Set three. Tick them off.</p></div></div>
    <ul class="c-glist">${g.map((x, i) => `<li class="${x.done ? 'done' : ''}"><button data-act="goal" data-i="${i}" aria-pressed="${x.done}" aria-label="Toggle goal"><i>${ic('check', 14)}</i></button><span>${E(x.t)}</span><button class="c-gdel" data-act="gdel" data-i="${i}" aria-label="Remove goal">×</button></li>`).join('')}</ul>
    <form class="c-gadd" data-f="goal"><input placeholder="Add a goal for this week…" maxlength="60" aria-label="New goal"><button class="btn c-sm">${ic('plus', 16)} Add</button></form></div>`;
}
function learningView(main) {
  const d = D(), P = prog();
  /* the course to continue: started and unfinished first, else the first open course */
  const open = d.courses.filter(c => !courseLock(c));
  const cc = open.find(c => { const p = pct(c); return p > 0 && p < 100; }) || open.find(c => pct(c) < 100) || d.courses[0];
  const L = lessons(cc), nx = L.find(l => !l.drip && !(P[cc.id] || []).includes(l.id)) || L[0], cp = pct(cc);
  const card = (c, i) => { const p = pct(c), lk = courseLock(c), n = lessons(c).length;
    return `<a class="c-lcard rv ${lk ? 'locked' : ''}" href="#community-course-${c.id}" style="transition-delay:${i * 60}ms">
      <div class="c-lcov">${im(c.img) ? `<img src="assets/${im(c.img)}" alt="" loading="lazy">` : ''}<span class="c-lacc ${c.access}">${lk ? ic('lock', 13) : ''}${E(lk ? (c.access === 'buy' ? PMA.money(c.price) : c.access === 'level' ? 'Level ' + c.unlockLevel : 'Inner Circle') : 'Free')}</span>${p === 100 ? `<span class="c-lok">${ic('check', 16)}</span>` : ''}</div>
      <div class="c-lbody"><h3>${E(c.short || c.title)}</h3>
        <div class="c-lmeta"><span>${ic('play', 12)} ${n} lessons</span><span>${lk ? ic('lock', 13) + ' Locked' : p + '%'}</span></div>
        <div class="c-prog"><i style="--w:${p}%"></i></div></div></a>`; };
  main.innerHTML = `<div class="c-vhead"><div><h2>Learning</h2><p>Short lessons. Your progress saves.</p></div></div>
    <a class="c-lcont rv" href="#community-course-${cc.id}">
      <div class="c-lcimg">${im(cc.img) ? `<img src="assets/${im(cc.img)}" alt="">` : ''}<span class="c-lplay">${ic('play', 26)}</span></div>
      <div class="c-lcbody"><small>${cp ? 'Continue' : 'Start here'}</small><h3>${E(cc.short || cc.title)}</h3>
        <p>${ic('play', 12)} ${E(nx.t)} · ${E(nx.d)}</p>
        <div class="c-prog big"><i style="--w:${cp}%"></i></div><span class="c-lcpct">${cp}% done</span>
        <span class="btn c-lcbtn">${cp ? 'Continue' : 'Start'} ${ic('right', 17)}</span></div></a>
    <h3 class="c-lh">All courses</h3>
    <div class="c-lgrid">${d.courses.map(card).join('')}</div>
    <div class="c-lgoals">${goalsHTML()}</div>`;
  wireGoals(main);
}
function wireGoals(main) {
  const save = g => { S.set('goals', g); const box = $('.c-goals', main); box.outerHTML = goalsHTML(); const nb = $('.c-goals', main); nb.classList.add('in'); };
  const get = () => S.get('goals', null) || D().goals.map(x => ({ ...x }));
  main.addEventListener('click', e => {
    const t = e.target.closest('[data-act=goal],[data-act=gdel]'); if (!t) return; e.preventDefault();
    const g = get(), i = +t.dataset.i;
    if (t.dataset.act === 'goal') { g[i].done = !g[i].done; save(g); if (g.every(x => x.done)) { confetti(50); PMA.toast('All weekly goals done. Post it in Wins!', '🏆'); } }
    else { g.splice(i, 1); save(g); }
  });
  main.addEventListener('submit', e => {
    if (e.target.dataset.f !== 'goal') return; e.preventDefault();
    const v = $('input', e.target).value.trim(); if (!v) return; const g = get(); g.push({ t: v, done: false }); save(g);
  });
}
function courseView(main, id) {
  const d = D(), c = d.courses.find(x => x.id === id) || d.courses[0];
  const L = lessons(c);
  let lk = courseLock(c);
  const P = prog(); const done = () => P[c.id] || (P[c.id] = []);
  const avail = l => !l.drip && (!lk || l === L[0]);
  let cur = S.get('cur.' + c.id, null); if (!L.some(l => l.id === cur && avail(l))) cur = (L.find(l => avail(l) && !done().includes(l.id)) || L[0]).id;
  main.innerHTML = '<div class="c-cvroot"></div>'; const box = $('.c-cvroot', main);
  const paint = () => {
    lk = courseLock(c); const quizSt = S.get('quiz.' + c.id, null);
    const l = L.find(x => x.id === cur), li = L.indexOf(l), p = pct(c), isDone = done().includes(l.id);
    const nxt = L.slice(li + 1).find(avail);
    box.innerHTML = `<div class="c-cv">
      <a class="c-crumb" href="#community-learning">${ic('back', 16)} All courses</a>
      <header class="c-cvh"><div><small>${L.length} lessons</small><h2>${E(c.title)}</h2></div>
        <div class="c-cvp"><div class="c-prog big"><i style="--w:${p}%"></i></div><span><b data-pct>${p}%</b> done</span></div></header>
      ${lk ? `<div class="c-lockbar">${ic('lock', 18)}<span><b>${E(lk)}</b> · Free preview</span>${c.access === 'buy' ? `<button class="btn c-sm" data-act="buy">Buy Now · ${PMA.money(c.price)}</button>` : c.access === 'level' ? `<a class="btn c-sm" href="#community-leaderboard">See my level</a>` : `<a class="btn c-sm" href="#community-pricing">Start free trial</a>`}</div>` : ''}
      <div class="c-cvgrid">
        <div class="c-player">
          ${video((c.clip || 0) + li, 'c-lvid')}
          <div class="c-lhead"><div><small>Lesson ${li + 1} of ${L.length} · ${E(l.d)}</small><h3>${E(l.t)}</h3></div>
            <button class="btn ${isDone ? 'ghost' : ''} c-mark" data-act="mark">${isDone ? ic('check', 18) + ' Completed' : 'Mark complete'}</button></div>
          <p>${E(l.desc || 'Watch it, then take one action today and post it in the Channel.')}</p>
          <div class="c-lnav">${li > 0 ? `<button class="btn ghost c-sm" data-act="go" data-l="${L[li - 1].id}" ${avail(L[li - 1]) ? '' : 'disabled'}>${ic('back', 15)} Previous</button>` : '<span></span>'}${nxt ? `<button class="btn ghost c-sm" data-act="go" data-l="${nxt.id}">Next lesson ${ic('right', 15)}</button>` : ''}</div>
        </div>
        <aside class="c-syl">${c.modules.map((m, mi) => `<div class="c-mod"><div class="c-modh"><b>${E(m.t)}</b><small>${m.lessons.filter(x => done().includes(x.id)).length}/${m.lessons.length}</small></div>
          ${m.lessons.map(x => { const ok = avail(x), dn = done().includes(x.id); return `<button class="c-les ${x.id === cur ? 'on' : ''} ${dn ? 'done' : ''} ${ok ? '' : 'lock'}" data-act="go" data-l="${x.id}" ${ok ? '' : 'aria-disabled="true"'}>
            <i class="c-lst">${dn ? ic('check', 13) : ok ? ic('play', 11) : ic('lock', 13)}</i><span>${E(x.t)}<small>${x.drip ? `Drip · unlocks in ${x.drip} days` : !ok ? 'Locked' : E(x.d)}</small></span></button>`; }).join('')}</div>`).join('')}</aside>
      </div>
      <div class="c-extras">
        ${c.quiz ? `<section class="c-quiz rv in"><div class="c-xh"><span class="c-xi">${ic('target', 22)}</span><div><span class="c-ptag">Assessment</span><h3>Quiz: lock in the Reset</h3><p>${c.quiz.length} questions · pass mark 2/3 · retakes allowed</p></div></div>
          <form data-f="quiz">${c.quiz.map((q, qi) => `<fieldset><legend>${E(q.q)}</legend>${q.o.map((o, oi) => `<label class="${quizSt ? (oi === q.a ? 'right' : quizSt.ans[qi] === oi ? 'wrong' : '') : ''}"><input type="radio" name="q${qi}" value="${oi}" ${quizSt && quizSt.ans[qi] === oi ? 'checked' : ''} ${quizSt ? 'disabled' : ''}><span>${E(o)}</span></label>`).join('')}</fieldset>`).join('')}
          ${quizSt ? `<div class="c-score ${quizSt.score >= 2 ? 'pass' : ''}"><b>${quizSt.score}/${c.quiz.length}</b><span>${quizSt.score >= 2 ? 'Passed. Nice work.' : 'Not quite. Have another go.'}</span><button type="button" class="btn ghost c-sm" data-act="retake">Retake</button></div>` : '<button class="btn">Submit assessment</button>'}</form></section>` : ''}
        <section class="c-asg rv in"><div class="c-xh"><span class="c-xi">${ic('file', 22)}</span><div><span class="c-ptag">Assignment</span><h3>${c.id === 'reset' ? 'Day 7: your future-self letter' : 'Your action plan'}</h3><p>Upload a photo, PDF or doc. We reply by email.</p></div></div>
          ${asgHTML(c)}</section>
        <section class="c-certw rv in">${certHTML(c)}</section>
      </div></div>`;
    $('.c-cv', main).dataset.course = c.id;
  };
  paint();
  main.addEventListener('click', e => {
    const t = e.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act;
    if (a === 'go') { const l = L.find(x => x.id === t.dataset.l); if (!avail(l)) { PMA.toast(l.drip ? `Drip lesson: unlocks in ${l.drip} days` : lk, '🔒'); return; } cur = l.id; S.set('cur.' + c.id, cur); paint(); if (matchMedia('(max-width:900px)').matches) $('.c-player', main).scrollIntoView({ behavior: PMA.reduced ? 'auto' : 'smooth', block: 'start' }); }
    if (a === 'mark') {
      const before = pct(c), arr = done(); arr.includes(cur) ? arr.splice(arr.indexOf(cur), 1) : arr.push(cur); S.set('prog', P);
      if (c.id === 'reset') { const o = S.get('onb', {}); o.reset = 1; S.set('onb', o); }
      const after = pct(c); paint();
      if (after > before) { PMA.toast(`Lesson complete · ${after}%`, '✓'); const nx = L.slice(L.findIndex(x => x.id === cur) + 1).find(x => avail(x) && !done().includes(x.id)); if (nx && after < 100) { cur = nx.id; S.set('cur.' + c.id, cur); later(paint, 650); } }
      if (after === 100 && before < 100) { confetti(110); PMA.toast('Certificate issued and emailed. Badge unlocked!', '🏅'); later(() => { const cw = $('.c-certw', main); if (cw) cw.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300); }
    }
    if (a === 'retake') { S.set('quiz.' + c.id, null); paint(); $('.c-quiz', main).scrollIntoView({ block: 'center' }); }
    if (a === 'buy') { const o = S.get('owned', {}); o[c.id] = 1; S.set('owned', o); PMA.toast(`Purchased ${c.title}`, '🎉'); confetti(60); paint(); }
    if (a === 'asgsend') { const st = S.get('asg', {}); st[c.id] = { f: t.dataset.f, at: Date.now() }; S.set('asg', st); $('.c-asgbox', main).outerHTML = asgHTML(c); PMA.toast('Assignment submitted for review', '📨'); }
    if (a === 'certpeek') { const cw = $('.c-cert', main); cw.classList.toggle('peek'); }
  });
  main.addEventListener('change', e => {
    if (e.target.name !== 'asg' || !e.target.files[0]) return; const f = e.target.files[0];
    const box = $('.c-asgbox', main); box.classList.add('has');
    $('.c-asgfile', box).innerHTML = `${ic('file', 18)}<span><b>${E(f.name)}</b><small>${(f.size / 1024).toFixed(f.size > 1048576 ? 0 : 1)} KB · ready</small></span><button type="button" class="btn c-sm" data-act="asgsend" data-f="${E(f.name)}">Submit assignment</button>`;
  });
  main.addEventListener('submit', e => {
    if (e.target.dataset.f !== 'quiz') return; e.preventDefault();
    const ans = c.quiz.map((q, i) => { const r = e.target['q' + i]; return r && r.value !== '' ? +r.value : -1; });
    if (ans.includes(-1)) { PMA.toast('Answer every question first', '✍️'); return; }
    const score = ans.reduce((s, a, i) => s + (a === c.quiz[i].a ? 1 : 0), 0);
    S.set('quiz.' + c.id, { ans, score }); paint();
    $('.c-quiz', main).scrollIntoView({ block: 'center' }); if (score >= 2) { confetti(40); PMA.toast(`Assessment passed: ${score}/${c.quiz.length}`, '🎯'); }
  });
}
function asgHTML(c) {
  const st = S.get('asg', {})[c.id];
  if (st) return `<div class="c-asgbox sent">${ic('check', 20)}<span><b>${E(st.f)}</b><small>Submitted · awaiting review from the PMA Team</small></span></div>`;
  return `<label class="c-asgbox"><input type="file" name="asg" accept="image/*,.pdf,.doc,.docx,.txt"><span class="c-asgdrop">${ic('upload', 26)}<b>Tap to upload your file</b><small>PDF, image or doc · up to 25 MB</small></span><span class="c-asgfile"></span></label>`;
}
function certHTML(c) {
  const p = pct(c), ok = p === 100, date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return `<div class="c-xh"><span class="c-xi">🏅</span><div><span class="c-ptag">Certificates &amp; Badges</span><h3>${ok ? 'Your certificate is ready' : 'Finish to earn your certificate'}</h3><p>${ok ? 'Issued automatically on completion and emailed to you.' : `Complete 100% of the course. You are at ${p}%.`}</p></div></div>
    <div class="c-cert ${ok ? 'ok' : ''}"><div class="c-certin">
      <img src="assets/brand/logo.png" alt="" class="c-certlogo"><small>Certificate of Completion</small>
      <h4>${E(meName() === 'You' ? 'Your Name' : meName())}</h4><p>has completed</p><b class="c-certc">${E(c.title)}</b>
      <div class="c-certf"><span><i>Matt M.</i><small>Matt Milchard, PMA Life</small></span><span class="c-badge2"><b>${chan(c.pillar).icon}</b><small>${E(c.short)}<br>Graduate</small></span><span><i>${date}</i><small>Date</small></span></div></div>
      ${ok ? '' : `<div class="c-certlock">${ic('lock', 22)}<b>Unlocks at 100%</b><button class="btn ghost c-sm" data-act="certpeek">Preview</button></div>`}</div>`;
}

/* ===================================================================== EVENTS */
const rsvped = id => !!S.get('rsvp', {})[id];
const rsvpBtn = ev => `<button class="btn ${rsvped(ev.id) ? 'ghost going' : ''} c-sm c-rsvp" data-act="rsvp" data-e="${ev.id}">${rsvped(ev.id) ? ic('check', 16) + ' Going' : 'RSVP'}</button>`;
function rsvp(t, root) {
  const ev = D().events.find(x => x.id === t.dataset.e); if (!ev) return;
  if (ev.paid && !inner()) { upgradeModal(ev.title); return; }
  const R = S.get('rsvp', {}); R[ev.id] ? delete R[ev.id] : (R[ev.id] = 1); S.set('rsvp', R);
  if (ev.id === 'e-live' && R[ev.id]) { const o = S.get('onb', {}); o.rsvp = 1; S.set('onb', o); }
  $$(`[data-e="${ev.id}"].c-rsvp`, root).forEach(b => { b.outerHTML = rsvpBtn(ev); });
  $$(`[data-going="${ev.id}"]`, root).forEach(n => n.textContent = fmt(ev.going + (R[ev.id] ? 1 : 0)));
  PMA.toast(R[ev.id] ? `You are going: ${ev.title}. Reminder 1 hour before.` : 'RSVP removed', R[ev.id] ? '📅' : '↩');
  if (R[ev.id] && !PMA.reduced) { const nb = $(`[data-e="${ev.id}"].c-rsvp`, root); if (nb) burst(nb); }
}
function eventsView(main) {
  const d = D(), evs = d.events;
  const target = new Date(Date.UTC(2026, 11, 15, 19, 0, 0));
  const dec = new Date(2026, 11, 1), startDow = (dec.getDay() + 6) % 7, days = 31, evDays = evs.filter(e => e.mon === 'DEC').map(e => e.date);
  main.innerHTML = `<div class="c-vhead"><div><h2>Events</h2><p>Lives, Q&As and meet-ups. RSVP to get a reminder.</p></div></div>
    <div class="c-evgrid">
      <div class="c-evlist">
        <article class="c-evhero rv"><div class="c-evmedia">${video(broll('live', 0), 'c-evvid', true)}<span class="c-livebadge big">${ic('live', 14)} Live Room</span><span class="c-cd" id="c-cd">Starts in --</span></div>
          <div class="c-evbody"><span class="c-ptag">Next up · weekly</span><h3>${E(evs[0].title)}</h3><p>${E(evs[0].desc)}</p>
            <div class="c-evmeta"><span>${ic('cal', 16)} ${E(evs[0].day)} ${evs[0].date} Dec</span><span>${ic('clock', 16)} ${E(evs[0].time)}</span><span>${stack(['omar', 'karim', 'james', 'ali'], 4)} <b data-going="${evs[0].id}">${fmt(evs[0].going + (rsvped(evs[0].id) ? 1 : 0))}</b>&nbsp;going</span></div>
            <div class="c-evbtns">${rsvpBtn(evs[0])}<button class="btn ghost c-sm" data-act="cal">${ic('cal', 16)} Add to calendar</button><button class="btn ghost c-sm" data-act="liveroom">${ic('play', 14)} Preview Live Room</button></div></div></article>
        ${evs.slice(1).map((ev, i) => `<article class="c-ev rv ${ev.paid && !inner() ? 'paid' : ''}" style="transition-delay:${i * 60}ms">
          <span class="c-date"><small>${ev.mon}</small><b>${ev.date}</b><small>${ev.day}</small></span>
          <div class="c-evb"><div class="c-evtags">${ev.type === 'Live Room' ? `<span class="c-livebadge">${ic('live', 13)} Live Room</span>` : `<span class="c-ptag">${E(ev.type)}</span>`}${ev.paid ? `<span class="c-ptag gold">${inner() ? '' : ic('lock', 12)} Inner Circle</span>` : '<span class="c-ptag">Free</span>'}</div>
            <h3>${E(ev.title)}</h3><p>${E(ev.desc)}</p>
            <div class="c-evmeta"><span>${ic('clock', 15)} ${E(ev.time)}</span><span>${av({ ...mem(ev.host), on: false, lvl: 0 }, 'xs')} Hosted by ${E(mem(ev.host).n)}</span><span><b data-going="${ev.id}">${fmt(ev.going + (rsvped(ev.id) ? 1 : 0))}</b>&nbsp;going</span></div>
            <div class="c-evbtns">${rsvpBtn(ev)}<button class="btn ghost c-sm" data-act="cal">${ic('cal', 15)} Add to calendar</button></div></div></article>`).join('')}
      </div>
      <aside class="c-evside"><div class="c-rcard c-calm rv"><div class="c-rh"><b>December 2026</b><span class="c-ptag">Group calendar</span></div>
        <div class="c-calg">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => `<small>${x}</small>`).join('')}${'<span></span>'.repeat(startDow)}${Array.from({ length: days }, (_, i) => `<span class="${evDays.includes(i + 1) ? 'ev' : ''} ${i + 1 === 11 ? 'today' : ''}">${i + 1}</span>`).join('')}</div>
        <small class="c-hint">Reminders by email and in the app.</small></div>
        <div class="c-rcard rv"><b>Your RSVPs</b><div class="c-myrsvp">${evs.filter(e => rsvped(e.id)).map(e => `<span>${ic('check', 14)} ${E(e.title)}</span>`).join('') || '<small class="c-hint">Nothing yet. RSVP to get reminders.</small>'}</div></div></aside>
    </div>`;
  const cd = $('#c-cd', main);
  const tickCd = () => { const ms = target - Date.now(); if (ms <= 0) { cd.textContent = 'Live now'; return; } const dd = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), s = Math.floor(ms % 6e4 / 1e3); cd.textContent = `Starts in ${dd}d ${h}h ${m}m ${s}s`; };
  tickCd(); const iv = setInterval(tickCd, 1000);
  main.addEventListener('click', e => {
    const t = e.target.closest('[data-act]'); if (!t) return;
    if (t.dataset.act === 'liveroom') liveRoom();
    if (t.dataset.act === 'rsvp') setTimeout(() => { const box = $('.c-myrsvp', main); if (box) box.innerHTML = d.events.filter(x => rsvped(x.id)).map(x => `<span>${ic('check', 14)} ${E(x.title)}</span>`).join('') || '<small class="c-hint">Nothing yet. RSVP to get reminders.</small>'; });
  });
  return () => clearInterval(iv);
}
function liveRoom() {
  const qs = [['omar', 'How do you stay positive when cash flow is tight?'], ['james', 'Best first step for public speaking nerves?'], ['karim', 'Training at 41: how many days a week?']];
  const box = PMA.modal(`<div class="c-lr"><div class="c-lrv">${video(broll('room', 0), 'c-lrvid', true)}<span class="c-livebadge big red">LIVE</span><span class="c-viewers">${ic('users', 15)} <b>287</b> watching</span><div class="c-hearts"></div></div>
    <div class="c-lrb"><div><small>Live Room · PMA Life Community</small><h3>Monday Mindset Live</h3></div><button class="btn c-sm" data-act="heart">💚 React</button></div>
    <div class="c-lrq"><b>Questions for Matt</b>${qs.map(([a, q]) => `<div class="c-q">${av({ ...mem(a), on: false, lvl: 0 }, 'xs')}<span><b>${E(mem(a).n)}</b>${E(q)}</span><em>▲ ${3 + hash(q) % 20}</em></div>`).join('')}
      <form class="c-qf"><input placeholder="Ask Matt a question…" aria-label="Your question" maxlength="140"><button class="btn c-sm">Ask</button></form></div>
    <small class="c-fine">Replays land in Learning.</small></div>`, 'c-lrmodal');
  const vw = $('.c-viewers b', box); const iv = setInterval(() => { if (!box.isConnected) return clearInterval(iv); vw.textContent = 280 + Math.floor(Math.random() * 25); }, 2000);
  $('[data-act=heart]', box).onclick = () => { const h = $('.c-hearts', box); for (let i = 0; i < 5; i++) { const s = document.createElement('i'); s.textContent = ['💚', '🔥', '💪'][i % 3]; s.style.cssText = `--x:${Math.random() * 60 - 30}px;--dl:${i * 90}ms`; h.appendChild(s); setTimeout(() => s.remove(), 2200); } };
  $('.c-qf', box).addEventListener('submit', e => { e.preventDefault(); const i = $('input', e.target); if (!i.value.trim()) return; e.target.insertAdjacentHTML('beforebegin', `<div class="c-q c-new">${av({ ...mem('me'), on: false, lvl: 0 }, 'xs')}<span><b>${E(meName())}</b>${E(i.value.trim())}</span><em>▲ 1</em></div>`); i.value = ''; PMA.toast('Question sent to Matt', '🎤'); });
}

/* ===================================================================== MEMBERS */
function membersView(main, arg, root) {
  const d = D(); let f = 'all', q = '';
  const filters = [['all', 'All'], ['online', 'Online now'], ['admins', 'Admins'], ...d.pillars.map(p => [p.id, p.icon + ' ' + p.name])];
  main.innerHTML = `<div class="c-vhead"><div><h2>Members <span class="c-count">${fmt(d.memberCount)}</span></h2><p>${d.online} online now</p></div>
      <label class="c-search">${ic('search', 18)}<input placeholder="Search members" aria-label="Search members"></label></div>
    <div class="c-filt">${filters.map(([k, t]) => `<button class="chip ${k === 'all' ? 'on' : ''}" data-f="${k}">${E(t)}</button>`).join('')}</div>
    <div class="c-mgrid"></div>`;
  const paint = () => {
    const list = [mem('me'), ...d.members].filter(m => (f === 'all' || (f === 'online' && m.on) || (f === 'admins' && m.admin) || (m.p || []).includes(f)) && m.n.toLowerCase().includes(q));
    $('.c-mgrid', main).innerHTML = list.map((m, i) => `<button class="c-mcard" data-m="${m.id}" style="--i:${Math.min(i, 12)}">${av(m, 'lg')}<b>${E(m.n)}${m.me ? ' (you)' : ''}</b>
      <small>${m.admin ? `<em class="c-role">${E(m.role)}</em>` : `Level ${m.lvl} · ${E(lvlName(m.lvl - 1))}`}</small>
      <span class="c-ptags">${(m.p || []).slice(0, 3).map(p => { const P = d.pillars.find(x => x.id === p); return P ? `<i>${P.icon} ${E(P.name)}</i>` : ''; }).join('')}</span>
      <span class="c-mon ${m.on ? 'on' : ''}">${m.on ? 'Online' : `Joined ${E(m.joined || '')}`}</span></button>`).join('') || '<div class="c-empty"><span>🔎</span><h3>No members found</h3></div>';
  };
  paint();
  main.addEventListener('input', e => { if (e.target.matches('.c-search input')) { q = e.target.value.toLowerCase().trim(); paint(); } });
  main.addEventListener('click', e => {
    const fb = e.target.closest('[data-f]'); if (fb && fb.closest('.c-filt')) { f = fb.dataset.f; $$('.c-filt .chip', main).forEach(b => b.classList.toggle('on', b === fb)); paint(); return; }
    const mc = e.target.closest('[data-m]'); if (mc) drawer(mem(mc.dataset.m), root);
  });
  if (arg && arg.startsWith('m-')) drawer(mem(arg.slice(2)), root);
}
function drawer(m, root) {
  const d = D(); $$('.c-drawer', root).forEach(x => x.remove());
  const posts = allPosts().filter(p => p.a === m.id).length;
  const likes = m.me ? myPts() : m.pts;
  root.insertAdjacentHTML('beforeend', `<div class="c-drawer" role="dialog" aria-label="Member profile"><div class="c-dscrim" data-x></div><div class="c-dpanel">
    <button class="c-x" data-x aria-label="Close">×</button>
    <div class="c-dcov"></div>${av(m, 'xl')}<h3>${E(m.n)}${m.admin ? ` <em class="c-role">${E(m.role)}</em>` : ''}</h3>
    <p class="c-dlv">Level ${m.lvl} · ${E(lvlName(m.lvl - 1))} · ${m.on ? 'Online' : 'Offline'}</p>
    <p>${E(m.bio || '')}</p>
    <div class="c-dstats"><span><b>${fmt(likes)}</b>Points</span><span><b>${posts || 1 + hash(m.n) % 9}</b>Posts</span><span><b>${E(m.joined || '')}</b>Joined</span></div>
    <div class="c-ptags">${(m.p || []).map(p => { const P = d.pillars.find(x => x.id === p); return P ? `<i>${P.icon} ${E(P.name)}</i>` : ''; }).join('')}</div>
    ${m.me ? '<a class="btn c-wide" href="#community-leaderboard">See my level</a>' : `<button class="btn c-wide" data-chat="${m.id}">${ic('chat', 18)} Message</button>`}</div></div>`);
  const dr = $('.c-drawer', root); requestAnimationFrame(() => dr.classList.add('open'));
  dr.addEventListener('click', e => {
    if (e.target.closest('[data-x]')) { dr.classList.remove('open'); setTimeout(() => dr.remove(), 350); }
    const c = e.target.closest('[data-chat]'); if (c) { const th = S.get('threads', []); if (!th.includes(c.dataset.chat)) { th.push(c.dataset.chat); S.set('threads', th); } PMA.go('community-chat-' + c.dataset.chat); }
  });
}

/* ===================================================================== LEADERBOARD */
function board(tab) {
  const ms = D().members.filter(m => !m.admin);
  const f = { '7': .07, '30': .26, all: 1 }[tab] || 1;
  const rows = ms.map(m => ({ m, s: Math.max(1, Math.round(m.pts * f + (tab === 'all' ? 0 : (hash(m.n + tab) % 11)))) }));
  const bonus = S.get('pts', 0);
  rows.push({ m: mem('me'), s: tab === 'all' ? myPts() : tab === '30' ? 9 + bonus : 4 + bonus });
  return rows.sort((a, b) => b.s - a.s);
}
function boardView(main) {
  const d = D(), L = myLevel(), pts = myPts(), nxt = d.levelPts[L + 1], prev = d.levelPts[L], pc = Math.round((pts - prev) / (nxt - prev) * 100);
  let tab = S.get('lbtab', '30');
  main.innerHTML = `<div class="c-vhead"><div><h2>Leaderboard</h2><p>1 point for every like your posts and comments receive. 9 Levels.</p></div></div>
    <div class="c-lbtop">
      <div class="c-mycard rv">${av(mem('me'), 'xl')}<div class="c-myinfo"><small>Your level</small><h3>Level ${L + 1} · <span class="acc">${E(lvlName(L))}</span></h3>
        <div class="c-prog big"><i style="--w:${pc}%"></i></div><p><b>${pts} points</b> · ${nxt - pts} points to Level ${L + 2} (${E(lvlName(L + 1))})</p>
        <div class="c-unlockn">${ic('lock', 15)} Courses unlock at Level 3: <b>Business Mindset Masterclass</b></div></div></div>
      <div class="c-levels rv">${d.levels.map((n, i) => `<div class="c-lvl ${i <= L ? 'got' : ''} ${i === L ? 'cur' : ''}"><span class="c-lvn">${ic('lv' + i, 18)}</span><div><b>${E(n)}</b><small>${d.levelShare[i]}% of members${i === 2 ? ' · unlocks a course' : ''}</small></div>${i > L ? ic('lock', 14) : ic('check', 14)}</div>`).join('')}</div>
    </div>
    <div class="c-lbhead"><div class="c-seg" role="tablist">${[['7', '7-day'], ['30', '30-day'], ['all', 'All-time']].map(([k, t]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}" role="tab">${t}</button>`).join('')}</div><small class="c-hint">Updated live · admins not ranked</small></div>
    <div class="c-lb"></div>`;
  const paint = () => {
    const rows = board(tab), top = rows.slice(0, 3), rest = rows.slice(3, 12), myRank = rows.findIndex(r => r.m.me) + 1;
    $('.c-lb', main).innerHTML = `<div class="c-podium">${[1, 0, 2].map(i => top[i] ? `<div class="c-pod p${i + 1}">${av(top[i].m, 'lg')}<b>${E(top[i].m.n)}</b><small>Level ${top[i].m.lvl}</small><span class="c-pbar2"><em>${['🥇', '🥈', '🥉'][i]}</em><strong>+${fmt(top[i].s)}</strong></span></div>` : '').join('')}</div>
      <div class="c-lbl">${rest.map((r, i) => `<div class="c-lbr ${r.m.me ? 'me' : ''}" style="--i:${i}"><i>${i + 4}</i>${av(r.m, 'sm')}<span><b>${E(r.m.n)}${r.m.me ? ' (you)' : ''}</b><small>Level ${r.m.lvl} · ${E(lvlName(r.m.lvl - 1))}</small></span><strong>+${fmt(r.s)}</strong></div>`).join('')}
      ${myRank > 12 ? `<div class="c-lbr me"><i>${myRank}</i>${av(mem('me'), 'sm')}<span><b>${E(meName())} (you)</b><small>Level ${L + 1}</small></span><strong>+${rows[myRank - 1].s}</strong></div>` : ''}</div>`;
  };
  paint();
  main.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; tab = b.dataset.tab; S.set('lbtab', tab); $$('[data-tab]', main).forEach(x => x.classList.toggle('on', x === b)); paint(); });
}

/* ===================================================================== CHATS (1:1) */
function threadIds() { const base = (D().chats || []).map(c => c.id); return [...base, ...S.get('threads', []).filter(x => !base.includes(x))]; }
function thread(id) {
  const c = (D().chats || []).find(x => x.id === id);
  return { id, msgs: S.get('chat.' + id, null) || (c ? c.msgs : [{ me: false, b: 'Hey! Good to connect here 👋', t: 'Now' }]), replies: c ? c.replies : ['Good to hear from you!', 'Let us keep each other accountable 💪', 'Proud of you for reaching out.'] };
}
const bars = seed => Array.from({ length: 26 }, (_, i) => `<i style="--h:${20 + ((hash(seed + i) % 80))}%"></i>`).join('');
const voiceHTML = (dur, seed) => `<div class="c-voice"><button data-act="vplay" data-dur="${dur}" aria-label="Play voice note">${ic('play', 16)}</button><span class="c-wave">${bars(seed)}</span><small>${dur}</small></div>`;
const msgHTML = (m, i, fresh) => `<div class="c-msg ${m.me ? 'me' : ''} ${fresh ? 'c-new' : ''}">${m.voice ? voiceHTML(m.voice, 'v' + i + m.voice) : `<p>${E(m.b)}</p>`}<time>${E(m.t)}</time></div>`;
function chatsView(main, arg, root) {
  const ids = threadIds(), wide = matchMedia('(min-width:901px)').matches;
  const cur = arg || (wide ? ids[0] : null);
  if (cur) S.set('read.' + cur, true);
  main.innerHTML = `<div class="c-chats ${arg ? 'open' : ''}">
    <div class="c-clist"><div class="c-clh"><h2>Chats</h2><small>1:1 direct messages with members</small></div>
      <label class="c-search">${ic('search', 17)}<input placeholder="Search chats" aria-label="Search chats"></label>
      <div class="c-threads">${ids.map(id => { const m = mem(id), t = thread(id), last = t.msgs[t.msgs.length - 1], c = (D().chats || []).find(x => x.id === id); const un = c && c.unread && !S.get('read.' + id, false);
        return `<a href="#community-chat-${id}" class="c-thr ${id === cur ? 'on' : ''}" data-n="${E(m.n.toLowerCase())}">${av(m, 'sm')}<span><b>${E(m.n)}${m.admin ? `<em class="c-role">${E(m.role)}</em>` : ''}</b><small>${last.voice ? '🎤 Voice note' : E(last.b)}</small></span><span class="c-tm"><small>${E(last.t)}</small>${un ? `<i class="c-badge">${c.unread}</i>` : ''}</span></a>`; }).join('')}</div></div>
    <div class="c-thread">${cur ? threadHTML(cur) : `<div class="c-empty"><span>💬</span><h3>Pick a chat</h3><p>Chats are private 1:1 messages between members.</p></div>`}</div></div>`;
  if (!cur) return;
  const msgs = $('.c-msgs', main), sc = () => { msgs.scrollTop = msgs.scrollHeight; };
  sc();
  const t = thread(cur); let ri = S.get('ri.' + cur, 0), rec = null;
  const save = () => S.set('chat.' + cur, t.msgs);
  const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const push = (m) => { t.msgs.push(m); save(); $('.c-typing', msgs) && $('.c-typing', msgs).remove(); msgs.insertAdjacentHTML('beforeend', msgHTML(m, t.msgs.length, true)); sc(); };
  const reply = () => {
    later(() => { msgs.insertAdjacentHTML('beforeend', `<div class="c-typing"><i></i><i></i><i></i><small>${E(mem(cur).n.split(' ')[0])} is typing…</small></div>`); sc(); }, 700);
    later(() => { push({ me: false, b: t.replies[ri++ % t.replies.length], t: now() }); S.set('ri.' + cur, ri); }, 2300);
  };
  main.addEventListener('submit', e => {
    if (!e.target.matches('.c-cmp')) return; e.preventDefault();
    if (!me()) return openJoin(location.hash.slice(1));
    const i = $('input', e.target), v = i.value.trim(); if (!v) return; i.value = '';
    push({ me: true, b: v, t: now() }); reply();
  });
  main.addEventListener('input', e => { if (e.target.matches('.c-search input')) { const q = e.target.value.toLowerCase(); $$('.c-thr', main).forEach(a => a.hidden = !a.dataset.n.includes(q)); } });
  main.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'vplay') playVoice(b);
    if (b.dataset.act === 'rec') {
      if (!me()) return openJoin(location.hash.slice(1));
      const f = b.closest('.c-cmp');
      if (!rec) { let s = 0; f.classList.add('rec'); $('.c-rect', f).textContent = '0:00'; rec = setInterval(() => { s++; $('.c-rect', f).textContent = `0:${String(s).padStart(2, '0')}`; }, 1000); timers.add(rec); }
      else { const s = Math.max(1, parseInt($('.c-rect', f).textContent.split(':')[1], 10)); clearInterval(rec); timers.delete(rec); rec = null; f.classList.remove('rec'); push({ me: true, voice: `0:${String(s).padStart(2, '0')}`, t: now() }); reply(); }
    }
  });
}
function threadHTML(id) {
  const m = mem(id), t = thread(id);
  return `<header class="c-th"><a class="c-back" href="#community-chats" aria-label="Back to chats">${ic('back', 20)}</a>${av(m, 'sm')}<div><b>${E(m.n)}${m.admin ? `<em class="c-role">${E(m.role)}</em>` : ''}</b><small>${m.on ? 'Online' : 'Active 2h ago'} · Level ${m.lvl}</small></div><span class="c-ptag">1:1 Chat</span></header>
    <div class="c-msgs"><div class="c-day">Today</div>${t.msgs.map((x, i) => msgHTML(x, i)).join('')}</div>
    <form class="c-cmp"><button type="button" class="c-mic" data-act="rec" aria-label="Record voice note">${ic('mic', 20)}</button><span class="c-recui">Recording <b class="c-rect">0:00</b> · tap the mic to send</span>
      <input placeholder="Message ${E(m.n.split(' ')[0])}…" aria-label="Message" maxlength="500"><button class="c-send" aria-label="Send">${ic('send', 19)}</button></form>`;
}
function playVoice(b) {
  const v = b.closest('.c-voice'); if (v.classList.contains('playing')) return;
  const dur = b.dataset.dur.split(':'), secs = Math.min(6, (+dur[0]) * 60 + (+dur[1]));
  v.classList.add('playing'); b.innerHTML = ic('pause', 16); v.style.setProperty('--dur', secs + 's');
  setTimeout(() => { v.classList.remove('playing'); b.innerHTML = ic('play', 16); }, secs * 1000);
}

/* ===================================================================== ABOUT */
function aboutView(main) {
  const d = D();
  main.innerHTML = `<div class="c-about">
    <div class="c-abhero rv">${appCov() ? `<img src="assets/${appCov()}" alt="">` : ''}<div>${groupLogo('xl')}<h2>PMA Life Community</h2><p>${E(d.groups[0].desc)}</p>
      <div class="c-gstats"><span><b>${fmt(d.memberCount)}</b>Members</span><span><b>${d.online}</b>Online</span><span><b>Free</b>Group</span><span><b>${d.channels.length}</b>Channels</span></div></div></div>
    <div class="c-abgrid">
      ${video(broll('about', 5), 'c-abvid rv')}
      <div class="c-rcard rv"><h3>What we cover</h3>${d.pillars.map(p => `<div class="c-abp"><span>${p.icon}</span><div><b>${E(p.name)}</b><small>${E(p.line)}</small></div></div>`).join('')}</div>
      <div class="c-rcard rv"><h3>Group rules</h3><ol class="c-rules">${d.rules.map(r => `<li>${E(r)}</li>`).join('')}</ol></div>
      <div class="c-rcard rv"><h3>Admins</h3>${d.members.filter(m => m.admin).map(m => `<div class="c-abp">${av(m, 'sm')}<div><b>${E(m.n)} <em class="c-role">${E(m.role)}</em></b><small>${E(m.bio)}</small></div></div>`).join('')}</div>
      <div class="c-rcard rv"><h3>Groups</h3>${d.groups.map(g => `<div class="c-abp">${groupLogo(g.paid ? 'gold sm' : 'sm')}<div><b>${E(g.name)}</b><small>${E(g.tag)} · ${E(g.desc)}</small></div></div>`).join('')}<a class="btn c-wide" href="#community-pricing">See Pricing Plans</a></div>
      <div class="c-rcard rv"><h3>Start over</h3><p>Your posts, likes and progress are saved in this browser.</p><button class="btn ghost c-wide" data-act="reset">Reset</button></div>
    </div></div>`;
  main.addEventListener('click', e => {
    if (!e.target.closest('[data-act=reset]')) return;
    Object.keys(localStorage).filter(k => k.startsWith('pma.c.')).forEach(k => localStorage.removeItem(k));
    live.arrived = []; live.bonus = {}; PMA.toast('Reset done', '↺'); PMA.go('community');
  });
}

/* ===================================================================== ROUTES */
/* #view persists between routes, so every render gets a fresh root (listeners die with it) */
const fresh = el => { const r = document.createElement('div'); r.className = 'c-root'; el.appendChild(r); return r; };
PMA.route('community', el => landing(fresh(el)));
PMA.route('community-*', (view, param) => {
  const p = param || '', el = fresh(view);
  if (p === 'pricing') return pricing(el);
  if (p === 'app') return app(el, 'feed', 'all');
  if (p.startsWith('ch-')) return app(el, 'feed', p.slice(3));
  if (p.startsWith('course-')) return app(el, 'course', p.slice(7));
  if (p.startsWith('chat-')) return app(el, 'chats', p.slice(5));
  if (p.startsWith('members')) return app(el, 'members', p.slice(8));
  if (['learning', 'events', 'leaderboard', 'chats', 'about'].includes(p)) return app(el, p);
  return landing(el);
});
}
