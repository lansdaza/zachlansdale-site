/* Studio: the site, editable. Same pages, same order, same type. Changes stay a draft until you Publish. */
(() => {
  const { $, $$, esc, toast, copy } = ZL;
  const CATS = ['technology', 'fintech', 'healthcare', 'hospitality', 'arts & culture', 'professional services'];
  const VIEWS = [['work', 'Work', '/'], ['lab', 'Lab', '/lab/'], ['about', 'About', '/about/'], ['taste', 'Taste', '/taste/']];
  const OLD = { frames: 'work', brands: 'work', words: 'work', inbox: 'work', access: 'taste', versions: 'work' };
  const DRAFT = 'zl-studio-draft', DONE = 'zl-inbox-done';
  const FINE = matchMedia('(hover:hover) and (pointer:fine)');
  let C = null, LIVE = '', LIVEO = null, dirty = false, reqs = [], INBOX = [], NOTES = {}, TH = {}, PASS = null;

  const hash0 = location.hash.slice(1).split('/');
  const st = { view: VIEWS.some(v => v[0] === hash0[0]) ? hash0[0] : (OLD[hash0[0]] || 'work'), inbox: hash0[0] === 'inbox' || hash0[1] === 'inbox', copy: hash0[1] === 'copy', brand: null, sel: new Set(), last: null, hidden: true, lab: null, af: 'pending', uploads: [] };

  const api = async (path, opt = {}) => {
    const r = await fetch(path, { credentials: 'same-origin', ...opt, headers: { ...(opt.body && typeof opt.body === 'string' ? { 'content-type': 'application/json' } : {}), ...(opt.headers || {}) } });
    let d = null; try { d = await r.json(); } catch { }
    if (!r.ok) { const e = new Error((d && d.error) || 'Something went wrong'); e.status = r.status; e.data = d; throw e; }
    return d;
  };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const brandOf = id => C.brands.find(b => b.id === id);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const SPARK = '<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 .5 7.2 4.8 11.5 6 7.2 7.2 6 11.5 4.8 7.2.5 6l4.3-1.2z"/></svg>';
  const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6"/></svg>';
  const BACK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>';
  const X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg>';

  /* ---------- the words, where they sit on the site ---------- */
  const F = {
    workLead: ['Headline', 'hl', 'one sentence, big', 20], workBody: ['Under it', 'body', 'two or three short sentences', 45],
    workTitle: ['Wall heading', 'h2', 'above the frames when no brand is picked'],
    name: ['Your name', 'line'], role: ['Role', 'line'], credit: ['Credit line', 'line', 'shows in every frame'],
    labTitle: ['Page title', 'title'], labLead: ['Opening line', 'lead', 'one sentence', 14], labBody: ['Under it', 'body', 'two sentences', 40],
    boardTitle: ['Group title', 'h2'], boardLine: ['Group line', 'small', 'what Board is and how play works here', 40],
    boardLink: ['Where to buy a Board', 'line', 'leave empty to hide the button'], boardLinkLabel: ['Buy button text', 'line'],
    labMoreTitle: ['Group title', 'h2'], labMoreLine: ['Group line', 'small', 'optional', 30],
    aboutLead: ['Overview', 'lead', 'one or two sentences', 30],
    parts: ['Parts', 'kv', 'the three discs of the mark, in order'], family: ['Pulse photos', 'photos', 'tap the dotted circle or the button and these pop out around it. Up to 5'], wireBtn: ['Button under Pulse', 'line', 'shows once there’s a photo'], specs: ['Specifications', 'kv', 'a row called Model sets the model number'],
    principles: ['Operating principles', 'lines', 'one per line', 60], issues: ['Known issues', 'lines', 'one per line, end with | By design, | Investigating or | Won’t fix', 80],
    firmware: ['Firmware', 'kv', 'oldest first, the last one shows as Running'], now: ['Loaded right now', 'kv'], support: ['Support notes', 'kv', 'email and links come from Contact'],
    tasteLead: ['Opening line', 'lead', 'one sentence', 10], tasteBody: ['Under it', 'body', 'what it is and why it’s by request', 40],
    tasteAsk: ['Form title', 'line'], tasteOwn: ['Under the form title', 'line', 'the nudge for people who want their own'], tasteThanks: ['After they send it', 'line'],
    email: ['Email', 'line'], hello: ['Pill text', 'line', 'rolls into your email on hover'], socials: ['Links', 'links'], foot: ['Footer note', 'line']
  };
  const PAGEOF = k => ({ work: 'Work', lab: 'Lab', board: 'Lab', about: 'About', parts: 'About', family: 'About', wire: 'About', specs: 'About', principles: 'About', issues: 'About', firmware: 'About', now: 'About', support: 'About', taste: 'Taste' })[k.replace(/[A-Z].*$/, '')] || 'every page';

  /* ---------- state ---------- */
  let tq = 0;
  function touch() {
    dirty = JSON.stringify(C) !== LIVE;
    $('#pub').classList.toggle('dirty', dirty);
    $('#state').classList.toggle('dirty', dirty);
    cancelAnimationFrame(tq); tq = requestAnimationFrame(() => { const n = dirty ? changes().length : 0; $('#state b').textContent = dirty ? plural(Math.max(1, n), 'change') : 'All live'; if (!$('#chg').hidden) openChanges(); });
    try { dirty ? localStorage.setItem(DRAFT, JSON.stringify({ at: Date.now(), base: C.updated, c: C })) : localStorage.removeItem(DRAFT); } catch { }
  }
  addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  const setLive = () => { LIVE = JSON.stringify(C); LIVEO = JSON.parse(LIVE); };

  /* undo, instead of are-you-sure */
  let undoFn = null;
  function undoable(msg, fn) {
    const snap = JSON.stringify(C), view = { ...st, sel: new Set(st.sel) };
    fn(); touch(); render();
    undoFn = () => { C = JSON.parse(snap); Object.assign(st, view); touch(); render(); utoast('Undone'); undoFn = null; };
    utoast(msg, undoFn);
  }
  function utoast(msg, undo) {
    let t = $('#utoast');
    if (!t) { t = document.createElement('div'); t.id = 'utoast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Undo</button>' : ''}`;
    if (undo) $('button', t).onclick = () => undo();
    t.classList.add('on'); clearTimeout(utoast.t); utoast.t = setTimeout(() => t.classList.remove('on'), undo ? 7000 : 2200);
  }

  /* ---------- boot ---------- */
  (async function boot() {
    let me;
    try { me = await api('/api/me'); } catch { me = { admin: false, setup: false }; }
    if (!me.admin) return gate(me.setup);
    await loadAll();
  })();

  async function loadAll() {
    C = await api('/api/content?all=1'); setLive();
    $('#tabs').hidden = false; $('#acts').hidden = false;
    let draft = null; try { draft = JSON.parse(localStorage.getItem(DRAFT) || 'null'); } catch { }
    if (draft && draft.c && JSON.stringify(draft.c) !== LIVE) st.restore = draft;
    const [r, ib, nt, th, cp] = await Promise.allSettled([api('/api/access'), fetch('/api/inbox', { cache: 'no-store' }).then(r => r.ok ? r.json() : { batches: [] }), fetch('/data/brand-notes.json').then(r => r.json()), fetch('/data/lab-thumbs.json').then(r => r.json()), fetch('/data/copy-pass.json', { cache: 'no-store' }).then(r => r.json())]);
    reqs = r.value || []; INBOX = (ib.value && ib.value.batches) || []; NOTES = nt.value || {}; TH = th.value || {}; PASS = (cp.value && cp.value.edits) ? cp.value : null;
    go(st.view, st.inbox); touch();
  }

  function gate(setup) {
    $('#tabs').hidden = true; $('#acts').hidden = true;
    $('#s').innerHTML = setup ? `<form class="gate" id="lg"><h1>Studio</h1><p>Where the site gets edited. Only you get in.</p>
        <input class="inp" type="password" name="password" placeholder="Password" autocomplete="current-password" required>
        <button class="btn" style="align-self:flex-start">Sign in</button></form>`
      : `<div class="gate"><h1>Almost</h1><p>The studio needs a password before anyone can sign in. Set it once in Netlify:</p>
        <ol><li>Open the project in Netlify, then Project configuration, Environment variables.</li><li>Add <code>ADMIN_PASSWORD</code> with a long password only you know. Mark it secret.</li><li>Redeploy, then come back here.</li></ol></div>`;
    const f = $('#lg'); if (!f) return;
    f.querySelector('input').focus();
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const b = f.querySelector('button'); b.innerHTML = '<span class="spin" style="border-top-color:#fff"></span>';
      try { await api('/api/login', { method: 'POST', body: JSON.stringify({ password: f.password.value }) }); f.password.value = ''; await loadAll(); }
      catch (err) { toast(err.message); b.textContent = 'Sign in'; f.password.select(); }
    });
  }

  /* ---------- navigation: the same four pages as the site ---------- */
  const pendingInbox = () => { let d; try { d = new Set(JSON.parse(localStorage.getItem(DONE) || '[]')); } catch { d = new Set(); } const have = new Set((C?.frames || []).map(f => f.id)); return INBOX.filter(b => !d.has(b.id) && b.frames.some(f => !have.has(f.id))); };
  function tabs() {
    const waiting = reqs.filter(r => r.status === 'pending').length, inb = pendingInbox().length;
    $('#tabs').innerHTML = VIEWS.map(([id, n]) => `<button data-t="${id}" ${st.view === id ? 'aria-current="page"' : ''}>${n}${id === 'work' && inb ? `<span class="ct" title="${plural(inb, 'brand')} from Figma">${inb}</span>` : ''}${id === 'taste' && waiting ? `<span class="ct" title="${plural(waiting, 'person')} waiting">${waiting}</span>` : ''}</button>`).join('') + '<i class="pip" aria-hidden="true"></i>';
    $$('#tabs button').forEach(b => b.onclick = () => go(b.dataset.t));
    requestAnimationFrame(() => { const a = $('#tabs [aria-current]'), p = $('#tabs .pip'); if (a && p) { p.style.width = a.offsetWidth + 'px'; p.style.transform = `translateX(${a.offsetLeft}px)`; } });
  }
  function go(v, inbox = false) {
    if (v !== st.view) { st.sel.clear(); st.lab = null; }
    st.view = v; st.inbox = v === 'work' && inbox; st.copy = false;
    history.replaceState(null, '', '#' + v + (st.inbox ? '/inbox' : ''));
    const p = VIEWS.find(x => x[0] === v); $('#prev').href = p[2] + '?preview';
    tabs(); render(); scrollTo(0, 0);
  }
  function render() {
    closeChanges();
    if (st.copy && copyEdits().length) return vCopy();
    st.copy = false;
    ({ work: vWork, lab: vLab, about: vAbout, taste: vTaste })[st.view]();
    const n = copyEdits().length;
    if (n && !st.inbox) {
      const pages = [...new Set(copyEdits().map(e => e.page))];
      $('#s').insertAdjacentHTML('afterbegin', `<section class="tray copy"><div class="tico" aria-hidden="true">Aa</div><div class="ttx"><b>${esc(PASS.title || 'Copy pass')} ready</b><span>${plural(n, 'edit')} to review, across ${pages.length > 2 ? pages.slice(0, -1).join(', ') + ' and ' + pages.at(-1) : pages.join(' and ')}</span></div><button class="btn" data-copy>Review</button></section>`);
      $('[data-copy]').onclick = () => { st.copy = true; history.replaceState(null, '', '#' + st.view + '/copy'); render(); scrollTo(0, 0); };
    }
  }

  /* ---------- a copy pass: suggested edits to the words, applied only when you say so ---------- */
  const CDONE = 'zl-copy-done';
  const kvRow = e => (C.site[e.k] || []).find(r => (r.k || '').trim().toLowerCase() === e.row.toLowerCase());
  const rowsText = R => R.map(r => `${r.k}  ${r.v}`).join('\n');
  const curOf = e => {
    if (e.t === 'site') return C.site[e.k] || '';
    if (e.t === 'brand') return C.brands.some(b => b.id === e.brand.id) || C.frames.some(f => f.p === e.brand.id) ? null : '';
    if (e.t === 'lab') { const l = C.lab.find(x => x.id === e.id); return l ? (l[e.f] || '') : null; }
    if (e.t === 'list') { const L = C.site[e.k] || []; return L.length > e.i ? String(L[e.i]) : null; }
    if (e.t === 'kv') { const r = kvRow(e); return r ? (r.v || '') : null; }
    if (e.t === 'rows') return rowsText(C.site[e.k] || []);
    if (e.t === 'kvkey') { const r = kvRow(e); return r ? r.k : null; }
    if (e.t === 'rowdel') { const r = kvRow(e); return r ? `${r.k}  ${r.v}` : null; }
    return null;
  };
  const nextOf = e => { if (e.t === 'rows') return rowsText(e.v); if (e.t === 'rowdel') return ''; if (e.t === 'list' && e.tag) { const c = curOf(e) || ''; return e.v + (c.includes('|') ? ' | ' + c.split('|').slice(1).join('|').trim() : ''); } return e.v; };
  const shownOf = e => e.t === 'list' && e.tag ? (curOf(e) || '').split('|')[0].trim() : curOf(e);
  const applyEdit = e => { const v = nextOf(e); if (e.t === 'brand') { C.brands.unshift({ ...e.brand }); C.frames.push(...e.frames.map(f => ({ ...f }))); } else if (e.t === 'site') C.site[e.k] = v; else if (e.t === 'lab') C.lab.find(x => x.id === e.id)[e.f] = v; else if (e.t === 'list') C.site[e.k][e.i] = v; else if (e.t === 'kv') kvRow(e).v = v; else if (e.t === 'rows') C.site[e.k] = e.v.map(x => ({ ...x })); else if (e.t === 'kvkey') { const r = kvRow(e); if (r) r.k = e.v; } else if (e.t === 'rowdel') { const r = kvRow(e); C.site[e.k] = C.site[e.k].filter(x => x !== r); } };
  const passDone = () => { try { return JSON.parse(localStorage.getItem(CDONE) || '[]'); } catch { return []; } };
  const markPass = on => { let d = passDone().filter(x => x !== PASS.id); if (on) d.push(PASS.id); try { localStorage.setItem(CDONE, JSON.stringify(d)); } catch { } };
  function copyEdits() { if (!PASS || !C || passDone().includes(PASS.id)) return []; return PASS.edits.filter(e => { const c = curOf(e); return c !== null && c !== nextOf(e); }); }
  function vCopy() {
    const L = copyEdits(), order = ['Work', 'Lab', 'About', 'Taste', 'Every page'];
    const groups = order.map(p => [p, L.filter(e => e.page === p)]).filter(g => g[1].length);
    $('#s').innerHTML = `<button class="crumb" id="cback">${BACK}${VIEWS.find(v => v[0] === st.view)[1]}</button>
      <div class="shead"><div><h1>${esc(PASS.title || 'Copy pass')}</h1><p>${esc(PASS.from || 'Suggested edits')}. Untick anything you’d rather keep. Applying puts the edits in your draft, so you can Preview it all before anything goes live.</p></div></div>
      <div class="cp">${groups.map(([pg, es]) => `<section class="cpg"><h2>${esc(pg)}</h2>${es.map(e => `<label class="cpe${e.optional ? ' opt' : ''}"><input type="checkbox" data-e="${L.indexOf(e)}"${e.optional ? '' : ' checked'}>
        <div class="cpb"><div class="cpl"><b>${esc(e.label)}</b>${e.optional ? '<i>Optional</i>' : ''}${e.note ? `<em>${esc(e.note)}</em>` : ''}</div>
        ${e.t === 'brand' ? '' : `<p class="was">${esc(shownOf(e)) || '<span>Empty</span>'}</p>`}<p class="now">${e.t === 'rowdel' ? '<span>Removed</span>' : esc(e.t === 'rows' ? nextOf(e) : e.v)}</p>${e.t === 'brand' ? `<div class="cpth">${e.frames.map(f => `<img src="${esc(f.src)}" alt="" loading="lazy">`).join('')}</div>` : ''}</div></label>`).join('')}</section>`).join('')}</div>
      <div class="cpft"><button class="btn" id="capply"></button><button class="btn ghost" id="cskip">Skip the whole pass</button></div>`;
    const count = () => { const n = $$('.cp input:checked').length; $('#capply').textContent = n ? `Apply ${n} to my draft` : 'Nothing picked'; $('#capply').disabled = !n; $$('.cpe').forEach(x => x.classList.toggle('on', $('input', x).checked)); };
    $$('.cp input').forEach(i => i.onchange = count); count();
    const back = () => { st.copy = false; history.replaceState(null, '', '#' + st.view); render(); scrollTo(0, 0); };
    $('#cback').onclick = back;
    $('#cskip').onclick = () => { markPass(true); back(); utoast('Copy pass skipped', () => { markPass(false); render(); utoast('Back in the tray'); }); };
    $('#capply').onclick = () => {
      const picked = $$('.cp input:checked').map(i => L[+i.dataset.e]), snap = JSON.stringify(C);
      picked.forEach(applyEdit); markPass(true); touch(); back();
      utoast(`Applied ${plural(picked.length, 'edit')}. Preview, then Publish.`, () => { C = JSON.parse(snap); markPass(false); touch(); render(); utoast('Undone'); });
    };
  }
  const restoreBanner = () => st.restore ? `<div class="banner"><span>You have unpublished changes from ${new Date(st.restore.at).toLocaleString()}.</span><span style="display:flex;gap:6px"><button class="btn sm" id="rsY">Bring them back</button><button class="btn ghost sm" id="rsN">Discard</button></span></div>` : '';
  function bindRestore() {
    if (!$('#rsY')) return;
    $('#rsY').onclick = () => { C = st.restore.c; st.restore = null; touch(); render(); toast('Draft restored. Publish when ready.'); };
    $('#rsN').onclick = () => { st.restore = null; try { localStorage.removeItem(DRAFT); } catch { } render(); };
  }
  const crumb = (path, label) => `<a class="crumb-url" href="${path}" target="zl-site">${label || 'zachlansdale.me' + path}${ARROW}</a>`;

  /* ---------- publish, preview, and what changed ---------- */
  async function publish() {
    if (!dirty) { toast('Nothing new to publish'); return; }
    const b = $('#pub'); b.innerHTML = '<span class="spin" style="border-top-color:#fff"></span>';
    try { const d = await api('/api/content', { method: 'PUT', body: JSON.stringify(C) }); C.updated = d.updated; setLive(); touch(); closeChanges(); try { localStorage.setItem('zl-published', d.updated); sessionStorage.removeItem('zl-content'); } catch { } toast('Live. Open tabs of the site update on their own.'); }
    catch (err) { if (err.status === 401) { toast('Signed out. Sign in again; your draft is safe.'); gate(true); } else toast(err.message); }
    b.textContent = 'Publish';
  }
  $('#pub').onclick = publish;
  $('#state').onclick = e => { e.stopPropagation(); $('#chg').hidden ? openChanges() : closeChanges(); };
  $('#prev').onclick = () => { try { dirty && localStorage.setItem(DRAFT, JSON.stringify({ at: Date.now(), base: C.updated, c: C })); } catch { } };

  function changes() {
    const L = LIVEO, out = [];
    if (!L) return out;
    const bn = id => (brandOf(id) || L.brands.find(b => b.id === id) || { n: 'a brand' }).n;
    const lf = new Map(L.frames.map(f => [f.id, f])), cf = new Map(C.frames.map(f => [f.id, f]));
    const T = { add: new Map(), rem: new Map(), hid: new Map(), shw: new Map(), mov: new Map(), edt: new Map() };
    const tally = (m, k) => m.set(k, (m.get(k) || 0) + 1);
    for (const [id, f] of cf) {
      const o = lf.get(id); if (!o) { tally(T.add, f.p); continue; }
      if (o.p !== f.p) tally(T.mov, f.p);
      if ((o.on !== false) !== (f.on !== false)) tally(f.on === false ? T.hid : T.shw, f.p);
      if (o.c !== f.c || !!o.cover !== !!f.cover || o.src !== f.src || o.video !== f.video) tally(T.edt, f.p);
    }
    for (const [id, f] of lf) if (!cf.has(id)) tally(T.rem, f.p);
    const fr = n => plural(n, 'frame');
    T.add.forEach((n, p) => out.push(`Added ${fr(n)} to ${bn(p)}`));
    T.rem.forEach((n, p) => out.push(`Removed ${fr(n)} from ${bn(p)}`));
    T.mov.forEach((n, p) => out.push(`Moved ${fr(n)} to ${bn(p)}`));
    T.hid.forEach((n, p) => out.push(`Hid ${fr(n)} in ${bn(p)}`));
    T.shw.forEach((n, p) => out.push(`Showed ${fr(n)} in ${bn(p)}`));
    T.edt.forEach((n, p) => out.push(`Changed ${fr(n)} in ${bn(p)}`));
    const lb = new Map(L.brands.map(b => [b.id, b])), FN = { n: 'name', t: 'line', d: 'about', k: 'categories', logo: 'logo' };
    C.brands.forEach(b => {
      const o = lb.get(b.id); if (!o) return out.push(`New brand: ${b.n}`);
      if ((o.on !== false) !== (b.on !== false)) out.push(`${b.on === false ? 'Hid' : 'Showed'} ${b.n}`);
      const ch = Object.keys(FN).filter(k => JSON.stringify(o[k] || '') !== JSON.stringify(b[k] || ''));
      if (ch.length) out.push(`Edited ${b.n}’s ${ch.map(k => FN[k]).join(', ')}`);
    });
    L.brands.forEach(b => { if (!brandOf(b.id)) out.push(`Deleted ${b.n}`); });
    const order = a => a.map(x => x.id).filter(id => lb.has(id) && brandOf(id));
    if (order(C.brands).join() !== order(L.brands).join()) out.push('Changed the order of the brands');
    const ll = new Map(L.lab.map(l => [l.id, l])), cl = new Set(C.lab.map(l => l.id));
    C.lab.forEach(l => {
      const o = ll.get(l.id); if (!o) return out.push(`New in the Lab: ${l.title}`);
      if ((o.on !== false) !== (l.on !== false)) out.push(`${l.on === false ? 'Hid' : 'Showed'} ${l.title} in the Lab`);
      else if (JSON.stringify({ ...o, on: 0 }) !== JSON.stringify({ ...l, on: 0 })) out.push(`Edited ${l.title} in the Lab`);
    });
    L.lab.forEach(l => { if (!cl.has(l.id)) out.push(`Removed ${l.title} from the Lab`); });
    const lo = a => a.map(x => x.id).filter(id => ll.has(id) && cl.has(id)).join();
    if (lo(C.lab) !== lo(L.lab)) out.push('Changed the order of the Lab');
    const keys = new Set([...Object.keys(L.site || {}), ...Object.keys(C.site || {})]);
    keys.forEach(k => { if (JSON.stringify(L.site[k] ?? '') !== JSON.stringify(C.site[k] ?? '')) out.push(`Rewrote “${F[k] ? F[k][0] : k}” on ${PAGEOF(k)}`); });
    return out;
  }
  function openChanges() {
    const pop = $('#chg'), list = changes(), n = list.length;
    pop.innerHTML = `<div class="ch-h"><b>${dirty ? `${plural(Math.max(1, n), 'change')} not live yet` : 'Everything is live'}</b><button class="x" data-x aria-label="Close">${X}</button></div>
      ${dirty ? `<ul class="chl">${list.slice(0, 16).map(t => `<li>${esc(t)}</li>`).join('')}${n > 16 ? `<li class="more">and ${n - 16} more</li>` : ''}</ul>
        <div class="ch-a"><button class="btn sm" data-pub>Publish</button><a class="btn ghost sm" href="${$('#prev').getAttribute('href')}" target="zl-preview" data-prv>Preview</a><span class="sp"></span><button class="btn ghost sm danger" data-discard>Discard all</button></div>`
        : '<p class="ch-p">The site matches what you see here.</p>'}
      <div class="ch-v"><button class="vbtn" data-vers>Earlier versions</button><div id="vl"></div></div>`;
    pop.hidden = false;
    $('[data-x]', pop).onclick = closeChanges;
    const p = $('[data-pub]', pop); if (p) p.onclick = publish;
    const d = $('[data-discard]', pop); if (d) d.onclick = () => { closeChanges(); undoable('Changes discarded', () => { C = JSON.parse(LIVE); st.sel.clear(); }); };
    $('[data-vers]', pop).onclick = versions;
  }
  function closeChanges() { $('#chg').hidden = true; }
  document.addEventListener('click', e => { if (!$('#chg').hidden && !e.target.closest('#chg,#state')) closeChanges(); });
  async function versions() {
    const vl = $('#vl'); vl.innerHTML = '<span class="spin"></span>';
    try {
      const v = await api('/api/history');
      vl.innerHTML = v.length ? `<p class="ch-p">Each publish keeps the version it replaced.</p>` + v.map(t => `<div class="ver"><span>${new Date(t).toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span><button class="btn ghost sm" data-at="${t}">Bring back</button></div>`).join('') : '<p class="ch-p">Nothing yet. Each publish keeps the version it replaced.</p>';
      $$('[data-at]', vl).forEach(b => b.onclick = async () => {
        if (dirty && !confirm('Bringing back an old version replaces your unpublished changes. Go ahead?')) return;
        try { await api('/api/history/restore', { method: 'POST', body: JSON.stringify({ at: +b.dataset.at }) }); C = await api('/api/content?all=1'); setLive(); touch(); render(); toast('That version is live again.'); } catch (e) { toast(e.message); }
      });
    } catch (e) { vl.textContent = e.message; }
  }

  /* ---------- words, edited in the site's own type ---------- */
  function W(k) {
    const [label, type, hint, words] = F[k];
    const top = (extra = '') => `<div class="wl"><span>${esc(label)}${hint ? ` <i>${esc(hint)}</i>` : ''}</span>${extra}</div>`;
    if (type === 'photos') {
      const L = C.site[k] || [];
      return `<div class="wx t-photos" data-photos="${k}">${top()}<div class="phs">${L.map((p, i) => `<div class="phc"><div class="phi"><img src="${esc(p.src)}" alt=""></div>
        <input class="ed" data-i="${i}" value="${esc(p.cap || '')}" placeholder="Caption, like my wife">
        <div class="pha"><button class="x" data-mv="${i}" data-d="-1" aria-label="Move up" title="Earlier"${i ? '' : ' disabled'}>↑</button><button class="x" data-mv="${i}" data-d="1" aria-label="Move down" title="Later"${i < L.length - 1 ? '' : ' disabled'}>↓</button><button class="x" data-rm="${i}" aria-label="Remove photo" title="Remove">×</button></div></div>`).join('')}
        ${L.length < 5 ? `<button class="phc add" data-addp><span>+</span><b>Add photos</b><i>Location data is stripped when they upload</i></button>` : ''}</div></div>`;
    }
    if (type === 'kv' || type === 'links') {
      const L = C.site[k] || [], a = type === 'kv' ? ['k', 'v', 'Label', 'Value'] : ['label', 'url', 'Name', 'https://'];
      return `<div class="wx t-${type}" data-list="${k}">${top()}<div class="kvs">${L.map((r, i) => `<div class="kv"><input class="ed kk" data-i="${i}" data-f="${a[0]}" value="${esc(r[a[0]] || '')}" placeholder="${a[2]}"><input class="ed kvv" data-i="${i}" data-f="${a[1]}" value="${esc(r[a[1]] || '')}" placeholder="${a[3]}"><button class="x" data-rm="${i}" aria-label="Remove row">${X}</button></div>`).join('')}</div><button class="addrow" data-add>+ Add a row</button></div>`;
    }
    const v = C.site[k], val = type === 'lines' ? (v || []).join('\n') : (v || '');
    const one = ['line', 'title', 'h2'].includes(type), voice = ['hl', 'lead', 'body', 'small'].includes(type);
    return `<div class="wx t-${type}" data-w="${k}">${top(voice ? `<button class="voice" data-voice>${SPARK}In my voice</button>` : '')}
      ${one ? `<input class="ed ${type}" data-k="${k}" value="${esc(val)}" placeholder="${esc(label)}">` : `<textarea class="ed ${type}" data-k="${k}" rows="1" placeholder="${esc(label)}">${esc(val)}</textarea>`}<div data-slot></div></div>`;
  }
  const grow = t => { if (t.tagName !== 'TEXTAREA') return; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; };
  function bindWords(root) {
    $$('.wx[data-w]', root).forEach(w => {
      const k = w.dataset.w, type = F[k][1], inp = $('[data-k]', w);
      const set = v => { C.site[k] = type === 'lines' ? v.split('\n').map(x => x.trim()).filter(Boolean) : v; touch(); };
      inp.oninput = () => { set(inp.value); grow(inp); };
      requestAnimationFrame(() => grow(inp));
      const vb = $('[data-voice]', w); if (vb) vb.onclick = () => voice(w, k, inp, set);
    });
    $$('.wx[data-photos]', root).forEach(w => {
      const k = w.dataset.photos, L = C.site[k] = C.site[k] || [];
      const redo = () => { const cur = $(`.wx[data-photos="${k}"]`) || w, n = document.createElement('div'); n.innerHTML = W(k); const nw = n.firstElementChild; cur.replaceWith(nw); bindWords(nw.parentNode); };
      $$('input[data-i]', w).forEach(i => i.oninput = () => { L[+i.dataset.i].cap = i.value; touch(); });
      $$('[data-rm]', w).forEach(b => b.onclick = () => { const i = +b.dataset.rm, gone = L.splice(i, 1)[0]; touch(); redo(); utoast('Photo removed', () => { L.splice(i, 0, gone); touch(); redo(); }); });
      $$('[data-mv]', w).forEach(b => b.onclick = () => { const i = +b.dataset.mv, j = i + +b.dataset.d; [L[i], L[j]] = [L[j], L[i]]; touch(); redo(); });
      const add = $('[data-addp]', w); if (add) add.onclick = async () => {
        const files = await pickMany('image/*'); if (!files.length) return;
        for (const f of files.slice(0, 5 - L.length)) {
          toast('Uploading ' + f.name);
          try { L.push({ src: await privatePhoto(f), cap: '' }); touch(); } catch (e) { toast(e.message); }
        }
        redo();
        toast('Added. Write a caption, then Preview.');
      };
    });
    $$('.wx[data-list]', root).forEach(w => {
      const k = w.dataset.list, L = C.site[k] = C.site[k] || [];
      const redo = focusLast => { const n = document.createElement('div'); n.innerHTML = W(k); const nw = n.firstElementChild; w.replaceWith(nw); bindWords(nw.parentNode === root ? nw.parentNode : nw.parentNode); if (focusLast) { const ins = $$('.kv input', nw); ins[ins.length - 2]?.focus(); } };
      $$('input[data-i]', w).forEach(i => i.oninput = () => { L[+i.dataset.i][i.dataset.f] = i.value; touch(); });
      $$('[data-rm]', w).forEach(b => b.onclick = () => { L.splice(+b.dataset.rm, 1); touch(); redo(); });
      $('[data-add]', w).onclick = () => { L.push(F[k][1] === 'kv' ? { k: '', v: '' } : { label: '', url: '' }); touch(); redo(true); };
    });
    addEventListener('resize', () => $$('textarea.ed', root).forEach(grow), { once: true });
  }
  function voice(w, k, inp, set) {
    const slot = $('[data-slot]', w);
    if (slot.innerHTML) { slot.innerHTML = ''; return; }
    slot.innerHTML = `<div class="ask-row"><input class="inp" placeholder="Anything to steer it? (optional)"><button class="btn sm">Draft</button></div>`;
    const note = $('input', slot); note.focus();
    const run = async () => {
      const body = { field: F[k][0], hint: F[k][2] || '', words: F[k][3] || 20, current: inp.value, note: note.value };
      slot.innerHTML = '<div class="sugg"><span class="lbl"><span class="spin"></span> Writing</span></div>';
      try { const d = await api('/api/draft', { method: 'POST', body: JSON.stringify(body) }); suggest(d.text); }
      catch (err) {
        if (err.data && err.data.prompt) {
          await copy(err.data.prompt);
          slot.innerHTML = `<div class="sugg"><span class="lbl">No model connected yet</span><p style="margin:0;font-size:14px">I copied a prompt with your voice rules in it. Paste it into Claude, then paste the answer here.</p><textarea class="ta serif" rows="3" placeholder="Paste Claude’s answer"></textarea><div class="row"><button class="btn" data-use>Use this</button><button class="btn ghost" data-x>Never mind</button></div></div>`;
          $('[data-use]', slot).onclick = () => { const t = $('textarea', slot).value.trim(); if (t) { inp.value = t.replace(/—/g, ', '); set(inp.value); grow(inp); } slot.innerHTML = ''; };
          $('[data-x]', slot).onclick = () => slot.innerHTML = '';
        } else { slot.innerHTML = ''; toast(err.message); }
      }
    };
    const suggest = text => {
      slot.innerHTML = `<div class="sugg"><span class="lbl">A draft in your voice</span><div class="tx">${esc(text)}</div><div class="row"><button class="btn" data-use>Use this</button><button class="btn ghost" data-again>Another</button><button class="btn ghost" data-x>Keep mine</button></div></div>`;
      $('[data-use]', slot).onclick = () => { inp.value = text; set(text); grow(inp); slot.innerHTML = ''; };
      $('[data-again]', slot).onclick = run;
      $('[data-x]', slot).onclick = () => slot.innerHTML = '';
    };
    $('button', slot).onclick = run;
    note.onkeydown = e => { if (e.key === 'Enter') run(); };
  }

  /* ---------- drag to reorder, with a mouse; phones use Earlier and Later ---------- */
  function dragSort(box, itemSel, onDone) {
    if (!FINE.matches) return;
    let it = null, sx = 0, sy = 0, on = false;
    box.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      it = e.target.closest(itemSel); if (!it || !box.contains(it)) return;
      sx = e.clientX; sy = e.clientY; on = false;
    });
    addEventListener('pointermove', e => {
      if (!it) return;
      if (!on) { if (Math.hypot(e.clientX - sx, e.clientY - sy) < 7) return; on = true; it.classList.add('lift'); box.classList.add('sorting'); }
      const t = document.elementFromPoint(e.clientX, e.clientY)?.closest(itemSel);
      if (!t || t === it || t.parentNode !== it.parentNode) return;
      const r = t.getBoundingClientRect(), after = e.clientX > r.left + r.width / 2;
      t.parentNode.insertBefore(it, after ? t.nextSibling : t);
    });
    addEventListener('pointerup', () => {
      if (!it) return;
      const was = on; it.classList.remove('lift'); box.classList.remove('sorting'); it = null; on = false;
      if (was) { const eat = ev => { ev.stopPropagation(); ev.preventDefault(); }; addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => removeEventListener('click', eat, { capture: true }), 250); onDone(); }
    });
  }
  const reorder = (arr, ids) => { const m = new Map(arr.map(x => [x.id, x])); const moved = ids.map(id => m.get(id)).filter(Boolean); const rest = arr.filter(x => !ids.includes(x.id)); return [...moved, ...rest]; };
  const mover = (arr, x, d) => { const i = arr.indexOf(x), j = i + d; if (j < 0 || j >= arr.length) return false; [arr[i], arr[j]] = [arr[j], arr[i]]; return true; };

  /* ================================================================ WORK */
  const hueKey = f => (f.sat < .12 || f.lit < .08 || f.lit > .94) ? 400 + f.lit * 100 : f.hue;
  const ringOf = list => { const cs = list.filter(f => f.on !== false).slice().sort((a, b) => hueKey(a) - hueKey(b)).map(f => f.c); const n = cs.length; return n ? `conic-gradient(${cs.map((c, i) => `${c} ${(i / n * 360).toFixed(1)}deg ${((i + 1) / n * 360).toFixed(1)}deg`).join(',')})` : 'var(--line2)'; };
  const coverOf = b => C.frames.find(f => f.p === b.id && f.cover) || C.frames.find(f => f.p === b.id);
  const logoOf = b => { const cv = coverOf(b); return b.logo ? `<img src="${esc(b.logo)}" alt="">` : cv ? `<img src="${esc(cv.src)}" alt="">` : `<span class="ini">${esc((b.n || '?')[0])}</span>`; };
  const ringHTML = b => `<span class="rgo"><span class="ring" style="background:${ringOf(C.frames.filter(f => f.p === b.id))}"></span><span class="core">${logoOf(b)}</span></span>`;

  function vWork() {
    if (st.inbox) { if (pendingInbox().length) return vInbox(); st.inbox = false; history.replaceState(null, '', '#work'); }
    const pend = pendingInbox();
    $('#s').innerHTML = `${restoreBanner()}<div class="pg"><div class="pgl">
      <header class="phead">${crumb('/')}${W('workLead')}${W('workBody')}
        <details class="more"><summary>Name, role and credit line</summary><div class="morein">${W('name')}${W('role')}${W('credit')}</div></details></header>
      ${pend.length ? `<section class="tray"><div class="tlogos">${pend.slice(0, 6).map(b => b.brand.logo ? `<img src="${esc(b.brand.logo)}" alt="">` : '').join('')}</div><div class="ttx"><b>New from Figma</b><span>${plural(pend.length, 'brand')} · ${plural(pend.reduce((a, b) => a + b.frames.length, 0), 'frame')} waiting for a yes</span></div><button class="btn" id="review">Review</button></section>` : ''}
      <section class="blk"><div class="bh"><h2>Brands</h2><span class="hint">${FINE.matches ? 'Pick one to see its frames and edit it. Drag to reorder.' : 'Tap one to see its frames and edit it.'}</span></div><div class="rings" id="rings"></div></section>
      <section class="blk" id="wall"><div class="bh fh" id="fh"></div><div class="fgrid" id="fg"></div></section>
    </div><aside class="panel float" id="panel"></aside></div>`;
    bindRestore(); bindWords($('.phead'));
    if ($('#review')) $('#review').onclick = () => go('work', true);
    drawRings(); drawWall(); drawPanel();
  }
  function drawRings() {
    const box = $('#rings'); if (!box) return;
    box.innerHTML = `<button class="rg" data-b="" aria-pressed="${!st.brand}"><span class="rgo"><span class="ring" style="background:${ringOf(C.frames)}"></span><span class="core all">${C.frames.filter(f => f.on !== false).length}</span></span><span class="nm">All</span></button>` +
      C.brands.map(b => `<button class="rg${b.on === false ? ' off' : ''}" data-b="${esc(b.id)}" aria-pressed="${st.brand === b.id}" title="${esc(b.n)}">${ringHTML(b)}<span class="nm">${esc(b.n)}</span></button>`).join('') +
      `<button class="rg add" id="nb"><span class="rgo"><span class="core">+</span></span><span class="nm">Add brand</span></button>`;
    $$('.rg[data-b]', box).forEach(r => {
      r.onclick = () => {
        const id = r.dataset.b || null; st.brand = st.brand === id ? null : id; st.sel.clear(); drawRings(); drawWall(); drawPanel();
        if (st.brand && !FINE.matches) $('#panel').classList.remove('full');
        // keep the rings and the start of the wall in view, so picking a brand visibly does something
        const w = $('#wall'); if (FINE.matches && w && w.getBoundingClientRect().top > innerHeight - 220) $('#rings').closest('.blk').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      r.ondragover = e => { if ([...e.dataTransfer.types].includes('Files') && r.dataset.b) { e.preventDefault(); r.classList.add('drop'); } };
      r.ondragleave = () => r.classList.remove('drop');
    });
    $('#nb').onclick = () => {
      const id = 'b-' + uid(); C.brands.push({ id, n: 'New brand', t: '', k: ['technology'], logo: '', on: true });
      st.brand = id; st.sel.clear(); touch(); drawRings(); drawWall(); drawPanel();
      if (!FINE.matches) $('#panel').classList.add('full');
      setTimeout(() => { const i = $('#panel [data-bk=n]'); i && (i.focus(), i.select()); }, 60);
    };
    dragSort(box, '.rg[data-b]:not([data-b=""])', () => { C.brands = reorder(C.brands, $$('.rg[data-b]', box).map(r => r.dataset.b).filter(Boolean)); touch(); drawPanel(); });
    const a = $('.rg[aria-pressed=true]', box); if (a && !FINE.matches) a.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  const listFrames = () => C.frames.filter(f => (!st.brand || f.p === st.brand) && (st.hidden || f.on !== false));
  function drawWall() {
    const fh = $('#fh'); if (!fh) return;
    const b = st.brand && brandOf(st.brand), L = listFrames(), hid = C.frames.filter(f => (!st.brand || f.p === st.brand) && f.on === false).length;
    fh.innerHTML = `${b ? `<h2>${esc(b.n)}</h2>` : `<div class="wt">${W('workTitle')}</div>`}<span class="ct">${plural(L.length, 'frame')}${hid ? ` · ${hid} hidden` : ''}</span><span class="sp"></span>
      ${hid ? `<label class="mini">Show hidden<button class="switch sm" role="switch" id="hid" aria-checked="${st.hidden}"></button></label>` : ''}
      ${b ? `<button class="btn sm" data-addf>Add frames</button>` : `<span class="hint">${FINE.matches ? 'Drop images on a ring to add them' : 'Pick a brand to add frames'}</span>`}`;
    if (!b) bindWords(fh);
    if ($('#hid')) $('#hid').onclick = () => { st.hidden = !st.hidden; drawWall(); };
    const af = $('[data-addf]', fh); if (af) af.onclick = () => pickFrames(st.brand);
    $('#fg').innerHTML = st.uploads.filter(u => !st.brand || u.p === st.brand).map(u => `<div class="ft up"><div><span class="spin"></span><br>${esc(u.name)}<br><small>${esc(u.msg || '')}</small></div></div>`).join('') +
      L.map(f => `<button class="ft${f.on === false ? ' off' : ''}${st.sel.has(f.id) ? ' sel' : ''}" data-id="${esc(f.id)}" title="${esc((brandOf(f.p) || {}).n || '')}"><img src="${esc(f.src)}" alt="" loading="lazy"><span class="bd">${f.cover ? '<span>Cover</span>' : ''}${f.video ? '<span>Video</span>' : ''}${f.on === false ? '<span>Hidden</span>' : ''}</span><i class="cdt" style="background:${esc(f.c)}"></i></button>`).join('') +
      (!L.length ? `<div class="empty-w">${b ? `No frames in ${esc(b.n)} yet. ${FINE.matches ? 'Drop images or video here, or use Add frames.' : 'Use Add frames.'}` : 'No frames yet.'}</div>` : '');
    $$('#fg .ft[data-id]').forEach(el => el.onclick = e => {
      const id = el.dataset.id;
      if (e.shiftKey && st.last) { const ids = L.map(f => f.id); const [a, z] = [ids.indexOf(st.last), ids.indexOf(id)].sort((x, y) => x - y); ids.slice(a, z + 1).forEach(x => st.sel.add(x)); }
      else if (e.metaKey || e.ctrlKey) { st.sel.has(id) ? st.sel.delete(id) : st.sel.add(id); }
      else { st.sel = st.sel.size === 1 && st.sel.has(id) ? new Set() : new Set([id]); }
      st.last = id; $$('#fg .ft').forEach(t => t.classList.toggle('sel', st.sel.has(t.dataset.id))); drawPanel();
      if (st.sel.size && !FINE.matches) $('#panel').classList.add('full');
    });
  }

  function drawPanel() {
    const p = $('#panel'); if (!p) return;
    if (st.view === 'lab') return labPanel(p);
    const sel = C.frames.filter(f => st.sel.has(f.id));
    p.classList.toggle('open', !!(sel.length || st.brand));
    if (sel.length) return framePanel(p, sel);
    if (st.brand && brandOf(st.brand)) return brandPanel(p, brandOf(st.brand));
    st.brand = null;
    const on = C.frames.filter(f => f.on !== false).length;
    p.innerHTML = `<div class="ph"><div class="pt"><b>The wall</b><span>${plural(C.brands.filter(b => b.on !== false).length, 'brand')} · ${plural(on, 'frame')} live</span></div></div>
      <div class="pb"><ul class="tips"><li><b>Pick a ring</b> to edit that brand and see only its frames.</li><li><b>Click a frame</b> to replace it, recolor it or hide it. Shift or Cmd click to pick a few.</li>${FINE.matches ? '<li><b>Drop images or video</b> on a ring to add them to that brand.</li><li><b>Drag rings</b> to change the order on the site.</li>' : ''}<li><b>Preview</b> opens the real site with your changes before anyone else sees them.</li></ul>
      <div class="pact"><button class="btn sm" data-nb>Add a brand</button></div></div>`;
    $('[data-nb]', p).onclick = () => $('#nb').click();
  }
  function sheetHead(p) {
    // on a phone the panel is a sheet: its head toggles it open and closed
    $$('.pb textarea', p).forEach(t => { t.style.overflow = 'hidden'; requestAnimationFrame(() => grow(t)); t.addEventListener('input', () => grow(t)); });
    const h = $('.ph', p); if (!h) return;
    requestAnimationFrame(() => p.style.setProperty('--peek', h.offsetHeight + 'px'));
    h.onclick = e => { if (FINE.matches || e.target.closest('button,input,a')) return; p.classList.toggle('full'); };
  }
  function brandPanel(p, b) {
    const n = C.frames.filter(f => f.p === b.id).length, i = C.brands.indexOf(b);
    p.innerHTML = `<div class="ph"><span class="rgm">${ringHTML(b)}</span><div class="pt"><b data-nm>${esc(b.n)}</b><span>${plural(n, 'frame')}${b.on === false ? ' · hidden' : ''}</span></div><button class="x" data-close aria-label="Close">${X}</button></div>
      <div class="pb">
        <label class="fld"><span>Name</span><input class="inp" data-bk="n" value="${esc(b.n)}"></label>
        <label class="fld"><span>What they do <i>the small line above the name</i></span><input class="inp" data-bk="t" value="${esc(b.t || '')}" placeholder="e.g. AI design tool"></label>
        <label class="fld"><span>About <i>shows when someone points at the ring</i></span><textarea class="inp ta" data-bk="d" rows="2" placeholder="${esc(NOTES[(b.n || '').toLowerCase()] || 'One line about them')}">${esc(b.d || '')}</textarea></label>
        <div class="fld"><span>Logo</span><div class="lgrow"><span class="lgv">${logoOf(b)}</span><button class="btn ghost sm" data-logo>${b.logo ? 'Replace' : 'Upload'}</button>${b.logo ? '<button class="btn ghost sm" data-unlogo>Use the cover frame</button>' : ''}</div></div>
        <div class="fld"><span>Categories</span><div class="catset">${CATS.map(c => `<button class="chip" data-cat="${esc(c)}" aria-pressed="${(b.k || []).includes(c)}">${esc(c[0].toUpperCase() + c.slice(1))}</button>`).join('')}</div></div>
        <div class="tg2">Show on the site<button class="switch" role="switch" data-on aria-checked="${b.on !== false}" aria-label="Show ${esc(b.n)} on the site"></button></div>
        <div class="fld"><span>Order on the site</span><div class="ord"><button class="btn ghost sm" data-mv="-1"${i === 0 ? ' disabled' : ''}>${BACK}Earlier</button><span>${i + 1} of ${C.brands.length}</span><button class="btn ghost sm" data-mv="1"${i === C.brands.length - 1 ? ' disabled' : ''}>Later${BACK.replace('M10 3 5 8l5 5', 'M6 3l5 5-5 5')}</button></div></div>
        <div class="pact"><button class="btn sm" data-addf>Add frames</button><span class="sp"></span><button class="btn sm danger" data-del>Delete brand</button></div>
      </div>`;
    sheetHead(p);
    $('[data-close]', p).onclick = () => { st.brand = null; drawRings(); drawWall(); drawPanel(); };
    $$('[data-bk]', p).forEach(inp => inp.oninput = () => {
      b[inp.dataset.bk] = inp.value; touch();
      if (inp.dataset.bk === 'n') { $('[data-nm]', p).textContent = inp.value; const r = $(`.rg[data-b="${CSS.escape(b.id)}"] .nm`); if (r) r.textContent = inp.value; const h = $('#fh h2'); if (h) h.textContent = inp.value; }
    });
    $$('[data-cat]', p).forEach(x => x.onclick = () => { const c = x.dataset.cat; b.k = (b.k || []).includes(c) ? b.k.filter(y => y !== c) : [...(b.k || []), c]; x.setAttribute('aria-pressed', b.k.includes(c)); touch(); });
    $('[data-on]', p).onclick = () => { b.on = b.on === false; touch(); drawRings(); drawPanel(); };
    $$('[data-mv]', p).forEach(x => x.onclick = () => { if (mover(C.brands, b, +x.dataset.mv)) { touch(); drawRings(); drawPanel(); } });
    $('[data-logo]', p).onclick = async () => { const u = await uploadOne('image/*', 400); if (u) { b.logo = u; touch(); drawRings(); drawPanel(); } };
    const ul = $('[data-unlogo]', p); if (ul) ul.onclick = () => { b.logo = ''; touch(); drawRings(); drawPanel(); };
    $('[data-addf]', p).onclick = () => pickFrames(b.id);
    $('[data-del]', p).onclick = () => undoable(`Deleted ${b.n}${n ? ` and its ${plural(n, 'frame')}` : ''}`, () => { C.frames = C.frames.filter(f => f.p !== b.id); C.brands = C.brands.filter(x => x !== b); st.brand = null; st.sel.clear(); });
  }
  function framePanel(p, sel) {
    const back = st.brand ? `<button class="crumb" data-back>${BACK}${esc(brandOf(st.brand)?.n || 'Back')}</button>` : '';
    const bopts = cur => C.brands.map(b => `<option value="${esc(b.id)}"${b.id === cur ? ' selected' : ''}>${esc(b.n)}</option>`).join('');
    const clear = () => { st.sel.clear(); $$('#fg .ft').forEach(t => t.classList.remove('sel')); drawPanel(); };
    if (sel.length > 1) {
      p.innerHTML = `<div class="ph">${back}<div class="pt"><b>${plural(sel.length, 'frame')}</b><span>Changes apply to all of them</span></div><button class="x" data-close aria-label="Clear selection">${X}</button></div>
        <div class="pb"><div class="stack">${sel.slice(0, 6).map(f => `<img src="${esc(f.src)}" alt="">`).join('')}</div>
        <label class="fld"><span>Move to</span><select class="sel-in" id="mb"><option value="">Pick a brand</option>${bopts('')}</select></label>
        <div class="pact"><button class="btn ghost sm" id="mShow">Show all</button><button class="btn ghost sm" id="mHide">Hide all</button><span class="sp"></span><button class="btn sm danger" id="mDel">Remove</button></div></div>`;
      sheetHead(p);
      $('[data-close]', p).onclick = clear; if (back) $('[data-back]', p).onclick = clear;
      $('#mb').onchange = e => { if (!e.target.value) return; const to = e.target.value; undoable(`Moved ${plural(sel.length, 'frame')} to ${brandOf(to).n}`, () => sel.forEach(f => f.p = to)); };
      $('#mShow').onclick = () => { sel.forEach(f => f.on = true); touch(); drawWall(); drawRings(); };
      $('#mHide').onclick = () => { sel.forEach(f => f.on = false); touch(); drawWall(); drawRings(); };
      $('#mDel').onclick = () => undoable(`Removed ${plural(sel.length, 'frame')}`, () => { const ids = new Set(sel.map(f => f.id)); C.frames = C.frames.filter(f => !ids.has(f.id)); st.sel.clear(); });
      return;
    }
    const f = sel[0];
    p.innerHTML = `<div class="ph">${back}<div class="pt"><b>${back ? (f.video ? 'Video' : 'Frame') : esc(brandOf(f.p)?.n || 'Frame')}</b><span>${f.w} × ${f.h}${f.video ? ' · video' : ''}${f.on === false ? ' · hidden' : ''}</span></div><button class="x" data-close aria-label="Close">${X}</button></div>
      <div class="pb">
        <div class="pv" id="pv" title="${FINE.matches ? 'Drop an image or video here to replace it' : ''}">${f.video ? `<video src="${esc(f.video)}" poster="${esc(f.src)}" muted loop autoplay playsinline></video>` : `<img src="${esc(f.src)}" alt="">`}<span class="pvdrop">Drop to replace</span></div>
        <div class="pact"><button class="btn sm" id="frep">Replace</button><span class="hint">${f.video ? 'With an image or video' : 'With an image or an MP4'}</span></div>
        <label class="fld"><span>Brand</span><select class="sel-in" id="fb">${bopts(f.p)}</select></label>
        <div class="fld"><span>Color <i>sets its place on the wall</i></span><div class="colrow"><label class="cdot" style="background:${esc(f.c)}"><input type="color" id="fcp" value="${esc(f.c)}" aria-label="Pick a colour"></label><input class="inp" id="fc" value="${esc(f.c)}" maxlength="7" spellcheck="false"><button class="btn ghost sm" id="redo">Read again</button></div></div>
        <div class="tg2">Show on the site<button class="switch" role="switch" id="fon" aria-checked="${f.on !== false}" aria-label="Show on the site"></button></div>
        <div class="tg2">Brand cover<button class="switch" role="switch" id="fcov" aria-checked="${!!f.cover}" aria-label="Use as the brand cover"></button></div>
        <div class="pact"><span class="sp"></span><button class="btn sm danger" id="fdel">Remove frame</button></div>
      </div>`;
    sheetHead(p);
    $('[data-close]', p).onclick = clear; if (back) $('[data-back]', p).onclick = clear;
    const pv = $('#pv');
    pv.ondragover = e => { if ([...e.dataTransfer.types].includes('Files')) { e.preventDefault(); e.stopPropagation(); pv.classList.add('drop'); } };
    pv.ondragleave = () => pv.classList.remove('drop');
    pv.ondrop = e => { e.preventDefault(); e.stopPropagation(); pv.classList.remove('drop'); dropOff(); const file = [...e.dataTransfer.files].find(x => /^(image|video)\//.test(x.type)); if (file) replaceFrame(f, file); };
    $('#frep').onclick = async () => { const file = await pickOne('image/*,video/mp4,video/webm,video/quicktime'); if (file) replaceFrame(f, file); };
    $('#fb').onchange = e => { const to = e.target.value; undoable(`Moved to ${brandOf(to).n}`, () => { f.p = to; }); };
    const setC = v => { Object.assign(f, hsl(v)); f.c = v.toLowerCase(); $('.cdot', p).style.background = v; const d = $(`#fg .ft[data-id="${CSS.escape(f.id)}"] .cdt`); if (d) d.style.background = v; touch(); };
    $('#fc').oninput = e => { const v = e.target.value.trim(); if (/^#[0-9a-f]{6}$/i.test(v)) { setC(v); $('#fcp').value = v.toLowerCase(); } };
    $('#fcp').oninput = e => { setC(e.target.value); $('#fc').value = e.target.value; };
    $('#redo').onclick = async () => { try { const im = await loadImg(f.src); Object.assign(f, colourOf(im)); touch(); drawWall(); drawPanel(); toast('Color read again: ' + f.c); } catch { toast('Couldn’t read that one'); } };
    $('#fon').onclick = () => { f.on = f.on === false; touch(); drawWall(); drawRings(); drawPanel(); };
    $('#fcov').onclick = () => { const v = !f.cover; C.frames.filter(x => x.p === f.p).forEach(x => delete x.cover); if (v) f.cover = 1; touch(); drawWall(); drawRings(); drawPanel(); };
    $('#fdel').onclick = () => undoable('Frame removed', () => { C.frames = C.frames.filter(x => x !== f); st.sel.clear(); });
  }

  /* ---------- reading colour, the same way the wall sorts ---------- */
  function hsl(hex) {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, s = 0;
    if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = Math.round(h * 60); if (h < 0) h += 360; }
    return { hue: h, sat: +s.toFixed(2), lit: +l.toFixed(2) };
  }
  function colourOf(src) {
    const c = document.createElement('canvas'), W = 64, H = Math.max(1, Math.round(64 * (src.naturalHeight || src.videoHeight || 1) / (src.naturalWidth || src.videoWidth || 1)));
    c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(src, 0, 0, W, H);
    const px = g.getImageData(0, 0, W, H).data, bins = Array.from({ length: 24 }, () => ({ w: 0, r: 0, g: 0, b: 0 }));
    let all = { n: 0, r: 0, g: 0, b: 0 }, chroma = 0;
    for (let i = 0; i < px.length; i += 4) {
      const r = px[i], gg = px[i + 1], b = px[i + 2]; all.n++; all.r += r; all.g += gg; all.b += b;
      const mx = Math.max(r, gg, b) / 255, mn = Math.min(r, gg, b) / 255, d = mx - mn; if (d < .12) continue;
      let h = mx === r / 255 ? (((gg - b) / 255 / d) % 6) : mx === gg / 255 ? ((b - r) / 255 / d + 2) : ((r - gg) / 255 / d + 4); h = (h * 60 + 360) % 360;
      const bin = bins[Math.floor(h / 15) % 24], w = d * d; bin.w += w; bin.r += r * w; bin.g += gg * w; bin.b += b * w; chroma += w;
    }
    const toHex = (r, g, b) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
    if (chroma / all.n < .012) { const hex = toHex(all.r / all.n, all.g / all.n, all.b / all.n); return { c: hex, ...hsl(hex) }; }
    const top = bins.reduce((a, b) => b.w > a.w ? b : a);
    const hex = toHex(top.r / top.w, top.g / top.w, top.b / top.w);
    return { c: hex, ...hsl(hex) };
  }
  const loadImg = src => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = src; });

  /* ---------- uploads ---------- */
  async function putFile(blob, name, type) {
    const MAX = 4 * 1024 * 1024;
    if (blob.size <= MAX) return api(`/api/media?name=${encodeURIComponent(name)}`, { method: 'POST', headers: { 'content-type': type }, body: blob });
    const parts = Math.ceil(blob.size / MAX), key = Date.now().toString(36) + '-' + name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
    let last;
    for (let i = 0; i < parts; i++) last = await api(`/api/media?key=${key}&part=${i}&parts=${parts}`, { method: 'POST', headers: { 'content-type': type }, body: blob.slice(i * MAX, (i + 1) * MAX) });
    return last;
  }
  const toBlob = (cv, q = .86) => new Promise(r => cv.toBlob(r, 'image/jpeg', q));
  // one file in, a frame's worth of fields out: picture, size, colour, and the video if there is one
  async function readFrame(file, step = () => { }) {
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file), im = await loadImg(url);
      const sc = Math.min(1, 2000 / Math.max(im.naturalWidth, im.naturalHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc);
      const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
      const col = colourOf(im); URL.revokeObjectURL(url);
      step('Uploading');
      const up = await putFile(await toBlob(cv), file.name, 'image/jpeg');
      return { key: up.key, src: up.url, video: undefined, w: cv.width, h: cv.height, ...col };
    }
    if (file.type.startsWith('video/')) {
      if (file.size > 60 * 1024 * 1024) throw new Error('Keep videos under 60 MB');
      const url = URL.createObjectURL(file), v = document.createElement('video');
      v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
      await new Promise((res, rej) => { v.onloadeddata = res; v.onerror = () => rej(new Error('That video won’t open here. Try an MP4.')); });
      v.currentTime = Math.min(.5, (v.duration || 1) / 3); await new Promise(r => v.onseeked = r);
      const sc = Math.min(1, 1600 / Math.max(v.videoWidth, v.videoHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(v.videoWidth * sc); cv.height = Math.round(v.videoHeight * sc); cv.getContext('2d').drawImage(v, 0, 0, cv.width, cv.height);
      const col = colourOf(Object.assign(cv, { naturalWidth: cv.width, naturalHeight: cv.height }));
      step('Uploading poster');
      const poster = await putFile(await toBlob(cv, .84), file.name + '-poster', 'image/jpeg');
      step('Uploading video');
      const vid = await putFile(file, file.name, file.type === 'video/quicktime' ? 'video/mp4' : file.type);
      URL.revokeObjectURL(url);
      return { key: vid.key, src: poster.url, video: vid.url, w: cv.width, h: cv.height, ...col };
    }
    throw new Error('Not an image or video');
  }
  async function addFiles(files, brand) {
    if (!brand || !brandOf(brand)) { toast('Pick a brand first'); return; }
    if (st.view === 'work' && st.brand !== brand) { st.brand = brand; st.sel.clear(); drawRings(); drawPanel(); }
    let n = 0;
    for (const file of files) {
      const u = { name: file.name, msg: 'Reading', p: brand }; st.uploads.push(u); drawWall();
      try { const r = await readFrame(file, m => { u.msg = m; drawWall(); }); const fr = { id: r.key, src: r.src, p: brand, w: r.w, h: r.h, c: r.c, hue: r.hue, sat: r.sat, lit: r.lit, on: true }; if (r.video) fr.video = r.video; C.frames.unshift(fr); touch(); n++; }
      catch (err) { toast(`${file.name}: ${err.message || 'upload failed'}`); if (err.status === 401) gate(true); }
      st.uploads.splice(st.uploads.indexOf(u), 1); drawWall();
    }
    if (n) { drawRings(); drawPanel(); utoast(`Added ${plural(n, 'frame')} to ${brandOf(brand).n}. Publish to put them on the wall.`); }
  }
  async function pickFrames(brand) { const p = $('#pick'); p.onchange = () => { const fs = [...p.files]; p.value = ''; if (fs.length) addFiles(fs, brand); }; p.click(); }
  async function replaceFrame(f, file) {
    const old = JSON.stringify(f), tile = $(`#fg .ft[data-id="${CSS.escape(f.id)}"]`);
    tile && tile.classList.add('busy'); const b = $('#frep'); if (b) b.innerHTML = '<span class="spin"></span> Uploading';
    try {
      const r = await readFrame(file, m => { if ($('#frep')) $('#frep').innerHTML = `<span class="spin"></span> ${m}`; });
      Object.assign(f, { src: r.src, w: r.w, h: r.h, c: r.c, hue: r.hue, sat: r.sat, lit: r.lit }); if (r.video) f.video = r.video; else delete f.video;
      touch(); drawWall(); drawRings(); drawPanel();
      utoast('Frame replaced', () => { Object.keys(f).forEach(k => delete f[k]); Object.assign(f, JSON.parse(old)); touch(); drawWall(); drawRings(); drawPanel(); utoast('Undone'); });
    } catch (err) { toast(err.message || 'Upload failed'); if (err.status === 401) gate(true); drawPanel(); }
    tile && tile.classList.remove('busy');
  }

  // dropping files: on a ring adds to that brand, on the wall adds to the picked brand
  let dragN = 0;
  const dropOn = () => { $('#veil').classList.add('on'); $('#veil b').textContent = st.brand ? `Drop to add to ${brandOf(st.brand)?.n}` : 'Drop on a brand ring'; };
  const dropOff = () => { dragN = 0; $('#veil').classList.remove('on'); $$('.rg.drop').forEach(r => r.classList.remove('drop')); };
  addEventListener('dragenter', e => { if (!C || st.view !== 'work' || st.inbox || ![...e.dataTransfer.types].includes('Files')) return; dragN++; dropOn(); });
  addEventListener('dragleave', () => { dragN = Math.max(0, dragN - 1); if (!dragN) dropOff(); });
  addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  addEventListener('drop', e => {
    if (![...e.dataTransfer.types].includes('Files')) return; e.preventDefault();
    const ring = e.target.closest && e.target.closest('.rg[data-b]'); dropOff();
    if (st.view !== 'work') return;
    const files = [...e.dataTransfer.files].filter(f => /^(image|video)\//.test(f.type)); if (!files.length) return;
    const to = ring && ring.dataset.b || st.brand;
    if (!to) { toast('Drop them on a brand ring, or pick a brand first'); return; }
    addFiles(files, to);
  });

  /* single upload for logos, covers and HTML toys */
  function pickOne(accept) {
    return new Promise(res => { const p = $('#pick1'); p.accept = accept; p.onchange = () => { res(p.files[0] || null); p.value = ''; }; p.click(); });
  }
  function pickMany(accept) {
    return new Promise(res => { const p = document.createElement('input'); p.type = 'file'; p.accept = accept; p.multiple = true; p.onchange = () => res([...p.files]); p.click(); });
  }
  // family photos: re-drawn (which drops location and camera data) and stored under a random name nobody can guess
  async function privatePhoto(file) {
    const url = URL.createObjectURL(file), im = await loadImg(url), sc = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight));
    const cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc);
    cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
    const rnd = [...crypto.getRandomValues(new Uint8Array(16))].map(b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
    return (await api(`/api/media?key=lw-${rnd}&part=0&parts=1`, { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: await toBlob(cv, .86) })).url;
  }
  async function uploadOne(accept, maxSide = 1600) {
    const file = await pickOne(accept); if (!file) return null;
    toast('Uploading ' + file.name);
    try {
      if (file.type === 'text/html' || file.type === 'image/svg+xml') return (await putFile(file, file.name, file.type)).url;
      const url = URL.createObjectURL(file), im = await loadImg(url), sc = Math.min(1, maxSide / Math.max(im.naturalWidth, im.naturalHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc);
      const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      return (await putFile(await toBlob(cv), file.name, 'image/jpeg')).url;
    } catch (err) { toast(err.message); return null; }
  }

  /* ---------- inbox: frames pulled from Figma, waiting for a yes ---------- */
  function vInbox() {
    const list = pendingInbox();
    $('#s').innerHTML = `${restoreBanner()}<button class="crumb" id="iback">${BACK}Work</button>
      <div class="shead"><div><h1>New from Figma</h1><p>Untick anything you don’t want and check the brand. Adding puts them in your draft, so nothing is live until you Publish.</p></div>${list.length > 1 ? '<button class="btn" id="iball">Add all</button>' : ''}</div>
      <div id="ib">${list.map(b => {
        const match = b.brand.id && C.brands.find(x => x.id === b.brand.id) || C.brands.find(x => x.n.toLowerCase() === (b.brand.n || '').toLowerCase());
        const have = new Set(C.frames.map(f => f.id));
        return `<section class="ibx" data-b="${esc(b.id)}">
          <div class="ibh"><div class="who">${b.brand.logo ? `<img src="${esc(b.brand.logo)}" alt="">` : ''}<div><b>${esc(b.brand.n)}</b><span>${b.frames.length} frames${b.from ? ` · <a href="${esc(b.from)}" target="_blank" rel="noopener">from Figma</a>` : ''} · ${esc(b.at || '')}</span></div></div>
            <label class="ibsel"><span class="lbl">Brand</span><select data-brand>${match ? '' : `<option value="__new">New brand: ${esc(b.brand.n)}</option>`}${C.brands.map(x => `<option value="${esc(x.id)}"${match && match.id === x.id ? ' selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label></div>
          <div class="ibg">${b.frames.map(f => `<label class="ibf${have.has(f.id) ? ' had' : ''}"><input type="checkbox" data-f="${esc(f.id)}" ${have.has(f.id) ? 'disabled' : f.pick === false ? '' : 'checked'}><img src="${esc(f.src)}" alt="" loading="lazy" style="aspect-ratio:${f.w}/${f.h};background:${esc(f.c)}"><span class="ibdot" style="background:${esc(f.c)}"></span><span class="nm">${esc(f.name || '')}</span></label>`).join('')}</div>
          <div class="ibft"><button class="btn" data-add>Add to the site</button><button class="btn ghost" data-skip>Skip this batch</button></div></section>`;
      }).join('')}</div>`;
    bindRestore();
    $('#iback').onclick = () => go('work');
    const markDone = id => { let d; try { d = new Set(JSON.parse(localStorage.getItem(DONE) || '[]')); } catch { d = new Set(); } d.add(id); localStorage.setItem(DONE, JSON.stringify([...d])); tabs(); };
    $$('#ib .ibx').forEach(box => {
      const b = INBOX.find(x => x.id === box.dataset.b);
      const count = () => { const n = $$('input[data-f]:checked', box).length; $('[data-add]', box).textContent = n ? `Add ${n} to the site` : 'Nothing picked'; $('[data-add]', box).disabled = !n; };
      $$('input[data-f]', box).forEach(i => i.onchange = count); count();
      $('[data-skip]', box).onclick = () => { markDone(b.id); box.remove(); if (!pendingInbox().length) go('work'); toast('Skipped. It won’t come back.'); };
      box._add = () => {
        let pid = $('[data-brand]', box).value;
        if (pid === '__new') { pid = 'b-' + uid(); C.brands.push({ id: pid, n: b.brand.n, t: b.brand.t || '', k: ['technology'], logo: b.brand.logo || '', on: true }); }
        else { const br = C.brands.find(x => x.id === pid); if (br && !br.logo && b.brand.logo) br.logo = b.brand.logo; }
        const pick = new Set($$('input[data-f]:checked', box).map(i => i.dataset.f));
        const add = b.frames.filter(f => pick.has(f.id) && !C.frames.some(x => x.id === f.id)).map(f => ({ id: f.id, src: f.src, p: pid, w: f.w, h: f.h, c: f.c, hue: f.hue, sat: f.sat, lit: f.lit, on: true }));
        C.frames.unshift(...add); touch(); markDone(b.id);
        return { n: add.length, pid };
      };
      $('[data-add]', box).onclick = () => {
        const r = box._add(); toast(`Added ${r.n}. Publish when you’re happy.`);
        if (pendingInbox().length) { box.remove(); } else { st.brand = r.pid; go('work'); }
      };
    });
    const all = $('#iball');
    if (all) {
      const total = () => { const n = $$('#ib input[data-f]:checked').length; all.textContent = n ? `Add all ${n}` : 'Nothing picked'; all.disabled = !n; };
      $$('#ib input[data-f]').forEach(i => i.addEventListener('change', total)); total();
      all.onclick = () => {
        let n = 0, k = 0;
        $$('#ib .ibx').forEach(box => { if (!$$('input[data-f]:checked', box).length) return; n += box._add().n; k++; });
        toast(`Added ${plural(n, 'frame')} from ${plural(k, 'brand')}. Publish when you’re happy.`);
        st.brand = null; go('work');
      };
    }
  }

  /* ================================================================ LAB */
  const GROUPS = [['board', 'boardTitle', 'boardLine'], ['', 'labMoreTitle', 'labMoreLine']];
  function vLab() {
    $('#s').innerHTML = `${restoreBanner()}<div class="pg"><div class="pgl">
      <header class="phead">${crumb('/lab/')}${W('labTitle')}${W('labLead')}${W('labBody')}</header><div id="lgs"></div>
    </div><aside class="panel float" id="panel"></aside></div>`;
    bindRestore(); bindWords($('.phead'));
    drawLab(); drawPanel();
  }
  const loopOf = l => { const n = u => String(u || '').replace(/\/+$/, ''); return TH[l.id] || Object.values(TH).find(t => t.url && n(t.url) === n(l.url)) };
  const labCover = l => {
    const t = loopOf(l), own = l.cover && !/^\/assets\/lab\//.test(l.cover);
    return own || !t ? (l.cover ? `<img src="${esc(l.cover)}" alt="" loading="lazy">` : `<span class="nocv">${ZL.MARK}</span>`) : `<img src="${esc(t.img)}" alt="" loading="lazy">`;
  };
  function drawLab() {
    const box = $('#lgs'); if (!box) return;
    const seen = [...new Set(C.lab.map(l => l.group || ''))], order = [...seen, ...GROUPS.map(g => g[0]).filter(g => !seen.includes(g))];
    box.innerHTML = order.map(g => {
      const G = GROUPS.find(x => x[0] === g) || [g, null, null], L = C.lab.filter(l => (l.group || '') === g);
      return `<section class="blk lgroup" data-g="${esc(g)}"><div class="gh">${G[1] ? W(G[1]) : ''}${G[2] ? W(G[2]) : ''}${g === 'board' ? `<details class="more"><summary>Buy button</summary><div class="morein">${W('boardLink')}${W('boardLinkLabel')}</div></details>` : ''}</div>
        <div class="lgrid">${L.map(l => `<div class="lt lc${l.on === false ? ' off' : ''}${st.lab === l.id ? ' sel' : ''}" data-id="${esc(l.id)}" role="button" tabindex="0" aria-pressed="${st.lab === l.id}">
          <div class="cv">${labCover(l)}<span class="badge">${l.kind === 'play' ? '<i></i>' : ''}${esc(l.tag || (l.kind === 'play' ? 'Play' : 'Open'))}</span>${l.on === false ? '<span class="hidc">Hidden</span>' : ''}</div>
          <div class="tx"><b>${esc(l.title)}<small>${esc(l.year || '')}</small></b><p>${esc(l.line)}</p></div></div>`).join('')}
          <button class="lt addc" data-addg="${esc(g)}"><div class="cv"><span>+ Add a thing</span></div></button></div></section>`;
    }).join('');
    bindWords(box);
    $$('.lc', box).forEach(c => {
      const pick = () => { st.lab = st.lab === c.dataset.id ? null : c.dataset.id; $$('.lc', box).forEach(x => { x.classList.toggle('sel', x.dataset.id === st.lab); x.setAttribute('aria-pressed', x.dataset.id === st.lab); }); drawPanel(); if (st.lab && !FINE.matches) $('#panel').classList.add('full'); };
      c.onclick = pick; c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } };
    });
    $$('[data-addg]', box).forEach(b => b.onclick = () => {
      const l = { id: 'l-' + uid(), title: 'New thing', line: '', year: String(new Date().getFullYear()), kind: 'link', url: 'https://', cover: '', tag: '', on: true };
      if (b.dataset.addg) l.group = b.dataset.addg;
      const last = C.lab.map(x => x.group || '').lastIndexOf(b.dataset.addg); C.lab.splice(last + 1, 0, l);
      st.lab = l.id; touch(); drawLab(); drawPanel(); if (!FINE.matches) $('#panel').classList.add('full');
      setTimeout(() => { const i = $('#panel [data-lk=title]'); i && (i.focus(), i.select()); }, 60);
    });
    $$('.lgrid', box).forEach(g => dragSort(g, '.lc', () => { C.lab = reorder(C.lab, $$('#lgs .lc').map(c => c.dataset.id)); touch(); drawPanel(); }));
  }
  function labPanel(p) {
    const l = C.lab.find(x => x.id === st.lab);
    p.classList.toggle('open', !!l);
    if (!l) {
      st.lab = null;
      p.innerHTML = `<div class="ph"><div class="pt"><b>The Lab</b><span>${plural(C.lab.filter(x => x.on !== false).length, 'thing')} live</span></div></div>
        <div class="pb"><ul class="tips"><li><b>Click a card</b> to change its words, cover or where it opens.</li>${FINE.matches ? '<li><b>Drag cards</b> to reorder them within a group.</li>' : ''}<li><b>Upload an HTML file</b> to host a toy that plays right on the page.</li><li>A cover you upload always beats the filmed loop.</li></ul></div>`;
      return;
    }
    const i = C.lab.indexOf(l), ext = /^https?:/.test(l.url);
    p.innerHTML = `<div class="ph"><div class="pt"><b data-nm>${esc(l.title)}</b><span>${l.kind === 'play' ? 'Plays on the page' : ext ? 'Opens another site' : 'Opens a page'}${l.on === false ? ' · hidden' : ''}</span></div><button class="x" data-close aria-label="Close">${X}</button></div>
      <div class="pb">
        <div class="pv lpv">${labCover(l)}</div>
        <div class="pact"><button class="btn ghost sm" data-cover>${l.cover ? 'Replace cover' : 'Upload a cover'}</button>${l.cover && loopOf(l) ? '<button class="btn ghost sm" data-uncover>Use the filmed loop</button>' : ''}</div>
        <label class="fld"><span>Title</span><input class="inp" data-lk="title" value="${esc(l.title)}"></label>
        <label class="fld"><span>One line</span><textarea class="inp ta" data-lk="line" rows="2">${esc(l.line || '')}</textarea></label>
        <div class="two"><label class="fld"><span>Year</span><input class="inp" data-lk="year" value="${esc(l.year || '')}"></label><label class="fld"><span>Badge</span><input class="inp" data-lk="tag" value="${esc(l.tag || '')}" placeholder="Play, Site, Shop"></label></div>
        <label class="fld"><span>Opens as</span><select class="sel-in" data-lk="kind"><option value="play"${l.kind === 'play' ? ' selected' : ''}>Plays on the page</option><option value="link"${l.kind !== 'play' ? ' selected' : ''}>A link</option></select></label>
        <div class="fld"><span>Address</span><div class="colrow"><input class="inp" data-lk="url" value="${esc(l.url)}" placeholder="/lab/thing/ or https://"><button class="btn ghost sm" data-html>Upload HTML</button></div></div>
        <label class="fld"><span>Group</span><select class="sel-in" data-lk="group"><option value=""${!l.group ? ' selected' : ''}>${esc(C.site.labMoreTitle || 'Tools and experiments')}</option><option value="board"${l.group === 'board' ? ' selected' : ''}>${esc(C.site.boardTitle || 'Made for Board')}</option></select></label>
        <label class="fld"><span>Source download <i>optional</i></span><input class="inp" data-lk="source" value="${esc(l.source || '')}" placeholder="/lab/thing/source.zip"></label>
        <div class="tg2">Show on the site<button class="switch" role="switch" data-on aria-checked="${l.on !== false}" aria-label="Show on the site"></button></div>
        <div class="fld"><span>Order</span><div class="ord"><button class="btn ghost sm" data-mv="-1"${i === 0 ? ' disabled' : ''}>${BACK}Earlier</button><span>${i + 1} of ${C.lab.length}</span><button class="btn ghost sm" data-mv="1"${i === C.lab.length - 1 ? ' disabled' : ''}>Later${BACK.replace('M10 3 5 8l5 5', 'M6 3l5 5-5 5')}</button></div></div>
        <div class="pact"><a class="btn ghost sm" href="${esc(l.url)}" target="_blank" rel="noopener">Open it${ARROW}</a><span class="sp"></span><button class="btn sm danger" data-del>Delete</button></div>
      </div>`;
    sheetHead(p);
    const card = () => $(`#lgs .lc[data-id="${CSS.escape(l.id)}"]`);
    $('[data-close]', p).onclick = () => { st.lab = null; $$('#lgs .lc').forEach(x => x.classList.remove('sel')); drawPanel(); };
    $$('[data-lk]', p).forEach(inp => {
      const k = inp.dataset.lk, set = () => {
        if (k === 'group') { if (inp.value) l.group = inp.value; else delete l.group; touch(); drawLab(); return drawPanel(); }
        l[k] = inp.value; touch();
        const c = card(); if (!c) return;
        if (k === 'title') { $('b', c).firstChild.textContent = inp.value; $('[data-nm]', p).textContent = inp.value; }
        if (k === 'line') $('p', c).textContent = inp.value;
        if (k === 'year') $('b small', c).textContent = inp.value;
        if (k === 'tag' || k === 'kind') $('.badge', c).innerHTML = `${l.kind === 'play' ? '<i></i>' : ''}${esc(l.tag || (l.kind === 'play' ? 'Play' : 'Open'))}`;
      };
      inp.tagName === 'SELECT' ? inp.onchange = set : inp.oninput = set;
    });
    $('[data-on]', p).onclick = () => { l.on = l.on === false; touch(); drawLab(); drawPanel(); };
    $$('[data-mv]', p).forEach(x => x.onclick = () => { if (mover(C.lab, l, +x.dataset.mv)) { touch(); drawLab(); drawPanel(); } });
    $('[data-cover]', p).onclick = async () => { const u = await uploadOne('image/*', 1600); if (u) { l.cover = u; touch(); drawLab(); drawPanel(); } };
    const uc = $('[data-uncover]', p); if (uc) uc.onclick = () => { l.cover = ''; touch(); drawLab(); drawPanel(); };
    $('[data-html]', p).onclick = async () => { const u = await uploadOne('text/html'); if (u) { l.url = u; l.kind = 'play'; l.tag = l.tag || 'Play'; touch(); drawLab(); drawPanel(); toast('Hosted. It plays right on the page.'); } };
    $('[data-del]', p).onclick = () => undoable(`Deleted ${l.title}`, () => { C.lab = C.lab.filter(x => x !== l); st.lab = null; });
  }

  /* ================================================================ ABOUT */
  function vAbout() {
    $('#s').innerHTML = `${restoreBanner()}<div class="pg"><div class="pgl">
      <header class="phead">${crumb('/about/')}${W('aboutLead')}</header>
      <section class="blk manual">${['parts', 'family', 'wireBtn', 'specs', 'principles', 'issues', 'firmware', 'now', 'support'].map(W).join('')}</section>
    </div><aside class="panel stat" id="panel"><div class="ph"><div class="pt"><b>On every page</b><span>The contact pill, your links and the footer</span></div></div><div class="pb">${['email', 'hello', 'socials', 'foot'].map(W).join('')}</div></aside></div>`;
    bindRestore(); bindWords($('#s'));
  }

  /* ================================================================ TASTE */
  function vTaste() {
    $('#s').innerHTML = `${restoreBanner()}<div class="pg"><div class="pgl">
      <header class="phead">${crumb('/taste/')}${W('tasteLead')}${W('tasteBody')}</header>
      <section class="blk"><div class="bh"><h2>The request form</h2></div>${W('tasteAsk')}${W('tasteOwn')}${W('tasteThanks')}</section>
    </div><aside class="panel stat${reqs.some(r => r.status === 'pending') ? ' first' : ''}" id="panel"></aside></div>`;
    bindRestore(); bindWords($('#s'));
    requests();
  }
  function requests() {
    const p = $('#panel'); if (!p) return;
    const f = st.af, list = reqs.filter(r => f === 'all' || r.status === f), n = s => reqs.filter(r => r.status === s).length;
    p.innerHTML = `<div class="ph"><div class="pt"><b>Requests</b><span>${n('pending') ? `${plural(n('pending'), 'person')} waiting` : 'People asking to see Taste'}</span></div><button class="x" id="rf" aria-label="Refresh" title="Refresh"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v3h-3"/></svg></button></div>
      <div class="pb"><div class="seg" id="af">${[['pending', 'Waiting'], ['approved', 'In'], ['all', 'Everyone']].map(([k, l]) => `<button data-f="${k}" aria-pressed="${f === k}">${l} <small>${k === 'all' ? reqs.length : n(k)}</small></button>`).join('')}</div>
      <div id="al">${list.length ? '' : `<p class="empty-p">${f === 'pending' ? 'Nobody waiting right now. Approve someone and you get a personal link to send them.' : 'Nothing here yet.'}</p>`}</div></div>`;
    $('#rf').onclick = async () => { try { reqs = await api('/api/access'); tabs(); requests(); toast('Up to date'); } catch (e) { toast(e.message); } };
    $$('#af button').forEach(b => b.onclick = () => { st.af = b.dataset.f; requests(); });
    $('#al').insertAdjacentHTML('beforeend', list.map(r => `<div class="acc-card" data-e="${esc(r.email)}">
      <div><b>${esc(r.name || 'No name')}</b> <span class="stat-chip ${esc(r.status)}">${esc({ pending: 'Waiting', approved: 'In', revoked: 'Revoked', declined: 'Declined' }[r.status] || r.status)}</span>
        <div class="em">${esc(r.email)} · ${new Date(r.at).toLocaleDateString()}${r.opened ? ' · opened ' + new Date(r.opened).toLocaleDateString() : ''}</div>${r.why ? `<p class="why">${esc(r.why)}</p>` : ''}${r.own ? `<div class="em own">Wants their own · ${r.scope === 'team' ? 'for a team' : 'for themselves'}${r.tools && r.tools.length ? ' · ' + esc(r.tools.join(', ')) : ''}</div>` : ''}</div>
      <div class="acts">${r.status === 'approved' ? '<button class="btn ghost sm" data-a="approve">New link</button><button class="btn ghost sm" data-a="revoke">Revoke</button>' : '<button class="btn sm" data-a="approve">Approve</button>' + (r.status === 'pending' ? '<button class="btn ghost sm" data-a="decline">Decline</button>' : '')}<button class="btn sm danger" data-a="delete">Delete</button></div>
      <div data-link></div></div>`).join(''));
    $$('#al .acc-card').forEach(card => {
      $$('[data-a]', card).forEach(b => b.onclick = async () => {
        const action = b.dataset.a, email = card.dataset.e;
        if (action === 'delete' && !confirm('Delete this request? This one can’t be undone.')) return;
        try {
          const d = await api('/api/access/decide', { method: 'POST', body: JSON.stringify({ email, action }) });
          reqs = await api('/api/access'); tabs();
          if (d.link) {
            st.af = 'approved'; requests();
            const c = $(`.acc-card[data-e="${CSS.escape(email)}"] [data-link]`), r = reqs.find(x => x.email === email) || {};
            const sub = encodeURIComponent('You’re in: Taste Protocol');
            const bod = encodeURIComponent(`Hey${r.name ? ' ' + r.name.split(' ')[0] : ''},\n\nYou’re in. Here’s your link to Taste:\n${d.link}\n\nIt opens a short page on what to expect, then Taste itself in Claude. It’s just for you. Let me know what you make with it.\n\nZach`);
            if (c) c.innerHTML = `<div class="link-box"><code>${esc(d.link)}</code><button class="btn sm" data-cp>Copy link</button><a class="btn ghost sm" href="mailto:${esc(email)}?subject=${sub}&body=${bod}">Email it</a></div>`;
            const cp = c && $('[data-cp]', c); if (cp) cp.onclick = async () => { if (await copy(d.link)) toast('Link copied'); };
            toast('Approved. Send them the link.');
          } else requests();
        } catch (e) { toast(e.message); }
      });
    });
  }

  /* ---------- keys ---------- */
  addEventListener('keydown', e => {
    if (!C) return;
    const typing = e.target.closest && e.target.closest('input,textarea,select,[contenteditable]');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.shiftKey && !typing && undoFn) { e.preventDefault(); undoFn(); return; }
    if (e.key === 'Escape') {
      if (!$('#chg').hidden) return closeChanges();
      if (typing) return e.target.blur();
      if (st.sel.size) { st.sel.clear(); $$('#fg .ft').forEach(t => t.classList.remove('sel')); return drawPanel(); }
      if (st.brand) { st.brand = null; drawRings(); drawWall(); return drawPanel(); }
      if (st.lab) { st.lab = null; drawLab(); return drawPanel(); }
    }
    if ((e.key === 'Backspace' || e.key === 'Delete') && !typing && st.view === 'work' && st.sel.size) {
      e.preventDefault(); const ids = new Set(st.sel);
      undoable(`Removed ${plural(ids.size, 'frame')}`, () => { C.frames = C.frames.filter(f => !ids.has(f.id)); st.sel.clear(); });
    }
  });
})();
