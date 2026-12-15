/* PMA Life - HOME page (section "home", CSS prefix h-).
   Same file in A and B; design language switches on body[data-variant]:
   A "Obsidian" = night scene, neon rim light, pop-out trip cards, typewriter quote, slow premium motion.
   B "Daylight" = bright bento, deep-green tree on a lime globe, bouncy pops, stickers, pop-out cards.
   Sections: hero (growing bonsai), pillars, quote of the day, reels, trips carousel, shop teaser,
   PMA path, PMA Score quiz, community pulse, final CTA + promo pop-up. */
(() => {
const V = document.body.dataset.variant === 'B' ? 'B' : 'A'; // F (light) runs A's layout and motion
const LIGHT = document.body.dataset.variant === 'F';
const H = () => (window.PMA_DATA && window.PMA_DATA.home) || {};
const esc = s => PMA.esc(s);
const img = p => p ? PMA.img(p) : '';
const reduced = () => PMA.reduced;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeBack = (t, s = 1.7) => { t = t - 1; return t * t * ((s + 1) * t + s) + 1; };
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

/* small seeded random so the tree is identical every visit */
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* Run fn when el is on screen; returns {on, stop}. Used to pause canvas / three.js / video work off-screen. */
function visible(el, fn, margin = '120px') {
  const st = { on: false };
  const io = new IntersectionObserver(es => es.forEach(e => { st.on = e.isIntersecting; fn && fn(st.on); }), { rootMargin: margin });
  io.observe(el); st.stop = () => io.disconnect(); return st;
}

/* ===================================================================================
   1. THE BONSAI TREE (canvas 2D, procedural growth, both variations)
   World box 1000 x 760 (y from 60 to 820), shaped after the PMA logo:
   S-curved trunk on a mound, wide flat canopy pads, green globe behind.
   =================================================================================== */
function buildTree() {
  const R = rng(7);
  const nodes = []; const segs = []; const pads = []; const twigs = [];
  // Catmull-Rom resample of a control polyline into evenly spaced points
  const spline = (pts, step = 14) => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]); const n = Math.max(2, Math.round(len / step));
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
                  0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]);
      }
    }
    out.push(pts[pts.length - 1]); return out;
  };
  // a branch = chain of nodes; returns node indices
  const chain = (parentIdx, pts, w0, w1, kind = 'b') => {
    const P = parentIdx == null ? null : nodes[parentIdx];
    const sp = spline(P ? [[P.x, P.y], ...pts] : pts);
    const ids = [];
    let prev = parentIdx, dist = P ? P.d : 0;
    sp.forEach((p, i) => {
      if (P && i === 0) { ids.push(parentIdx); return; }
      const q = prev == null ? null : nodes[prev];
      if (q) dist += Math.hypot(p[0] - q.x, p[1] - q.y);
      const f = i / (sp.length - 1);
      const n = { x: p[0], y: p[1], w: w0 + (w1 - w0) * Math.pow(f, 0.8), d: dist, flex: 0, kind };
      nodes.push(n); const idx = nodes.length - 1;
      if (prev != null) segs.push({ a: prev, b: idx, kind });
      ids.push(idx); prev = idx;
    });
    return ids;
  };
  // trunk: S-curve from the mound up to the crown
  const trunk = chain(null, [[548, 752], [520, 690], [478, 628], [452, 572], [458, 516], [492, 466], [502, 412], [478, 358], [440, 312], [420, 272]], 96, 26, 't');
  const at = y => trunk.reduce((b, i) => Math.abs(nodes[i].y - y) < Math.abs(nodes[b].y - y) ? i : b, trunk[0]);
  // limbs (control points) ending under each foliage pad; pad = [cx, cy, rx, ry]
  const limbs = [
    { from: at(600), pts: [[400, 580], [320, 570], [240, 566], [190, 560]], w: 26, pad: [205, 528, 170, 62] },          // big low left pad
    { from: at(500), pts: [[430, 470], [360, 440], [300, 418], [262, 404]], w: 20, pad: [272, 372, 118, 52] },          // left mid pad
    { from: at(470), pts: [[560, 470], [640, 462], [720, 452], [776, 444]], w: 22, pad: [775, 418, 185, 58] },          // right pad
    { from: at(650), pts: [[580, 630], [650, 600], [720, 572], [760, 560]], w: 16, pad: [770, 540, 92, 30] },           // small right-low pad
    { from: at(372), pts: [[520, 330], [580, 296], [610, 270]], w: 14, pad: [612, 252, 118, 56] },                      // crown right
    { from: trunk[trunk.length - 1], pts: [[380, 250], [340, 236], [320, 232]], w: 13, pad: [322, 214, 128, 60] },     // crown left
    { from: trunk[trunk.length - 1], pts: [[440, 220], [462, 190], [470, 176]], w: 13, pad: [470, 164, 150, 66] }      // crown top
  ];
  const maxD = { v: 0 };
  limbs.forEach((L, li) => {
    const ids = chain(L.from, L.pts, Math.min(L.w * 1.25, nodes[L.from].w * 0.72), 5);
    const end = ids[ids.length - 1];
    const [cx, cy, rx, ry] = L.pad;
    // fine twigs fanning up into the pad
    const tips = [];
    const nt = 3 + Math.round(rx / 60);
    for (let k = 0; k < nt; k++) {
      const base = ids[Math.max(1, ids.length - 1 - Math.floor(R() * Math.min(5, ids.length - 1)))];
      const B = nodes[base];
      const tx = cx + (R() * 2 - 1) * rx * 0.85, ty = cy + ry * 0.12 + R() * ry * 0.15;
      const mx = (B.x + tx) / 2 + (R() - .5) * 30, my = Math.max(B.y, ty) + 6;
      const tid = chain(base, [[mx, my], [tx, ty]], Math.min(6, B.w * 0.6), 1.6, 'tw');
      tips.push(tid[tid.length - 1]);
    }
    // foliage: many small scalloped clusters in a flat-bottomed dome (bonsai pad), layered back to front
    const puffs = [];
    const count = Math.round(26 + rx * 0.34);
    const base = cy + ry * 0.42;
    for (let k = 0; k < count; k++) {
      const u = (R() * 2 - 1), dome = Math.sqrt(1 - u * u * 0.94);
      const x = cx + u * rx * 0.94;
      let r = (8 + R() * 13) * (0.6 + 0.55 * dome) * (rx > 140 ? 1.12 : 0.95);
      let y = base - r * 0.55 - R() * ry * 1.1 * dome;
      const anchor = tips[Math.floor(R() * tips.length)] ?? end;
      // scalloped fringe: little leaf clumps around the upper rim of each cluster
      const fr = []; const nf = 3 + Math.floor(R() * 4);
      for (let f = 0; f < nf; f++) { const a = Math.PI * (1.05 + R() * 0.9); fr.push([Math.cos(a) * (0.82 + R() * 0.3), Math.sin(a) * (0.82 + R() * 0.3), 0.22 + R() * 0.2]); }
      fr.push([-1.05, 0.25, 0.2 + R() * 0.12], [1.05, 0.25, 0.2 + R() * 0.12]);
      puffs.push({ x, y, r, anchor, fr, delay: R() * 0.5 + (1 - dome) * 0.3, layer: R() < 0.3 ? 0 : 1, hi: R() });
    }
    puffs.sort((a, b) => a.layer - b.layer || b.y - a.y);
    pads.push({ i: li, cx, cy, rx, ry, puffs, end });
  });
  nodes.forEach(n => { maxD.v = Math.max(maxD.v, n.d); });
  // flex: how much a node sways (0 at the root, more toward the tips)
  nodes.forEach(n => { n.flex = Math.pow(clamp((760 - n.y) / 560, 0, 1), 1.6) + n.d / maxD.v * 0.4; });
  return { nodes, segs, pads, maxD: maxD.v };
}

function treeHero(box) {
  const cvs = box.querySelector('canvas');
  const ctx = cvs.getContext('2d');
  const T = buildTree();
  const sil = document.createElement('canvas'), sctx = sil.getContext('2d');   // silhouette layer (A rim-light trick)
  const tint = document.createElement('canvas'), tctx = tint.getContext('2d');
  const glow = document.createElement('canvas'), gctx = glow.getContext('2d');
  const R = rng(99);
  const parts = Array.from({ length: V === 'A' ? 46 : 26 }, () => ({ x: R() * 1000, y: 60 + R() * 760, z: 0.3 + R() * 0.9, s: R(), p: R() * 6.28, leaf: R() < (V === 'A' ? 0.2 : 0.75) }));
  const stars = V === 'A' ? Array.from({ length: 90 }, () => ({ x: R() * 1000, y: 60 + R() * 520, r: R() * 1.3 + 0.2, p: R() * 6.28 })) : [];
  let W = 0, Hh = 0, k = 1, dpr = 1, raf = 0, t0 = 0, last = 0, running = false;
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  const GROW = reduced() ? 0 : 3.4;           // seconds of growth
  const VB = { x: 0, y: 60, w: 1000, h: 760 };

  function size() {
    const r = cvs.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(10, r.width); Hh = Math.max(10, r.height);
    [cvs, sil, tint].forEach(c => { c.width = Math.round(W * dpr); c.height = Math.round(Hh * dpr); });
    glow.width = Math.max(8, Math.round(W / 10)); glow.height = Math.max(8, Math.round(Hh / 10));
    k = Math.min(W / VB.w, Hh / VB.h);
  }
  // world -> pixel transform with a parallax offset per layer
  const setT = (c, depth) => {
    const ox = (W - VB.w * k) / 2 + mx * depth * 18, oy = (Hh - VB.h * k) / 2 + my * depth * 12;
    c.setTransform(dpr * k, 0, 0, dpr * k, dpr * (ox - VB.x * k), dpr * (oy - VB.y * k));
  };

  function draw(now) {
    if (!t0) t0 = now;
    const t = (now - t0) / 1000; last = now;
    mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
    const grow = GROW ? clamp(t / GROW, 0, 1) : 1;
    const front = easeOut(grow) * T.maxD * 1.02;
    const thick = GROW ? 0.45 + 0.55 * easeOut(clamp(t / (GROW + 0.8), 0, 1)) : 1;
    const swayT = reduced() ? 0 : t;
    const swayAmt = reduced() ? 0 : clamp((t - GROW * 0.6) / 2, 0, 1);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cvs.width, cvs.height);

    /* --- globe --- */
    const gx = 505, gy = 448, gr = 300;
    const breathe = 1 + Math.sin(t * 0.9) * 0.025;
    const lit = GROW ? easeOut(clamp((t - 0.2) / 1.6, 0, 1)) : 1;
    setT(ctx, -0.6);
    if (V === 'A') {
      stars.forEach(s => { ctx.globalAlpha = (0.35 + 0.35 * Math.sin(t * 1.3 + s.p)) * lit; ctx.fillStyle = '#d8ffe0'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.29); ctx.fill(); });
      ctx.globalAlpha = 1;
      let g = ctx.createRadialGradient(gx, gy, gr * 0.6, gx, gy, gr * 1.65 * breathe);
      g.addColorStop(0, `rgba(60,240,74,${0.34 * lit})`); g.addColorStop(0.45, `rgba(60,240,74,${0.09 * lit})`); g.addColorStop(1, 'rgba(60,240,74,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, gr * 1.7, 0, 6.29); ctx.fill();
      g = ctx.createRadialGradient(gx - gr * 0.35, gy - gr * 0.4, gr * 0.05, gx, gy, gr);
      g.addColorStop(0, `rgba(190,255,170,${lit})`); g.addColorStop(0.35, `rgba(60,200,70,${lit})`); g.addColorStop(0.8, `rgba(10,70,28,${lit})`); g.addColorStop(1, `rgba(4,30,12,${lit})`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, gr * (0.92 + 0.08 * lit), 0, 6.29); ctx.fill();
      // light band across the globe like the logo
      ctx.save(); ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 6.29); ctx.clip();
      ctx.globalAlpha = 0.22 * lit; ctx.fillStyle = '#d9ffcf'; ctx.translate(gx, gy); ctx.rotate(-0.6 + Math.sin(t * 0.2) * 0.05);
      ctx.fillRect(-gr, -gr * 0.12, gr * 2, gr * 0.18); ctx.globalAlpha = 0.1 * lit; ctx.fillRect(-gr, gr * 0.14, gr * 2, gr * 0.08); ctx.restore();
      ctx.globalAlpha = lit; ctx.strokeStyle = `rgba(120,255,130,${0.55 * breathe - 0.2})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 6.29); ctx.stroke(); ctx.globalAlpha = 1;
    } else {
      let g = ctx.createRadialGradient(gx, gy, gr * 0.8, gx, gy, gr * 1.5 * breathe);
      g.addColorStop(0, `rgba(166,242,58,${0.45 * lit})`); g.addColorStop(1, 'rgba(166,242,58,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, gr * 1.55, 0, 6.29); ctx.fill();
      const s = 0.6 + 0.4 * easeBack(lit, 2.2);
      g = ctx.createRadialGradient(gx - gr * 0.4, gy - gr * 0.45, gr * 0.05, gx, gy, gr);
      g.addColorStop(0, '#f4ffd9'); g.addColorStop(0.35, '#c6f75f'); g.addColorStop(0.75, '#86d83a'); g.addColorStop(1, '#4fae35');
      ctx.globalAlpha = lit; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, gr * s, 0, 6.29); ctx.fill();
      // orbit ring
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(-0.35); ctx.scale(1, 0.26);
      ctx.strokeStyle = 'rgba(11,61,34,.25)'; ctx.lineWidth = 3; ctx.setLineDash([2, 14]); ctx.lineDashOffset = -t * 30;
      ctx.beginPath(); ctx.arc(0, 0, gr * 1.22, 0, 6.29); ctx.stroke(); ctx.restore(); ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    /* --- tree into the silhouette layer --- */
    const tc = V === 'A' ? sctx : ctx;
    if (V === 'A') { sctx.setTransform(1, 0, 0, 1, 0, 0); sctx.clearRect(0, 0, sil.width, sil.height); }
    setT(tc, 0);
    // mound
    const ink = V === 'A' ? '#020403' : '#0b3d22';
    tc.fillStyle = ink;
    if (LIGHT) { // F (light): a small island mound under the tree instead of a full-width black ground
      tc.beginPath(); tc.moveTo(250, 772); tc.bezierCurveTo(340, 770, 400, 738, 470, 730); tc.bezierCurveTo(560, 724, 640, 738, 720, 752); tc.bezierCurveTo(780, 764, 830, 770, 880, 772); tc.bezierCurveTo(700, 784, 420, 784, 250, 772); tc.closePath(); tc.fill();
    } else {
    tc.beginPath(); tc.moveTo(-400, 1400); tc.lineTo(-400, 770); tc.bezierCurveTo(250, 768, 380, 736, 470, 730); tc.bezierCurveTo(560, 724, 640, 738, 720, 752);
    tc.bezierCurveTo(820, 766, 900, 768, 1400, 770); tc.lineTo(1400, 1400); tc.closePath(); tc.fill();
    }
    if (V === 'B') { tc.fillStyle = '#0e4f2c'; tc.beginPath(); tc.moveTo(330, 750); tc.bezierCurveTo(420, 734, 520, 726, 640, 742); tc.lineTo(330, 750); tc.fill(); }
    // root flare (nebari) where the trunk meets the mound
    tc.fillStyle = ink; tc.beginPath(); tc.moveTo(470, 766); tc.bezierCurveTo(505, 752, 512, 712, 516, 690); tc.lineTo(578, 700);
    tc.bezierCurveTo(580, 730, 600, 752, 650, 768); tc.closePath(); tc.fill();
    // node positions with sway
    const P = T.nodes.map((n, i) => {
      const ph = t * 0.8 + n.y * 0.004;
      return { x: n.x + Math.sin(swayT * 0.7 + n.y * 0.003) * 7 * n.flex * swayAmt + mx * n.flex * 5, y: n.y + Math.cos(ph) * 1.6 * n.flex * swayAmt };
    });
    // branches (partially drawn while growing)
    tc.lineCap = 'round'; tc.lineJoin = 'round';
    const drawSegs = (color, wmul, kindFilter) => {
      tc.strokeStyle = color;
      for (const s of T.segs) {
        if (kindFilter && !kindFilter(s)) continue;
        const A = T.nodes[s.a], B = T.nodes[s.b];
        if (front <= A.d) continue;
        const f = clamp((front - A.d) / Math.max(0.01, B.d - A.d), 0, 1);
        const pa = P[s.a], pb = P[s.b];
        tc.lineWidth = Math.max(1, B.w * thick * wmul);
        tc.beginPath(); tc.moveTo(pa.x, pa.y); tc.lineTo(pa.x + (pb.x - pa.x) * f, pa.y + (pb.y - pa.y) * f); tc.stroke();
      }
    };
    drawSegs(ink, 1);
    if (V === 'B') { // bark highlight on the left edge
      tc.lineCap = 'round'; tc.strokeStyle = '#1d6a3c';
      for (const s of T.segs) { if (s.kind === 'tw') continue; const A = T.nodes[s.a], B = T.nodes[s.b]; if (front <= A.d) continue;
        const f = clamp((front - A.d) / Math.max(0.01, B.d - A.d), 0, 1), pa = P[s.a], pb = P[s.b], o = B.w * thick * 0.22;
        tc.lineWidth = Math.max(1, B.w * thick * 0.22); tc.beginPath(); tc.moveTo(pa.x - o, pa.y - o * 0.3); tc.lineTo(pa.x - o + (pb.x - pa.x) * f, pa.y - o * 0.3 + (pb.y - pa.y) * f); tc.stroke(); }
    }
    // foliage pads
    const popDur = V === 'B' ? 0.6 : 0.7;
    T.pads.forEach(pad => {
      const pts = pad.puffs.map(p => {
        const an = T.nodes[p.anchor];
        const start = (GROW ? (an.d / (T.maxD * 1.02)) : 0) * GROW * 0.75 + p.delay * (GROW ? 1 : 0) + (GROW ? 0.35 : 0);
        const lt = GROW ? clamp((t - start) / popDur, 0, 1) : 1;
        const sc = lt <= 0 ? 0 : (V === 'B' ? easeBack(lt, 2.6) : easeBack(lt, 1.1));
        const d = P[p.anchor], o = T.nodes[p.anchor];
        return { x: p.x + (d.x - o.x) * 1.1, y: p.y + (d.y - o.y), r: p.r * sc, p };
      });
      // one path per colour layer (fast): cluster circle + its fringe clumps
      const blob = (sx, sy, rm, filt) => { tc.beginPath(); pts.forEach(q => { if (q.r < 0.6 || (filt && !filt(q))) return; const r = q.r * rm, x = q.x + sx * q.r, y = q.y + sy * q.r;
        tc.moveTo(x + r, y); tc.arc(x, y, r, 0, 6.29); q.p.fr.forEach(f => { const fx = x + f[0] * r, fy = y + f[1] * r, fr = f[2] * r; tc.moveTo(fx + fr, fy); tc.arc(fx, fy, fr, 0, 6.29); }); }); tc.fill(); };
      if (V === 'A') { tc.fillStyle = ink; blob(0, 0, 1); }
      else {
        // B: layered pads - dark back layer, deep green body, lit tops, lime specks
        tc.fillStyle = '#062b17'; blob(0, -0.16, 1.04, q => q.p.layer === 0);
        tc.fillStyle = '#0b4526'; blob(0, 0, 1);
        tc.fillStyle = '#17663a'; blob(-0.14, -0.26, 0.7);
        tc.fillStyle = '#2d8a4a'; blob(-0.26, -0.44, 0.4, q => q.p.hi > 0.4);
        tc.fillStyle = '#A6F23A'; tc.beginPath(); pts.forEach(q => { if (q.r > 6 && q.p.hi > 0.8) { tc.moveTo(q.x - q.r * 0.3 + 2.4, q.y - q.r * 0.6); tc.arc(q.x - q.r * 0.3, q.y - q.r * 0.6, 2.4, 0, 6.29); } }); tc.fill();
      }
    });

    if (V === 'A') {
      // rim light: neon copy of the silhouette, offset toward the globe light, blurred glow + crisp edge, then the silhouette on top
      tctx.setTransform(1, 0, 0, 1, 0, 0); tctx.clearRect(0, 0, tint.width, tint.height);
      tctx.globalCompositeOperation = 'source-over'; tctx.drawImage(sil, 0, 0);
      tctx.globalCompositeOperation = 'source-in'; tctx.fillStyle = '#3CF04A'; tctx.fillRect(0, 0, tint.width, tint.height);
      tctx.globalCompositeOperation = 'source-over';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const glowA = lit * (0.75 + 0.25 * Math.sin(t * 0.9));
      // soft glow without ctx.filter (Safari ignores it, and it is slow on phones): shrink the tinted copy, then scale it back up smoothed
      gctx.setTransform(1, 0, 0, 1, 0, 0); gctx.clearRect(0, 0, glow.width, glow.height); gctx.drawImage(tint, 0, 0, glow.width, glow.height);
      ctx.imageSmoothingEnabled = true; ctx.globalAlpha = 0.7 * glowA; ctx.drawImage(glow, 0, 0, cvs.width, cvs.height);
      ctx.globalAlpha = 0.9 * glowA; ctx.drawImage(tint, -2.2 * dpr, -2.2 * dpr);
      ctx.globalAlpha = 1; ctx.drawImage(sil, 0, 0);
    }

    /* --- particles: A neon spores rising, B leaves drifting down --- */
    const pl = GROW ? clamp((t - GROW * 0.5) / 1.5, 0, 1) : 1;
    if (pl > 0) {
      setT(ctx, 1.1);
      parts.forEach(p => {
        const sp = reduced() ? 0 : t;
        let x, y;
        if (V === 'A') { y = 820 - ((p.y + sp * 14 * p.z) % 760); x = p.x + Math.sin(sp * 0.6 + p.p) * 18; }
        else { y = 60 + ((p.y + sp * 22 * p.z) % 760); x = p.x + Math.sin(sp * 0.9 + p.p) * 30; }
        const a = pl * (0.35 + 0.65 * Math.abs(Math.sin(sp * 0.7 + p.p)));
        ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a;
        if (p.leaf) {
          ctx.rotate(sp * (0.6 + p.s) + p.p); ctx.fillStyle = V === 'A' ? '#3CF04A' : (p.s > 0.5 ? '#A6F23A' : '#2f8a45');
          ctx.beginPath(); ctx.ellipse(0, 0, 7 * p.z, 3 * p.z, 0, 0, 6.29); ctx.fill();
        } else {
          const r = (1.2 + p.s * 2.4) * p.z;
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 4);
          g.addColorStop(0, V === 'A' ? 'rgba(170,255,170,1)' : 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(60,240,74,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 4, 0, 6.29); ctx.fill();
        }
        ctx.restore();
      });
      ctx.globalAlpha = 1;
    }
    if (t > GROW + 0.4 && !box.classList.contains('grown')) box.classList.add('grown');
  }

  function loop(now) { if (!running) return; draw(now); raf = requestAnimationFrame(loop); }
  const start = () => { if (running || reduced()) return; running = true; if (last && t0) t0 += performance.now() - last; raf = requestAnimationFrame(loop); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  size();
  const ro = new ResizeObserver(() => { size(); if (!running) draw(performance.now()); }); ro.observe(cvs);
  const vis = visible(box, on => on && !document.hidden ? start() : stop(), '0px');
  const onVis = () => (document.hidden ? stop() : vis.on && start()); document.addEventListener('visibilitychange', onVis);
  const onMove = e => { const r = box.getBoundingClientRect(); tmx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); tmy = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1); };
  const onTilt = e => { if (e.gamma == null) return; tmx = clamp(e.gamma / 30, -1, 1); tmy = clamp((e.beta - 45) / 30, -1, 1); };
  addEventListener('pointermove', onMove, { passive: true }); addEventListener('deviceorientation', onTilt, { passive: true });
  if (reduced()) { draw(performance.now()); box.classList.add('grown'); }
  return () => { stop(); ro.disconnect(); vis.stop(); document.removeEventListener('visibilitychange', onVis); removeEventListener('pointermove', onMove); removeEventListener('deviceorientation', onTilt); };
}

/* ===================================================================================
   PAGE MARKUP
   =================================================================================== */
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

function heroHTML(d) {
  const p = d.hero.proof;
  const tags = [['business', 'Business', 22, 50], ['confidence', 'Confidence', 72, 30], ['health', 'Health', 20, 74], ['fitness', 'Fitness', 78, 62]];
  return `<section class="h-hero">
    <div class="h-hero-bg" aria-hidden="true"></div>
    <div class="h-hero-in">
      <div class="h-hero-copy">
        ${d.hero.kicker ? `<span class="kicker h-up" style="--i:0">${esc(d.hero.kicker)}</span>` : ''}
        <h1 class="h-title"><span class="h-line"><span style="--i:1">A way to</span></span> <span class="h-line"><span style="--i:2"><span class="acc">live life.</span></span></span></h1>
        <p class="h-sub h-up" style="--i:3">${esc(d.hero.sub)}</p>
        ${d.img && d.img.matt ? `<a class="h-host h-up" style="--i:3" href="#h-reels" data-scroll="h-reels">${d.img.hostClip && !reduced() ? `<video src="${img(d.img.hostClip)}" poster="${img(d.img.hostPoster || d.img.matt)}" muted autoplay loop playsinline preload="metadata" aria-label="Matt Milchard"></video>` : `<img src="${img(d.img.matt)}" alt="Matt Milchard">`}<span><b>Hosted by Matt Milchard</b><small>Entrepreneur and founder of PMA Life</small></span></a>` : ''}
        <div class="h-ctas h-up" style="--i:4">
          <a class="btn" href="#community">Join the free community ${svgArrow}</a>
          <a class="btn ghost" href="#h-pillars" data-scroll="h-pillars">See what is inside</a>
        </div>
        <div class="h-proof h-up" style="--i:5">
          <span class="h-avs">${p.initials.map(([i, c], k) => `<i style="--c:${c}">${i}${HERO_FACES[k] ? `<img src="${img(HERO_FACES[k])}" alt="" width="38" height="38" decoding="async" onerror="this.remove()">` : ''}</i>`).join('')}</span>
          <span><b>${p.members}</b> people in the free community<br><span class="h-stars">★★★★★</span> <b>${p.rating}</b> from ${p.reviews} reviews</span>
        </div>
      </div>
      <div class="h-stage" id="h-stage">
        <canvas aria-label="The PMA bonsai tree growing in front of a glowing globe" role="img"></canvas>
        ${tags.map(([h, t, x, y], i) => `<a class="h-tag" href="#${h}" style="left:${x}%;top:${y}%;--i:${i}">${icon(h, 16)}<span>${t}</span></a>`).join('')}
        <div class="h-motto">A way to live life</div>
      </div>
    </div>
    <a class="h-scrollhint" href="#h-pillars" data-scroll="h-pillars" aria-label="Scroll down"><span></span></a>
  </section>`;
}

function pillarsHTML(d) {
  return `<section class="band h-pillars" id="h-pillars">
    <div class="wrap">
      <header class="h-head rv"><span class="kicker">Four ways to live better</span><h2>Four doors. <span class="acc">One way to live.</span></h2>
        <p>Start with the one you need most.</p></header>
      <div class="h-pgrid">
        ${d.pillars.map((p, i) => `<a class="h-door rv" href="#${p.h}" style="--i:${i};--hue:${p.hue};transition-delay:${i * 90}ms">
          <span class="h-door-img">${p.img ? `<img src="${img(p.img)}" alt="" loading="lazy">` : ''}</span>
          <span class="h-door-glare"></span>
          <span class="h-door-num">${icon(p.h, V === 'A' ? 34 : 24)}</span>
          <span class="h-door-body">
            <span class="h-door-tag">${icon(p.h, 18)} ${esc(p.tag)}</span>
            <b>${esc(p.t)}</b>
            <span class="h-door-p">${esc(p.promise)}</span>
            <span class="h-door-foot"><span class="h-count">${p.matt ? `<img class="h-door-matt" src="${img(p.matt)}" alt="" loading="lazy">` : ''}<span>${p.matt ? '<small>with Matt</small>' : ''}${esc(p.count)}</span></span><span class="h-go">Enter ${svgArrow}</span></span>
          </span>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}

function quoteHTML() {
  return `<section class="band h-quote">
    <div class="wrap">
      <div class="h-qbox rv">
        <div class="h-qtop"><span class="kicker">Quote of the day</span><span class="h-qdate" id="h-qdate"></span></div>
        <blockquote class="h-q" aria-live="polite"><span class="h-qmark" aria-hidden="true">“</span><span id="h-qtext"></span></blockquote>
        <div class="h-qby">${H().img && H().img.matt ? `<img class="h-matt" src="${img(H().img.matt)}" alt="Matt Milchard">` : `<img src="assets/brand/${V === 'B' ? 'logo.png' : 'logo.png'}" alt="">`}<span><b>Matt Milchard</b><small>PMA Life</small></span></div>
        <div class="h-qbtns">
          <button class="h-qb" id="h-qlike" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" fill="currentColor"/></svg><span id="h-qlikes">0</span></button>
          <button class="h-qb" id="h-qcopy"><svg viewBox="0 0 24 24" width="20" height="20"><rect x="8" y="8" width="12" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>Copy</button>
          <button class="h-qb h-qnext" id="h-qnext">Next quote ${svgArrow}</button>
        </div>
      </div>
    </div>
  </section>`;
}

/* real member photos in the hero proof stack (same photos as the community page); the initials stay underneath as a fallback */
const HERO_FACES = ['img/people/ali.webp', 'img/people/chris.webp', 'img/people/daniel.webp', 'img/people/liam.webp', 'img/people/george.webp'];
function reelsHTML(d) {
  const R = d.reels || [];
  return `<section class="band h-reels" id="h-reels">
    <div class="wrap">
      <header class="h-head rv"><h2>Short talks <span class="acc">from Matt.</span></h2>
        <p>Tap a reel to watch with sound.</p></header>
      <div class="rail h-rrail" id="h-rrail">
        ${R.map((r, i) => `<button class="h-reel rv" data-i="${i}" style="transition-delay:${Math.min(i, 5) * 70}ms" aria-label="Play reel: ${esc(r.title)}">
          <video muted loop playsinline preload="none" poster="${img(r.poster)}" data-src="${img(r.file)}"></video>
          <span class="h-reel-shade"></span>
          <span class="h-chip h-chip-${esc(r.pillar)}">${esc(PILLAR_NAMES[r.pillar] || r.pillar)}</span>
          <span class="h-reel-sound" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>
          <span class="h-reel-t"><b>${esc(r.title)}</b><small>Matt Milchard</small></span>
          <span class="h-reel-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
        </button>`).join('')}
      </div>
      <div class="h-prog" aria-hidden="true"><i id="h-rprog"></i></div>
    </div>
  </section>`;
}

/* trip facts come from the trips page data when loaded, so prices / nights / names match #trip-<city> exactly */
function tripFacts(t) {
  const L = window.PMA_DATA && window.PMA_DATA.trips && window.PMA_DATA.trips.list; const q = L && L.find(x => x.id === t.id);
  return q ? { ...t, c: q.name && !q.name.startsWith(t.t) ? q.name : (q.country || t.c), nights: q.nights || t.nights, from: q.priceFrom || t.from, badge: q.badge || '' } : t;
}
function tripsHTML(d) {
  d = { ...d, trips: d.trips.map(tripFacts) };
  return `<section class="band h-trips">
    <div class="wrap">
      <header class="h-head h-row rv"><div><span class="kicker">Trips & retreats</span><h2>Ten places to <span class="acc">reset.</span></h2>
        <p>Small groups, training, good food. All arranged for you.</p></div>
        <a class="btn ghost" href="#trips">All trips ${svgArrow}</a></header>
    </div>
    <div class="h-tcar" id="h-tcar">
      <div class="h-ttrack" id="h-ttrack">
        ${d.trips.map((t, i) => { const pop = t.pop && t.pop.fg; return `<a class="h-trip${pop ? ' h-pop' : ''}" href="#trip-${t.id}" data-i="${i}" ${ph(t.g, pop ? `--ft:${+t.pop.ft || 18}%;--ox:${+t.pop.ox || 50}%;--oy:${+t.pop.oy || 100}%;` : '')}>
          <span class="h-trip-3d">
            <span class="h-trip-bg">${(t.pop && t.pop.bg) || t.img ? `<img src="${img((t.pop && t.pop.bg) || t.img)}" alt="" width="900" height="1125" loading="lazy" decoding="async">` : ''}</span>
            <span class="h-trip-shade"></span>
          </span>
          ${pop ? `<span class="h-trip-fg"><img src="${img(t.pop.fg)}" alt="" width="900" height="1125" loading="lazy" decoding="async"></span>` : ''}
          <span class="h-trip-badge">${t.nights} nights${t.badge ? ` · ${esc(t.badge)}` : ''}</span>
          <span class="h-trip-txt"><small>${esc(t.c)}</small><b>${esc(t.t)}</b><span>${esc(t.line)}</span>
            <em>from ${PMA.money(t.from)}</em></span>
        </a>`; }).join('')}
      </div>
      <div class="h-prog h-tprog" aria-hidden="true"><i id="h-tprogi"></i></div>
    </div>
  </section>`;
}
function shopHTML(d) {
  const P = (d.products || []).map(shopProduct);   // only cut-outs that exist (data_home, filled by test_home/fill_images.py)
  let deal = d.deal ? shopProduct(d.deal) : null;
  if (deal) { if (!deal.was || deal.was <= deal.price) deal.was = Math.round(deal.price * 1.35 / 10) * 10; d.deal = deal; }
  return `<section class="band h-shop">
    <div class="wrap h-shopgrid">
      <div class="h-float" id="h-float">
        <div class="h-float-glow" aria-hidden="true"></div>
        ${(P.length ? [] : ((window.PMA_DATA.shop && window.PMA_DATA.shop.collections) || [])).slice(0, 6).map((c, i) => `<a class="h-fp h-fp${i} h-fcol" href="#shop" style="--i:${i}" aria-label="${esc(c.n)}">
          <span class="h-fp-in"><svg viewBox="0 0 24 24" width="40%" height="40%"><path d="${c.ic || PILLAR_ICONS.trophy}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg><b>${esc(c.n)}</b></span></a>`).join('')}
        ${P.slice(0, 6).map((p, i) => `<a class="h-fp h-fp${i} h-fprod" href="#product-${p.id}" style="--i:${i}" aria-label="${esc(p.t)}">
          <span class="h-fp-in"><img src="${img(p.img)}" alt="" ></span><span class="h-fp-tag">${esc(p.short)}<b>${PMA.money(p.price)}</b></span></a>`).join('')}
      </div>
      <div class="h-shopcopy">
        <span class="kicker rv">The PMA store</span>
        <h2 class="rv">Fuel and gear <span class="acc">for the path.</span></h2>
        <p class="rv">Supplements, kit and tech Matt actually uses.</p>
        ${deal ? `<div class="h-deal rv" id="h-deal">
          <span class="h-deal-badge">Deal of the day</span>
          <div class="h-deal-row">
            <a class="h-deal-img" href="#product-${deal.id}"><img src="${img(deal.img)}" alt="${esc(deal.t)}" loading="lazy"><span class="h-off">-${Math.round((1 - deal.price / deal.was) * 100)}%</span></a>
            <div class="h-deal-info">
              ${deal.br ? `<small class="h-deal-br">${esc(deal.br)}</small>` : ''}<b>${esc(deal.br && deal.t.startsWith(deal.br) ? deal.t.slice(deal.br.length).trim() : deal.t)}</b>
              <span class="h-price">${PMA.money(deal.price)} <s>${PMA.money(deal.was)}</s></span>
              <span class="h-cd" id="h-cd" aria-label="Time left"><i>00</i>:<i>00</i>:<i>00</i></span>
              <span class="h-stock"><span style="--s:${deal.left / 50}"></span></span><small>Only ${deal.left} left at this price</small>
            </div>
          </div>
          <div class="h-deal-btns"><button class="btn" id="h-dealadd">Add to cart</button><a class="btn ghost" href="#shop">Open the store ${svgArrow}</a></div>
        </div>` : `<a class="btn rv" href="#shop">Open the store ${svgArrow}</a>`}
      </div>
    </div>
  </section>`;
}

function pathHTML(d) {
  return `<section class="band h-path" id="h-path">
    <div class="wrap">
      <header class="h-head rv"><span class="kicker">Your PMA path</span><h2>From day one to <span class="acc">all in.</span></h2></header>
      <ol class="h-steps">
        <span class="h-line-bg" aria-hidden="true"><span class="h-line-fill" id="h-linefill"></span></span>
        ${d.path.map((s, i) => `<li class="h-step" style="--i:${i}"><span class="h-dot">${icon(s.ic, 26)}</span><div class="h-stepc"><small>${esc(s.tag)}</small><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></li>`).join('')}
      </ol>
    </div>
  </section>`;
}

function quizHTML() {
  return `<section class="band h-quiz" id="h-quiz">
    <div class="wrap">
      <div class="h-qz rv" id="h-qz"></div>
    </div>
  </section>`;
}

function pulseHTML(d) {
  const CE = window.PMA_DATA && window.PMA_DATA.community && window.PMA_DATA.community.events;
  if (CE && CE.length) d = { ...d, events: CE.slice(0, 3).map(e => ({ d: String(e.day).toUpperCase(), n: e.date, t: e.title, time: e.time, tag: e.paid ? 'Inner Circle' : (e.type || 'Free group') })) };
  return `<section class="band h-pulse">
    <div class="wrap">
      <header class="h-head rv"><span class="kicker">In the community</span><h2>Happening <span class="acc">right now.</span></h2>
        <p>Posts, wins and new levels from today.</p></header>
      <div class="h-pgrid2">
        <div class="h-feed rv" aria-live="off"><div class="h-feedin" id="h-feed"></div><div class="h-feedfade"></div></div>
        <div class="h-tcol">
          <div class="h-testi rv" id="h-testi">
            <div class="rail h-trail" id="h-trail">
              ${d.testimonials.map(t => `<figure class="h-tq"><div class="h-tstars">★★★★★</div><blockquote>${esc(t.q)}</blockquote>
                <figcaption><i style="--c:${t.c}">${esc(t.n.split(' ').map(x => x[0]).join(''))}</i><span><b>${esc(t.n)}</b><small>${esc(t.r)}</small></span></figcaption></figure>`).join('')}
            </div>
            <div class="h-prog h-tqprog" aria-hidden="true"><i id="h-tqprog"></i></div>
          </div>
          <div class="h-events rv">
            <h3>Upcoming Events</h3>
            ${d.events.map((e, i) => `<div class="h-ev"><span class="h-evd"><small>${e.d}</small><b>${e.n}</b></span><span class="h-evt"><b>${esc(e.t)}</b><small>${esc(e.time)} · ${esc(e.tag)}</small></span><button class="h-rsvp" data-i="${i}">RSVP</button></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function ctaHTML(d) {
  // plans come from the community page data when loaded (same names, prices and trial as #community-pricing)
  const C = (window.PMA_DATA && window.PMA_DATA.community && window.PMA_DATA.community.plans) || null;
  const pl = C && C.inner ? { free: C.free.items.slice(0, 5), paid: C.inner.items.slice(0, 6), price: C.inner.monthly, year: C.inner.yearly, trial: C.inner.trial } : { ...d.plans, trial: 7 };
  const li = a => a.map(x => `<li><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(x)}</li>`).join('');
  return `<section class="band h-final">
    <div class="wrap">
      <header class="h-head h-center rv"><span class="kicker">Start today</span><h2>Your new life starts <span class="acc">free.</span></h2>
        <p>Join the community now. Go all in when you are ready.</p></header>
      <div class="h-plans">
        <div class="h-plan rv"><span class="h-pname">PMA Life Community</span><div class="h-pprice">Free<small>forever</small></div><ul>${li(pl.free)}</ul>
          <a class="btn ghost" href="#community">Join the free community</a></div>
        <div class="h-plan h-gold rv" style="transition-delay:120ms"><span class="h-ribbon">${pl.trial}-day free trial</span><span class="h-pname">PMA Inner Circle</span>
          <div class="h-pprice">${PMA.money(pl.price)}<small>/ month · or ${PMA.money(pl.year)} / year</small></div><ul>${li(pl.paid)}</ul>
          <a class="btn" href="#community-pricing">Join the Inner Circle ${svgArrow}</a></div>
      </div>
      <p class="h-app rv">£ / $ pricing available</p>
    </div>
  </section>`;
}

/* ===================================================================================
   BEHAVIOUR
   =================================================================================== */
function quoteBlock(root, d) {
  const Q = d.quotes; const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  let idx = day % Q.length, timer = 0;
  const tx = root.querySelector('#h-qtext'), likeB = root.querySelector('#h-qlike'), likesN = root.querySelector('#h-qlikes');
  root.querySelector('#h-qdate').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const likes = PMA.store.get('home.qlikes', {});
  function paintLike() {
    const on = !!likes[idx]; likeB.classList.toggle('on', on); likeB.setAttribute('aria-pressed', on);
    likesN.textContent = 120 + ((idx * 37) % 300) + (on ? 1 : 0);
  }
  function show() {
    clearTimeout(timer);
    const q = Q[idx];
    paintLike();
    if (reduced()) { tx.textContent = q; return; }
    if (V === 'A') { // typewriter
      tx.textContent = ''; root.querySelector('.h-q').classList.add('typing'); let i = 0;
      const step = () => { tx.textContent = q.slice(0, ++i); if (i < q.length) timer = setTimeout(step, q[i - 1] === ' ' ? 34 : 20 + Math.random() * 24); else root.querySelector('.h-q').classList.remove('typing'); };
      step();
    } else { // words pop in with a spring
      tx.innerHTML = q.split(' ').map((w, i) => `<span class="h-w" style="--i:${i}">${esc(w)}</span>`).join(' ');
    }
  }
  root.querySelector('#h-qnext').onclick = () => { idx = (idx + 1) % Q.length; show(); };
  likeB.onclick = () => { likes[idx] = !likes[idx]; PMA.store.set('home.qlikes', likes); paintLike(); likeB.classList.remove('pop'); void likeB.offsetWidth; likeB.classList.add('pop'); if (likes[idx]) PMA.toast('Saved to your liked quotes', '♥'); };
  root.querySelector('#h-qcopy').onclick = async () => {
    const text = `"${Q[idx]}" - Matt Milchard, PMA Life`;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      try { const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); } catch {}
    }
    PMA.toast(ok ? 'Quote copied. Go and share it.' : 'Copy not allowed here. Long-press the quote to copy.', ok ? '✓' : 'i');
  };
  // start typing only when the block is seen
  let started = false;
  const vis = visible(root.querySelector('.h-qbox'), on => { if (on && !started) { started = true; show(); } }, '-10% 0px');
  return () => { clearTimeout(timer); vis.stop(); };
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
  const prog = root.querySelector('#h-rprog'); let pr = 0;
  const paintProg = () => { pr = 0; const m = rail.scrollWidth - rail.clientWidth; if (prog) prog.style.transform = `scaleX(${m > 0 ? Math.max(0.08, rail.scrollLeft / m) : 1})`; };
  rail.addEventListener('scroll', () => { if (!pr) pr = requestAnimationFrame(paintProg); later(); }, { passive: true });
  paintProg();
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

/* trips strip (round 5, Sam: "swiping all trips is very laggy"): native scroll-snap does all the moving. No JS runs on
   scroll: one IntersectionObserver marks the centred card (.on) and fills the progress bar, nothing per frame, no tilt. */
function tripsBlock(root, d) {
  const car = root.querySelector('#h-tcar'), track = root.querySelector('#h-ttrack'); if (!track) return;
  const cards = [...track.querySelectorAll('.h-trip')], prog = root.querySelector('#h-tprogi');
  let cur = 0, paused = false, pauseT = 0, timer = 0;
  const goTo = i => { cur = (i + cards.length) % cards.length; track.scrollTo({ left: cards[cur].offsetLeft - track.offsetLeft - (track.clientWidth - cards[cur].offsetWidth) / 2, behavior: 'smooth' }); };
  const setOn = i => { if (cards[i].classList.contains('on')) return; cur = i; cards.forEach((c, k) => c.classList.toggle('on', k === i)); if (prog) prog.style.transform = `scaleX(${(i + 1) / cards.length})`; };
  // a thin band in the middle of the strip: whichever card crosses it is the centred one
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(cards.indexOf(e.target)); }), { root: track, rootMargin: '0px -49.5% 0px -49.5%', threshold: 0 });
  cards.forEach(c => io.observe(c));
  const hold = () => { paused = true; clearTimeout(pauseT); pauseT = setTimeout(() => { paused = false; }, 6000); };
  ['pointerdown', 'touchstart', 'wheel'].forEach(ev => track.addEventListener(ev, hold, { passive: true }));
  car.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') paused = true; });
  car.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') paused = false; });
  const vis = visible(car, () => {}, '0px');
  if (!reduced()) timer = setInterval(() => { if (!paused && vis.on && !document.hidden) goTo(cur + 1); }, 3400);
  return () => { clearInterval(timer); clearTimeout(pauseT); io.disconnect(); vis.stop(); };
}

function shopBlock(root, d) {
  const fl = root.querySelector('#h-float'); const cleanups = [];
  if (fl) {
    // product cut-outs that fail to load are dropped; if none load, the collection badges take over
    const prods = [...fl.querySelectorAll('.h-fprod')]; let ok = 0, bad = 0;
    const settle = () => { if (ok + bad === prods.length) fl.classList.toggle('h-empty', ok === 0); };
    if (!prods.length) fl.classList.add('h-empty');
    prods.forEach(a => { const im = a.querySelector('img');
      const good = () => { ok++; settle(); }, fail = () => { bad++; a.remove(); settle(); };
      if (im.complete) (im.naturalWidth ? good() : fail()); else { im.addEventListener('load', good, { once: true }); im.addEventListener('error', fail, { once: true }); } });
    const dim = root.querySelector('.h-deal-img img'); if (dim) dim.addEventListener('error', () => dim.closest('.h-deal-img').classList.add('h-noimg'), { once: true });
    const move = e => { const r = fl.getBoundingClientRect(); fl.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); fl.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); };
    fl.addEventListener('pointermove', move);
    const vis = visible(fl, on => fl.classList.toggle('h-anim', on)); cleanups.push(() => vis.stop());
  }
  const cd = root.querySelector('#h-cd');
  if (cd) {
    const parts = cd.querySelectorAll('i');
    const tick = () => { const n = new Date(), end = new Date(n); end.setHours(24, 0, 0, 0); let s = Math.max(0, Math.floor((end - n) / 1000));
      [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { const t = String(v).padStart(2, '0'); if (parts[i].textContent !== t) { parts[i].textContent = t; if (i === 2 && !reduced()) { parts[i].classList.remove('tk'); void parts[i].offsetWidth; parts[i].classList.add('tk'); } } }); };
    tick(); const iv = setInterval(tick, 1000); cleanups.push(() => clearInterval(iv));
  }
  const add = root.querySelector('#h-dealadd');
  if (add && d.deal) add.onclick = () => { PMA.cart.add(d.deal.id, 1); PMA.toast(`${d.deal.t} added to your cart`, '🛒'); add.textContent = 'Added ✓'; setTimeout(() => { add.textContent = 'Add another'; }, 1600); };
  return () => cleanups.forEach(f => f());
}

function pathBlock(root) {
  const sec = root.querySelector('#h-path'), fill = root.querySelector('#h-linefill'), steps = [...sec.querySelectorAll('.h-step')];
  let raf = 0;
  const upd = () => {
    raf = 0; const ol = sec.querySelector('.h-steps'); const r = ol.getBoundingClientRect();
    const p = clamp((innerHeight * 0.62 - r.top) / r.height, 0, 1);
    fill.style.transform = `scaleY(${p})`; fill.parentElement.style.setProperty('--p', p);
    steps.forEach(s => { const sr = s.getBoundingClientRect(); s.classList.toggle('lit', sr.top < innerHeight * 0.66); });
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); upd();
  return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
}

function quizBlock(root, d) {
  const box = root.querySelector('#h-qz'); const Q = d.quiz;
  let step = -1; const score = { business: 0, confidence: 0, health: 0, fitness: 0 };
  const meta = { business: ['Business', '#business'], confidence: ['Confidence', '#confidence'], health: ['Health & Food', '#health'], fitness: ['Physical Fitness', '#fitness'] };
  function intro() {
    box.innerHTML = `<div class="h-qz-intro"><div><span class="kicker">PMA Score</span><h2>Where are you <span class="acc">strong?</span></h2>
      <p>Five quick questions. See where to start.</p>
      <button class="btn" id="h-qzgo">Take the PMA Score ${svgArrow}</button></div>
      <div class="h-qz-rings" aria-hidden="true">${['business', 'confidence', 'health', 'fitness'].map((k, i) => `<span style="--i:${i}">${icon(k, 26)}</span>`).join('')}<b>?</b></div></div>`;
    box.querySelector('#h-qzgo').onclick = () => { step = 0; ask(); };
  }
  function ask() {
    const q = Q[step];
    box.innerHTML = `<div class="h-qz-q"><div class="h-qz-prog"><span style="--p:${step / Q.length}"></span></div>
      <small>PMA Score · ${['Habits', 'Confidence', 'Business', 'Food', 'Training'][step] || ''}</small><h3>${esc(q.q)}</h3>
      <div class="h-qz-as">${q.a.map((a, i) => `<button class="h-qz-a" data-i="${i}" style="--i:${i}"><span>${'ABCD'[i]}</span>${esc(a[0])}</button>`).join('')}</div>
      ${step ? '<button class="h-qz-back" id="h-qzback">‹ Back</button>' : ''}</div>`;
    box.querySelectorAll('.h-qz-a').forEach(b => b.onclick = () => {
      b.classList.add('picked'); const s = q.a[+b.dataset.i][1]; for (const k in s) score[k] += s[k];
      hist.push(s); setTimeout(() => { step++; step < Q.length ? ask() : result(); }, 260);
    });
    const bk = box.querySelector('#h-qzback'); if (bk) bk.onclick = () => { const s = hist.pop(); for (const k in s) score[k] -= s[k]; step--; ask(); };
  }
  const hist = [];
  // max points per area from the question set, to turn scores into %
  const maxP = { business: 4, confidence: 3, health: 5, fitness: 6 };
  function result() {
    const pct = k => Math.round(clamp(score[k] / maxP[k], 0, 1) * 100);
    const total = Math.round((pct('business') + pct('confidence') + pct('health') + pct('fitness')) / 4);
    const weakest = Object.keys(maxP).sort((a, b) => pct(a) - pct(b))[0];
    PMA.store.set('home.pmascore', { total, weakest });
    const C = 2 * Math.PI * 52;
    box.innerHTML = `<div class="h-qz-res">
      <div class="h-qz-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg" style="stroke-dasharray:${C};stroke-dashoffset:${C}" id="h-ringfg"/></svg>
        <span><b id="h-scoreN">0</b><small>PMA Score</small></span></div>
      <div class="h-qz-out"><span class="kicker">Your result</span><h3>Start with <span class="acc">${meta[weakest][0]}.</span></h3>
        <p>${total >= 70 ? 'Strong base. Your quickest gains are in the area you have been ignoring.' : total >= 40 ? 'Solid start. Fix the weakest area and the rest moves.' : 'Honest answers. Most people start here. Small steps from today.'}</p>
        <div class="h-bars">${Object.keys(maxP).map((k, i) => `<div class="h-bar ${k === weakest ? 'weak' : ''}"><span>${meta[k][0]}</span><i><em style="--w:${pct(k)}%;--i:${i}"></em></i><b>${pct(k)}%</b></div>`).join('')}</div>
        <div class="h-qz-btns"><a class="btn" href="${meta[weakest][1]}">Open ${meta[weakest][0]} ${svgArrow}</a><a class="btn ghost" href="#community">Start The PMA Reset (free)</a><button class="h-qz-back" id="h-qzre">Retake</button></div>
      </div></div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      box.querySelector('#h-ringfg').style.strokeDashoffset = C * (1 - total / 100);
      box.querySelector('.h-qz-res').classList.add('go');
      const n = box.querySelector('#h-scoreN'); const t0 = performance.now();
      const cnt = now => { const p = clamp((now - t0) / 1200, 0, 1); n.textContent = Math.round(easeOut(p) * total); if (p < 1) requestAnimationFrame(cnt); }; requestAnimationFrame(cnt);
    }));
    box.querySelector('#h-qzre').onclick = () => { for (const k in score) score[k] = 0; hist.length = 0; step = 0; ask(); };
  }
  intro();
}

function pulseBlock(root, d) {
  const feed = root.querySelector('#h-feed'); const A = d.activity; let i = 0, iv = 0, iv2 = 0;
  const ago = ['just now', '1 min ago', '2 min ago', '4 min ago', '7 min ago', '12 min ago'];
  const cols = ['#3CF04A', '#e9c46a', '#5ec8ff', '#ff8a5c', '#b892ff', '#ff6b9a'];
  const item = (a, n) => { const ini = a[0].split(' ').map(x => x[0]).join('');
    return `<div class="h-act"><i style="--c:${cols[(n) % cols.length]}">${esc(ini)}</i><span><b>${esc(a[0])}</b> ${esc(a[1])} <em>${esc(a[2])}</em><small>${esc(a[3])}</small></span><time>${ago[0]}</time></div>`; };
  feed.innerHTML = A.slice(0, 6).map((a, n) => item(a, n)).reverse().join('');
  [...feed.children].forEach((c, n) => c.querySelector('time').textContent = ago[Math.min(ago.length - 1, n)]);
  i = 6;
  const push = () => {
    const div = document.createElement('div'); div.innerHTML = item(A[i % A.length], i); const el = div.firstElementChild; el.classList.add('new');
    feed.prepend(el); i++;
    [...feed.children].forEach((c, n) => { c.querySelector('time').textContent = ago[Math.min(ago.length - 1, n)]; });
    while (feed.children.length > 8) feed.lastElementChild.remove();
  };
  const vis = visible(feed, () => {}, '0px');
  if (!reduced()) iv = setInterval(() => { if (vis.on && !document.hidden) push(); }, 2600);
  // testimonials: swipe rail with dots, auto-advance
  const rail = root.querySelector('#h-trail'), tprog = root.querySelector('#h-tqprog'), cards = [...rail.children];
  let tc = 0, hold = 0;
  const paint = () => { const mid = rail.scrollLeft + rail.clientWidth / 2; let b = 0, bd = 1e9; cards.forEach((c, n) => { const dd = Math.abs(c.offsetLeft - rail.offsetLeft + c.offsetWidth / 2 - mid); if (dd < bd) { bd = dd; b = n; } }); tc = b; if (tprog) tprog.style.transform = `scaleX(${(b + 1) / cards.length})`; cards.forEach((x, n) => x.classList.toggle('on', n === b)); };
  let tr = 0; rail.addEventListener('scroll', () => { if (!tr) tr = requestAnimationFrame(() => { tr = 0; paint(); }); }, { passive: true });
  rail.addEventListener('pointerdown', () => { hold = Date.now(); }, { passive: true });
  rail.addEventListener('touchstart', () => { hold = Date.now(); }, { passive: true });
  const tv = visible(rail, () => {}, '0px');
  if (!reduced()) iv2 = setInterval(() => { if (tv.on && Date.now() - hold > 7000 && !document.hidden) { const n = (tc + 1) % cards.length; rail.scrollTo({ left: cards[n].offsetLeft - rail.offsetLeft, behavior: 'smooth' }); } }, 4200);
  paint();
  root.querySelectorAll('.h-rsvp').forEach(b => b.onclick = () => { const on = b.classList.toggle('on'); b.textContent = on ? 'Going ✓' : 'RSVP'; if (on) PMA.toast('RSVP saved. We will remind you on the day.', '📅'); });
  return () => { clearInterval(iv); clearInterval(iv2); vis.stop(); tv.stop(); };
}

/* Promo pop-up (GHL Pop-up: page entry delay or exit intent), once per browser session */
function promo() {
  let shown = false; try { shown = sessionStorage.getItem('pma.h-promo') === '1'; } catch {}
  if (shown) return () => {};
  let t = 0, lastAct = 0;
  const act = () => { lastAct = Date.now(); };
  document.addEventListener('pointerdown', act, true); document.addEventListener('keydown', act, true);
  const show = () => {
    if (location.hash && !/^#(home)?$/.test(location.hash)) return;
    // never interrupt someone mid-task (quiz answers, player, typing): wait for a quiet moment
    if (Date.now() - lastAct < 4000 || document.getElementById('modal').classList.contains('open') || document.querySelector('.h-player') || document.body.classList.contains('menu-open')) { t = setTimeout(show, 4000); return; }
    try { sessionStorage.setItem('pma.h-promo', '1'); } catch {}
    off();
    const box = PMA.modal(`<div class="h-promo">
      <div class="h-promo-art" aria-hidden="true"><img src="assets/brand/${V === 'B' ? 'logo.png' : 'logo.png'}" alt=""><span class="h-promo-stk">FREE</span></div>
      <span class="kicker">The PMA Reset · 7 days</span>
      <h3>Seven days to a <span class="acc">sharper you.</span></h3>
      <p>A short video and one small challenge from Matt every morning. Free.</p>
      <form class="h-promo-f" id="h-promof"><input type="email" required placeholder="Your best email" aria-label="Email"><button class="btn">Start my free reset</button></form>
      <small class="h-promo-small">Starts tomorrow at 7am. Unsubscribe any time. <span id="h-promo-cd"></span></small>
    </div>`, 'h-promo-box');
    box.querySelector('#h-promof').onsubmit = e => { e.preventDefault();
      box.querySelector('.h-promo').innerHTML = `<div class="h-promo-ok"><span class="h-okc"><svg viewBox="0 0 24 24" width="40" height="40"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>You are in.</h3><p>Day 1 lands in your inbox tomorrow at 7am.</p><a class="btn" href="#community" id="h-promo-go">Join the free community</a></div>`;
      box.querySelector('#h-promo-go').onclick = () => PMA.closeModal(); };
  };
  const exit = e => { if (!e.relatedTarget && e.clientY <= 0) show(); };
  const off = () => { clearTimeout(t); document.removeEventListener('mouseout', exit); document.removeEventListener('pointerdown', act, true); document.removeEventListener('keydown', act, true); };
  t = setTimeout(show, 8000);
  if (matchMedia('(pointer:fine)').matches) document.addEventListener('mouseout', exit);
  return off;
}

/* pillar door tilt (pointer) */
function doorsBlock(root) {
  const doors = [...root.querySelectorAll('.h-door')];
  doors.forEach(c => {
    c.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || reduced()) return; const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--rx', ((0.5 - y) * (V === 'A' ? 10 : 14)).toFixed(2) + 'deg'); c.style.setProperty('--ry', ((x - 0.5) * (V === 'A' ? 12 : 16)).toFixed(2) + 'deg'); c.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(1) + '%'); });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });
}

/* ===================================================================================
   ROUTE
   =================================================================================== */
/* reels rail: mix the topics so the first cards are not all the same (round robin over the topics) */
function mixReels(R) {
  const by = {}; R.forEach(r => (by[r.pillar] = by[r.pillar] || []).push(r));
  const keys = ['confidence', 'business', 'health', 'fitness', 'mindset'].filter(k => by[k]).concat(Object.keys(by).filter(k => !['confidence', 'business', 'health', 'fitness', 'mindset'].includes(k)));
  const out = []; while (out.length < R.length) keys.forEach(k => { const x = by[k].shift(); if (x) out.push(x); });
  return out;
}
PMA.route('home', el => {
  const d = { ...H(), reels: mixReels(H().reels || []) };
  el.innerHTML = `<div class="h-page h-${V}">${heroHTML(d)}${pillarsHTML(d)}${quoteHTML()}${reelsHTML(d)}${tripsHTML(d)}${shopHTML(d)}${pathHTML(d)}${quizHTML()}${pulseHTML(d)}${ctaHTML(d)}</div>`;
  el.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById(a.dataset.scroll); t && t.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); }));
  const cl = [];
  const safe = (name, f) => { try { const c = f(); if (typeof c === 'function') cl.push(c); } catch (err) { console.error('[home] ' + name, err); } };
  safe('tree', () => treeHero(el.querySelector('#h-stage')));
  safe('doors', () => doorsBlock(el));
  safe('quote', () => quoteBlock(el, d));
  safe('reels', () => reelsBlock(el, d));
  safe('trips', () => tripsBlock(el, d));
  safe('shop', () => shopBlock(el, d));
  safe('path', () => pathBlock(el));
  safe('quiz', () => quizBlock(el, d));
  safe('pulse', () => pulseBlock(el, d));
  safe('promo', () => promo());
  return () => cl.forEach(f => { try { f(); } catch {} });
});
})();
