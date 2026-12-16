/* Taste: the public edition of Taste Protocol, as a file. The index is public; the rules are by request. */
ZL.page('/taste/', async ({ signal, back }) => {
  const { $, $$, esc, toast, copy } = ZL;
  const C = await ZL.boot('/taste/'); if (signal.aborted) return;
  const S = C.site;
  const root = $('#t');
  const PM = {
    s: '<svg class="pm" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4.3" fill="currentColor"/></svg>',
    o: '<svg class="pm" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    i: '<svg class="pm" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="1.7 1.3"/></svg>'
  };
  const PL = { s: 'Stated', o: 'Observed', i: 'Inferred' };
  const notice = { used: 'That invite link has been used up or switched off. Ask again and I’ll send a fresh one.', setup: 'The site isn’t fully set up for invites yet. Try again soon.' }[new URLSearchParams(location.search).get('invite')];
  const two = n => String(n).padStart(2, '0');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const GLYPH = 'abcdefghijklmnopqrstuvwxyz#/:=+*%&';
  const head = (status, meta) => `<header class="tf-cov enter">
      <div class="tf-top"><span class="lbl">File · Taste Protocol</span><span class="lbl tf-stat">${status}</span></div>
      <h1>Taste</h1>
      <p class="tf-meta">${meta}</p>
    </header>`;

  let data = null, approved = false;
  try { const r = await fetch('/api/taste', { cache: 'no-store', signal }); if (r.ok) data = await r.json(); else if (r.status === 401) approved = !!(await r.json().catch(() => ({}))).approved; } catch { }
  // someone I've let in, while the full profile stays closed: their page is Start here
  if (!data && approved && !signal.aborted) { location.replace('/taste/start/'); return; }
  if (signal.aborted) return;
  if (!data) {
    // the Index visitors see comes live from the profile; the copy in the site content is the fallback
    try { const r = await fetch('/api/taste/index', { cache: 'no-store', signal }); if (r.ok) { const ix = await r.json(); if (Array.isArray(ix.domains) && ix.domains.length) S.tasteTeaser = ix.domains; } } catch { }
    if (signal.aborted) return;
    return locked();
  }
  open(data);

  /* ---------- locked: the index, and a slip to ask ---------- */
  function locked() {
    const tz = S.tasteTeaser || [];
    const total = tz.reduce((a, d) => a + d.p.length, 0);
    const counts = { s: 0, o: 0, i: 0 }; tz.forEach(d => [...d.p].forEach(c => counts[c]++));
    root.innerHTML = `<div class="tf">
      ${head(`<i class="dot-l"></i>By request`, `${total} rules · ${tz.length} domains · ${counts.s} stated, ${counts.o} observed, ${counts.i} inferred`)}
      <div class="tf-intro"><p class="lead">${esc(S.tasteLead)}</p><p class="body">${esc(S.tasteBody)}</p>${notice ? `<p class="tf-note">${esc(notice)}</p>` : ''}</div>
      <section class="tf-sec tf-lockidx"><h2 class="sh"><span class="n">A</span>Index<span class="c">One circle per rule</span></h2>
        <div class="idx" id="idx">${tz.map((d, di) => `<div class="ix"><span class="ixn"><span class="n">${two(di + 1)}</span>${esc(d.n)}</span><div class="dots">${[...d.p].map(c => `<span class="dt" data-sk="${c}" title="${PL[c]}">${PM[c]}</span>`).join('')}</div><span class="c">${d.p.length}</span></div>`).join('')}</div>
        <div class="legend row"><span class="prov">${PM.s}Stated, in my words</span><span class="prov">${PM.o}Observed in work I kept</span><span class="prov">${PM.i}Inferred, open to correction</span></div>
      </section>
      <div class="tf-ask">
          <form class="slip" id="ask" novalidate>
            <div class="slip-hd"><span class="lbl">Request access</span><span class="lbl">No. ${two(total)}-${new Date().getFullYear() % 100}</span></div>
            <h3>${esc(S.tasteAsk || 'Want in?')}</h3>${S.tasteOwn ? `<p class="own">${esc(S.tasteOwn)}</p>` : ''}
            <label class="fl"><span class="lbl">Name (optional)</span><input name="name" autocomplete="name" maxlength="80"></label>
            <label class="fl"><span class="lbl">Email</span><input name="email" type="email" autocomplete="email" required maxlength="254"></label>
            <label class="fl"><span class="lbl">What are you working on? (optional)</span><textarea name="why" rows="3" maxlength="600"></textarea></label>
            <div class="own-q">
              <button type="button" class="pk" id="ownT" aria-pressed="false"><i></i>I’d want a profile of my own</button>
              <div class="own-more" id="ownM" hidden>
                <div class="fl"><span class="lbl">For</span><div class="pks" data-one="scope"><button type="button" class="pk" data-v="me" aria-pressed="true">Just me</button><button type="button" class="pk" data-v="team" aria-pressed="false">My team or studio</button></div></div>
                <div class="fl"><span class="lbl">Where your work happens</span><div class="pks" data-many="tools">${['Figma', 'Slack', 'Meeting notes', 'Claude', 'ChatGPT', 'Notion', 'Linear', 'Other'].map(t => `<button type="button" class="pk" data-v="${t}" aria-pressed="false">${t}</button>`).join('')}</div></div>
              </div>
            </div>
            <input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
            <div class="slip-ft"><button class="btn">Send request</button><span class="note">I read every request and send the link myself.</span></div>
          </form>
      </div></div>`;
    // "want your own": a toggle, then who it's for and where their work happens
    $('#ownT').onclick = () => { const on = $('#ownT').getAttribute('aria-pressed') !== 'true'; $('#ownT').setAttribute('aria-pressed', on); $('#ownM').hidden = !on; };
    $$('#ask [data-one] .pk').forEach(b => b.onclick = () => $$('.pk', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b)));
    $$('#ask [data-many] .pk').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
    $('#ask').addEventListener('submit', async e => {
      e.preventDefault();
      const f = new FormData(e.target), body = Object.fromEntries(f.entries());
      if ($('#ownT').getAttribute('aria-pressed') === 'true') {
        body.own = true;
        body.scope = ($('#ask [data-one] .pk[aria-pressed=true]') || {}).dataset?.v || 'me';
        body.tools = $$('#ask [data-many] .pk[aria-pressed=true]').map(b => b.dataset.v);
      }
      if (!/^\S+@\S+\.\S+$/.test(body.email || '')) { toast('That email doesn’t look right'); return; }
      const b = $('#ask .btn'); b.innerHTML = '<span class="spin" style="border-top-color:var(--oninv)"></span>'; b.disabled = true;
      try {
        const r = await fetch('/api/access/request', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'fail');
        ZL.sound.fx.stamp();
        $('#ask').innerHTML = `<div class="slip-hd"><span class="lbl">Request access</span><span class="lbl stamp">Received</span></div><p class="done">${esc(d.status === 'approved' ? 'You’re already in. Use the link I sent you.' : (S.tasteThanks || 'Got it.'))}</p>`;
      } catch (err) { toast(err.message === 'fail' ? 'That didn’t go through. Try again?' : err.message); b.textContent = 'Send request'; b.disabled = false; }
    });
  }

  /* ---------- open: the same file, readable ---------- */
  function open(T) {
    const rules = T.rules.map(r => ({ ...r, k: r.p[0] }));
    const dom = Object.fromEntries(T.domains.map(d => [d.id, d]));
    const dIdx = Object.fromEntries(T.domains.map((d, i) => [d.id, i]));
    const ev = Object.fromEntries((T.evidence || []).map(e => [e.id, e]));
    const ord = { s: 0, o: 1, i: 2 };
    const c = k => rules.filter(r => r.k === k).length;
    // a reference number for every rule: domain.position
    const ref = {}; T.domains.forEach((d, di) => rules.filter(r => r.d === d.id).forEach((r, i) => ref[r.id] = `${two(di + 1)}.${two(i + 1)}`));
    const f = { p: 'all', d: 'all', q: '' };
    root.innerHTML = `<div class="tf">
      ${head(`<i class="dot-l on"></i>Open${T.viewer === 'admin' ? ' · owner' : ''}`, `v${esc(T.version)} · ${rules.length} rules · ${c('s')} stated, ${c('o')} observed, ${c('i')} inferred`)}
      <div class="tf-intro"><p class="lead" id="thesis">${esc(T.thesis)}</p><p class="body">${esc(T.shortRead)}</p></div>

      <section class="tf-sec"><h2 class="sh"><span class="n">A</span>Index</h2>
        <div class="idx" id="idx">${T.domains.map((d, di) => { const rs = rules.filter(r => r.d === d.id).sort((a, b) => ord[a.k] - ord[b.k]); return `<div class="ix"><button class="ixn" data-d="${esc(d.id)}"><span class="n">${two(di + 1)}</span>${esc(d.name)}</button><div class="dots">${rs.map(r => `<button class="dt" data-sk="${r.k}" data-id="${esc(r.id)}" aria-label="${esc(r.t)}">${PM[r.k]}</button>`).join('')}</div><span class="c">${rs.length}</span></div>`; }).join('')}</div>
        <p class="idx-cap" id="cap"><span class="lbl">One circle per rule. Point at one to read it</span></p>
        <div class="legend"><span class="prov">${PM.s}Stated</span><span class="prov">${PM.o}Observed</span><span class="prov">${PM.i}Inferred</span></div>
      </section>

      ${(T.evidence || []).length ? `<section class="tf-sec"><h2 class="sh"><span class="n">B</span>Exhibits</h2><p class="sp">Pieces I kept, and what they say about how I decide.</p>
        <div class="exh">${T.evidence.map((e, i) => `<a class="ex" href="${esc(e.img)}" target="_blank" rel="noopener"><span class="im"><img src="${esc(e.img)}" alt="" loading="lazy"></span><span class="lbl">Exhibit ${two(i + 1)}</span><b>${esc(e.t)}</b><span class="nt">${esc(e.note)}</span></a>`).join('')}</div></section>` : ''}

      <section class="tf-sec"><h2 class="sh"><span class="n">C</span>Take it with you</h2><p class="sp">Pick where you’re working. You get a brief built from the rules that matter there. Paste it in before you start.</p>
        <div class="brief"><ol class="targets" id="tgs"></ol><div class="out"><div class="hd"><span class="lbl" id="bmeta"></span><button class="btn ghost sm" id="bdl">Save .md</button><button class="btn sm" id="bcp">Copy</button></div><pre id="bout"></pre></div></div></section>

      ${(T.checks || []).length ? `<section class="tf-sec"><h2 class="sh"><span class="n">D</span>Before it ships</h2><p class="sp">Ten questions I ask of anything before it goes out.</p><ol class="checks">${T.checks.map(x => `<li>${esc(x)}</li>`).join('')}</ol></section>` : ''}

      <section class="tf-sec"><h2 class="sh"><span class="n">E</span>Every rule<span class="rc" id="rc" aria-live="polite"></span></h2><p class="sp">Filter by where a rule came from, or by what it’s about.</p>
        <i class="rsent" aria-hidden="true"></i>
        <div class="rbar" id="rbar"><div class="rb">
          <div class="pv" id="pf" role="group" aria-label="Where a rule came from"><button data-p="all" aria-pressed="true">All</button><button data-p="s" aria-pressed="false">${PM.s}<span>Stated</span></button><button data-p="o" aria-pressed="false">${PM.o}<span>Observed</span></button><button data-p="i" aria-pressed="false">${PM.i}<span>Inferred</span></button></div>
          <label class="tp"><span class="sr">Topic</span><select id="df" aria-label="Topic"><option value="all">Every topic</option>${T.domains.map(d => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></label>
          <label class="sq"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m10.5 10.5 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><input id="rq" type="search" placeholder="Search" aria-label="Search rules" autocomplete="off"></label>
        </div></div>
        <div id="rules"></div></section>
    </div>`;

    // the thesis declassifies itself once, on the way in
    const th = $('#thesis');
    if (th && !reduce) {
      const txt = T.thesis; let k = 0; th.setAttribute('aria-label', txt);
      const tick = () => { k += 3; th.textContent = txt.split('').map((ch, i) => i < k || ch === ' ' ? ch : GLYPH[Math.floor(Math.random() * GLYPH.length)]).join(''); if (k < txt.length) setTimeout(tick, 18); else th.textContent = txt; };
      setTimeout(tick, 250);
    }

    // index ticks
    const cap = $('#cap');
    $$('#idx .dt').forEach(b => {
      const r = rules.find(x => x.id === b.dataset.id);
      b.onmouseenter = b.onfocus = () => { cap.innerHTML = `<span class="n">${ref[r.id]}</span>${PM[r.k]}<span>${esc(r.t)}</span>`; };
      b.onclick = () => { f.p = 'all'; f.d = 'all'; f.q = ''; $('#rq').value = ''; syncF(); draw(); const el = $(`#r-${CSS.escape(r.id)}`); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } };
    });
    $$('#idx .ixn').forEach(s => s.onclick = () => { f.d = s.dataset.d; syncF(); draw(); $('.rbar').scrollIntoView({ behavior: 'smooth' }); });

    // brief
    const TG = [['claude', 'Claude or ChatGPT', 'Any chat or agent', ['judgment', 'writing', 'process', 'identity']], ['image', 'Image model', 'Midjourney, Flux and friends', ['judgment', 'image', 'color']], ['code', 'App or tool builder', 'Claude Code, Lovable, v0', ['tools', 'product', 'motion', 'judgment']], ['motion', 'Motion', 'Remotion, After Effects', ['motion', 'judgment', 'color']], ['identity', 'Identity', 'Marks and systems', ['identity', 'type', 'judgment']], ['writing', 'Writing', 'Posts, decks, guidelines', ['writing', 'judgment']]];
    let tg = 'claude';
    const build = () => {
      const t = TG.find(x => x[0] === tg);
      const pick = rules.filter(r => t[3].includes(r.d)).sort((a, b) => t[3].indexOf(a.d) - t[3].indexOf(b.d) || ord[a.k] - ord[b.k]);
      const lines = [`# Taste brief: ${t[1]}`, '', `You are working with Zach Lansdale, a creative director at Primary who builds his own tools. Use this to make judgments, not to copy a look.`, '', `The core of it: "${T.thesis}" ${T.shortRead}`, ''];
      for (const d of t[3]) { const rs = pick.filter(r => r.d === d); if (!rs.length) continue; lines.push(`## ${dom[d].name}`); rs.forEach(r => lines.push(`- ${r.t}`)); lines.push(''); }
      lines.push('Writing: plain and specific. No em dashes, no hype words.');
      const txt = lines.join('\n');
      $('#bout').textContent = txt;
      $('#bmeta').textContent = `${pick.length} rules · ${txt.split('\n').length} lines`;
      return txt;
    };
    const tgs = () => { $('#tgs').innerHTML = TG.map(([id, n, s], i) => `<li><button class="tg" data-t="${id}" aria-pressed="${tg === id}"><span class="n">${two(i + 1)}</span><b>${esc(n)}</b><span class="s">${esc(s)}</span></button></li>`).join(''); $$('#tgs .tg').forEach(b => b.onclick = () => { tg = b.dataset.t; tgs(); build(); }); };
    tgs(); build();
    $('#bcp').onclick = async () => { if (await copy(build())) ZL.sound.fx.copy(), toast('Brief copied'); };
    $('#bdl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([build()], { type: 'text/markdown' })); a.download = `zach-taste-${tg}.md`; a.click(); };

    // rules
    const syncF = () => {
      $$('#pf button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === f.p));
      const sel = $('#df'); sel.value = f.d; $('.tp').classList.toggle('on', f.d !== 'all');
      const m = document.createElement('span'); m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:' + getComputedStyle(sel).font; m.textContent = sel.options[sel.selectedIndex].text; document.body.appendChild(m); sel.style.width = Math.ceil(m.getBoundingClientRect().width) + 44 + 'px'; m.remove();
    };
    $$('#pf button').forEach(b => b.onclick = () => { f.p = b.dataset.p; syncF(); draw(); });
    $('#rq').oninput = e => { f.q = e.target.value.toLowerCase(); draw(); };
    $('#df').onchange = e => { f.d = e.target.value; syncF(); draw(); };
    // the bar only gets its backing once it is actually stuck under the header
    const sto = new IntersectionObserver(([e]) => $('#rbar').classList.toggle('stuck', !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: `-${parseInt(getComputedStyle($('#rbar')).top) || 84}px 0px 0px 0px` }).observe($('.rsent'));
    signal.addEventListener('abort', () => sto.disconnect());
    function draw() {
      const list = rules.filter(r => (f.p === 'all' || r.k === f.p) && (f.d === 'all' || r.d === f.d) && (!f.q || (r.t + ' ' + (r.w || '')).toLowerCase().includes(f.q)));
      $('#rc').textContent = list.length === rules.length ? `${rules.length} rules` : `${list.length} of ${rules.length}`;
      $('#rules').innerHTML = T.domains.filter(d => list.some(r => r.d === d.id)).map(d => `<div class="dom"><h3><span class="n">${two(dIdx[d.id] + 1)}</span>${esc(d.name)}</h3><p>${esc(d.blurb || '')}</p></div>
        <ol class="rl">${list.filter(r => r.d === d.id).map(r => `<li class="rule" id="r-${esc(r.id)}"><span class="n">${ref[r.id]}</span><div class="bd"><div class="t">${esc(r.t)}</div>${r.w ? `<div class="w">${esc(r.w)}</div>` : ''}
          <div class="ft"><span class="prov">${PM[r.k]}${PL[r.k]}</span>${(r.ev || []).filter(x => ev[x]).length ? `<span class="evs">${r.ev.filter(x => ev[x]).slice(0, 2).map(x => `<a class="ev" href="${esc(ev[x].img)}" target="_blank" rel="noopener" title="${esc(ev[x].t)}"><img src="${esc(ev[x].img)}" alt="${esc(ev[x].t)}" loading="lazy"></a>`).join('')}</span>` : ''}</div></div></li>`).join('')}</ol>`).join('') || '<p class="tf-note">Nothing matches that.</p>';
    }
    syncF(); draw();
  }
});
