window.PMA_DATA = window.PMA_DATA || {};
/* COMMUNITY demo data. Mirrors GoHighLevel "Communities": Groups -> Channels -> Posts (comments, likes, polls),
   Chats (1:1 DMs), Learning (courses), Events (RSVP, Live Room), Members, Leaderboard (Levels 1-9, 1 point per like
   received), About, Pricing Plans for the Paid Group. Members are first name + last initial. */
window.PMA_DATA.community = {
  memberCount: 2418, online: 137,
  /* video clips of Matt (assets/video/<name>.mp4 + .jpg); filled from assets/video/videos.json */
  clips: ['10-restore-your-life', '09-busy-is-not-a-flex', '04-potential-dangerous', '02-i-nearly-died', '21-sharpen-the-saw', '01-time-vs-priority',
    '15-whose-life', '18-winning-business-losing-life', '16-running-out-of-time', '17-no-user-manual', '11-later', '19-just-work-harder', '22-write-your-eulogy', '13-children-learn-behaviour'],
  /* real photo of Matt (the real host); every member has a photo in assets/img/people/<id>.webp */
  mattPhoto: 'img/matt/pro-host.webp',
  /* images (paths under assets/); filled from assets/img/manifest.json, empty is fine (gradients are used) */
  img: { cover: 'img/hero/dark-green-forest.webp', appCover: 'img/hero/summit-sunrise.webp', hero: 'img/hero/summit-sunrise.webp', office: 'img/business/office-night-city.webp',
    gym: 'img/fitness/pullup-sky.webp', smoothie: 'img/smoothies/green-glass-minimal.webp', reset: 'img/hero/summit-sunrise.webp',
    business: 'img/matt/pro-business.webp', confidence: 'img/matt/pro-confidence.webp', fitness: 'img/fitness/kettlebell-pushup.webp', mattlive: 'img/matt/pro-confidence-2.webp',
    fuel: 'img/matt/health-2.webp', wins: 'img/confidence/networking-laugh.webp', meal: 'img/health/gym-meal.webp', live: 'img/confidence/stage-crowd.webp',
    run: 'img/fitness/running-sunset.webp', hot: 'img/business/whiteboard-suit.webp', knee: 'img/fitness/deadlift.webp' },
  groups: [
    { id: 'free', name: 'PMA Life Community', short: 'PMA Life', tag: 'Free group', paid: false,
      desc: 'The free home of Positive Mental Attitude: business, confidence, health and fitness.' },
    { id: 'inner', name: 'PMA Inner Circle', short: 'Inner Circle', tag: 'Paid Group', paid: true,
      desc: 'Every course, weekly hot seats, pods and replays.' }
  ],
  channels: [
    { id: 'announcements', name: 'Announcements', icon: '📣', admin: true, desc: 'News from Matt and the team.' },
    { id: 'general', name: 'General', icon: '💬', desc: 'Say anything. Keep it real.' },
    { id: 'business', name: 'Business', icon: '📈', desc: 'Building, selling, leading.' },
    { id: 'confidence', name: 'Confidence', icon: '🦁', desc: 'Do the hard thing, then post it.' },
    { id: 'health', name: 'Health & Food', icon: '🥑', desc: 'Smoothies, meals and sleep.' },
    { id: 'fitness', name: 'Fitness', icon: '💪', desc: 'Training logs and form checks.' },
    { id: 'wins', name: 'Wins', icon: '🏆', desc: 'Big or small, it goes here.' },
    { id: 'intro', name: 'Introduce yourself', icon: '👋', desc: 'New? Say hello.' }
  ],
  premium: [
    { id: 'hotseats', name: 'Inner Circle Hot Seats', icon: '🔥', desc: 'Weekly hot seats with Matt.' },
    { id: 'pods', name: 'Accountability Pods', icon: '🤝', desc: 'Pods of six, weekly check-ins.' }
  ],
  pillars: [
    { id: 'business', name: 'Business', icon: '📈', line: 'Build it, sell it, lead it.' },
    { id: 'confidence', name: 'Confidence', icon: '🦁', line: 'Presence, voice, courage.' },
    { id: 'health', name: 'Health & Food', icon: '🥑', line: 'Fuel, sleep, energy.' },
    { id: 'fitness', name: 'Fitness', icon: '💪', line: 'Strong at any age.' }
  ],
  levels: ['Seedling', 'Sprout', 'Sapling', 'Rooted', 'Branching', 'Evergreen', 'Mighty Oak', 'Sensei', 'Bonsai Master'],
  /* GHL thresholds are preset; shown for the demo progress bar only */
  levelPts: [0, 5, 20, 65, 155, 515, 2015, 8015, 33015],
  levelShare: [41, 24, 14, 9, 6, 3, 2, 0.7, 0.3],
  me: { points: 14 },
  members: [
    { id: 'matt', n: 'Matt M.', role: 'Entrepreneur', admin: true, lvl: 9, pts: 41260, p: ['business', 'confidence', 'health', 'fitness'], on: true, bio: 'Founder of PMA Life. Positive Mental Attitude is a way to live life.', joined: 'Founder' },
    { id: 'sarah', n: 'Sarah T.', ph: 'img/people/sarah.webp', role: 'PMA Team', admin: true, lvl: 6, pts: 1290, p: ['health'], on: true, bio: 'Community manager. I answer Chats, run onboarding and the smoothie cook-alongs.', joined: 'Team' },
    { id: 'omar', n: 'Oliver K.', ph: 'img/people/omar.webp', lvl: 5, pts: 412, p: ['business', 'fitness'], on: true, bio: 'Runs a logistics firm in Kent. 5am club. Learning to switch off.', joined: 'Jun 2026' },
    { id: 'james', n: 'James W.', ph: 'img/people/james.webp', lvl: 5, pts: 377, p: ['confidence'], on: false, bio: 'Sales lead, Manchester. Public speaking used to terrify me.', joined: 'May 2026' },
    { id: 'karim', n: 'Kevin A.', ph: 'img/people/karim.webp', lvl: 4, pts: 141, p: ['fitness', 'health'], on: true, bio: '41, two kids, back in the gym after ten years.', joined: 'Aug 2026' },
    { id: 'daniel', n: 'Daniel R.', ph: 'img/people/daniel.webp', lvl: 4, pts: 128, p: ['business'], on: false, bio: 'Electrician turned contractor. Building a team of 12.', joined: 'Jul 2026' },
    { id: 'youssef', n: 'Joe H.', ph: 'img/people/youssef.webp', lvl: 4, pts: 99, p: ['health', 'confidence'], on: true, bio: 'Dentist. Off sugar 60 days and counting.', joined: 'Sep 2026' },
    { id: 'liam', n: 'Liam O.', ph: 'img/people/liam.webp', lvl: 3, pts: 61, p: ['fitness'], on: false, bio: 'Ex-rugby. Rebuilding knees and mindset.', joined: 'Sep 2026' },
    { id: 'ahmed', n: 'Adam S.', ph: 'img/people/ahmed.webp', lvl: 3, pts: 52, p: ['business', 'confidence'], on: true, bio: 'Started my e-commerce brand from my bedroom in Margate.', joined: 'Oct 2026' },
    { id: 'tom', n: 'Tom B.', ph: 'img/people/tom.webp', lvl: 3, pts: 47, p: ['confidence', 'fitness'], on: false, bio: 'Teacher, 34. Working on saying no.', joined: 'Oct 2026' },
    { id: 'hassan', n: 'Harry M.', ph: 'img/people/hassan.webp', lvl: 3, pts: 38, p: ['health'], on: true, bio: 'Chef. Here for the smoothie channel, staying for the people.', joined: 'Oct 2026' },
    { id: 'chris', n: 'Chris P.', ph: 'img/people/chris.webp', lvl: 3, pts: 33, p: ['business'], on: false, bio: 'Recruitment agency owner. Learning to delegate.', joined: 'Nov 2026' },
    { id: 'mostafa', n: 'Max E.', ph: 'img/people/mostafa.webp', lvl: 2, pts: 17, p: ['fitness', 'business'], on: true, bio: 'Engineer. First 10k in March.', joined: 'Nov 2026' },
    { id: 'ben', n: 'Ben C.', ph: 'img/people/ben.webp', lvl: 2, pts: 15, p: ['confidence'], on: false, bio: 'Quiet guy getting louder.', joined: 'Nov 2026' },
    { id: 'ali', n: 'Amy R.', ph: 'img/people/ali.webp', lvl: 2, pts: 12, p: ['health', 'fitness'], on: true, bio: 'Lost 9 kg since summer. Not stopping.', joined: 'Nov 2026' },
    { id: 'george', n: 'George F.', ph: 'img/people/george.webp', lvl: 2, pts: 9, p: ['business', 'health'], on: false, bio: 'Café owner in Leeds.', joined: 'Dec 2026' },
    { id: 'nour', n: 'Nora D.', ph: 'img/people/nour.webp', lvl: 2, pts: 8, p: ['confidence'], on: true, bio: 'Student. Here to grow.', joined: 'Dec 2026' },
    { id: 'ryan', n: 'Ryan J.', ph: 'img/people/ryan.webp', lvl: 1, pts: 3, p: ['fitness'], on: false, bio: 'New dad. Training at 6am or not at all.', joined: 'Dec 2026' },
    { id: 'mark', n: 'Mark L.', ph: 'img/people/mark.webp', lvl: 1, pts: 2, p: ['business'], on: true, bio: 'Just joined. Agency owner.', joined: 'Dec 2026' },
    { id: 'tarek', n: 'Toby Z.', ph: 'img/people/tarek.webp', lvl: 1, pts: 1, p: ['health'], on: false, bio: 'Fixing my sleep first.', joined: 'Dec 2026' }
  ],
  /* posts: ch = channel, a = author id, t = minutes ago */
  posts: [
    { id: 'p-welcome', ch: 'announcements', a: 'matt', t: 4320, pinned: true, video: 0,
      title: 'Welcome to PMA Life. Start here.',
      body: 'Welcome in. This is a room for people who want more from life and are willing to do the work for it. Watch this 60 seconds first. Then three things: introduce yourself, pick a Channel, and start The PMA Reset in Learning. Positive mental attitude is not a mood. It is a decision you make every morning.',
      likes: 412, comments: [
        { a: 'omar', b: 'Watched it twice. "A decision you make every morning" is going on my mirror.', likes: 38 },
        { a: 'james', b: 'Day 1 done. Cheers Matt.', likes: 12 },
        { a: 'sarah', b: 'If you get stuck anywhere, message me in Chats. I reply within the day.', likes: 21 }
      ] },
    { id: 'p-mattsmoothie', ch: 'health', a: 'matt', t: 210, video: 'matt-health-1',
      title: 'My 6am fuel, every single day',
      body: 'Berries, spinach, a scoop of protein, oats, almond milk. Two minutes. If you are "too busy" for breakfast, you are too busy. Full recipe is in the Smoothie & Fuel Guide in Learning.',
      likes: 167, comments: [{ a: 'hassan', b: 'Made it this morning. The oats are a game changer.', likes: 8 }, { a: 'youssef', b: 'Swapped my coffee-only mornings for this. Week 2.', likes: 5 }] },
    { id: 'p-matttravel', ch: 'general', a: 'matt', t: 1300, video: '21-sharpen-the-saw',
      title: 'London this week. Same rules on the road.',
      body: 'Hotel gym at 6, smoothie, then work. Travel is not an excuse, it is a test. Who else is away this week? Drop where you are below.',
      likes: 121, comments: [{ a: 'mark', b: 'Edinburgh! Hotel gym booked for tomorrow.', likes: 4 }] },
    { id: 'p-poll', ch: 'general', a: 'sarah', t: 95,
      title: 'Which live should Matt run next Monday?',
      body: 'Vote below. The winner goes in Events and you will get the reminder.',
      poll: [['Cold mornings: how to stop hitting snooze', 148], ['Pricing your work without guilt', 121], ['Eating well when you travel for work', 64], ['Talking to your kids about mindset', 87]],
      likes: 57, comments: [{ a: 'tom', b: 'Snooze one. I am a professional snoozer.', likes: 9 }] },
    { id: 'p-omar', ch: 'business', a: 'omar', t: 38, img: 'office',
      title: 'Stopped answering WhatsApp after 8pm. Revenue went UP.',
      body: 'Three weeks in. I told my team the phone is off from 8pm, urgent things go to my ops manager. I was sure it would cost me. Instead my managers started making decisions and I sleep 7 hours. Matt\'s line from the Business Mindset module: "Busy is not a strategy."',
      likes: 96, comments: [
        { a: 'daniel', b: 'Doing this from Monday. My lads ring me about everything.', likes: 7 },
        { a: 'matt', b: 'This is the post. Your team rises to the space you give them. Proud of you Oliver.', likes: 44 },
        { a: 'chris', b: 'How did you tell clients?', likes: 3 },
        { a: 'omar', b: '@Chris one message: "From the 1st, our ops manager handles evening calls." Nobody minded.', likes: 11 }
      ] },
    { id: 'p-karim', ch: 'fitness', a: 'karim', t: 140, img: 'gym',
      title: '41 years old. First pull-up in ten years.',
      body: 'Six weeks of the Strong at Any Age plan. Negatives, bands, dead hangs. This morning: one clean pull-up. My daughter filmed it and cheered louder than I did.',
      likes: 188, comments: [
        { a: 'liam', b: 'One becomes five faster than you think. Massive.', likes: 14 },
        { a: 'ali', b: 'Goosebumps. Well done mate.', likes: 6 }
      ] },
    { id: 'p-youssef', ch: 'health', a: 'youssef', t: 260, img: 'smoothie',
      title: 'My 7am green smoothie (no sugar, still tastes good)',
      body: 'Spinach, half a frozen banana, one scoop protein, a spoon of peanut butter, almond milk, ice. 31 g protein. Kids steal half of it so I make a double batch now.',
      likes: 73, comments: [{ a: 'hassan', b: 'Chef tip: add a pinch of cinnamon. Trust me.', likes: 15 }, { a: 'sarah', b: 'Adding this to the Smoothie & Fuel Guide, credit to you Joe.', likes: 9 }] },
    { id: 'p-james', ch: 'confidence', a: 'james', t: 520,
      title: 'Gave the quarterly presentation. Hands shaking. Did it anyway.',
      body: 'Used the box-breathing drill from Confidence Blueprint, Lesson 4, in the toilet before I went in. Voice wobbled for the first minute and then it settled. My director asked me to present next quarter as well. The fear did not go away. I just stopped waiting for it to.',
      likes: 141, comments: [{ a: 'ben', b: '"I stopped waiting for it to." Saving that.', likes: 18 }, { a: 'matt', b: 'Courage is fear that said its prayers. Massive James.', likes: 37 }] },
    { id: 'p-ahmed', ch: 'wins', a: 'ahmed', t: 75,
      title: 'First 100 orders this month 🎉',
      body: 'Started in my bedroom in March. Today the 100th order shipped. Thank you to everyone in the Business channel who answered my questions at midnight.',
      likes: 129, comments: [{ a: 'omar', b: 'Bedroom to brand. Next stop 1,000.', likes: 10 }] },
    { id: 'p-ryan', ch: 'intro', a: 'ryan', t: 30,
      title: 'Hi all, Ryan from Bristol',
      body: 'New dad (4 months), software tester, lost my routine completely. Here for Fitness and to stop living on coffee. Starting The PMA Reset today.',
      likes: 34, comments: [{ a: 'sarah', b: 'Welcome Ryan! Day 1 of the Reset takes 12 minutes, perfect for a new dad.', likes: 5 }, { a: 'karim', b: '6am crew, welcome mate.', likes: 3 }] },
    { id: 'p-event', ch: 'announcements', a: 'matt', t: 600, img: 'mattlive',
      title: 'Monday Mindset Live is back: this Monday, 7pm UK',
      body: 'We are going live in the Live Room. 40 minutes, then open Q&A. RSVP in Events so you get the reminder. Bring one thing you have been putting off.',
      likes: 203, comments: [{ a: 'mostafa', b: 'RSVP done. In the diary.', likes: 4 }] },
    { id: 'p-tom', ch: 'general', a: 'tom', t: 180,
      title: 'Said no to a Saturday shift. Went hiking with my brother instead.',
      body: 'Small thing, but a year ago I would have said yes and resented it all weekend.',
      likes: 61, comments: [] },
    { id: 'p-daniel', ch: 'business', a: 'daniel', t: 410,
      title: 'Question: how do you price a job you have never done before?',
      body: 'Got asked to quote a full commercial rewire. Bigger than anything we have done. Do I price high and risk losing it or price safe?',
      likes: 22, comments: [{ a: 'chris', b: 'Price the risk, not the hours. Add a contingency line and explain it.', likes: 8 }, { a: 'omar', b: 'Ask for a site walk first. You learn the job and they see you take it seriously.', likes: 6 }] },
    { id: 'p-liam', ch: 'fitness', a: 'liam', t: 900,
      title: 'Knee rehab week 8: squatting body weight pain-free',
      body: 'Slow tempo, box squats, a lot of patience. Not glamorous, but it works.',
      likes: 48, img: 'knee', comments: [] }
  ],
  /* new posts that "arrive live" in the demo */
  livePool: [
    { ch: 'wins', a: 'ali', title: 'Down another 1.2 kg this week', body: 'Weekly weigh-in done. 10.2 kg total since July. Clothes fit differently. Confidence is up too.' },
    { ch: 'general', a: 'mostafa', title: 'Who else trains before work?', body: 'Gym at 5:30 before the office. Looking for a few people to keep each other honest.' },
    { ch: 'health', a: 'hassan', title: 'Batch-cooked 5 lunches in 50 minutes', body: 'Chicken, rice, roasted veg, a tahini sauce. Recipe in the comments if anyone wants it.' },
    { ch: 'business', a: 'george', title: 'Raised my prices 15%. Lost zero customers.', body: 'Was terrified for months. Did it on the 1st. Nobody blinked. Wish I had done it last year.' },
    { ch: 'confidence', a: 'nour', title: 'Spoke up in a meeting for the first time', body: 'Shared one idea. They are trying it next week. Tiny step, but a step.' },
    { ch: 'intro', a: 'mark', title: 'Mark here, agency owner from Brighton', body: 'Here for Business and to get fit again. Looking forward to the Monday lives.' },
    { ch: 'fitness', a: 'ryan', title: 'Day 3 of the Reset done at 6am', body: 'Baby asleep, me in the garden doing the mobility flow. Small wins.' }
  ],
  /* Premium Channel posts (visible after the PMA Inner Circle checkout in the demo) */
  premiumPosts: [
    { id: 'p-hot1', ch: 'hotseats', a: 'matt', t: 300, video: '18-winning-business-losing-life', title: 'Hot seat replay: "I am winning at work and losing at home"',
      body: 'Daniel took the hot seat this week. We rebuilt his calendar around three non-negotiables. Replay above, worksheet in Learning.', likes: 64,
      comments: [{ a: 'daniel', b: 'Changed my week already. Home by 6 on Tuesdays and Thursdays.', likes: 12 }] },
    { id: 'p-hot2', ch: 'hotseats', a: 'sarah', t: 1500, title: 'Apply for next Thursday\'s hot seat', body: 'Four seats. Comment with your one-line challenge and Matt picks on Monday.', likes: 23,
      comments: [{ a: 'omar', b: 'Scaling past 40 staff without becoming the bottleneck.', likes: 4 }] },
    { id: 'p-pod1', ch: 'pods', a: 'omar', t: 200, title: 'Pod 7 weekly check-in', body: 'Three wins, one struggle, one commitment. Go.', likes: 18,
      comments: [{ a: 'karim', b: 'Wins: 3 sessions, no sugar, read 40 pages. Struggle: sleep. Commitment: lights out 10:30.', likes: 5 }] }
  ],
  reactions: ['🔥', '💪', '🙌', '🌱'],
  chats: [
    { id: 'sarah', with: 'sarah', unread: 1, msgs: [
      { me: false, b: 'Hi! Sarah from the PMA Team here. Welcome to the community 👋', t: '09:12' },
      { me: false, voice: '0:24', t: '09:12' },
      { me: false, b: 'That voice note is a quick tour. Any question at all, just reply here.', t: '09:13' }
    ], replies: ['Great question. The PMA Reset is the best first step: 7 short days, all in Learning.', 'Done! I have added you to the Monday Mindset Live list. You will get a reminder 1 hour before.', 'Matt reads the Wins channel every Friday, so post there 💪', 'Reply any time. I am here weekdays 9 to 6.'] },
    { id: 'omar', with: 'omar', unread: 0, msgs: [
      { me: false, b: 'Saw you picked Business. Happy to share how I set up my evening cut-off if useful.', t: 'Yesterday' },
      { me: true, b: 'Yes please! How did your team take it?', t: 'Yesterday' },
      { me: false, voice: '0:41', t: 'Yesterday' }
    ], replies: ['Honestly better than me 😂 They wanted the responsibility.', 'Start with one evening a week. Then two. Build trust both ways.', 'Ping me after you try it. Proud of you for starting.'] },
    { id: 'karim', with: 'karim', unread: 0, msgs: [
      { me: false, b: 'Morning! Are you doing the Strong at Any Age plan too?', t: 'Mon' }
    ], replies: ['Nice. Week 1 is all about form, do not rush it.', 'Send me your first set tomorrow, we keep each other honest.'] }
  ],
  courses: [
    { id: 'reset', title: 'The PMA Reset - 7 days', short: 'The PMA Reset', pillar: 'confidence', access: 'free', accessLabel: 'Free for members', img: 'reset', clip: 0,
      blurb: 'Seven short days to reset mornings, mind and body.',
      modules: [
        { t: 'Week one: the reset', lessons: [
          { id: 'r1', t: 'Day 1 - Decide', d: '12 min', desc: 'Positive mental attitude is a decision. Write the one sentence you will read every morning.' },
          { id: 'r2', t: 'Day 2 - The first hour', d: '14 min', desc: 'Win the first hour and the day follows. Build your 3-step morning.' },
          { id: 'r3', t: 'Day 3 - Move', d: '15 min', desc: 'A 10-minute mobility flow you can do in any room.' },
          { id: 'r4', t: 'Day 4 - Fuel', d: '11 min', desc: 'Breakfast that powers you: the PMA green smoothie.' }
        ] },
        { t: 'Lock it in', lessons: [
          { id: 'r5', t: 'Day 5 - Say no', d: '13 min', desc: 'Protect your time. Three ways to say no without the guilt.' },
          { id: 'r6', t: 'Day 6 - Show up', d: '10 min', desc: 'Do one thing that scares you, then post it in Wins.' },
          { id: 'r7', t: 'Day 7 - The man you are becoming', d: '16 min', desc: 'Write the letter from your future self and set your weekly goals.' }
        ] }
      ],
      quiz: [
        { q: 'Positive mental attitude is best described as...', o: ['A mood you wait for', 'A decision you make every morning', 'Something you are born with'], a: 1 },
        { q: 'What should the first hour of your day protect?', o: ['Your phone notifications', 'Your priorities and your body', 'Your inbox'], a: 1 },
        { q: 'When fear shows up before a hard thing, you...', o: ['Wait until it goes away', 'Breathe, then act anyway', 'Skip it this time'], a: 1 }
      ] },
    { id: 'business', title: 'Business Mindset Masterclass', short: 'Business Mindset', pillar: 'business', access: 'level', accessLabel: 'Unlocks at Level 3', unlockLevel: 3, img: 'business', clip: 1,
      blurb: 'Pricing, people and focus.',
      modules: [
        { t: 'Focus', lessons: [{ id: 'b1', t: 'Busy is not a strategy', d: '18 min' }, { id: 'b2', t: 'Time vs priority', d: '15 min' }] },
        { t: 'Money', lessons: [{ id: 'b3', t: 'Pricing without guilt', d: '22 min' }, { id: 'b4', t: 'Cash flow for humans', d: '19 min' }] },
        { t: 'People', lessons: [{ id: 'b5', t: 'Hiring for attitude', d: '17 min', drip: 3 }, { id: 'b6', t: 'Leading when you are tired', d: '21 min', drip: 6 }] }
      ] },
    { id: 'confident', title: 'Confidence Blueprint', short: 'Confidence Blueprint', pillar: 'confidence', access: 'inner', accessLabel: 'Inner Circle', img: 'confidence', clip: 2,
      blurb: 'Presence, voice and courage.', start: ['c1', 'c2', 'c3'],
      modules: [
        { t: 'Presence', lessons: [{ id: 'c1', t: 'Posture and the first 7 seconds', d: '12 min' }, { id: 'c2', t: 'Eye contact without staring', d: '9 min' }] },
        { t: 'Voice', lessons: [{ id: 'c3', t: 'Slow down, drop your pitch', d: '14 min' }, { id: 'c4', t: 'Box breathing before big moments', d: '8 min' }] },
        { t: 'Courage', lessons: [{ id: 'c5', t: 'The fear ladder', d: '20 min' }, { id: 'c6', t: 'Saying no, saying yes', d: '16 min', drip: 4 }] }
      ] },
    { id: 'fuel', title: 'Smoothie & Fuel Guide', short: 'Smoothie & Fuel', pillar: 'health', access: 'free', accessLabel: 'Free for members', img: 'fuel', clip: 3, start: ['f1'],
      blurb: '20 smoothies, a plate method, a shopping list.',
      modules: [
        { t: 'Basics', lessons: [{ id: 'f1', t: 'The PMA plate', d: '9 min' }, { id: 'f2', t: 'Protein without the fuss', d: '11 min' }] },
        { t: 'Smoothies', lessons: [{ id: 'f3', t: 'Morning green', d: '6 min' }, { id: 'f4', t: 'Post-workout chocolate', d: '6 min' }, { id: 'f5', t: 'Sleepy-time cherry', d: '5 min' }] }
      ] },
    { id: 'strong', title: 'Strong at Any Age', short: 'Strong at Any Age', pillar: 'fitness', access: 'buy', accessLabel: 'Buy Now', price: 2499, img: 'fitness', clip: 4,
      blurb: '12 weeks for anyone over 35. Three 40-minute sessions a week.',
      modules: [
        { t: 'Foundations', lessons: [{ id: 's1', t: 'Mobility first', d: '14 min' }, { id: 's2', t: 'The big four lifts', d: '22 min' }] },
        { t: 'Build', lessons: [{ id: 's3', t: 'Progressive overload, simply', d: '16 min' }, { id: 's4', t: 'Your first pull-up', d: '13 min' }] }
      ] }
  ],
  goals: [
    { t: 'Train 3 times', done: true }, { t: 'Phone off at 9pm, 5 nights', done: false }, { t: 'Finish Day 4 of The PMA Reset', done: false }
  ],
  /* Matt b-roll clips (videos.json kind "broll") used in Events and the Live Room */
  broll: { live: '04-potential-dangerous', room: '07-success-worse-person', about: '15-whose-life' },
  events: [
    { id: 'e-live', title: 'Monday Mindset Live', host: 'matt', day: 'Mon', date: 15, mon: 'DEC', time: '7:00 pm UK', mins: 60, going: 312, live: true, type: 'Live Room',
      desc: 'One big idea for the week, then open Q&A.' },
    { id: 'e-qa', title: 'Business Q&A with Matt', host: 'matt', day: 'Wed', date: 17, mon: 'DEC', time: '6:30 pm UK', mins: 45, going: 148, type: 'Live Room',
      desc: 'Pricing, hiring, burnout. Matt answers live.' },
    { id: 'e-smoothie', title: 'Smoothie cook-along', host: 'sarah', day: 'Sat', date: 20, mon: 'DEC', time: '10:00 am UK', mins: 30, going: 96, type: 'Live Room',
      desc: 'Blender out. Three recipes, made live with Sarah.' },
    { id: 'e-hot', title: 'Inner Circle Hot Seats', host: 'matt', day: 'Thu', date: 18, mon: 'DEC', time: '7:30 pm UK', mins: 90, going: 41, paid: true, type: 'Live Room',
      desc: 'Four members, 20 minutes each, coached live.' },
    { id: 'e-run', title: 'New Year 5k (in person, London)', host: 'sarah', day: 'Sat', date: 3, mon: 'JAN', time: '9:00 am · Regent\'s Park', mins: 120, going: 58, type: 'In person',
      desc: 'Run, walk or jog, then coffee.' }
  ],
  plans: {
    free: { name: 'PMA Life Community', price: 0, items: ['All public Channels', 'The PMA Reset and the Smoothie & Fuel Guide', 'Monday Mindset Live', 'Chats with members', 'Leaderboard and Levels'] },
    inner: { name: 'PMA Inner Circle', monthly: 1499, yearly: 14990, trial: 7, items: ['Everything in the free group', 'Every course in Learning', 'Premium Channels: Hot Seats and Pods', 'Weekly hot seats with Matt', 'Full replay library', 'Certificates and Badges', '10% off trips and the Store'] }
  },
  faq: [
    ['Is it really free?', 'Yes. Join with your name and email and you are in.'],
    ['What is the PMA Inner Circle?', 'The Paid Group: every course, hot seats with Matt and replays. 7-day free trial.'],
    ['Can I use it on my phone?', 'Yes. It works in any browser on your phone.'],
    ['How do levels work?', '1 point per like. 9 levels, Seedling to Bonsai Master.']
  ],
  rules: ['Be positive, not fake. Real talk is welcome.', 'No selling or DMs pitching services.', 'Respect privacy: what is shared here stays here.', 'Post your wins. Celebrate other people\'s wins louder.', 'Keep it clean. This is a room you would bring your son into.']
};
window.PMA_DATA = window.PMA_DATA || {};
/* HOME page data (section "home"). Image paths are relative to assets/ (use PMA.img(path)).
   Empty img = the page draws a gradient placeholder instead. */
window.PMA_DATA.home = {
  hero: {
    kicker: '',
    sub: 'Business, confidence, health and fitness, learnt with people who show up.',
    proof: { members: '2,400+', rating: '4.9', reviews: '380', initials: [['OK', '#3CF04A'], ['JT', '#e9c46a'], ['LR', '#5ec8ff'], ['AM', '#ff8a5c'], ['DS', '#b892ff']] }
  },

  pillars: [
    { h: 'business', t: 'Business', tag: 'Build it', promise: 'Build income that does not need you awake at 3am.', count: '48 videos · 3 courses', img: '', hue: '#1f6f3a' },
    { h: 'confidence', t: 'Confidence', tag: 'Own the room', promise: 'Walk in, speak up and be remembered.', count: '36 videos · 2 courses', img: '', hue: '#245a8a' },
    { h: 'health', t: 'Health & Food', tag: 'Fuel it', promise: 'Simple food and smoothies for steady energy all day.', count: '52 recipes · 2 courses', img: '', hue: '#7a6a1c' },
    { h: 'fitness', t: 'Physical Fitness', tag: 'Earn it', promise: 'Strength for the gym, the hotel room and the park.', count: '60 workouts · 4 programmes', img: '', hue: '#8a2f2f' }
  ],

  /* 30 quotes in Matt's voice; the quote of the day = quotes[dayNumber % 30] */
  quotes: [
    'Your attitude is the one thing nobody can take off you. Guard it like your wallet.',
    'You do not need a new year. You need a new Tuesday.',
    'Discipline is just remembering what you want when your bed is warm.',
    'Confidence is not "they will like me". It is "I will be fine if they do not".',
    'Small reps, every day, quietly. That is how strong people are built. In body and in business.',
    'Stop waiting to feel ready. Ready is a feeling you get after you start.',
    'The person you want to be is already in you. Stop making excuses for them.',
    'Eat like you love yourself. Train like you respect yourself. Speak like you believe yourself.',
    'Bad days are not proof you are failing. They are proof you are in the arena.',
    'Comfort is lovely. It is also where dreams go for a quiet lie down.',
    'Win the morning and the day usually follows you home.',
    'You become who you spend your evenings with. Choose your circle like your life depends on it, because it does.',
    'Positive does not mean pretending. It means choosing the next useful thought.',
    'Do it scared. Then do it again. Scared gets bored and leaves.',
    'Your bank balance, your waistline and your confidence all follow the same rule: consistency beats intensity.',
    'Nobody is coming to save you, mate. And that is the best news you will hear all week.',
    'Say yes to the invitation. The version of you who goes is the version you want to become.',
    'If it costs you your peace, it is too expensive.',
    'One honest conversation can do more than a year of overthinking.',
    'Progress, not perfection. A walk today beats a marathon you keep planning.',
    'Gratitude in the morning, effort in the afternoon, reflection at night. Repeat until it is you.',
    'Act like the person you want to be for ten minutes. Then do another ten.',
    'Your phone has a charger. So does your mind: sleep, sunlight, silence.',
    'You are allowed to outgrow people, places and old versions of yourself.',
    'Money follows value. Become the most useful person in the room.',
    'Stand tall, breathe slow, speak last. Watch how the room changes.',
    'You will not always be motivated. You can always be disciplined.',
    'A strong body carries a strong mind further.',
    'Life is not happening to you. It is responding to you.',
    'PMA is a decision, not a mood. Make it again today.'
  ],

  reels: [
    {"id": "01-time-vs-priority", "file": "video/01-time-vs-priority.mp4", "poster": "video/01-time-vs-priority.jpg", "title": "Time is your life", "pillar": "mindset"},
    {"id": "02-i-nearly-died", "file": "video/02-i-nearly-died.mp4", "poster": "video/02-i-nearly-died.jpg", "title": "What nearly dying taught me", "pillar": "mindset"},
    {"id": "04-potential-dangerous", "file": "video/04-potential-dangerous.mp4", "poster": "video/04-potential-dangerous.jpg", "title": "Your potential is dangerous", "pillar": "mindset"},
    {"id": "05-not-a-bad-person", "file": "video/05-not-a-bad-person.mp4", "poster": "video/05-not-a-bad-person.jpg", "title": "Not everyone who hurts you is bad", "pillar": "mindset"},
    {"id": "06-you-cant-save-everyone", "file": "video/06-you-cant-save-everyone.mp4", "poster": "video/06-you-cant-save-everyone.jpg", "title": "You can't save everyone", "pillar": "mindset"},
    {"id": "07-success-worse-person", "file": "video/07-success-worse-person.mp4", "poster": "video/07-success-worse-person.jpg", "title": "Success made me a worse person", "pillar": "business"},
    {"id": "08-no-closure", "file": "video/08-no-closure.mp4", "poster": "video/08-no-closure.jpg", "title": "You may never get closure", "pillar": "mindset"},
    {"id": "09-busy-is-not-a-flex", "file": "video/09-busy-is-not-a-flex.mp4", "poster": "video/09-busy-is-not-a-flex.jpg", "title": "Busy is not a flex", "pillar": "business"},
    {"id": "10-restore-your-life", "file": "video/10-restore-your-life.mp4", "poster": "video/10-restore-your-life.jpg", "title": "Rebuild the life you have", "pillar": "mindset"},
    {"id": "11-later", "file": "video/11-later.mp4", "poster": "video/11-later.jpg", "title": "Stop leaving it for later", "pillar": "mindset"},
    {"id": "11b-sold-then", "file": "video/11b-sold-then.mp4", "poster": "video/11b-sold-then.jpg", "title": "He sold, then ran out of time", "pillar": "mindset"},
    {"id": "13-children-learn-behaviour", "file": "video/13-children-learn-behaviour.mp4", "poster": "video/13-children-learn-behaviour.jpg", "title": "Children copy what you do", "pillar": "mindset"},
    {"id": "14-confidence-after-action", "file": "video/14-confidence-after-action.mp4", "poster": "video/14-confidence-after-action.jpg", "title": "Confidence comes after action", "pillar": "confidence"},
    {"id": "15-whose-life", "file": "video/15-whose-life.mp4", "poster": "video/15-whose-life.jpg", "title": "Whose life are you living?", "pillar": "mindset"},
    {"id": "16-running-out-of-time", "file": "video/16-running-out-of-time.mp4", "poster": "video/16-running-out-of-time.jpg", "title": "Running out of time", "pillar": "mindset"},
    {"id": "17-no-user-manual", "file": "video/17-no-user-manual.mp4", "poster": "video/17-no-user-manual.jpg", "title": "Life has no user manual", "pillar": "mindset"},
    {"id": "18-winning-business-losing-life", "file": "video/18-winning-business-losing-life.mp4", "poster": "video/18-winning-business-losing-life.jpg", "title": "Winning in business, losing at life", "pillar": "business"},
    {"id": "19-just-work-harder", "file": "video/19-just-work-harder.mp4", "poster": "video/19-just-work-harder.jpg", "title": "\"Just work harder\"", "pillar": "business"},
    {"id": "21-sharpen-the-saw", "file": "video/21-sharpen-the-saw.mp4", "poster": "video/21-sharpen-the-saw.jpg", "title": "Work smarter: sharpen the saw", "pillar": "business"},
    {"id": "22-write-your-eulogy", "file": "video/22-write-your-eulogy.mp4", "poster": "video/22-write-your-eulogy.jpg", "title": "Write your eulogy", "pillar": "mindset"},
    {"id": "03-the-day-i-nearly-died", "file": "video/03-the-day-i-nearly-died.mp4", "poster": "video/03-the-day-i-nearly-died.jpg", "title": "The day I nearly died", "pillar": "health"}
  ], /* from assets/video/videos.json */

  trips: [
    { id: 'cairo', t: 'Cairo', c: 'Egypt', line: 'Pyramids at sunrise, a private dinner facing Giza', nights: 5, from: 38500, img: '', g: ['#2b1a07', '#c9822b'] },
    { id: 'malaysia', t: 'Malaysia', c: 'Kuala Lumpur + Langkawi', line: 'Rooftop city nights, rainforest mornings', nights: 7, from: 61000, img: '', g: ['#05251a', '#2f9d6b'] },
    { id: 'bali', t: 'Bali', c: 'Indonesia', line: 'Jungle villa, sunrise volcano hike, breathwork', nights: 8, from: 69500, img: '', g: ['#0b2b1b', '#7cc36b'] },
    { id: 'dubai', t: 'Dubai', c: 'UAE', line: 'Desert camp, skyline gym sessions, business talks', nights: 5, from: 54000, img: '', g: ['#2a1606', '#f0a04b'] },
    { id: 'maldives', t: 'Maldives', c: 'Indian Ocean', line: 'Overwater villa, free diving, a week of reset', nights: 6, from: 118000, img: '', g: ['#032a3a', '#33c6d6'] },
    { id: 'morocco', t: 'Morocco', c: 'Marrakech + Agafay', line: 'Riads, souks and a night under desert stars', nights: 6, from: 47500, img: '', g: ['#3a1208', '#e0683a'] },
    { id: 'thailand', t: 'Thailand', c: 'Bangkok + Phuket', line: 'Muay Thai camp mornings, island afternoons', nights: 8, from: 58000, img: '', g: ['#062a24', '#2ec4a0'] },
    { id: 'japan', t: 'Japan', c: 'Tokyo + Kyoto', line: 'Ryokan stays, temples and discipline, Japanese style', nights: 9, from: 129000, img: '', g: ['#1d0b14', '#e05a7a'] },
    { id: 'italy', t: 'Italy', c: 'Amalfi Coast', line: 'Coastal hikes, long lunches, slow mornings', nights: 7, from: 96000, img: '', g: ['#0b1f33', '#4aa3df'] },
    { id: 'turkey', t: 'Turkey', c: 'Istanbul + Cappadocia', line: 'Balloons at dawn, hammam, Bosphorus by boat', nights: 7, from: 52000, img: '', g: ['#2a0f1a', '#d9775b'] }
  ],

  /* shop teaser: ids = cut-out file base names (same rule as the shop page) */
  products: [],
  deal: null,

  path: [
    { ic: 'users', t: 'Join the free community', d: 'Free. Say hello and meet the group.', tag: 'Groups · Channels' },
    { ic: 'target', t: 'Pick where to start', d: 'Take the PMA Score, then the free course it suggests.', tag: 'Learning · Courses' },
    { ic: 'trophy', t: 'Show up and level up', d: 'Share wins and help others. Likes earn points and unlock courses.', tag: 'Leaderboard · Levels 1-9' },
    { ic: 'crown', t: 'Go all in', d: 'Every course, live coaching with Matt and member prices.', tag: 'Inner Circle · Events' }
  ],

  quiz: [
    { q: 'Monday, 6:30am. Your alarm goes off. What happens?', a: [['Up, water, move. Same every day.', { fitness: 3, health: 2 }], ['Snooze twice, then rush.', { fitness: 1 }], ['Phone first. Emails, news, scroll.', { business: 1 }], ['What alarm? I wake when I wake.', {}]] },
    { q: 'You walk into a room full of people you do not know.', a: [['I introduce myself to the first person I see.', { confidence: 3 }], ['I find one familiar face and stay there.', { confidence: 1 }], ['I check my phone until someone talks to me.', {}], ['I would rather not have gone.', {}]] },
    { q: 'Your income right now feels...', a: [['Growing, and I know exactly why.', { business: 3 }], ['Steady, but stuck at the same number.', { business: 2 }], ['Up and down, I never know.', { business: 1 }], ['Not where it should be at all.', {}]] },
    { q: 'What did you eat for lunch yesterday?', a: [['Protein, veg, water. Planned it.', { health: 3 }], ['Something decent, grabbed it quickly.', { health: 2 }], ['A meal deal and a fizzy drink.', { health: 1 }], ['I skipped it, then raided the cupboard at 9pm.', {}]] },
    { q: 'How many times did you train last week?', a: [['4 or more.', { fitness: 3 }], ['2 or 3.', { fitness: 2 }], ['Once, if a long walk counts.', { fitness: 1 }], ['Zero. Next week, honestly.', {}]] }
  ],

  activity: [
    ['Oliver K.', 'posted in', '#Wins', '"Closed my first £2k client. PMA."'],
    ['James T.', 'reached', 'Level 4', 'Momentum'],
    ['Liam R.', 'RSVP\'d to', 'Monday Mindset Live', 'Live Room'],
    ['Adam S.', 'finished a lesson in', 'Smoothie & Fuel Guide', 'Green Monday blend'],
    ['Daniel P.', 'commented in', '#Fitness', '"Week 3 of the 5x5, legs are jelly"'],
    ['Harry M.', 'joined', 'PMA Life Community', 'from Margate'],
    ['Chris B.', 'earned a', 'Certificate', 'The PMA Reset - 7 days'],
    ['Kieran H.', 'posted in', '#Business', '"Raised my prices. Nobody left."'],
    ['Sam W.', 'liked a post in', '#Confidence', 'Spoke first at the meeting'],
    ['Tom E.', 'enquired about', 'Bali retreat', 'April dates'],
    ['Marco D.', 'reached', 'Level 6', 'Unstoppable'],
    ['Henry A.', 'posted a poll in', '#General', 'Best morning routine?']
  ],

  testimonials: [
    { n: 'Oliver K.', c: '#3CF04A', r: 'Business owner, Margate', q: 'I joined for the business videos and stayed for the people. I train four times a week now.' },
    { n: 'James T.', c: '#e9c46a', r: 'Sales manager, Leeds', q: 'The confidence course changed how I walk into a room. Simple and practical.' },
    { n: 'Liam R.', c: '#5ec8ff', r: 'Engineer, Manchester', q: 'Monday Mindset Live is my reset button. Matt asks the question you avoid.' },
    { n: 'Adam S.', c: '#ff8a5c', r: 'Dentist, Canterbury', q: 'The smoothie plan sounds small. My 4pm crash is gone.' },
    { n: 'Daniel P.', c: '#b892ff', r: 'Student, London', q: 'I was the quiet one. Now I host the study group.' },
    { n: 'Kieran H.', c: '#ff6b9a', r: 'Founder, London', q: 'Morocco retreat with nine strangers. Came home with nine friends and a plan.' }
  ],

  events: [
    { d: 'SUN', n: '14', t: 'Live Room: Confidence Q&A with Matt', time: '19:00 GMT', tag: 'Free group' },
    { d: 'WED', n: '17', t: '30-minute group workout (no kit needed)', time: '07:00 GMT', tag: 'Free group' },
    { d: 'SAT', n: '20', t: 'Inner Circle: Q1 business planning session', time: '11:00 GMT', tag: 'Inner Circle' }
  ],

  plans: {
    free: ['PMA Life Community group', 'A channel for each topic + Wins', 'A free starter course in each area', 'Monday Mindset Live in the Live Room', 'Leaderboard Levels 1-9'],
    paid: ['Everything in free', 'Every course in the Learning tab', 'Monthly coaching call with Matt', 'Premium Channels + Chats with coaches', 'Certificates and Badges', 'Member pricing on trips and the shop'],
    price: 1450, year: 14500
  },

  /* home picture tiles used by the burger menu "Belong" group (also set on PMA_DATA.menu below) */
  img: { free: '', paid: '', home: '' }
};

/* Visual burger mega menu (read by app.js at start-up). Image paths relative to assets/. */
window.PMA_DATA.menu = {
  pillars: [
    { h: 'business', img: '', t: 'Business', sub: 'Build income on purpose' },
    { h: 'confidence', img: '', t: 'Confidence', sub: 'Own every room' },
    { h: 'health', img: '', t: 'Health & Food', sub: 'Smoothies and real food' },
    { h: 'fitness', img: '', t: 'Physical Fitness', sub: 'Strong for life' }
  ],
  trips: [
    { h: 'trip-cairo', img: '', t: 'Cairo', sub: 'Pyramids at sunrise' },
    { h: 'trip-bali', img: '', t: 'Bali', sub: 'Jungle reset' },
    { h: 'trip-dubai', img: '', t: 'Dubai', sub: 'Desert and skyline' },
    { h: 'trip-japan', img: '', t: 'Japan', sub: 'Discipline and calm' }
  ],
  shop: [],
  free: '', paid: '', home: ''
};

/* AUTO-IMAGES START (generated by test_home/fill_images.py from files in assets/; safe to re-run) */
(() => { const I = {
 "pillars": {
  "business": "img/business/office-night-skyline.webp",
  "confidence": "img/confidence/walking-suit.webp",
  "health": "img/smoothies/green-sunlit.webp",
  "fitness": "img/fitness/kettlebell-pushup.webp"
 },
 "trips": {
  "cairo": "img/popout/cairo-bg.webp",
  "malaysia": "img/popout/malaysia-bg.webp",
  "bali": "img/popout/bali-bg.webp",
  "dubai": "img/popout/dubai-bg.webp",
  "maldives": "img/popout/maldives-bg.webp",
  "morocco": "img/popout/morocco-bg.webp",
  "thailand": "img/popout/thailand-bg.webp",
  "japan": "img/popout/japan-bg.webp",
  "italy": "img/popout/italy-bg.webp",
  "turkey": "img/popout/turkey-bg.webp"
 },
 "pop": {
  "cairo": {
   "bg": "img/popout/cairo-bg.webp",
   "fg": "img/popout/cairo-fg.webp",
   "ox": 49.1,
   "oy": 48.4,
   "ft": 20.8
  },
  "malaysia": {
   "bg": "img/popout/malaysia-bg.webp",
   "fg": "img/popout/malaysia-fg.webp",
   "ox": 49.9,
   "oy": 99.9,
   "ft": 23.6
  },
  "bali": {
   "bg": "img/popout/bali-bg.webp",
   "fg": "img/popout/bali-fg.webp",
   "ox": 50.1,
   "oy": 76.1,
   "ft": 17.9
  },
  "dubai": {
   "bg": "img/popout/dubai-bg.webp",
   "fg": "img/popout/dubai-fg.webp",
   "ox": 48.8,
   "oy": 99.9,
   "ft": 18.0
  },
  "maldives": {
   "bg": "img/popout/maldives-bg.webp",
   "fg": "img/popout/maldives-fg.webp",
   "ox": 50.9,
   "oy": 96.4,
   "ft": 18.0
  },
  "morocco": {
   "bg": "img/popout/morocco-bg.webp",
   "fg": "img/popout/morocco-fg.webp",
   "ox": 49.9,
   "oy": 88.4,
   "ft": 17.6
  },
  "thailand": {
   "bg": "img/popout/thailand-bg.webp",
   "fg": "img/popout/thailand-fg.webp",
   "ox": 49.9,
   "oy": 78.2,
   "ft": 18.0
  },
  "japan": {
   "bg": "img/popout/japan-bg.webp",
   "fg": "img/popout/japan-fg.webp",
   "ox": 50.0,
   "oy": 98.0,
   "ft": 18.0
  },
  "italy": {
   "bg": "img/popout/italy-bg.webp",
   "fg": "img/popout/italy-fg.webp",
   "ox": 49.9,
   "oy": 99.9,
   "ft": 28.5
  },
  "turkey": {
   "bg": "img/popout/turkey-bg.webp",
   "fg": "img/popout/turkey-fg.webp",
   "ox": 50.1,
   "oy": 67.6,
   "ft": 18.1
  }
 },
 "matt": "img/matt/pro-host.webp",
 "pmatt": {
  "health": "img/matt/health-2.webp",
  "business": "img/matt/pro-business.webp",
  "confidence": "img/matt/pro-confidence.webp",
  "fitness": ""
 },
 "hostClip": "",
 "hostPoster": "img/matt/pro-host.webp",
 "products": [
  {
   "id": "atomic-habits",
   "t": "Atomic Habits - James Clear (Paperback)",
   "br": "James Clear",
   "img": "img/shop/atomic-habits.webp",
   "price": 690,
   "was": 850
  },
  {
   "id": "rogue-kettlebell",
   "t": "Rogue Kettlebell 16kg",
   "br": "Rogue",
   "img": "img/shop/rogue-kettlebell.webp",
   "price": 5400,
   "was": 0
  },
  {
   "id": "ag1-greens",
   "t": "AG1 Daily Foundational Nutrition - 30 Servings",
   "br": "AG1",
   "img": "img/shop/ag1-greens.webp",
   "price": 6900,
   "was": 0
  },
  {
   "id": "whoop",
   "t": "WHOOP 4.0 with 12-Month Membership",
   "br": "WHOOP",
   "img": "img/shop/whoop.webp",
   "price": 13900,
   "was": 0
  },
  {
   "id": "theragun",
   "t": "Theragun Prime Massage Gun (5th Gen)",
   "br": "Therabody",
   "img": "img/shop/theragun.webp",
   "price": 14900,
   "was": 17500
  },
  {
   "id": "nike-metcon",
   "t": "Nike Metcon 9 Training Shoes",
   "br": "Nike",
   "img": "img/shop/nike-metcon.webp",
   "price": 7299,
   "was": 8299
  },
  {
   "id": "ninja-blender",
   "t": "Ninja Professional Plus Blender with Auto-iQ",
   "br": "Ninja",
   "img": "img/shop/ninja-blender.webp",
   "price": 7499,
   "was": 8999
  },
  {
   "id": "stanley-quencher",
   "t": "Stanley Quencher H2.0 FlowState Tumbler 1.18L",
   "br": "Stanley",
   "img": "img/shop/stanley-quencher.webp",
   "price": 3250,
   "was": 3600
  }
 ],
 "deal": {
  "id": "on-gold-whey",
  "t": "Optimum Nutrition Gold Standard 100% Whey 1.7kg",
  "br": "Optimum Nutrition",
  "img": "img/shop/on-gold-whey.webp",
  "price": 7450,
  "was": 8300,
  "left": 14
 },
 "menu": {
  "pillars": {
   "business": "img/matt/pro-business.webp",
   "confidence": "img/matt/pro-confidence.webp",
   "health": "img/matt/health-2.webp",
   "fitness": "img/fitness/kettlebell-pushup.webp"
  },
  "trips": {
   "cairo": "img/popout/cairo-bg.webp",
   "bali": "img/popout/bali-bg.webp",
   "dubai": "img/popout/dubai-bg.webp",
   "japan": "img/popout/japan-bg.webp"
  },
  "tripsfg": {
   "cairo": "img/popout/cairo-fg.webp",
   "bali": "img/popout/bali-fg.webp",
   "dubai": "img/popout/dubai-fg.webp",
   "japan": "img/popout/japan-fg.webp"
  },
  "shop": [
   {
    "h": "shop-supplements",
    "img": "img/shop/on-gold-whey.webp",
    "t": "Supplements",
    "sub": "Optimum Nutrition"
   },
   {
    "h": "shop-shakers",
    "img": "img/shop/stanley-quencher.webp",
    "t": "Shakers",
    "sub": "Stanley"
   },
   {
    "h": "shop-training",
    "img": "img/shop/rogue-kettlebell.webp",
    "t": "Training",
    "sub": "Rogue"
   },
   {
    "h": "shop-apparel",
    "img": "img/shop/nike-metcon.webp",
    "t": "Apparel",
    "sub": "Nike"
   },
   {
    "h": "shop-recovery",
    "img": "img/shop/theragun.webp",
    "t": "Recovery",
    "sub": "Therabody"
   },
   {
    "h": "shop-tech",
    "img": "img/shop/apple-watch.webp",
    "t": "Tech",
    "sub": "Apple"
   }
  ],
  "free": "img/hero/summit-sunrise.webp",
  "paid": "img/confidence/stage-crowd.webp",
  "home": "img/hero/dark-green-forest.webp"
 }
};
  const H = window.PMA_DATA.home, M = window.PMA_DATA.menu;
  H.pillars.forEach(p => { p.img = I.pillars[p.h] || p.img; p.matt = I.pmatt[p.h] || ""; });
  H.trips.forEach(t => { t.img = I.trips[t.id] || t.img; if (I.pop[t.id]) t.pop = I.pop[t.id]; });
  if (I.products.length) { H.products = I.products; H.deal = I.deal; }
  M.pillars.forEach(p => { p.img = I.menu.pillars[p.h] || p.img; });
  M.trips.forEach(t => { const c = t.h.replace("trip-", ""); t.img = I.menu.trips[c] || t.img; if (I.menu.tripsfg[c]) t.fg = I.menu.tripsfg[c]; });
  if (I.menu.shop.length) M.shop = I.menu.shop;
  M.free = I.menu.free; M.paid = I.menu.paid; M.home = I.menu.home;
  H.img = { free: M.free, paid: M.paid, home: M.home, matt: I.matt, hostClip: I.hostClip, hostPoster: I.hostPoster };
})();
/* AUTO-IMAGES END */
window.PMA_DATA = window.PMA_DATA || {};
/* PMA Life - the four topic pages (Business, Confidence, Health & Food, Fitness).
   Content in Matt's voice. Images and Matt's clips are resolved at runtime from
   PMA_DATA.pillars.imgs (group -> files from assets/img/manifest.json) and PMA_DATA.pillars.clips
   (pillar -> clips from assets/video/videos.json); items point at them by index, so files can be swapped freely. */
(() => {
/* item helper: id, title, type, length, lessons, level, access, flags, summary, takeaways, chapters/lessons */
const it = (id, t, type, dur, lessons, level, access, flags, sum, take, ch) =>
  ({ id, title: t, type, dur, lessons, level, access, isNew: /n/.test(flags), trend: /t/.test(flags), start: /s/.test(flags), sum, take, ch });

const offer = {
  freeName: 'PMA Life Community', paidName: 'PMA Inner Circle',
  monthly: 1499, yearly: 14990, trial: 7,
  free: ['Business, Confidence, Health and Fitness channels', 'Free starter courses in Learning', 'Weekly posts and polls from Matt', 'A monthly live in the Live Room', 'Leaderboard points when people like your posts'],
  paid: ['Everything in the free community', 'Every deep-dive course, new ones monthly', 'Weekly live calls with Matt (Events)', 'Premium Channels and the Wins wall', 'Assessments, Certificates and Badges', 'Courses open up as you level up (1-9)']
};

const business = {
  key: 'business', label: 'Business', title: 'Build a business', titleAcc: 'that buys back your life',
  mattHero: 0, kicker: 'PMA Life · Business', mood: { a: '#F2B84B', b: '#a86a00', a2: '#ffdf8f', name: 'Gold hour' }, heroImg: 0,
  lead: 'How I built a business that runs without me in the room.',
  stats: [[64, 'videos'], [9, 'courses'], [4200, 'members learning'], [4.9, 'avg rating']],
  path: [
    { t: 'Mindset', s: 'Think like an owner.', ids: ['b01', 'b09', 'b13'] },
    { t: 'Offer', s: 'Something people want to buy.', ids: ['b02', 'b06'] },
    { t: 'Sales', s: 'Honest chats that win clients.', ids: ['b03', 'b05', 'b15'] },
    { t: 'Systems', s: 'Write it down once.', ids: ['b07', 'b11'] },
    { t: 'Scale', s: 'Grow and keep your evenings.', ids: ['b08', 'b14', 'b12'] }
  ],
  items: [
    it('b01', 'The PMA morning: win the first hour', 'video', '9:24', 0, 'Beginner', 'free', 'ts', 'Win the first hour.', ['Phone stays in another room until your first win is done', 'Write the three things that make today a good day', 'Do the hardest task while your willpower is fresh'], ['Why mornings decide everything', 'The no-phone rule', 'My 20-minute planning ritual', 'The one hard thing']),
    it('b02', 'Build an offer people queue for', 'course', '1h 52m', 7, 'Intermediate', 'inner', 'tn', 'Sell the result, not your hours.', ['Sell the result, not the hours it takes', 'Package it: one clear promise, one clear price', 'Add a guarantee you can actually keep'], ['The problem with selling hours', 'Find the result people pay for', 'Name it, frame it, price it', 'Bonuses that add value, not work', 'Guarantees without fear', 'Test it with five real people', 'Launch week plan']),
    it('b03', 'Your first 10 clients without ads', 'course', '1h 10m', 6, 'Beginner', 'free', 's', 'Ten clients before a penny on ads.', ['Your first clients are already in your phone', 'Ask for conversations, not sales', 'Every happy client is two referrals waiting'], ['The 50-name list', 'The message that does not feel salesy', 'Turning a chat into a call', 'Closing kindly', 'Asking for referrals', 'Your 30-day plan']),
    it('b04', 'Pricing with a spine', 'video', '14:10', 0, 'Intermediate', 'inner', 't', 'Say your price without flinching.', ['Your price is a filter, use it', 'Say the number, then stop talking', 'Raise prices for new clients first'], ['Why cheap costs you more', 'Value stacking', 'Saying the number', 'Raising prices on existing clients']),
    it('b05', 'Sales calls that do not feel like sales', 'course', '2h 05m', 8, 'Intermediate', 'inner', '', 'Listen more than you talk.', ['Diagnose before you prescribe', 'Silence is your friend on a call', 'Objections are questions in disguise'], ['Before the call', 'The first five minutes', 'Finding the real problem', 'Presenting the offer', 'Handling "I need to think about it"', 'Follow-up that is not needy', 'Role-play: full call', 'Your script']),
    it('b06', 'The one-page business plan', 'video', '11:05', 0, 'Beginner', 'free', 's', 'One page, stuck on your wall.', ['If it does not fit on a page, it is not clear yet', 'Know your one number for this quarter', 'Review it every Monday'], ['The five boxes', 'Your one number', 'Who you serve', 'The Monday review']),
    it('b07', 'Systems: get yourself out of the day-to-day', 'course', '2h 40m', 9, 'Advanced', 'inner', 'n', 'Make it run without you.', ['Record yourself doing the task once', 'Turn the recording into a checklist', 'Automate only what is already working'], ['Owner or operator?', 'The task audit', 'Loom-to-checklist method', 'Your operations manual', 'Delegating without dumping', 'Weekly scorecards', 'Simple automations', 'Meetings that do not waste time', 'Taking your first week off']),
    it('b08', 'Hiring your first person', 'video', '16:40', 0, 'Advanced', 'inner', '', 'Hire for attitude. Train the skill.', ['Hire slow, let go fast', 'Always use a paid trial task', 'The first 30 days decide everything'], ['When to hire', 'Writing the advert', 'Interview questions that work', 'Onboarding week']),
    it('b09', 'Money mindset: from scarcity to strategy', 'video', '12:30', 0, 'Beginner', 'free', 'tn', 'Know your numbers. Panic less.', ['Know your numbers and the fear shrinks', 'Build a three-month buffer', 'Decide on data, not on your mood'], ['Where money fear comes from', 'The calm-head check', 'Your three numbers', 'Buffer first']),
    it('b10', 'Content that brings clients in', 'course', '1h 35m', 6, 'Intermediate', 'free', 'n', 'Posts that bring in clients.', ['Teach what you know, generously', 'Every post needs one clear next step', 'Consistency beats going viral'], ['Why most content goes nowhere', 'The three post types', 'Hooks that stop the scroll', 'Stories that sell softly', 'Your weekly content hour', 'From DM to client']),
    it('b11', 'Cash flow for people who hate spreadsheets', 'video', '13:15', 0, 'Intermediate', 'inner', '', 'Profit is opinion. Cash is fact.', ['Check cash weekly, not when it hurts', 'Pay yourself first, on a schedule', 'Separate accounts for tax and profit'], ['Profit vs cash', 'The four accounts', 'Your weekly money check', 'Planning big spends']),
    it('b12', 'Negotiation: walk in calm, walk out with a deal', 'video', '18:02', 0, 'Advanced', 'inner', 't', 'Whoever needs the deal least wins it.', ['Know your walk-away point before you start', 'Let them name a number first', 'Trade, never give'], ['Preparation is 80%', 'Anchoring', 'Trading concessions', 'The polite walk-away']),
    it('b13', 'Focus blocks: the 90-minute rule', 'video', '7:48', 0, 'Beginner', 'free', 's', 'Two 90-minute blocks a day.', ['Protect two deep-work blocks a day', 'One task per block, phone away', 'Plan tomorrow before you finish today'], ['The cost of switching', 'Setting up a block', 'What goes in a block', 'Shutting down properly']),
    it('b14', 'Scale without losing your life', 'course', '3h 20m', 10, 'Advanced', 'inner', 'tn', 'Grow without losing your family.', ['Design the life first, then the business', 'Leaders, not helpers', 'One scorecard, reviewed weekly'], ['What scale really means', 'Your life plan', 'The leadership seat chart', 'Hiring leaders', 'The weekly scorecard', 'Quarterly planning days', 'Culture on purpose', 'Margins at scale', 'Stepping back', 'Your next chapter']),
    it('b15', 'Handling rejection like a pro', 'video', '8:55', 0, 'Beginner', 'free', '', 'A no is just data. Keep going.', ['A no is about the offer, not about you', 'Ask what would have made it a yes', 'Track your nos, they are progress'], ['The rejection reframe', 'The follow-up question', 'Keeping your energy', 'The numbers game']),
    it('b16', 'Networking for people who hate networking', 'video', '10:20', 0, 'Beginner', 'free', '', 'Be useful, then follow up. That’s it.', ['Go in to give, not to get', 'Ask better questions than everyone else', 'Follow up within 24 hours'], ['Why most networking fails', 'Three great questions', 'Being useful first', 'The 24-hour follow-up'])
  ],
  quotes: [
    ['Your business will only grow as far as you do.', 'Matt'], ['Busy is not a business model.', 'Matt'], ['Price is what they pay. Value is why they stay.', 'Matt'],
    ['Write it down once. Never explain it twice.', 'Matt'], ['A calm owner makes better decisions than a clever one.', 'Matt'], ['Make the hard call first.', 'Matt'], ['You do not need more time. You need fewer distractions.', 'Matt']
  ],
  challenges: ['Three follow-up calls before 11am', 'Write your one number on a sticky note', 'One 90-minute focus block, phone away', 'Ask a happy client for a referral', 'Turn one task into a checklist', 'Say your price out loud ten times', 'Offer to help someone you admire'],
  tool: { kind: 'business',
    audit: [ ['Deep work', 12, '#F2B84B'], ['Meetings', 9, '#7C8CFF'], ['Email & admin', 11, '#4cc9f0'], ['Sales & clients', 6, '#3CF04A'], ['Learning', 3, '#c77dff'], ['Scrolling', 10, '#ff5d5d'] ],
    offer: { price: 4500, clients: 12, cost: 30, target: 100000 } },
  reviews: [
    ['Kieran A.', 'Margate', 'Doubled my price and lost one client. One.', 5],
    ['Dan W.', 'Manchester', 'Says it straight. The Monday review is non-negotiable now.', 5],
    ['Oliver S.', 'Canterbury', 'Five clients from my own contacts in three weeks.', 5],
    ['Lee P.', 'Leeds', 'First proper week off in four years. My wife thanks Matt.', 5],
    ['Sam M.', 'Kent', 'I hate spreadsheets. Now it’s ten minutes on a Friday.', 4],
    ['Chris B.', 'Bristol', 'The negotiation video alone is worth the membership.', 5]
  ],
  faqs: [
    ['Do I need a business already?', 'No. Half our members are building one alongside a job.'],
    ['How long are the videos?', 'Mostly 8 to 18 minutes. Courses come in short lessons.'],
    ['What is free and what is Inner Circle?', 'Anything marked FREE is in the free community. Deep-dive courses and live calls are Inner Circle.'],
    ['Can I cancel the Inner Circle?', 'Any time. Monthly and yearly both start with a 7-day free trial.'],
    ['Is there a certificate?', 'Yes. Pass a course’s Assessment to get a Certificate and a Badge.']
  ]
};

const confidence = {
  key: 'confidence', label: 'Confidence', title: 'Walk in the room', titleAcc: 'like you belong there',
  mattHero: 0, kicker: 'PMA Life · Confidence', mood: { a: '#8C9BFF', b: '#3f4fd1', a2: '#c3caff', name: 'Midnight blue' }, heroImg: 0,
  lead: 'Confidence is a skill. You build it one rep at a time.',
  stats: [[48, 'videos'], [6, 'courses'], [3900, 'members learning'], [4.9, 'avg rating']],
  path: [
    { t: 'Self-talk', s: 'Fix the voice in your head.', ids: ['c01', 'c09'] },
    { t: 'Body language', s: 'Stand tall, slow down.', ids: ['c02', 'c06'] },
    { t: 'Conversation', s: 'Talk to anyone.', ids: ['c03', 'c10', 'c13'] },
    { t: 'Social life', s: 'Find your people.', ids: ['c05', 'c11'] },
    { t: 'Leadership', s: 'Speak up in the room.', ids: ['c07', 'c12', 'c14'] }
  ],
  items: [
    it('c01', 'Rewrite the voice in your head', 'video', '10:12', 0, 'Beginner', 'free', 'ts', 'Talk to yourself like a mate.', ['Catch it, question it, replace it', 'Talk to yourself like a good coach would', 'Evidence beats affirmations'], ['The inner critic', 'Catch it', 'Question it', 'Replace it']),
    it('c02', 'Body language that says "I have got this"', 'video', '12:48', 0, 'Beginner', 'free', 'ts', 'Your body walks in before you speak.', ['Slow down, confident people are never rushed', 'Take up your space, calmly', 'Hands visible, chest open'], ['First impressions', 'Posture reset', 'Hands and gestures', 'Walking into a room']),
    it('c03', 'Talk to anyone: the conversation course', 'course', '1h 48m', 7, 'Beginner', 'free', 'n', 'How to start a chat and keep it going.', ['Open with an observation, not a question', 'Follow the energy, not your script', 'Leave while it is still good'], ['Why small talk matters', 'Openers that feel natural', 'The thread method', 'Listening like you mean it', 'Telling a good story', 'Handling awkward silence', 'Leaving on a high']),
    it('c04', 'The 30-day social challenge', 'course', '45m', 30, 'Beginner', 'free', 's', 'One small dare a day for a month.', ['Small, daily, uncomfortable', 'Track it or it did not happen', 'Share your wins in the Wins channel'], ['How the challenge works', 'Week 1: eye contact', 'Week 2: small talk', 'Week 3: speaking up', 'Week 4: leading']),
    it('c05', 'Build a circle that lifts you', 'video', '14:30', 0, 'Intermediate', 'inner', 't', 'Find your people.', ['Audit your circle honestly', 'Join rooms where you are the learner', 'Be the friend you want to have'], ['The circle audit', 'Where to find your people', 'Letting go kindly', 'Being a great friend']),
    it('c06', 'Eye contact without the stare', 'video', '6:55', 0, 'Beginner', 'free', '', 'Hold a gaze without making it weird.', ['Hold it for a full sentence', 'Look away sideways, never down', 'Practise with strangers, low stakes'], ['Why eye contact matters', 'The 70/30 rule', 'The triangle', 'Practice drills']),
    it('c07', 'Public speaking: own the room', 'course', '2h 15m', 8, 'Intermediate', 'inner', 'tn', 'From shaky hands to a calm talk.', ['Nerves are energy, use them', 'One message, three stories', 'Rehearse out loud, standing up'], ['Turning nerves into fuel', 'Structuring a talk', 'Opening strong', 'Your voice: pace, pause, power', 'Using the stage', 'Handling questions', 'Rehearsal method', 'Your first talk']),
    it('c08', 'Dressing with confidence', 'video', '11:20', 0, 'Beginner', 'free', 'n', 'Fit beats fashion.', ['Fit is everything', 'Build a capsule of 15 pieces', 'Grooming is the cheapest upgrade'], ['Fit first', 'The 15-piece wardrobe', 'Grooming basics', 'Dressing for the room']),
    it('c09', 'Beating social anxiety, step by step', 'course', '1h 30m', 6, 'Beginner', 'inner', 's', 'Small steps, at your pace.', ['Breathe out longer than you breathe in', 'Climb the ladder one rung at a time', 'Notice the fear, do it anyway'], ['Understanding anxiety', 'The physiological sigh', 'Your fear ladder', 'First rungs', 'Thought traps', 'Keeping the gains']),
    it('c10', 'How to be the man people remember', 'video', '9:40', 0, 'Intermediate', 'inner', '', 'Always ask the second question.', ['Use their name twice', 'Ask the second question', 'Follow up on what they told you'], ['The name trick', 'The second question', 'Making people feel seen', 'The follow-up']),
    it('c11', 'Saying no without guilt', 'video', '8:15', 0, 'Intermediate', 'free', '', 'A clear no is kinder than a fake yes.', ['A clear no is kinder than a fake yes', 'No explanation needed', 'Offer an alternative if you want to'], ['Why we people-please', 'Simple no scripts', 'Holding the line', 'Guilt-free follow-up']),
    it('c12', 'Leading the room: presence for leaders', 'course', '2h 02m', 7, 'Advanced', 'inner', 't', 'Calm in meetings and hard chats.', ['Calm is contagious', 'Say less, mean more', 'Have the hard conversation early'], ['What presence is', 'Calm under pressure', 'Running a great meeting', 'Hard conversations', 'Giving feedback', 'Leading change', 'Your leadership habits']),
    it('c13', 'Dating with confidence and respect', 'video', '15:05', 0, 'Intermediate', 'inner', 'n', 'Direct and respectful. Plan the date.', ['Be direct and respectful', 'Plan the date, do not wing it', 'Rejection is just redirection'], ['Direct, not pushy', 'Asking someone out', 'The first date', 'Handling a no']),
    it('c14', 'The confident voice', 'video', '10:50', 0, 'Beginner', 'free', '', 'Slow down and end your sentences low.', ['Slow down by 20%', 'End sentences down, not up', 'Breathe from the belly'], ['Why voice matters', 'Pace and pause', 'Downward inflection', 'Daily voice drills'])
  ],
  quotes: [
    ['Confidence isn’t “they’ll like me”. It’s “I’ll be fine if they don’t”.', 'Matt'], ['Do one thing a day that scares you a bit.', 'Matt'], ['The room isn’t judging you. It’s worried about itself.', 'Matt'],
    ['Courage first. Confidence follows.', 'Matt'], ['Stand tall and speak slowly.', 'Matt'], ['Nothing grows in a comfort zone.', 'Matt'], ['Be the first to say hello.', 'Matt']
  ],
  challenges: ['Say good morning to three strangers', 'Hold eye contact for a full sentence', 'Ask a shop assistant how their day is', 'Give one honest compliment', 'Speak first in a meeting', 'Walk a bit slower, stand a bit taller', 'Call a friend instead of texting'],
  tool: { kind: 'confidence',
    quiz: [
      { q: 'A party where you know nobody. You...', a: [['Head for the kitchen and find a job to do', 1], ['Find one person standing alone and say hi', 3], ['Wait for someone to come over', 0], ['Introduce yourself to the host first', 2]] },
      { q: 'Someone disagrees with you in a meeting. You...', a: [['Go quiet and let it go', 0], ['Calmly explain your view with an example', 3], ['Agree to keep the peace, then stew', 1], ['Ask them questions to understand', 2]] },
      { q: 'When you look in the mirror, your first thought is...', a: [['Something critical', 0], ['Neutral, just getting ready', 1], ['"Not bad, let us go"', 3], ['Depends on the day', 2]] },
      { q: 'You’re speaking to 20 people tomorrow. You feel...', a: [['Dread, I would make an excuse', 0], ['Nervous but I would do it', 2], ['Excited, I love a stage', 3], ['Fine if I can prepare', 2]] },
      { q: 'A friend gives you a compliment. You...', a: [['Brush it off', 0], ['Say thank you and smile', 3], ['Compliment them back straight away', 1], ['Feel awkward but accept it', 2]] },
      { q: 'How often do you do something outside your comfort zone?', a: [['Rarely', 0], ['Once a month', 1], ['Weekly', 2], ['Most days', 3]] }
    ],
    profiles: [
      { min: 0, name: 'The Quiet Builder', s: 'You’ve more in you than you show. Start small, daily.', rec: ['c01', 'c09', 'c04'] },
      { min: 7, name: 'The Rising Voice', s: 'You show up when it counts. Now make it a habit.', rec: ['c02', 'c03', 'c14'] },
      { min: 12, name: 'The Steady Hand', s: 'People trust you. Time to lead.', rec: ['c07', 'c05', 'c10'] },
      { min: 16, name: 'The Room Leader', s: 'People already look to you. Now help someone else.', rec: ['c12', 'c07', 'c13'] }
    ],
    days: ['Smile at 5 strangers', 'Say hi to a neighbour', 'Eye contact, every chat', 'Compliment a colleague', 'Ask a stranger for directions', 'Call, do not text', 'Rest and reflect', 'Speak first in a meeting', 'Ask the second question', 'Eat alone in a cafe, no phone', 'Learn 3 new names', 'Share an opinion kindly', 'Join a class or club', 'Rest and reflect', 'Tell a short story to a friend', 'Give honest feedback', 'Ask for a discount, politely', 'Post a win in the Wins channel', 'Invite someone for coffee', 'Say no to something', 'Rest and reflect', 'Speak to a group of 3+', 'Wear the outfit you save', 'Introduce two people', 'Record a 1-minute video of you', 'Ask for what you want at work', 'Lead a plan with friends', 'Rest and reflect', 'Thank a mentor in person', 'Celebrate: you did 30 days'] },
  reviews: [
    ['Adam R.', 'London', 'Day 10 of the challenge I asked for a pay rise. Got it.', 5],
    ['Tom H.', 'London', 'I used to dread meetings. Not any more.', 5],
    ['Matthew K.', 'Ramsgate', 'Explains anxiety without making you feel broken.', 5],
    ['Ben C.', 'Brighton', 'Small daily dares. My mates noticed before I did.', 5],
    ['Harry E.', 'Whitstable', 'People actually listen when I speak now.', 4],
    ['Jamie L.', 'Glasgow', 'Tough watch. Best thing I did this year.', 5]
  ],
  faqs: [
    ['I am really shy. Is this for me?', 'Especially for you. Day one of the challenge is a smile.'],
    ['Is this a dating course?', 'No. It’s for work, friends and family. Dating too, with respect.'],
    ['How does the 30-day challenge work?', 'One small dare a day. Tick it off here or in the Learning tab.'],
    ['Are there live sessions?', 'Yes. Inner Circle members get a weekly live call with Matt in Events.'],
    ['Can I do it privately?', 'Yes. Post in the community only when you’re ready.']
  ]
};

const health = {
  key: 'health', label: 'Health & Food', title: 'Eat like you', titleAcc: 'actually like yourself',
  mattHero: 0, kicker: 'PMA Life · Health & Food', mood: { a: '#FFA24C', b: '#c2560a', a2: '#ffd2a1', name: 'Mango sunrise' }, heroImg: 0,
  lead: 'Food should give you energy, not guilt. Start with a smoothie.',
  stats: [[52, 'videos'], [7, 'courses'], [4600, 'members learning'], [12, 'Matt smoothies']],
  path: [
    { t: 'Hydrate', s: 'Water before coffee.', ids: ['h06', 'h01'] },
    { t: 'Smoothies', s: 'One good breakfast a day.', ids: ['h01', 'h02'] },
    { t: 'Real food', s: 'Simple meals, enough protein.', ids: ['h03', 'h07', 'h11'] },
    { t: 'Gut & sleep', s: 'Sort your gut and sleep.', ids: ['h08', 'h10'] },
    { t: 'For life', s: 'Habits that outlast motivation.', ids: ['h04', 'h12', 'h14'] }
  ],
  items: [
    it('h01', 'My morning smoothie, start to finish', 'video', '8:30', 0, 'Beginner', 'free', 'ts', 'What goes in mine, and why.', ['Protein in every smoothie', 'Greens you cannot taste', 'Freeze fruit to save time and money'], ['Why smoothies work', 'The base and the greens', 'Protein and fats', 'Blend and go']),
    it('h02', 'The smoothie masterclass', 'course', '1h 25m', 8, 'Beginner', 'free', 'tn', 'One formula for any blend.', ['The 5-part formula', 'Batch-prep freezer bags on Sunday', 'Match the blend to your goal'], ['The 5-part formula', 'Bases compared', 'Fruit and sugar', 'Hiding greens', 'Protein options', 'Healthy fats', 'Freezer bag prep', 'Blends by goal']),
    it('h03', 'Meal prep for busy people', 'course', '1h 50m', 7, 'Beginner', 'inner', 's', 'Two hours on Sunday, sorted all week.', ['Cook once, eat four times', 'Protein, veg, carb, sauce', 'A good sauce saves any meal'], ['The Sunday system', 'The shopping list', 'Batch proteins', 'Veg that keeps', 'Five base meals', 'Sauces that save the day', 'Storing and reheating']),
    it('h04', 'Lose fat without starving', 'course', '2h 10m', 8, 'Intermediate', 'inner', 't', 'A small deficit and food you enjoy.', ['A small deficit beats a crash diet', 'Protein keeps you full', 'Plan your treats, do not ban them'], ['Energy balance, simply', 'Your numbers', 'Protein first', 'Volume eating', 'Planned treats', 'Eating out', 'Plateaus', 'Keeping it off']),
    it('h05', 'Reading food labels in 60 seconds', 'video', '7:10', 0, 'Beginner', 'free', 'n', 'Ignore the front. Read the back.', ['Turn it over, read the back', 'Check serving size first', 'Sugar has 50 names'], ['Front vs back', 'Serving size', 'Sugar spotting', 'My 3 avoids']),
    it('h06', 'Hydration: the easiest win', 'video', '6:20', 0, 'Beginner', 'free', 's', 'Most tiredness is thirst.', ['Drink a glass before every meal', 'Add a pinch of salt after training', 'Check the colour, not the clock'], ['Signs you are dehydrated', 'How much', 'Electrolytes', 'The bottle trick']),
    it('h07', 'High-protein breakfasts in 5 minutes', 'video', '9:45', 0, 'Beginner', 'free', 't', '30g of protein before 9am, no fuss.', ['Aim for 30g protein at breakfast', 'Greek yoghurt is a cheat code', 'Prep overnight oats in jars'], ['Why protein early', 'Eggs three ways', 'Overnight oats', 'Yoghurt bowls']),
    it('h08', 'Gut health made simple', 'video', '12:10', 0, 'Intermediate', 'inner', 'n', 'Sort your gut, sort your mood.', ['Aim for 30 different plants a week', 'One fermented food a day', 'Fibre feeds your good bacteria'], ['Your gut and your mood', 'Fibre', 'Fermented foods', '30 plants a week']),
    it('h09', 'Eating well on a budget', 'video', '10:30', 0, 'Beginner', 'free', '', 'Healthy doesn’t have to cost more.', ['Frozen is as good as fresh', 'Lentils and eggs are cheap protein', 'Plan meals around what is on offer'], ['The budget heroes', 'Frozen and tinned', 'Cheap protein', 'Shopping smart']),
    it('h10', 'Food for better sleep', 'video', '8:50', 0, 'Intermediate', 'inner', '', 'Eat right at night, sleep better.', ['Caffeine stops at 1pm', 'Finish dinner 3 hours before bed', 'Kiwi and warm milk work'], ['Caffeine timing', 'The last meal', 'Sleep-friendly foods', 'My evening routine']),
    it('h11', 'Cook 10 healthy classics', 'course', '2h 30m', 10, 'Intermediate', 'inner', 'tn', 'Ten meals every man should cook well.', ['Master ten, eat well forever', 'Season properly', 'Cook for others, it is a gift'], ['Knife skills', 'Perfect chicken', 'Salmon traybake', 'Chilli con carne', 'Stir-fry', 'Shakshuka', 'Lentil curry', 'Steak and greens', 'Big salads', 'Healthy dessert']),
    it('h12', 'Sugar: cutting back without the misery', 'video', '11:30', 0, 'Beginner', 'free', '', 'Cut the hidden sugar, keep the treats.', ['Cut liquid sugar first', 'Swap, do not ban', 'Cravings pass in 20 minutes'], ['Hidden sugar', 'Liquid sugar', 'Smart swaps', 'Riding a craving']),
    it('h13', 'Supplements: what actually works', 'video', '13:40', 0, 'Intermediate', 'inner', 't', 'Most are expensive wee. A few work.', ['Food first, always', 'Creatine, vitamin D, omega-3 have evidence', 'Check with your GP'], ['Food first', 'The evidence-based few', 'What to skip', 'Timing']),
    it('h14', 'The 80/20 way of eating for life', 'video', '9:15', 0, 'Beginner', 'free', 'n', 'Eat well most of the time.', ['Perfection is the enemy', 'Plan your 20%', 'Never miss twice'], ['Why diets fail', 'The 80/20 split', 'Social eating', 'Never miss twice'])
  ],
  quotes: [
    ['Eat like you love yourself. Move like you respect yourself.', 'Matt'], ['You can’t out-train a bad diet.', 'Matt'], ['Greens first. Excuses later.', 'Matt'],
    ['Small swaps add up.', 'Matt'], ['Your future self is built in the kitchen.', 'Matt'], ['Water before coffee. Every single morning.', 'Matt'], ['Energy all day beats any pudding.', 'Matt']
  ],
  challenges: ['Two glasses of water before coffee', '30g of protein at breakfast', 'A handful of greens with one meal', 'No liquid sugar today', 'Eat five different plants', 'Make a smoothie in the builder', 'Dinner three hours before bed'],
  tool: { kind: 'health',
    /* per portion: kcal, protein g, carbs g, fat g, sugar g. Values from standard nutrition tables (rounded). ml = volume in the glass */
    groups: [['base', 'Base', 'Pick one liquid'], ['fruit', 'Fruit', 'Up to three'], ['greens', 'Greens', 'You won’t taste them'], ['protein', 'Protein', 'Keeps you full'], ['extra', 'Extras', 'The finishing touch']],
    ingredients: [
      { id: 'almond', g: 'base', n: 'Almond milk', p: '250 ml unsweetened', img: 'i_almondmilk', c: '#efe3cf', ml: 250, k: 40, pr: 1.5, cb: 1.5, f: 3, s: 0 },
      { id: 'oatmilk', g: 'base', n: 'Oat milk', p: '250 ml', img: '', c: '#eadbb8', ml: 250, k: 115, pr: 1, cb: 16, f: 5, s: 8 },
      { id: 'coco', g: 'base', n: 'Coconut water', p: '250 ml', img: '', c: '#f4f1e4', ml: 250, k: 46, pr: 1.7, cb: 9, f: 0.5, s: 6.3 },
      { id: 'milk', g: 'base', n: 'Semi-skimmed milk', p: '250 ml', img: '', c: '#fbf8f0', ml: 250, k: 125, pr: 8.5, cb: 12, f: 4.5, s: 12 },
      { id: 'banana', g: 'fruit', n: 'Banana', p: '1 medium (118 g)', img: 'i_banana', c: '#f6dc78', ml: 90, k: 105, pr: 1.3, cb: 27, f: 0.4, s: 14.4 },
      { id: 'straw', g: 'fruit', n: 'Strawberries', p: '100 g', img: 'i_strawberry', c: '#f0506a', ml: 80, k: 32, pr: 0.7, cb: 7.7, f: 0.3, s: 4.9 },
      { id: 'blue', g: 'fruit', n: 'Blueberries', p: '100 g', img: 'i_blueberries', c: '#5b4fa8', ml: 80, k: 57, pr: 0.7, cb: 14.5, f: 0.3, s: 10 },
      { id: 'mango', g: 'fruit', n: 'Mango', p: '100 g', img: 'i_mango', c: '#ffb020', ml: 80, k: 60, pr: 0.8, cb: 15, f: 0.4, s: 13.7 },
      { id: 'pine', g: 'fruit', n: 'Pineapple', p: '100 g', img: 'i_pineapple', c: '#ffd84a', ml: 80, k: 50, pr: 0.5, cb: 13.1, f: 0.1, s: 9.9 },
      { id: 'avo', g: 'fruit', n: 'Avocado', p: '1/2 fruit (68 g)', img: 'i_avocado', c: '#a9c96a', ml: 60, k: 109, pr: 1.4, cb: 5.8, f: 10, s: 0.4 },
      { id: 'spinach', g: 'greens', n: 'Spinach', p: '30 g handful', img: 'i_spinach', c: '#3f9a3c', ml: 30, k: 7, pr: 0.9, cb: 1.1, f: 0.1, s: 0.1 },
      { id: 'kale', g: 'greens', n: 'Kale', p: '30 g handful', img: 'i_kale', c: '#2f7a3a', ml: 30, k: 15, pr: 1.3, cb: 2.6, f: 0.3, s: 0.7 },
      { id: 'whey', g: 'protein', n: 'Whey protein', p: '1 scoop (30 g)', img: 'i_protein_scoop', c: '#e9dcc6', ml: 40, k: 120, pr: 24, cb: 3, f: 1.5, s: 2 },
      { id: 'yog', g: 'protein', n: 'Greek yoghurt 0%', p: '150 g', img: '', c: '#fffdf6', ml: 120, k: 88, pr: 15.3, cb: 5.4, f: 0.6, s: 4.9 },
      { id: 'pb', g: 'protein', n: 'Peanut butter', p: '1 tbsp (16 g)', img: 'i_peanutbutter', c: '#c58b4b', ml: 15, k: 94, pr: 4, cb: 3.2, f: 8, s: 1.5 },
      { id: 'oats', g: 'extra', n: 'Oats', p: '40 g', img: 'i_oats', c: '#dcc79a', ml: 40, k: 156, pr: 6.8, cb: 26.5, f: 2.8, s: 0.4 },
      { id: 'chia', g: 'extra', n: 'Chia seeds', p: '1 tbsp (12 g)', img: 'i_chia', c: '#8a8a7a', ml: 12, k: 58, pr: 2, cb: 5, f: 3.7, s: 0 },
      { id: 'honey', g: 'extra', n: 'Honey', p: '1 tsp (7 g)', img: 'i_honey', c: '#e8a21b', ml: 7, k: 21, pr: 0, cb: 5.8, f: 0, s: 5.8 },
      { id: 'ginger', g: 'extra', n: 'Fresh ginger', p: '5 g slice', img: '', c: '#e8c67a', ml: 5, k: 4, pr: 0.1, cb: 0.9, f: 0, s: 0.1 },
      { id: 'cacao', g: 'extra', n: 'Raw cacao', p: '1 tbsp (5 g)', img: '', c: '#5a3826', ml: 5, k: 12, pr: 1, cb: 2.9, f: 0.7, s: 0.1 }
    ],
    goals: [
      { id: 'energy', n: 'Energy', s: 'Slow carbs for a busy morning', mix: { oatmilk: 1, banana: 1, oats: 1, pb: 1, honey: 1 }, t: { k: [350, 600], pr: [12, 40] } },
      { id: 'lean', n: 'Lean', s: 'High protein, low sugar', mix: { almond: 1, spinach: 1, whey: 1, straw: 1, chia: 1 }, t: { k: [200, 350], pr: [25, 60] } },
      { id: 'recovery', n: 'Recovery', s: 'Refuel after training', mix: { milk: 1, banana: 1, blue: 1, whey: 1, oats: 1 }, t: { k: [400, 700], pr: [30, 60] } },
      { id: 'immunity', n: 'Immunity', s: 'Vitamin C and ginger for winter', mix: { coco: 1, mango: 1, pine: 1, spinach: 1, ginger: 1, yog: 1 }, t: { k: [200, 400], pr: [12, 40] } }
    ] },
  recipes: [
    { id: 'r1', ph: 'bowl-breakfast', n: 'The Matt Morning', tag: 'Daily driver', mix: { almond: 1, banana: 1, spinach: 1, whey: 1, pb: 1 }, mins: 3, steps: ['Liquid in first so the blades spin free', 'Spinach next, then banana and peanut butter', 'Protein last, blend 45 seconds'], note: 'Tastes like a peanut butter shake.' },
    { id: 'r2', ph: 'green-kale', n: 'Green Machine', tag: 'Lean', mix: { coco: 1, spinach: 1, kale: 1, pine: 1, avo: 1, ginger: 1 }, mins: 4, steps: ['Blend the coconut water with the greens first', 'Add pineapple, avocado and ginger', 'Blend 60 seconds until silky'], note: 'For green smoothie haters.' },
    { id: 'r3', ph: 'berry-cup', n: 'Berry Recovery', tag: 'Recovery', mix: { milk: 1, blue: 1, straw: 1, whey: 1, oats: 1 }, mins: 3, steps: ['Milk and oats first, let them sit 1 minute', 'Add frozen berries and protein', 'Blend and drink within 30 minutes of training'], note: 'Straight after a session.' },
    { id: 'r4', ph: 'mango-tropical', n: 'Tropical Immunity', tag: 'Immunity', mix: { coco: 1, mango: 1, pine: 1, ginger: 1, yog: 1 }, mins: 3, steps: ['Coconut water and yoghurt in', 'Mango, pineapple and a slice of ginger', 'Blend with a handful of ice'], note: 'Sunshine in a glass for the winter.' },
    { id: 'r5', ph: 'bowl-berry', n: 'Choc PB Power', tag: 'Energy', mix: { oatmilk: 1, banana: 1, pb: 1, cacao: 1, oats: 1 }, mins: 3, steps: ['Oat milk and oats first', 'Frozen banana, peanut butter, cacao', 'Blend until thick, eat with a spoon if you like'], note: 'Pudding for big training days.' },
    { id: 'r6', ph: 'mango-glass', n: 'Mango Lassi Lean', tag: 'Lean', mix: { almond: 1, mango: 1, yog: 1, chia: 1 }, mins: 2, steps: ['Yoghurt and almond milk in', 'Frozen mango and chia', 'Blend, rest 2 minutes, blend again'], note: 'Mango lassi, minus the sugar.' },
    { id: 'r7', ph: 'blueberry-glass', n: 'Blueberry Brain', tag: 'Focus', mix: { almond: 1, blue: 1, banana: 1, spinach: 1, chia: 1, whey: 1 }, mins: 3, steps: ['Almond milk and spinach first', 'Blueberries, banana, chia', 'Protein last'], note: 'Before a long day of deep work.' },
    { id: 'r8', ph: 'strawberry-glass', n: 'Strawberry Oat Shake', tag: 'Energy', mix: { milk: 1, straw: 1, oats: 1, honey: 1, banana: 1 }, mins: 3, steps: ['Milk and oats in', 'Strawberries and banana', 'A tiny drizzle of honey'], note: 'The one my kids steal.' },
    { id: 'r9', ph: 'green-glass-minimal', n: 'Avo Cacao Cream', tag: 'Recovery', mix: { almond: 1, avo: 1, cacao: 1, banana: 1, whey: 1 }, mins: 3, steps: ['Almond milk and avocado', 'Banana and cacao', 'Protein, blend until mousse-thick'], note: 'Don’t knock it till you’ve tried it.' },
    { id: 'r10', ph: 'green-sunlit', n: 'Pineapple Glow', tag: 'Immunity', mix: { coco: 1, pine: 1, kale: 1, ginger: 1, chia: 1 }, mins: 3, steps: ['Coconut water and kale', 'Pineapple and ginger', 'Chia on top, stir in'], note: 'Light and zingy. My summer one.' }
  ],
  plan: [
    { d: 'Mon', li: ['health', 'salad-bowl'], di: ['health', 'salad-dinner'], si: ['smoothies', 'bowl-berry'], sm: 'r1', b: 'The Matt Morning', l: 'Chicken, quinoa and roasted veg bowl', dn: 'Salmon traybake with greens', sn: 'Greek yoghurt and berries' },
    { d: 'Tue', li: ['health', 'abs-salad-topdown'], di: ['health', 'gym-meal'], si: ['health', 'water-kitchen'], sm: 'r2', b: 'Green Machine + 2 boiled eggs', l: 'Lentil and spinach soup', dn: 'Turkey chilli, brown rice', sn: 'Apple and peanut butter' },
    { d: 'Wed', li: ['health', 'salad-bowl'], di: ['health', 'salad-dinner'], si: ['smoothies', 'bowl-breakfast'], sm: 'r3', b: 'Berry Recovery', l: 'Big salad with tuna and beans', dn: 'Chicken stir-fry, lots of veg', sn: 'Handful of almonds' },
    { d: 'Thu', li: ['health', 'abs-salad-topdown'], di: ['health', 'abs-plate'], si: ['smoothies', 'bowl-berry'], sm: 'r7', b: 'Blueberry Brain', l: 'Leftover stir-fry', dn: 'Shakshuka with wholemeal toast', sn: 'Hummus and carrots' },
    { d: 'Fri', li: ['health', 'salad-bowl'], di: ['health', 'gym-meal'], si: ['smoothies', 'mango-glass'], sm: 'r4', b: 'Tropical Immunity', l: 'Chicken wrap with salad', dn: 'Steak, sweet potato, greens', sn: 'Cottage cheese and pineapple' },
    { d: 'Sat', li: ['health', 'abs-plate'], di: ['health', 'salad-dinner'], si: ['smoothies', 'strawberry-glass'], sm: 'r5', b: 'Choc PB Power (training day)', l: 'Eggs, avocado, sourdough', dn: 'Your 20%: meal out with family', sn: 'Fruit' },
    { d: 'Sun', li: ['health', 'salad-bowl'], di: ['health', 'abs-salad-topdown'], si: ['smoothies', 'purple-glass'], sm: 'r6', b: 'Mango Lassi Lean', l: 'Roast chicken with all the veg', dn: 'Prep day: batch cook for the week', sn: 'Dark chocolate, 2 squares' }
  ],
  reviews: [
    ['Michael T.', 'Broadstairs', 'My wife and I build a new smoothie every Sunday.', 5],
    ['Rob G.', 'Nottingham', 'Meal prep saved me a fortune on takeaways.', 5],
    ['Alex N.', 'Folkestone', 'I thought I hated green smoothies. I was wrong.', 5],
    ['Mark D.', 'Cardiff', 'Lost a stone in three months. Still eat pizza.', 5],
    ['Simon Z.', 'Maidstone', 'The 7-day plan lives on my fridge now.', 4],
    ['Paul J.', 'York', 'Healthy food that feels like a treat.', 5]
  ],
  faqs: [
    ['Are the nutrition numbers accurate?', 'Rounded figures from standard nutrition tables. Guidance only, not medical advice.'],
    ['Do I need a fancy blender?', 'No. Any jug blender works. Liquid in first.'],
    ['Can I use the plan if I am vegetarian?', 'Yes. Swap whey for plant protein and meat for lentils or eggs.'],
    ['Where are my saved smoothies kept?', 'On this device, under My recipes.'],
    ['I have a medical condition. Is this for me?', 'Check with your GP or a registered dietitian first.']
  ]
};

const fitness = {
  key: 'fitness', label: 'Fitness', title: 'Get strong.', titleAcc: 'Stay strong. For life.',
  mattHero: 0, kicker: 'PMA Life · Fitness', mood: { a: '#FF5A4E', b: '#d1281c', a2: '#ffb0a8', name: 'Iron red' }, heroImg: 0,
  lead: 'Strength is the best retirement plan there is. Start where you are.',
  stats: [[71, 'videos'], [8, 'programmes'], [5100, 'members training'], [120, 'exercises']],
  path: [
    { t: 'Move daily', s: 'Steps and mobility first.', ids: ['f05', 'f09'] },
    { t: 'Learn the lifts', s: 'Squat, hinge, push, pull.', ids: ['f02', 'f06'] },
    { t: 'Follow a plan', s: 'Pick one and stick to it.', ids: ['f01', 'f03', 'f04'] },
    { t: 'Recover', s: 'Sleep and protein do the work.', ids: ['f07', 'f12'] },
    { t: 'Progress', s: 'A little more each week.', ids: ['f08', 'f10', 'f13'] }
  ],
  items: [
    it('f01', 'Strength foundations: 12 weeks', 'course', '3h 40m', 12, 'Beginner', 'inner', 'ts', 'Three sessions a week, getting heavier.', ['Three sessions a week is plenty', 'Add a little weight every week', 'Log every set'], ['How the programme works', 'Week 1-2: learning the lifts', 'Week 3-4: building volume', 'Week 5: first test', 'Week 6-8: heavier', 'Week 9: deload', 'Week 10-12: peak', 'Testing your maxes', 'What next']),
    it('f02', 'The perfect squat', 'video', '11:20', 0, 'Beginner', 'free', 'ts', 'The cues that fix most squat problems.', ['Brace before you descend', 'Knees track over toes', 'Depth you own, not depth you force'], ['Stance', 'The brace', 'The descent', 'Common fixes']),
    it('f03', 'Fat loss training plan', 'course', '2h 20m', 8, 'Intermediate', 'inner', 't', 'Keep the muscle, lose the fat.', ['Lift heavy to keep muscle', 'Steps burn more than you think', 'Short finishers beat long cardio'], ['How fat loss really works', 'The weekly plan', 'Strength days', 'Finishers', 'Steps and NEAT', 'Tracking progress', 'Plateaus', 'Maintenance']),
    it('f04', 'Home workouts: no gym, no excuses', 'course', '1h 30m', 6, 'Beginner', 'free', 'sn', '25 minutes with two dumbbells. No gym.', ['25 minutes is enough', 'Slow reps make light weights hard', 'Consistency beats intensity'], ['Setting up your space', 'Workout A: push', 'Workout B: pull and legs', 'Workout C: full body', 'Progressing at home', 'The 4-week plan']),
    it('f05', 'Mobility for 60+ (and stiff 30-year-olds)', 'course', '1h 15m', 6, 'Beginner', 'free', 'n', 'Ten minutes a day to move better.', ['Ten minutes daily beats one hour weekly', 'Balance is trainable', 'Move every joint, every day'], ['Why mobility matters', 'Morning 10-minute flow', 'Hips', 'Spine and shoulders', 'Balance work', 'Your daily routine']),
    it('f06', 'Deadlift without wrecking your back', 'video', '13:05', 0, 'Intermediate', 'free', 't', 'The hip hinge, done properly.', ['Push the floor away', 'Bar stays close to your legs', 'Hinge, do not squat it up'], ['The hip hinge', 'Setup', 'The pull', 'Lockout and lowering']),
    it('f07', 'Sleep: the secret weapon', 'video', '9:30', 0, 'Beginner', 'free', '', 'You grow when you rest.', ['Same bedtime, even at weekends', 'Cool, dark, quiet room', 'No screens 30 minutes before bed'], ['Why sleep builds muscle', 'Your sleep window', 'The bedroom setup', 'Wind-down routine']),
    it('f08', 'Progressive overload explained', 'video', '8:40', 0, 'Beginner', 'free', 'n', 'Add reps, then weight. Every week.', ['Reps first, then weight', 'Small jumps, every week', 'Log it to beat it'], ['The principle', 'Adding reps', 'Adding weight', 'When to deload']),
    it('f09', '10,000 steps, the easy way', 'video', '6:45', 0, 'Beginner', 'free', 's', 'Hit your steps without trying.', ['Walk after every meal', 'Take calls on foot', 'Park further away'], ['Why steps matter', 'Meal walks', 'Walking meetings', 'Tracking']),
    it('f10', 'Your first pull-up', 'course', '1h 05m', 5, 'Intermediate', 'inner', '', 'From a dead hang to five clean reps.', ['Grip strength first', 'Slow negatives build strength fast', 'Train it three times a week'], ['The dead hang', 'Scapular pulls', 'Negatives', 'Band assistance', 'The 6-week plan']),
    it('f11', 'Core strength that actually matters', 'video', '10:15', 0, 'Intermediate', 'inner', 't', 'Forget crunches. Brace and carry.', ['Brace, do not suck in', 'Carries build a real core', 'Quality over quantity'], ['What the core does', 'Planks done right', 'Anti-rotation', 'Loaded carries']),
    it('f12', 'Protein: how much, when and why', 'video', '9:05', 0, 'Beginner', 'free', '', 'How much you need, from real food.', ['Aim for 1.6-2.2 g per kg', 'Spread it over 3-4 meals', 'Real food first, shakes to top up'], ['Why protein matters', 'Your daily target', 'Easy protein foods', 'A day of eating']),
    it('f13', 'Strength after 40', 'course', '2h 00m', 7, 'Intermediate', 'inner', 'tn', 'Train smarter, recover better.', ['Warm up longer, it is worth it', 'Fewer, better sessions', 'Recovery is training'], ['Your body after 40', 'Warm-ups', 'Joint-friendly lifts', 'The weekly plan', 'Recovery', 'Hormones and lifestyle', 'Staying in the game']),
    it('f14', 'Kettlebell swing masterclass', 'video', '12:40', 0, 'Intermediate', 'free', '', 'The best-value exercise there is.', ['It is a hip hinge, not a squat', 'Snap the hips, the bell floats', 'Plank at the top'], ['The hike', 'The snap', 'The float', 'Workouts'])
  ],
  quotes: [
    ['Strength is the best retirement plan there is.', 'Matt'], ['Motivation gets you started. Habit keeps you going.', 'Matt'], ['Add a little, every week, for years.', 'Matt'],
    ['The best workout is the one you actually do.', 'Matt'], ['Lift something heavy today.', 'Matt'], ['Your body keeps the score. Give it a good one.', 'Matt'], ['Lift heavy, then sleep well.', 'Matt']
  ],
  challenges: ['Hit 10,000 steps', '50 press-ups, any number of sets', 'Ten minutes of mobility before bed', '3 x 1-minute plank', 'A 10-minute walk after each meal', 'In bed by 10.30, phone out of the room', '100 squats through the day'],
  tool: { kind: 'fitness',
    ba: { before: 0, after: 1 },
    focus: [
      ['Training', 'Big lifts, small jumps.', '3-4x', 'per week'],
      ['Protein', '1.6-2.2 g per kg, every day.', '160 g', 'for 85 kg'],
      ['Sleep', 'Same time every night.', '8 h', 'a night'],
      ['Steps', 'Walk after meals.', '10k', 'a day']
    ],
    programmes: [
      { id: 'strength', n: 'Strength', lvl: 'Beginner to Intermediate', wk: 12, days: 3, mins: 60, s: 'Five big lifts. Get properly strong.', week: ['Mon: Squat 5x5, Bench 5x5, Row 3x8', 'Wed: Deadlift 3x5, Press 5x5, Pull-ups 3xMax', 'Fri: Squat 5x5, Bench 5x5, Carries 4x30 m'], course: 'f01' },
      { id: 'fatloss', n: 'Fat loss', lvl: 'All levels', wk: 8, days: 4, mins: 45, s: 'Lifting, short finishers, daily walks.', week: ['Mon: Full body A + 8-min finisher', 'Tue: 45-min brisk walk', 'Thu: Full body B + bike intervals', 'Sat: Full body C + swings'], course: 'f03' },
      { id: 'home', n: 'Home', lvl: 'Beginner', wk: 4, days: 4, mins: 25, s: 'Two dumbbells. No gym needed.', week: ['Mon: Push (press-ups, DB press, dips)', 'Tue: Legs (goblet squat, lunges, hinge)', 'Thu: Pull (DB rows, towel rows, curls)', 'Sat: Full body circuit'], course: 'f04' },
      { id: 'mobility', n: '60+ mobility', lvl: 'Gentle', wk: 6, days: 5, mins: 15, s: 'Short daily flows for stiff joints.', week: ['Daily: 10-minute morning flow', 'Mon/Wed/Fri: balance work 5 min', 'Tue/Thu: light band strength', 'Weekend: long walk'], course: 'f05' }
    ],
    muscles: ['All', 'Legs', 'Back', 'Chest', 'Shoulders', 'Arms', 'Core', 'Full body'],
    exercises: [
      { n: 'Back squat', m: 'Legs', eq: 'Barbell', sets: '5', reps: '5', rest: '2-3 min', cue: 'Brace, sit between your heels.', vid: 'f02' },
      { n: 'Goblet squat', m: 'Legs', eq: 'Dumbbell', sets: '3', reps: '10-12', rest: '90 s', cue: 'Elbows inside knees, chest proud.', vid: 'f02' },
      { n: 'Deadlift', m: 'Back', eq: 'Barbell', sets: '3', reps: '5', rest: '3 min', cue: 'Push the floor away.', vid: 'f06' },
      { n: 'Romanian deadlift', m: 'Legs', eq: 'Barbell', sets: '3', reps: '8-10', rest: '2 min', cue: 'Soft knees, hips back.', vid: 'f06' },
      { n: 'Bench press', m: 'Chest', eq: 'Barbell', sets: '5', reps: '5', rest: '2-3 min', cue: 'Pinch your shoulder blades.', vid: 'f01' },
      { n: 'Press-up', m: 'Chest', eq: 'Bodyweight', sets: '3', reps: 'AMRAP', rest: '60 s', cue: 'Body like a plank.', vid: 'f04' },
      { n: 'Overhead press', m: 'Shoulders', eq: 'Barbell', sets: '5', reps: '5', rest: '2 min', cue: 'Head through at the top.', vid: 'f01' },
      { n: 'Lateral raise', m: 'Shoulders', eq: 'Dumbbell', sets: '3', reps: '12-15', rest: '60 s', cue: 'Stop at shoulder height.', vid: 'f04' },
      { n: 'Pull-up', m: 'Back', eq: 'Bar', sets: '3', reps: 'Max', rest: '2 min', cue: 'Dead hang, chest to the bar.', vid: 'f10' },
      { n: 'Bent-over row', m: 'Back', eq: 'Barbell', sets: '4', reps: '8', rest: '90 s', cue: 'Flat back, pull to the belly button.', vid: 'f01' },
      { n: 'Biceps curl', m: 'Arms', eq: 'Dumbbell', sets: '3', reps: '10-12', rest: '60 s', cue: 'Slow on the way down.', vid: 'f04' },
      { n: 'Dips', m: 'Arms', eq: 'Bodyweight', sets: '3', reps: '8-12', rest: '90 s', cue: 'Lean forward, shoulders down.', vid: 'f04' },
      { n: 'Plank', m: 'Core', eq: 'Bodyweight', sets: '3', reps: '45-60 s', rest: '45 s', cue: 'Glutes tight, ribs down.', vid: 'f11' },
      { n: 'Farmer carry', m: 'Core', eq: 'Dumbbell', sets: '4', reps: '30 m', rest: '90 s', cue: 'Stand tall, crush the handles.', vid: 'f11' },
      { n: 'Kettlebell swing', m: 'Full body', eq: 'Kettlebell', sets: '5', reps: '15', rest: '60 s', cue: 'Hike, snap the hips, let it float.', vid: 'f14' },
      { n: 'Walking lunge', m: 'Legs', eq: 'Dumbbell', sets: '3', reps: '10 each leg', rest: '90 s', cue: 'Back knee kisses the floor.', vid: 'f04' }
    ],
    /* strength standards as multiples of bodyweight (1RM), rough guide for men: novice, intermediate, advanced, elite */
    standards: { Squat: [0.75, 1.25, 1.75, 2.5], Bench: [0.5, 1, 1.5, 2], Deadlift: [1, 1.5, 2.25, 3], 'Overhead press': [0.35, 0.65, 0.9, 1.2] } },
  reviews: [
    ['Tony F.', 'Dover', 'Squat went from 60 to 110 kg in 12 weeks.', 5],
    ['Steve M.', 'Liverpool', 'At 64 I can tie my shoes standing up again.', 5],
    ['Andy H.', 'Margate', 'Two dumbbells, two belt notches down.', 5],
    ['Gary T.', 'Newcastle', 'Training smarter after 40. No more sore knees.', 5],
    ['Nick E.', 'Canterbury', 'First pull-up at 38. Negatives work.', 4],
    ['Phil R.', 'Bath', 'The 1RM calculator keeps me honest.', 5]
  ],
  faqs: [
    ['I have never lifted. Where do I start?', 'Do the first two steps of the path, then the Home programme.'],
    ['Do I need a gym?', 'No. The Home programme needs two dumbbells and some floor.'],
    ['Is it safe if I am older?', 'Yes, if you build up slowly. See your GP if you have a condition.'],
    ['Are the before and after photos real results?', 'They’re illustrative. Real wins go in the Wins channel.'],
    ['How do the programmes work in the community?', 'Each is a course in the Learning tab, released weekly, with a Certificate.']
  ]
};

window.PMA_DATA.pillars = {
  order: ['business', 'confidence', 'health', 'fitness'],
  offer, business, confidence, health, fitness,
  /* ASSETS-START (generated from assets/img/manifest.json + assets/video/videos.json; paths relative to assets/) */
  imgs: {"business": ["img/business/office-night-city.webp", "img/business/handshake-office.webp", "img/business/handshake-closeup.webp", "img/business/whiteboard-suit.webp", "img/business/whiteboard-planning.webp", "img/business/window-dusk-city.webp", "img/business/office-night-skyline.webp", "img/business/late-night-work.webp"], "confidence": ["img/confidence/walking-suit.webp", "img/confidence/crosswalk-walk.webp", "img/confidence/speaker-stage.webp", "img/confidence/speaker-mic.webp", "img/confidence/stage-crowd.webp", "img/confidence/networking-laugh.webp", "img/confidence/social-laugh.webp", "img/confidence/suit-portrait.webp"], "health": ["img/health/salad-dinner.webp", "img/health/gym-meal.webp", "img/health/salad-bowl.webp", "img/health/abs-plate.webp", "img/health/abs-salad-topdown.webp", "img/health/water-outdoor.webp", "img/health/water-kitchen.webp", "img/health/water-sea.webp"], "fitness": ["img/fitness/deadlift.webp", "img/fitness/deadlift-dark.webp", "img/fitness/dark-gym.webp", "img/fitness/kettlebell-swing.webp", "img/fitness/kettlebell-overhead.webp", "img/fitness/kettlebell-pushup.webp", "img/fitness/running-sunset.webp", "img/fitness/calisthenics-bar.webp", "img/fitness/calisthenics-planche.webp", "img/fitness/pullup-sky.webp"], "smoothies": ["img/smoothies/green-kale.webp", "img/smoothies/green-glass-minimal.webp", "img/smoothies/green-sunlit.webp", "img/smoothies/green-pour.webp", "img/smoothies/berry-cup.webp", "img/smoothies/blueberry-glass.webp", "img/smoothies/purple-glass.webp", "img/smoothies/strawberry-glass.webp", "img/smoothies/bowl-berry.webp", "img/smoothies/bowl-breakfast.webp", "img/smoothies/mango-tropical.webp", "img/smoothies/mango-glass.webp"], "matt_health": ["img/matt/health-1.webp", "img/matt/health-2.webp", "img/matt/health-3.webp", "img/matt/health-4.webp", "img/matt/health-5.webp"], "matt_business": ["img/matt/pro-business.webp", "img/matt/pro-business-2.webp", "img/matt/pro-business-3.webp"], "matt_confidence": ["img/matt/pro-confidence.webp", "img/matt/pro-confidence-2.webp", "img/matt/pro-confidence-3.webp"], "matthero_business": ["img/matt/pro-hero-b.webp", "img/matt/pro-business.webp"], "matthero_confidence": ["img/matt/pro-confidence.webp", "img/matt/pro-hero-a.webp"], "ing": {"i_banana": "img/ingredients/banana.webp", "i_strawberry": "img/ingredients/strawberry.webp", "i_blueberries": "img/ingredients/blueberries.webp", "i_spinach": "img/ingredients/spinach.webp", "i_kale": "img/ingredients/kale.webp", "i_mango": "img/ingredients/mango.webp", "i_avocado": "img/ingredients/avocado.webp", "i_pineapple": "img/ingredients/pineapple.webp", "i_oats": "img/ingredients/oats.webp", "i_peanutbutter": "img/ingredients/peanut-butter.webp", "i_protein_scoop": "img/ingredients/protein-scoop.webp", "i_almondmilk": "img/ingredients/almond-milk.webp", "i_chia": "img/ingredients/chia-seeds.webp", "i_honey": "img/ingredients/honey.webp"}, "before_after_pairs": [["img/before_after/pair1-before.webp", "img/before_after/pair1-after.webp"], ["img/before_after/pair2-before.webp", "img/before_after/pair2-after.webp"], ["img/before_after/pair3-before.webp", "img/before_after/pair3-after.webp"]]},
  clips: {"business": [{"v": "video/07-success-worse-person.mp4", "p": "video/07-success-worse-person.jpg", "t": "Success made me a worse person"}, {"v": "video/09-busy-is-not-a-flex.mp4", "p": "video/09-busy-is-not-a-flex.jpg", "t": "Busy is not a flex"}, {"v": "video/18-winning-business-losing-life.mp4", "p": "video/18-winning-business-losing-life.jpg", "t": "Winning in business, losing at life"}, {"v": "video/19-just-work-harder.mp4", "p": "video/19-just-work-harder.jpg", "t": "\"Just work harder\""}, {"v": "video/21-sharpen-the-saw.mp4", "p": "video/21-sharpen-the-saw.jpg", "t": "Work smarter: sharpen the saw"}, {"v": "video/01-time-vs-priority.mp4", "p": "video/01-time-vs-priority.jpg", "t": "Time is your life"}, {"v": "video/02-i-nearly-died.mp4", "p": "video/02-i-nearly-died.jpg", "t": "What nearly dying taught me"}, {"v": "video/04-potential-dangerous.mp4", "p": "video/04-potential-dangerous.jpg", "t": "Your potential is dangerous"}, {"v": "video/05-not-a-bad-person.mp4", "p": "video/05-not-a-bad-person.jpg", "t": "Not everyone who hurts you is bad"}, {"v": "video/06-you-cant-save-everyone.mp4", "p": "video/06-you-cant-save-everyone.jpg", "t": "You can't save everyone"}, {"v": "video/08-no-closure.mp4", "p": "video/08-no-closure.jpg", "t": "You may never get closure"}, {"v": "video/10-restore-your-life.mp4", "p": "video/10-restore-your-life.jpg", "t": "Rebuild the life you have"}, {"v": "video/11-later.mp4", "p": "video/11-later.jpg", "t": "Stop leaving it for later"}, {"v": "video/11b-sold-then.mp4", "p": "video/11b-sold-then.jpg", "t": "He sold, then ran out of time"}, {"v": "video/13-children-learn-behaviour.mp4", "p": "video/13-children-learn-behaviour.jpg", "t": "Children copy what you do"}, {"v": "video/15-whose-life.mp4", "p": "video/15-whose-life.jpg", "t": "Whose life are you living?"}, {"v": "video/16-running-out-of-time.mp4", "p": "video/16-running-out-of-time.jpg", "t": "Running out of time"}, {"v": "video/17-no-user-manual.mp4", "p": "video/17-no-user-manual.jpg", "t": "Life has no user manual"}, {"v": "video/22-write-your-eulogy.mp4", "p": "video/22-write-your-eulogy.jpg", "t": "Write your eulogy"}], "broll_business": [], "confidence": [{"v": "video/14-confidence-after-action.mp4", "p": "video/14-confidence-after-action.jpg", "t": "Confidence comes after action"}, {"v": "video/01-time-vs-priority.mp4", "p": "video/01-time-vs-priority.jpg", "t": "Time is your life"}, {"v": "video/02-i-nearly-died.mp4", "p": "video/02-i-nearly-died.jpg", "t": "What nearly dying taught me"}, {"v": "video/04-potential-dangerous.mp4", "p": "video/04-potential-dangerous.jpg", "t": "Your potential is dangerous"}, {"v": "video/05-not-a-bad-person.mp4", "p": "video/05-not-a-bad-person.jpg", "t": "Not everyone who hurts you is bad"}, {"v": "video/06-you-cant-save-everyone.mp4", "p": "video/06-you-cant-save-everyone.jpg", "t": "You can't save everyone"}, {"v": "video/08-no-closure.mp4", "p": "video/08-no-closure.jpg", "t": "You may never get closure"}, {"v": "video/10-restore-your-life.mp4", "p": "video/10-restore-your-life.jpg", "t": "Rebuild the life you have"}, {"v": "video/11-later.mp4", "p": "video/11-later.jpg", "t": "Stop leaving it for later"}, {"v": "video/11b-sold-then.mp4", "p": "video/11b-sold-then.jpg", "t": "He sold, then ran out of time"}, {"v": "video/13-children-learn-behaviour.mp4", "p": "video/13-children-learn-behaviour.jpg", "t": "Children copy what you do"}, {"v": "video/15-whose-life.mp4", "p": "video/15-whose-life.jpg", "t": "Whose life are you living?"}, {"v": "video/16-running-out-of-time.mp4", "p": "video/16-running-out-of-time.jpg", "t": "Running out of time"}, {"v": "video/17-no-user-manual.mp4", "p": "video/17-no-user-manual.jpg", "t": "Life has no user manual"}, {"v": "video/22-write-your-eulogy.mp4", "p": "video/22-write-your-eulogy.jpg", "t": "Write your eulogy"}], "broll_confidence": [], "health": [{"v": "video/03-the-day-i-nearly-died.mp4", "p": "video/03-the-day-i-nearly-died.jpg", "t": "The day I nearly died"}, {"v": "video/01-time-vs-priority.mp4", "p": "video/01-time-vs-priority.jpg", "t": "Time is your life"}, {"v": "video/02-i-nearly-died.mp4", "p": "video/02-i-nearly-died.jpg", "t": "What nearly dying taught me"}, {"v": "video/04-potential-dangerous.mp4", "p": "video/04-potential-dangerous.jpg", "t": "Your potential is dangerous"}, {"v": "video/05-not-a-bad-person.mp4", "p": "video/05-not-a-bad-person.jpg", "t": "Not everyone who hurts you is bad"}, {"v": "video/06-you-cant-save-everyone.mp4", "p": "video/06-you-cant-save-everyone.jpg", "t": "You can't save everyone"}, {"v": "video/08-no-closure.mp4", "p": "video/08-no-closure.jpg", "t": "You may never get closure"}, {"v": "video/10-restore-your-life.mp4", "p": "video/10-restore-your-life.jpg", "t": "Rebuild the life you have"}, {"v": "video/11-later.mp4", "p": "video/11-later.jpg", "t": "Stop leaving it for later"}, {"v": "video/11b-sold-then.mp4", "p": "video/11b-sold-then.jpg", "t": "He sold, then ran out of time"}, {"v": "video/13-children-learn-behaviour.mp4", "p": "video/13-children-learn-behaviour.jpg", "t": "Children copy what you do"}, {"v": "video/15-whose-life.mp4", "p": "video/15-whose-life.jpg", "t": "Whose life are you living?"}, {"v": "video/16-running-out-of-time.mp4", "p": "video/16-running-out-of-time.jpg", "t": "Running out of time"}, {"v": "video/17-no-user-manual.mp4", "p": "video/17-no-user-manual.jpg", "t": "Life has no user manual"}, {"v": "video/22-write-your-eulogy.mp4", "p": "video/22-write-your-eulogy.jpg", "t": "Write your eulogy"}], "broll_health": [{"v": "video/matt-health-1.mp4", "p": "video/matt-health-1.jpg", "t": "Pouring a berry smoothie"}, {"v": "video/matt-health-2.mp4", "p": "video/matt-health-2.jpg", "t": "Building a smoothie at the blender"}, {"v": "video/matt-health-3.mp4", "p": "video/matt-health-3.jpg", "t": "Matt walks into his kitchen"}], "fitness": [{"v": "video/01-time-vs-priority.mp4", "p": "video/01-time-vs-priority.jpg", "t": "Time is your life"}, {"v": "video/02-i-nearly-died.mp4", "p": "video/02-i-nearly-died.jpg", "t": "What nearly dying taught me"}, {"v": "video/04-potential-dangerous.mp4", "p": "video/04-potential-dangerous.jpg", "t": "Your potential is dangerous"}, {"v": "video/05-not-a-bad-person.mp4", "p": "video/05-not-a-bad-person.jpg", "t": "Not everyone who hurts you is bad"}, {"v": "video/06-you-cant-save-everyone.mp4", "p": "video/06-you-cant-save-everyone.jpg", "t": "You can't save everyone"}, {"v": "video/08-no-closure.mp4", "p": "video/08-no-closure.jpg", "t": "You may never get closure"}, {"v": "video/10-restore-your-life.mp4", "p": "video/10-restore-your-life.jpg", "t": "Rebuild the life you have"}, {"v": "video/11-later.mp4", "p": "video/11-later.jpg", "t": "Stop leaving it for later"}, {"v": "video/11b-sold-then.mp4", "p": "video/11b-sold-then.jpg", "t": "He sold, then ran out of time"}, {"v": "video/13-children-learn-behaviour.mp4", "p": "video/13-children-learn-behaviour.jpg", "t": "Children copy what you do"}, {"v": "video/15-whose-life.mp4", "p": "video/15-whose-life.jpg", "t": "Whose life are you living?"}, {"v": "video/16-running-out-of-time.mp4", "p": "video/16-running-out-of-time.jpg", "t": "Running out of time"}, {"v": "video/17-no-user-manual.mp4", "p": "video/17-no-user-manual.jpg", "t": "Life has no user manual"}, {"v": "video/22-write-your-eulogy.mp4", "p": "video/22-write-your-eulogy.jpg", "t": "Write your eulogy"}], "broll_fitness": []}
  /* ASSETS-END */
};
})();
window.PMA_DATA = window.PMA_DATA || {};
/* PMA Life Store data (GHL Store: Products, Collections, Variants, Reviews & Ratings, Coupons, Upsell).
   Real, recognisable products (Sam, 2026-12-11: "real products from the internet", real brands allowed), real packshots
   cut out to assets/img/shop/<id>.webp. Product id = cut-out file base name (home + menu link to #product-<id>).
   v = variants: [label, [[name, price, compareAt|0, stock], ...]]. Prices stored in EGP units; PMA.money shows them in GBP.
   Reviews are generated in shop.js from the templates below (deterministic per product). */
window.PMA_DATA.shop = {
  currency: 'GBP', freeShip: 1500, shipFee: 85, expressFee: 150, codFee: 20,
  coupons: { PMA10: { pct: 10, label: '10% off your order' } },
  collections: [
    { id: 'supplements', n: 'Supplements', sub: 'Optimum Nutrition, Myprotein, AG1 and more' },
    { id: 'shakers', n: 'Shakers & Bottles', sub: 'BlenderBottle, Hydro Flask, Stanley, Owala' },
    { id: 'training', n: 'Training Gear', sub: 'Rogue, Bowflex, TRX, Lululemon' },
    { id: 'apparel', n: 'Apparel', sub: 'Nike, Gymshark, Under Armour' },
    { id: 'recovery', n: 'Recovery', sub: 'Theragun, TriggerPoint, WHOOP' },
    { id: 'tech', n: 'Tech & Wearables', sub: 'Apple, Beats, WHOOP' },
    { id: 'books', n: 'Books & Journals', sub: 'Matt\'s reading list and a Moleskine' },
    { id: 'smoothie', n: 'Smoothie Kit', sub: 'Ninja, NutriBullet and the greens' },
    { id: 'travel', n: 'Travel', sub: 'Samsonite, Cabeau and retreat essentials' }
  ],
  /* virtual collections (shelves) */
  shelves: {
    best: { n: 'Best sellers', sub: 'What the community buys most' },
    new: { n: 'New in', sub: 'Fresh drops this month' },
    bundles: { n: 'Bundles', sub: 'Pick a kit, save more' },
    'under-1000': { n: 'Under £20', sub: 'Small things, big habits' },
    'matts-picks': { n: 'Matt\'s picks', sub: 'The kit Matt uses every week' },
    deals: { n: 'Deals of the day', sub: 'Today only, while stock lasts' },
    all: { n: 'Shop all', sub: 'Every product in the PMA Life Store' },
    saved: { n: 'Saved items', sub: 'Your wishlist' }
  },
  /* store home banner carousel (Noon-style, round 5): image-led offers, each opens its own collection or deal.
     bg = lifestyle photo under assets/, ids = real product cut-outs floating on it. The first one is the hero banner. */
  banners: [
    { hero: 1, t: 'Gear up for a way to live life', s: 'The kit Matt actually uses', cta: 'Shop all', h: 'shop-all', ids: ['on-gold-whey', 'apple-watch', 'theragun', 'nike-metcon', 'stanley-quencher', 'airpods-pro', 'atomic-habits'] },
    { t: 'The New Year Reset', s: 'Protein and pre-workout', cta: 'Shop deals', h: 'shop-deals', bg: 'img/health/gym-meal.webp', ids: ['on-gold-whey', 'c4-preworkout'] },
    { t: 'Train at home', s: 'Kettlebells, dumbbells, bands', cta: 'Shop training', h: 'shop-training', bg: 'img/fitness/kettlebell-swing.webp', ids: ['rogue-kettlebell', 'bowflex-dumbbells'] },
    { t: 'PMA Starter Kit', s: 'Whey, shaker and bands', cta: 'Get the kit', h: 'product-starter-kit', bg: 'img/fitness/deadlift.webp', ids: ['on-gold-whey', 'blenderbottle', 'resistance-bands'] },
    { t: 'Recover like a pro', s: 'Theragun, foam rollers, WHOOP', cta: 'Shop recovery', h: 'shop-recovery', bg: 'img/fitness/dark-gym.webp', ids: ['theragun', 'triggerpoint-grid'] },
    { t: 'Matt\'s reading list', s: 'The books behind the mindset', cta: 'Shop books', h: 'shop-books', bg: 'img/business/late-night-work.webp', ids: ['atomic-habits', 'cant-hurt-me'] },
    { t: 'Blend your breakfast', s: 'Ninja, NutriBullet, AG1', cta: 'Shop smoothie kit', h: 'shop-smoothie', bg: 'img/smoothies/green-pour.webp', ids: ['nutribullet', 'ag1-greens'] }
  ],
  /* homemade customer photos on about a third of reviews (from Pinterest, round 5): review key -> images under assets/ */
  revPics: {
    supplements: [1, 2, 3, 4, 5, 6, 7, 8].map(i => `img/reviews/supplements-${i}.webp`),
    gear: [1, 2, 3, 4, 5, 6, 7, 8].map(i => `img/reviews/gear-${i}.webp`),
    mind: [1, 2, 3, 4, 5, 6, 7, 8].map(i => `img/reviews/mind-${i}.webp`),
    tech: [1, 2, 3, 4, 5, 6].map(i => `img/reviews/tech-${i}.webp`),
    apparel: [1, 2, 3, 4, 5].map(i => `img/reviews/apparel-${i}.webp`),
    travel: [1, 2, 3, 4].map(i => `img/reviews/travel-${i}.webp`)
  },
  /* older variations (C, D, E) still read promos; no "pay in 3" (Sam, round 5) */
  promos: [
    { t: 'The New Year Reset', s: 'Up to 25% off protein and pre-workout', cta: 'Shop the reset', h: 'shop-deals', ids: ['on-gold-whey', 'c4-preworkout', 'blenderbottle'], tone: 'a' },
    { t: 'Recover like a pro', s: 'Theragun, foam rollers and WHOOP', cta: 'Shop recovery', h: 'shop-recovery', ids: ['theragun', 'triggerpoint-grid', 'whoop'], tone: 'b' },
    { t: 'PMA Starter Kit', s: 'Whey, shaker and bands. Save £17', cta: 'Get the kit', h: 'product-starter-kit', ids: ['blenderbottle', 'on-gold-whey', 'resistance-bands'], tone: 'c' },
    { t: 'Free delivery over £25', s: 'Delivered in 1-3 days', cta: 'Start shopping', h: 'shop-all', ids: ['stanley-quencher', 'nike-metcon', 'hydro-flask'], tone: 'd' }
  ],
  deals: ['on-gold-whey', 'theragun', 'airpods-pro', 'bowflex-dumbbells', 'nike-metcon', 'ninja-blender', 'stanley-quencher'],
  matt: ['atomic-habits', 'rogue-kettlebell', 'ag1-greens', 'whoop', 'cant-hurt-me', 'theragun', 'on-gold-whey', 'moleskine'],
  names: ['James R.', 'Sophie T.', 'Daniel K.', 'Tom W.', 'Emily H.', 'Ryan C.', 'Olivia M.', 'Liam B.', 'Charlotte P.', 'Ben H.',
    'Harry S.', 'Grace L.', 'Jack D.', 'Chloe F.', 'Oliver N.', 'Lucy A.', 'George E.', 'Hannah J.', 'Matthew G.', 'Amelia W.', 'Chris D.', 'Mark J.'],
  towns: ['Margate', 'Canterbury', 'London', 'Ramsgate', 'Broadstairs', 'Folkestone', 'Brighton', 'Maidstone', 'Whitstable', 'Ashford', 'Manchester', 'Bristol'],
  reviews: {
    any: [
      ['Exactly as described', 'Arrived in two days, well packed, sealed and 100% original. Checked the serial on the box.'],
      ['Part of my routine now', 'Bought it after one of Matt\'s videos. Three weeks in and I use it every single day.'],
      ['Genuine product, fair price', 'Best price I found for the original, not a copy.'],
      ['Bought a second one', 'Got one for me and then my brother stole it, so I ordered another. Says it all.'],
      ['Fast delivery, no fuss', 'Ordered Sunday night, at my door Tuesday. The WhatsApp updates were a nice touch.'],
      ['Small thing, big habit', 'Sounds silly but having the right kit made me show up more. Positive mental attitude, sorted.'],
      ['Good, one small note', 'Really happy overall. Delivery slot was a bit wide, but the product itself is spot on.']
    ],
    supplements: [
      ['Mixes clean, tastes great', 'No clumps even with a quick shake. Not overly sweet, which I love.'],
      ['Original and in date', 'Batch number checks out on the brand site and expiry is well over a year away.'],
      ['Noticeable difference', 'Recovery between sessions feels better since I started. Consistency is the real secret though.']
    ],
    gear: [
      ['Built like a tank', 'Heavy duty and nothing rattles. It has taken a proper beating already and still looks new.'],
      ['Home workouts sorted', 'No more excuses about the gym being far. Fifteen minutes in the living room and done.'],
      ['Worth every pound', 'Premium feel. You can tell why people swear by this brand.']
    ],
    tech: [
      ['Battery is excellent', 'Easily lasts what they promise. I charge it while I shower and forget about it.'],
      ['Changed how I train', 'Seeing my sleep and recovery numbers every morning made me take rest days seriously.'],
      ['Official warranty', 'Came with the local warranty card and paired with my iPhone in seconds.']
    ],
    apparel: [
      ['Fits true to size', 'I am usually a medium and the medium is perfect. Comfortable cut, not too tight.'],
      ['Washes well', 'Five washes in, no shrinking, colour still deep. The stitching is clean.'],
      ['Gym to coffee', 'Looks sharp enough to wear out after training. Already ordered another colour.']
    ],
    mind: [
      ['Changed my mornings', 'Ten pages before my phone every morning and my whole day feels calmer and more focused.'],
      ['Read it twice', 'Finished it in a week, then started again with a pen. Every page has something.'],
      ['Perfect gift', 'Bought one for my dad and one for me. We compare notes on Sundays now.']
    ],
    travel: [
      ['Retreat ready', 'Took it on the Dahab retreat. Light, tough and everything had a place.'],
      ['Survived three flights', 'Thrown around by airport staff three times and not a scratch on it.'],
      ['Thoughtful design', 'All the little details are exactly where you want them. Someone actually travels.']
    ]
  },
  products: [
    /* ---------- Supplements ---------- */
    { id: 'on-gold-whey', br: 'Optimum Nutrition', n: 'Optimum Nutrition Gold Standard 100% Whey 1.7kg', c: ['supplements', 'smoothie'], p: 7450, w: 8300, r: 4.9, rc: 3812, sold: 14200, b: 'best', rv: 'supplements',
      v: ['Flavour', [['Double Rich Chocolate', 7450, 8300, 38], ['Vanilla Ice Cream', 7450, 8300, 21], ['Extreme Milk Chocolate', 7450, 8300, 5], ['Delicious Strawberry', 7290, 8300, 12]]],
      d: 'The world\'s best-selling whey, and the tub on Matt\'s kitchen counter. Whey protein isolate as the primary source, 24g of protein per scoop, and it mixes with a spoon. Double Rich Chocolate tastes like an actual chocolate shake.',
      hl: ['24g protein, 5.5g BCAAs per serving', '50 servings in the 1.7kg tub', 'Whey isolate as the primary protein', 'Informed Choice tested for banned substances'],
      how: 'One rounded scoop (30.4g) in 180-240ml of cold water or milk. Shake or stir for 20 seconds. Have it after training or with breakfast.',
      spec: [['Size', '1.7kg'], ['Servings', '50'], ['Protein per serving', '24g'], ['Ingredients', 'Protein blend (whey protein isolate, whey protein concentrate, whey peptides), cocoa, lecithin, flavourings, sweetener'], ['Allergens', 'Milk, soy']] },
    { id: 'myprotein-impact-whey', br: 'Myprotein', n: 'Myprotein Impact Whey Protein 1kg', c: ['supplements'], p: 2750, w: 3200, r: 4.7, rc: 2140, sold: 9100, b: 'best', rv: 'supplements',
      v: ['Flavour', [['Chocolate Smooth', 2750, 3200, 44], ['Salted Caramel', 2750, 3200, 19], ['Vanilla', 2750, 3200, 26], ['Unflavoured', 2590, 2990, 8]]],
      d: 'The UK\'s favourite everyday whey. 21g of protein per serving with only 1.9g fat, in a resealable pouch. Great value for anyone training four or five days a week.',
      hl: ['21g protein per 25g serving', '40 servings per 1kg pouch', '4.5g naturally occurring BCAAs', 'Resealable pouch'],
      how: 'One scoop (25g) in 150-250ml of water or milk, ideally within 30 minutes after training.',
      spec: [['Size', '1kg'], ['Servings', '40'], ['Protein per serving', '21g'], ['Allergens', 'Milk, soy']] },
    { id: 'on-creatine', br: 'Optimum Nutrition', n: 'Optimum Nutrition Micronised Creatine Powder', c: ['supplements'], p: 1950, w: 2300, r: 4.9, rc: 1590, sold: 8700, b: 'best', rv: 'supplements',
      v: ['Size', [['317g (60 servings)', 1950, 2300, 52], ['634g (120 servings)', 3450, 4100, 11]]],
      d: 'Pure micronised creatine monohydrate, the most researched supplement in strength training. Unflavoured, dissolves fully, and costs less per day than a coffee.',
      hl: ['5g creatine monohydrate per serving', '60 servings', 'Unflavoured, add it to anything', 'Single ingredient'],
      how: 'One level scoop (5g) every day, training day or not, in water, juice or your shake.',
      spec: [['Size', '317g'], ['Per serving', '5g creatine monohydrate'], ['Ingredients', 'Creatine monohydrate (100%)']] },
    { id: 'ag1-greens', br: 'AG1', n: 'AG1 Daily Foundational Nutrition - 30 Servings', c: ['supplements', 'smoothie'], p: 6900, w: 0, r: 4.6, rc: 864, sold: 3100, b: 'new', rv: 'supplements',
      v: ['Pack', [['Pouch, 30 servings', 6900, 0, 24], ['Travel packs, 30 x 12g', 7600, 0, 9]]],
      d: '75 vitamins, minerals and whole-food sourced ingredients in one scoop, including probiotics and adaptogens. The first thing Matt drinks every morning, before coffee.',
      hl: ['75 vitamins, minerals and whole-food ingredients', 'Probiotics and prebiotics for gut health', 'NSF Certified for Sport', 'One scoop replaces a cupboard of pills'],
      how: 'One scoop (12g) in 240-300ml of cold water, first thing in the morning on an empty stomach.',
      spec: [['Servings', '30'], ['Serving size', '12g'], ['Diet', 'Vegan, gluten free, dairy free']] },
    { id: 'now-omega-3', br: 'NOW Foods', n: 'NOW Foods Omega-3 Molecularly Distilled - 100 Softgels', c: ['supplements', 'recovery'], p: 1450, w: 1700, r: 4.7, rc: 1204, sold: 5200, b: '', rv: 'supplements',
      v: ['Size', [['100 softgels', 1450, 1700, 60], ['200 softgels', 2550, 2900, 30]]],
      d: 'Molecularly distilled fish oil with 180mg EPA and 120mg DHA per softgel. Tested for purity and heavy metals. Heart, brain and joints, sorted for about 15p a day.',
      hl: ['180mg EPA + 120mg DHA per softgel', 'Molecularly distilled', 'Tested for mercury and PCBs', '50 days at 2 a day'],
      how: 'One or two softgels a day with food.',
      spec: [['Softgels', '100'], ['EPA / DHA', '180mg / 120mg per softgel'], ['Allergens', 'Fish']] },
    { id: 'opti-men', br: 'Optimum Nutrition', n: 'Optimum Nutrition Opti-Men Multivitamin', c: ['supplements'], p: 1850, w: 0, r: 4.6, rc: 978, sold: 4400, b: '', rv: 'supplements',
      v: ['Size', [['90 tablets', 1850, 0, 34], ['240 tablets', 3990, 0, 12]]],
      d: 'A complete daily multi for active men: 75+ active ingredients including vitamins, minerals, amino acids and botanicals.',
      hl: ['75+ active ingredients', 'Vitamin D, zinc and magnesium', 'Amino acid blend', '30 days supply'],
      how: 'Three tablets a day with meals.',
      spec: [['Tablets', '90'], ['Servings', '30']] },
    { id: 'c4-preworkout', br: 'Cellucor', n: 'C4 Original Pre-Workout - 30 Servings', c: ['supplements'], p: 2100, w: 2450, r: 4.6, rc: 1488, sold: 6300, b: '', rv: 'supplements',
      v: ['Flavour', [['Icy Blue Razz', 2100, 2450, 27], ['Fruit Punch', 2100, 2450, 15], ['Cherry Limeade', 2100, 2450, 4]]],
      d: 'America\'s number one pre-workout. 150mg caffeine, CarnoSyn beta-alanine and creatine nitrate for energy, focus and that tingle before the first set.',
      hl: ['150mg caffeine per scoop', '1.6g CarnoSyn beta-alanine', '1g creatine nitrate', '30 servings'],
      how: 'One scoop in 180ml of water 20-30 minutes before training. Not after 4pm.',
      spec: [['Servings', '30'], ['Caffeine', '150mg per serving']] },
    { id: 'vital-proteins-collagen', br: 'Vital Proteins', n: 'Vital Proteins Collagen Peptides 265g', c: ['supplements', 'recovery', 'smoothie'], p: 2650, w: 0, r: 4.7, rc: 690, sold: 2400, b: '', rv: 'supplements',
      v: ['Flavour', [['Unflavoured', 2650, 0, 22]]],
      d: '20g of grass-fed collagen peptides per serving with vitamin C and hyaluronic acid. Dissolves in hot or cold drinks, so it disappears into your morning coffee.',
      hl: ['20g collagen per serving', 'Grass-fed, pasture-raised bovine', 'Vitamin C and hyaluronic acid', 'Dissolves hot or cold'],
      how: 'Two scoops (20g) a day in coffee, tea, a smoothie or water.',
      spec: [['Size', '265g'], ['Servings', '13'], ['Source', 'Bovine hide']] },
    /* ---------- Shakers & Bottles ---------- */
    { id: 'blenderbottle', br: 'BlenderBottle', n: 'BlenderBottle Strada Insulated Stainless Shaker 710ml', c: ['shakers', 'smoothie'], p: 1590, w: 1850, r: 4.8, rc: 4012, sold: 16800, b: 'best', rv: 'gear',
      v: ['Colour', [['Black', 1590, 1850, 64], ['White', 1590, 1850, 30], ['Green', 1590, 1850, 4]]],
      d: 'Double-wall insulated stainless steel, so your shake stays cold for hours. The BlenderBall wire whisk breaks up every clump, and the flip cap with carry loop is properly leak-proof.',
      hl: ['710ml (24 oz)', 'Double-wall insulated, cold for hours', 'Patented BlenderBall wire whisk', 'Leak-proof flip cap with carry loop'],
      how: 'Liquid first, then powder. Drop the BlenderBall in, close, shake for 10 seconds. Rinse straight after use.',
      spec: [['Capacity', '710ml'], ['Material', 'Stainless steel, BPA-free lid']] },
    { id: 'hydro-flask', br: 'Hydro Flask', n: 'Hydro Flask 32 oz Wide Mouth Bottle', c: ['shakers', 'travel'], p: 2650, w: 0, r: 4.8, rc: 2210, sold: 7400, b: '', rv: 'gear',
      v: ['Colour', [['Indigo', 2650, 0, 18], ['Black', 2650, 0, 26], ['White', 2650, 0, 9]]],
      d: 'TempShield double-wall insulation keeps water ice cold for 24 hours. Wide mouth for ice cubes, powder-coated grip that never sweats.',
      hl: ['946ml (32 oz)', 'Cold 24 hours, hot 12 hours', 'Wide mouth fits ice cubes', 'Lifetime warranty'],
      how: 'Hand wash with warm soapy water. Not for the freezer.',
      spec: [['Capacity', '946ml'], ['Material', '18/8 stainless steel']] },
    { id: 'stanley-quencher', br: 'Stanley', n: 'Stanley Quencher H2.0 FlowState Tumbler 1.18L', c: ['shakers'], p: 3250, w: 3600, r: 4.8, rc: 3320, sold: 9800, b: 'best', rv: 'gear',
      v: ['Colour', [['Cream', 3250, 3600, 12], ['Charcoal', 3250, 3600, 20], ['Rose Quartz', 3250, 3600, 3]]],
      d: 'The 40 oz tumbler everyone is carrying. Comfort handle, FlowState rotating lid with a straw, and it fits most car cup holders.',
      hl: ['1.18L (40 oz)', 'Cold 11 hours, iced 2 days', 'Rotating 3-position lid with straw', 'Fits car cup holders'],
      how: 'Dishwasher safe. Do not microwave.',
      spec: [['Capacity', '1.18L'], ['Material', 'Recycled stainless steel']] },
    { id: 'owala-freesip', br: 'Owala', n: 'Owala FreeSip Insulated Bottle 710ml', c: ['shakers', 'travel'], p: 2150, w: 0, r: 4.8, rc: 1640, sold: 5100, b: 'new', rv: 'gear',
      v: ['Colour', [['Denim', 2150, 0, 16], ['Very Very Dark', 2150, 0, 22]]],
      d: 'Sip through the built-in straw or tilt back and swig. The push-button lid locks and the carry loop doubles as a lock.',
      hl: ['710ml (24 oz)', 'Sip or swig, one lid', 'Cold up to 24 hours', 'Leak-proof locking lid'],
      how: 'Hand wash the lid; cup is dishwasher safe.',
      spec: [['Capacity', '710ml'], ['Material', 'Stainless steel']] },
    /* ---------- Training ---------- */
    { id: 'rogue-kettlebell', br: 'Rogue', n: 'Rogue Kettlebell 16kg', c: ['training'], p: 5400, w: 0, r: 4.9, rc: 512, sold: 1900, b: '', rv: 'gear',
      v: ['Weight', [['12kg', 4300, 0, 14], ['16kg', 5400, 0, 10], ['20kg', 6600, 0, 6], ['24kg', 7900, 0, 3]]],
      d: 'One-piece cast iron with a smooth, wide handle and a flat base. One kettlebell, a hundred workouts: swings, goblet squats, presses and Matt\'s 10-minute flow.',
      hl: ['Single-piece cast iron', 'Smooth, wide handle', 'Flat base, stands still', 'Used in Matt\'s 10-minute flow'],
      how: 'Start with the two-handed swing: hinge at the hips, drive through, let the bell float. The full flow is in the Learning tab.',
      spec: [['Weight', '16kg'], ['Material', 'Cast iron, e-coat finish']] },
    { id: 'bowflex-dumbbells', br: 'Bowflex', n: 'Bowflex SelectTech 552 Adjustable Dumbbells (Pair)', c: ['training'], p: 27900, w: 31500, r: 4.8, rc: 744, sold: 1200, b: '', rv: 'gear',
      v: ['Set', [['Pair, 2-24kg', 27900, 31500, 6], ['Pair + stand', 30900, 34900, 2]]],
      d: 'Fifteen pairs of dumbbells in the space of one. Turn the dials, lift, change weight in seconds. The whole home gym in a corner of your room.',
      hl: ['2kg to 24kg each', '15 weight settings', 'Replaces 15 pairs', 'Dial system, change in seconds'],
      how: 'Leave in the tray, turn both dials to your weight, lift straight up. Always return to the tray to change weight.',
      spec: [['Range', '2-24kg each'], ['Settings', '15'], ['Warranty', '2 years']] },
    { id: 'resistance-bands', br: 'PMA Life', n: 'Pull-Up Assist Resistance Bands - Set of 4', c: ['training', 'travel'], p: 690, w: 890, r: 4.6, rc: 5120, sold: 12100, b: 'best', rv: 'gear',
      v: ['Set', [['4 bands + carry bag', 690, 890, 70]]],
      d: 'Four long power bands from light to heavy. Assisted pull-ups, warm-ups, mobility and hotel-room workouts, all rolled into a pouch.',
      hl: ['4 resistance levels, 5-57kg', 'Layered natural latex', 'Carry bag + exercise guide', 'Pull-up assist, stretching, mobility'],
      how: 'Pick a band you can control for 12-15 reps and keep tension through the whole movement.',
      spec: [['Bands', '4 x 208cm'], ['Material', 'Natural latex']] },
    { id: 'lululemon-mat', br: 'lululemon', n: 'lululemon The Mat 5mm', c: ['training', 'recovery'], p: 5250, w: 0, r: 4.8, rc: 980, sold: 2600, b: '', rv: 'gear',
      v: ['Colour', [['Black', 5250, 0, 15], ['Graphite Grey', 5250, 0, 6]]],
      d: 'Natural rubber base for cushioning and a polyurethane top layer that grips even when you sweat. Stretching, mobility, breathwork, floor work. It all starts here.',
      hl: ['5mm natural rubber cushioning', 'Grippy polyurethane top layer', 'Antimicrobial additive', '180 x 66 cm'],
      how: 'Wipe down with water and a little mild soap. Store rolled, top side out.',
      spec: [['Size', '180 x 66 cm'], ['Thickness', '5mm'], ['Weight', '2.4kg']] },
    { id: 'trx', br: 'TRX', n: 'TRX All-in-One Suspension Trainer', c: ['training', 'travel'], p: 8900, w: 10400, r: 4.8, rc: 621, sold: 1400, b: '', rv: 'gear',
      v: ['Kit', [['All-in-One kit', 8900, 10400, 11]]],
      d: 'Your body weight, a door and 300+ exercises. Built from Navy SEAL training, it packs into a bag for hotel rooms and retreats.',
      hl: ['Door anchor + suspension anchor', 'Workout guide included', 'Packs into a mesh bag', 'Holds up to 159kg'],
      how: 'Close the door anchor on the hinge side of a locked door. Lean back, test, then train.',
      spec: [['Weight', '0.9kg'], ['Max load', '159kg']] },
    { id: 'iron-gym-bar', br: 'Iron Gym', n: 'Iron Gym Total Upper Body Workout Bar', c: ['training'], p: 1650, w: 1950, r: 4.5, rc: 2310, sold: 6400, b: '', rv: 'gear',
      v: ['Size', [['Standard doors', 1650, 1950, 24]]],
      d: 'No screws, no drilling. Hooks over any standard door frame for pull-ups, chin-ups, and comes off for push-ups and dips on the floor.',
      hl: ['No screws or drilling', 'Wide, close and neutral grips', 'Floor use for push-ups and dips', 'Holds up to 136kg'],
      how: 'Hook over the door frame and test with your body weight slowly before the first rep.',
      spec: [['Fits doors', '61-81cm wide'], ['Max load', '136kg']] },
    { id: 'speed-rope', br: 'PMA Life', n: 'Bearing Speed Jump Rope', c: ['training', 'travel'], p: 1100, w: 0, r: 4.6, rc: 402, sold: 3100, b: '', rv: 'gear',
      v: ['Cable', [['Yellow coated cable', 1100, 0, 40], ['Black coated cable', 1100, 0, 18]]],
      d: 'Ball-bearing handles and an adjustable coated steel cable. Ten minutes of this beats thirty on the treadmill, and it packs into any bag.',
      hl: ['Ball-bearing handles', 'Adjustable 3m cable', 'Spare cable included', 'Travel pouch'],
      how: 'Stand on the middle of the rope; handles should reach your armpits. Trim and lock.',
      spec: [['Cable', '3m coated steel']] },
    /* ---------- Recovery ---------- */
    { id: 'theragun', br: 'Therabody', n: 'Theragun Prime Massage Gun (5th Gen)', c: ['recovery'], p: 14900, w: 17500, r: 4.8, rc: 1130, sold: 2800, b: '', rv: 'gear',
      v: ['Colour', [['Black', 14900, 17500, 8], ['White', 14900, 17500, 3]]],
      d: 'Percussive therapy that reaches 16mm deep, with the patented triangle handle so you can reach your own back. 120 minutes of battery and app-guided routines.',
      hl: ['5 speeds, up to 2400 percussions per minute', '16mm amplitude', '120-minute battery', '4 attachments + app routines'],
      how: 'Glide over the muscle for 30-60 seconds per area on a low speed. Avoid bones, joints and the neck.',
      spec: [['Speeds', '5'], ['Battery', '120 minutes'], ['Weight', '1.1kg'], ['Warranty', '1 year']] },
    { id: 'triggerpoint-grid', br: 'TriggerPoint', n: 'TriggerPoint GRID Foam Roller 33cm', c: ['recovery'], p: 2250, w: 0, r: 4.8, rc: 1720, sold: 6600, b: '', rv: 'gear',
      v: ['Colour', [['Camo', 2250, 0, 30], ['Black', 2250, 0, 12]]],
      d: 'The hollow-core foam roller physios use. The GRID surface mimics a massage therapist\'s hands, and it holds up to 225kg without going flat.',
      hl: ['Patented GRID surface', 'Hollow core, keeps its shape', 'Holds up to 225kg', 'Free online routines'],
      how: 'Roll slowly, 30-60 seconds per area. Pause on tight spots and breathe.',
      spec: [['Size', '33 x 14 cm'], ['Max load', '225kg']] },
    /* ---------- Tech ---------- */
    { id: 'apple-watch', br: 'Apple', n: 'Apple Watch Series 10 GPS 46mm', c: ['tech', 'training'], p: 25999, w: 27999, r: 4.8, rc: 1460, sold: 2300, b: '', rv: 'tech',
      v: ['Case', [['Jet Black Aluminium', 25999, 27999, 7], ['Silver Aluminium', 25999, 27999, 5], ['Rose Gold Aluminium', 25999, 27999, 2]]],
      d: 'The thinnest Apple Watch yet with the biggest display. Workout tracking, heart rate, sleep and a breathe reminder that taps you on the wrist when stress is high.',
      hl: ['46mm wide-angle OLED display', 'Heart rate, ECG and sleep tracking', 'Water resistant to 50m', 'Up to 18 hours battery'],
      how: 'Charge fully, pair with your iPhone and set your Move, Exercise and Stand goals.',
      spec: [['Case', '46mm aluminium'], ['Water', 'WR50'], ['Warranty', '1 year, official']] },
    { id: 'airpods-pro', br: 'Apple', n: 'Apple AirPods Pro 2 (USB-C)', c: ['tech', 'travel'], p: 12499, w: 13999, r: 4.8, rc: 3990, sold: 8200, b: 'best', rv: 'tech',
      v: ['Model', [['AirPods Pro 2, USB-C', 12499, 13999, 14]]],
      d: 'Active Noise Cancellation that blocks the gym music you did not choose, Adaptive Audio for the street, and a case that finds itself.',
      hl: ['Active Noise Cancellation', 'Adaptive Audio and Transparency', 'Up to 6h listening, 30h with case', 'IP54 sweat and dust resistant'],
      how: 'Open the case near your iPhone and tap Connect.',
      spec: [['Battery', '6h + 24h case'], ['Charging', 'USB-C, MagSafe']] },
    { id: 'powerbeats-pro', br: 'Beats', n: 'Beats Powerbeats Pro 2', c: ['tech', 'training'], p: 14999, w: 0, r: 4.7, rc: 640, sold: 1500, b: 'new', rv: 'tech',
      v: ['Colour', [['Quick Sand', 14999, 0, 6], ['Jet Black', 14999, 0, 9]]],
      d: 'Flexible ear hooks that never fall out during burpees, active noise cancelling and a built-in heart-rate monitor in each bud.',
      hl: ['Secure-fit ear hooks', 'Heart-rate monitoring', 'Up to 45h with the case', 'IPX4 sweat resistant'],
      how: 'Open the case near your phone to pair. Works with iPhone and Android.',
      spec: [['Battery', '10h + 35h case'], ['Water', 'IPX4']] },
    { id: 'whoop', br: 'WHOOP', n: 'WHOOP 4.0 with 12-Month Membership', c: ['tech', 'recovery'], p: 13900, w: 0, r: 4.6, rc: 520, sold: 1300, b: 'new', rv: 'tech',
      v: ['Band', [['Onyx SuperKnit', 13900, 0, 12]]],
      d: 'No screen, no distractions. WHOOP tracks strain, recovery and sleep 24/7 and tells you each morning whether to push hard or rest.',
      hl: ['Daily recovery and strain scores', 'Sleep coaching', '5-day battery, charge on the go', 'Waterproof'],
      how: 'Wear it on your wrist or bicep 24/7 and check your recovery score each morning.',
      spec: [['Battery', 'Up to 5 days'], ['Membership', '12 months included']] },
    /* ---------- Apparel ---------- */
    { id: 'nike-hoodie', br: 'Nike', n: 'Nike Sportswear Club Fleece Pullover Hoodie', c: ['apparel'], p: 3299, w: 3899, r: 4.7, rc: 2860, sold: 9300, b: 'best', rv: 'apparel',
      v: ['Size', [['S', 3299, 3899, 12], ['M', 3299, 3899, 30], ['L', 3299, 3899, 22], ['XL', 3299, 3899, 5], ['XXL', 3299, 3899, 2]]],
      d: 'Soft, brushed-back fleece in a classic fit. The hoodie you reach for first, before training and after.',
      hl: ['Brushed-back fleece', 'Kangaroo pocket', 'Ribbed cuffs and hem', 'Classic fit'],
      how: 'Machine wash cold, inside out. Tumble dry low.',
      spec: [['Fabric', '80% cotton, 20% polyester'], ['Fit', 'Standard']] },
    { id: 'gymshark-tee', br: 'Gymshark', n: 'Gymshark Crest T-Shirt', c: ['apparel'], p: 1450, w: 0, r: 4.7, rc: 1910, sold: 8800, b: '', rv: 'apparel',
      v: ['Size', [['S', 1450, 0, 20], ['M', 1450, 0, 40], ['L', 1450, 0, 31], ['XL', 1450, 0, 12]]],
      d: 'The everyday Gymshark tee. Soft cotton, a regular fit that works in the gym and out of it, with the small embroidered shark crest.',
      hl: ['Soft cotton jersey', 'Regular fit', 'Embroidered crest logo', 'Gym to street'],
      how: 'Machine wash at 30 degrees.',
      spec: [['Fabric', '100% cotton'], ['Fit', 'Regular']] },
    { id: 'ua-joggers', br: 'Under Armour', n: 'Under Armour Rival Fleece Joggers', c: ['apparel'], p: 2599, w: 2999, r: 4.6, rc: 1320, sold: 5400, b: '', rv: 'apparel',
      v: ['Size', [['S', 2599, 2999, 14], ['M', 2599, 2999, 24], ['L', 2599, 2999, 16], ['XL', 2599, 2999, 7]]],
      d: 'Ultra-soft, mid-weight cotton-blend fleece with a brushed interior. Tapered leg, ribbed cuffs and pockets that keep your phone put.',
      hl: ['Ultra-soft mid-weight fleece', 'Brushed interior for warmth', 'Tapered leg, ribbed cuffs', 'Side pockets'],
      how: 'Machine wash cold with like colours.',
      spec: [['Fabric', '80% cotton, 20% polyester'], ['Fit', 'Loose, tapered']] },
    { id: 'nike-metcon', br: 'Nike', n: 'Nike Metcon 9 Training Shoes', c: ['apparel', 'training'], p: 7299, w: 8299, r: 4.7, rc: 880, sold: 2700, b: '', rv: 'apparel',
      v: ['EU size', [['41', 7299, 8299, 6], ['42', 7299, 8299, 9], ['43', 7299, 8299, 7], ['44', 7299, 8299, 4], ['45', 7299, 8299, 2]]],
      d: 'Flat, stable heel for lifting, grippy rubber that wraps up the side for rope climbs, and enough cushioning for short runs. The shoe of choice for functional training.',
      hl: ['Wide, flat heel for lifting', 'Hyperlift insert', 'Rope-climb rubber wrap', 'Breathable mesh upper'],
      how: 'Wipe clean with a damp cloth. Air dry.',
      spec: [['Drop', '4mm'], ['Use', 'Gym and cross-training']] },
    { id: 'nike-cap', br: 'Nike', n: 'Nike Dri-FIT Club Structured Cap', c: ['apparel', 'travel'], p: 1199, w: 0, r: 4.7, rc: 760, sold: 4800, b: '', rv: 'apparel',
      v: ['Colour', [['Black', 1199, 0, 33], ['White', 1199, 0, 14]]],
      d: 'Sweat-wicking Dri-FIT fabric, a curved bill and an adjustable strap. Made for Red Sea sun and early runs.',
      hl: ['Dri-FIT sweat-wicking', 'Structured, curved bill', 'Adjustable back strap', 'Embroidered Swoosh'],
      how: 'Hand wash only.',
      spec: [['Fabric', '100% polyester'], ['Size', 'One size, adjustable']] },
    /* ---------- Books & Journals ---------- */
    { id: 'atomic-habits', br: 'James Clear', n: 'Atomic Habits - James Clear (Paperback)', c: ['books'], p: 690, w: 850, r: 4.9, rc: 4380, sold: 15200, b: 'best', rv: 'mind',
      v: ['Format', [['Paperback', 690, 850, 60], ['Hardback', 1150, 1350, 14]]],
      d: 'Tiny changes, remarkable results. The book Matt hands to every new coaching client: how small habits compound into the person you want to become.',
      hl: ['Over 25 million copies sold', 'The four laws of behaviour change', 'Practical, no fluff', 'Matt\'s number one recommendation'],
      how: 'One chapter a day, then post your one takeaway in the community Wins channel.',
      spec: [['Author', 'James Clear'], ['Pages', '320'], ['Language', 'English']] },
    { id: 'seven-habits', br: 'Stephen R. Covey', n: 'The 7 Habits of Highly Effective People - Stephen R. Covey', c: ['books'], p: 750, w: 0, r: 4.8, rc: 2010, sold: 7100, b: '', rv: 'mind',
      v: ['Format', [['Paperback', 750, 0, 34]]],
      d: 'The classic on character, leadership and effectiveness. Begin with the end in mind, put first things first, and sharpen the saw.',
      hl: ['30th anniversary edition', 'Seven habits, one framework', 'Business and personal life', 'A book you re-read every year'],
      how: 'Read one habit a week and practise it before moving on.',
      spec: [['Author', 'Stephen R. Covey'], ['Pages', '464']] },
    { id: 'cant-hurt-me', br: 'David Goggins', n: 'Can\'t Hurt Me - David Goggins', c: ['books'], p: 790, w: 950, r: 4.9, rc: 3120, sold: 9900, b: 'best', rv: 'mind',
      v: ['Format', [['Paperback', 790, 950, 42]]],
      d: 'From abuse and poverty to Navy SEAL and ultra-runner. Goggins on callousing your mind, the 40% rule and the accountability mirror.',
      hl: ['Master your mind and defy the odds', 'The 40% rule', 'Challenges at the end of each chapter', 'Raw and honest'],
      how: 'Do the challenge at the end of every chapter before reading the next one.',
      spec: [['Author', 'David Goggins'], ['Pages', '364']] },
    { id: '5am-club', br: 'Robin Sharma', n: 'The 5AM Club - Robin Sharma', c: ['books'], p: 650, w: 0, r: 4.6, rc: 1840, sold: 6200, b: '', rv: 'mind',
      v: ['Format', [['Paperback', 650, 0, 38]]],
      d: 'The 20/20/20 formula: move, reflect and grow in the first hour of the day.',
      hl: ['The 20/20/20 morning formula', 'Told as a story', 'Pairs with a journal', '15 million copies sold'],
      how: 'Try the 20/20/20 formula for 66 days.',
      spec: [['Author', 'Robin Sharma'], ['Pages', '336']] },
    { id: 'daily-stoic', br: 'Ryan Holiday', n: 'The Daily Stoic - Ryan Holiday', c: ['books'], p: 720, w: 0, r: 4.8, rc: 1290, sold: 4700, b: 'new', rv: 'mind',
      v: ['Format', [['Paperback', 720, 0, 26], ['Hardback', 1190, 0, 8]]],
      d: '366 meditations on wisdom, perseverance and the art of living. One page a day from Marcus Aurelius, Seneca and Epictetus.',
      hl: ['366 daily meditations', 'One page, two minutes', 'Stoic philosophy made practical', 'Perfect next to your journal'],
      how: 'Read today\'s page before your phone, write one line about it in your journal.',
      spec: [['Authors', 'Ryan Holiday, Stephen Hanselman'], ['Pages', '416']] },
    { id: 'moleskine', br: 'Moleskine', n: 'Moleskine Classic Notebook, Large, Ruled', c: ['books'], p: 1350, w: 0, r: 4.8, rc: 1580, sold: 5600, b: '', rv: 'mind',
      v: ['Cover', [['Black, hard cover', 1350, 0, 40], ['Black, soft cover', 1250, 0, 15]]],
      d: 'The notebook Matt plans every week in: three big rocks, a scorecard and a Friday reflection. Elastic closure, ribbon marker and an inner pocket.',
      hl: ['13 x 21 cm, 240 pages', 'Ruled, acid-free paper', 'Elastic closure + ribbon', 'Expandable inner pocket'],
      how: 'Plan on Sunday evening, review on Friday afternoon.',
      spec: [['Size', '13 x 21 cm'], ['Pages', '240'], ['Paper', '70gsm, ivory']] },
    /* ---------- Smoothie ---------- */
    { id: 'ninja-blender', br: 'Ninja', n: 'Ninja Professional Plus Blender with Auto-iQ', c: ['smoothie'], p: 7499, w: 8999, r: 4.8, rc: 1340, sold: 3000, b: '', rv: 'gear',
      v: ['Model', [['1400W, 2.1L jug', 7499, 8999, 9]]],
      d: '1400 watts and Total Crushing blades turn ice to snow in seconds. Auto-iQ programs for smoothies, frozen drinks and ice cream at one touch.',
      hl: ['1400W motor', '2.1L jug', '3 Auto-iQ programs', 'Dishwasher-safe jug and blades'],
      how: 'Liquid first, then soft fruit, then frozen fruit and ice. Press Smoothie.',
      spec: [['Power', '1400W'], ['Capacity', '2.1L'], ['Warranty', '2 years']] },
    { id: 'nutribullet', br: 'NutriBullet', n: 'NutriBullet Pro 900W', c: ['smoothie'], p: 4299, w: 4999, r: 4.7, rc: 2250, sold: 6900, b: 'best', rv: 'gear',
      v: ['Colour', [['Champagne', 4299, 4999, 18], ['Matte Black', 4399, 4999, 10]]],
      d: 'Blend straight into the cup and walk out of the door. 900 watts breaks down seeds, stems and skins for Matt\'s morning green smoothie.',
      hl: ['900W motor', '2 x 900ml cups + to-go lids', 'Extractor blade', 'Push, twist, blend'],
      how: 'Fill below the max line, twist on the blade, press down to blend for 30-60 seconds.',
      spec: [['Power', '900W'], ['Cups', '2 x 900ml']] },
    /* ---------- Travel ---------- */
    { id: 'samsonite', br: 'Samsonite', n: 'Samsonite Cosmolite Spinner 55cm Carry-On', c: ['travel'], p: 21500, w: 24900, r: 4.8, rc: 690, sold: 900, b: '', rv: 'travel',
      v: ['Colour', [['Black', 21500, 24900, 6], ['Arctic Silver', 21500, 24900, 4]]],
      d: 'Curv shell that weighs almost nothing and survives everything. Cabin size, four double spinner wheels and a TSA lock: you skip the baggage belt.',
      hl: ['Ultra-light Curv material, 1.6kg', 'Cabin size 55 x 40 x 20 cm', '4 double spinner wheels', 'TSA lock, 10-year warranty'],
      how: 'Wipe the shell with a damp cloth; use the inner cross straps.',
      spec: [['Size', '55 x 40 x 20 cm'], ['Capacity', '36L'], ['Weight', '1.6kg'], ['Warranty', '10 years']] },
    { id: 'travel-pillow', br: 'Cabeau', n: 'Cabeau Evolution S3 Travel Pillow', c: ['travel'], p: 2450, w: 0, r: 4.6, rc: 1180, sold: 3900, b: '', rv: 'travel',
      v: ['Colour', [['Indigo', 2450, 0, 20], ['Jet Black', 2450, 0, 12]]],
      d: 'Memory foam with raised sides so your head does not drop. Clips to the seat, packs into its own case. Arrive at the retreat rested, not wrecked.',
      hl: ['Memory foam, raised sides', 'Seat strap keeps it in place', 'Compresses into a small case', 'Washable cover'],
      how: 'Clip it to your bag strap. Remove the cover to wash.',
      spec: [['Material', 'Memory foam, velour cover']] }
  ],
  bundles: [
    { id: 'starter-kit', n: 'PMA Starter Kit', items: ['blenderbottle', 'on-gold-whey', 'resistance-bands'], p: 8690, w: 9730, r: 4.9, rc: 412, sold: 2100, b: 'bundle', rv: 'supplements',
      d: 'Everything Matt tells a new member to start with: a BlenderBottle, Gold Standard Whey and a set of loop bands. One box, saving £17.' },
    { id: 'smoothie-kit', n: 'Matt\'s Morning Smoothie Kit', items: ['nutribullet', 'ag1-greens', 'vital-proteins-collagen'], p: 12490, w: 13849, r: 4.8, rc: 188, sold: 900, b: 'bundle', rv: 'supplements',
      d: 'The NutriBullet, AG1 and Vital Proteins collagen. Everything for Matt\'s morning smoothie.' },
    { id: 'retreat-kit', n: 'Retreat Ready Travel Kit', items: ['samsonite', 'travel-pillow', 'hydro-flask'], p: 24500, w: 26600, r: 4.7, rc: 96, sold: 400, b: 'bundle', rv: 'travel',
      d: 'Samsonite carry-on, Cabeau pillow and a Hydro Flask. Packed and ready for your first PMA retreat.' },
    { id: 'home-gym-kit', n: 'Home Gym Kit', items: ['rogue-kettlebell', 'lululemon-mat', 'speed-rope'], p: 10490, w: 11750, r: 4.8, rc: 163, sold: 720, b: 'bundle', rv: 'gear',
      d: 'A Rogue kettlebell, a speed rope and a lululemon mat. Matt\'s 20-minute home session needs nothing else.' },
    { id: 'mindset-kit', n: 'The PMA Reading List', items: ['atomic-habits', 'cant-hurt-me', 'moleskine'], p: 2450, w: 2830, r: 4.9, rc: 141, sold: 650, b: 'bundle', rv: 'mind',
      d: 'Atomic Habits, Can\'t Hurt Me and a Moleskine to write it all down. The first ten minutes of every day, sorted.' }
  ],
  /* lifestyle photo shown as the last gallery slide ("In use") */
  life: {"rogue-kettlebell":"img/fitness/kettlebell-swing.webp","iron-gym-bar":"img/fitness/pullup-sky.webp","bowflex-dumbbells":"img/fitness/dark-gym.webp","hydro-flask":"img/health/water-outdoor.webp","on-gold-whey":"img/health/gym-meal.webp","on-creatine":"img/fitness/deadlift-dark.webp","ag1-greens":"img/smoothies/green-kale.webp","nutribullet":"img/smoothies/green-pour.webp","ninja-blender":"img/smoothies/berry-cup.webp","lululemon-mat":"img/fitness/calisthenics-planche.webp","airpods-pro":"img/fitness/running-sunset.webp","apple-watch":"img/fitness/running-sunset.webp","moleskine":"img/business/whiteboard-planning.webp","atomic-habits":"img/business/late-night-work.webp","blenderbottle":"img/fitness/deadlift.webp","vital-proteins-collagen":"img/smoothies/bowl-breakfast.webp","smoothie-kit":"img/smoothies/green-sunlit.webp","home-gym-kit":"img/fitness/kettlebell-overhead.webp","starter-kit":"img/health/gym-meal.webp","trx":"img/fitness/calisthenics-bar.webp","c4-preworkout":"img/fitness/dark-gym.webp","owala-freesip":"img/health/water-sea.webp"},
  /* filled from the cut-outs in assets/img/shop: id -> path under assets/ */
  img: {"on-gold-whey": "img/shop/on-gold-whey.webp","myprotein-impact-whey": "img/shop/myprotein-impact-whey.webp","on-creatine": "img/shop/on-creatine.webp","ag1-greens": "img/shop/ag1-greens.webp","now-omega-3": "img/shop/now-omega-3.webp","opti-men": "img/shop/opti-men.webp","c4-preworkout": "img/shop/c4-preworkout.webp","vital-proteins-collagen": "img/shop/vital-proteins-collagen.webp","blenderbottle": "img/shop/blenderbottle.webp","hydro-flask": "img/shop/hydro-flask.webp","stanley-quencher": "img/shop/stanley-quencher.webp","owala-freesip": "img/shop/owala-freesip.webp","rogue-kettlebell": "img/shop/rogue-kettlebell.webp","bowflex-dumbbells": "img/shop/bowflex-dumbbells.webp","resistance-bands": "img/shop/resistance-bands.webp","lululemon-mat": "img/shop/lululemon-mat.webp","trx": "img/shop/trx.webp","iron-gym-bar": "img/shop/iron-gym-bar.webp","speed-rope": "img/shop/speed-rope.webp","theragun": "img/shop/theragun.webp","triggerpoint-grid": "img/shop/triggerpoint-grid.webp","apple-watch": "img/shop/apple-watch.webp","airpods-pro": "img/shop/airpods-pro.webp","powerbeats-pro": "img/shop/powerbeats-pro.webp","whoop": "img/shop/whoop.webp","nike-hoodie": "img/shop/nike-hoodie.webp","gymshark-tee": "img/shop/gymshark-tee.webp","ua-joggers": "img/shop/ua-joggers.webp","nike-metcon": "img/shop/nike-metcon.webp","nike-cap": "img/shop/nike-cap.webp","atomic-habits": "img/shop/atomic-habits.webp","seven-habits": "img/shop/seven-habits.webp","cant-hurt-me": "img/shop/cant-hurt-me.webp","5am-club": "img/shop/5am-club.webp","daily-stoic": "img/shop/daily-stoic.webp","moleskine": "img/shop/moleskine.webp","ninja-blender": "img/shop/ninja-blender.webp","nutribullet": "img/shop/nutribullet.webp","samsonite": "img/shop/samsonite.webp","travel-pillow": "img/shop/travel-pillow.webp"}
};
window.PMA_DATA = window.PMA_DATA || {};
/* Trips & retreats (section "trips"). Content per destination.
   photos: paths relative to assets/ (filled from assets/img/manifest.json, only files that exist).
   mood: a/b = scene colours, c = accent, script = local-language watermark on the destination page. */
window.PMA_DATA.trips = {
  filters: ['All', 'Culture', 'Beach', 'Adventure', 'City', 'Retreat'],
  features: [
    { k: 'hotel', t: 'Hand-picked hotels', d: '4 and 5-star stays we have tried ourselves.' },
    { k: 'breakfast', t: 'Breakfast every day', d: 'High-protein options, sorted before you land.' },
    { k: 'guide', t: 'Private tour guide', d: 'Licensed locals who know the back doors.' },
    { k: 'transfer', t: 'Airport transfers', d: 'Your name on a sign. No haggling, no waiting.' },
    { k: 'morning', t: 'PMA morning sessions', d: 'Sunrise training and a 20-minute mindset talk.' },
    { k: 'dinner', t: 'Group dinners', d: 'Long tables, good food, better chats.' },
    { k: 'support', t: '24/7 WhatsApp support', d: 'One number, a real person, any hour.' }
  ],
  steps: [
    { t: 'Choose', d: 'Group dates or private, your call.' },
    { t: 'Enquire', d: 'Two minutes. No payment.' },
    { t: 'We plan everything', d: 'One clear plan on WhatsApp.' },
    { t: 'You go', d: 'Bring a passport. We handle the rest.' }
  ],
  list: [
    {
      id: 'cairo', name: 'Cairo & Giza', country: 'Egypt', script: 'القاهرة', tags: ['Culture', 'Adventure'],
      tagline: 'Stand in front of 4,500 years of history.',
      nights: 4, priceFrom: 28500, rating: 4.9, reviewsCount: 212, badge: 'Few spots left', group: '8-14', season: 'Oct - Apr', flight: '5h from London',
      mood: { a: '#0b1026', b: '#c98a3a', c: '#f2c14e', word: 'Ancient' },
      highlights: ['Giza Pyramids at sunrise', 'Grand Egyptian Museum', 'Felucca on the Nile', 'Desert camp under the stars', 'Khan el-Khalili at night'],
      itinerary: [
        { t: 'Arrive, settle, Nile dinner', x: 'Private transfer to your hotel in Zamalek. Evening welcome dinner on the river with the group and a short PMA intro session.', m: 'Dinner' },
        { t: 'Giza Pyramids at sunrise', x: 'Gates at 6am before the crowds. Walk the plateau, inside the Great Pyramid, the Sphinx, then camel or horse ride to the panorama point. Afternoon at the Grand Egyptian Museum (GEM) with your Egyptologist.', m: 'Breakfast, Lunch' },
        { t: 'Saqqara and Dahshur', x: 'The Step Pyramid of Djoser, the Bent and Red Pyramids, almost no tourists. Lunch in a village garden. Evening free.', m: 'Breakfast, Lunch' },
        { t: 'Old Cairo and Khan el-Khalili', x: 'Coptic Cairo, Al-Azhar and the Citadel. Sunset felucca on the Nile, then the lanes of Khan el-Khalili and mint tea at El Fishawy.', m: 'Breakfast, Dinner' },
        { t: 'Desert camp and departure', x: 'Morning training session in the desert, 4x4 into the dunes, breakfast at camp. Transfer to the airport or your next stop.', m: 'Breakfast' }
      ],
      included: ['4 nights, 5-star Nile-view hotel', 'Daily breakfast + 3 lunches + 2 group dinners', 'Private Egyptologist guide', 'All entry tickets incl. Great Pyramid interior and GEM', 'Airport transfers and private A/C transport', 'Sunset felucca + desert 4x4 morning', 'PMA morning sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Egypt visa (if needed)', 'Tips for guides and drivers', 'Personal spending'],
      hotel: { name: 'The Zamalek Riverside', stars: 5, d: 'Nile-view rooms on Gezira Island, rooftop pool, a gym that opens at 5am.', perks: ['Nile view', 'Rooftop pool', '24h gym', 'Spa'] },
      departures: [{ d: '2027-01-15', spots: 3, add: 0 }, { d: '2027-02-12', spots: 7, add: 0 }, { d: '2027-03-19', spots: 9, add: 2500 }, { d: '2027-04-16', spots: 12, add: 0 }],
      single: 6500,
      reviews: [
        { n: 'Oliver K.', from: 'Margate', r: 5, t: 'Inside the Great Pyramid, then sunrise on the plateau before the crowds. Something else.' },
        { n: 'James W.', from: 'Manchester', r: 5, t: 'Our Egyptologist was a legend. Every detail handled, I just turned up. The desert morning session reset my head.' },
        { n: 'Sophie T.', from: 'Canterbury', r: 5, t: 'Felucca at sunset, then Khan el-Khalili at night. Unforgettable.' },
        { n: 'Daniel R.', from: 'Leeds', r: 4, t: 'Packed itinerary but never rushed. Would happily do the camp night twice.' }
      ],
      faq: [['Is Cairo safe for a group trip?', 'Yes. You are with a private guide and driver the whole time, and our team is on WhatsApp 24/7.'], ['What is the weather like?', 'October to April is 18-28°C in the day, cool at night in the desert. Bring a light jacket.'], ['Do I need to be fit?', 'You will walk 8-12k steps a day. Morning sessions are scaled to every level.']]
    },
    {
      id: 'malaysia', name: 'Kuala Lumpur & Langkawi', country: 'Malaysia', script: 'Selamat Datang', tags: ['City', 'Beach', 'Adventure'],
      tagline: 'Skyline mornings, rainforest afternoons, island evenings.',
      nights: 7, priceFrom: 89000, rating: 4.8, reviewsCount: 96, badge: '', group: '8-14', season: 'Dec - Apr', flight: '13h from London',
      mood: { a: '#062a2a', b: '#1f9e7a', c: '#ffd166', word: 'Electric' },
      highlights: ['Petronas Towers skybridge', 'Batu Caves at dawn', 'Langkawi Sky Bridge', 'Mangrove kayak', 'Island-hopping boat'],
      itinerary: [
        { t: 'Arrive in Kuala Lumpur', x: 'Transfer to the hotel in KLCC. Night walk to the Petronas Towers and the light show, welcome dinner at Jalan Alor.', m: 'Dinner' },
        { t: 'Batu Caves and the old city', x: '272 rainbow steps at dawn before the heat. Merdeka Square, Central Market and the best nasi lemak in town.', m: 'Breakfast, Lunch' },
        { t: 'Towers and rooftops', x: 'Petronas skybridge and observation deck, afternoon free, rooftop dinner looking at the towers.', m: 'Breakfast, Dinner' },
        { t: 'Fly to Langkawi', x: 'Short flight to the island. Beach resort check-in, sunset swim and a group reflection session on the sand.', m: 'Breakfast' },
        { t: 'Sky Bridge and rainforest', x: 'Cable car to the Langkawi Sky Bridge, waterfall hike at Telaga Tujuh.', m: 'Breakfast, Lunch' },
        { t: 'Mangroves and islands', x: 'Kayak the Kilim mangroves, eagle watching, island-hopping boat with a swim stop.', m: 'Breakfast, Lunch' },
        { t: 'Free day', x: 'Spa, beach or jet ski. Long group dinner on the beach.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Morning session, then transfer to the airport.', m: 'Breakfast' }
      ],
      included: ['7 nights: 3 in KL + 4 beach resort', 'Daily breakfast + 3 lunches + 3 group dinners', 'Private English-speaking guides', 'Domestic flight KL - Langkawi', 'All transfers and entry tickets', 'Kayak + island-hopping boat', 'PMA morning sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Travel insurance', 'Tips', 'Optional spa and jet ski'],
      hotel: { name: 'Tower Gardens KLCC + Andaman Sands Resort', stars: 5, d: 'Tower-view rooms in the city, then a beachfront resort with a rainforest backdrop.', perks: ['Infinity pool', 'Tower view', 'Beachfront', 'Gym'] },
      departures: [{ d: '2027-01-22', spots: 6, add: 0 }, { d: '2027-02-26', spots: 10, add: 0 }, { d: '2027-04-02', spots: 12, add: 4000 }],
      single: 14000,
      reviews: [
        { n: 'Ethan S.', from: 'Whitstable', r: 5, t: 'Two trips in one. City energy then island calm. The mangrove kayak was a highlight.' },
        { n: 'Liam P.', from: 'Bristol', r: 5, t: 'Batu Caves at dawn with the group, then nasi lemak. Perfect start.' },
        { n: 'Lucy M.', from: 'Ramsgate', r: 4, t: 'Hot and humid, but the team had cold water and a plan for everything.' }
      ],
      faq: [['Do I need a visa?', 'UK passports get 90 days visa-free. We send the entry checklist.'], ['Is it very hot?', '30-33°C and humid. We schedule hard walks early and keep afternoons light.'], ['Can I add Singapore?', 'Yes, we can add 2-3 nights in Singapore as a private extension.']]
    },
    {
      id: 'bali', name: 'Ubud & Uluwatu', country: 'Bali, Indonesia', script: 'Om Swastiastu', tags: ['Retreat', 'Beach', 'Culture'],
      tagline: 'Jungle, temples and ocean. A proper reset.',
      nights: 8, priceFrom: 115000, rating: 4.9, reviewsCount: 184, badge: 'Bestseller', group: '8-12', season: 'Apr - Oct', flight: '17h from London',
      mood: { a: '#0d2a14', b: '#7fb069', c: '#f4a259', word: 'Reset' },
      highlights: ['Mount Batur sunrise trek', 'Tegallalang rice terraces', 'Water temple blessing', 'Uluwatu cliff sunset', 'Daily yoga + breathwork'],
      itinerary: [
        { t: 'Arrive in Ubud', x: 'Transfer into the jungle. Villa check-in, welcome dinner, and the "why are you here" session.', m: 'Dinner' },
        { t: 'Rice terraces and swings', x: 'Tegallalang terraces at golden hour, coffee plantation, Balinese cooking class.', m: 'Breakfast, Lunch' },
        { t: 'Mount Batur sunrise', x: '2am start, 2-hour trek, sunrise above the clouds. Natural hot springs after. Proper earned breakfast.', m: 'Breakfast, Lunch' },
        { t: 'Water temple blessing', x: 'Tirta Empul purification ritual with a local priest, then a quiet afternoon and massage.', m: 'Breakfast' },
        { t: 'Move to Uluwatu', x: 'Cliff-top villas on the south coast. Uluwatu Temple at sunset and the Kecak fire dance.', m: 'Breakfast, Dinner' },
        { t: 'Ocean day', x: 'Beginner surf lesson or beach club, ice bath and breathwork session at sunset.', m: 'Breakfast' },
        { t: 'Nusa Penida', x: 'Fast boat to Kelingking Beach and Crystal Bay. Snorkel with manta rays (season permitting).', m: 'Breakfast, Lunch' },
        { t: 'Free + closing dinner', x: 'Your day. Closing ceremony and seafood dinner on Jimbaran beach.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Final sunrise session and transfer to the airport.', m: 'Breakfast' }
      ],
      included: ['8 nights in private-pool villas', 'Daily breakfast + 3 lunches + 3 group dinners', 'Private guides and drivers', 'Mount Batur trek + hot springs', 'Temple blessing and Kecak dance', 'Nusa Penida boat day', 'Daily yoga, breathwork and PMA sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Indonesia visa on arrival', 'Surf lesson (optional)', 'Tips and personal spending'],
      hotel: { name: 'Alas Hening Villas + Karang Cliff House', stars: 5, d: 'Jungle villas with private pools in Ubud, then cliff-top suites over the Indian Ocean.', perks: ['Private pool', 'Yoga shala', 'Ocean view', 'Spa'] },
      departures: [{ d: '2027-04-09', spots: 4, add: 0 }, { d: '2027-05-14', spots: 8, add: 0 }, { d: '2027-07-02', spots: 10, add: 6000 }, { d: '2027-09-10', spots: 12, add: 0 }],
      single: 18000,
      reviews: [
        { n: 'Adam F.', from: 'Kent', r: 5, t: 'I came burnt out and left clear. Sunrise on Batur with nine strangers who are now mates.' },
        { n: 'Tom H.', from: 'London', r: 5, t: 'The villas were unreal and the sessions were the opposite of cheesy. Real talk, real reset.' },
        { n: 'Michael E.', from: 'Maidstone', r: 5, t: 'Every detail sorted. I did not open my wallet except for souvenirs.' },
        { n: 'Chris D.', from: 'Glasgow', r: 4, t: 'Batur is tough at 2am, worth every step. Bring a head torch.' },
        { n: 'Sean N.', from: 'Broadstairs', r: 5, t: 'Best decision of my year. Booking again with my brother.' }
      ],
      faq: [['Is it a yoga retreat?', 'It is a men\'s reset with yoga and breathwork in it. No experience needed, no chanting required.'], ['How hard is Mount Batur?', 'About 2 hours up in the dark at a steady pace. Guides adjust to the slowest walker.'], ['When is the best time?', 'April to October is dry season. July and August are busiest.']]
    },
    {
      id: 'dubai', name: 'Dubai', country: 'UAE', script: 'دبي', tags: ['City', 'Adventure'],
      tagline: 'Big city, bigger ambition, and the desert.',
      nights: 5, priceFrom: 74000, rating: 4.7, reviewsCount: 143, badge: 'Weekend-friendly', group: '8-16', season: 'Nov - Mar', flight: '7h from London',
      mood: { a: '#0a1a2e', b: '#e0a458', c: '#5ee6ff', word: 'Ambition' },
      highlights: ['Burj Khalifa at sunset', 'Desert safari + dune bash', 'Business founders meetup', 'Dhow dinner in the Marina', 'Old Dubai souks'],
      itinerary: [
        { t: 'Arrive in Dubai', x: 'Transfer to Downtown. Fountain show and welcome dinner facing the Burj.', m: 'Dinner' },
        { t: 'Old and new Dubai', x: 'Al Fahidi, abra across the creek, gold and spice souks. Burj Khalifa level 148 at sunset.', m: 'Breakfast, Lunch' },
        { t: 'Founders day', x: 'Morning session on business mindset, meetup with Dubai-based founders, afternoon at the beach.', m: 'Breakfast, Lunch' },
        { t: 'Desert safari', x: 'Dune bashing, sandboarding, camel ride and a Bedouin camp dinner under the stars.', m: 'Breakfast, Dinner' },
        { t: 'Marina and free time', x: 'Free morning. Sunset dhow cruise and dinner in Dubai Marina.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Sunrise run on JBR beach, then the airport.', m: 'Breakfast' }
      ],
      included: ['5 nights, 5-star Downtown hotel', 'Daily breakfast + 2 lunches + 3 dinners', 'Private guide and transport', 'Burj Khalifa level 148 ticket', 'Desert safari with camp dinner', 'Dhow cruise dinner', 'Founders meetup + PMA sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Travel insurance', 'Tourism dirham fee', 'Tips and shopping'],
      hotel: { name: 'Fountain View Residences', stars: 5, d: 'Downtown suites with Burj views, a 25m pool and a gym worth waking up for.', perks: ['Burj view', 'Pool', 'Gym', 'Walk to Dubai Mall'] },
      departures: [{ d: '2027-01-08', spots: 5, add: 0 }, { d: '2027-02-05', spots: 9, add: 0 }, { d: '2027-03-05', spots: 12, add: 3000 }],
      single: 16000,
      reviews: [
        { n: 'Mark T.', from: 'London', r: 5, t: 'The founders meetup alone was worth the trip. Left with three real contacts.' },
        { n: 'Ryan C.', from: 'Birmingham', r: 4, t: 'Slick from start to finish. The desert camp dinner was the best night.' },
        { n: 'Alex G.', from: 'Folkestone', r: 5, t: 'Easy flight, huge experience. Perfect for a long weekend plus two days.' }
      ],
      faq: [['Can I extend my stay?', 'Yes, we add nights at the same hotel rate.'], ['Is the safari suitable for everyone?', 'There is a gentle option without dune bashing. Tell us in the notes.'], ['What do I wear?', 'Light clothes in the day, a layer at night. Shoulders covered in the old souks.']]
    },
    {
      id: 'maldives', name: 'Maldives', country: 'Maldives', script: 'Dhivehi Raajje', tags: ['Beach', 'Retreat'],
      tagline: 'Water so clear the world goes quiet.',
      nights: 5, priceFrom: 165000, rating: 5.0, reviewsCount: 61, badge: 'Most loved', group: '6-10', season: 'Nov - Apr', flight: '10h from London',
      mood: { a: '#00334d', b: '#2ec4b6', c: '#ffe66d', word: 'Still' },
      highlights: ['Overwater villas', 'Snorkel with turtles', 'Sandbank breakfast', 'Sunset dolphin cruise', 'Sunrise ocean workouts'],
      itinerary: [
        { t: 'Arrive by seaplane', x: 'Seaplane over the atolls to your island. Overwater villa check-in, sunset welcome drinks.', m: 'Dinner' },
        { t: 'House reef day', x: 'Sunrise workout on the jetty, guided snorkel with turtles and reef sharks on the house reef.', m: 'All meals' },
        { t: 'Sandbank breakfast', x: 'Boat to a private sandbank for breakfast in the middle of the ocean. Afternoon spa.', m: 'All meals' },
        { t: 'Dolphins and stillness', x: 'Morning journaling session, sunset dolphin cruise, dinner on the beach.', m: 'All meals' },
        { t: 'Free day', x: 'Diving, paddleboard or nothing at all. Closing dinner under the stars.', m: 'All meals' },
        { t: 'Departure', x: 'Seaplane back to Malé for your flight.', m: 'Breakfast' }
      ],
      included: ['5 nights, overwater villa', 'Full board (all meals)', 'Return seaplane transfers', 'Guided snorkel trips + gear', 'Sandbank breakfast + dolphin cruise', 'PMA sunrise sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Scuba diving (optional)', 'Spa treatments', 'Green tax and tips'],
      hotel: { name: 'Huvan Reef Island', stars: 5, d: 'Overwater villas with glass floors, steps straight into the lagoon.', perks: ['Overwater villa', 'Glass floor', 'Full board', 'House reef'] },
      departures: [{ d: '2027-02-18', spots: 2, add: 0 }, { d: '2027-03-25', spots: 6, add: 0 }, { d: '2027-04-22', spots: 8, add: 8000 }],
      single: 42000,
      reviews: [
        { n: 'Kieran B.', from: 'Ashford', r: 5, t: 'Turtles on the first snorkel. The sandbank breakfast felt like a film set.' },
        { n: 'Ben F.', from: 'Brighton', r: 5, t: 'Small group, big calm. I slept like I had not in years.' },
        { n: 'Thomas H.', from: 'Sevenoaks', r: 5, t: 'Expensive, yes, but nothing to pay once you are there. Worth it.' }
      ],
      faq: [['Is it only for couples?', 'Not at all. Our groups are men on a reset, and couples can book private dates.'], ['Can I bring my partner?', 'Yes, choose a double room and tell us in the notes.'], ['Can I scuba dive?', 'Yes, PADI dives can be added at the resort dive centre.']]
    },
    {
      id: 'morocco', name: 'Marrakech & the Sahara', country: 'Morocco', script: 'المغرب', tags: ['Culture', 'Adventure'],
      tagline: 'Red city, high mountains, a night in the dunes.',
      nights: 7, priceFrom: 82000, rating: 4.8, reviewsCount: 88, badge: '', group: '8-14', season: 'Mar - May, Sep - Nov', flight: '3.5h from London',
      mood: { a: '#3a0f0a', b: '#d1603d', c: '#f6c453', word: 'Wild' },
      highlights: ['Jemaa el-Fnaa at dusk', 'Atlas Mountains drive', 'Aït Benhaddou kasbah', 'Merzouga camel trek', 'Hammam ritual'],
      itinerary: [
        { t: 'Arrive in Marrakech', x: 'Riad check-in in the medina. Rooftop dinner and the square at dusk.', m: 'Dinner' },
        { t: 'Medina and gardens', x: 'Jardin Majorelle, Bahia Palace, the souks with your guide. Traditional hammam.', m: 'Breakfast, Lunch' },
        { t: 'Over the High Atlas', x: 'Drive the Tizi n\'Tichka pass to Aït Benhaddou. Night in a kasbah.', m: 'Breakfast, Dinner' },
        { t: 'Dades and Todra Gorges', x: 'Gorge hike, Berber lunch, on to the edge of the Sahara.', m: 'Breakfast, Lunch' },
        { t: 'Camel trek to camp', x: 'Sunset camel trek into the Erg Chebbi dunes. Fire, drums and stars.', m: 'Breakfast, Dinner' },
        { t: 'Sunrise in the Sahara', x: 'Dune climb for sunrise and a morning session. Return drive.', m: 'Breakfast, Lunch' },
        { t: 'Back to Marrakech', x: 'Free afternoon. Closing tagine dinner.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Transfer to the airport.', m: 'Breakfast' }
      ],
      included: ['7 nights: riad, kasbah, desert camp', 'Daily breakfast + 3 lunches + 4 dinners', 'Private guide and 4x4 transport', 'Camel trek + luxury desert camp', 'Hammam ritual', 'All entry tickets', 'PMA morning sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Morocco visa (if needed)', 'Tips', 'Personal shopping'],
      hotel: { name: 'Riad Dar Zellij + Erg Star Camp', stars: 5, d: 'A restored riad with a plunge pool, then private tents with real beds in the dunes.', perks: ['Rooftop', 'Plunge pool', 'Desert camp', 'Hammam'] },
      departures: [{ d: '2027-03-11', spots: 6, add: 0 }, { d: '2027-04-08', spots: 9, add: 0 }, { d: '2027-10-14', spots: 12, add: 0 }],
      single: 12500,
      reviews: [
        { n: 'Aaron Z.', from: 'Dover', r: 5, t: 'The night in the Sahara camp was the quietest my head has ever been.' },
        { n: 'Jack M.', from: 'Newcastle', r: 5, t: 'Long drives but the views made them fly. Our guide was class.' },
        { n: 'Hannah R.', from: 'Herne Bay', r: 4, t: 'Riad was beautiful. Bring warm clothes for the desert night.' }
      ],
      faq: [['How long are the drives?', 'The longest is about 6 hours with stops every 90 minutes.'], ['Is the desert camp comfortable?', 'Private tents with real beds, linen and en-suite bathrooms.'], ['Is it cold?', 'Days are warm, desert nights can drop to 5°C. We send a packing list.']]
    },
    {
      id: 'thailand', name: 'Bangkok, Chiang Mai & Krabi', country: 'Thailand', script: 'ประเทศไทย', tags: ['Beach', 'Retreat', 'Culture'],
      tagline: 'Temples, Muay Thai and limestone cliffs.',
      nights: 8, priceFrom: 92000, rating: 4.8, reviewsCount: 127, badge: '', group: '8-14', season: 'Nov - Mar', flight: '11.5h from London',
      mood: { a: '#2a0a1f', b: '#e76f51', c: '#ffd60a', word: 'Alive' },
      highlights: ['Muay Thai camp session', 'Grand Palace + Wat Arun', 'Elephant sanctuary', 'Phi Phi island boat', 'Railay sunset'],
      itinerary: [
        { t: 'Arrive in Bangkok', x: 'Riverside hotel, tuk-tuk night tour and street food in Chinatown.', m: 'Dinner' },
        { t: 'Temples and river', x: 'Grand Palace, Wat Pho, Wat Arun by long-tail boat.', m: 'Breakfast, Lunch' },
        { t: 'Fly to Chiang Mai', x: 'Old city temples, night bazaar, khao soi lunch.', m: 'Breakfast, Lunch' },
        { t: 'Muay Thai and mountains', x: 'Morning Muay Thai session at a real camp, Doi Suthep temple at sunset.', m: 'Breakfast, Dinner' },
        { t: 'Elephant sanctuary', x: 'Ethical sanctuary day: feed, walk and bathe with rescued elephants.', m: 'Breakfast, Lunch' },
        { t: 'Fly to Krabi', x: 'Beach resort at Ao Nang. Sunset at Railay.', m: 'Breakfast' },
        { t: 'Phi Phi islands', x: 'Speedboat to Maya Bay, snorkelling, lunch on the beach.', m: 'Breakfast, Lunch' },
        { t: 'Free + closing dinner', x: 'Rock climbing, massage or a hammock. Closing dinner on the beach.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Transfer to Krabi airport.', m: 'Breakfast' }
      ],
      included: ['8 nights across 3 cities', 'Daily breakfast + 4 lunches + 3 dinners', 'Private guides in every city', '2 domestic flights', 'Muay Thai session + sanctuary day', 'Phi Phi speedboat', 'PMA morning sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Thailand visa (if needed)', 'Tips', 'Optional climbing'],
      hotel: { name: 'Chao Phraya House + Lanna Garden + Andaman Cliffs', stars: 4, d: 'Three boutique stays: river views, a teak-wood garden hotel, then cliffs and sea.', perks: ['River view', 'Pool', 'Beach access', 'Spa'] },
      departures: [{ d: '2027-01-29', spots: 5, add: 0 }, { d: '2027-02-19', spots: 11, add: 0 }, { d: '2027-11-12', spots: 12, add: 0 }],
      single: 13500,
      reviews: [
        { n: 'Max L.', from: 'Deal', r: 5, t: 'Muay Thai at 7am then temples. Felt like a different man by day four.' },
        { n: 'Sam B.', from: 'Cardiff', r: 5, t: 'Three cities, zero stress. The sanctuary day was emotional in the best way.' },
        { n: 'Zach W.', from: 'Faversham', r: 4, t: 'Packed but brilliant. Krabi sunsets are no joke.' }
      ],
      faq: [['Is Muay Thai suitable for beginners?', 'Yes, the coaches scale it. You will sweat, you will not get hurt.'], ['Is the elephant sanctuary ethical?', 'Yes. No riding, no shows. Rescued animals only.'], ['Can I skip a city?', 'Private dates can be tailored. Group dates follow the plan.']]
    },
    {
      id: 'japan', name: 'Tokyo & Kyoto', country: 'Japan', script: '日本', tags: ['Culture', 'City'],
      tagline: 'Discipline, craft and calm.',
      nights: 9, priceFrom: 185000, rating: 4.9, reviewsCount: 54, badge: 'New', group: '8-12', season: 'Mar - May, Oct - Nov', flight: '14h from London',
      mood: { a: '#14070d', b: '#c0392b', c: '#ffb7c5', word: 'Discipline' },
      highlights: ['Shibuya and Shinjuku nights', 'Bullet train to Kyoto', 'Fushimi Inari at dawn', 'Ryokan + onsen night', 'Zen meditation in a temple'],
      itinerary: [
        { t: 'Arrive in Tokyo', x: 'Transfer to Shinjuku. Izakaya welcome dinner.', m: 'Dinner' },
        { t: 'Old Tokyo', x: 'Senso-ji at dawn, Asakusa, Ueno and a sumo morning practice (season permitting).', m: 'Breakfast, Lunch' },
        { t: 'New Tokyo', x: 'Meiji Shrine, Harajuku, Shibuya Crossing and the Shibuya Sky deck at sunset.', m: 'Breakfast' },
        { t: 'Mount Fuji day', x: 'Lake Kawaguchi, Chureito Pagoda and Fuji views.', m: 'Breakfast, Lunch' },
        { t: 'Bullet train to Kyoto', x: 'Shinkansen at 285km/h. Gion walk at dusk.', m: 'Breakfast, Dinner' },
        { t: 'Fushimi Inari and Zen', x: 'The torii gates at dawn, then zazen meditation with a monk.', m: 'Breakfast, Lunch' },
        { t: 'Arashiyama', x: 'Bamboo grove, Tenryu-ji, then a night at a ryokan with onsen and kaiseki dinner.', m: 'Breakfast, Dinner' },
        { t: 'Nara', x: 'Todai-ji and the deer park. Free evening in Kyoto.', m: 'Breakfast' },
        { t: 'Osaka and closing', x: 'Osaka Castle, Dotonbori street food, closing dinner.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Transfer to Kansai airport.', m: 'Breakfast' }
      ],
      included: ['9 nights incl. 1 ryokan night', 'Daily breakfast + 3 lunches + 5 dinners', 'Private guides in every city', '7-day JR rail pass', 'Mount Fuji day trip', 'Zen meditation + onsen', 'PMA morning sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Travel insurance', 'Tips (not expected in Japan)', 'Personal shopping'],
      hotel: { name: 'Shinjuku Kaze Hotel + Ryokan Yamazato', stars: 5, d: 'A skyline hotel in Tokyo, then a traditional ryokan with tatami rooms and a private onsen.', perks: ['City view', 'Onsen', 'Kaiseki dinner', 'Gym'] },
      departures: [{ d: '2027-03-26', spots: 4, add: 12000 }, { d: '2027-05-07', spots: 9, add: 0 }, { d: '2027-10-29', spots: 12, add: 6000 }],
      single: 32000,
      reviews: [
        { n: 'Harvey Y.', from: 'Tunbridge Wells', r: 5, t: 'The zazen session with a monk changed how I start my mornings.' },
        { n: 'Oliver J.', from: 'London', r: 5, t: 'Organised like a Swiss watch. Fushimi Inari at dawn, empty. Unreal.' },
        { n: 'Adam S.', from: 'Rochester', r: 5, t: 'Ryokan night and kaiseki dinner. I want to live in Kyoto now.' }
      ],
      faq: [['Is Japan expensive on the ground?', 'Most meals and all transport are included, so spending money is low.'], ['How much walking?', 'Expect 15-20k steps a day. Comfortable shoes are a must.'], ['Do I need a visa?', 'UK passports need no visa for short stays. We send the checklist.']]
    },
    {
      id: 'italy', name: 'Rome, Florence & Amalfi', country: 'Italy', script: 'Italia', tags: ['Culture', 'City'],
      tagline: 'Old stones, slow lunches, cliffs over blue water.',
      nights: 8, priceFrom: 145000, rating: 4.8, reviewsCount: 79, badge: '', group: '8-14', season: 'Apr - Jun, Sep - Oct', flight: '2.5h from London',
      mood: { a: '#1e1510', b: '#c97b4a', c: '#8bd3c7', word: 'Timeless' },
      highlights: ['Colosseum underground', 'Vatican early entry', 'Florence + the Duomo', 'Tuscany wine-free food tour', 'Amalfi boat day'],
      itinerary: [
        { t: 'Arrive in Rome', x: 'Hotel near Piazza Navona. Evening passeggiata and dinner in Trastevere.', m: 'Dinner' },
        { t: 'Ancient Rome', x: 'Colosseum underground and arena floor, the Forum, Palatine Hill.', m: 'Breakfast, Lunch' },
        { t: 'Vatican early entry', x: 'Sistine Chapel before the crowds, St Peter\'s dome climb. Pasta class in the evening.', m: 'Breakfast, Dinner' },
        { t: 'Train to Florence', x: 'High-speed train. Duomo, Ponte Vecchio and Piazzale Michelangelo at sunset.', m: 'Breakfast' },
        { t: 'Tuscany day', x: 'San Gimignano and Siena, farm lunch with olive oil tasting.', m: 'Breakfast, Lunch' },
        { t: 'To the Amalfi Coast', x: 'Train and private transfer to Positano. Sunset aperitivo (alcohol-free options).', m: 'Breakfast, Dinner' },
        { t: 'Amalfi boat day', x: 'Private boat to Amalfi and Capri\'s grottoes, swim stops.', m: 'Breakfast, Lunch' },
        { t: 'Path of the Gods', x: 'Morning hike above the sea, free afternoon, closing dinner.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Transfer to Naples airport.', m: 'Breakfast' }
      ],
      included: ['8 nights in Rome, Florence, Positano', 'Daily breakfast + 3 lunches + 4 dinners', 'Private guides in every city', 'High-speed trains + private transfers', 'Colosseum underground + Vatican early entry', 'Amalfi private boat', 'PMA morning sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'EU entry fee (ETIAS)', 'City tourist taxes', 'Tips'],
      hotel: { name: 'Palazzo Navona Suites + Villa Positano Alta', stars: 4, d: 'A frescoed palazzo in Rome and cliffside rooms with sea views in Positano.', perks: ['Historic centre', 'Sea view', 'Terrace', 'Breakfast'] },
      departures: [{ d: '2027-04-23', spots: 7, add: 0 }, { d: '2027-05-21', spots: 10, add: 5000 }, { d: '2027-09-24', spots: 12, add: 0 }],
      single: 24000,
      reviews: [
        { n: 'Samuel O.', from: 'Chatham', r: 5, t: 'Colosseum underground with no crowds. History nerd heaven.' },
        { n: 'George K.', from: 'Oxford', r: 5, t: 'The Path of the Gods hike was a highlight. So was every lunch.' },
        { n: 'Megan F.', from: 'Sandwich', r: 4, t: 'Lots of walking, perfect pace. Halal and alcohol-free options sorted.' }
      ],
      faq: [['Do I need a visa?', 'UK passports need no visa for short stays, just the new EU entry check.'], ['Are halal meals available?', 'Yes, we arrange halal and alcohol-free options at every group meal.'], ['Is it suitable in summer?', 'July and August are hot and busy, so our dates avoid them.']]
    },
    {
      id: 'turkey', name: 'Istanbul & Cappadocia', country: 'Türkiye', script: 'Türkiye', tags: ['Culture', 'Adventure', 'City'],
      tagline: 'Two continents and a sky full of balloons.',
      nights: 6, priceFrom: 68000, rating: 4.9, reviewsCount: 158, badge: 'Few spots left', group: '8-16', season: 'Apr - Jun, Sep - Nov', flight: '4h from London',
      mood: { a: '#1a0f2e', b: '#e07a5f', c: '#81b29a', word: 'Rise' },
      highlights: ['Hot air balloon at sunrise', 'Hagia Sophia + Blue Mosque', 'Bosphorus cruise', 'Cave hotel night', 'Turkish breakfast feast'],
      itinerary: [
        { t: 'Arrive in Istanbul', x: 'Hotel in Sultanahmet. Welcome dinner with Bosphorus views.', m: 'Dinner' },
        { t: 'Old city', x: 'Hagia Sophia, Blue Mosque, Basilica Cistern, Grand Bazaar.', m: 'Breakfast, Lunch' },
        { t: 'Bosphorus and Asia side', x: 'Private Bosphorus cruise, lunch in Kadıköy, sunset at Galata.', m: 'Breakfast, Lunch' },
        { t: 'Fly to Cappadocia', x: 'Cave hotel check-in, Göreme open-air museum, sunset at Love Valley.', m: 'Breakfast, Dinner' },
        { t: 'Balloons at sunrise', x: 'Hot air balloon flight at dawn, then the famous Turkish breakfast. Underground city in the afternoon.', m: 'Breakfast, Lunch' },
        { t: 'Valleys and pottery', x: 'Rose Valley hike, Avanos pottery workshop, closing dinner.', m: 'Breakfast, Dinner' },
        { t: 'Departure', x: 'Transfer to Kayseri airport.', m: 'Breakfast' }
      ],
      included: ['6 nights incl. 3 in a cave hotel', 'Daily breakfast + 3 lunches + 3 dinners', 'Private guides', 'Domestic flight Istanbul - Cappadocia', 'Hot air balloon flight', 'Private Bosphorus cruise', 'PMA morning sessions', '24/7 WhatsApp support'],
      excluded: ['International flights', 'Türkiye e-visa (if needed)', 'Tips', 'Personal shopping'],
      hotel: { name: 'Sultanahmet Garden + Göreme Stone Caves', stars: 5, d: 'A garden hotel by the Blue Mosque, then real cave suites carved into the rock.', perks: ['Cave suite', 'Terrace', 'Balloon view', 'Hammam'] },
      departures: [{ d: '2027-04-01', spots: 2, add: 0 }, { d: '2027-05-06', spots: 8, add: 2000 }, { d: '2027-09-16', spots: 12, add: 0 }],
      single: 11000,
      reviews: [
        { n: 'Isaac D.', from: 'Margate', r: 5, t: 'Hundreds of balloons around us at sunrise. I still have the photo as my wallpaper.' },
        { n: 'Harry L.', from: 'Liverpool', r: 5, t: 'Istanbul food alone is worth it. The cave hotel was something else.' },
        { n: 'Callum A.', from: 'Canterbury', r: 5, t: 'Four-hour flight, a whole different world. Perfect first PMA trip.' },
        { n: 'Matt S.', from: 'Kent', r: 4, t: 'Balloon got delayed a day by wind, the team re-planned in minutes.' }
      ],
      faq: [['What if the balloon is cancelled?', 'Flights depend on wind. We schedule two possible mornings so you do not miss it.'], ['Do I need a visa?', 'UK passports need no visa for up to 90 days. We send the checklist.'], ['Is it good for a first trip?', 'Yes, it is our most popular first PMA trip: short flight, huge variety.']]
    }
  ],
  photos: {}, /* id -> [paths], filled below from the manifest */
  features_photos: {}
};
/* GENERATED photos (do not edit by hand) */
window.PMA_DATA.trips.photos = {"cairo":["img/trips/cairo/landmark.webp","img/trips/cairo/city.webp","img/trips/cairo/market.webp","img/trips/cairo/food.webp","img/trips/cairo/hotel.webp"],"malaysia":["img/trips/malaysia/landmark.webp","img/trips/malaysia/city.webp","img/trips/malaysia/beach.webp","img/trips/malaysia/food.webp","img/trips/malaysia/hotel.webp"],"bali":["img/trips/bali/landmark.webp","img/trips/bali/city.webp","img/trips/bali/food.webp","img/trips/bali/hotel.webp"],"dubai":["img/trips/dubai/landmark.webp","img/trips/dubai/city.webp","img/trips/dubai/food.webp","img/trips/dubai/hotel.webp","img/trip_features/desert-safari.webp"],"maldives":["img/trips/maldives/landmark.webp","img/trips/maldives/city.webp","img/trips/maldives/food.webp","img/trips/maldives/hotel.webp","img/trip_features/yacht.webp"],"morocco":["img/trips/morocco/landmark.webp","img/trips/morocco/city.webp","img/trips/morocco/food.webp","img/trips/morocco/hotel.webp","img/trip_features/desert-safari.webp"],"thailand":["img/trips/thailand/landmark.webp","img/trips/thailand/city.webp","img/trips/thailand/food.webp","img/trips/thailand/hotel.webp"],"japan":["img/trips/japan/landmark.webp","img/trips/japan/city.webp","img/trips/japan/food.webp","img/trips/japan/hotel.webp"],"italy":["img/trips/italy/landmark.webp","img/trips/italy/city.webp","img/trips/italy/food.webp","img/trips/italy/hotel.webp","img/trips/italy/ravello.webp","img/trip_features/yacht.webp"],"turkey":["img/trips/turkey/landmark.webp","img/trips/turkey/city.webp","img/trips/turkey/food.webp","img/trips/turkey/hotel.webp"]};
window.PMA_DATA.trips.features_photos = {"hotel":"img/trip_features/hotel-room.webp","breakfast":"img/trip_features/breakfast.webp","guide":"img/trip_features/tour-guide.webp","transfer":"img/trip_features/airport-transfer.webp"};
window.PMA_DATA.trips.pop = {"cairo":{"ox":49.1,"oy":48.4,"top":5.8,"ft":20.8},"malaysia":{"ox":49.9,"oy":99.9,"top":8.6,"ft":23.6},"bali":{"ox":50.1,"oy":76.1,"top":2.9,"ft":17.9},"dubai":{"ox":48.8,"oy":99.9,"top":3.0,"ft":18.0},"maldives":{"ox":49.1,"oy":86.1,"top":16.2,"ft":31.2},"morocco":{"ox":49.9,"oy":88.4,"top":2.6,"ft":17.6},"thailand":{"ox":49.9,"oy":78.2,"top":3.0,"ft":18.0},"japan":{"ox":50.0,"oy":98.0,"top":3.0,"ft":18.0},"italy":{"ox":49.9,"oy":79.5,"top":3.0,"ft":18.0},"turkey":{"ox":50.1,"oy":67.6,"top":3.1,"ft":18.1}};
/* END GENERATED */
