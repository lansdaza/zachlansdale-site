/* Lab: tools, toys and Board games. Play opens the thing on a stage without leaving the page. */
ZL.page('/lab/', async ({ signal, back }) => {
  const { $, esc } = ZL;
  const C = await ZL.boot('/lab/'); if (signal.aborted) return;
  // Filmed loops of each experiment running. A cover uploaded in the studio always wins over these.
  let TH = {}; try { TH = await fetch('/data/lab-thumbs.json').then(r => r.ok ? r.json() : {}); } catch { }
  if (signal.aborted) return;
  const still = !matchMedia('(prefers-reduced-motion: no-preference)').matches || (navigator.connection && navigator.connection.saveData);
  const S = C.site;
  const L = C.lab;
  const plays = L.filter(l => l.kind === 'play').length;
  $('#intro').innerHTML = `<h1>${esc(S.labTitle || 'Lab')}</h1>
    <p class="meta">${L.length} things · ${plays} you can play with here</p>
    <p class="lead">${esc(S.labLead)}</p><p class="body">${esc(S.labBody)}</p>`;
  const arrow = '<svg class="ar" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.25 11.75 11.75 4.25M5.5 4.25h6.25v6.25"/></svg>';
  const GROUPS = { board: [S.boardTitle || 'Made for Board', S.boardLine || ''], '': [S.labMoreTitle || 'Tools and experiments', S.labMoreLine || ''] };
  const order = [...new Set(L.map(l => l.group || ''))];
  const norm = u => String(u || '').replace(/\/+$/, '');
  const loopOf = l => TH[l.id] || Object.values(TH).find(t => t.url && norm(t.url) === norm(l.url));
  const cover = l => {
    const t = loopOf(l), own = l.cover && !/^\/assets\/lab\//.test(l.cover);
    if (t && !own) return `<img src="${esc(t.img)}" alt="" loading="lazy">${t.vid && !still ? `<video muted loop playsinline preload="none" data-src="${esc(t.vid)}" aria-hidden="true"></video>` : ''}`;
    return l.cover ? `<img src="${esc(l.cover)}" alt="" loading="lazy">` : `<span class="nocv">${ZL.MARK}</span>`;
  };
  const tile = l => {
    const ext = /^https?:/.test(l.url);
    const go = l.kind === 'play' ? 'Play' : ext ? 'Visit' : 'Open';
    return `<div class="ltw"><a class="lt" href="${esc(l.url)}" aria-label="${esc(go + ' ' + l.title + (l.year ? ', ' + l.year : '') + (l.line ? '. ' + l.line : ''))}${ext ? ', opens in a new tab' : ''}" ${ext ? 'target="_blank" rel="noopener"' : ''} data-play="${l.kind === 'play' ? esc(l.id) : ''}"${l.kind === 'play' ? ' data-own' : ''}>
      <div class="cv">${cover(l)}<span class="badge">${l.kind === 'play' ? '<i></i>' : ''}${esc(l.tag || go)}</span><span class="go">${go}${ext ? arrow : ''}</span></div>
      <div class="tx"><b>${esc(l.title)}<small>${esc(l.year || '')}</small></b><p>${esc(l.line)}</p></div></a>
      ${l.source ? `<a class="src" href="${esc(l.source)}" download>Source and license</a>` : ''}</div>`;
  };
  const grid = $('#grid');
  grid.outerHTML = order.map(g => {
    const [t, line] = GROUPS[g] || [g, ''];
    const items = L.filter(l => (l.group || '') === g);
    const buy = g === 'board' && S.boardLink ? `<a class="btn ghost sm buy" href="${esc(S.boardLink)}" target="_blank" rel="noopener">${esc(S.boardLinkLabel || 'Get a Board')}${arrow}</a>` : '';
    return `<section class="lgroup"><div class="art lgh"><h2>${esc(t)}</h2>${line ? `<p class="body">${esc(line)}</p>` : ''}${buy}</div>
      <div class="labgrid">${items.map(tile).join('')}</div></section>`;
  }).join('');
  document.querySelectorAll('.labgrid').forEach(g => [...g.children].forEach((a, i) => { a.style.animation = `rise .7s var(--ease) ${i * 50}ms both`; }));
  // loops play only while they're on screen, and fade in over the still once they're actually moving
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) { v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); } v.play().catch(() => { }); }
    else v.pause();
  }), { rootMargin: '120px 0px' });
  document.querySelectorAll('.lt .cv video').forEach(v => vio.observe(v));
  signal.addEventListener('abort', () => { vio.disconnect(); document.querySelectorAll('.lt .cv video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); }); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-play]');
    if (!a || !a.dataset.play || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); ZL.sound.fx.play();
    const l = L.find(x => x.id === a.dataset.play);
    const st = document.createElement('div');
    st.className = 'stage'; st.setAttribute('role', 'dialog'); st.setAttribute('aria-label', l.title);
    st.innerHTML = `<div class="top"><b>${esc(l.title)}</b><a class="btn ghost sm" href="${esc(l.url)}" target="_blank" rel="noopener">Full screen ${arrow}</a><button class="btn sm" id="stx">Close</button></div><iframe src="${esc(l.url)}" title="${esc(l.title)}" allow="autoplay; fullscreen; clipboard-write" loading="eager"></iframe>`;
    document.body.appendChild(st);
    document.documentElement.style.overflow = 'hidden';
    signal.addEventListener('abort', () => { document.documentElement.style.overflow = ''; });
    const close = () => { ZL.sound.fx.close(); st.remove(); document.documentElement.style.overflow = ''; removeEventListener('keydown', k); };
    const k = ev => { if (ev.key === 'Escape') close(); };
    addEventListener('keydown', k, { signal });
    st.querySelector('#stx').onclick = close;
    st.querySelector('#stx').focus();
  }, { signal });
});
