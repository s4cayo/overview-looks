/* PMA Life - Business page body: a long personal-brand sales journey (round 5, modelled on a creator sales page).
   Same file in every variation (A-F). It wraps PMA_BIZ (js/biz.js): the approved "Break the chain" hero stays exactly as is,
   then, once pillars.js has built and wired the page, everything below the hero is replaced by the journey.
   The existing Business tools (Blueprint PDF + profit & pricing calculator, js/biztools.js) and the path steps are MOVED in
   (their listeners stay alive). The offer card is one repeatable block (a duplicated section in GoHighLevel).
   The circle = the existing free PMA Life Community: every CTA opens #community; the final form joins it directly
   (same 'c.me' record community.js writes) and then opens the community app.
   Motion: one IntersectionObserver for slam-in reveals, one for videos (play only while visible), one for the sticky bar.
   No scroll listeners; passive listeners only; prefers-reduced-motion shows everything still. */
(() => {
const P = window.PMA;
const esc = s => P.esc(s);
const V = 'assets/video/', IM = 'assets/img/';

/* ---------- icons (24px stroke) ---------- */
const PATHS = {
  arrow: 'M5 12h14M13 6l6 6-6 6', check: 'M5 12.5l4.5 4.5L19 7', x: 'M6 6l12 12M18 6L6 18',
  course: 'M3 5h18v14H3zM10 9v6l5-3z', pdf: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h4', kit: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  calc: 'M5 2h14v20H5zM8 5h8v4H8zM8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01',
  users: 'M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 3-5 6-5s4 2 4 5',
  live: 'M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5', target: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM12 11.2a.8.8 0 100 1.6.8.8 0 000-1.6z',
  tag: 'M3 12V3h9l9 9-9 9zM7.5 7.5h.01', clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3.5 2.5', sound: 'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11',
  mute: 'M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5', play: 'M8 5.5v13l10.5-6.5z', lock: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4', star: 'M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z',
  fire: 'M12 22c4.2 0 7-2.9 7-6.8 0-4.6-4.3-6.6-3.6-11.7-3.2 1.9-5.6 5-5.6 8.4-1.1-.7-1.9-2-2-3.6C6 10 5 12.4 5 15.2 5 19.1 7.8 22 12 22z',
  cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4', chart: 'M4 20V11M10 20V5M16 20v-6M2 20h20', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.6-6 8-6s8 2 8 6', mail: 'M3 5h18v14H3zM3 6l9 7 9-7', phone: 'M6 3h4l2 5-2.5 1.5a11 11 0 005 5L16 12l5 2v4a3 3 0 01-3 3C10 21 3 14 3 6a3 3 0 013-3z',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z', quote: 'M9 7H5v6h4v4l-3 0M19 7h-4v6h4v4l-3 0', home: 'M3 11l9-7 9 7M5 10v10h14V10', brain: 'M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V5a2 2 0 00-3-1zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1',
  map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15'
};
const ic = (k, s = 20, fill) => `<svg class="bj-ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${PATHS[k]}" ${fill ? 'fill="currentColor" stroke="none"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;

/* =====================================================================================
   CONTENT. Matt's story + credentials: only verified facts (research/matt-milchard.md). See STORY below.
   ===================================================================================== */
const OFFER = {
  name: 'The PMA Business Circle', worth: 297,
  items: [['course', 'Business From Zero', '7 short lessons by Matt'], ['pdf', '90-Day Blueprint', 'Your plan as a PDF'],
    ['kit', 'PDF toolkit', 'Offer, pricing, scorecard'], ['calc', 'All the tools', 'Calculator and planner'],
    ['users', 'Private community', 'Owners who get it'], ['live', 'Monday live', 'With Matt, every week']]
};
/* ribbon, kicker, headline, sub, tone ('' green ribbon | 'red' ember ribbon), button line */
const CARDS = [
  ['Start free today', 'Picture yourself in 90 days', 'Your week runs on a plan', 'Not on panic', '', 'Takes 10 seconds'],
  ['Learn it from Matt', 'Picture yourself in 90 days', 'Clients who say yes', 'Because your offer is clear', '', 'Lesson one opens straight away'],
  ['Stop doing it alone', 'Picture yourself in 90 days', 'Evenings back with your family', 'While the business keeps moving', '', 'Takes 10 seconds'],
  ['Don’t leave it till January', 'Picture yourself in 90 days', 'Prices you say without flinching', 'And clients who stay', 'red', 'Start this week, not next year'],
  ['Another quarter, or a better one', 'Picture yourself in 90 days', 'One number you check every Monday', 'And you know exactly what it means', 'red', 'The Blueprint is waiting inside'],
  ['They all started free', 'Picture yourself in 90 days', 'A business that runs without you in the room', 'Built on Matt’s playbook', '', 'Same circle, same tools'],
];
const AIMS = ['A plan on one page you actually follow.', 'Prices you say out loud, without flinching.', 'A business that runs when you’re not in the room.'];
const WALL = [
  ['p', 'matt-public/headshot', 'Matt today', 'Founder, author, entrepreneur', 'sq'],
  ['r', '09-busy-is-not-a-flex', 'Busy is not a flex', 'Tap to watch'],
  ['p', 'matt-public/suit-helicopter', 'The 2018 shoot', 'Suited, booted, PMA 1', 'sq'],
  ['p', 'matt/pro-hero-a', 'In the studio', 'Straight talk, no hype'],
  ['p', 'matt-public/suit-canary-wharf', 'Canary Wharf', 'The London years', 'sq'],
  ['r', '19-just-work-harder', '“Just work harder”', 'Tap to watch'],
  ['p', 'matt-public/consultant-laptop', 'The business consultant', 'Helping owners since 2018', 'wide'],
  ['p', 'matt-public/suit-thinking', 'Thinking it through', 'Every big call starts here', 'sq'],
  ['r', '07-success-worse-person', 'Success made me a worse person', 'Tap to watch'],
  ['p', 'matt/pro-business', 'Hands steepled', 'Teaching what worked'],
  ['p', 'matt-public/black-suit', 'The model years', 'Before the businesses', 'sq'],
  ['r', '18-winning-business-losing-life', 'Winning at work, losing at home', 'Tap to watch'],
  ['p', 'matt/pro-confidence-2', 'Your host', 'Matt Milchard']
];
/* Every line below is from research/matt-milchard.md (verified, press or his own public posts). No invented dates or numbers. */
const MP = 'matt-public/';
const STORY = {
  intro: 'A fighter at nine. A founder of more than ten companies. Still building.',
  photo: MP + 'headshot',
  steps: [
    ['Age 9', 'It started on the mat', 'Martial arts at nine, in Indonesia.', '', []],
    ['ic:star', 'Model, actor, singer', 'Modelling shoots, a part in ITV’s The Bill. Then a boy band.', '', [[MP + 'model-early', 'The model years']]],
    ['2006', 'A small kickboxing club', 'He co-founds Pyramid Martial Arts.', '', [[MP + 'red-gi', 'On the mat']]],
    ['2007', 'The Alley Cat Dogs', 'Signed to Lemon Records, chasing a Christmas No 1.', '', [[MP + 'on-stage', 'On stage']]],
    ['ic:users', 'Building under one roof', 'Discos, kids’ parties, Christmas World Margate, panto.', '', []],
    ['2017', 'British Champion', 'MAASIF Open British Champion.', '', [[MP + 'trophy-2017', 'The 2017 trophy']]],
    ['2018', 'Award and an invitation', 'Best Martial Arts Tuition Provider. An invitation into The Parliamentary Review.', '', [[MP + 'suit-helicopter', 'The 2018 shoot']]],
    ['2020', 'Home to Thanet', 'Opens a kids’ centre in Ramsgate. Lockdown follows weeks later.', '', []],
    ['ic:clock', 'The night they said goodbye', 'So ill that his family were gathered by his bed and told to say goodbye.', '03-the-day-i-nearly-died', []],
    ['2021', 'Anything’s Possible', 'He turns it into a memoir.', '', []],
    ['2023', 'The Granville Theatre', 'With his partners he buys Ramsgate’s 600-seat theatre in 2022 and reopens it in 2023.', '', []],
    ['ic:fire', 'Margate Winter Gardens', 'A 999-year lease to bring a Margate landmark back to life.', '', []],
    ['2026', 'Penley the Panda', 'Children’s books on determination and confidence.', '', []],
    ['ic:home', 'PMA Life', 'Positive Mental Attitude. The thread through all of it.', '', []]
  ],
  creds: ['Founder of more than ten companies', 'Co-founder of Pyramid Martial Arts (2006)', 'MAASIF Open British Champion (2017)',
    'Best Martial Arts Tuition Provider (2018)', 'Invited into The Parliamentary Review 2018/19', 'Reopened Ramsgate’s 600-seat Granville Theatre with his partners',
    'Author of Anything’s Possible and the Penley the Panda books'],
  proof: [[MP + 'award-2018', 'Best Martial Arts Tuition Provider 2018', 'SME News Greater London Enterprise Awards'],
    [MP + 'trophy-2017', 'MAASIF Open British Champion', '2017'],
    [MP + 'parliament-letter', 'The Parliamentary Review 2018/19', 'Invitation from Sir Eric Pickles']]
};
/* his own words (public posts) */
const QUOTES = {
  keep: ['Just keep going, never back down.', 'Matt Milchard'],
  mind: ['A clear, relaxed mind leads to the best planning and ideas sessions.', 'Matt Milchard'],
  family: ['Family first, after all it is all for them anyway.', 'Matt Milchard'],
  now: ['Very few will take that step and go and make it happen. Be that person. What are you waiting for?', 'Matt Milchard']
};
const pull = k => `<blockquote class="bj-pull bj-rv"><span class="bj-qm" aria-hidden="true">“</span><p>${QUOTES[k][0]}</p><cite>${QUOTES[k][1]}</cite></blockquote>`;
const THREE = [
  ['target', 'You think like an owner', 'You stop reacting. One plan, one number, every Monday.', 'Decide on data, not on your mood.'],
  ['tag', 'You charge what you’re worth', 'Your price becomes a filter, not an apology.', 'Say the number. Then stop talking.'],
  ['clock', 'You get your evenings back', 'Systems take the repeat work. You keep the work only you can do.', 'Write it down once. Never explain it twice.']
];
const PAINS = [
  ['Working 14 hours and still getting nowhere?', 'Two 90-minute focus blocks a day. The rest gets planned, handed over or dropped.', 'Busy is not a business model.'],
  ['Winning at work, losing at home?', 'You plan the week around your life first, then the business.', 'Your family gets your best, not what’s left.'],
  ['Scared to say your price out loud?', 'The pricing sheet and calculator show you the number, and why it’s fair.', 'Price is what they pay. Value is why they stay.'],
  ['Does everything still run through you?', 'Record a task once, turn it into a checklist, hand it over.', 'Make it run without you.']
];
const LESSONS = ['Think like an owner', 'Your one-page business plan', 'Know your numbers', 'Build an offer people want', 'Your first 10 clients, no ads', 'Price it with a spine', 'Your Monday scorecard'];
const STACK = [['course', 'Business From Zero · 7 lessons', 97], ['pdf', '90-Day Blueprint PDF', 27], ['kit', 'PDF toolkit: offer, pricing, scorecard', 47],
  ['calc', 'Every business tool', 37], ['users', 'The private community', 49], ['live', 'Monday live with Matt', 40]];
const SWAP = [['Answering every call yourself', 'One person owns each job'], ['Guessing your prices', 'Pricing from your numbers'], ['Planning in your head', 'A one-page plan on the wall'],
  ['Weekends spent catching up', 'Two focus blocks, then home'], ['Going it alone', 'A room of owners who get it']];
const LOSE = ['Another quarter without a plan.', 'Another year at the same price.', 'Another Sunday on the laptop.'];
const REVS = [
  ['omar', 'Oliver K.', 'Kent', 'Logistics firm', 'First Friday off in two years.', 'The Monday scorecard changed how I run the place. My managers own their numbers now.'],
  ['daniel', 'Daniel R.', 'Canterbury', 'Electrical contractor', 'Day rate up 20%.', 'Ran the calculator, said the number, stopped talking. Nobody blinked.'],
  ['ahmed', 'Adam S.', 'Margate', 'Online shop', 'Ten customers, no ads.', 'Messaged people I already knew, like Matt said. Ten orders in three weeks.'],
  ['chris', 'Chris P.', 'Maidstone', 'Recruitment agency', 'Hired my first manager.', 'Used the paid trial task from the toolkit. Best hire I’ve made.'],
  ['george', 'George F.', 'Leeds', 'Café owner', 'Finally knows his numbers.', 'Ten minutes on a Friday. I know which days make money now.'],
  ['mark', 'Mark L.', 'Brighton', 'Marketing agency', 'One offer, one price.', 'Turned five services into one package. Sales calls got easy.']
];
const PDFS = [
  ['Offer Sheet', 'One clear promise, one clear price.', ['Who it’s for', 'The result', 'What’s included', 'The price', 'The guarantee']],
  ['Pricing Sheet', 'Your number, worked out properly.', ['Cost per sale', 'Hours per sale', 'Target margin', 'Your price', 'Raise plan']],
  ['Weekly Scorecard', 'Five numbers. Ten minutes. Every Monday.', ['Leads', 'Calls', 'Sales', 'Cash in', 'Hours worked']]
];
const WEEKS = ['Weeks 1–2', 'Weeks 3–4', 'Weeks 5–7', 'Weeks 8–10', 'Weeks 11–13'];
const FAQ = [
  ['Is it really free?', 'Yes. The circle is the free PMA Life Community. No card, no trial that turns into a bill.'],
  ['Do I need a business already?', 'No. Plenty of members are building one alongside a job.'],
  ['What’s in the free course?', 'Business From Zero: seven short lessons with Matt, from your first offer to your first clients.'],
  ['How much time does it take?', 'About 20 minutes a day. Join Monday live when you can.'],
  ['What’s the Inner Circle?', 'The paid group: every deep-dive course and weekly hot seats with Matt. £25 a month, only if you want more.'],
  ['Can I leave?', 'Any time, in one click.']
];

/* =====================================================================================
   BLOCKS
   ===================================================================================== */
const head = (kick, h, acc, p, cls = '') => `<header class="bj-head bj-rv ${cls}"><span class="bj-kick">${kick}</span><h2>${h}${acc ? ` <em>${acc}</em>` : ''}</h2>${p ? `<p>${p}</p>` : ''}</header>`;
const btn = (label, sub, cls = '') => `<a class="bj-cta ${cls}" href="#community" data-bj-join><span class="bj-ctat">${label} ${ic('arrow', 22)}</span>${sub ? `<small>${sub}</small>` : ''}</a>`;
const ticks = `<p class="bj-ticks"><span>${ic('check', 16)}Free forever</span><span>${ic('check', 16)}No card needed</span></p>`;
const price = `<div class="bj-price"><b class="bj-zero">£0</b><span class="bj-was"><s>Worth £${OFFER.worth}</s><small>today</small></span><i class="bj-free">FREE</i></div>`;
const contents = `<ul class="bj-inc">${OFFER.items.map(([k, t, s]) => `<li>${ic(k, 22)}<span><b>${t}</b><small>${s}</small></span></li>`).join('')}</ul>`;
/* the offer card: one block, duplicated through the page with a new ribbon and headline each time */
function offer(i, extra = '') {
  const [rib, kick, h, sub, tone, line] = CARDS[i % CARDS.length];
  return `<section class="bj-offerband" aria-label="${esc(OFFER.name)}"><div class="bj-offer bj-rv ${tone}">
    <span class="bj-rib">${ic(tone ? 'fire' : 'star', 15, 1)}${rib}</span>
    <p class="bj-ok">${kick}</p><h3 class="bj-oh">${h}</h3><p class="bj-os">${sub}</p>
    <div class="bj-orule"></div>
    <p class="bj-oname">${ic('lock', 15)}${OFFER.name}</p>
    ${price}${contents}
    ${btn('Join the free circle', line)}${ticks}${extra}
  </div></section>`;
}
const vid = (id, cls = '', auto = true) => `<video class="${cls}" ${auto ? 'data-bj-auto muted loop' : ''} playsinline preload="none" poster="${V}${id}.jpg" src="${V}${id}.mp4"></video>`;

function wallHTML() {
  return WALL.map(([k, src, cap, sub, tall], i) => {
    if (k === 'p') return `<figure class="bj-tile bj-rv bj-ph ${tall || ''}" style="--d:${i % 3}"><img src="${IM}${src}.webp" alt="Matt Milchard: ${esc(cap)}" loading="lazy" decoding="async"><figcaption><b>${cap}</b><small>${sub}</small></figcaption></figure>`;
    if (k === 'v') return `<figure class="bj-tile bj-rv bj-vd ${tall ? 'tall' : ''}" style="--d:${i % 3}">${vid(src)}<figcaption><b>${cap}</b><small>${sub}</small></figcaption></figure>`;
    return `<figure class="bj-tile bj-rv bj-reel" style="--d:${i % 3}"><button class="bj-reelbtn" data-bj-reel aria-label="Play: ${esc(cap)}">${vid(src, '', false)}<span class="bj-play">${ic('play', 26, 1)}</span></button><figcaption><b>${cap}</b><small>${ic('play', 12, 1)} ${sub}</small></figcaption></figure>`;
  }).join('');
}
function storyHTML() {
  const S = STORY;
  const step = ([y, t, d, reel, imgs], i) => `<li class="bj-tl bj-rv">
    <span class="bj-tly">${y.startsWith('ic:') ? `<i class="bj-tlic">${ic(y.slice(3), 26)}</i>` : `<b>${y}</b>`}</span>
    <div class="bj-tlc"><h3>${t}</h3><p>${d}</p>
      ${imgs.length || reel ? `<div class="bj-tlmedia">${imgs.map(([src, cap]) => `<figure><img src="${IM}${src}.webp" alt="Matt Milchard: ${esc(cap)}" loading="lazy" decoding="async"><figcaption>${cap}</figcaption></figure>`).join('')}
      ${reel ? `<button class="bj-tlreel" data-bj-reel aria-label="Watch Matt tell it">${vid(reel, '', false)}<span class="bj-play">${ic('play', 20, 1)}</span><em>${ic('sound', 14)} In his words</em></button>` : ''}</div>` : ''}</div></li>`;
  return `<div class="bj-storyhead bj-rv"><figure class="bj-portrait"><img src="${IM}${S.photo}.webp" alt="Matt Milchard" loading="lazy" decoding="async"></figure>
      <div><span class="bj-kick">The story</span><h2>Matt <em>Milchard</em></h2><p>${S.intro}</p></div></div>
    <ol class="bj-tline">${S.steps.map(step).join('')}</ol>
    ${pull('keep')}
    <div class="bj-creds bj-rv"><h3>${ic('shield', 20)} Why listen to Matt</h3><ul>${S.creds.map(c => `<li>${ic('check', 18)}<span>${c}</span></li>`).join('')}</ul></div>
    <div class="bj-proof">${S.proof.map(([src, t, s2], i) => `<figure class="bj-pcard bj-rv" style="--d:${i}"><div class="bj-pimg"><img src="${IM}${src}.webp" alt="${esc(t)}" loading="lazy" decoding="async"></div><figcaption><b>${t}</b><small>${s2}</small></figcaption></figure>`).join('')}</div>`;
}
function pdfMock(t, rows, i) {
  return `<div class="bj-paper" style="--r:${[-3, 2, -1][i]}deg" aria-hidden="true"><div class="bj-ptop"><img src="assets/brand/logo-badge.png" alt=""><span>PMA Life · Business</span></div>
    <b class="bj-ptitle">${t}</b><div class="bj-prows">${rows.map(r => `<span><i>${r}</i><u></u></span>`).join('')}</div><div class="bj-pfoot"><u></u><u></u></div></div>`;
}

function journeyHTML(pd) {
  return `
  <section class="bj-sec bj-promise" id="p-path"><div class="bj-col">
    ${head('Matt Milchard · Business', 'Build a business', 'that buys back your life', 'One minute from Matt. Sound on.', 'center')}
    <div class="bj-hero-vid bj-rv"><div class="bj-vframe">${vid('18-winning-business-losing-life', 'bj-mainv')}
      <button class="bj-listen" data-bj-listen>${ic('sound', 20)}<span>Tap to listen</span></button></div>
      <p class="bj-vcap">Winning at work, losing at home? Matt on why that’s not success.</p></div>
    <p class="bj-lede bj-rv">The free circle is where Matt teaches the business side of PMA Life: <b>the plan, the price, the systems</b>.</p>
    <div class="bj-aims bj-rv"><h3>What we want for you</h3><ul>${AIMS.map(a => `<li>${ic('check', 18)}${a}</li>`).join('')}</ul></div>
  </div></section>
  ${offer(0)}

  <section class="bj-sec bj-wallsec" id="bj-wall"><div class="bj-wide">
    ${head('Matt on camera', 'Not a logo.', 'A real man, on camera.', 'Then and now. Photos and reels of Matt.', 'center')}
    <div class="bj-wall">${wallHTML()}</div>
  </div></section>
  ${offer(1)}

  <section class="bj-sec bj-story" id="bj-story"><div class="bj-col">${storyHTML()}</div></section>
  ${offer(2)}

  <section class="bj-sec" id="bj-three"><div class="bj-col">
    ${head('In 90 days', 'Three things', 'that change in you', '', 'center')}
    ${pull('mind')}
    <div class="bj-three">${THREE.map(([k, t, d, b], i) => `<article class="bj-th bj-rv" style="--d:${i}"><span class="bj-thic">${ic(k, 28)}</span><h3>${t}</h3><div class="bj-inbox"><small>In the circle</small><p>${d}</p></div><b>${b}</b></article>`).join('')}</div>
  </div></section>

  <section class="bj-sec" id="bj-you"><div class="bj-col">
    ${head('Is this you?', 'Good at the work,', 'tired of the business?', 'If one of these hits home, the circle is for you.', 'center')}
    <div class="bj-pains">${PAINS.map(([q, a, b], i) => `<article class="bj-pain bj-rv" style="--d:${i % 2}"><h3>${q}</h3><div class="bj-inbox"><small>In the circle</small><p>${a}</p></div><b>${b}</b></article>`).join('')}</div>
    ${pull('family')}
    <div class="bj-truth bj-rv"><p>The problem isn’t you.</p><p>Nobody taught you <em>how a business runs.</em></p></div>
  </div></section>
  ${offer(3)}

  <section class="bj-sec" id="bj-get"><div class="bj-col">
    ${head('What you get', 'Everything inside', 'the free circle', 'Join once. It’s all yours, free.', 'center')}
    <div class="bj-course bj-rv"><div class="bj-cvid">${vid('matt-business-2', '')}<span class="bj-ctag">${ic('course', 16)} Free course</span></div>
      <div class="bj-cbody"><h3>Business From Zero</h3><p>Seven short lessons by Matt.</p>
      <ol class="bj-lessons">${LESSONS.map(l => `<li>${ic('play', 14, 1)}<span>${l}</span></li>`).join('')}</ol></div></div>
    <div class="bj-gets">${[['live', 'Monday live with Matt', 'Bring a question. Leave with an answer.'], ['users', 'The private community', 'Wins, questions and owners who get it.'], ['kit', 'PDFs that do the work', 'Offer, pricing, scorecard. Print and fill.'], ['calc', 'Every business tool', 'Try two of them below, right now.']]
      .map(([k, t, d], i) => `<article class="bj-get bj-rv" style="--d:${i % 2}">${ic(k, 26)}<h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
    <div class="bj-stack bj-rv"><div class="bj-sth">${ic('lock', 18)} What you get today</div>
      ${STACK.map(([k, t, v]) => `<div class="bj-str">${ic(k, 18)}<span>${t}</span><s>£${v}</s></div>`).join('')}
      <div class="bj-str bj-sttot"><span>Total value</span><s>£${OFFER.worth}</s></div>
      <div class="bj-str bj-stpay"><span>You pay today</span><b>£0</b></div></div>
  </div></section>

  <section class="bj-sec" id="bj-swap"><div class="bj-col">
    ${head('Before and after', 'Keep doing this,', 'or start doing this', '', 'center')}
    <div class="bj-swap bj-rv"><div class="bj-swh"><span>${ic('x', 18)} Keep doing this</span><span>${ic('check', 18)} Start doing this</span></div>
      ${SWAP.map(([a, b]) => `<div class="bj-swr"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
    <div class="bj-futures">
      <article class="bj-fut good bj-rv"><h3>${ic('check', 20)} If you start today</h3><p>90 days from now you have a plan, a price and a Monday routine. And a room of owners behind you.</p></article>
      <article class="bj-fut bad bj-rv" style="--d:1"><h3>${ic('clock', 20)} If you say “next month”</h3><p>90 days from now you’re exactly here. Same hours, same prices, same Sunday nights.</p></article>
    </div>
    <div class="bj-lose bj-rv"><h3>What waiting costs you</h3><ul>${LOSE.map(l => `<li>${ic('x', 18)}${l}</li>`).join('')}</ul></div>
    ${pull('now')}
    <p class="bj-punch bj-rv">Waiting doesn’t save you anything.<br><em>It just costs you another quarter.</em></p>
  </div></section>
  ${offer(4)}

  <section class="bj-sec" id="bj-revs"><div class="bj-wide">
    ${head('Members say', 'Owners who', 'started free', 'Real businesses. Small wins that stack up.', 'center')}
    <div class="bj-revs">${REVS.map(([ph, n, town, biz, win, q], i) => `<article class="bj-rev bj-rv" style="--d:${i % 3}">
      <span class="bj-stars" aria-label="5 stars">${ic('star', 16, 1).repeat(5)}</span><h3>${win}</h3><p>“${q}”</p>
      <footer><img src="${IM}people/${ph}.webp" alt="" loading="lazy" decoding="async" width="48" height="48"><span><b>${n}</b><small>${biz} · ${town}</small></span></footer></article>`).join('')}</div>
  </div></section>
  ${offer(5)}

  <section class="bj-sec bj-plan" id="bj-plan"><div class="bj-col">
    ${head('The 90-day path', 'Your first 90 days,', 'step by step', 'Tap a step to see Matt’s videos for it.', 'center')}
    <div class="bj-pathslot"></div>
  </div></section>

  <section class="bj-sec bj-tools" id="p-tool"><div class="bj-wide">
    ${head('Try the tools free', 'Use them now.', 'No sign-up.', 'Two of Matt’s tools, live on this page. Build your plan, then check your price.', 'center')}
    <div class="bj-toolslot"></div>
    <div class="bj-pdfhead bj-rv"><h3>${ic('pdf', 22)} The PDF toolkit</h3><p>Inside the circle, ready to print.</p></div>
    <div class="bj-pdfs">${PDFS.map(([t, s, rows], i) => `<article class="bj-pdf bj-rv" style="--d:${i}">${pdfMock(t, rows, i)}<h3>${t}</h3><p>${s}</p>
      <a class="bj-btn2" href="#community" data-bj-join>Get it free in the circle ${ic('arrow', 18)}</a></article>`).join('')}</div>
  </div></section>

  <section class="bj-sec" id="bj-faq"><div class="bj-col">
    ${head('Questions', 'Before you', 'join', '', 'center')}
    <div class="bj-faq bj-rv">${FAQ.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${q}<i>${ic('arrow', 18)}</i></summary><p>${a}</p></details>`).join('')}</div>
  </div></section>

  <section class="bj-sec bj-final" id="p-join"><div class="bj-col">
    ${head('One last thing', 'In 90 days, will you say', '“I wish I’d started”?', 'Or “glad I did”. Join today and make it the second one.', 'center')}
    <div class="bj-joincard bj-rv" id="bj-join">
      <span class="bj-rib">${ic('star', 15, 1)}Your seat is saved</span>
      <p class="bj-oname">${ic('lock', 15)}${OFFER.name}</p>${price}${contents}
      <form class="bj-form" novalidate>
        <label><span>${ic('user', 16)} Full name</span><input name="name" autocomplete="name" placeholder="e.g. James Wright" required></label>
        <label><span>${ic('mail', 16)} Email</span><input name="email" type="email" autocomplete="email" placeholder="you@email.com" required></label>
        <label><span>${ic('phone', 16)} Mobile</span><div class="bj-tel"><b>+44</b><input name="phone" type="tel" autocomplete="tel-national" inputmode="tel" placeholder="7700 900123"></div></label>
        <p class="bj-ferr" hidden>Add your name and a valid email.</p>
        <button class="bj-cta" type="submit"><span class="bj-ctat">Join free ${ic('arrow', 22)}</span><small>Instant access to the circle</small></button>
        ${ticks}
      </form>
      <div class="bj-done" hidden><span class="bj-okc">${ic('check', 34)}</span><h3>You’re in, <em data-nm></em>.</h3><p>Lesson one of Business From Zero is waiting.</p>
        <a class="bj-cta" href="#community-app"><span class="bj-ctat">Enter the community ${ic('arrow', 22)}</span></a></div>
    </div>
    <a class="bj-more bj-rv" href="#community-pricing">${ic('crown', 18)}<span>Want more? <b>Inner Circle</b>, £25/month</span>${ic('arrow', 16)}</a>
  </div></section>
  <div class="bj-sticky" aria-hidden="true"><div class="bj-stin"><span class="bj-stp"><b>£0</b><s>£${OFFER.worth}</s></span>
    <a class="bj-stbtn" href="#community" tabindex="-1" data-bj-join>Join the free circle ${ic('arrow', 18)}</a></div></div>`;
}

/* =====================================================================================
   BUILD + WIRE
   ===================================================================================== */
function build(el, pd, offs) {
  const hero = el.querySelector('.bz-hero');
  if (!hero || el.querySelector('.bj-root')) return;
  el.classList.add('bj-page');
  const path = el.querySelector('#p-path'), toolRoot = el.querySelector('#p-tool .bt-root'), others = el.querySelector('.p-others');
  const sub = el.querySelector('.p-subnav');
  /* everything after the hero (and the sub-nav) goes; the journey takes its place */
  [...el.children].forEach(n => { if (n !== hero && n !== sub && n !== others) n.remove(); });
  const root = document.createElement('div');
  root.className = 'bj-root';
  root.innerHTML = journeyHTML(pd);
  if (others) el.insertBefore(root, others); else el.appendChild(root);
  /* move the existing, already wired pieces in */
  if (path) {
    path.id = 'bj-path'; path.classList.add('bj-pathband');
    const h = path.querySelector('.p-head'); if (h) h.remove();
    path.querySelectorAll('.p-stepbtn > b').forEach((b, i) => { if (WEEKS[i]) b.insertAdjacentHTML('afterbegin', `<em class="bj-wk">${ic('cal', 13)} ${WEEKS[i]}</em>`); });
    root.querySelector('.bj-pathslot').appendChild(path);
  }
  if (toolRoot) root.querySelector('.bj-toolslot').appendChild(toolRoot);
  if (sub) {
    const secs = sub.querySelector('.p-secs');
    if (secs) secs.innerHTML = [['Watch', 'p-path'], ['Matt', 'bj-wall'], ['Story', 'bj-story'], ['What you get', 'bj-get'], ['Members', 'bj-revs'], ['Tools', 'p-tool'], ['FAQ', 'bj-faq'], ['Join free', 'p-join']]
      .map(([t, id]) => `<button data-to="${id}">${t}</button>`).join('');
  }

  /* slam-in reveals */
  const rvs = [...root.querySelectorAll('.bj-rv')];
  if (P.reduced || !('IntersectionObserver' in window)) rvs.forEach(n => n.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rvs.forEach(n => io.observe(n)); offs.push(() => io.disconnect());
  }

  /* muted loops play only while on screen */
  const autos = [...root.querySelectorAll('video[data-bj-auto]')];
  autos.forEach(v => { v.muted = true; });
  const play = v => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  if (!P.reduced) {
    const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'metadata'; play(v); } else v.pause(); }), { threshold: .25 });
    autos.forEach(v => vio.observe(v)); offs.push(() => { vio.disconnect(); autos.forEach(v => v.pause()); });
  }

  /* tap-to-play reels (with sound); one at a time */
  let cur = null;
  const stopCur = () => { if (cur) { cur.pause(); cur.closest('[data-bj-reel]').classList.remove('on'); cur = null; } };
  const main = root.querySelector('.bj-mainv'), listen = root.querySelector('[data-bj-listen]');
  const onClick = e => {
    const r = e.target.closest('[data-bj-reel]');
    if (r) {
      const v = r.querySelector('video');
      if (cur === v) { stopCur(); return; }
      stopCur(); if (main && !main.muted) { main.muted = true; listen.classList.remove('on'); }
      v.muted = false; v.controls = false; cur = v; r.classList.add('on'); play(v);
      v.onended = () => { if (cur === v) stopCur(); };
      return;
    }
    if (e.target.closest('[data-bj-listen]') && main) {
      const on = main.muted; stopCur();
      main.muted = !on; if (on) { main.currentTime = 0; main.loop = false; play(main); } else main.loop = true;
      listen.classList.toggle('on', on); listen.querySelector('span').textContent = on ? 'Sound on' : 'Tap to listen';
      listen.querySelector('svg').outerHTML = ic(on ? 'mute' : 'sound', 20);
      main.onended = () => { main.muted = true; main.loop = true; listen.classList.remove('on'); listen.querySelector('span').textContent = 'Tap to listen'; play(main); };
    }
  };
  root.addEventListener('click', onClick);
  offs.push(() => { root.removeEventListener('click', onClick); stopCur(); });

  /* final form: joins the existing free community (GHL: a form whose workflow adds the contact to the free group) */
  const form = root.querySelector('.bj-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim(), email = form.email.value.trim();
    const ok = name.length > 1 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
    form.querySelector('.bj-ferr').hidden = ok;
    if (!ok) { form.classList.remove('bj-shake'); void form.offsetWidth; form.classList.add('bj-shake'); return; }
    const b = form.querySelector('button'); b.disabled = true; b.querySelector('.bj-ctat').textContent = 'Joining…';
    setTimeout(() => {
      const first = name.split(' ')[0].slice(0, 18);
      if (!P.store.get('c.me', null)) P.store.set('c.me', { name: first, email, phone: form.phone.value.trim() ? '+44 ' + form.phone.value.trim() : '', pillar: 'business', ts: Date.now() });
      form.hidden = true; const d = root.querySelector('.bj-done'); d.hidden = false; d.querySelector('[data-nm]').textContent = first;
    }, 600);
  });

  /* sticky join bar: shows after the hero, hides at the final form (two observers, no scroll handler) */
  const bar = root.querySelector('.bj-sticky'), fin = root.querySelector('#p-join');
  document.body.appendChild(bar); /* fixed bar lives on <body> so no transformed parent can trap it */
  let pastHero = false, atEnd = false;
  const paint = () => { const on = pastHero && !atEnd; bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', on ? 'false' : 'true'); bar.querySelector('a').tabIndex = on ? 0 : -1; };
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; else atEnd = e.isIntersecting || e.boundingClientRect.top < 0;
    paint();
  }), { threshold: 0 });
  sio.observe(hero); sio.observe(fin); offs.push(() => sio.disconnect());
  let lastW = 0;
  const fit = () => {
    if (innerWidth === lastW) return; lastW = innerWidth;
    const tabs = document.getElementById('tabs');
    const tb = tabs && getComputedStyle(tabs).display !== 'none' && tabs.getBoundingClientRect().height < 140 ? tabs.getBoundingClientRect().height : 0;
    bar.style.setProperty('--bjtab', Math.round(tb) + 'px');
  };
  fit(); addEventListener('resize', fit, { passive: true }); offs.push(() => removeEventListener('resize', fit));
  /* the bar is fixed: keep it out of the page when the route changes */
  offs.push(() => bar.remove());
}

const orig = window.PMA_BIZ;
window.PMA_BIZ = (el, pd, offs) => {
  if (orig) orig(el, pd, offs);
  /* pillars.js wires the old sections right after this call; build once that synchronous work is done */
  queueMicrotask(() => { try { build(el, pd, offs); } catch (err) { console.warn('bizjourney', err); } });
};
})();
