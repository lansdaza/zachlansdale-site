/* About: an owner's manual for one person. Every section reads from the studio. */
ZL.page('/about/', async ({ signal, back }) => {
  const { $, $$, esc } = ZL;
  const C = await ZL.boot('/about/'); if (signal.aborted) return;
  let S = C.site;
  // A session copy from before the manual existed: fetch the fresh one once.
  if (!S.specs) {
    try { const d = await fetch('/api/content', { cache: 'no-store' }).then(r => r.json()); S = d.site; sessionStorage.setItem('zl-content', JSON.stringify(d)); } catch { }
  }
  const L = k => Array.isArray(S[k]) ? S[k] : [];
  const specs = L('specs'), parts = L('parts').slice(0, 3), principles = L('principles'), firmware = L('firmware'), now = L('now'), support = L('support');
  const fam = L('family').filter(f => f && f.src).slice(0, 5);
  const issues = L('issues').map(s => { const [t, tag] = String(s).split('|'); return { t: t.trim(), tag: (tag || "Won't fix").trim() }; });
  const model = (specs.find(r => /^model$/i.test(r.k)) || {}).v || 'ZL-1';
  const up = (C.updated || new Date().toISOString()).slice(0, 10).split('-');
  const rev = `Rev. ${up[1]}.${up[0].slice(2)}`;
  const two = n => String(n).padStart(2, '0');

  const SECTIONS = [
    parts.length && ['parts', 'Parts'],
    specs.length && ['specs', 'Specifications'],
    principles.length && ['principles', 'Operating principles'],
    issues.length && ['issues', 'Known issues'],
    (firmware.length || now.length) && ['firmware', 'Firmware'],
    support.length && ['support', 'Support']
  ].filter(Boolean);
  const num = id => two(SECTIONS.findIndex(s => s[0] === id) + 1);

  // The mark, drawn as a part diagram. Same proportions as the logo, at 15x.
  const X = [110, 320, 530];
  const diagram = `<svg class="dia" viewBox="0 0 640 230" role="img" aria-label="The three parts of the mark">
    <g class="pt" data-p="0"><circle cx="${X[0]}" cy="125" r="92" fill="currentColor"/></g>
    <g class="pt" data-p="1"><circle class="hit" cx="${X[1]}" cy="125" r="93" fill="transparent"/><circle cx="${X[1]}" cy="125" r="82" fill="none" stroke="currentColor" stroke-width="20.5"/></g>
    <g class="pt" data-p="2"><circle class="hit" cx="${X[2]}" cy="125" r="93" fill="transparent"/><circle class="spin3" cx="${X[2]}" cy="125" r="82" fill="none" stroke="currentColor" stroke-width="20.5" stroke-dasharray="35 27.8"/></g>
    ${X.map((x, i) => `<text class="tag" x="${x}" y="14" text-anchor="middle">${num('parts')}.${i + 1}</text><line class="ld" data-p="${i}" x1="${x}" y1="22" x2="${x}" y2="29"/>`).join('')}
  </svg>`;

  const sec = (id, title, body) => `<section class="msec" id="${id}" aria-labelledby="h-${id}"><h2 id="h-${id}"><span class="n">${num(id)}</span>${esc(title)}</h2>${body}</section>`;

  const running = firmware[firmware.length - 1];
  const older = firmware.slice(0, -1).reverse();

  $('main').innerHTML = `<div class="man">
    <header class="mcov enter">
      <div class="mtop"><span class="lbl">Owner’s manual</span><span class="lbl">Model ${esc(model)} · ${rev}</span></div>
      <h1>About</h1>
      <p class="lead">${esc(S.aboutLead || '')}</p>
    </header>
    <div class="mgrid">
      <nav class="mtoc" aria-label="Sections">${SECTIONS.map(([id, t]) => `<a href="#${id}" data-id="${id}"><span>${num(id)}</span>${esc(t)}</a>`).join('')}</nav>
      <div class="mbody">
        ${parts.length ? sec('parts', 'Parts', `${diagram}<ol class="calls">${parts.map((p, i) => `<li data-p="${i}" tabindex="0"><span class="n">${num('parts')}.${i + 1}</span><b>${esc(p.k)}</b><span>${esc(p.v)}</span>${i === 2 && fam.length ? `<button class="btn ghost sm fam-btn" type="button" aria-expanded="false">${esc(S.wireBtn || 'Meet them')}</button>` : ''}</li>`).join('')}</ol>`) : ''}
        ${specs.length ? sec('specs', 'Specifications', `<dl class="spec">${specs.map(r => `<div><dt>${esc(r.k)}</dt><dd>${esc(r.v)}</dd></div>`).join('')}</dl>`) : ''}
        ${principles.length ? sec('principles', 'Operating principles', `<ol class="prin">${principles.map((p, i) => `<li><span class="n">${num('principles')}.${i + 1}</span><p>${esc(p)}</p></li>`).join('')}</ol>`) : ''}
        ${issues.length ? sec('issues', 'Known issues', `<p class="istat lbl">${issues.length} open · 0 planned fixes</p><ul class="iss">${issues.map((x, i) => `<li><span class="n">#${String(i + 1).padStart(3, '0')}</span><p>${esc(x.t)}</p><span class="itag" data-t="${esc(x.tag.toLowerCase())}">${esc(x.tag)}</span></li>`).join('')}</ul>`) : ''}
        ${(firmware.length || now.length) ? sec('firmware', 'Firmware', `<ol class="fw">
          ${running ? `<li class="run"><span class="v">${esc(running.k)}</span><div><span class="live"><i></i>Running</span><p>${esc(running.v)}</p>
            ${now.length ? `<div class="loaded"><span class="lbl">Loaded right now</span>${now.map(n => `<div><b>${esc(n.k)}</b><span>${esc(n.v)}</span></div>`).join('')}</div>` : ''}</div></li>` : ''}
          ${older.map(f => `<li><span class="v">${esc(f.k)}</span><div><p>${esc(f.v)}</p></div></li>`).join('')}</ol>`) : ''}
        ${support.length ? sec('support', 'Support', `<div class="sup">
          ${support.length ? `<dl class="spec">${support.map(r => `<div><dt>${esc(r.k)}</dt><dd>${esc(r.v)}</dd></div>`).join('')}</dl>` : ''}
        </div>`) : ''}
      </div>
    </div>
  </div>`;

  // Parts: point at a callout or a part and that part lights up.
  const fig = $('.dia');
  if (fig) {
    let pinned = -1;
    // each time a part lights up it borrows a colour from the work line on the Work page, one that reads on this theme
    let lastLit = -1;
    const tint = () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const pool = (ZL.lineColours ? ZL.lineColours() : []).filter(f => f.sat > .3 && (dark ? f.lit > .38 : f.lit < .72) && f.lit > .2);
      if (!pool.length) return;
      let c = pool[Math.floor(Math.random() * pool.length)].c;
      if (c === fig.dataset.c && pool.length > 1) c = pool[(pool.findIndex(f => f.c === c) + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length].c;
      fig.dataset.c = c; $('#parts').style.setProperty('--pc', c);
    };
    const light = i => {
      if (i >= 0 && i !== lastLit) tint();
      lastLit = i;
      $$('.pt,.ld', fig).forEach(g => g.classList.toggle('on', +g.dataset.p === i));
      fig.classList.toggle('lit', i >= 0);
      $$('.calls li').forEach(li => li.classList.toggle('on', +li.dataset.p === i));
    };
    // each part has its own note: the core is the root, the frame a steady fifth, the loose wire never quite in tune
    const { strike, live } = ZL.sound, said = { i: -1 };
    const sing = (i, loud) => {
      if (!live() || (i === said.i && !loud)) return; said.i = i; if (i < 0) return;
      const o = { vol: loud ? .03 : .02, len: loud ? .9 : .6, wet: .55 };
      if (i === 0) strike({ f: 293.66, tone: .55 }, o);
      else if (i === 1) { strike({ f: 440, tone: .45 }, o); strike({ f: 220, tone: .2 }, { ...o, vol: o.vol * .5 }); }
      else { strike({ f: 493.88, tone: .6 }, o); strike({ f: 493.88 * 1.018, tone: .6 }, { ...o, at: .03 }); }
    };
    const rest = () => { said.i = -1; light(pinned); };
    $$('.calls li').forEach(li => {
      const i = +li.dataset.p;
      li.onmouseenter = () => { light(i); sing(i); }; li.onmouseleave = rest; li.onfocus = () => { light(i); sing(i); }; li.onblur = rest;
      li.onclick = () => { pinned = pinned === i ? -1 : i; light(pinned); sing(pinned, true); };
    });
    $$('.pt', fig).forEach(g => {
      const i = +g.dataset.p;
      g.onmouseenter = () => { light(i); sing(i); }; g.onmouseleave = rest;
      g.onclick = () => { if (i === 2 && fam.length) { wire.toggle(); sing(2, true); return; } pinned = pinned === i ? -1 : i; light(pinned); sing(pinned, true); };
    });
    if (fam.length) {
      const b = $('.fam-btn'); b.onclick = e => { e.stopPropagation(); wire.toggle(); sing(2, true); };
      fig.classList.add('has-wire');
    }
  }

  // Pulse: the human part of the mark. Tap it and the people behind it pop out around the circle.
  const wire = (() => {
    const ring = fig && $('.pt[data-p="2"] circle.spin3', fig), sec = $('#parts');
    if (!fam.length || !ring || !sec) return { toggle() { }, close() { } };
    const btn = $('.fam-btn'), label = btn ? btn.textContent : '';
    const TILT = [-6, 5, -3, 7, -5];
    let layer = null, open = false, shut = 0;
    const spots = () => {
      const b = ring.getBoundingClientRect(), sb = sec.getBoundingClientRect();
      const r = b.width / 2, cx = b.left + r, cy = b.top + r, small = innerWidth < 700, n = fam.length;
      const size = small ? Math.min(190, innerWidth * .48) : 252;
      const at = fam.map((_, i) => {
        let x, y;
        if (small) {   // a loose cascade across the middle of the screen
          const k = n > 1 ? i / (n - 1) - .5 : 0;
          x = innerWidth / 2 - size / 2 + k * (innerWidth - size - 28); y = cy - size * .55 + (i % 2 ? size * .42 : -size * .08);
        } else {        // a loose stack in the open margin to the right of the circle, clear of the copy
          const step = n > 1 ? Math.min(size * .6, (innerHeight - 150 - size) / (n - 1)) : 0;
          x = cx + r + 22 + (i % 2) * size * .5; y = cy - (size + step * (n - 1)) / 2 + i * step;
        }
        x = Math.max(10, Math.min(innerWidth - size - 10, x)); y = Math.max(70, Math.min(innerHeight - size - 30, y));
        return { x: x - sb.left, y: y - sb.top, rot: TILT[i % TILT.length] };
      });
      return { cx: cx - sb.left, cy: cy - sb.top, size, at };
    };
    function place(go) {
      const g = spots();
      layer.style.setProperty('--s', g.size + 'px');
      $$('.fp', layer).forEach((el, i) => {
        const p = g.at[i];
        el.style.setProperty('--x', (go ? p.x : g.cx - g.size / 2) + 'px'); el.style.setProperty('--y', (go ? p.y : g.cy - g.size / 2) + 'px');
        el.style.setProperty('--r', (go ? p.rot : 0) + 'deg'); el.style.setProperty('--k', go ? 1 : .18);
      });
    }
    const onresize = () => open && place(true);
    function show() {
      if (open) return; clearTimeout(shut);
      if (!layer) {
        layer = document.createElement('div'); layer.className = 'fam';
        layer.innerHTML = fam.map((f, i) => `<figure class="fp" style="--d:${i}" tabindex="0"><img src="${esc(f.src)}" alt="${esc(f.cap || '')}" draggable="false">${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ''}</figure>`).join('');
        sec.appendChild(layer);
        $$('.fp', layer).forEach(el => el.addEventListener('pointerdown', () => { $$('.fp', layer).forEach(x => x.classList.remove('top')); el.classList.add('top'); }));
        place(false); layer.getBoundingClientRect();
      }
      open = true; fig.classList.add('pulled');
      const rb = ring.getBoundingClientRect(), want = innerHeight * (innerWidth < 700 ? .42 : .47), off = rb.top + rb.height / 2 - want;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = Math.abs(off) > 40 ? (calm ? 0 : 380) : 0;
      if (wait || calm && Math.abs(off) > 40) scrollBy({ top: off, behavior: calm ? 'auto' : 'smooth' });
      clearTimeout(shut); shut = setTimeout(() => { if (!open || !layer) return; layer.classList.add('on'); place(true); }, wait);
      if (btn) { btn.setAttribute('aria-expanded', 'true'); btn.textContent = 'Tuck them back'; }
      if (ZL.sound.live()) fam.forEach((_, i) => setTimeout(() => ZL.sound.strike({ f: 1320 + i * 196, tone: .8, mono: true }, { vol: .012, len: .06, wet: .25 }), i * 70));
      setTimeout(() => { addEventListener('pointerdown', away, true); addEventListener('keydown', esc_); addEventListener('resize', onresize); }, 0);
    }
    function close() {
      if (!open) return; open = false;
      layer.classList.remove('on'); fig.classList.remove('pulled'); place(false);
      if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.textContent = label; }
      removeEventListener('pointerdown', away, true); removeEventListener('keydown', esc_); removeEventListener('resize', onresize);
      shut = setTimeout(() => { if (!open && layer) { layer.remove(); layer = null; } }, 700);
      if (ZL.sound.live()) ZL.sound.fx.close();
    }
    function away(e) { if (!e.target.closest('.fp, .fam-btn, .pt[data-p="2"]')) close(); }
    function esc_(e) { if (e.key === 'Escape') close(); }
    signal.addEventListener('abort', () => { removeEventListener('pointerdown', away, true); removeEventListener('keydown', esc_); removeEventListener('resize', onresize); if (layer) layer.remove(); });
    return { toggle: () => (open ? close() : show()), close };
  })();

  // Table of contents follows the reading position.
  const links = $$('.mtoc a');
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.id === e.target.id)); });
  }, { rootMargin: '-30% 0px -60% 0px' });
  $$('.msec').forEach(s => io.observe(s));
  links.forEach(a => a.onclick = e => { e.preventDefault(); const t = $('#' + a.dataset.id); t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); history.replaceState(null, '', '#' + a.dataset.id); });

  // Sections settle in as they arrive.
  // sections turning up as you read: the faintest tick, a step higher each time
  let rk = 0;
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); ZL.sound.fx.reveal(rk++ % 8); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.msec').forEach(s => rv.observe(s));


  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 60); }
  signal.addEventListener('abort', () => { io.disconnect(); rv.disconnect(); });
});
