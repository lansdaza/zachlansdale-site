/* Side A: every frame on the wall pressed into one record.
   The frames sit on a spiral groove in colour order, the needle plays them, and each colour is a note.
   It is written to sound good whatever the colours are: everything is in A minor pentatonic over a
   chord loop, the chords follow the colours (warm, green, blue, pink), greys turn into percussion,
   and a drum kit holds it all together. One turn of the record is four bars.
   You can play it too: grab the record to scratch, tap around it to jam in key, mute the parts to remix. */
(() => {
  if (window.ZLScore) return;
  const BPM = 92, TURN = 64, SPB = 60 / BPM / 4, SWING = .18;
  const mtof = n => 440 * Math.pow(2, (n - 69) / 12);
  const PENT = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81];                 // A minor pentatonic, two octaves
  const CH = {                                                                  // bass root, pad voicing
    Am: [45, [57, 60, 64]], F: [41, [57, 60, 65]], C: [48, [55, 60, 64]], G: [43, [55, 59, 62]], Em: [40, [55, 59, 64]], Dm: [38, [57, 62, 65]]
  };
  const PROG = { warm: ['Am', 'F', 'C', 'G'], green: ['C', 'G', 'Am', 'F'], blue: ['F', 'G', 'Em', 'Am'], pink: ['Am', 'Em', 'F', 'G'], mono: ['Am', 'F', 'Am', 'G'] };
  const RHY = ['x..x..x...x..x..', 'x..x.x..x..x.x..', 'x.x..x.xx..x.x..', 'x.xx.x.x.xx.x.x.'];
  const MOTIF = [0, 2, 4, 2, 1, 3, 2, 0];
  const KICK = ['x.........x.....', 'x......x..x.....'], SNARE = '....x.......x...';
  const JAMKEYS = 'asdfghjkl;\'';
  const isMono = f => f.sat < .18 || f.lit < .1 || f.lit > .93;
  const byColour = (a, b) => (isMono(a) - isMono(b)) || (isMono(a) ? b.lit - a.lit : (a.hue - b.hue) || (b.lit - a.lit));
  const ICON = {
    play: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11l9.5-5.5z"/></svg>',
    pause: '<svg viewBox="0 0 16 16" fill="currentColor"><rect x="3.5" y="2.5" width="3" height="11" rx="1"/><rect x="9.5" y="2.5" width="3" height="11" rx="1"/></svg>',
    x: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m4 4 8 8M12 4l-8 8"/></svg>'
  };

  let root = null;
  window.ZLScore = { open };

  async function open({ autoplay = true } = {}) {
    if (root) return;
    const { esc } = ZL;
    const C = await ZL.load();
    const B = Object.fromEntries((C.brands || []).map(b => [b.id, b]));
    const F = (C.frames || []).filter(f => B[f.p] && f.c).slice().sort(byColour);
    if (!F.length) return;
    const N = F.length, TURNS = Math.ceil(N / TURN), TOTAL = TURNS * TURN;
    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

    /* ---------- each turn gets a mood from its colours ---------- */
    const moods = Array.from({ length: TURNS }, (_, t) => {
      const s = F.slice(t * TURN, t * TURN + TURN), col = s.filter(f => !isMono(f));
      if (col.length < s.length / 2) return 'mono';
      const x = col.reduce((a, f) => a + Math.cos(f.hue * Math.PI / 180), 0), y = col.reduce((a, f) => a + Math.sin(f.hue * Math.PI / 180), 0);
      const h = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
      return h < 55 || h >= 335 ? 'warm' : h < 165 ? 'green' : h < 265 ? 'blue' : 'pink';
    });
    const sats = Array.from({ length: TOTAL / 16 }, (_, b) => { const s = F.slice(b * 16, b * 16 + 16).filter(f => !isMono(f)); return s.length ? s.reduce((a, f) => a + f.sat, 0) / s.length : 0; });
    const chordAt = k => CH[PROG[moods[Math.floor(((k % TOTAL) + TOTAL) % TOTAL / TURN)]][Math.floor((((k % TURN) + TURN) % TURN) / 16)]];

    /* ---------- the room ---------- */
    root = document.createElement('div'); root.className = 'sideA'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Side A: every frame, played as a record');
    root.innerHTML = `<style>
      .sideA{position:fixed;inset:0;z-index:120;background:#080808;color:#f2f2f0;font-family:var(--f);animation:saIn .8s var(--ease) both;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
      @keyframes saIn{from{opacity:0}}
      .sideA canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab}
      .sideA canvas.grab{cursor:grabbing}
      .sideA .sa-tl{position:absolute;left:24px;top:calc(20px + env(safe-area-inset-top));display:flex;flex-direction:column;gap:6px;pointer-events:none}
      .sideA .sa-tr{position:absolute;right:20px;top:calc(18px + env(safe-area-inset-top));display:flex;gap:8px}
      .sideA .sa-lb{font:400 11px/1.3 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.5)}
      .sideA .sa-tl b{font:500 clamp(24px,2.6vw,36px)/1 var(--f);letter-spacing:-.03em;color:#fff}
      .sideA button{height:44px;min-width:44px;padding:0 16px;border-radius:16px;background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;font:400 14px/1 var(--f);display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:background .2s,color .2s,box-shadow .2s,opacity .2s}
      .sideA button:hover{background:rgba(255,255,255,.16)}
      .sideA button svg{width:15px;height:15px}
      .sideA .sa-bot{position:absolute;left:20px;right:20px;bottom:calc(18px + env(safe-area-inset-bottom));display:flex;align-items:flex-end;justify-content:space-between;gap:16px;pointer-events:none}
      .sideA .sa-bot>*{pointer-events:auto}
      .sideA .sa-now{display:flex;align-items:center;gap:12px;min-width:0;padding:8px 16px 8px 8px;border-radius:20px;background:rgba(255,255,255,.06);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);pointer-events:none}
      .sideA .sa-now .lg{width:40px;height:40px;border-radius:50%;overflow:hidden;flex:none;background:#222;box-shadow:0 0 0 2px var(--c,#333)}
      .sideA .sa-now .lg img{width:100%;height:100%;object-fit:cover}
      .sideA .sa-now b{display:block;font:500 16px/1.2 var(--f);letter-spacing:-.01em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .sideA .sa-now span{font:400 10.5px/1.4 var(--mono);letter-spacing:.06em;color:rgba(255,255,255,.5);text-transform:uppercase;white-space:nowrap}
      .sideA .sa-mix{display:flex;gap:4px;padding:4px;border-radius:18px;background:rgba(255,255,255,.06);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
      .sideA .sa-mix button{height:38px;padding:0 13px;border-radius:14px;background:transparent;font-size:13px;color:rgba(255,255,255,.4)}
      .sideA .sa-mix button i{width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.5}
      .sideA .sa-mix button[aria-pressed=true]{background:rgba(255,255,255,.14);color:#fff}
      .sideA .sa-mix button[aria-pressed=true] i{opacity:1;background:var(--c);box-shadow:0 0 10px var(--c)}
      .sideA .sa-mix kbd{font:400 10px var(--mono);opacity:.4}
      .sideA .sa-tip{position:absolute;left:50%;bottom:calc(92px + env(safe-area-inset-bottom));transform:translateX(-50%);font:400 11px/1.4 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.55);white-space:nowrap;transition:opacity 1s;pointer-events:none;text-align:center}
      .sideA .sa-big{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:64px;padding:0 28px;border-radius:22px;background:#fff;color:#000;font-size:16px;box-shadow:0 10px 60px rgba(0,0,0,.6)}
      .sideA .sa-big:hover{background:#fff}
      @media (max-width:760px){
        .sideA .sa-tl{left:16px}.sideA .sa-tr{right:12px}
        .sideA .sa-bot{left:10px;right:10px;flex-direction:column;align-items:stretch;gap:8px}
        .sideA .sa-mix{justify-content:space-between}.sideA .sa-mix button{flex:1;padding:0 6px}.sideA .sa-mix kbd{display:none}
        .sideA .sa-tip{bottom:calc(132px + env(safe-area-inset-bottom));white-space:normal;width:86%}
      }
    </style>
    <canvas aria-hidden="true"></canvas>
    <div class="sa-tl"><span class="sa-lb">ZL-1 · Side A</span><b>Every frame, played</b><span class="sa-lb">${N} frames · ${BPM} bpm</span></div>
    <div class="sa-tr"><button type="button" data-pp aria-label="Pause"></button><button type="button" data-x aria-label="Close">${ICON.x}</button></div>
    <div class="sa-tip">${fine ? 'Grab the record to scratch · tap around it or press A to L to play along' : 'Drag the record to scratch · tap around it to play along'}</div>
    <div class="sa-bot"><div class="sa-now"><span class="lg" data-lg></span><div><b data-n></b><span data-m></span></div></div>
      <div class="sa-mix" role="group" aria-label="Parts">${[['drums', 'Drums', '#ff6a2b'], ['bass', 'Bass', '#7b61ff'], ['chords', 'Chords', '#3ccf91'], ['melody', 'Melody', '#3aa0ff']].map(([k, l, c], i) => `<button type="button" data-part="${k}" aria-pressed="true" style="--c:${c}"><i></i>${l}<kbd>${i + 1}</kbd></button>`).join('')}</div></div>`;
    document.body.appendChild(root);
    const cv = root.querySelector('canvas'), g = cv.getContext('2d'), ppB = root.querySelector('[data-pp]'), tip = root.querySelector('.sa-tip');
    const prevFocus = document.activeElement;
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => { if (tip) tip.style.opacity = '0'; }, 9000);

    /* ---------- the instruments ---------- */
    const a = ZL.sound.ctx(); if (!a) { root.remove(); root = null; document.documentElement.style.overflow = ''; return; }
    const master = a.createGain(); master.gain.value = 0;
    const comp = a.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .18;
    const lim = a.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08;
    const an = a.createAnalyser(); an.fftSize = 256; an.smoothingTimeConstant = .78; const bins = new Uint8Array(an.frequencyBinCount);
    master.connect(comp); comp.connect(lim); lim.connect(a.destination); lim.connect(an);
    master.gain.setTargetAtTime(.62, a.currentTime, .15);
    const len = Math.floor(a.sampleRate * 2.4), ir = a.createBuffer(2, len, a.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
    const verb = a.createConvolver(); verb.buffer = ir; const vret = a.createGain(); vret.gain.value = .28; verb.connect(vret); vret.connect(master);
    const dly = a.createDelay(1); dly.delayTime.value = SPB * 3; const fb = a.createGain(); fb.gain.value = .32; const dlp = a.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2400;
    dly.connect(dlp); dlp.connect(fb); fb.connect(dly); const dret = a.createGain(); dret.gain.value = .35; dlp.connect(dret); dret.connect(master); dret.connect(verb);
    const duck = a.createGain(); duck.connect(master); const duckSend = a.createGain(); duckSend.gain.value = .5; duck.connect(duckSend); duckSend.connect(verb);
    // one fader per part, so the mix buttons can pull them in and out
    const bus = k => { const gg = a.createGain(); return gg; };
    const P = { drums: bus(), bass: bus(), chords: bus(), melody: bus() }, ON = { drums: true, bass: true, chords: true, melody: true };
    P.drums.connect(master); P.bass.connect(duck); P.chords.connect(duck); P.melody.connect(master); P.melody.connect(dly); P.melody.connect(verb);
    const jam = a.createGain(); jam.gain.value = 1; jam.connect(master); jam.connect(dly); jam.connect(verb);
    const noise = a.createBuffer(1, a.sampleRate, a.sampleRate); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const env = (p, t, v, at, dec) => { p.setValueAtTime(0, t); p.linearRampToValueAtTime(v, t + at); p.exponentialRampToValueAtTime(.0001, t + at + dec); };
    const voice = (type, f, t, dur, to, gainV, at, filt) => {
      const o = a.createOscillator(), gg = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
      env(gg.gain, t, gainV, at, dur); o.connect(filt || gg); if (filt) filt.connect(gg); gg.connect(to); o.start(t); o.stop(t + at + dur + .05); return gg;
    };
    const pulse = [];
    function kick(t, v = 1) {
      const o = a.createOscillator(), gg = a.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(44, t + .13);
      env(gg.gain, t, .9 * v, .002, .38); o.connect(gg); gg.connect(P.drums); o.start(t); o.stop(t + .45);
      if (ON.drums) { duck.gain.cancelScheduledValues(t); duck.gain.setValueAtTime(.32, t); duck.gain.linearRampToValueAtTime(1, t + .24); pulse.push(t); }
    }
    function nz(t, dur, hp, v, to, bp) {
      const s = a.createBufferSource(); s.buffer = noise; const f = a.createBiquadFilter(); f.type = bp ? 'bandpass' : 'highpass'; f.frequency.value = hp; if (bp) f.Q.value = bp;
      const gg = a.createGain(); env(gg.gain, t, v, .001, dur); s.connect(f); f.connect(gg); gg.connect(to); s.start(t, Math.random() * .5); s.stop(t + dur + .05); return gg;
    }
    function snare(t) { nz(t, .19, 1300, .32, P.drums).connect(verb); voice('triangle', 190, t, .1, P.drums, .22, .001); }
    function hat(t, v = .1, open = false) { nz(t, open ? .26 : .035, 7200, v, P.drums); }
    function knock(t, f, to = P.drums) { voice('sine', 260 + f.lit * 520, t, .09, to, .22, .001); nz(t, .03, 1800 + f.lit * 1500, .12, to, 6); }
    function bass(t, n, dur) {
      const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(260, t + dur);
      voice('sawtooth', mtof(n), t, dur, P.bass, .16, .006, lp); voice('sine', mtof(n - 12), t, dur, P.bass, .22, .006);
    }
    function pad(t, notes, dur, bright, lift = 1) {
      notes.forEach(n => [-6, 6].forEach(d => {
        const o = a.createOscillator(), gg = a.createGain(), lp = a.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = mtof(n); o.detune.value = d;
        lp.type = 'lowpass'; lp.frequency.value = 500 + bright * 1500; lp.Q.value = .4;
        gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(.014 * lift, t + .6); gg.gain.setValueAtTime(.014 * lift, t + dur - .2); gg.gain.exponentialRampToValueAtTime(.0001, t + dur + 1.1);
        o.connect(lp); lp.connect(gg); gg.connect(P.chords); o.start(t); o.stop(t + dur + 1.2);
      }));
    }
    function pluck(t, n, v, tone, to = P.melody) {
      const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1400 + tone * 3800, t); lp.frequency.exponentialRampToValueAtTime(600, t + .45);
      voice('triangle', mtof(n), t, .55, to, v, .004, lp);
      voice('sine', mtof(n + 12), t, .3, to, v * .35, .004);
    }

    /* ---------- the score ---------- */
    const pcs = k => chordAt(k)[1].map(n => n % 12);
    function noteFor(f, k) {
      let i = Math.round(f.hue / 72) % 5 + (f.lit > .62 ? 5 : 0) + MOTIF[((k % 8) + 8) % 8];
      i = Math.max(0, Math.min(PENT.length - 1, i));
      if (k % 4 === 0) { const want = pcs(k); let best = i; for (let d = 0; d < 4; d++) { for (const j of [i - d, i + d]) if (PENT[j] && want.includes(PENT[j] % 12)) { best = j; d = 9; break; } } i = best; }
      return PENT[i];
    }
    const hits = new Map(), flung = [];
    function step(k, t) {
      const turn = Math.floor(k / TURN), s = k % 16, bar = Math.floor(k / 16), barInTurn = bar % 4, mood = moods[turn];
      const intro = turn === 0, f = F[k], ch = chordAt(k);
      if (s === 0 && mood !== 'mono') pad(t, ch[1], 16 * SPB, sats[bar] || .3, intro ? 1.8 : 1);
      if (!intro) {
        if (s === 0) bass(t, ch[0], SPB * 5);
        else if (s === 6 || s === 10) bass(t, ch[0], SPB * 1.6);
        else if (s === 14 && barInTurn % 2) bass(t, ch[0] + 12, SPB * 1.2);
        if (KICK[barInTurn % 2][s] === 'x') kick(t);
        if (SNARE[s] === 'x') snare(t);
        if (s % 2 === 0) hat(t, s % 4 === 2 ? .09 : .05);
        else if (f && isMono(f)) hat(t, .03);
        if (s === 14 && barInTurn === 3) hat(t, .07, true);
      } else { if (s === 0 || s === 8) hat(t, .04); if (s === 0 && barInTurn >= 2) bass(t, ch[0], SPB * 8); }
      if (!f) return;
      if (isMono(f)) { if (mood === 'mono' ? RHY[3][s] === 'x' : s % 4 === 3) { knock(t, f); hit(k, t, P.drums); } return; }
      const r = RHY[Math.min(3, Math.floor((sats[bar] || 0) * 4.2))];
      if (r[s] === 'x') { pluck(t, noteFor(f, k), (.1 + f.sat * .06) * (intro ? 1.5 : 1), f.sat); hit(k, t, P.melody, true); }
      else if (f.sat > .82 && s % 2 === 1 && !intro) { pluck(t, noteFor(f, k) + 12, .035, f.sat); hit(k, t, P.melody); }
    }
    // every note lights its groove; the main melody notes also throw their frame off the record
    function hit(k, t, part, fling) { if ((part === P.drums && !ON.drums) || (part === P.melody && !ON.melody)) return; hits.set(k, t); if (fling) flung.push({ k, t, done: false }); }

    /* ---------- the clock ---------- */
    let playing = false, next = 0, nextT = 0, t0 = 0, held = 0, timer = 0;
    const swing = k => (k % 2 ? SWING * SPB : 0);
    function tick() {
      if (!root || !document.body.contains(root)) return close();
      while (nextT < a.currentTime + .14) { step(next, nextT + swing(next)); next = (next + 1) % TOTAL; nextT += SPB; }
    }
    function play(from = held) {
      if (playing) return; a.resume && a.resume();
      playing = true; next = Math.ceil(from) % TOTAL; nextT = a.currentTime + .06; t0 = nextT - next * SPB;
      timer = setInterval(tick, 25); tick(); ppB.innerHTML = ICON.pause; ppB.setAttribute('aria-label', 'Pause');
      const big = root.querySelector('.sa-big'); if (big) big.remove();
    }
    function pause() { if (!playing) return; held = pos(); playing = false; clearInterval(timer); ppB.innerHTML = ICON.play; ppB.setAttribute('aria-label', 'Play'); }
    const wrap = x => ((x % TOTAL) + TOTAL) % TOTAL;
    const pos = () => playing ? wrap((a.currentTime - t0) / SPB) : held;
    function seek(k) { const was = playing; if (was) { clearInterval(timer); playing = false; } held = wrap(k); if (was) play(held); }
    ppB.onclick = () => playing ? pause() : play();
    root.querySelector('[data-x]').onclick = () => close();

    /* the mix: four parts, in and out */
    const mixB = [...root.querySelectorAll('[data-part]')];
    const toggle = k => { const b = mixB.find(x => x.dataset.part === k), on = !ON[k]; ON[k] = on; b.setAttribute('aria-pressed', on); P[k].gain.setTargetAtTime(on ? 1 : 0, a.currentTime, .04); };
    mixB.forEach(b => b.onclick = () => toggle(b.dataset.part));

    /* ---------- playing along: taps and keys, always in key ---------- */
    const ripples = [];
    function jamNote(idx, x, y) {
      const p = pos(), k = Math.floor(p), f = F[Math.min(N - 1, k)] || F[0];
      const want = pcs(k), base = Math.max(0, Math.min(PENT.length - 1, idx));
      let n = PENT[base]; if (!want.includes(n % 12) && Math.random() < .5) { const j = PENT.findIndex((m, i) => i >= base && want.includes(m % 12)); if (j >= 0) n = PENT[j]; }
      const t = a.currentTime + .005; pluck(t, n, .13, .9, jam);
      const col = jamCol(idx);
      ripples.push({ x, y, c: col, t: performance.now() });
      for (let i = 0; i < 10; i++) sparks.push({ x, y, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 5 - 1, c: col, life: 1 });
    }
    const jamCol = idx => { const k = Math.floor(pos()); const f = F[wrap(k + idx * 3) | 0] || F[0]; return isMono(f) ? '#ffffff' : f.c; };

    /* ---------- drawing ---------- */
    const imgs = new Map();
    const img = f => { if (!f) return null; let im = imgs.get(f.id); if (!im) { im = new Image(); im.decoding = 'async'; im.src = f.src; imgs.set(f.id, im); } return im; };
    const sparks = [], cards = [];
    let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0, grain = null;
    function size() {
      dpr = Math.min(2, devicePixelRatio || 1); W = root.clientWidth; H = root.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const narrow = W < 760;
      R = Math.min(W * (narrow ? .42 : .4), (H - (narrow ? 250 : 210)) * .5); cx = W / 2; cy = narrow ? Math.min(H * .46, 70 + (H - 250) / 2 + 60) : H / 2 + 4;
      // film grain, made once
      const gc = document.createElement('canvas'); gc.width = gc.height = 160; const gx = gc.getContext('2d'), id = gx.createImageData(160, 160);
      for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 18; }
      gx.putImageData(id, 0, 0); grain = g.createPattern(gc, 'repeat');
    }
    size(); addEventListener('resize', size);
    const ROUT = () => R * .955, RIN = () => R * .46;
    const gap = () => (ROUT() - RIN()) / TURNS;
    const rOf = i => ROUT() - (i / TURN) * gap();
    const hexA = (hex, al) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${al})`; };
    const MONO = (getComputedStyle(document.documentElement).getPropertyValue('--mono') || 'monospace').trim();
    const RING = `ZL-1 · SIDE A · EVERY FRAME · ${N} FRAMES · ${BPM} BPM · MADE WITH THE PRIMARY CREW · `;
    let lastLabel = -1, raf = 0, label = { im: null, prev: null, at: 0 }, smooth = 0, spin = 0, lastNow = performance.now();
    const grab = { on: false, a: 0, moved: 0, was: false, last: 0, v: 0 };

    function draw() {
      raf = requestAnimationFrame(draw);
      const tnow = performance.now(), dt = Math.min(.05, (tnow - lastNow) / 1000); lastNow = tnow;
      const p = pos(), now = a.currentTime, rot = -(p / TURN) * Math.PI * 2;
      const k = Math.floor(p) % TOTAL, cur = F[Math.min(N - 1, k)];
      while (pulse.length && pulse[0] < now - .6) pulse.shift();
      const past = pulse.filter(t => t <= now), kickAge = past.length ? now - past[past.length - 1] : 1;
      const thump = playing && kickAge < .35 ? Math.pow(1 - kickAge / .35, 2) : 0;
      an.getByteFrequencyData(bins);
      let lvl = 0; for (let i = 2; i < 40; i++) lvl += bins[i]; lvl /= 38 * 255; smooth += (lvl - smooth) * .2;

      // background: the colour under the needle and the one a bar ahead, breathing with the mix
      g.fillStyle = '#080808'; g.fillRect(0, 0, W, H);
      const ahead = F[Math.min(N - 1, (k + 16) % N)];
      const bg1 = g.createRadialGradient(cx - R * .6, cy - R * .4, 0, cx - R * .6, cy - R * .4, Math.max(W, H) * .8);
      bg1.addColorStop(0, hexA(cur.c, .26 + smooth * .25 + thump * .1)); bg1.addColorStop(1, 'rgba(8,8,8,0)');
      g.fillStyle = bg1; g.fillRect(0, 0, W, H);
      const bg2 = g.createRadialGradient(cx + R * .9, cy + R * .7, 0, cx + R * .9, cy + R * .7, Math.max(W, H) * .7);
      bg2.addColorStop(0, hexA(ahead.c, .18 + smooth * .15)); bg2.addColorStop(1, 'rgba(8,8,8,0)');
      g.fillStyle = bg2; g.fillRect(0, 0, W, H);

      // frames thrown off the record: they leave from the needle and drift away, spinning slowly
      for (const fl of flung) if (!fl.done && fl.t <= now) {
        fl.done = true; const f = F[fl.k], im = img(f);
        // flung the way the record turns: off to the left, then arcing down and round the outside
        const sp = 170 + Math.random() * 110, out = 30 + Math.random() * 60;
        cards.push({ f, im, x: cx - R * .1, y: cy - R * .96, vx: -sp, vy: -out, r: (Math.random() - .5) * .5, vr: -(.15 + Math.random() * .5), born: tnow, life: 4200 + Math.random() * 1600, spd: 110 + Math.random() * 80, s: .6 + f.sat * .45, ox: cx, oy: cy });
      }
      for (let i = flung.length - 1; i >= 0; i--) if (flung[i].done || now - flung[i].t > 2) flung.splice(i, 1);
      while (cards.length > 22) cards.shift();
      const CW = Math.max(74, Math.min(200, R * .4));
      for (let i = cards.length - 1; i >= 0; i--) {
        const c = cards[i], age = (tnow - c.born) / c.life; if (age >= 1) { cards.splice(i, 1); continue; }
        // a soft pull toward the middle keeps them orbiting the record instead of leaving the screen
        const dx = c.x - cx, dy = c.y - cy, dd = Math.hypot(dx, dy) || 1, ax = W / 2 - CW * .45, ay = H / 2 - CW * .4, want = Math.max(R * 1.12, Math.min(R * 1.6, 1 / Math.hypot(dx / dd / ax, dy / dd / ay)));
        const pull = (dd - want) / R * 90; c.vx -= dx / dd * pull * dt; c.vy -= dy / dd * pull * dt;
        const tx2 = dy / dd, ty2 = -dx / dd, vt = c.vx * tx2 + c.vy * ty2, push = (c.spd - vt) * 1.6;   // keep them circling the way the record turns
        c.vx += tx2 * push * dt; c.vy += ty2 * push * dt;
        c.x += c.vx * dt; c.y += c.vy * dt; c.vx *= .993; c.vy *= .993; c.r += c.vr * dt;
        const al = age < .12 ? age / .12 : 1 - Math.pow((age - .12) / .88, 1.6), sc = (.35 + .65 * Math.min(1, age * 3)) * c.s;
        const w = CW * sc, h = c.im && c.im.naturalWidth ? w * c.im.naturalHeight / c.im.naturalWidth : w * .66;
        g.save(); g.translate(c.x, c.y); g.rotate(c.r); g.globalAlpha = Math.max(0, al);
        g.shadowColor = hexA(c.f.c, .6); g.shadowBlur = 30;
        rr(-w / 2, -h / 2, w, h, Math.max(4, w * .05)); g.fillStyle = c.f.c; g.fill(); g.shadowBlur = 0;
        if (c.im && c.im.complete && c.im.naturalWidth) { g.save(); rr(-w / 2, -h / 2, w, h, Math.max(4, w * .05)); g.clip(); g.drawImage(c.im, -w / 2, -h / 2, w, h); g.restore(); }
        g.restore();
      }
      g.globalAlpha = 1;

      // the halo: the music as bars around the record, each one the colour of the frame beside it
      g.save(); g.translate(cx, cy);
      const NB = 120, segA = Math.PI * 2 / NB;
      for (let i = 0; i < NB; i++) {
        const bi = 2 + Math.floor(Math.abs(Math.sin(i * 1.7)) * 54), v = bins[bi] / 255;
        const ang = i * segA + rot * .5, f = F[Math.floor(i / NB * Math.min(N, TURN * 2) + k) % N];
        const r0 = R * 1.03, r1 = r0 + 4 + v * v * R * .32 + thump * 6;
        g.strokeStyle = hexA(isMono(f) ? '#ffffff' : f.c, .25 + v * .7); g.lineWidth = Math.max(1.5, R * .012); g.lineCap = 'round';
        g.beginPath(); g.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0); g.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1); g.stroke();
      }

      // the record, bumped by the kick
      const bump = 1 + thump * .014; g.scale(bump, bump);
      g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 60; g.shadowOffsetY = 20;
      g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.fillStyle = '#0e0e0e'; g.fill();
      g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0;
      g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.04)';
      for (let r = R * .45; r < R * .995; r += 2.6) { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); }
      // the groove: every frame, in colour order, spiralling in
      const seg = Math.PI * 2 / TURN, gp = gap(), lw = Math.max(1.5, gp * .8);
      g.lineCap = 'butt';
      for (let i = 0; i < N; i++) {
        const f = F[i], ang = -Math.PI / 2 + (i - p) * seg, r = rOf(i);
        const d = wrap(i - p + TOTAL / 2) - TOTAL / 2, played = d < -.5;
        let ex = 0; const h = hits.get(i); if (h !== undefined) { const age = now - h; if (age >= 0 && age < .55) ex = 1 - age / .55; else if (age > 6) hits.delete(i); }
        const under = Math.abs(d) < .6;
        g.globalAlpha = under ? 1 : played ? .42 : .9; g.strokeStyle = f.c; g.lineWidth = lw * (1 + ex * .5);
        g.beginPath(); g.arc(0, 0, r, ang - seg * .46, ang + seg * .46); g.stroke();
        if (ex > 0 || under) { g.globalAlpha = Math.max(ex, under ? .5 : 0) * .55; g.lineWidth = lw * 2.6; g.beginPath(); g.arc(0, 0, r, ang - seg * .6, ang + seg * .6); g.stroke(); }
      }
      g.globalAlpha = 1;
      // light on vinyl: two soft highlights that stay put while the record turns under them
      if (g.createConicGradient) {
        const sh = g.createConicGradient(-Math.PI / 4, 0, 0);
        sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(.06, 'rgba(255,255,255,.10)'); sh.addColorStop(.14, 'rgba(255,255,255,0)');
        sh.addColorStop(.5, 'rgba(255,255,255,0)'); sh.addColorStop(.56, 'rgba(255,255,255,.07)'); sh.addColorStop(.64, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
        g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.arc(0, 0, R * .4, 0, Math.PI * 2, true); g.fillStyle = sh; g.fill('evenodd');
      }
      // the label: the frame under the needle, spinning with the record, words printed round the edge
      const LR = R * .37;
      if (k !== lastLabel) { lastLabel = k; const im = img(cur); if (im !== label.im) { label.prev = label.im; label.im = im; label.at = tnow; } for (let j = 1; j < 6; j++) img(F[(k + j) % N]); setNow(cur, k); }
      g.save(); g.rotate(rot);
      g.beginPath(); g.arc(0, 0, R * .445, 0, Math.PI * 2); g.fillStyle = '#0b0b0b'; g.fill();
      g.font = `400 ${Math.max(7, R * .026)}px ${MONO}`; g.fillStyle = 'rgba(255,255,255,.38)'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const rr2 = R * .408, chars = [...RING], step2 = (Math.PI * 2) / chars.length;
      chars.forEach((ch, i) => { g.save(); g.rotate(i * step2); g.translate(0, -rr2); g.fillText(ch, 0, 0); g.restore(); });
      g.beginPath(); g.arc(0, 0, LR, 0, Math.PI * 2); g.save(); g.clip();
      g.fillStyle = cur.c; g.fillRect(-LR, -LR, LR * 2, LR * 2);
      const fade = Math.min(1, (tnow - label.at) / 240);
      if (label.prev && label.prev.complete && label.prev.naturalWidth && fade < 1) cover(label.prev, LR, 1);
      if (label.im && label.im.complete && label.im.naturalWidth) cover(label.im, LR, fade);
      const lg = g.createRadialGradient(0, 0, LR * .2, 0, 0, LR); lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = lg; g.fillRect(-LR, -LR, LR * 2, LR * 2);
      g.restore(); g.restore();
      g.beginPath(); g.arc(0, 0, Math.max(4, R * .02), 0, Math.PI * 2); g.fillStyle = '#d9d9d6'; g.fill();
      g.beginPath(); g.arc(0, 0, Math.max(2, R * .009), 0, Math.PI * 2); g.fillStyle = '#080808'; g.fill();
      g.restore();

      // the tone arm: base, arm, headshell, riding in from the edge as the record plays
      const tipR = rOf(p) * bump, tx = cx + Math.min(10, R * .02), ty = cy - tipR, px = Math.min(cx + R * 1.06, W - Math.max(26, R * .1)), py = cy - R * .98;
      g.save();
      g.beginPath(); g.arc(px, py, R * .085, 0, Math.PI * 2); g.fillStyle = '#161616'; g.fill(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; g.stroke();
      g.beginPath(); g.arc(px, py, R * .035, 0, Math.PI * 2); g.fillStyle = '#bdbdb8'; g.fill();
      const ang2 = Math.atan2(ty - py, tx - px), back = R * .12;
      g.lineCap = 'round'; g.strokeStyle = '#d8d8d4'; g.lineWidth = Math.max(2, R * .012);
      g.beginPath(); g.moveTo(px - Math.cos(ang2) * back, py - Math.sin(ang2) * back); g.lineTo(tx - Math.cos(ang2) * R * .06, ty - Math.sin(ang2) * R * .06); g.stroke();
      g.beginPath(); g.arc(px - Math.cos(ang2) * back, py - Math.sin(ang2) * back, R * .028, 0, Math.PI * 2); g.fillStyle = '#9a9a96'; g.fill();
      g.translate(tx, ty); g.rotate(ang2); g.fillStyle = '#e8e8e4'; rr(-R * .07, -R * .022, R * .08, R * .044, 3); g.fill();
      g.restore();
      g.beginPath(); g.arc(tx, ty, 3 + thump * 3, 0, Math.PI * 2); g.fillStyle = cur.c; g.shadowColor = cur.c; g.shadowBlur = 16; g.fill(); g.shadowBlur = 0;

      // sparks and ripples from playing along
      for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vy += .08; s.life -= dt * 1.4; if (s.life <= 0) { sparks.splice(i, 1); continue; } g.globalAlpha = s.life; g.fillStyle = s.c; g.beginPath(); g.arc(s.x, s.y, 2.2, 0, Math.PI * 2); g.fill(); }
      for (let i = ripples.length - 1; i >= 0; i--) { const r = ripples[i], age = (tnow - r.t) / 900; if (age >= 1) { ripples.splice(i, 1); continue; } g.globalAlpha = 1 - age; g.strokeStyle = r.c; g.lineWidth = 2; g.beginPath(); g.arc(r.x, r.y, 8 + age * 70, 0, Math.PI * 2); g.stroke(); }
      g.globalAlpha = 1;
      if (grain) { g.fillStyle = grain; g.fillRect(0, 0, W, H); }
    }
    function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function cover(im, LR, alpha) {
      const s = Math.max((LR * 2) / im.naturalWidth, (LR * 2) / im.naturalHeight);
      g.globalAlpha = alpha; g.drawImage(im, -im.naturalWidth * s / 2, -im.naturalHeight * s / 2, im.naturalWidth * s, im.naturalHeight * s); g.globalAlpha = 1;
    }
    function setNow(f, k) {
      const b = B[f.p] || {}, cvr = (C.frames || []).find(x => x.p === f.p && x.cover);
      const lg = root.querySelector('[data-lg]'); lg.style.setProperty('--c', f.c);
      const src = b.logo || (cvr && cvr.src) || '';
      if (lg.dataset.src !== src) { lg.dataset.src = src; lg.innerHTML = src ? `<img src="${esc(src)}" alt="">` : ''; }
      root.querySelector('[data-n]').textContent = b.n || '';
      root.querySelector('[data-m]').textContent = `${f.c.toUpperCase()} · ${Math.min(N, k + 1)} of ${N} · turn ${Math.floor(k / TURN) + 1}/${TURNS}`;
    }
    draw();

    /* ---------- hands on: grab to scratch, tap the groove to drop the needle, tap around to play ---------- */
    let scr = null, lastNote = -1, lastNoteT = 0;
    function scratchOn() {
      const s = a.createBufferSource(); s.buffer = noise; s.loop = true;
      const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2.5; bp.frequency.value = 800;
      const gg = a.createGain(); gg.gain.value = 0; s.connect(bp); bp.connect(gg); gg.connect(master); s.start();
      scr = { s, bp, gg };
    }
    function scratchOff() { if (!scr) return; const { s, gg } = scr; gg.gain.setTargetAtTime(0, a.currentTime, .03); setTimeout(() => { try { s.stop(); } catch { } }, 200); scr = null; }
    const angAt = e => { const r = cv.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - cy, e.clientX - r.left - cx); };
    cv.addEventListener('pointerdown', e => {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, d = Math.hypot(x - cx, y - cy);
      if (d > R * 1.02) {                                    // outside the record: an instrument
        const ang = Math.atan2(y - cy, x - cx), idx = Math.round(((ang + Math.PI) / (Math.PI * 2)) * (PENT.length - 1));
        jamNote(idx, x, y); return;
      }
      cv.setPointerCapture(e.pointerId); cv.classList.add('grab');
      grab.on = true; grab.a = angAt(e); grab.moved = 0; grab.was = playing; grab.d = d; grab.x = x; grab.y = y; grab.last = performance.now();
      if (playing) pause();
      scratchOn();
    });
    cv.addEventListener('pointermove', e => {
      if (!grab.on) return;
      const an2 = angAt(e); let da = an2 - grab.a; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2;
      grab.a = an2; grab.moved += Math.abs(da);
      const tn = performance.now(), dtm = Math.max(8, tn - grab.last); grab.last = tn;
      const dp = -da / (Math.PI * 2) * TURN; held = wrap(held + dp);
      const vel = Math.min(1, Math.abs(dp) / (dtm / 1000) / 60);
      if (scr) { scr.gg.gain.setTargetAtTime(.05 + vel * .22, a.currentTime, .012); scr.bp.frequency.setTargetAtTime(400 + vel * 2600, a.currentTime, .012); }
      const kk = Math.floor(held);
      if (kk !== lastNote && tn - lastNoteT > 45) {
        lastNote = kk; lastNoteT = tn; const f = F[Math.min(N - 1, kk)];
        if (f) { isMono(f) ? knock(a.currentTime, f, jam) : pluck(a.currentTime, noteFor(f, kk), .07, f.sat, jam); hits.set(kk, a.currentTime); }
      }
    });
    const release = e => {
      if (!grab.on) return; grab.on = false; cv.classList.remove('grab'); scratchOff();
      if (grab.moved < .04) {                               // a tap, not a scratch
        if (grab.d < R * .37) { grab.was ? null : play(); return; }
        const p = held, ang = Math.atan2(grab.y - cy, grab.x - cx) + Math.PI / 2, rel = ((ang / (Math.PI * 2)) * TURN % TURN + TURN) % TURN;
        let best = 0, bd = 1e9;
        for (let i = 0; i < N; i++) { const di = ((i - p - rel) % TURN + TURN) % TURN, dd = Math.min(di, TURN - di) * 3 + Math.abs(rOf(i) - grab.d) / gap() * 10; if (dd < bd) { bd = dd; best = i; } }
        held = best;
      }
      if (grab.was) play(held);
    };
    cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);

    const keys = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const kk = e.key.toLowerCase();
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === ' ') { e.preventDefault(); playing ? pause() : play(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); seek(Math.floor(pos()) + 16); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); seek(Math.floor(pos()) - 16); }
      else if ('1234'.includes(kk) && kk) { e.preventDefault(); toggle(['drums', 'bass', 'chords', 'melody'][+kk - 1]); }
      else if (JAMKEYS.includes(kk) && !e.repeat) {
        e.preventDefault(); const idx = JAMKEYS.indexOf(kk), ang = -Math.PI + (idx / (PENT.length - 1)) * Math.PI * 2, rj = R * 1.22;
        jamNote(idx, cx + Math.cos(ang) * rj, cy + Math.sin(ang) * rj);
      }
    };
    addEventListener('keydown', keys, true);
    const vis = () => { if (document.hidden) pause(); };
    document.addEventListener('visibilitychange', vis);

    if (autoplay && (a.state === 'running' || (navigator.userActivation && navigator.userActivation.isActive))) play(0);
    else { ppB.innerHTML = ICON.play; ppB.setAttribute('aria-label', 'Play'); root.insertAdjacentHTML('beforeend', `<button type="button" class="sa-big">${ICON.play}Play side A</button>`); root.querySelector('.sa-big').onclick = () => play(0); }
    ppB.focus({ preventScroll: true });

    function close() {
      if (!root) return;
      clearInterval(timer); cancelAnimationFrame(raf); playing = false; scratchOff();
      try { master.gain.cancelScheduledValues(a.currentTime); master.gain.setTargetAtTime(0, a.currentTime, .08); setTimeout(() => { try { master.disconnect(); jam.disconnect(); } catch { } }, 600); } catch { }
      removeEventListener('resize', size); removeEventListener('keydown', keys, true); document.removeEventListener('visibilitychange', vis);
      document.documentElement.style.overflow = '';
      const el = root; root = null; el.style.transition = 'opacity .35s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 360);
      if (location.hash === '#side-a') history.replaceState(history.state, '', location.pathname + location.search);
      try { prevFocus && prevFocus.focus({ preventScroll: true }); } catch { }
    }
  }
})();
