/* PMA Life - Business page hero ("Break the chain"): a layered photo composite (lion, smoke, the man breaking the chain,
   sparks) that the page animates. Same file in every variation (A-F); pillars.js calls PMA_BIZ(el, pd, offs) on #business.
   Motion: smoke drift + embers in CSS, a one-off chain snap on load, mouse parallax on desktop (rAF-throttled, no loop),
   a gentle CSS auto-drift on phones. Nothing runs on scroll. prefers-reduced-motion shows the still poster. */
(() => {
const P = window.PMA;
const A = 'assets/biz/';
const r = (a, b) => a + Math.random() * (b - a);

window.PMA_BIZ = (el, pd, offs) => {
  const old = el.querySelector('.p-hero');
  if (!old) return;
  const reduced = P.reduced, phone = innerWidth < 700;
  const embers = Array.from({ length: phone ? 14 : 26 }, () =>
    `<i style="--x:${r(2, 98).toFixed(1)}%;--t:${r(5, 10).toFixed(2)}s;--d:-${r(0, 10).toFixed(2)}s;--dx:${r(-60, 60).toFixed(0)}px;--s:${r(.5, 1.25).toFixed(2)}"></i>`).join('');
  const sparks = Array.from({ length: 18 }, (_, i) =>
    `<i style="--a:${(i * 20 + r(-8, 8)).toFixed(0)}deg;--r:${r(60, 190).toFixed(0)}px;--t:${r(.45, .9).toFixed(2)}s;--w:${r(10, 26).toFixed(0)}px"></i>`).join('');
  const frags = Array.from({ length: 10 }, (_, i) =>
    `<i style="--a:${(i * 36 + r(-12, 12)).toFixed(0)}deg;--r:${r(70, 170).toFixed(0)}px;--t:${r(.55, .95).toFixed(2)}s;--w:${r(9, 16).toFixed(0)}px"></i>`).join('');
  const lead = pd ? `${pd.title} ${pd.titleAcc}.` : 'Build a business that buys back your life.';
  const stage = reduced ? '<div class="bz-stage bz-still" aria-hidden="true"><div class="bz-shade"></div><div class="bz-grain"></div></div>' : `
    <div class="bz-stage" aria-hidden="true">
      <div class="bz-glow"></div>
      <div class="bz-l bz-smk bz-smk1"><img src="${A}biz-smoke-1.webp" alt="" decoding="async"></div>
      <div class="bz-l bz-lion"><img src="${A}biz-lion.webp" alt="" decoding="async" fetchpriority="high"></div>
      <div class="bz-l bz-smk bz-smk2"><img src="${A}biz-smoke-2.webp" alt="" decoding="async"></div>
      <div class="bz-l bz-man"><div class="bz-mani">
        <img class="bz-manimg" src="${A}biz-man.webp" alt="" decoding="async">
        <img class="bz-end bz-endl" src="${A}biz-chain-end-l.webp" alt=""><img class="bz-end bz-endr" src="${A}biz-chain-end-r.webp" alt=""><img class="bz-patch" src="${A}biz-chain-patch.webp" alt="">
        <span class="bz-brk"><img class="bz-burst" src="${A}biz-burst.webp" alt=""><img class="bz-streak" src="${A}biz-streaks.webp" alt=""><b class="bz-crack"></b><b class="bz-flash"></b><span class="bz-sparks">${sparks}</span><span class="bz-frags">${frags}</span></span>
      </div></div>
      <div class="bz-embers">${embers}</div>
      <div class="bz-l bz-fog"><img src="${A}biz-fog.webp" alt="" decoding="async"><img src="${A}biz-fog.webp" alt="" decoding="async"></div>
      <div class="bz-shade"></div><div class="bz-grain"></div><div class="bz-white"></div>
    </div>`;
  old.outerHTML = `
  <section class="p-hero bz-hero" id="p-top" aria-label="Business">
    ${stage}
    <div class="bz-copy">
      <p class="bz-kick"><b></b>PMA Life · Business</p>
      <h1 class="bz-title"><span class="bz-w" style="--i:0">Break</span> <span class="bz-w" style="--i:1">the</span> <span class="bz-w bz-fire" style="--i:2">chain.</span></h1>
      <p class="bz-lead">${P.esc(lead)}</p>
      <button class="bz-cta" data-to="p-path">Start the path <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
  </section>`;
  const hero = el.querySelector('.bz-hero');
  el.classList.add('bz-page');

  /* height = the visible screen under the sticky header (and above the phone tab bar); set on width changes only */
  let lastW = 0;
  const fit = () => {
    if (innerWidth === lastW) return; lastW = innerWidth;
    const top = document.getElementById('top'), tabs = document.getElementById('tabs');
    const th = top ? top.getBoundingClientRect().height : 0;
    const tb = tabs && getComputedStyle(tabs).display !== 'none' && tabs.getBoundingClientRect().height < 140 ? tabs.getBoundingClientRect().height : 0;
    hero.style.setProperty('--bzoff', Math.round(th + tb) + 'px');
  };
  fit(); addEventListener('resize', fit, { passive: true }); offs.push(() => removeEventListener('resize', fit));

  if (reduced) { hero.classList.add('go', 'held'); return; }

  /* the snap: wait until the layers are decoded so the sequence plays in full */
  const imgs = [...hero.querySelectorAll('.bz-l img, .bz-man img')];
  let started = false;
  const start = () => { if (started || !hero.isConnected) return; started = true; requestAnimationFrame(() => { hero.classList.add('go'); }); };
  Promise.all(imgs.map(i => (i.decode ? i.decode() : Promise.resolve()).catch(() => {}))).then(start);
  const t0 = setTimeout(start, 2600);
  const t1 = setTimeout(() => hero.classList.add('held'), 5200);
  offs.push(() => { clearTimeout(t0); clearTimeout(t1); });

  /* pause the CSS loops when the hero is off screen */
  const io = new IntersectionObserver(([e]) => hero.classList.toggle('off', !e.isIntersecting));
  io.observe(hero); offs.push(() => io.disconnect());

  /* desktop parallax: pointer only (no scroll), one style write per frame at most */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf = 0, mx = 0, my = 0;
    const pm = e => {
      const b = hero.getBoundingClientRect();
      mx = (e.clientX - b.left) / b.width * 2 - 1; my = (e.clientY - b.top) / b.height * 2 - 1;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--my', my.toFixed(3)); });
    };
    const pl = () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); };
    hero.addEventListener('pointermove', pm, { passive: true }); hero.addEventListener('pointerleave', pl, { passive: true });
    offs.push(() => { cancelAnimationFrame(raf); hero.removeEventListener('pointermove', pm); hero.removeEventListener('pointerleave', pl); });
  }
};
})();
