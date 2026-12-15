/* Work: every frame, sorted by its own colour. The colour line is how you move through it. */
ZL.page('/', async ({ signal, back }) => {
  const { $, $$, esc, toast, copy } = ZL;
  const C = await ZL.boot('/'); if (signal.aborted) return;
  // a one-line description per brand: the studio's own line wins, otherwise the default kept with the site
  let NOTES = {}; try { NOTES = await fetch('/data/brand-notes.json').then(r => r.ok ? r.json() : {}); } catch { }
  if (signal.aborted) return;
  const S = C.site;
  const B = Object.fromEntries(C.brands.map(b => [b.id, b]));
  const isMono = f => f.sat < .18 || f.lit < .1 || f.lit > .93;
  const byColour = (a, b) => (isMono(a) - isMono(b)) || (isMono(a) ? b.lit - a.lit : (a.hue - b.hue) || (b.lit - a.lit));
  const SPEC = C.frames.filter(f => B[f.p]).sort(byColour);           // the one order everything follows
  const IDX = new Map(SPEC.map((f, i) => [f.id, i]));
  const BRANDS = C.brands.map(b => b.id).filter(k => SPEC.some(f => f.p === k));   // a brand with no frames yet stays off the rail
  const N = SPEC.length;
  const st = { brand: null, range: null };
  /* ---------- the mix ----------
     By default the wall is a mix: brands arrive in short runs of two or three frames, in the order they were
     designed, and each run is picked to contrast with the one before it in colour and light. A brand comes back
     several times down the page. The colour line, ranges and the viewer still work in colour order, and
     "By colour" puts the whole wall back into one gradient. One shuffle per visit, so Back lands on the same wall. */
  const STORY = C.frames.filter(f => B[f.p]);
  let order = 'mix'; try { order = sessionStorage.getItem('zl-order') || 'mix'; } catch { }
  let seed = 0; try { seed = +sessionStorage.getItem('zl-mix') || 0; if (!seed) { seed = 1 + Math.floor(Math.random() * 1e9); sessionStorage.setItem('zl-mix', seed); } } catch { seed = 7; }
  const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function mixed(list) {
    const rnd = rng(seed), keep = new Set(list.map(f => f.id));
    const q = new Map(); STORY.forEach(f => { if (!keep.has(f.id)) return; if (!q.has(f.p)) q.set(f.p, []); q.get(f.p).push(f); });
    if (q.size > 1) for (const [p, a] of q) { const k = Math.floor(rnd() * a.length); q.set(p, a.slice(k).concat(a.slice(0, k))); }   // each brand opens somewhere different
    const hd = (x, y) => { if (isMono(x) || isMono(y)) return isMono(x) === isMono(y) ? 0 : .6; const d = Math.abs(x.hue - y.hue) % 360; return Math.min(d, 360 - d) / 180; };
    const out = [], recent = []; let last = null;
    while (q.size) {
      const most = Math.max(...[...q.values()].map(a => a.length));
      let pick = null, top = -1e9;
      for (const [p, a] of q) {
        if (q.size > 3 && recent.includes(p)) continue;
        const f = a[0], sc = (last ? hd(last, f) * .9 + Math.abs(last.lit - f.lit) * .8 : 0) + (a.length / most) * 1.1 + rnd() * .55;
        if (sc > top) { top = sc; pick = p; }
      }
      const a = q.get(pick), n = Math.min(a.length, q.size === 1 ? a.length : rnd() < .55 ? 2 : 3);
      out.push(...a.splice(0, n)); last = out[out.length - 1];
      if (!a.length) q.delete(pick);
      recent.push(pick); if (recent.length > 3) recent.shift();
    }
    return out;
  }
  const isMix = () => order === 'mix' && !st.range;
  let saved = new Set(); try { saved = new Set(JSON.parse(localStorage.getItem('zl-board') || '[]')); } catch { }
  saved = new Set([...saved].filter(id => IDX.has(id)));
  const keep = () => { try { localStorage.setItem('zl-board', JSON.stringify([...saved])); } catch { } };

  const hueName = f => {
    if (isMono(f)) return f.lit > .6 ? 'white' : f.lit < .25 ? 'black' : 'grey';
    const h = f.hue;
    return h < 12 || h >= 345 ? 'red' : h < 40 ? 'orange' : h < 65 ? 'yellow' : h < 100 ? 'lime' : h < 160 ? 'green' : h < 195 ? 'teal' : h < 245 ? 'blue' : h < 290 ? 'violet' : 'pink';
  };
  const logoOf = k => B[k].logo || (SPEC.find(f => f.p === k && f.cover && !f.video) || SPEC.find(f => f.p === k) || {}).src || '';
  const core = k => `<span class="core">${logoOf(k) ? `<img src="${esc(logoOf(k))}" alt="" loading="lazy">` : ''}</span>`;

  /* ---------- intro ---------- */
  // the headline is the line itself; the name is already in the corner
  // "Primary" in the headline is a link, and each letter answers like a stripe on the line
  const hlText = esc(S.workLead || S.name).replace(/(\S+ and \S+)(?= at\b)/, '<span class="nw">$1</span>')   // "workflows and systems" stays one phrase
    .replace(/\bPrimary\b([,.;:!?]*)/, (w, p) => `<span class="nw"><a class="pw" href="https://www.primary.studio" target="_blank" rel="noopener" aria-label="Primary (opens primary.studio)">${[...'Primary'].map((ch, i) => `<span data-k="${i}">${ch}</span>`).join('')}</a>${p}</span>`);   // the comma after it never drops to the next line
  $('#intro').innerHTML = `<h1 class="hl">${hlText}</h1>
    <p class="meta">${esc(S.name)} · ${esc(S.role)} · ${N} frames, ${BRANDS.length} brands</p>
    <p class="body">${esc(S.workBody)}</p>`;

  /* ---------- the lines ---------- */
  const stripes = SPEC.map((f, i) => `<i style="background:${esc(f.c)}" data-i="${i}"></i>`).join('');
  const hero = $('#spectrum');
  const SPK = on => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5z"/>${on ? '<path d="M10.6 5.6a3.4 3.4 0 0 1 0 4.8M12.4 3.8a6 6 0 0 1 0 8.4"/>' : '<path d="m11 6 3.4 4M14.4 6 11 10"/>'}</svg>`;
  hero.innerHTML = stripes + `<span class="here" id="here"></span><span class="ticks" id="ticks" aria-hidden="true"></span><span class="brush"></span><span class="cnt" id="cnt"></span><span class="spec-cap">${N} frames, sorted by color</span><span class="spec-cap r">Click to jump · Drag to filter</span>`;
  const peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = '<img alt=""><div><span></span><code></code></div><small></small>'; document.body.appendChild(peek); signal.addEventListener('abort', () => peek.remove());

  /* ---------- sound: every colour has a note ----------
     Hue picks the note (a pentatonic scale wrapped around the colour wheel), lightness picks the octave,
     saturation opens the filter. Greys and blacks get a soft wooden knock instead of a tone.
     A range you pick strums its colours left to right; a brand plays a chord made of its own palette. */
  let snd = false, lastT = 0;
  snd = ZL.sound.on();
  const FX = ZL.sound.fx;
  const PENT = [0, 2, 4, 7, 9];
  const { voiceOf, strike } = ZL.sound, ctx = ZL.sound.ctx;
  const noteFor = i => voiceOf(SPEC[i]);
  // scrubbing: quiet and short, so a fast drag reads as a run, not a mess
  function tick(i) { if (!snd) return; const now = performance.now(); if (now - lastT < 28) return; lastT = now; strike(noteFor(i), { vol: .03, len: .16, wet: .15 }); }
  function chirp(i) { if (!snd) return; const v = noteFor(i); strike(v, { vol: .06, len: .7 }); strike({ ...v, f: v.f * 1.5 }, { vol: .03, len: .6, at: .07 }); }
  // a picked range strums up to seven of its colours, left to right, then rings
  function strum(a, b) {
    if (!snd) return;
    const n = Math.min(7, b - a + 1), seen = new Set(); let k = 0;
    for (let j = 0; j < n; j++) {
      const v = voiceOf(SPEC[Math.round(a + (b - a) * (n === 1 ? 0 : j / (n - 1)))]), key = Math.round(v.f);
      if (seen.has(key)) continue; seen.add(key);
      strike(v, { vol: .045, len: 1.3, at: k++ * .055, wet: .6 });
    }
  }
  // a brand plays its palette: its three most common notes as a rolled chord, low to high
  function brandChord(id) {
    if (!snd) return;
    const tally = new Map();
    SPEC.filter(f => f.p === id).forEach(f => { const v = voiceOf(f), key = Math.round(v.f); const t = tally.get(key) || { v, n: 0 }; t.n++; tally.set(key, t); });
    const top = [...tally.values()].sort((x, y) => y.n - x.n).slice(0, 3).map(t => t.v).sort((x, y) => x.f - y.f);
    if (!top.length) return;
    if (top.length === 1) top.push({ ...top[0], f: top[0].f * 1.5 });
    top.forEach((v, j) => strike(v, { vol: .042, len: 1.6, at: j * .045, wet: .65 }));
    strike({ ...top[0], f: top[0].f / 2, tone: .1 }, { vol: .03, len: 1.8, at: 0, wet: .4 });   // a soft root underneath
  }
  // letting go: two notes falling away
  function release() { if (!snd) return; const v = { f: 392, tone: .3, mono: false }; strike(v, { vol: .03, len: .45, wet: .5 }); strike({ ...v, f: 293.66 }, { vol: .03, len: .6, at: .09, wet: .5 }); }
  // the colour line's switch and the one in the bar are the same switch
  const setSnd = v => ZL.sound.set(v);
  addEventListener('zl-sound', e => { snd = e.detail; const b = $('#snd'); if (b) { b.setAttribute('aria-pressed', snd); b.innerHTML = SPK(snd); b.title = snd ? 'Sound on' : 'Sound off'; } }, { signal });

  /* ---------- Primary, in colour ----------
     Point across the letters and each one picks up a colour from the line and plays its note,
     the same way the stripes do. They drift back to ink when you leave. */
  (() => {
    const pw = $('#intro .pw'); if (!pw) return;
    const letters = $$('span', pw);
    const dark = () => document.documentElement.getAttribute('data-theme') === 'dark';
    // colours that read on the current background: no greys, nothing too close to the page
    const pool = () => SPEC.filter(f => !isMono(f) && (dark() ? f.lit > .38 : f.lit < .7));
    let p = [], cursor = Math.floor(Math.random() * 1000), last = -1, timers = [];
    const paint = (el, f) => {
      el.style.color = f.c; el.classList.add('lit');
      clearTimeout(timers[el.dataset.k]);
      timers[el.dataset.k] = setTimeout(() => { el.style.color = ''; el.classList.remove('lit'); }, 1400);
    };
    const hit = el => {
      if (!p.length) p = pool();
      cursor = (cursor + 7 + Math.floor(Math.random() * 9)) % p.length;   // walk along the line in small hops
      const f = p[cursor]; paint(el, f);
      if (snd) strike(voiceOf(f), { vol: .03, len: .35, wet: .3 });
    };
    pw.addEventListener('pointerenter', () => { p = pool(); });
    pw.addEventListener('pointermove', e => {
      const el = e.target.closest('span[data-k]'); if (!el) return;
      const k = +el.dataset.k; if (k === last) return; last = k; hit(el);
    });
    pw.addEventListener('pointerleave', () => { last = -1; });
    // keyboard: a quick run across the word when it gets focus
    pw.addEventListener('focus', () => { p = pool(); letters.forEach((el, i) => setTimeout(() => hit(el), i * 60)); });
  })();

  function indexAt(line, x) {
    const r = line.getBoundingClientRect(), kids = line.querySelectorAll('i');
    if (line.classList.contains('compact')) return Math.max(0, Math.min(N - 1, Math.floor((x - r.left) / r.width * N)));
    let acc = r.left;
    for (let i = 0; i < kids.length; i++) { acc += kids[i].getBoundingClientRect().width; if (x < acc) return i; }
    return N - 1;
  }
  function showPeek(line, i, x) {
    const f = SPEC[i], r = line.getBoundingClientRect();
    $('img', peek).src = f.src; $('span', peek).textContent = B[f.p].n; $('code', peek).textContent = f.c; $('small', peek).textContent = `${i + 1} of ${N}`;
    peek.style.left = Math.min(Math.max(x - 100, 10), innerWidth - 210) + 'px';
    peek.style.top = (line.classList.contains('compact') ? r.bottom + 10 : Math.min(r.bottom - 220, r.top + r.height * .45)) + 'px';
    peek.classList.add('on');
  }
  function setBrush(line, a, b) {
    const br = $('.brush', line);
    if (a === null) { br.classList.remove('on'); return; }
    const kids = line.querySelectorAll('i'), r = line.getBoundingClientRect();
    const L = kids[Math.min(a, b)].getBoundingClientRect().left - r.left, R = kids[Math.max(a, b)].getBoundingClientRect().right - r.left;
    br.style.left = L + 'px'; br.style.width = Math.max(4, R - L) + 'px'; br.classList.add('on');
  }
  function bindLine(line) {
    let down = null, last = -1;
    line.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch' && !down) return;
      const i = indexAt(line, e.clientX);
      if (down) {
        if (!down.brush && Math.abs(e.clientX - down.x) > 6) { down.brush = true; line.classList.add('brushing'); }
        if (down.brush) { setBrush(line, down.i, i); peek.classList.remove('on'); if (i !== last) { tick(i); last = i; } return; }
      }
      if (line === hero && i !== last) { line.querySelectorAll('i.on').forEach(x => x.classList.remove('on')); line.children[i].classList.add('on'); }
      if (i !== last) tick(i);
      last = i;
      if (e.pointerType !== 'touch') showPeek(line, i, e.clientX);
    });
    line.addEventListener('pointerleave', () => { if (!down) { peek.classList.remove('on'); line.querySelectorAll('i.on').forEach(x => x.classList.remove('on')); last = -1; } });
    line.addEventListener('pointerdown', e => { down = { x: e.clientX, i: indexAt(line, e.clientX), brush: false }; line.setPointerCapture(e.pointerId); });
    line.addEventListener('pointerup', e => {
      if (!down) return;
      const i = indexAt(line, e.clientX), d = down; down = null;
      line.classList.remove('brushing'); setBrush(line, null); peek.classList.remove('on');
      if (d.brush) { const a = Math.min(d.i, i), b = Math.max(d.i, i); st.range = b - a < 1 ? null : [a, b]; if (st.range) strum(a, b); render(); toCtx(); }
      else { chirp(i); jump(SPEC[i].id); }
    });
    line.addEventListener('pointercancel', () => { down = null; line.classList.remove('brushing'); setBrush(line, null); });
  }
  bindLine(hero);
  hero.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault();
    const list = visible(), cur = [...inView].map(id => list.findIndex(f => f.id === id)).filter(x => x >= 0).sort((a, b) => a - b)[0] ?? 0;
    const nx = list[Math.max(0, Math.min(list.length - 1, cur + (e.key === 'ArrowRight' ? 4 : -4)))]; if (nx) jump(nx.id);
  });
  const toCtx = () => requestAnimationFrame(() => { const y = $('#ctx').getBoundingClientRect().top; if (y > innerHeight * .6 || y < 120) scrollTo({ top: scrollY + y - 140, behavior: 'smooth' }); });

  function paintLines() {
    const focus = st.brand || st.range;
    [hero].forEach(line => {
      line.classList.toggle('focus', !!focus);
      if (!focus) return;
      line.querySelectorAll('i').forEach((el, i) => { const f = SPEC[i]; el.classList.toggle('lit', (!st.brand || f.p === st.brand) && (!st.range || (i >= st.range[0] && i <= st.range[1]))); });
    });
  }
  function preview(k) {          // hover a fingerprint: light its stripes without filtering
    [hero].forEach(line => { line.classList.add('focus'); line.querySelectorAll('i').forEach((el, i) => el.classList.toggle('lit', SPEC[i].p === k)); });
  }

  /* ---------- fingerprints ---------- */
  const ringOf = k => { const cs = SPEC.filter(f => f.p === k).map(f => f.c); const n = cs.length; return `conic-gradient(${cs.map((c, i) => `${c} ${(i / n * 360).toFixed(1)}deg ${((i + 1) / n * 360).toFixed(1)}deg`).join(',')})`; };
  const mostly = k => { const t = {}; SPEC.filter(f => f.p === k).forEach(f => { const n = hueName(f); t[n] = (t[n] || 0) + 1; }); const s = Object.entries(t).sort((a, b) => b[1] - a[1]); return s[1] && s[1][1] >= s[0][1] * .6 ? `${s[0][0]} and ${s[1][0]}` : s[0][0]; };
  const midOf = k => { const fs = SPEC.filter(f => f.p === k && !(f.sat < .18 || f.lit < .1 || f.lit > .93)); const a = fs.length ? fs : SPEC.filter(f => f.p === k); return a.length ? a[a.length >> 1].c : ''; };
  $('#prow').innerHTML = BRANDS.map(k => `<button class="fpd" data-own data-sn="${esc(midOf(k))}" data-b="${esc(k)}" aria-pressed="false" aria-label="${esc(B[k].n)}"><span class="ring" style="background:${ringOf(k)}"></span>${core(k)}</button>`).join('');
  const capDefault = () => `<span class="lbl">${BRANDS.length} brands</span>Each ring is one brand’s colors. Pick one to see its work, or open any frame to save it.`;
  const aboutOf = k => (B[k].d || NOTES[(B[k].n || '').toLowerCase()] || '').trim();
  const capFor = k => { const n = SPEC.filter(f => f.p === k).length, d = aboutOf(k);
    return d ? `<span class="lbl">${esc(B[k].t)} · ${n} frames</span><b>${esc(B[k].n)}</b> · ${esc(d)}` : `<span class="lbl">${esc(B[k].t)}</span><b>${esc(B[k].n)}</b> · ${n} frames, mostly ${mostly(k)}.`; };
  const setCap = () => { $('#pcap').innerHTML = st.brand ? capFor(st.brand) : capDefault(); };
  // The caption keeps one height whatever it says, so nothing below it moves.
  const capRoom = () => { const c = $('#pcap'); c.style.minHeight = ''; const hs = [capDefault(), ...BRANDS.map(capFor)].map(h => { c.innerHTML = h; return c.offsetHeight; }); c.style.minHeight = Math.max(...hs) + 'px'; setCap(); };
  // measuring every caption forces layout twenty times, so it waits until the page has landed
  setCap(); (window.requestIdleCallback || (f => setTimeout(f, 400)))(() => document.fonts ? document.fonts.ready.then(capRoom) : capRoom(), { timeout: 1200 });
  { let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; capRoom(); } }, { signal }); }
  // desktop: one row of big rings you scroll sideways, with arrows, click-and-drag and edge fades
  {
    const row = $('#prow'), nav = $('#pnav'), [pb, nb] = $$('#pnav .pv');
    const ends = () => {
      const max = row.scrollWidth - row.clientWidth, x = row.scrollLeft;
      pb.disabled = x < 8; nb.disabled = x > max - 8; nav.classList.toggle("none", max < 8);
      row.style.setProperty("--fl", x < 8 ? 1 : 0); row.style.setProperty("--fr", x > max - 8 ? 1 : 0);
    };
    $$('#pnav .pv').forEach(b => b.onclick = () => row.scrollBy({ left: +b.dataset.d * row.clientWidth * .8, behavior: 'smooth' }));
    row.addEventListener('scroll', ends, { passive: true });
    addEventListener('resize', ends, { signal }); requestAnimationFrame(ends);
    // click-and-drag with a mouse; a drag never counts as a click on a ring
    let d = null;
    row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0 || innerWidth < 1100) return; d = { x: e.clientX, s: row.scrollLeft, moved: false }; });
    addEventListener('pointermove', e => {
      if (!d) return; const dx = e.clientX - d.x;
      if (!d.moved && Math.abs(dx) > 5) { d.moved = true; row.classList.add('drag'); }
      if (d.moved) row.scrollLeft = d.s - dx;
    }, { signal });
    addEventListener('pointerup', () => {
      if (!d) return; const was = d.moved; d = null; row.classList.remove('drag');
      if (was) { const eat = e => { e.stopPropagation(); e.preventDefault(); }; row.addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => row.removeEventListener('click', eat, { capture: true }), 250); }
    }, { signal });
  }
  $$('#prow .fpd').forEach(b => {
    const k = b.dataset.b;
    b.addEventListener('mouseenter', () => { $('#prow').classList.add('dim'); $('#pcap').innerHTML = capFor(k); preview(k); });
    b.addEventListener('mouseleave', () => { $('#prow').classList.remove('dim'); setCap(); paintLines(); });
    b.addEventListener('click', () => { st.brand = st.brand === k ? null : k; st.brand ? brandChord(k) : release(); render(); setCap(); });
  });

  /* ---------- the wall ---------- */
  const inColour = () => SPEC.filter((f, i) => (!st.brand || f.p === st.brand) && (!st.range || (i >= st.range[0] && i <= st.range[1])));
  const visible = () => isMix() ? mixed(inColour()) : inColour();
  const ncols = () => { const w = innerWidth; return w < 600 ? 2 : w < 1000 ? 3 : w < 1500 ? 4 : 5; };
  const media = f => f.video
    ? `<video muted loop playsinline preload="none" poster="${esc(f.src)}" data-v="${esc(f.video)}" width="${f.w}" height="${f.h}" aria-label="${esc(B[f.p].n)} motion"></video>`
    : `<img src="${esc(f.src)}" alt="${esc(B[f.p].n)} frame" loading="lazy" decoding="async" width="${f.w}" height="${f.h}" onload="this.classList.add('in')">`;
  const tile = (f, n) => `<figure class="tile${f.video ? ' mv' : ''}${n > 24 ? ' late' : ''}" data-own data-sn="${esc(f.c)}" data-id="${esc(f.id)}" style="background:${esc(f.c)};aspect-ratio:${f.w}/${f.h}${n > 24 ? '' : `;animation-delay:${n * 16}ms`}">${media(f)}${saved.has(f.id) ? '<span class="dot" aria-hidden="true"></span>' : ''}
    <div class="ov"><button class="open" data-o="${esc(f.id)}" aria-label="Open ${esc(B[f.p].n)} frame"></button>
      <div class="top"><button class="save" data-own data-s="${esc(f.id)}" aria-pressed="${saved.has(f.id)}">${saved.has(f.id) ? 'Saved' : 'Save'}</button></div>
      <div class="bot"><span class="hex" title="Copy color" aria-label="Copy color ${esc(f.c)}" data-hex="${esc(f.c)}"><i style="background:${esc(f.c)}"></i>${esc(f.c)}</span></div></div></figure>`;
  const ALLRING = `conic-gradient(${SPEC.map((f, i) => `${f.c} ${(i / N * 360).toFixed(2)}deg ${((i + 1) / N * 360).toFixed(2)}deg`).join(',')})`;
  let shown = [];
  function render() {
    shown = visible();
    const n = ncols(), cols = Array.from({ length: n }, () => ({ h: 0, a: [] }));
    shown.forEach(f => { let c = cols[0]; for (const x of cols) if (x.h < c.h - .02) c = x; c.a.push(f); c.h += f.h / f.w + .06; });
    let k = 0;
    $('#wall').innerHTML = cols.map(c => `<div class="col">${c.a.map(f => tile(f, k++)).join('')}</div>`).join('');
    $('#empty').classList.toggle('on', !shown.length);
    $$('#prow .fpd').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === st.brand));
    const nb = new Set(shown.map(f => f.p)).size;
    const filtered = st.brand || st.range;
    $('#cnt').innerHTML = filtered ? `${shown.length} of ${N}<button class="x" id="clear">Clear</button>` : '';
    $('#cnt').classList.toggle('on', !!filtered);
    $('#clear')?.addEventListener('pointerdown', e => e.stopPropagation());
    if ($('#clear')) $('#clear').onclick = () => { st.brand = null; st.range = null; release(); render(); setCap(); };
    // The heading above the wall is always there, so picking a brand swaps words, not layout.
    const ctx = $('#ctx');
    ctx.classList.toggle('on', !!filtered);
    const a = st.range ? SPEC[st.range[0]] : null, b = st.range ? SPEC[st.range[1]] : null;
    const span = st.range ? (hueName(a) === hueName(b) ? `All ${hueName(a)}` : `From ${hueName(a)} to ${hueName(b)}`) : '';
    const title = st.brand ? esc(B[st.brand].n) : st.range ? span : esc(S.workTitle || 'Every frame');
    const grad = st.range ? `linear-gradient(90deg,${a.c},${b.c})` : st.brand ? ringOf(st.brand) : ALLRING;
    const line = st.brand
      ? `${esc(B[st.brand].t)} · ${st.range ? span.toLowerCase() + ' · ' : ''}${shown.length} frame${shown.length === 1 ? '' : 's'}`
      : `${shown.length} frame${shown.length === 1 ? '' : 's'} from ${nb} brand${nb === 1 ? '' : 's'}`;
    const ord = `<div class="seg ord" role="group" aria-label="Wall order"${st.range ? ' aria-hidden="true"' : ''}><button data-ord="mix" aria-pressed="${order === 'mix'}"${st.range ? ' tabindex="-1"' : ''}>Mixed</button><button data-ord="colour" aria-pressed="${order !== 'mix'}"${st.range ? ' tabindex="-1"' : ''}>By color</button></div>`;
    ctx.innerHTML = `<div class="ct"><h2><span class="sw2" style="background:${grad}"></span><span class="tt">${title}</span></h2><p><span class="l1">${line}</span><span class="l2">${esc(S.credit)}</span></p></div><button class="btn ghost sm share" id="shareB"${st.brand && !st.range ? '' : ' tabindex="-1" aria-hidden="true"'}>Copy link</button>${ord}`;
    const sh = $('#shareB'); if (sh) sh.onclick = async () => { if (!st.brand || st.range) return; const u = `${location.origin}/b/${st.brand}/`; if (navigator.share && matchMedia('(hover:none)').matches) { try { await navigator.share({ title: `${B[st.brand].n} · ${S.name}`, url: u }); return; } catch { } } if (await copy(u)) FX.copy(), toast('Link copied'); };
    $$('#ctx [data-ord]').forEach(b => b.onclick = () => {
      if (order === b.dataset.ord) return;
      order = b.dataset.ord; try { sessionStorage.setItem('zl-order', order); } catch { }
      const y = $('#wall').getBoundingClientRect().top + scrollY - 140;
      render(); if (scrollY > y) scrollTo({ top: y, behavior: 'smooth' });
    });
    $('#spectrum').classList.toggle('mixed', isMix());
    paintLines(); watch(); setTimeout(track, 60);
  }
  let lastN = ncols();
  addEventListener('resize', () => { const n = ncols(); if (n !== lastN) { lastN = n; render(); } }, { signal });

  /* ---------- where you are, and the colour of it ---------- */
  const inView = new Set();
  let io; signal.addEventListener('abort', () => { if (io) io.disconnect(); });
  function watch() {
    if (io) io.disconnect(); inView.clear();
    io = new IntersectionObserver(es => {
      es.forEach(e => {
        const id = e.target.dataset.id, v = e.target.querySelector('video');
        if (e.isIntersecting) { inView.add(id); if (v) { if (!v.src) v.src = v.dataset.v; v.play().catch(() => { }); } }
        else { inView.delete(id); if (v) v.pause(); }
      });
      track();
    }, { rootMargin: '-120px 0px -40px 0px' });
    $$('#wall .tile').forEach(t => io.observe(t));
  }
  let rq = 0;
  function track() {
    cancelAnimationFrame(rq);
    rq = requestAnimationFrame(() => {
      const here = $('#here');
      const ids = [...inView].map(id => IDX.get(id)).filter(x => x !== undefined);
      const wallTop = $('#wall').getBoundingClientRect().top;
      if (!ids.length || wallTop > innerHeight * .7) { here.style.opacity = 0; $$('#ticks i').forEach(t => t.style.opacity = 0); document.documentElement.style.removeProperty('--tint'); setTheme(dark() ? '#0f0f0f' : '#ffffff'); return; }
      if (isMix()) {
        // frames on screen come from all over the line, so each one gets its own tick
        here.style.opacity = 0;
        const box = $('#ticks'); const need = ids.slice(0, 24).sort((x, y) => x - y);
        while (box.children.length < need.length) box.insertAdjacentHTML('beforeend', '<i></i>');
        [...box.children].forEach((t, j) => { if (j < need.length) { t.style.left = ((need[j] + .5) / N * 100) + '%'; t.style.opacity = 1; } else t.style.opacity = 0; });
      } else {
        $$('#ticks i').forEach(t => t.style.opacity = 0);
        const a = Math.min(...ids), b = Math.max(...ids);
        here.style.opacity = 1; here.style.left = (a / N * 100) + '%'; here.style.width = Math.max(.8, (b - a + 1) / N * 100) + '%';
      }
      // tint the page toward the frame nearest the middle of the screen
      let best = null, d = 1e9;
      for (const id of inView) { const el = $(`#wall [data-id="${CSS.escape(id)}"]`); if (!el) continue; const r = el.getBoundingClientRect(), m = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (m < d) { d = m; best = id; } }
      if (best) { const f = SPEC[IDX.get(best)]; const t = mixWhite(f.c, dark() ? (isMono(f) ? .05 : .12) : (isMono(f) ? .04 : .09)); document.documentElement.style.setProperty('--tint', t); setTheme(t); }
    });
  }
  addEventListener('scroll', track, { passive: true, signal });

  /* ---------- one line: the hero squishes into the scrubber ---------- */
  let H = 0, top0 = 0, gap = 0;
  const STICK = () => innerWidth <= 760 ? 62 : 70, MIN = () => innerWidth <= 760 ? 20 : 22;
  // the hero's full size comes from the same rule as the CSS, read once per width.
  // Phones resize the viewport when the browser bars slide in and out; that must not re-measure.
  const natural = () => innerWidth <= 760 ? Math.min(innerHeight * .48, 360) : Math.min(Math.max(260, innerHeight * .46), 500);
  function measure() {
    H = natural();
    // the margin under the hero collapses into the next block's top margin, so carry that margin ourselves
    const nx = hero.nextElementSibling; hero.style.marginBottom = '0px'; gap = nx ? parseFloat(getComputedStyle(nx).marginTop) || 0 : 0;
    const m = $('main'); top0 = m.getBoundingClientRect().top + scrollY + parseFloat(getComputedStyle(m).paddingTop);
    squish();
  }
  let sq = 0;
  function squish() {
    const s = Math.max(0, scrollY - (top0 - STICK()));
    const h = Math.max(MIN(), H - s);
    hero.style.height = h + 'px'; hero.style.marginBottom = (H - h + gap) + 'px';
    hero.classList.toggle('compact', h <= MIN() + 40);
  }
  addEventListener('scroll', () => { cancelAnimationFrame(sq); sq = requestAnimationFrame(squish); }, { passive: true, signal });
  let lastW = innerWidth;
  addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; measure(); }, { signal });
  measure();

  // the phone's browser bar takes the same tint as the page
  // the page leans toward the frame in view: from white by day, from near-black by night
  const dark = () => document.documentElement.getAttribute('data-theme') === 'dark';
  const mixWhite = (hex, k) => { const n = parseInt(hex.slice(1), 16), base = dark() ? 15 : 255; return '#' + [16, 8, 0].map(s => Math.round(base + (((n >> s) & 255) - base) * k).toString(16).padStart(2, '0')).join(''); };
  addEventListener('zl-theme', () => track(), { signal });
  const meta = document.querySelector('meta[name=theme-color]');
  const setTheme = c => { if (meta && meta.content !== c) meta.content = c; };

  function jump(id) {
    if (!shown.some(f => f.id === id)) { st.brand = null; st.range = null; render(); setCap(); }
    requestAnimationFrame(() => {
      const el = $(`#wall [data-id="${CSS.escape(id)}"]`); if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 1400);
    });
  }

  /* ---------- the lightbox walks the line ---------- */
  let cur = null;
  const ARR = d => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="${d}"/></svg>`;
  function openFrame(id, dir = 1) {
    const list = shown.some(f => f.id === id) ? shown.slice().sort((x, y) => IDX.get(x.id) - IDX.get(y.id)) : SPEC;
    const i = list.findIndex(f => f.id === id); if (i < 0) return;
    const f = list[i]; cur = { f, list, i };
    const b = B[f.p];
    try { getSelection().removeAllRanges(); } catch { }
    const big = $('#lbBig');
    big.classList.toggle('back', dir < 0);
    big.innerHTML = (f.video ? `<video src="${esc(f.video)}" poster="${esc(f.src)}" autoplay muted loop playsinline></video>` : `<img src="${esc(f.src)}" alt="${esc(b.n)} frame">`) +
      `<button class="nv p fro" data-own data-step="-1" aria-label="Previous frame">${ARR('M10 3 5 8l5 5')}</button><button class="nv n fro" data-own data-step="1" aria-label="Next frame">${ARR('m6 3 5 5-5 5')}</button>`;
    $('#lbPos').textContent = `${i + 1} of ${list.length} · ${hueName(f)}`;
    $('#lbInfo').innerHTML = `<div class="who">${core(f.p)}<div><b>${esc(b.n)}</b><span>${esc(b.t)} · ${esc(S.credit)}</span></div></div>
      <button class="btn ghost sm" data-hex="${esc(f.c)}"><i style="width:12px;height:12px;border-radius:50%;background:${esc(f.c)};box-shadow:inset 0 0 0 1px rgba(0,0,0,.15)"></i><span style="font-family:var(--mono);font-size:12px">${esc(f.c.toUpperCase())}</span></button>
      <button class="btn ghost sm" data-brand="${esc(f.p)}">All ${esc(b.n)}</button>
      <button class="btn sm${saved.has(f.id) ? ' on' : ''}" id="lbSave" data-own>${saved.has(f.id) ? 'Saved' : 'Save'}</button>`;
    $('#lbLine').innerHTML = list.map(x => `<i style="background:${esc(x.c)}"></i>`).join('') + `<b style="left:${((i + .5) / list.length * 100).toFixed(2)}%"></b>`;
    const half = innerWidth < 600 ? 3 : 6, from = Math.max(0, Math.min(i - half, list.length - half * 2 - 1));
    $('#lbReel').innerHTML = list.slice(from, from + half * 2 + 1).map(x => `<button data-own data-sn="${esc(x.c)}" data-o="${esc(x.id)}" class="${x.id === f.id ? 'cur' : ''}" aria-label="Open ${esc(B[x.p].n)} frame"><img src="${esc(x.src)}" alt="" loading="lazy"></button>`).join('');
    $('#lb').style.setProperty('--cur', f.c);
    // the reel always has the same number of slots, so thumbnails keep one size; a short list sits in the middle
    const reel = $('#lbReel'), cnt = reel.children.length, slots = half * 2 + 1;
    reel.style.setProperty('--n', slots); if (reel.firstElementChild) reel.firstElementChild.style.gridColumnStart = Math.floor((slots - cnt) / 2) + 1;
    $('#lbSave').onclick = () => { toggleSave(f.id); openFrame(f.id, 0); };
    const d = $('#lb'); if (!d.open) { FX.open(f.c); d.showModal(); } else if (dir) FX.colour(f.c, { vol: .024, len: .35 });
    requestAnimationFrame(fitRows);
  }
  // the rows under the picture take its width, once it knows its size
  function fitRows() {
    const m = $('#lbBig img, #lbBig video'); if (!m) return;
    const set = () => { const w = m.offsetWidth; if (w > 40) $('#lb .lbwrap').style.setProperty('--iw', Math.round(w) + 'px'); };
    if (m.tagName === 'IMG' ? m.complete && m.naturalWidth : m.readyState > 0) set(); else m.addEventListener(m.tagName === 'IMG' ? 'load' : 'loadedmetadata', set, { once: true });
  }
  addEventListener('resize', () => { if ($('#lb').open) fitRows(); }, { signal });
  const step = dir => { if (!cur) return; const { list, i } = cur; const nx = list[(i + dir + list.length) % list.length]; openFrame(nx.id, dir); };
  $('#lbX').onclick = () => $('#lb').close();
  $('#lb').addEventListener('close', () => { FX.close(); const v = $('#lbBig video'); if (v) v.pause(); if (cur) jump(cur.f.id); cur = null; });
  $('#lbBig').addEventListener('click', e => { if (e.target.id === 'lbBig') $('#lb').close(); });
  $('#lbLine').addEventListener('click', e => { if (!cur) return; const r = $('#lbLine').getBoundingClientRect(); const j = Math.floor((e.clientX - r.left) / r.width * cur.list.length); const nx = cur.list[Math.max(0, Math.min(cur.list.length - 1, j))]; openFrame(nx.id, j >= cur.i ? 1 : -1); });
  let sx = null;
  $('#lbBig').addEventListener('pointerdown', e => { sx = e.clientX; });
  $('#lbBig').addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); });
  document.addEventListener('keydown', e => {
    if (!$('#lb').open) { if (e.key === 'Escape') closeDrawer(); return; }
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key.toLowerCase() === 's' && cur && !e.metaKey && !e.ctrlKey) { toggleSave(cur.f.id); openFrame(cur.f.id, 0); }
  }, { signal });

  /* ---------- board and palette ---------- */
  const savedList = () => SPEC.filter(f => saved.has(f.id));
  function toggleSave(id) {
    saved.has(id) ? saved.delete(id) : saved.add(id); keep(); boardPill();
    { const f = SPEC.find(x => x.id === id); if (f) FX.pick(f.c, saved.has(id)); }
    $$(`.save[data-s="${CSS.escape(id)}"]`).forEach(b => { b.setAttribute('aria-pressed', saved.has(id)); b.textContent = saved.has(id) ? 'Saved' : 'Save'; const t = b.closest('.tile'); if (!t) return; t.querySelector('.dot')?.remove(); if (saved.has(id)) t.insertAdjacentHTML('beforeend', '<span class="dot" aria-hidden="true"></span>'); });
  }
  function boardPill() {
    const s = savedList();
    $('#boardpill').classList.toggle('on', s.length > 0);
    $('#bthumbs').innerHTML = s.slice(-3).map(f => `<img src="${esc(f.src)}" alt="">`).join('');
    $('#bcount').textContent = s.length + ' saved';
  }
  function board() {
    const s = savedList();
    $('#pal').innerHTML = s.map(f => `<button data-hex="${esc(f.c)}" style="background:${esc(f.c)}" aria-label="Copy ${esc(f.c)}"><span>${esc(f.c.toUpperCase())}</span></button>`).join('');
    $('#board').innerHTML = s.length ? s.map(f => `<button data-rm="${esc(f.id)}" aria-label="Remove from board"><img src="${esc(f.src)}" alt=""></button>`).join('') : '<p class="note">Nothing saved yet. Open a frame and hit Save.</p>';
    $('#dl').disabled = !s.length; $('#cpal').disabled = !s.length;
  }
  const closeDrawer = () => $('#drawer').classList.remove('on');
  $('#boardpill').onclick = () => { board(); $('#drawer').classList.add('on'); };
  $('#dX').onclick = closeDrawer;
  $('#clr').onclick = () => { [...saved].forEach(id => toggleSave(id)); board(); };
  $('#cpal').onclick = async () => { const s = savedList(); if (await copy(s.map(f => f.c.toUpperCase()).join('\n'))) FX.copy(), toast(`Copied ${s.length} colors`); };
  $('#board').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (!b) return; toggleSave(b.dataset.rm); board(); });
  $('#dl').onclick = async () => {
    const s = savedList(); if (!s.length) return;
    $('#dl').innerHTML = '<span class="spin" style="border-top-color:#fff"></span>';
    const W = 2400, gap = 16, pad = 64, n = s.length > 6 ? 4 : s.length > 2 ? 3 : s.length, cw = (W - pad * 2 - gap * (n - 1)) / n;
    const imgs = await Promise.all(s.map(f => new Promise(res => { const im = new Image(); im.onload = () => res({ f, im }); im.onerror = () => res(null); im.src = f.src; })));
    const cols = Array.from({ length: n }, () => ({ h: 0, a: [] }));
    imgs.filter(Boolean).forEach(x => { let c = cols[0]; for (const y of cols) if (y.h < c.h) c = y; const h = cw * x.im.naturalHeight / x.im.naturalWidth; c.a.push({ ...x, h }); c.h += h + gap; });
    const palH = 220, H = Math.max(...cols.map(c => c.h)) - gap + pad * 2 + palH + 80;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    cols.forEach((c, ci) => { let y = pad; c.a.forEach(x => { const X = pad + ci * (cw + gap); g.save(); g.beginPath(); g.roundRect(X, y, cw, x.h, 18); g.clip(); g.drawImage(x.im, X, y, cw, x.h); g.restore(); y += x.h + gap; }); });
    const py = H - pad - palH - 50, pw = (W - pad * 2) / s.length;
    g.save(); g.beginPath(); g.roundRect(pad, py, W - pad * 2, palH, 18); g.clip();
    s.forEach((f, i) => { g.fillStyle = f.c; g.fillRect(pad + i * pw, py, pw + 1, palH); }); g.restore();
    g.font = '22px "Geist Mono", monospace';
    s.forEach((f, i) => { if (pw < 90) return; g.fillStyle = f.lit > .6 ? 'rgba(0,0,0,.6)' : 'rgba(255,255,255,.8)'; g.fillText(f.c.toUpperCase(), pad + i * pw + 16, py + palH - 20); });
    g.fillStyle = 'rgba(0,0,0,.45)'; g.font = '26px "Geist Mono", monospace';
    g.fillText(`BOARD · ${s.length} FRAMES · ${location.host.toUpperCase()}`, pad, H - pad + 10);
    cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'board.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); $('#dl').textContent = 'Download board'; toast('Board saved, palette included'); }, 'image/png');
  };

  /* ---------- clicks ---------- */
  document.addEventListener('click', async e => {
    const t = e.target.closest('button,[data-hex]'); if (!t) return;
    if (t.dataset.hex) { e.stopPropagation(); if (await copy(t.dataset.hex)) FX.copy(), toast('Copied ' + t.dataset.hex.toUpperCase()); return; }
    if (t.dataset.step) { step(+t.dataset.step); return; }
    if (t.dataset.o) { openFrame(t.dataset.o, cur && IDX.get(t.dataset.o) < IDX.get(cur.f.id) ? -1 : 1); return; }
    if (t.dataset.brand) { const k = t.dataset.brand; cur = null; $('#lb').close(); st.brand = k; st.range = null; render(); setCap(); toCtx(); return; }
    if (t.dataset.s && t.classList.contains('save')) { toggleSave(t.dataset.s); return; }
  }, { signal });

  // The wall starts below the fold, so it waits until the page has finished sliding in.
  // That keeps the page change light; nobody can see the tiles land.
  let walled = false;
  const wall = () => { if (walled) return; walled = true; render(); boardPill(); };
  const nav = (performance.getEntriesByType('navigation')[0] || {}).type;
  if (location.hash || back || (nav === 'back_forward' && !ZL.swapped())) wall();
  else {
    const t0 = performance.now();
    const later = () => requestAnimationFrame(() => {
      let sliding = false; try { sliding = document.documentElement.matches(':active-view-transition'); } catch { }
      if (sliding && performance.now() - t0 < 1000) setTimeout(later, 60); else setTimeout(wall, 0);
    });
    later();
  }
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && B[h]) { st.brand = h; st.range = null; render(); setCap(); setTimeout(toCtx, 300); }
    else if (h.startsWith('f=') && IDX.has(h.slice(2))) setTimeout(() => { jump(h.slice(2)); setTimeout(() => openFrame(h.slice(2)), 700); }, 300);
  }
  fromHash(); addEventListener('hashchange', () => { wall(); fromHash(); }, { signal });
});
