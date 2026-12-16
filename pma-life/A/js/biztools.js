/* PMA Life - Business page tools (#business, the "Business tools" section).
   1) "Your 90-Day Business Blueprint": a 7-step form that builds a branded multi-page PDF in the browser (jsPDF, bundled
      in js/vendor/ and only loaded when someone asks for their PDF; Anton for the headings).
   2) "Profit & pricing calculator": price, cost, hours and goal in; sales needed, margin, hourly rate and the
      "raise your price" bars out.
   Same file in every variation (A-F). pillars.js calls PMA_BIZTOOLS(root, offs) from toolBusiness(). */
(() => {
const P = window.PMA;
const esc = s => P.esc(s);
const gbp = n => '£' + Math.round(n).toLocaleString('en-GB');
const get = (k, d) => { try { return Object.assign({}, d, P.store.get('pl.' + k, {}) || {}); } catch { return { ...d }; } };
const put = (k, v) => { try { P.store.set('pl.' + k, v); } catch {} };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const num = s => { const n = parseFloat(String(s).replace(/[^0-9.]/g, '')); return isFinite(n) ? n : 0; };
const nice = n => n < 100 ? Math.max(5, Math.round(n / 5) * 5) : n < 1000 ? Math.round(n / 10) * 10 : n < 10000 ? Math.round(n / 50) * 50 : Math.round(n / 500) * 500;
const dec = n => n < 10 ? (Math.ceil(n * 10) / 10).toString() : Math.ceil(n).toString();
const coarse = matchMedia('(pointer:coarse)').matches;
const fillR = r => { if (r) r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); };

/* ---------- icons (stroke, 24 grid) ---------- */
const I = (d, s = 22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  idea: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  start: '<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2"/><path d="M9 15l-3-3c1.2-3.7 4.6-8.5 13-9-.5 8.4-5.3 11.8-9 13l-1-1z"/><circle cx="15" cy="9" r="1.6"/>',
  grow: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  scale: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  leads: '<path d="M6 3v8a6 6 0 0 0 12 0V3"/><path d="M6 7h4M14 7h4"/>',
  sales: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  delivery: '<path d="M3 8l9-5 9 5v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  systems: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  mindset: '<path d="M12 22c4.4 0 7-2.9 7-6.6 0-4-3.5-6-4.2-10.4-2.6 1.6-3.3 4.4-3.1 6.2-1.4-.8-2.2-2.4-2.2-4.2C7 9 5 11.6 5 15.4 5 19.1 7.6 22 12 22z"/>',
  pound: '<path d="M17 20H7c1.6-1.1 2.4-2.7 2.4-4.7V8.5A4 4 0 0 1 16.8 7"/><path d="M6.5 13h8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1.2-3.4 3.7-5 6.5-5s5.3 1.6 6.5 5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c1.8.6 3 2.2 3.6 5"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  down: '<path d="M12 4v12M6 11l6 6 6-6M4 21h16"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
  calc: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  build: '<path d="M4 21V10l8-6 8 6v11"/><path d="M9 21v-6h6v6"/>'
};
const ic = (k, s) => I(IC[k], s);

/* ---------- blueprint content ---------- */
const STAGES = [['idea', 'Just an idea', 'idea'], ['start', 'First sales', 'start'], ['grow', 'Growing', 'grow'], ['scale', 'Ready to scale', 'scale']];
const BLOCKS = {
  leads: { label: 'Leads', sub: 'Not enough people know', focus: 'getting seen by the right people', word: 'getting leads' },
  sales: { label: 'Sales', sub: 'People look but don\'t buy', focus: 'turning conversations into sales', word: 'selling' },
  delivery: { label: 'Delivery', sub: 'Too much on my plate', focus: 'delivering more in less of your time', word: 'delivery' },
  systems: { label: 'Systems', sub: 'It all lives in my head', focus: 'building systems that run without you', word: 'systems' },
  mindset: { label: 'Mindset', sub: 'I get in my own way', focus: 'focus, belief and daily action', word: 'your one priority' }
};
const PHASES = [
  ['Days 1–30', 'Foundation', 'Set the base and land your first wins.'],
  ['Days 31–60', 'Momentum', 'Double what works. Drop what doesn\'t.'],
  ['Days 61–90', 'Freedom', 'Buy back your time and lock it in.']
];
const PLAN = {
  leads: [
    [c => `Write down where ${c.who} spend their time, online and offline. Pick the two best places.`,
     c => `Post 3 times this week about one problem ${c.who} have. One message, three angles.`,
     c => `Start ${c.outreachW} conversations this week with people who fit. Help first, no pitch.`,
     c => 'Ask 5 happy clients or contacts for one introduction each.'],
    [c => 'Make one free lead magnet (a checklist or a short guide) and put it in your bio.',
     c => 'Book one collaboration: a podcast, a guest post or a joint live.',
     c => 'Reply to every lead within 24 hours. Track every one in one sheet.',
     c => 'Look at weeks 1 to 4. Double the channel that worked, drop the rest.'],
    [c => 'Write 10 posts in one sitting and schedule them for the month.',
     c => 'Turn your best post into a simple ad and test it at £5 a day.',
     c => 'Launch a referral reward for clients who bring a friend.',
     c => `Review: which channel brought the most ${c.who}? Put 80% of your effort there.`]
  ],
  sales: [
    [c => 'Write your 5 most common objections and a one-line answer for each.',
     c => 'Build a simple call script: the problem, what it costs them, your plan, the price.',
     c => `Book ${c.callsW} sales calls this week. Ask for the sale on every one.`,
     c => 'Note what happens on every call. Find the moment people go cold.'],
    [c => 'Collect 3 testimonials or results. Show them before you say the price.',
     c => `Add a clear guarantee to ${c.offer}.`,
     c => 'Follow up every "maybe" within 48 hours with one helpful message.',
     c => 'Test a deadline: a bonus for anyone who starts this week.'],
    [c => 'Raise your price by 10% for new clients. Watch your close rate.',
     c => `Offer a payment plan on ${c.offer}.`,
     c => 'Turn your best call into a short video so people arrive ready to buy.',
     c => 'Review your close rate. Aim for 1 in 4 calls or better.']
  ],
  delivery: [
    [c => `List every task it takes to deliver ${c.offer}. Time each one this week.`,
     c => 'Mark every task: only I can do this, or someone else could.',
     c => 'Write a step-by-step checklist for the task you repeat most.',
     c => 'Put delivery on set days. Protect the rest of the week for growth.'],
    [c => 'Make templates for your 3 most repeated emails or documents.',
     c => 'Hand one task to a freelancer or VA, even for 2 hours a week.',
     c => 'Batch client work: same type of task, same time slot.',
     c => 'Ask clients what they value most. Cut what they never notice.'],
    [c => 'Move 1-to-1 parts into group or recorded sessions where you can.',
     c => 'Hand off a second task. Win back 5 hours a week.',
     c => 'Set boundaries in writing: your hours and your reply times.',
     c => 'Review: fewer hours per client, same or better results?']
  ],
  systems: [
    [c => 'Map your sales process from first hello to paid. One page.',
     c => 'Pick one home for every lead and client: one CRM or one sheet.',
     c => 'Set up online booking so calls book themselves.',
     c => 'Set up automatic invoices and card payments.'],
    [c => 'Write a welcome email that goes out the moment someone buys.',
     c => 'Record a 5-minute video for every task you repeat each week.',
     c => 'Build a one-screen dashboard: leads, calls, sales, revenue, hours.',
     c => 'Automate one follow-up message for every new lead.'],
    [c => 'Hand one recorded process to someone else.',
     c => 'Book a weekly 30-minute CEO hour to review your numbers.',
     c => 'Take a full day off. Note what broke and fix that system.',
     c => 'Review: what still needs you? Plan the next handover.']
  ],
  mindset: [
    [c => 'Write your why: the life this business pays for. Keep it on your desk.',
     c => 'Pick your one priority each day before you open your phone.',
     c => 'Do the hardest task first: 90 minutes, phone in another room.',
     c => 'Write down 3 wins every night, however small.'],
    [c => `Say your goal of ${c.goalTxt} a month out loud to 3 people you trust.`,
     c => 'Swap one hour of scrolling a day for one hour of action.',
     c => 'Find a peer and check in with each other every Friday.',
     c => 'Say no to one thing that doesn\'t move the business.'],
    [c => 'Make one bold ask: a bigger client, a higher price or a partnership.',
     c => 'Plan a full day off with the people you love, and keep it.',
     c => 'Read your day 1 notes. Write down how far you\'ve come.',
     c => 'Set your next 90-day goal.']
  ]
};

/* the maths behind the blueprint */
function calc(a) {
  const price = Math.max(1, num(a.price)), goal = Math.max(1, num(a.goal)), hours = Math.max(1, num(a.hours));
  const spm = Math.ceil(goal / price), spw = spm * 12 / 52;
  const hrsMonth = hours * 52 / 12, perHour = goal / hrsMonth;
  const calls = Math.ceil(spm / 0.25), convos = calls * 3;
  const callsW = Math.max(1, Math.ceil(calls * 12 / 52)), outreachW = Math.max(5, Math.ceil(convos * 12 / 52));
  const daily = Math.max(2, Math.ceil(convos / 21));
  const ramp = [Math.max(1, Math.ceil(spm * 0.4)), Math.max(1, Math.ceil(spm * 0.7)), spm];
  const ladder = [price, nice(price * 2.2), nice(price * 4)];
  const hiPrice = nice(goal / 20);
  return { price, goal, hours, spm, spw, hrsMonth, perHour, calls, convos, callsW, outreachW, daily, ramp, ladder, hiPrice, salesW: Math.max(1, Math.ceil(spw)) };
}
function checks(a, n) {
  const out = [];
  if (n.spm > 40) out.push(`That's ${n.spm} sales a month. A premium offer at ${gbp(n.hiPrice)} would need only 20.`);
  else if (n.spm <= 4) out.push(`Only ${n.spm} sale${n.spm > 1 ? 's' : ''} a month. Your price does the heavy lifting, so make every sale count.`);
  else out.push(`${n.spm} sales a month is very doable. Fill your calendar first, then raise your price.`);
  if (n.perHour < 30) out.push(`At ${gbp(n.perHour)} an hour you're underpaid. The fix is price, not more hours.`);
  else if (n.perHour > 250) out.push(`${gbp(n.perHour)} an hour is a big ask of ${n.hours} hours a week. Systems and help will get you there.`);
  else out.push(`${gbp(n.perHour)} an hour is a strong, realistic target for your time.`);
  return out;
}
const ctxFor = (a, n) => ({ who: a.who.trim() || 'your clients', offer: a.offer.trim() || 'your offer', goalTxt: gbp(n.goal), callsW: n.callsW, outreachW: n.outreachW });
function planFor(a, n) {
  const c = ctxFor(a, n), b = PLAN[a.block] || PLAN.leads;
  return b.map((wk, pi) => {
    let acts = wk.map(f => f(c));
    if (pi === 0 && a.stage === 'idea') acts = [`Talk to 10 of ${c.who} about the problem before you build anything.`, ...acts.slice(0, 3)];
    if (pi === 2 && a.stage === 'scale') acts[1] = 'Hire or contract your first key person for the work you like least.';
    return acts;
  });
}
function dailyFor(a, n) {
  const B = BLOCKS[a.block] || BLOCKS.leads;
  return ['Plan tomorrow tonight. 10 minutes, top 3 tasks.',
    `One 90-minute focus block on ${B.word}.`,
    `Reach out to ${n.daily} new people.`,
    'Follow up with everyone waiting on you.',
    'Log your numbers: leads, calls, sales.',
    'Move your body for 30 minutes.',
    'Phone away for time with the people you love.'];
}

/* ---------- scripts on demand ---------- */
const loaded = {};
const loadScript = src => loaded[src] || (loaded[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error('load ' + src)); }; document.head.appendChild(s); }));
const toB64 = buf => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const dataURL = src => fetch(src).then(r => r.blob()).then(b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }));
const kit = () => Promise.all([
  loadScript('js/vendor/jspdf.umd.min.js'),
  fetch('js/vendor/anton.ttf').then(r => r.arrayBuffer()).then(toB64),
  dataURL('assets/brand/logo.png'),
  dataURL('assets/brand/logo-light.png')
]).then(([, anton, logo, logoLight]) => ({ anton, logo, logoLight }));

/* PDF text: keep to what the fonts can draw */
const pdfSafe = (s, max = 90) => String(s || '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[^\x20-\x7E -ÿ–—…]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

/* =====================================================================================
   PDF
   ===================================================================================== */
function buildPDF(K, a) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  doc.addFileToVFS('Anton.ttf', K.anton); doc.addFont('Anton.ttf', 'Anton', 'normal');
  doc.setProperties({ title: 'Your 90-Day Business Blueprint', author: 'PMA Life', creator: 'PMA Life' });
  const W = 210, H = 297, M = 18, CW = W - M * 2;
  const n = calc(a), plan = planFor(a, n);
  const S = { name: pdfSafe(a.name, 24), biz: pdfSafe(a.biz, 60), who: pdfSafe(a.who, 80) || 'your clients', offer: pdfSafe(a.offer, 80) || 'your offer' };
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const C = { ink: '#141210', ink2: '#2a2622', mute: '#7a7268', line: '#e4ddd2', paper: '#f6f2eb', cream: '#f5efe4', green: '#1fbf4f', green2: '#128a35', neon: '#3CF04A', gold: '#f2b440', fire: '#ff7a1a', ember: '#d9480f', coal: '#0d0b0a' };
  const B = BLOCKS[a.block] || BLOCKS.leads;
  const font = (f, s, c) => { doc.setFont(f === 'A' ? 'Anton' : 'helvetica', f === 'A' ? 'normal' : f); doc.setFontSize(s); if (c) doc.setTextColor(c); };
  const fill = c => doc.setFillColor(c), stroke = c => doc.setDrawColor(c);
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const fireBar = (x, y, w, h) => { const s = [rgb(C.ember), rgb(C.fire), rgb(C.gold)], N = 40; for (let i = 0; i < N; i++) { const t = i / (N - 1), k = t < .5 ? 0 : 1, u = t < .5 ? t * 2 : (t - .5) * 2; const c = s[k].map((v, j) => Math.round(v + (s[k + 1][j] - v) * u)); doc.setFillColor(c[0], c[1], c[2]); doc.rect(x + w * i / N, y, w / N + .15, h, 'F'); } };
  /* spaced caps; jsPDF's own align ignores charSpace, so align by hand */
  const spaced = (t, x, y, cs, al) => { const w = doc.getTextWidth(t) + cs * (t.length - 1); doc.text(t, al === 'right' ? x - w : al === 'center' ? x - w / 2 : x, y, { charSpace: cs }); };
  const kick = (t, x, y, c = C.green2, o = {}) => { font('bold', 7.5, c); spaced(t.toUpperCase(), x, y, o.charSpace ?? .9, o.align); };
  const title = (k, t, y, sz = 34) => { kick(k, M, y); font('A', sz, C.ink); const lines = doc.splitTextToSize(t.toUpperCase(), CW); doc.text(lines, M, y + 4 + sz * .3528 * .92, { lineHeightFactor: 1.02 }); const yb = y + 4 + sz * .3528 * (.92 + 1.02 * (lines.length - 1)) + 4.5; fireBar(M, yb, 34, 1.6); return yb + 10; };
  const box = (x, y, w, h, c, r = 2.5) => { fill(c); doc.roundedRect(x, y, w, h, r, r, 'F'); };
  const tick = (x, y, s = 4.2) => { stroke(C.ink2); doc.setLineWidth(.35); doc.roundedRect(x, y, s, s, .8, .8, 'S'); };
  const para = (t, x, y, w, sz = 10, c = C.ink2, st = 'normal', lh = 1.4) => { font(st, sz, c); const L = doc.splitTextToSize(t, w); doc.text(L, x, y, { lineHeightFactor: lh }); return y + L.length * sz * .3528 * lh; };
  const rule = (x1, y, x2, c = C.line, w = .3) => { stroke(c); doc.setLineWidth(w); doc.line(x1, y, x2, y); };

  /* ---- 1. cover ---- */
  fill(C.cream); doc.rect(0, 0, W, H, 'F');
  doc.setGState(new doc.GState({ opacity: .55 })); fill('#e3ecd9'); doc.circle(182, 70, 78, 'F'); doc.setGState(new doc.GState({ opacity: 1 }));
  doc.addImage(K.logo, 'PNG', M - 2, 16, 46, 46 * 544 / 600);
  kick('Prepared for', W - M, 26, C.mute, { align: 'right' });
  font('A', 24, C.ink); doc.text(S.name.toUpperCase(), W - M, 37, { align: 'right' });
  font('normal', 9, C.mute); doc.text(date, W - M, 43, { align: 'right' });
  kick('PMA Life · Business', M, 104);
  font('A', 66, C.ink); doc.text('YOUR 90-DAY', M, 128); doc.text('BUSINESS', M, 152);
  font('A', 66, C.green); doc.text('BLUEPRINT', M, 176);
  fireBar(M, 184, 44, 2);
  let y = 198;
  if (S.biz) { font('bold', 15, C.ink); doc.text(doc.splitTextToSize(S.biz, 150)[0], M, y); y += 7; }
  para(`${S.offer.charAt(0).toUpperCase() + S.offer.slice(1)}, for ${S.who}.`, M, y, 150, 11, C.mute);
  fill(C.coal); doc.rect(0, 228, W, H - 228, 'F'); fill(C.neon); doc.rect(0, 228, W, 1.2, 'F');
  const cs = [[String(n.spm), n.spm === 1 ? 'Sale a month' : 'Sales a month'], [gbp(n.goal), 'Monthly goal'], ['90', 'Days to do it']];
  cs.forEach(([v, l], i) => { const x = M + i * (CW / 3); font('A', 30, i === 1 ? C.gold : '#f6efe4'); doc.text(v, x, 256); kick(l, x, 264, '#a89f92'); if (i) { stroke('#2f2a25'); doc.setLineWidth(.3); doc.line(x - 6, 242, x - 6, 268); } });
  font('bold', 7, '#6f675d'); doc.text('BUILD A BUSINESS THAT BUYS BACK YOUR LIFE', M, 285, { charSpace: .9 });
  font('A', 11, '#8a8174'); doc.text('PMA LIFE', W - M, 285.4, { align: 'right' });

  /* ---- 2. your numbers ---- */
  doc.addPage();
  y = title('Your numbers', `What ${gbp(n.goal)} a month takes`, 30);
  y = para(`At ${gbp(n.price)} a sale, with ${n.hours} hours a week to give it.`, M, y, CW, 11, C.mute) + 4;
  const tiles = [[String(n.spm), 'Sales a month'], [dec(n.spw), 'Sales a week'], [gbp(n.perHour), 'Every hour must earn'],
    [String(n.calls), 'Sales calls a month'], [String(n.convos), 'Chats to start a month'], [gbp(n.goal * 12), 'A year at full pace']];
  const tw = (CW - 8) / 3, th = 33;
  tiles.forEach(([v, l], i) => {
    const x = M + (i % 3) * (tw + 4), ty = y + Math.floor(i / 3) * (th + 4), dark = i === 0;
    box(x, ty, tw, th, dark ? C.coal : C.paper);
    if (dark) { fill(C.neon); doc.rect(x, ty, 1.4, th, 'F'); }
    font('A', v.length > 7 ? 22 : 28, dark ? C.gold : C.ink); doc.text(v, x + 6, ty + 18);
    font('bold', 6.8, dark ? '#bdb3a6' : C.mute); doc.text(l.toUpperCase(), x + 6, ty + 26, { charSpace: .45 });
  });
  y += th * 2 + 4 + 14;
  kick('The ramp', M, y); y += 5;
  font('bold', 12, C.ink); doc.text('Build up to it, month by month', M, y + 1); y += 8;
  const bw = 40, bh = 40, gap = (CW - bw * 3) / 2, mx = Math.max(...n.ramp);
  n.ramp.forEach((r, i) => {
    const x = M + i * (bw + gap), h = Math.max(6, bh * r / mx), by = y + bh - h;
    box(x, y, bw, bh, C.paper, 2);
    box(x, by, bw, h, [ '#bfe8c9', '#5fd47e', C.green ][i], 2);
    font('A', 20, C.ink); doc.text(String(r), x + bw / 2, by - 3 + (h < 16 ? 0 : 12), { align: 'center' });
    kick(`Month ${i + 1}`, x + bw / 2, y + bh + 6, C.ink2, { align: 'center' });
    font('normal', 8.5, C.mute); doc.text(`${r} ${r === 1 ? 'sale' : 'sales'} · ${gbp(r * n.price)}`, x + bw / 2, y + bh + 11, { align: 'center' });
  });
  y += bh + 22;
  const rc = checks(a, n);
  font('normal', 10.5); const rh = 17 + rc.reduce((h, t) => h + doc.splitTextToSize(t, CW - 22).length * 10.5 * .3528 * 1.4 + 3.5, 0) + 4;
  box(M, y, CW, rh, '#eef7ef'); fill(C.green); doc.rect(M, y, 1.6, rh, 'F');
  kick('Reality check', M + 8, y + 9);
  let ry = y + 17; rc.forEach(t => { fill(C.green); doc.circle(M + 9.5, ry - 1.3, 1, 'F'); ry = para(t, M + 14, ry, CW - 22, 10.5, C.ink) + 3.5; });
  font('italic', 8, C.mute); doc.text(doc.splitTextToSize('Based on 1 in 3 conversations booking a call and 1 in 4 calls buying. Track your own rates and update these numbers.', CW), M, y + rh + 7);

  /* ---- 3. offer ---- */
  doc.addPage();
  y = title('Your offer, sharpened', 'Say it in one line', 30);
  const rows = [['I help', S.who], ['to get', null], ['in', '____ days'], ['with', S.offer], ['for', gbp(n.price)]];
  const lh = 11.5, oh = rows.length * lh + 13;
  box(M, y, CW, oh, C.coal, 3); fill(C.neon); doc.rect(M, y, CW, 1.2, 'F');
  rows.forEach(([l, v], i) => {
    const yy = y + 13.5 + i * lh;
    kick(l, M + 8, yy, C.gold);
    if (v === null) { rule(M + 34, yy + 1, M + CW - 10, '#5a524a', .4); font('italic', 9, '#8d8478'); doc.text('the result they want', M + 34, yy - 1.5); }
    else if (l === 'in') { font('bold', 13, '#f6efe4'); doc.text(v, M + 34, yy); }
    else { font('bold', 13, i === 4 ? C.neon : '#f6efe4'); doc.text(doc.splitTextToSize(v, CW - 46)[0], M + 34, yy); }
  });
  y += oh + 9;
  kick('Read it out loud', M, y); y += 6;
  y = para(`"I help ${S.who} get ______________________ in ____ days with ${S.offer}, for ${gbp(n.price)}."`, M, y, CW, 11.5, C.ink, 'italic') + 8;
  kick('Your offer ladder', M, y); y += 5;
  font('bold', 12, C.ink); doc.text('One offer, three ways to buy', M, y + 1); y += 6;
  const lad = [['Good', n.ladder[0], 'Your core offer'], ['Better', n.ladder[1], 'Core, plus more access or speed'], ['Best', n.ladder[2], 'Done with you, premium']];
  const lw = (CW - 8) / 3, lhh = 52;
  lad.forEach(([t, p, d], i) => {
    const x = M + i * (lw + 4), best = i === 2;
    box(x, y, lw, lhh, best ? C.coal : C.paper);
    kick(t, x + 6, y + 9, best ? C.gold : C.green2);
    font('A', 24, best ? '#f6efe4' : C.ink); doc.text(gbp(p), x + 6, y + 22);
    para(d, x + 6, y + 29, lw - 12, 8.5, best ? '#bdb3a6' : C.mute);
    [41, 47].forEach(k => rule(x + 6, y + k, x + lw - 6, best ? '#3a342e' : '#d6cec2', .3));
  });
  y += lhh + 12;
  kick('Sharpen it', M, y); y += 7;
  [`Names one clear person: ${S.who}`, 'Promises a result, not a process', 'Has a timeframe and a reason to act now', `You'd happily pay ${gbp(n.price)} for it yourself`].forEach(t => {
    tick(M, y - 3.4); font('normal', 10.5, C.ink); doc.text(doc.splitTextToSize(t, CW - 10)[0], M + 8, y); y += 8.5;
  });

  /* ---- 4-6. the 90-day plan ---- */
  PHASES.forEach(([days, name, aim], pi) => {
    doc.addPage();
    y = title(days, name, 30, 44);
    y = para(aim, M, y - 2, CW - 70, 12, C.ink2, 'bold') + 1;
    /* target card, top right */
    const tx = W - M - 58, ty = 30;
    box(tx, ty, 58, 32, C.coal); fill(C.neon); doc.rect(tx, ty, 58, 1.1, 'F');
    kick(`Month ${pi + 1} target`, tx + 6, ty + 9, '#bdb3a6');
    font('A', 22, C.gold); doc.text(`${n.ramp[pi]} ${n.ramp[pi] === 1 ? 'SALE' : 'SALES'}`, tx + 6, ty + 20);
    font('bold', 9, '#f6efe4'); doc.text(gbp(n.ramp[pi] * n.price), tx + 6, ty + 27);
    y = Math.max(y, ty + 32) + 6;
    box(M, y, CW, 11, '#eef7ef'); fill(C.green); doc.rect(M, y, 1.4, 11, 'F');
    kick('Your focus', M + 6, y + 7); font('bold', 10, C.ink); doc.text(`${B.label}: ${B.focus}`, M + 36, y + 7.1);
    y += 18;
    plan[pi].forEach((act, wi) => {
      const ch = 41;
      box(M, y, CW, ch - 4, C.paper);
      kick('Week', M + 7, y + 10, C.mute);
      font('A', 26, C.ink); doc.text(String(pi * 4 + wi + 1), M + 7, y + 22);
      tick(M + 28, y + 6.6, 4.6);
      font('bold', 11, C.ink); const L = doc.splitTextToSize(act, CW - 46); doc.text(L, M + 37, y + 10, { lineHeightFactor: 1.35 });
      const ly = y + 10 + L.length * 11 * .3528 * 1.35 + 4;
      [ly + 3, ly + 10].filter(k => k < y + ch - 6).forEach(k => rule(M + 37, k, M + CW - 7, '#d6cec2', .3));
      y += ch;
    });
  });

  /* ---- 7. daily non-negotiables ---- */
  doc.addPage();
  y = title('Every day, no excuses', 'Your daily non-negotiables', 30);
  y = para('Tick them off for one week. Then do it again.', M, y - 1, CW, 11, C.mute) + 4;
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], dx = W - M - 7 * 8.2;
  days.forEach((d, i) => { kick(d, dx + i * 8.2 + 2.2, y, C.ink2, { charSpace: 0 }); });
  y += 4;
  dailyFor(a, n).forEach((t, i) => {
    const rh2 = 13;
    box(M, y, CW, rh2 - 2, i % 2 ? '#ffffff' : C.paper, 2);
    fill(C.green); doc.rect(M, y, 1.2, rh2 - 2, 'F');
    font('bold', 10.5, C.ink); doc.text(doc.splitTextToSize(t, dx - M - 12)[0], M + 6, y + 7);
    days.forEach((d, k) => tick(dx + k * 8.2, y + 3.1, 4.8));
    y += rh2;
  });
  y += 10;
  box(M, y, CW, 64, C.coal, 3); fill(C.neon); doc.rect(M, y, CW, 1.2, 'F');
  kick('Your why', M + 8, y + 11, C.gold);
  font('A', 18, '#f6efe4'); doc.text('THE LIFE THIS BUSINESS PAYS FOR', M + 8, y + 22);
  [34, 43, 52].forEach(k => rule(M + 8, y + k, M + CW - 8, '#4a433c', .35));
  y += 74;
  font('italic', 10, C.mute); doc.text(doc.splitTextToSize('Small daily wins beat big plans you never start.', CW), M, y);

  /* ---- 8. weekly scorecard ---- */
  doc.addPage();
  y = title('Print it. Fill it in every Friday.', 'Weekly scorecard', 30);
  const cols = [['Week', 16], ['Leads', 24], ['Calls', 24], ['Sales', 24], ['Revenue', 32], ['Hours', 24], ['Score', 30]];
  const tot = cols.reduce((s, c) => s + c[1], 0), sc = CW / tot, rH = 10.2;
  let cx = M;
  box(M, y, CW, 10, C.coal, 1.5);
  cols.forEach(([t, w]) => { kick(t, cx + 3, y + 6.4, '#f6efe4', { charSpace: .6 }); cx += w * sc; });
  y += 10;
  const tgt = ['Target', String(n.outreachW), String(n.callsW), String(n.salesW), gbp(n.goal * 12 / 52), String(n.hours), '/ 10'];
  fill('#dff3e4'); doc.rect(M, y, CW, rH, 'F');
  cx = M; tgt.forEach((t, i) => { font(i ? 'bold' : 'bold', 9.5, i ? C.green2 : C.ink); doc.text(t, cx + 3, y + 6.6); cx += cols[i][1] * sc; });
  y += rH;
  for (let r = 1; r <= 13; r++) {
    if (r % 2 === 0) { fill(C.paper); doc.rect(M, y, CW, rH, 'F'); }
    font('A', 11, C.ink); doc.text(String(r), M + 4, y + 7);
    if (r === 4 || r === 8 || r === 12) { fill(C.green); doc.rect(M, y + rH - .5, CW, .5, 'F'); }
    y += rH;
  }
  cx = M; cols.slice(0, -1).forEach(([, w]) => { cx += w * sc; stroke(C.line); doc.setLineWidth(.25); doc.line(cx, y - rH * 14, cx, y); });
  rule(M, y, M + CW, C.ink2, .4);
  y += 11;
  kick('Day 90 review', M, y); y += 7;
  const rv = ['My biggest win', 'What I will stop doing', 'My next 90-day goal'], rvw = (CW - 8) / 3;
  rv.forEach((t, i) => { const x = M + i * (rvw + 4); box(x, y, rvw, 30, C.paper); font('bold', 9.5, C.ink); doc.text(t, x + 5, y + 8); [17, 24].forEach(k => rule(x + 5, y + k, x + rvw - 5, '#d6cec2', .3)); });

  /* ---- 9. closing ---- */
  doc.addPage();
  fill('#0a0908'); doc.rect(0, 0, W, H, 'F');
  doc.setGState(new doc.GState({ opacity: .35 })); fill('#0e341c'); doc.circle(W / 2, 92, 74, 'F'); doc.setGState(new doc.GState({ opacity: 1 }));
  doc.addImage(K.logoLight, 'PNG', W / 2 - 28, 40, 56, 56 * 544 / 600);
  font('A', 64, '#f6efe4'); doc.text('THIS IS', W / 2, 150, { align: 'center' });
  font('A', 64, C.neon); doc.text('DAY ONE.', W / 2, 174, { align: 'center' });
  fireBar(W / 2 - 22, 182, 44, 2);
  font('normal', 12, '#cfc6b8'); doc.text(doc.splitTextToSize(`You have the plan, ${S.name}. Now get people around you who will hold you to it.`, 150), W / 2, 196, { align: 'center', lineHeightFactor: 1.4 });
  const jy = 214;
  box(M + 12, jy, CW - 24, 44, '#171411', 3); stroke('#2f2a25'); doc.setLineWidth(.3); doc.roundedRect(M + 12, jy, CW - 24, 44, 3, 3, 'S');
  kick('Join the free PMA Life community', W / 2, jy + 11, C.gold, { align: 'center' });
  const perks = ['Monday Mindset Live', 'Chat with people building the same thing', 'The PMA Reset, free'];
  perks.forEach((t, i) => { const yy = jy + 21 + i * 7; fill(C.neon); doc.rect(M + 40, yy - 2.6, 2.4, 2.4, 'F'); font('normal', 10.5, '#f6efe4'); doc.text(t, M + 46, yy); });
  const url = (location.origin + location.pathname).replace(/[^/]*$/, '') + 'index.html#community';
  const bx = W / 2 - 34, by2 = jy + 52;
  box(bx, by2, 68, 13, C.neon, 2.5); font('bold', 10, '#03140a'); spaced('JOIN FREE', W / 2, by2 + 8.4, 1, 'center');
  doc.link(bx, by2, 68, 13, { url });
  font('bold', 7, '#6f675d'); spaced('BUILD A BUSINESS THAT BUYS BACK YOUR LIFE', W / 2, 288, .9, 'center');

  /* headers + footers on the inside pages */
  const N = doc.getNumberOfPages();
  for (let i = 2; i < N; i++) {
    doc.setPage(i);
    font('A', 10, C.ink); doc.text('PMA LIFE', M, 14);
    font('bold', 6.8, C.mute); doc.text('90-DAY BUSINESS BLUEPRINT', M + 17, 14, { charSpace: .7 });
    font('bold', 7.5, C.ink2); spaced(S.name.toUpperCase(), W - M, 14, .7, 'right');
    rule(M, 17.5, W - M, C.line, .3); fill(C.green); doc.rect(M, 17.2, 12, .9, 'F');
    rule(M, 284, W - M, C.line, .3);
    font('normal', 7.5, C.mute); doc.text(`Built for ${S.name} · ${date}`, M, 289.5);
    font('bold', 7.5, C.ink2); doc.text(`${i} / ${N}`, W - M, 289.5, { align: 'right' });
  }
  return doc;
}

/* =====================================================================================
   BLUEPRINT FORM
   ===================================================================================== */
const DEF = { biz: '', stage: '', who: '', offer: '', price: '', goal: 5000, hours: 20, block: '', name: '' };
const LOG = (min, max) => ({ to: v => Math.round(Math.log(v / min) / Math.log(max / min) * 1000), from: s => min * Math.pow(max / min, s / 1000) });
const goalLog = LOG(500, 100000);
const roundGoal = v => v < 2000 ? Math.round(v / 100) * 100 : v < 20000 ? Math.round(v / 250) * 250 : Math.round(v / 1000) * 1000;

function blueprint(root) {
  const a = get('bizbp', DEF);
  let step = 0;
  const STEPS = [
    { ok: () => a.biz.trim() && a.stage, html: () => `
      <h4 class="bt-q">What are you building?</h4>
      <input class="bt-in" data-k="biz" maxlength="60" value="${esc(a.biz)}" placeholder="Business name or idea" autocomplete="organization">
      <div class="bt-tiles4">${STAGES.map(([k, t, i]) => `<button type="button" class="bt-tile ${a.stage === k ? 'on' : ''}" data-set="stage" data-v="${k}">${ic(i, 24)}<b>${t}</b></button>`).join('')}</div>` },
    { ok: () => a.who.trim(), html: () => `
      <h4 class="bt-q">Who is it for?</h4>
      <input class="bt-in" data-k="who" maxlength="80" value="${esc(a.who)}" placeholder="e.g. busy dads in Kent">
      <p class="bt-hint">${ic('users', 18)} The more exact, the better it sells.</p>` },
    { ok: () => a.offer.trim() && num(a.price) > 0, html: () => `
      <h4 class="bt-q">What do you sell, and for how much?</h4>
      <input class="bt-in" data-k="offer" maxlength="80" value="${esc(a.offer)}" placeholder="e.g. a 12-week coaching programme">
      <label class="bt-money"><span>£</span><input class="bt-in" data-k="price" inputmode="decimal" maxlength="8" value="${esc(a.price)}" placeholder="Price per sale" aria-label="Price per sale in pounds"></label>` },
    { ok: () => num(a.goal) >= 100, html: () => `
      <h4 class="bt-q">Monthly income goal</h4>
      <div class="bt-dial"><span>£</span><input class="bt-bigin" data-k="goal" inputmode="numeric" maxlength="7" value="${Math.round(num(a.goal))}" aria-label="Monthly income goal in pounds"><small>a month</small></div>
      <input type="range" class="bt-range" data-r="goal" min="0" max="1000" value="${goalLog.to(clamp(num(a.goal), 500, 100000))}" aria-label="Monthly income goal">` },
    { ok: () => num(a.hours) >= 1, html: () => `
      <h4 class="bt-q">Hours a week you can give it</h4>
      <div class="bt-dial"><input class="bt-bigin" data-k="hours" inputmode="numeric" maxlength="3" value="${Math.round(num(a.hours))}" aria-label="Hours a week"><small>hours a week</small></div>
      <input type="range" class="bt-range" data-r="hours" min="2" max="70" value="${clamp(num(a.hours), 2, 70)}" aria-label="Hours a week">` },
    { ok: () => !!a.block, html: () => `
      <h4 class="bt-q">What holds you back most?</h4>
      <div class="bt-tiles5">${Object.entries(BLOCKS).map(([k, b]) => `<button type="button" class="bt-tile bt-tw ${a.block === k ? 'on' : ''}" data-set="block" data-v="${k}">${ic(k, 24)}<span><b>${b.label}</b><small>${esc(b.sub)}</small></span></button>`).join('')}</div>` },
    { ok: () => a.name.trim(), html: () => `
      <h4 class="bt-q">Last one. Your first name?</h4>
      <input class="bt-in" data-k="name" maxlength="24" value="${esc(a.name)}" placeholder="First name" autocomplete="given-name">
      <p class="bt-hint">${ic('file', 18)} It goes on your blueprint.</p>` }
  ];
  root.innerHTML = `
    <div class="bt-card bt-bp rv">
      <div class="bt-side">
        <div class="bt-docs" aria-hidden="true">
          <i class="bt-pg bt-pg3"></i><i class="bt-pg bt-pg2"></i>
          <div class="bt-pg bt-cover"><img src="assets/brand/logo.png" alt=""><b>Your 90-day</b><b>business</b><b class="g">blueprint</b><em></em><span class="bt-band"><i></i><i></i><i></i></span></div>
        </div>
        <div class="bt-sidetx">
          <span class="bt-kick">${ic('file', 16)} Free PDF</span>
          <h3 class="bt-h">Your <span class="bt-nw">90-Day</span> Business Blueprint</h3>
          <ul class="bt-feats">
            <li>${ic('pound', 18)}Your numbers</li><li>${ic('target', 18)}Your offer, sharpened</li>
            <li>${ic('cal', 18)}A 90-day plan</li><li>${ic('check', 18)}Weekly scorecard</li>
          </ul>
        </div>
      </div>
      <div class="bt-flow" aria-live="polite">
        <div class="bt-prog" aria-hidden="true">${STEPS.map(() => '<i></i>').join('')}</div>
        <div class="bt-stage"></div>
        <div class="bt-nav"><button type="button" class="btn ghost bt-back" aria-label="Back">${ic('back', 20)}</button><button type="button" class="btn bt-next">Next ${ic('next', 18)}</button></div>
      </div>
    </div>`;
  const flow = root.querySelector('.bt-flow'), stage = root.querySelector('.bt-stage'), next = root.querySelector('.bt-next'), back = root.querySelector('.bt-back'), nav = root.querySelector('.bt-nav');
  const save = () => put('bizbp', a);
  const valid = () => { next.disabled = !STEPS[step].ok(); };
  const keepInView = () => { const r = flow.getBoundingClientRect(); if (r.top < 120) window.scrollTo({ top: scrollY + r.top - 140, behavior: P.reduced ? 'auto' : 'smooth' }); };
  const anim = (dir = 1) => { stage.classList.remove('bt-in', 'bt-inb'); void stage.offsetWidth; stage.classList.add(dir > 0 ? 'bt-in' : 'bt-inb'); };

  const show = (dir = 1) => {
    flow.classList.remove('bt-done');
    nav.hidden = false;
    root.querySelectorAll('.bt-prog i').forEach((x, i) => x.className = i < step ? 'd' : i === step ? 'on' : '');
    stage.innerHTML = STEPS[step].html();
    back.hidden = !step;
    next.innerHTML = step === STEPS.length - 1 ? `Build my blueprint ${ic('bolt', 18)}` : `Next ${ic('next', 18)}`;
    stage.querySelectorAll('.bt-range').forEach(fillR);
    valid(); anim(dir);
    const f = stage.querySelector('.bt-in,.bt-bigin');
    if (f && !coarse && dir !== 0) f.focus({ preventScroll: true });
  };
  stage.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.k) {
      let v = t.value;
      if (t.dataset.k === 'price' || t.dataset.k === 'goal' || t.dataset.k === 'hours') { v = v.replace(/[^0-9.]/g, ''); if (v !== t.value) t.value = v; }
      a[t.dataset.k] = v;
      if (t.dataset.k === 'goal') { const r = stage.querySelector('[data-r="goal"]'); if (r) { r.value = goalLog.to(clamp(num(v) || 500, 500, 100000)); fillR(r); } }
      if (t.dataset.k === 'hours') { const r = stage.querySelector('[data-r="hours"]'); if (r) { r.value = clamp(num(v) || 2, 2, 70); fillR(r); } }
    }
    if (t.dataset.r === 'goal') { a.goal = roundGoal(goalLog.from(+t.value)); stage.querySelector('[data-k="goal"]').value = a.goal; }
    if (t.dataset.r === 'hours') { a.hours = +t.value; stage.querySelector('[data-k="hours"]').value = a.hours; }
    if (t.dataset.r) fillR(t);
    save(); valid();
  });
  stage.addEventListener('click', e => {
    const b = e.target.closest('[data-set]'); if (!b) return;
    a[b.dataset.set] = b.dataset.v; save();
    stage.querySelectorAll(`[data-set="${b.dataset.set}"]`).forEach(x => x.classList.toggle('on', x === b));
    valid();
    if (b.dataset.set === 'block') setTimeout(() => { if (step === 5 && a.block) go(1); }, 260);
  });
  stage.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); if (!next.disabled) go(1); } });
  const go = d => {
    if (d > 0 && !STEPS[step].ok()) return;
    if (d > 0 && step === STEPS.length - 1) { preview(); return; }
    step = clamp(step + d, 0, STEPS.length - 1); show(d); keepInView();
  };
  next.addEventListener('click', () => go(1));
  back.addEventListener('click', () => go(-1));

  /* preview + download */
  const preview = () => {
    const n = calc(a), B = BLOCKS[a.block], nm = a.name.trim();
    root.querySelectorAll('.bt-prog i').forEach(x => x.className = 'd');
    nav.hidden = true; flow.classList.add('bt-done');
    stage.innerHTML = `
      <div class="bt-pv">
        <span class="bt-kick">${ic('check', 16)} Blueprint ready</span>
        <h4 class="bt-q">Here's your plan, ${esc(nm.charAt(0).toUpperCase() + nm.slice(1))}.</h4>
        <div class="bt-pvnums">
          <div class="hot"><b>${n.spm}</b><small>${n.spm === 1 ? 'sale' : 'sales'} a month</small></div>
          <div><b>${dec(n.spw)}</b><small>a week</small></div>
          <div><b>${gbp(n.perHour)}</b><small>per hour of your time</small></div>
        </div>
        <p class="bt-line">“I help <b>${esc(a.who.trim())}</b> get <span class="bt-blank"></span> with <b>${esc(a.offer.trim())}</b>, for <b>${gbp(n.price)}</b>.”</p>
        <ol class="bt-phases">${PHASES.map(([d, t], i) => `<li><small>${d}</small><b>${t}</b><em>${n.ramp[i]} ${n.ramp[i] === 1 ? 'sale' : 'sales'}</em></li>`).join('')}</ol>
        <p class="bt-focus">${ic(a.block, 20)}<span>Focus: <b>${esc(B.label)}</b>, ${esc(B.focus)}.</span></p>
        <div class="bt-pvcta"><button type="button" class="btn bt-dl">${ic('down', 18)} Download my PDF</button><button type="button" class="btn ghost bt-edit">${ic('edit', 18)} Change answers</button></div>
      </div>`;
    anim(1); keepInView();
    stage.querySelector('.bt-edit').addEventListener('click', () => { step = 0; show(0); keepInView(); });
    const dl = stage.querySelector('.bt-dl');
    dl.addEventListener('click', () => {
      if (dl.disabled) return;
      dl.disabled = true; const was = dl.innerHTML; dl.innerHTML = `<span class="bt-spin"></span> Building your PDF`;
      kit().then(K => {
        const doc = buildPDF(K, a);
        doc.save(`PMA-Life-90-Day-Blueprint-${(pdfSafe(a.name, 24).replace(/[^A-Za-z0-9]+/g, '-') || 'You')}.pdf`);
        P.toast('Your blueprint is downloading.');
      }).catch(() => P.toast('Could not build the PDF. Try again.', '!')).finally(() => { dl.disabled = false; dl.innerHTML = was; });
    });
    /* warm up the PDF kit while they read the summary */
    kit().catch(() => {});
  };
  show(0);
}

/* =====================================================================================
   PROFIT & PRICING CALCULATOR
   ===================================================================================== */
const RISES = [0, 10, 20, 30, 50, 100];
const priceLog = LOG(10, 20000), goalLog2 = LOG(500, 100000);
function calculator(root) {
  const s = get('bizcalc', { price: 1500, cost: 200, hours: 6, goal: 10000, rise: 20 });
  const F = [
    ['price', 'Price per sale', 'tag', '£', ''],
    ['cost', 'Cost per sale', 'box', '£', ''],
    ['hours', 'Hours per sale', 'clock', '', 'h'],
    ['goal', 'Monthly profit goal', 'flag', '£', '']
  ];
  root.insertAdjacentHTML('beforeend', `
    <div class="bt-card bt-calc rv">
      <div class="bt-chead"><span class="bt-badge">${ic('calc', 24)}</span><h3 class="bt-h">Profit &amp; pricing calculator</h3></div>
      <div class="bt-cgrid">
        <div class="bt-ins">${F.map(([k, l, i, pre, suf]) => `
          <div class="bt-f">
            <label class="bt-fl" for="btc-${k}">${ic(i, 18)}<span>${l}</span>
              <span class="bt-num">${pre ? `<i>${pre}</i>` : ''}<input id="btc-${k}" data-k="${k}" inputmode="decimal" maxlength="7" autocomplete="off">${suf ? `<i>${suf}</i>` : ''}</span></label>
            <input type="range" class="bt-range" data-r="${k}" min="0" max="1000" aria-label="${l}">
          </div>`).join('')}
        </div>
        <div class="bt-outs">
          <div class="bt-big"><b class="bt-need">0</b><span><em>sales a month</em><small class="bt-to"></small></span></div>
          <div class="bt-stats">
            <div><small>Profit margin</small><b data-o="margin"></b><i class="bt-meter"><i></i></i></div>
            <div><small>Your hourly rate</small><b data-o="rate"></b></div>
            <div><small>Hours a month</small><b data-o="hrs"></b></div>
          </div>
          <div class="bt-chart">
            <small class="bt-clab">${ic('grow', 16)} Sales needed if you raise your price</small>
            <div class="bt-bars">${RISES.map(r => `<button type="button" class="bt-bar" data-rise="${r}" aria-label="${r ? 'Raise price by ' + r + '%' : 'Current price'}"><span class="bt-col"><b></b><i></i></span><em>${r ? '+' + r + '%' : 'Now'}</em></button>`).join('')}</div>
          </div>
          <p class="bt-insight"></p>
        </div>
      </div>
    </div>`);
  const box = root.querySelector('.bt-calc');
  const R = { price: { lo: 10, hi: 20000, to: priceLog.to, from: v => nice(priceLog.from(v)) },
    cost: { lo: 0, hi: () => s.price, to: v => Math.round(v / Math.max(1, s.price) * 1000), from: v => nice(v / 1000 * s.price) || 0 },
    hours: { lo: .5, hi: 40, to: v => Math.round((v - .5) / 39.5 * 1000), from: v => Math.round((.5 + v / 1000 * 39.5) * 2) / 2 },
    goal: { lo: 500, hi: 100000, to: goalLog2.to, from: v => roundGoal(goalLog2.from(v)) } };
  const hiOf = k => typeof R[k].hi === 'function' ? R[k].hi() : R[k].hi;
  const syncRange = k => { const r = box.querySelector(`[data-r="${k}"]`); r.value = R[k].to(clamp(s[k], R[k].lo, hiOf(k))); fillR(r); };
  const fmt = (k, v) => k === 'hours' ? String(v) : Math.round(v).toLocaleString('en-GB');
  const syncInput = k => { box.querySelector(`[data-k="${k}"]`).value = fmt(k, s[k]); };
  let raf = 0;
  const paint = () => {
    raf = 0;
    const per = s.price - s.cost, ok = per > 0;
    const need = ok ? Math.ceil(s.goal / per) : 0;
    box.querySelector('.bt-need').textContent = ok ? need.toLocaleString('en-GB') : '–';
    box.querySelector('.bt-to').textContent = ok ? `to make ${gbp(s.goal)} profit` : 'You lose money on every sale';
    const m = s.price > 0 ? per / s.price * 100 : 0;
    box.querySelector('[data-o="margin"]').textContent = Math.round(m) + '%';
    box.querySelector('.bt-meter i').style.transform = `scaleX(${clamp(m, 0, 100) / 100})`;
    box.querySelector('.bt-meter').className = 'bt-meter ' + (m >= 60 ? 'good' : m >= 30 ? 'mid' : 'low');
    box.querySelector('[data-o="rate"]').textContent = ok ? gbp(per / Math.max(.5, s.hours)) : '£0';
    box.querySelector('[data-o="hrs"]').textContent = ok ? Math.round(need * s.hours).toLocaleString('en-GB') : '–';
    const counts = RISES.map(r => { const p2 = s.price * (1 + r / 100) - s.cost; return p2 > 0 ? Math.ceil(s.goal / p2) : 0; });
    const mx = Math.max(1, ...counts);
    box.querySelectorAll('.bt-bar').forEach((b, i) => {
      b.classList.toggle('on', RISES[i] === s.rise);
      b.querySelector('i').style.transform = `scaleY(${counts[i] ? Math.max(.04, counts[i] / mx) : 0})`;
      b.querySelector('b').textContent = counts[i] ? counts[i].toLocaleString('en-GB') : '–';
      b.querySelector('b').style.bottom = `${(counts[i] ? Math.max(.04, counts[i] / mx) : 0) * 100}%`;
    });
    const ins = box.querySelector('.bt-insight');
    if (!ok) ins.innerHTML = `${ic('bolt', 20)}<span>Your cost is higher than your price. <b>Raise the price</b> or cut the cost first.</span>`;
    else if (!s.rise) ins.innerHTML = `${ic('bolt', 20)}<span>Tap a bar to see what a price rise does.</span>`;
    else {
      const i = RISES.indexOf(s.rise), fewer = need - counts[i], back = fewer * s.hours;
      ins.innerHTML = fewer > 0
        ? `${ic('bolt', 20)}<span>Raise your price by <b>${s.rise}%</b> and you need <b>${fewer} fewer ${fewer === 1 ? 'client' : 'clients'}</b> a month. That's <b>${Math.round(back).toLocaleString('en-GB')} hours</b> back.</span>`
        : `${ic('bolt', 20)}<span>Raise your price by <b>${s.rise}%</b>: same clients, <b>${gbp(need * s.price * s.rise / 100)} more profit</b> a month.</span>`;
    }
    put('bizcalc', s);
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };
  box.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.r) { fillR(t); const k = t.dataset.r; s[k] = R[k].from(+t.value); if (k === 'cost') s.cost = Math.min(s.cost, s.price); syncInput(k); if (k === 'price') { if (s.cost > s.price) { s.cost = s.price; syncInput('cost'); } syncRange('cost'); } }
    if (t.dataset.k) { const k = t.dataset.k, v = t.value.replace(/[^0-9.,]/g, ''); if (v !== t.value) t.value = v; s[k] = num(v.replace(/,/g, '')); if (k !== 'cost') syncRange(k); syncRange('cost'); }
    schedule();
  });
  box.addEventListener('change', e => { const k = e.target.dataset.k; if (k) { if (k === 'hours') s.hours = Math.max(.5, s.hours); if (k === 'price') s.price = Math.max(1, s.price); if (k === 'goal') s.goal = Math.max(100, s.goal); syncInput(k); syncRange(k); schedule(); } });
  box.querySelectorAll('.bt-bar').forEach(b => b.addEventListener('click', () => { s.rise = +b.dataset.rise; schedule(); }));
  Object.keys(R).forEach(k => { syncInput(k); syncRange(k); });
  paint();
}

window.PMA_BIZTOOLS = (root) => {
  if (!root) return;
  blueprint(root);
  calculator(root);
};
})();
