/* Shared frame for every page: the bar, the say-hi pill, the footer, content loading. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICON = {
    X: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.3l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5Z"/></svg>',
    lock: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="2.2" y="5.2" width="7.6" height="5.4" rx="1.4"/><path d="M3.9 5.2V3.9a2.1 2.1 0 0 1 4.2 0v1.3"/></svg>'
  };
  const MARK = '<svg viewBox="0 0 46 14" aria-hidden="true"><circle class="m1" cx="7" cy="7" r="6.3" fill="currentColor"/><circle class="m2" cx="23" cy="7" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle class="m3" cx="39" cy="7" r="5.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.4 1.9"/></svg>';
  const PAGES = [['/', 'Work'], ['/lab/', 'Lab'], ['/about/', 'About'], ['/taste/', 'Taste']];

  let content = null;
  // Pages paint from a session copy so a page change can animate straight away; the network copy refreshes it.
  const CK = 'zl-content';
  // ...and if the network copy turns out newer (a publish happened since), the page quietly rebuilds from it
  function refresh() {
    fetch('/api/content', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(d => {
      if (!d) return;
      try { sessionStorage.setItem(CK, JSON.stringify(d)); } catch { }
      if (content && !previewing() && d.updated !== content.updated) { content = d; rebuild(); }
    }).catch(() => { });
  }
  function rebuild() {
    if (!mounted) return;
    try { history.replaceState({ ...(history.state || {}), y: scrollY }, ''); } catch { }
    navTo(new URL(location.href), { push: false });
  }
  // Side A: an easter egg. Three quick clicks on the mark, or #side-a in the address, plays every frame as a record.
  function sideA(opts = {}) {
    try { ctx(); } catch { }   // wake the sound inside the click, before the record loads
    try { localStorage.setItem('zl-sidea-found', '1'); } catch { }   // found it: the nudges stop for good
    const t = document.querySelector('.atip'); if (t) t.remove(); const mk = document.querySelector('#bar .mark'); if (mk) mk.classList.remove('hint');
    const go = () => window.ZLScore && window.ZLScore.open(opts);
    if (window.ZLScore) return go();
    const sc = document.createElement('script'); sc.src = '/assets/score.js?v=b639e10d'; sc.onload = go; document.body.appendChild(sc);
  }
  let marks = [];
  document.addEventListener('click', e => {
    const m = e.target.closest && e.target.closest('#bar .mark'); if (!m) return;
    const t = performance.now(); marks = marks.filter(x => t - x < 900); marks.push(t);
    if (marks.length > 1) { e.preventDefault(); e.stopPropagation(); }
    if (marks.length >= 3) { marks = []; sideA(); }
  }, true);
  const hashA = () => { if (location.hash === '#side-a' && !/^\/studio/.test(location.pathname)) setTimeout(() => sideA({ autoplay: false }), 400); };
  addEventListener('hashchange', hashA); hashA();
  // Now and then, a nudge: the logo hides a record. A few times a visit at most, never once it's been found.
  (() => {
    if (/^\/studio/.test(location.pathname)) return;
    const found = () => { try { return localStorage.getItem('zl-sidea-found') === '1'; } catch { return false; } };
    const WAIT = [14000, 50000, 90000];
    let shown = 0, tm = 0;
    const busy = () => document.hidden || document.querySelector('.sideA, .stage, #lb[open], #drawer.on, .fam.on');
    const schedule = () => { clearTimeout(tm); if (found() || shown >= WAIT.length) return; tm = setTimeout(show, WAIT[shown]); };
    function show() {
      const m = document.querySelector('#bar .mark');
      if (found()) return;
      if (!m || busy()) { tm = setTimeout(show, 6000); return; }
      shown++;
      const r = m.getBoundingClientRect(), tip = document.createElement('button');
      tip.type = 'button'; tip.className = 'atip fro'; tip.setAttribute('aria-label', 'Hint: tap the logo three times');
      tip.innerHTML = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>Psst. Tap the logo three times.';
      tip.style.left = Math.max(8, r.left) + 'px'; tip.style.top = (r.bottom + 10) + 'px';
      document.body.appendChild(tip); m.classList.add('hint');
      requestAnimationFrame(() => tip.classList.add('on'));
      const bye = () => { tip.classList.remove('on'); m.classList.remove('hint'); setTimeout(() => tip.remove(), 400); };
      tip.onclick = bye; setTimeout(bye, 5200);
      schedule();
    }
    schedule();
  })();
  // a publish from the studio in this browser tells every open tab straight away
  addEventListener('storage', e => { if (e.key === 'zl-published' && e.newValue) refresh(); });
  // Preview: the studio opens the site with ?preview, and the site paints your draft instead of what's live.
  // It follows the studio as you type, and a pill says so, with a way out.
  const PV = 'zl-preview', DRAFT = 'zl-studio-draft';
  try { if (/[?&]preview\b/.test(location.search)) { sessionStorage.setItem(PV, '1'); history.replaceState(history.state, '', location.pathname + location.hash); } } catch { }
  const previewing = () => { try { return sessionStorage.getItem(PV) === '1'; } catch { return false; } };
  function draft() {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT) || 'null'); if (!d || !d.c) return null;
      const c = d.c, live = new Set(c.brands.filter(b => b.on !== false).map(b => b.id));
      return { ...c, brands: c.brands.filter(b => b.on !== false), frames: c.frames.filter(f => f.on !== false && live.has(f.p)), lab: c.lab.filter(l => l.on !== false) };
    } catch { return null; }
  }
  function pill(has) {
    if ($('#pvpill')) return;
    const p = document.createElement('div'); p.id = 'pvpill';
    p.innerHTML = `<i></i><span>${has ? 'Preview of your draft' : 'Preview: nothing unpublished, this is live'}</span><a href="/studio/">Studio</a><button type="button">Exit</button>`;
    document.body.appendChild(p);
    $('button', p).onclick = () => { try { sessionStorage.removeItem(PV); sessionStorage.removeItem(CK); } catch { } location.reload(); };
    let t = 0;
    addEventListener('storage', e => { if (e.key !== DRAFT) return; clearTimeout(t); t = setTimeout(() => { try { sessionStorage.setItem('zl-pv-y', String(scrollY)); } catch { } location.reload(); }, 450); });
    try { const y = +sessionStorage.getItem('zl-pv-y'); if (y) { sessionStorage.removeItem('zl-pv-y'); setTimeout(() => scrollTo(0, y), 350); } } catch { }
  }
  async function load() {
    if (content) return content;
    if (previewing()) { const d = draft(); requestAnimationFrame(() => pill(!!d)); if (d) return content = d; }
    if (!previewing()) try {
      const c = sessionStorage.getItem(CK), pub = localStorage.getItem('zl-published');
      if (c) { const k = JSON.parse(c); if (!pub || k.updated === pub) { content = k; refresh(); return content; } }
    } catch { }
    try {
      const r = await fetch('/api/content', { cache: 'no-store' });
      if (!r.ok) throw 0;
      content = await r.json();
      try { sessionStorage.setItem(CK, JSON.stringify(content)); } catch { }
    } catch {
      const r = await fetch('/data/content.json');
      content = await r.json();
      const live = new Set(content.brands.filter(b => b.on !== false).map(b => b.id));
      content.frames = content.frames.filter(f => f.on !== false && live.has(f.p));
      content.lab = content.lab.filter(l => l.on !== false);
    }
    return content;
  }

  function toast(msg) {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const a = document.createElement('textarea'); a.value = text; a.style.position = 'fixed'; a.style.opacity = 0; document.body.appendChild(a); a.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch { } a.remove(); return ok;
    }
  }

  let barPlace = null;
  // the bar stays; only which tab is current changes
  function setHere(here) {
    const nav = $('#bar .nav'); if (!nav) return;
    $$('a', nav).forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); a.classList.remove('going'); });
    barPlace && barPlace($('a[aria-current]', nav));
  }
  function bar(c, here) {
    const s = c.site;
    const el = $('#bar');
    const path = location.pathname.replace(/index\.html$/, '');
    el.innerHTML = `
      <a class="mark fro" href="/" aria-label="${esc(s.name)}, home">${MARK}<b>${esc(s.name)}</b></a>
      <nav class="nav fro" aria-label="Pages"><i class="pip" aria-hidden="true"></i><span class="tabs">${PAGES.map(([h, n]) => `<a href="${h}" data-own data-nohover${(here ? here === h : path === h) ? ' aria-current="page"' : ''}>${n}${h === '/taste/' ? ICON.lock : ''}</a>`).join('')}</span></nav>
      <div class="hi">
        <button class="sndb fro" type="button" data-own aria-pressed="${soundOn()}" aria-label="Sound" title="${soundOn() ? 'Sound on' : 'Sound off'}">${SPK(soundOn())}</button>
        <button class="thm fro" type="button" data-own aria-label="Switch light or dark">${THM}</button>
        <button class="say fro" type="button" data-own title="Copy my email" aria-label="Copy my email"><span class="roll"><span>${esc(s.hello || 'Say hi')}</span><span>${esc(s.email)}</span></span></button>
        ${(s.socials || []).map(x => `<a class="soc fro" href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="${esc(x.label)}">${ICON[x.label] || esc(x.label[0])}</a>`).join('')}
      </div>`;
    const nav = $('.nav', el), pip = $('.pip', nav);
    const place = a => { if (!a) { pip.style.opacity = 0; return; } pip.style.opacity = 1; pip.style.width = a.offsetWidth + 'px'; pip.style.transform = `translateX(${a.offsetLeft}px)`; };
    const curA = () => $('a[aria-current]', nav), curIdx = () => PAGES.findIndex(p => p[0] === (curA() && curA().getAttribute('href')));
    barPlace = place;
    // land on the current tab without sliding, so the page change can do the sliding
    pip.style.transition = 'none'; place(curA()); void pip.offsetWidth; pip.style.transition = '';
    document.fonts && document.fonts.ready.then(() => { pip.style.transition = 'none'; place($('a[aria-current]', nav)); void pip.offsetWidth; pip.style.transition = ''; });
    $$('a', nav).forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('zl-from', String(curIdx())); } catch { } }));
    addEventListener('resize', () => place($('a[aria-current]', nav)));
    $$('a', nav).forEach((a, i) => {
      a.addEventListener('mouseenter', () => { place(a); fx.hover(a, note(pent(i + 2, 293.66 * 2), .45)); prime(a.getAttribute('href')); });
      a.addEventListener('pointerdown', () => { const c = curIdx(); if (i !== c) fx.leave(c < 0 ? i : c); prime(a.getAttribute('href')); });
      // the pip answers the finger straight away, before the next page has even arrived
      a.addEventListener('pointerdown', () => { place(a); a.classList.add('going'); });
    });
    addEventListener('pageshow', e => { if (e.persisted) { place($('a[aria-current]', nav)); $$('a.going', nav).forEach(x => x.classList.remove('going')); } });
    nav.addEventListener('mouseleave', () => place(curA()));
    // If sound is on but the browser is still holding it back, the first press of the button means "let me hear it",
    // never "turn it off": it plays the chime and stays on.
    $('.sndb', el).onclick = () => setSound(soundOn() && lockedAtDown ? true : !soundOn());
    sndWait();
    const tb = $('.thm', el); themeLabel(tb);
    tb.onclick = () => { const to = ZLT.get() === 'dark' ? 'light' : 'dark'; ZLT.pin(to); sweep(to); };
    const say = $('.say', el);
    const roll = $('.roll', say), [sh, lg] = $$('span', roll);
    // The email only rolls in on a real pointer, and only if the bar has room for it. Otherwise the button
    // stays "Say hi" and a tap simply copies (phones keep :hover on after a tap, which is what cut it off).
    const room = () => {
      const hi = say.parentElement, b = hi.parentElement, l = hi.getBoundingClientRect().left;
      const right = Math.max(0, ...[...b.children].filter(e => e !== hi).map(e => e.getBoundingClientRect().right).filter(r => r <= l + 1));
      return l - right - 12;
    };
    const fit = () => {
      const pad = 32, want = matchMedia('(hover:hover) and (pointer:fine)').matches && say.matches(':hover,:focus-visible');
      const long = want && lg.offsetWidth - sh.offsetWidth <= room();
      say.classList.toggle('long', long);
      say.style.width = (long ? lg : sh).offsetWidth + pad + 'px';
    };
    requestAnimationFrame(fit); document.fonts && document.fonts.ready.then(fit);
    ['mouseenter', 'mouseleave', 'focus', 'blur'].forEach(ev => say.addEventListener(ev, () => requestAnimationFrame(fit)));
    say.onclick = async () => {
      if (await copy(s.email)) { fx.copy(); say.classList.add('done'); toast('Copied ' + s.email); setTimeout(() => say.classList.remove('done'), 1400); }
      else location.href = 'mailto:' + s.email;
    };
  }

  function footer(c) {
    const s = c.site;
    const f = document.createElement('footer');
    f.className = 'foot';
    f.innerHTML = `<span class="lbl">Say hi</span>
      <a class="big" href="mailto:${esc(s.email)}"><span>${esc(s.email)}</span></a>
      <div class="row">${(s.socials || []).map(x => /^x$/i.test(x.label) && ICON[x.label]
        ? `<a class="btn ghost sm ico" href="${esc(x.url)}" target="_blank" rel="noopener" aria-label="X">${ICON[x.label]}</a>`
        : `<a class="btn ghost sm" href="${esc(x.url)}" target="_blank" rel="noopener">${ICON[x.label] || ''}${esc(x.label)}</a>`).join('')}</div>
      <p class="note">${esc(s.foot || '')}</p>`;
    document.body.appendChild(f);
  }

  /* ---------- sound: every colour has a note (shared by the colour line and the light/dark sweep) ---------- */
  const PENT = [0, 2, 4, 7, 9];
  let ac = null, out = null;
  function ctx() {
    if (!ac) {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return null;
      ac = new A();
      ac.onstatechange = () => { if (ac.state === 'running') try { sessionStorage.setItem('zl-woke', '1'); } catch { } sndWait(); };
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 3; comp.connect(ac.destination);
      out = ac.createGain(); out.gain.value = .9; out.connect(comp);
      // a small room: a short burst of decaying noise as the reverb's impulse
      const len = Math.floor(ac.sampleRate * 1.8), ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
      const rv = ac.createConvolver(); rv.buffer = ir; const wet = ac.createGain(); wet.gain.value = .32; rv.connect(wet); wet.connect(comp);
      out.rv = rv;
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  const mono = c => c.sat < .18 || c.lit < .1 || c.lit > .93;
  // a colour as sound: {f: frequency, tone: 0..1 brightness, mono}
  function voiceOf(c) {
    if (mono(c)) return { f: 98 * Math.pow(2, Math.round(c.lit * 7) / 12), tone: .2, mono: true };
    const step = Math.round(((c.hue % 360) / 360) * 10) % 10;                       // ten notes around the wheel
    const oct = c.lit > .68 ? 1 : c.lit < .3 ? -1 : 0;
    return { f: 220 * Math.pow(2, oct + (Math.floor(step / 5) * 12 + PENT[step % 5]) / 12), tone: Math.min(1, c.sat * 1.15), mono: false };
  }
  // one struck note: a glassy sine with a soft octave above, through a filter that colour saturation opens
  function strike(v, { vol = .05, len = .5, at = 0, wet = .5 } = {}) {
    if (!ac && !(navigator.userActivation && navigator.userActivation.hasBeenActive)) return;   // never before the first tap
    const a = ctx(); if (!a) return;
    const t = a.currentTime + at, g = a.createGain(), f = a.createBiquadFilter(), send = a.createGain();
    f.type = 'lowpass'; f.frequency.value = v.mono ? 700 : 900 + v.tone * 4200; f.Q.value = .6;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + (v.mono ? .002 : .006)); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    send.gain.value = wet; f.connect(g); g.connect(out); g.connect(send); send.connect(out.rv);
    const parts = v.mono ? [[1, 1, 'triangle'], [2.76, .25, 'sine']] : [[1, 1, 'sine'], [2, .28 + v.tone * .2, 'sine'], [3.01, v.tone * .12, 'sine']];
    parts.forEach(([m, k, type]) => { const o = a.createOscillator(), og = a.createGain(); o.type = type; o.frequency.value = v.f * m; og.gain.value = k; o.connect(og); og.connect(f); o.start(t); o.stop(t + len + .05); });
    if (v.mono) { // the knock: a tiny burst of filtered noise on top
      const n = a.createBufferSource(), nb = a.createBuffer(1, Math.floor(a.sampleRate * .03), a.sampleRate), d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      n.buffer = nb; const ng = a.createGain(); ng.gain.value = vol * 1.4; n.connect(ng); ng.connect(f); n.start(t);
    }
  }
  // On unless someone switched it off. Nothing plays until the first tap or click anyway.
  const soundOn = () => { try { return localStorage.getItem('zl-sound') !== '0'; } catch { return true; } };
  const SPK = on => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z"/>${on ? '<path d="M10.6 5.6a3.4 3.4 0 0 1 0 4.8M12.4 3.8a6 6 0 0 1 0 8.4"/>' : '<path d="m11 6 3.4 4M14.4 6 11 10"/>'}</svg>`;
  // only sing once the browser lets us: never wake the audio from a hover alone
  const studio = /^\/studio/.test(location.pathname);   // the CMS is a workspace, so it stays silent
  const live = () => !studio && soundOn() && !document.hidden && ac && ac.state === 'running';
  const gates = {};
  const gate = (k, ms) => { const n = performance.now(); if (n - (gates[k] || 0) < ms) return false; gates[k] = n; return true; };
  const hexHsl = hex => {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return null;
    const r = parseInt(m[1].slice(0, 2), 16) / 255, g = parseInt(m[1].slice(2, 4), 16) / 255, b = parseInt(m[1].slice(4), 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { hue: (h * 60 + 360) % 360, sat: d ? d / (1 - Math.abs(2 * l - 1)) : 0, lit: l };
  };
  const D5 = 587.33, pent = (k, base = D5) => base * Math.pow(2, (Math.floor(k / 5) * 12 + PENT[((k % 5) + 5) % 5]) / 12);
  const note = (f, tone = .5) => ({ f, tone, mono: false });

  // The small vocabulary every page shares. Everything is short, soft and in the same key.
  const fx = {
    // pointing at something: a tiny glass tick, higher the further right it sits
    hover(el, v) {
      if (!live() || !gate('hover', 85)) return;
      if (!v) { const r = el.getBoundingClientRect(); v = note(pent(Math.round(((r.left + r.width / 2) / innerWidth) * 7)), .35); }
      strike(v, { vol: .011, len: .11, wet: .25 });
    },
    // pressing: a soft wooden tock
    press() { if (!live() || !gate('press', 60)) return; strike({ f: 196, tone: .2, mono: true }, { vol: .018, len: .08, wet: .15 }); },
    // a colour, said once
    colour(hex, o = {}) { const c = hexHsl(hex); if (!live() || !c) return; strike(voiceOf(c), { vol: .028, len: .45, wet: .4, ...o }); },
    open(hex) { const c = hexHsl(hex); if (!live()) return; const v = c ? voiceOf(c) : note(D5); strike(v, { vol: .03, len: .7, wet: .55 }); strike({ ...v, f: v.f * 1.5 }, { vol: .018, len: .7, at: .06, wet: .55 }); },
    close() { if (!live()) return; strike(note(587.33, .3), { vol: .02, len: .35, wet: .4 }); strike(note(440, .25), { vol: .02, len: .5, at: .07, wet: .45 }); },
    leave(from) { if (!live()) return; strike(note(pent(from + 2, 293.66), .4), { vol: .022, len: .22, wet: .3 }); },
    land(to) { if (!live()) return; const v = note(pent(to + 2, 293.66), .5); strike(v, { vol: .026, len: .5, wet: .45 }); strike({ ...v, f: v.f * 2 }, { vol: .01, len: .6, at: .04, wet: .6 }); },
    copy() { if (!live()) return; strike(note(880, .6), { vol: .024, len: .35, wet: .4 }); strike(note(1174.66, .6), { vol: .02, len: .5, at: .07, wet: .5 }); },
    // a rubber stamp: a low thud and one bright ring
    stamp() { if (!live()) return; strike({ f: 98, tone: .1, mono: true }, { vol: .05, len: .18, wet: .2 }); strike(note(1174.66, .7), { vol: .018, len: .9, at: .05, wet: .7 }); },
    // something starting: a little run up the scale
    play() { if (!live()) return; [0, 1, 2, 3, 5].forEach((k, j) => strike(note(pent(k, 293.66), .55), { vol: .02, len: .4, at: j * .045, wet: .5 })); },
    reveal(k = 0) { if (!live() || !gate('reveal', 120)) return; strike(note(pent(k, 1174.66), .3), { vol: .007, len: .2, wet: .6 }); },
    pick(hex, on) { const c = hexHsl(hex); if (!live()) return; const v = c ? voiceOf(c) : note(D5); strike(on ? v : { ...v, f: v.f / 1.5 }, { vol: .026, len: .4, wet: .45 }); if (on) strike({ ...v, f: v.f * 2 }, { vol: .012, len: .5, at: .06, wet: .6 }); }
  };
  function setSound(v, quiet) {
    try { localStorage.setItem('zl-sound', v ? '1' : '0'); } catch { }
    $$('.sndb').forEach(b => { b.setAttribute('aria-pressed', v); b.innerHTML = SPK(v); b.title = v ? 'Sound on' : 'Sound off'; });
    if (!quiet) {
      if (v) { ctx(); [0, 2, 4, 7].forEach((st, j) => strike(note(293.66 * Math.pow(2, st / 12), .5), { vol: .04, len: .9, at: j * .06, wet: .6 })); }
      else if (ac && ac.state === 'running') strike(note(392, .3), { vol: .025, len: .5, wet: .5 });
    }
    dispatchEvent(new CustomEvent('zl-sound', { detail: v }));
    sndWait();
  }
  // On, but waiting on the browser: until the first click, tap or key, no site is allowed to make a sound.
  // The button says so with a slow breath instead of claiming it's playing.
  function sndWait() {
    const w = !studio && soundOn() && !(ac && ac.state === 'running');
    $$('.sndb').forEach(b => { b.classList.toggle('wait', w); b.title = !soundOn() ? 'Sound off' : w ? 'Sound on: click anywhere to hear it' : 'Sound on'; });
  }

  // One listener for the whole page. Things with their own voice opt out with data-quiet.
  const HOT = 'a[href],button,summary,label,[role=button],[role=tab],select,input[type=checkbox],input[type=radio],.tile,.dt';
  const QUIET = '[data-quiet],.spectrum,.pw,#lbLine,.sweep';
  let lastHot = null;
  const hot = t => { const el = t && t.closest && t.closest(HOT); return el && !el.closest(QUIET) && !el.disabled ? el : null; };
  const voiceFor = el => {
    const k = el.dataset.sk;   // a Taste rule: stated rings clear, observed is softer, inferred is a knock
    if (k) { const i = [...el.parentNode.children].indexOf(el) % 10; return k === 'i' ? { f: pent(i, 146.83), tone: .2, mono: true } : note(pent(i, 293.66), k === 's' ? .75 : .3); }
    const hx = el.dataset.sn; if (hx) { const c = hexHsl(hx); if (c) { const v = voiceOf(c); return { ...v, tone: v.tone * .7 }; } } return null; };
  document.addEventListener('pointerover', e => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    const el = hot(e.target); if (el === lastHot) return; lastHot = el;
    if (el && !el.hasAttribute('data-nohover')) fx.hover(el, voiceFor(el));
  });
  document.addEventListener('focusin', e => { const el = hot(e.target); if (el && el.matches(':focus-visible')) fx.hover(el, voiceFor(el)); });
  // the first tap or key is what wakes the audio; after that every press can be heard
  const wake = then => {
    if (!soundOn() || studio) return;
    const a = ctx(); if (!a) return;
    if (a.state === 'running') { then && then(); return; }
    a.resume().then(() => then && then()).catch(() => { });
    // older iPhones only fully unlock once something has actually played inside the tap
    try { const s = a.createBufferSource(); s.buffer = a.createBuffer(1, 1, 22050); s.connect(a.destination); s.start(0); } catch { }
  };
  let lockedAtDown = true;
  document.addEventListener('pointerdown', e => { lockedAtDown = !(ac && ac.state === 'running'); const el = hot(e.target); wake(el && !el.hasAttribute('data-own') ? fx.press : null); }, true);
  ['touchend', 'click'].forEach(ev => document.addEventListener(ev, () => wake(), true));   // iPhones only let audio start on some of these
  document.addEventListener('keydown', e => { if (!e.repeat && e.key !== 'Escape' && !/^(Shift|Control|Alt|Meta|CapsLock|Tab)$/.test(e.key)) wake(); }, true);   // any real key counts, like a click

  // Arriving on a page. Chrome, Edge and Arc let a site keep its sound from page to page once you have
  // clicked something on it, so the audio wakes straight away and finishes the step the nav click began.
  // Safari and Firefox say no until the first tap here; nothing is lost, it just waits.
  function arrive() {
    if (studio || !soundOn()) return;
    let woke = false; try { woke = sessionStorage.getItem('zl-woke') === '1'; } catch { }
    if (!woke) return;
    const a = ctx(); if (!a) return;
    if (a.state !== 'running') a.resume().catch(() => { });
  }
  // a page prepared in the background only counts as arrived when you actually land on it
  if (document.prerendering) document.addEventListener('prerenderingchange', arrive, { once: true }); else arrive();
  addEventListener('pageshow', e => { if (e.persisted && ac && ac.state !== 'running' && soundOn()) ac.resume().catch(() => { }); });

  /* ---------- light and dark: the colour line wipes the page from one to the other ---------- */
  const THM = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.4"/><path class="half" d="M8 1.8a6.2 6.2 0 0 1 0 12.4z" fill="currentColor"/></svg>';
  const clock = t => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  function themeLabel(b) {
    b = b || $('#bar .thm'); if (!b || !window.ZLT) return;
    const now = ZLT.get(), nx = ZLT.next(Date.now()), p = ZLT.pinned();
    const why = p ? `${now === 'dark' ? 'Dark' : 'Light'} for now, back on the clock at ${nx.to === 'light' ? 'sunrise' : 'sunset'}` : `${now === 'dark' ? 'Dark until sunrise' : 'Light until sunset'}, about ${clock(nx.at)}`;
    b.title = why + '. Tap to switch.'; b.setAttribute('aria-label', why + '. Switch to ' + (now === 'dark' ? 'light' : 'dark'));
  }
  const byHue = (a, b) => { const m = f => f.sat < .18 || f.lit < .1 || f.lit > .93; return (m(a) - m(b)) || (m(a) ? b.lit - a.lit : (a.hue - b.hue) || (b.lit - a.lit)); };
  function lineColours() {
    const fr = content && content.frames ? content.frames.filter(f => f.on !== false && f.c && f.hue != null).slice().sort(byHue) : [];
    return fr.length > 20 ? fr : Array.from({ length: 120 }, (_, i) => ({ c: `hsl(${i * 3} 70% 55%)`, hue: i * 3, sat: .7, lit: .55 }));
  }
  let sweeping = false;
  function sweep(to) {
    const done = () => { themeLabel(); dispatchEvent(new CustomEvent('zl-theme', { detail: to })); };
    if (sweeping) return;
    if (ZLT.get() === to) { done(); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate) { ZLT.apply(to); done(); return; }
    sweeping = true;
    const cols = lineColours(), n = Math.min(cols.length, Math.max(48, Math.round(innerWidth / 6)));
    const ov = document.createElement('div'); ov.className = 'sweep'; ov.setAttribute('aria-hidden', 'true');
    const picks = Array.from({ length: n }, (_, i) => cols[Math.floor(i * cols.length / n)]);
    ov.innerHTML = picks.map(c => `<i style="background:${c.c}"></i>`).join('');
    document.body.appendChild(ov);
    // Sunset: the line falls from the top, left to right, then drains out the bottom.
    // Sunrise: it rises from the bottom, right to left, and lifts away through the top.
    const dusk = to === 'dark', bars = [...ov.children], D = 520, S = 420, ease = 'cubic-bezier(.7,0,.3,1)';
    const lag = bars.map((_, i) => ((dusk ? i : n - 1 - i) / n) * S + Math.random() * 70);
    const run = (from, k0, k1) => Promise.all(bars.map((b, i) => { b.style.transformOrigin = from; return b.animate([{ transform: `scaleY(${k0})` }, { transform: `scaleY(${k1})` }], { duration: D, delay: lag[i], easing: ease, fill: 'both' }).finished; }));
    if (soundOn()) sweepSound(picks, lag, dusk, D);
    run(dusk ? 'top' : 'bottom', 0, 1)
      .then(() => { ZLT.apply(to); done(); return new Promise(r => setTimeout(r, 90)); })
      .then(() => run(dusk ? 'bottom' : 'top', 1, 0))
      .finally(() => { ov.remove(); sweeping = false; });
  }
  // the first time someone opens the site in a tab: the same colour line as the light/dark switch,
  // in the page's own direction (rising by day, falling by night), quick and quiet
  async function intro() {
    const R = document.documentElement; if (!R.classList.contains('intro')) return;
    const off = () => R.classList.remove('intro');
    if (!document.body.animate) return off();
    for (let t = 0; !content && t < 700; t += 40) await new Promise(r => setTimeout(r, 40));
    const cols = lineColours(), n = Math.min(cols.length, Math.max(48, Math.round(innerWidth / 6)));
    const ov = document.createElement('div'); ov.className = 'sweep'; ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = Array.from({ length: n }, (_, i) => `<i style="background:${cols[Math.floor(i * cols.length / n)].c}"></i>`).join('');
    document.body.appendChild(ov);
    const dusk = ZLT.get() === 'dark', bars = [...ov.children], D = 460, S = 360, ease = 'cubic-bezier(.7,0,.3,1)';
    const lag = bars.map((_, i) => ((dusk ? i : n - 1 - i) / n) * S + Math.random() * 60);
    const run = (from, k0, k1) => Promise.all(bars.map((b, i) => { b.style.transformOrigin = from; return b.animate([{ transform: `scaleY(${k0})` }, { transform: `scaleY(${k1})` }], { duration: D, delay: lag[i], easing: ease, fill: 'both' }).finished; }));
    try {
      await run(dusk ? 'top' : 'bottom', 0, 1);
      off(); await new Promise(r => setTimeout(r, 60));
      await run(dusk ? 'bottom' : 'top', 1, 0);
    } finally { off(); ov.remove(); }
  }
  if (document.documentElement.classList.contains('intro')) (document.body ? intro() : addEventListener('DOMContentLoaded', intro, { once: true }));

  // our own pointer: ink at rest, and it takes on the colour of whatever frame is under it
  // (a tile, a stripe of the colour line, the open frame). Native cursor, so it never lags.
  (() => {
    if (/^\/studio/.test(location.pathname) || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const R = document.documentElement, cache = new Map();
    const url = (fill, edge) => {
      const k = fill + edge; if (cache.has(k)) return cache.get(k);
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'><defs><filter id='s' x='-50%' y='-50%' width='200%' height='200%'><feDropShadow dx='0' dy='1' stdDeviation='1.1' flood-color='#000' flood-opacity='.3'/></filter></defs><path filter='url(#s)' d='M6.2 4.7 21.9 11.2c1.1.5 1.1 1.4 0 1.8l-6.3 2.3-2.4 6.4c-.4 1.1-1.4 1.1-1.8 0L4.8 6.1c-.4-1 .4-1.8 1.4-1.4Z' fill='${fill}' stroke='${edge}' stroke-width='1.9' stroke-linejoin='round'/></svg>`;
      const v = `url("data:image/svg+xml,${encodeURIComponent(svg)}") 5 5`; cache.set(k, v); return v;
    };
    const ink = () => ZLT.get() === 'dark' ? ['#f2f2f2', '#111'] : ['#111', '#fff'];
    const hex = c => { const m = /^#?([0-9a-f]{6})$/i.exec(c || ''); if (m) return '#' + m[1].toLowerCase(); const r = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c || ''); return r ? '#' + [r[1], r[2], r[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') : null; };
    let shown = '', x = 0, y = 0, tgt = null, raf = 0;
    const pick = () => {
      raf = 0; const t = tgt; if (!t || !t.closest) return;
      let c = null;
      const sn = t.closest('[data-sn]');
      if (sn && !t.closest('.nv, .btn')) c = sn.dataset.sn;
      else if (!t.closest('.nv, .btn, button, a, input, textarea')) {
        if (t.closest('#lbBig')) c = getComputedStyle($('#lb')).getPropertyValue('--cur').trim();
        else if (t.closest('.spectrum, .line, #lbLine')) { const i = document.elementsFromPoint(x, y).find(e => e.tagName === 'I' && e.style.background); c = i && i.style.background; }
        else { const p = t.closest('.dia .pt.on, .calls li.on'); if (p) c = getComputedStyle(p.closest('#parts') || p).getPropertyValue('--pc').trim(); }
      }
      c = hex(c);
      const [f, e] = c ? [c, '#fff'] : ink(), v = url(f, e);
      if (v !== shown) { shown = v; R.style.setProperty('--zc', v); }
    };
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY; tgt = e.target; if (!raf) raf = requestAnimationFrame(pick); }, { passive: true });
    addEventListener('zl-theme', () => { shown = ''; pick(); });
    new MutationObserver(() => { shown = ''; pick(); }).observe(R, { attributes: true, attributeFilter: ['data-theme'] });
    R.style.setProperty('--zc', shown = url(...ink()));
    R.classList.add('zc');
  })();
  function sweepSound(picks, lag, dusk, D) {
    const a = ctx(); if (!a || a.state !== 'running' && !navigator.userActivation?.hasBeenActive) return;
    // about fourteen of the bars sing as they land, in the order they fall
    const k = Math.min(14, picks.length), order = picks.map((c, i) => [c, lag[i]]).sort((x, y) => x[1] - y[1]);
    for (let j = 0; j < k; j++) {
      const [c, t] = order[Math.floor(j * order.length / k)], v = voiceOf(c);
      strike(dusk ? { ...v, tone: v.tone * .6 } : v, { vol: .022, len: .55, at: (t + D * .55) / 1000, wet: .7 });
    }
    // then the sky settles: low and warm going dark, high and open coming light
    const root = dusk ? 146.83 : 587.33, notes = dusk ? [0, 7, 14] : [0, 4, 7, 12];
    const at = (Math.max(...lag) + D) / 1000;
    notes.forEach((st, j) => strike({ f: root * Math.pow(2, st / 12), tone: dusk ? .15 : .7, mono: false }, { vol: dusk ? .04 : .03, len: dusk ? 2.6 : 1.8, at: at + j * .07, wet: .75 }));
    if (dusk) strike({ f: root / 2, tone: .05, mono: false }, { vol: .03, len: 2.8, at, wet: .5 });
  }

  // keep an eye on the sky while the page is open
  function skyCheck() { if (!window.ZLT || document.hidden) return; const w = ZLT.want(); if (w !== ZLT.get()) sweep(w); else themeLabel(); }
  setInterval(skyCheck, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(skyCheck, 400); });

  // which way the page slides: along the nav, left to right
  addEventListener('pagereveal', e => {
    if (!e.viewTransition) return;
    document.querySelectorAll('.enter').forEach(el => el.classList.remove('enter'));   // the slide is the entrance
    let from = -1; try { from = +(sessionStorage.getItem('zl-from') ?? -1); sessionStorage.removeItem('zl-from'); } catch { }
    // a prerendered page knows where it came from without asking storage
    try { const u = navigation.activation && navigation.activation.from && navigation.activation.from.url; if (u) { const fp = new URL(u).pathname.replace(/index\.html$/, ''); const k = PAGES.findIndex(p => p[0] === fp); if (k >= 0) from = k; } } catch { }
    const path = location.pathname.replace(/index\.html$/, '');
    const to = PAGES.findIndex(p => p[0] === path);
    try { e.viewTransition.types.add(from < 0 || to < 0 ? 'fade' : to >= from ? 'forward' : 'back'); } catch { }
  });

  /* ---------- one document: pages swap in place, so sound, theme and the bar never stop ----------
     Each page registers a mount function. Leaving a page aborts its signal, which takes every listener,
     observer and timer it set up with it. Anything the router can't handle is an ordinary page load. */
  const norm = p => p.replace(/index\.html$/, '');
  const isPage = p => PAGES.some(x => x[0] === norm(p));
  const reg = {}, waiting = {};
  let mounted = null, ctrl = null, swaps = 0, busy = null;
  const docs = new Map();
  function prime(path) {   // fetch the page and warm its styles and script, usually on hover
    path = norm(path || ''); if (!isPage(path) || docs.has(path)) return docs.get(path);
    const p = fetch(path, { credentials: 'same-origin' }).then(r => { if (!r.ok) throw 0; return r.text(); })
      .then(t => {
        const d = new DOMParser().parseFromString(t, 'text/html');
        $$('link[rel=stylesheet]', d.head).forEach(l => { const h = l.getAttribute('href'); if (!$(`link[rel=preload][href="${h}"],link[rel=stylesheet][href="${h}"]`)) { const k = document.createElement('link'); k.rel = 'preload'; k.as = 'style'; k.href = h; document.head.appendChild(k); } });
        $$('body script[src]', d).forEach(sc => { const h = sc.getAttribute('src'); if (!/site\.js/.test(h) && !$(`link[rel=preload][href="${h}"],script[src="${h}"]`)) { const k = document.createElement('link'); k.rel = 'preload'; k.as = 'script'; k.href = h; document.head.appendChild(k); } });
        return d;
      });
    p.catch(() => docs.delete(path));
    docs.set(path, p); return p;
  }
  function page(path, fn) {
    path = norm(path); reg[path] = fn;
    if (waiting[path]) { waiting[path](); delete waiting[path]; }
    else if (!mounted && norm(location.pathname) === path) {   // the page this visit started on
      const t = (performance.getEntriesByType('navigation')[0] || {}).type, y = history.state && history.state.y;
      mount(path, false).then(() => { if (y && (t === 'reload' || t === 'back_forward')) scrollTo(0, y); });
    }
  }
  async function mount(path, back) {
    ctrl = new AbortController(); mounted = path;
    if (history.scrollRestoration) history.scrollRestoration = 'manual';
    try { await reg[path]({ signal: ctrl.signal, back }); } catch (e) { console.error(e); }
  }
  function loadScript(src, path) {
    return new Promise((res, rej) => {
      if (reg[path]) return res();
      waiting[path] = res;
      const sc = document.createElement('script'); sc.src = src; sc.onerror = rej; document.body.appendChild(sc);
      setTimeout(() => rej(new Error('page script timed out')), 8000);
    });
  }
  const styles = d => $$('link[rel=stylesheet]', d.head).map(l => l.getAttribute('href'));
  const loadCss = href => new Promise(res => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.dataset.page = '1';
    l.onload = l.onerror = () => res(l); document.head.appendChild(l);
  });
  async function go(url, { push = true } = {}) {
    const path = norm(url.pathname);
    const from = PAGES.findIndex(p => p[0] === mounted), to = PAGES.findIndex(p => p[0] === path);
    let d;
    try { d = await prime(path); } catch { location.href = url.href; return; }
    // the next page's styles load before anything moves, so nothing flashes unstyled
    const want = styles(d), have = $$('link[rel=stylesheet]', document.head);
    const add = await Promise.all(want.filter(h => !have.some(l => l.getAttribute('href') === h)).map(loadCss));
    const drop = have.filter(l => !want.includes(l.getAttribute('href')));
    add.forEach(l => { l.disabled = true; });
    const src = ($$('body script[src]', d).map(s => s.getAttribute('src')).find(h => !/site\.js/.test(h)));
    try { if (!reg[path]) await loadScript(src, path); } catch { location.href = url.href; return; }
    const y = push ? 0 : ((history.state && history.state.y) || 0);
    const swap = async () => {
      if (ctrl) ctrl.abort();
      document.documentElement.style.overflow = '';
      try { getSelection().removeAllRanges(); } catch { }
      if (push) { try { history.replaceState({ ...(history.state || {}), y: scrollY }, ''); } catch { } history.pushState({ y: 0 }, '', url.href); }
      // everything but the bar is replaced with the next page's body
      const keep = $('#bar');
      [...document.body.children].forEach(n => { if (n !== keep && n.tagName !== 'SCRIPT') n.remove(); });
      const frag = document.createDocumentFragment();
      [...d.body.children].forEach(n => { if (n.id !== 'bar' && n.tagName !== 'SCRIPT') frag.appendChild(document.importNode(n, true)); });
      document.body.appendChild(frag);
      if (vt) $$('.enter').forEach(el => el.classList.remove('enter'));   // the slide is the entrance
      add.forEach(l => { l.disabled = false; }); drop.forEach(l => l.remove());
      document.title = d.title;
      const desc = $('meta[name=description]', d.head); if (desc && $('meta[name=description]')) $('meta[name=description]').setAttribute('content', desc.getAttribute('content'));
      setHere(path); swaps++;
      await mount(path, !push);
      scrollTo(0, y);
      if (push && url.hash) { const t = document.getElementById(decodeURIComponent(url.hash.slice(1))); if (t) t.scrollIntoView(); }
      const m = $('main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true }); }
    };
    const dir = from < 0 || to < 0 ? 'fade' : to >= from ? 'forward' : 'back';
    let vt = null;
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      try { vt = 'types' in ViewTransition.prototype ? document.startViewTransition({ update: swap, types: [dir] }) : document.startViewTransition(swap); }
      catch { vt = document.startViewTransition(swap); }
      try { await vt.updateCallbackDone; } catch { }
    } else await swap();
    if (to >= 0) fx.land(to);
  }
  function navTo(url, opts) {   // one change at a time; the latest click wins
    const run = () => go(url, opts).finally(() => { busy = null; if (next) { const n = next; next = null; navTo(n.url, n.opts); } });
    if (busy) { next = { url, opts }; return; }
    busy = run();
  }
  let next = null;
  addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !mounted) return;
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target && a.target !== '_self' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !isPage(url.pathname)) return;
    if (norm(url.pathname) === mounted) { if (url.hash || url.search !== location.search) return; e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); return; }
    e.preventDefault(); navTo(url);
  });
  addEventListener('popstate', () => {
    if (!mounted) return;
    const p = norm(location.pathname);
    if (p === mounted) return;            // a hash change on the same page: the page handles it
    if (!isPage(p)) { location.reload(); return; }
    navTo(new URL(location.href), { push: false });
  });
  // keep where you were on this page for when you come back to it
  let ys; addEventListener('scroll', () => { clearTimeout(ys); ys = setTimeout(() => { try { history.replaceState({ ...(history.state || {}), y: scrollY }, ''); } catch { } }, 150); }, { passive: true });
  // once the first page is in, fetch the others quietly so every change is instant
  (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => PAGES.forEach(p => prime(p[0])), { timeout: 3000 });

  window.ZL = {
    $, $$, esc, toast, copy, load, ICON, MARK, sweep, lineColours,
    sound: { ctx, voiceOf, strike, on: soundOn, set: setSound, live, fx, SPK },
    page, swapped: () => swaps > 0,
    async boot(here) {
      const c = await load();
      if ($('#bar .nav')) setHere(here); else bar(c, here);
      if (!$('body > .foot')) footer(c);
      return c;
    }
  };
})();
