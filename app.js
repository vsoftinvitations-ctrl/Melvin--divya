/* ===== Central wedding data — edit here only ===== */
const W = {
  groom: "Melvin",
  bride: "Divya",
  groomFirst: "Melvin",
  brideFirst: "Divya",
  groomFull: "Melvin Jacob Cherian",
  brideFull: "Divya Mariya Thomas",
  monogram: "M • D",
  footMono: "M & D",
  short: "Melvin & Divya",
  date: {
    full: "Saturday, 30 January 2027",
    day: "Saturday",
    num: "30",
    month: "January 2027",
    dots: "30 • 01 • 2027",
    dotted: "30.01.2027",
    isoDate: "2027-01-30",
    isoTime: "10:30:00",
    timeZone: "Asia/Kolkata"
  },
  time: "10:30 AM",
  engagement: {
    label: "Engagement",
    date: "21 January 2027",
    day: "Thursday",
    time: "11:30 AM",
    venue: "MDM Jubilee Hall",
    address: "Thirumoolapuram, Thiruvalla",
    map: "https://www.google.com/maps/search/?api=1&query=MDM+Jubilee+Hall+Thirumoolapuram+Thiruvalla"
  },
  wedding: {
    label: "Holy Matrimony",
    date: "30 January 2027",
    day: "Saturday",
    time: "10:30 AM",
    venue: "Vijaya International Convention Centre",
    address: "Ezhinjillam, Thiruvalla",
    map: "https://www.google.com/maps/search/?api=1&query=Vijaya+International+Convention+Centre+Ezhinjillam+Thiruvalla"
  },
  tagline: "A celebration of love, family & togetherness",
  verse: {
    text: "This is the LORD's doing; and it is marvellous in our eyes.",
    ref: "Psalms 118:23"
  },
  quotes: [
    "This is the LORD's doing; and it is marvellous in our eyes.",
    "Our love began as a story, and today we make a promise to turn it into forever."
  ],
  invite: 'We cordially request your esteemed presence and prayers on the blessed occasion of the Holy Matrimony of <span style="white-space:nowrap">Melvin &amp; Divya.</span>',
  families: [
    {
      title: "The Groom",
      names: "Melvin Jacob Cherian",
      lines: ["S/o Mr. Saji M. Jacob &amp; Mrs. Mariamma Verghis", "Mozhacherry House", "Muttar, Alleppey"]
    },
    {
      title: "The Bride",
      names: "Divya Mariya Thomas",
      lines: ["D/o Mr. Thomas Varghese &amp; Mrs. Sunu Thomas", "Muthuthottathil House", "Bethany Road, Thiruvalla"]
    }
  ],
  complimentsTitle: "Sharing Happiness",
  compliments: ["Noel Varghese Jacob"],
  wishes: [
    {
      role: "Bride's Sister",
      author: "DIYA ELSA THOMAS",
      paragraphs: [
        "“To my little princess and her Prince",
        "you’ll always be my little girl and a forever piece of my heart. Watching you begin this beautiful journey fills me with joy. May you both grow together in love, friendship, happiness and God’s abundant grace.",
        "Melvin, I’m so happy to be gaining a little brother in you. You’ve already found a special place in our family and in our hearts.”"
      ],
      signoff: "Love you both always"
    },
    {
      role: "Groom's Brother",
      author: "NOEL V JACOB",
      paragraphs: [
        "“To my brother and his forever person<br>may your life together be filled with the same love and warmth you bring to all of us. Thank you, chechi, for making him smile the way you do. I am so happy for you both, always.”"
      ]
    }
  ],
  contacts: ["+91 94963 49999", "+91 94969 98888"],
  rsvp: {
    whatsapp: "919496998888"
  }
};
const PHOTOS = { hero: "hero-couple.png" };
/* ===== Render ===== */
const orn = '<svg class="orn r" viewBox="0 0 150 18" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 9h55M95 9h55"/><circle cx="75" cy="9" r="4"/><circle cx="65" cy="9" r="2.5"/><circle cx="85" cy="9" r="2.5"/></svg>';
const pin = '<svg class="pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>';
const D = W.date;
document.getElementById('app').innerHTML = `
<section id="hero">
  <div class="hero-shadow-bg" aria-hidden="true"></div>
  <h1 class="names"><span class="seq" style="--i:1;display:block">${W.groomFirst}</span><span class="amp seq" style="--i:2">&amp;</span><span class="seq" style="--i:3;display:block">${W.brideFirst}</span></h1>
  <div class="hero-bottom">
<div class="date seq" style="--i:4">${D.num} ${D.month}</div>
<div class="day seq" style="--i:5">${D.day}</div>
<p class="tag seq" style="--i:6">${W.tagline}</p>
<a class="btn seq" style="--i:7" href="#intro">Open Invitation</a>
  </div>
</section>

<section id="intro">
  <div class="cover r">
<img class="cover-slide active" src="${PHOTOS.hero}" alt="${W.short}" width="736" height="1101" decoding="async" fetchpriority="high">
  </div>
  <div class="wrap">
<p class="label r">Together with their families</p>
<h2 class="intro-names r" aria-label="${W.groomFull} & ${W.brideFull}">
  <div class="script-line script-groom">
    <span class="script-text">${W.groom}</span>
    <span class="calligraphy-spark" aria-hidden="true"></span>
  </div>
  <div class="script-line script-amp" aria-hidden="true">
    <span class="amp">&amp;</span>
  </div>
  <div class="script-line script-bride">
    <span class="script-text">${W.bride}</span>
    <span class="calligraphy-spark" aria-hidden="true"></span>
  </div>
  <div class="flourish-wrap" aria-hidden="true">
    <svg class="calligraphy-flourish" viewBox="0 0 280 26" fill="none" preserveAspectRatio="none">
      <path class="flourish-path" d="M14,14 C65,4 105,6 140,16 C175,24 215,10 266,8" stroke="url(#goldFlourishGrad)" stroke-width="2.2" stroke-linecap="round" />
      <defs>
        <linearGradient id="goldFlourishGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(220, 201, 160, 0.2)" />
          <stop offset="35%" stop-color="rgba(220, 201, 160, 0.95)" />
          <stop offset="70%" stop-color="rgba(184, 152, 90, 0.95)" />
          <stop offset="100%" stop-color="rgba(220, 201, 160, 0.2)" />
        </linearGradient>
      </defs>
    </svg>
  </div>
</h2>
<p class="couple-full r">
  <span>${W.groomFull}</span>
  <span class="couple-dot" aria-hidden="true">&middot;</span>
  <span>${W.brideFull}</span>
</p>
${orn}
<div class="quote-wrap r" style="max-width:520px;margin:28px auto 0;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center">
  <p class="quote" style="margin:0 auto;text-align:center;font-style:italic">“${W.verse.text}”</p>
  <span style="display:block;margin:10px auto 0;font-size:0.85rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--gold-soft);font-family:var(--sans);font-weight:500;text-align:center">&mdash; ${W.verse.ref}</span>
</div>
  </div>
</section>

<section class="sec-burgundy sec-dark"><div class="wrap">
  <p class="label r">The Wedding Day</p>
  <div class="daynum r">${D.num}</div>
  <div class="month r">${D.month.toUpperCase()}</div>
  <div class="day r" style="margin-top:10px">${D.day}</div>
  <div class="rule line-x r"></div>
  <div class="time r">${W.time}</div>
  <div class="countdown r" aria-label="Countdown to wedding day">
<div class="cd-item">
  <span class="cd-num" id="cd-days">00</span>
  <span class="cd-lbl">Days</span>
</div>
<div class="cd-sep" aria-hidden="true">:</div>
<div class="cd-item">
  <span class="cd-num" id="cd-hours">00</span>
  <span class="cd-lbl">Hours</span>
</div>
<div class="cd-sep" aria-hidden="true">:</div>
<div class="cd-item">
  <span class="cd-num" id="cd-mins">00</span>
  <span class="cd-lbl">Mins</span>
</div>
<div class="cd-sep" aria-hidden="true">:</div>
<div class="cd-item">
  <span class="cd-num" id="cd-secs">00</span>
  <span class="cd-lbl">Secs</span>
</div>
  </div>
</div></section>

<section class="sec-champagne"><div class="wrap" style="max-width:900px">
  <p class="label r">Celebrations &amp; Venues</p>
  <div class="events">
${eventCard(W.wedding)}
${eventCard(W.engagement)}
  </div>
</div></section>

<section class="sec-wine sec-dark"><div class="wrap">
  ${orn}
  <p class="label r">Invitation</p>
  <p class="body r">${W.invite}</p>
  ${orn}
</div></section>

<section class="sec-blush"><div class="wrap" style="max-width:900px">
  <p class="label r">Happy Couple</p>
  <div class="fam">
${W.families[0] ? fam(W.families[0]) : ''}
<div class="sep line-x"></div>
${fam(W.families[1])}
  </div>
</div></section>

<section class="sec-crimson sec-dark"><div class="wrap">
  <div class="rule line-x r" style="margin-top:0"></div>
  <p class="quote r">“${W.quotes[1]}”</p>
  <div class="rule line-x r"></div>
</div></section>

<section class="sec-blush"><div class="wrap" style="max-width:900px">
  <p class="label r">Heartfelt Wishes</p>
  <div class="wishes-grid">
${W.wishes.map(w => `
    <article class="wish-card r">
      <div>
        <p class="wish-role">${w.role}</p>
        <blockquote class="wish-body">${w.paragraphs.map(p => `<p>${p}</p>`).join('')}</blockquote>
        ${w.signoff ? `<p class="wish-signoff">${w.signoff}</p>` : ''}
      </div>
      <div class="wish-foot">
        <div class="wish-rule" aria-hidden="true"></div>
        <p class="wish-author">${w.author}</p>
      </div>
    </article>`).join('')}
  </div>
</div></section>

<section class="sec-ivory"><div class="wrap">
  <p class="label r">${W.complimentsTitle || 'Sharing Happiness'}</p>
  <div class="comp r">${W.compliments.map(n => `<span>${n}</span>`).join('')}</div>
</div></section>

<section class="sec-ivory"><div class="wrap">
  <p class="label r">Contact</p>
  <div class="contact-list r">${W.contacts.map(num => `<a class="contact-link" href="tel:${num.replace(/\s+/g, '')}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>${num}</span></a>`).join('')}</div>
</div></section>

<section id="rsvp" class="sec-rose-mist"><div class="wrap">
  <div class="rsvp-head r">
<p class="label" id="rsvp-heading">RSVP</p>
<h2 class="rsvp-title">Will You Join Us?</h2>
  </div>
  <div class="rsvp-card r">
<p class="rsvp-intro">Join us as we begin our new journey together - your presence will mean the world to us.</p>
<div class="rsvp-divider" aria-hidden="true"></div>
<form id="rsvp-form" aria-labelledby="rsvp-heading" novalidate>
  <div class="rsvp-field">
    <label class="rsvp-label" for="rsvp-name">Your Name <span class="rsvp-req" aria-hidden="true">*</span></label>
    <input class="rsvp-input" type="text" id="rsvp-name" name="name" autocomplete="name" required minlength="2" maxlength="80" placeholder="Enter your name" data-error="rsvp-name-error" enterkeyhint="next">
    <div id="rsvp-name-error" class="rsvp-error">Error: Please enter your name (at least 2 characters).</div>
  </div>

  <fieldset class="rsvp-fieldset">
    <legend class="rsvp-label">Attendance</legend>
    <div class="rsvp-pills">
      <label class="rsvp-pill">
        <input type="radio" name="attending" value="yes" checked>
        <span>Joyfully Accepts</span>
      </label>
      <label class="rsvp-pill">
        <input type="radio" name="attending" value="no">
        <span>Unable to Attend</span>
      </label>
    </div>
  </fieldset>

  <div class="rsvp-attending-only" id="rsvp-attending-fields">
    <div class="rsvp-field">
      <label class="rsvp-label" for="rsvp-guests">Number of Guests</label>
      <select class="rsvp-select" id="rsvp-guests" name="guests">
        <option value="1">1 Guest</option>
        <option value="2" selected>2 Guests</option>
        <option value="3">3 Guests</option>
        <option value="4">4 Guests</option>
        <option value="5+">5+ Guests</option>
      </select>
    </div>
  </div>

  <div class="rsvp-field" style="margin-block-end:0">
    <label class="rsvp-label" for="rsvp-note">Wishes (Optional)</label>
    <div class="wish-wrap" id="wish-wrap">
      <textarea class="rsvp-textarea rsvp-wish-input" id="rsvp-note" name="note" maxlength="300" placeholder="Write or choose a wish..." enterkeyhint="send"></textarea>
      <button type="button" class="wish-toggle" id="wish-toggle" aria-expanded="false" aria-controls="wish-menu" aria-label="Choose a wish suggestion">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      <div class="wish-menu" id="wish-menu" hidden>
        <button type="button" class="wish-option">Wishing Melvin &amp; Divya a lifetime of love, joy, and God's richest blessings!</button>
        <button type="button" class="wish-option">Congratulations! May your life together be filled with grace and endless happiness.</button>
        <button type="button" class="wish-option">Heartfelt prayers and warm wishes as you begin your forever together!</button>
        <button type="button" class="wish-option">So happy to celebrate this blessed day with you both!</button>
      </div>
    </div>
  </div>

  <div class="rsvp-actions">
    <button type="submit" class="btn rsvp-submit">Send RSVP via WhatsApp</button>
  </div>
  <div id="rsvp-status" class="rsvp-status" role="status" aria-live="polite"></div>
</form>
  </div>
</div></section>`;
function eventCard(ev) {
  return `<article class="ev-card r">
  <p class="label">${ev.label}</p>
  <div class="ev-date">${ev.date}</div>
  <div class="ev-meta">${ev.day} &bull; ${ev.time}</div>
  <div class="rule line-x" style="margin:22px auto"></div>
  ${pin}
  <h2 class="ev-venue">${ev.venue}</h2>
  <p class="small" style="margin-top:8px;font-size:.98rem">${ev.address}</p>
  ${ev.map ? `<div style="margin-top:auto;padding-top:22px"><a class="btn" href="${ev.map}" target="_blank" rel="noopener noreferrer" aria-label="View on Map — ${ev.venue}" style="display:inline-flex;align-items:center;gap:8px;padding:12px 26px;font-size:0.8rem;letter-spacing:0.14em">View on Map</a></div>` : ''}
</article>`;
}
function fam(f) {
  return `<div class="r">
  <p class="label">${f.title}</p>
  <h2>${f.names}</h2>
  <p>${f.lines.join('<br>')}</p>
</div>`;
}
const fmonoEl = document.getElementById('fmono');
if (fmonoEl) {
  fmonoEl.innerHTML = `<span>${W.groom[0]}</span><span class="foot-amp">&amp;</span><span>${W.bride[0]}</span>`;
  fmonoEl.setAttribute('aria-label', W.short);
}
const fnamesEl = document.getElementById('fnames');
if (fnamesEl) fnamesEl.textContent = W.short;
const fdateEl = document.getElementById('fdate');
if (fdateEl) fdateEl.textContent = `${D.num} ${D.month.toUpperCase()}`;

const wreathSvg = document.getElementById('foot-wreath-svg');
if (wreathSvg) {
  let leaves = '<circle cx="100" cy="100" r="82" fill="none" stroke="rgba(220,201,160,0.22)" stroke-width="0.6"/><circle cx="100" cy="100" r="76" fill="none" stroke="rgba(220,201,160,0.14)" stroke-width="0.5"/>';
  const totalLeaves = 28;
  for (let i = 0; i < totalLeaves; i++) {
    const deg = (i / totalLeaves) * 360;
    const rad = (deg * Math.PI) / 180;
    const r = i % 2 === 0 ? 84 : 76;
    const x = (100 + r * Math.cos(rad)).toFixed(2);
    const y = (100 + r * Math.sin(rad)).toFixed(2);
    const rot = (deg + 90 + (i % 2 === 0 ? -24 : 24)).toFixed(1);
    const fill = i % 3 === 0 ? '#b8985a' : (i % 2 === 0 ? '#7d8c69' : '#96875a');
    leaves += `<path d="M0,-6 C3.5,-2.5 3.5,2.5 0,6 C-3.5,2.5 -3.5,-2.5 0,-6 Z" fill="${fill}" opacity="0.88" transform="translate(${x},${y}) rotate(${rot})"/>`;
  }
  wreathSvg.innerHTML = leaves;
}

/* ===== Scroll reveal ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });

/* ===== Prelude: guest taps Open Invitation to enter ===== */
history.scrollRestoration = 'manual'; scrollTo(0, 0);
document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
let opened = false;
let petalsStarted = false;
function startPetals() {
  if (petalsStarted || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const host = document.getElementById('petals');
  if (!host) return;
  petalsStarted = true;

  const specs = [
    { x: '7%',  s: 11, dur: 30, delay: -4,  sway: 16,  swayDur: 9.2,  drift: 22,  op: 0.82, c1: '#e6394b', c2: '#9e1525', c3: '#680a14' },
    { x: '14%', s: 13, dur: 36, delay: -17, sway: -14, swayDur: 10.6, drift: -18, op: 0.76, c1: '#d12638', c2: '#8a101d', c3: '#570710' },
    { x: '22%', s: 10, dur: 28, delay: 2,   sway: 12,  swayDur: 8.4,  drift: 26,  op: 0.85, c1: '#eb4455', c2: '#ab1a2a', c3: '#730c17' },
    { x: '31%', s: 12, dur: 34, delay: -11, sway: -18, swayDur: 10.1, drift: -24, op: 0.78, c1: '#e6394b', c2: '#9e1525', c3: '#680a14' },
    { x: '39%', s: 14, dur: 40, delay: -24, sway: 15,  swayDur: 11.4, drift: 19,  op: 0.74, c1: '#d12638', c2: '#8a101d', c3: '#570710' },
    { x: '47%', s: 11, dur: 29, delay: 5,   sway: -13, swayDur: 8.8,  drift: -16, op: 0.84, c1: '#eb4455', c2: '#ab1a2a', c3: '#730c17' },
    { x: '55%', s: 13, dur: 33, delay: -8,  sway: 17,  swayDur: 9.8,  drift: 28,  op: 0.80, c1: '#e6394b', c2: '#9e1525', c3: '#680a14' },
    { x: '63%', s: 10, dur: 31, delay: -21, sway: -15, swayDur: 8.6,  drift: -22, op: 0.82, c1: '#d12638', c2: '#8a101d', c3: '#570710' },
    { x: '71%', s: 12, dur: 38, delay: 3,   sway: 14,  swayDur: 10.9, drift: 20,  op: 0.76, c1: '#eb4455', c2: '#ab1a2a', c3: '#730c17' },
    { x: '78%', s: 14, dur: 35, delay: -14, sway: -16, swayDur: 9.5,  drift: -25, op: 0.78, c1: '#e6394b', c2: '#9e1525', c3: '#680a14' },
    { x: '85%', s: 11, dur: 29, delay: -26, sway: 13,  swayDur: 8.9,  drift: 17,  op: 0.84, c1: '#d12638', c2: '#8a101d', c3: '#570710' },
    { x: '91%', s: 12, dur: 37, delay: 0,   sway: -14, swayDur: 10.3, drift: -20, op: 0.78, c1: '#eb4455', c2: '#ab1a2a', c3: '#730c17' },
    { x: '50%', s: 10, dur: 32, delay: -15, sway: 12,  swayDur: 9.6,  drift: 15,  op: 0.82, c1: '#e6394b', c2: '#9e1525', c3: '#680a14' }
  ];

  const frag = document.createDocumentFragment();
  specs.forEach((p, idx) => {
    const outer = document.createElement('span');
    outer.className = 'petal';
    outer.style.setProperty('--x', p.x);
    outer.style.setProperty('--s', `${p.s}px`);
    outer.style.setProperty('--dur', `${p.dur}s`);
    outer.style.setProperty('--delay', `${p.delay}s`);
    outer.style.setProperty('--sway', `${p.sway}px`);
    outer.style.setProperty('--sway-dur', `${p.swayDur}s`);
    outer.style.setProperty('--drift', `${p.drift}px`);
    outer.style.setProperty('--op', String(p.op));

    const shape = document.createElement('span');
    shape.className = 'petal-shape';
    const gradId = `petalGrad${idx}`;
    shape.innerHTML = `<svg viewBox="0 0 24 32" aria-hidden="true"><defs><radialGradient id="${gradId}" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="${p.c1}"/><stop offset="62%" stop-color="${p.c2}"/><stop offset="100%" stop-color="${p.c3}"/></radialGradient></defs><path d="M13 1.5C18.5 7 21.5 14 19.2 21.5C17.4 27 14 29.5 11.5 31C8.5 28.5 4.8 24.5 4.2 17.5C3.6 10.5 7.5 5.2 13 1.5Z" fill="url(#${gradId})" stroke="rgba(255,210,215,0.24)" stroke-width="0.6"/><path d="M12.6 5.5C12.8 12.5 12.4 20 11.5 27.5" fill="none" stroke="rgba(255,205,210,0.28)" stroke-width="0.9" stroke-linecap="round"/></svg>`;
    outer.appendChild(shape);
    frag.appendChild(outer);
  });

  host.appendChild(frag);
  requestAnimationFrame(() => host.classList.add('active'));
}

const scrollCueEl = document.getElementById('scroll-cue');
let scrollCueDismissed = false;
let scrollCueShowTimer = null;

function dismissScrollCue() {
  if (scrollCueDismissed) return;
  scrollCueDismissed = true;
  if (scrollCueShowTimer) {
    clearTimeout(scrollCueShowTimer);
    scrollCueShowTimer = null;
  }
  window.removeEventListener('scroll', onFirstScroll);
  if (!scrollCueEl || scrollCueEl.hidden) return;
  scrollCueEl.classList.remove('visible');
  scrollCueEl.classList.add('gone');
  scrollCueEl.setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    scrollCueEl.hidden = true;
  }, 480);
}

function onFirstScroll() {
  if (window.scrollY > 12) {
    dismissScrollCue();
  }
}

if (scrollCueEl) {
  scrollCueEl.addEventListener('click', () => {
    dismissScrollCue();
    window.scrollBy({
      top: Math.round(window.innerHeight * 0.72),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  });
}

function openInvite() {
  if (opened) return; opened = true;
  document.documentElement.style.overflow = ''; document.body.style.overflow = '';
  scrollTo(0, 0);
  document.getElementById('hero').classList.add('leaving');
  document.querySelectorAll('.r').forEach(el => io.observe(el));
  playAudio();
  startPetals();
  window.addEventListener('scroll', onFirstScroll, { passive: true });
  scrollCueShowTimer = setTimeout(() => {
    scrollCueShowTimer = null;
    if (scrollCueDismissed || window.scrollY > 12 || !scrollCueEl) return;
    scrollCueEl.hidden = false;
    requestAnimationFrame(() => {
      if (!scrollCueDismissed) scrollCueEl.classList.add('visible');
    });
  }, 900);
  setTimeout(() => {
    const inames = document.querySelector('.intro-names');
    if (inames) inames.classList.add('in');
  }, 450);
}
document.querySelector('#hero .btn').addEventListener('click', e => { e.preventDefault(); openInvite() });

/* ===== Background Music Playback ===== */
const audio = document.getElementById('wedding-audio');
if (audio) {
  audio.volume = 0.35;
}

function playAudio() {
  if (!audio) return;
  audio.volume = 0.35;
  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.catch(err => {
      console.log("Audio waiting for user gesture:", err);
      const resume = () => {
        audio.volume = 0.35;
        audio.play().catch(() => { });
        window.removeEventListener('click', resume);
        window.removeEventListener('touchstart', resume);
      };
      window.addEventListener('click', resume, { once: true });
      window.addEventListener('touchstart', resume, { once: true });
    });
  }
}

/* ===== Wedding Countdown Timer (Temporal API with polyfill + offline fallback) ===== */
let temporalReady = typeof Temporal !== 'undefined';
let countdownTimerId = null;

function getTargetInstantFallback() {
  return new Date('2027-01-30T10:30:00+05:30').getTime();
}

function renderCountdownValues(days, hours, minutes, seconds) {
  const dEl = document.getElementById('cd-days');
  const hEl = document.getElementById('cd-hours');
  const mEl = document.getElementById('cd-mins');
  const sEl = document.getElementById('cd-secs');

  if (dEl) dEl.textContent = String(days).padStart(2, '0');
  if (hEl) hEl.textContent = String(hours).padStart(2, '0');
  if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
  if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
}

function updateCountdown() {
  if (temporalReady && typeof Temporal !== 'undefined') {
    const now = Temporal.Now.zonedDateTimeISO(D.timeZone);
    const target = Temporal.PlainDate.from(D.isoDate)
      .toPlainDateTime(D.isoTime)
      .toZonedDateTime(D.timeZone);
    const remaining = now.until(target, { largestUnit: 'day', smallestUnit: 'second' });
    if (remaining.sign <= 0) {
      const cdWrap = document.querySelector('.countdown');
      if (cdWrap) {
        cdWrap.innerHTML = '<p class="serif" style="font-size:1.5rem;color:var(--gold);letter-spacing:0.1em;margin:0 auto">The Celebration Has Begun!</p>';
      }
      if (countdownTimerId) clearInterval(countdownTimerId);
      return;
    }
    renderCountdownValues(remaining.days, remaining.hours, remaining.minutes, remaining.seconds);
    return;
  }

  const diff = getTargetInstantFallback() - Date.now();
  if (diff <= 0) {
    const cdWrap = document.querySelector('.countdown');
    if (cdWrap) {
      cdWrap.innerHTML = '<p class="serif" style="font-size:1.5rem;color:var(--gold);letter-spacing:0.1em;margin:0 auto">The Celebration Has Begun!</p>';
    }
    if (countdownTimerId) clearInterval(countdownTimerId);
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  renderCountdownValues(days, hours, minutes, seconds);
}

(async () => {
  if (!temporalReady) {
    try {
      const mod = await import('https://esm.sh/temporal-polyfill');
      globalThis.Temporal = mod.Temporal;
      temporalReady = true;
    } catch {
      temporalReady = false;
    }
  }
  updateCountdown();
  countdownTimerId = setInterval(updateCountdown, 1000);
})();

/* ===== Simple WhatsApp RSVP (safe single-codepoint emojis + api.whatsapp.com) ===== */
(() => {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const nameInput = document.getElementById('rsvp-name');
  const attendingWrap = document.getElementById('rsvp-attending-fields');
  const statusEl = document.getElementById('rsvp-status');
  const guestsSelect = document.getElementById('rsvp-guests');
  const noteInput = document.getElementById('rsvp-note');
  const wishWrap = document.getElementById('wish-wrap');
  const wishToggle = document.getElementById('wish-toggle');
  const wishMenu = document.getElementById('wish-menu');

  const setWishMenuOpen = (open) => {
    if (!wishMenu || !wishToggle) return;
    wishMenu.hidden = !open;
    wishToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  wishToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    setWishMenuOpen(wishMenu.hidden);
  });

  wishMenu?.addEventListener('click', (e) => {
    const opt = e.target.closest('.wish-option');
    if (!opt) return;
    noteInput.value = opt.textContent.trim();
    setWishMenuOpen(false);
    noteInput.focus();
  });

  wishWrap?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wishMenu && !wishMenu.hidden) {
      e.preventDefault();
      setWishMenuOpen(false);
      wishToggle?.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (wishMenu && !wishMenu.hidden && !wishWrap?.contains(e.target)) {
      setWishMenuOpen(false);
    }
  });

  // Single-codepoint Unicode emojis (avoid ZWJ/VS16 sequences that can break in some WhatsApp clients)
  const E = {
    ring: '\u{1F48D}',
    sparkle: '\u2728',
    person: '\u{1F464}',
    party: '\u{1F389}',
    bouquet: '\u{1F490}',
    guests: '\u{1F465}',
    letter: '\u{1F48C}',
    heart: '\u{1F90D}'
  };

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirty = new WeakMap();

  const syncFieldAria = (el) => {
    if (!el.matches?.('input, select, textarea')) return;
    const isInvalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : (dirty.get(el)?.submittedOrBlurred && !el.validity.valid);
    if (!supportsUserInvalid && dirty.get(el)?.submittedOrBlurred) {
      el.classList.toggle('user-invalid-fallback', !el.validity.valid);
    }
    el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
    linkError(el, isInvalid);
  };

  form.querySelectorAll('input, select, textarea').forEach(el => el.setAttribute('aria-invalid', 'false'));

  form.addEventListener('blur', (e) => {
    const el = e.target;
    if (!el.matches?.('input, select, textarea')) return;
    const state = dirty.get(el) || { interacted: false, submittedOrBlurred: false };
    if (state.interacted) state.submittedOrBlurred = true;
    dirty.set(el, state);
    syncFieldAria(el);
  }, true);

  form.addEventListener('input', (e) => {
    const el = e.target;
    if (!el.matches?.('input, select, textarea')) return;
    const state = dirty.get(el) || { interacted: false, submittedOrBlurred: false };
    state.interacted = true;
    dirty.set(el, state);
    if (state.submittedOrBlurred || el.getAttribute('aria-invalid') === 'true') {
      syncFieldAria(el);
    }
  });

  const getAttending = () => form.querySelector('input[name="attending"]:checked')?.value || 'yes';

  form.addEventListener('change', (e) => {
    if (e.target.name === 'attending') {
      attendingWrap.hidden = getAttending() !== 'yes';
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (statusEl) statusEl.textContent = '';

    nameInput.value = nameInput.value.trim();
    if (!nameInput.checkValidity()) {
      dirty.set(nameInput, { interacted: true, submittedOrBlurred: true });
      nameInput.classList.add('user-invalid-fallback');
      nameInput.setAttribute('aria-invalid', 'true');
      linkError(nameInput, true);
      nameInput.focus();
      return;
    }

    const attending = getAttending() === 'yes';
    const guestName = nameInput.value;
    const guests = guestsSelect.value;
    const note = noteInput.value.trim();

    const lines = [
      `${E.ring} *Wedding RSVP - ${W.short}* ${E.sparkle}`,
      '',
      `${E.person} *Name:* ${guestName}`
    ];

    if (attending) {
      lines.push(`${E.party} *Response:* Joyfully Attending`);
      lines.push(`${E.guests} *Guests:* ${guests}`);
    } else {
      lines.push(`${E.bouquet} *Response:* Unable to Attend`);
    }

    if (note) {
      lines.push(`${E.letter} *Message:* ${note}`);
    }

    lines.push('', `With love and prayers ${E.heart}`);

    const text = lines.join('\n');
    // Direct api.whatsapp.com endpoint avoids wa.me redirect UTF-8 emoji corruption
    const waUrl = `https://api.whatsapp.com/send?phone=${W.rsvp.whatsapp}&text=${encodeURIComponent(text)}`;

    const win = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (statusEl) {
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open WhatsApp RSVP';

      statusEl.textContent = win
        ? 'WhatsApp opened with your RSVP message. '
        : 'Tap here to send your RSVP on WhatsApp: ';
      statusEl.appendChild(link);
    }
  });
})();
