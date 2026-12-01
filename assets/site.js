(() => {
  const { components: C, links: L } = window.MIL;
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const base = document.body.dataset.base || '';           // '' on home, '../' on component pages
  const BG = { wave: base + 'img/bg-wave.jpg' };

  /* ── theme: remembered per visitor, defaults to the system setting ── */
  let mode = 'light';
  try { mode = localStorage.getItem('mil-mode') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch (e) {}
  root.dataset.mode = mode;

  /* ── talking to the live components (each one runs the lab in embed mode) ── */
  const frames = new Map();   // iframe -> {ready, queue}
  const send = (f, msg) => {
    const s = frames.get(f); if (!s) return;
    const m = Object.assign({ src: 'mil-site' }, msg);
    if (s.ready) f.contentWindow.postMessage(m, '*'); else s.queue.push(m);
  };
  addEventListener('message', e => {
    const m = e.data; if (!m || m.src !== 'mil-lab' || m.type !== 'ready') return;
    for (const [f, s] of frames) if (f.contentWindow === e.source) {
      s.ready = true; s.queue.splice(0).forEach(q => f.contentWindow.postMessage(q, '*')); s.onReady && s.onReady();
    }
  });
  const embed = (c, extra = '') => {
    const f = document.createElement('iframe');
    f.src = `${base}lab/?embed&scene=${c.scene}&mode=${mode}${rmOn() ? '&rm=1' : ''}${extra}`;
    f.title = `${c.name}, live and interactive`;
    f.loading = 'lazy';
    f.setAttribute('allow', 'clipboard-write');
    frames.set(f, { ready: false, queue: [] });
    return f;
  };
  function rmOn() { try { return localStorage.getItem('mil-rm') === '1'; } catch (e) { return false; } }

  /* ── chrome: top bar + footer ── */
  function topbar(crumb) {
    const t = document.createElement('header'); t.className = 'top';
    t.innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb">
        <img src="${base}img/avatar.jpg" alt="Ibraheem Olasupo">
        <b class="hide-s">Ibraheem Olasupo</b><span class="sep hide-s">/</span>
        ${crumb ? `<a class="dim" href="${base}index.html">Micro-interactions</a><span class="sep">/</span><span>${esc(crumb)}</span>` : '<span>Micro-interactions</span>'}
      </nav>
      <div class="acts">
        <div class="theme" role="group" aria-label="Theme"><button data-m="light">Light</button><button data-m="dark">Dark</button></div>
        <a class="btn-o" href="${L.portfolio}" target="_blank" rel="noopener">Portfolio ↗</a>
      </div>`;
    t.querySelector('.theme').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
    return t;
  }
  function footer() {
    const f = document.createElement('footer'); f.className = 'foot wrap';
    f.innerHTML = `<span>Designed in Figma, built live using Claude. New batches land here first.</span>
      <nav aria-label="Elsewhere"><a href="${L.portfolio}" target="_blank" rel="noopener">Portfolio ↗</a><a href="${L.behance}" target="_blank" rel="noopener">Behance ↗</a><a href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a><a href="${L.x}" target="_blank" rel="noopener">X ↗</a></nav>`;
    return f;
  }
  function setMode(m) {
    mode = m; root.dataset.mode = m;
    try { localStorage.setItem('mil-mode', m); } catch (e) {}
    document.querySelectorAll('.theme button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m));
    for (const f of frames.keys()) send(f, { type: 'mode', mode: m });
  }

  const page = document.body.dataset.page;
  document.body.prepend(topbar(page === 'component' ? C.find(c => c.slug === document.body.dataset.slug)?.name : ''));
  document.body.append(footer());
  setMode(mode);

  /* ── home: a grid of live components that play on their own until you take over ── */
  if (page === 'home') {
    const tags = [...new Set(C.map(c => c.tag))];
    const fl = $('#filters');
    fl.innerHTML = [['All', C.length], ...tags.map(t => [t, C.filter(c => c.tag === t).length])]
      .map(([t, n], i) => `<button class="pill" data-tag="${t}" aria-pressed="${i === 0}">${esc(t)} · ${n}</button>`).join('');
    const grid = $('#grid');
    for (const c of C) {
      const a = document.createElement('article'); a.className = 'card in'; a.dataset.tag = c.tag;
      const n = grid.children.length;   // cards arrive as one wave: quick steps for the first row, the rest together
      a.style.cssText = `--y:14px;--d:640ms;--dl:${200 + Math.min(n, 3) * 70}ms`;
      const href = `c/${c.slug}.html`;
      a.innerHTML = `<div class="pv" style="background-image:url(${BG[c.card]})"><span class="live"><i></i>Live</span><a class="open" href="${href}">Open ↗</a></div>
        <a class="meta" href="${href}"><span><b>${esc(c.name)}</b><span class="d">${esc(c.blurb)}</span></span><span class="pill tag">${esc(c.tag)}</span></a>`;
      const f = embed(c); a.querySelector('.pv').prepend(f);
      grid.append(a);
      // autoplay while on screen; hovering hands it to you; leaving gives it back after a beat
      const st = frames.get(f); let vis = false, hov = false, t;
      const play = () => { if (vis && !hov) send(f, { type: 'play' }); };
      new IntersectionObserver(([en]) => {
        vis = en.isIntersecting;
        if (vis) play(); else if (st.ready) send(f, { type: 'live' });
      }, { threshold: .35 }).observe(a.querySelector('.pv'));
      const pv = a.querySelector('.pv');
      pv.addEventListener('pointerenter', e => { if (e.pointerType === 'touch') return; hov = true; clearTimeout(t); a.classList.add('taken'); send(f, { type: 'live' }); });
      pv.addEventListener('pointerleave', e => { if (e.pointerType === 'touch') return; hov = false; a.classList.remove('taken'); clearTimeout(t); t = setTimeout(play, 1400); });
      pv.addEventListener('touchstart', () => { if (!hov) { hov = true; a.classList.add('taken'); send(f, { type: 'live' }); } }, { passive: true });
    }
    fl.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      fl.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      grid.querySelectorAll('.card').forEach(c => {
        const show = b.dataset.tag === 'All' || c.dataset.tag === b.dataset.tag;
        c.hidden = !show; c.classList.remove('in', 'fin');
        if (show) { void c.offsetWidth; c.classList.add('fin'); }
      });
    });
  }

  /* ── component page: one live component, its states, and why it moves ── */
  if (page === 'component') {
    const i = C.findIndex(c => c.slug === document.body.dataset.slug), c = C[i];
    const prev = C[(i - 1 + C.length) % C.length], next = C[(i + 1) % C.length];
    document.title = `${c.name} · Micro-interactions · Ibraheem Olasupo`;
    const m = $('#main');
    m.innerHTML = `
      <div class="play in" style="--y:12px">
        <div class="stage" style="background-image:url(${BG.wave})"></div>
        <div class="ctrls">
          <div class="states"><button class="btn-play" id="play">↻ Play demo</button>${c.states.map(([v, l]) => `<button class="pill" data-s="${v}" aria-pressed="false">${esc(l)}</button>`).join('')}</div>
          <button class="rm" role="switch" aria-checked="${rmOn()}" id="rm">Reduce motion <span class="sw"></span></button>
        </div>
      </div>
      <aside class="det in" style="--dl:90ms">
        <div>
          <div class="tags"><span class="pill tag">${esc(c.tag)}</span></div>
          <h1>${esc(c.name)}</h1>
          <p>${esc(c.about)}</p>
        </div>
        <section class="blk"><h2>Try it</h2><ul>${c.tryIt.map(t => `<li><span>→</span><span>${esc(t)}</span></li>`).join('')}</ul></section>
        <section class="blk"><h2>Why it moves</h2><ol>${c.why.map((t, k) => `<li><span>${String(k + 1).padStart(2, '0')}</span><span>${esc(t)}</span></li>`).join('')}</ol></section>
        <nav class="pn" aria-label="More components">
          <a href="${prev.slug}.html"><small>Previous</small><b>← ${esc(prev.name)}</b></a>
          <a href="${next.slug}.html"><small>Next</small><b>${esc(next.name)} →</b></a>
        </nav>
      </aside>`;
    const f = embed(c); f.loading = 'eager'; $('.stage', m).append(f);
    frames.get(f).onReady = () => send(f, { type: 'live' });
    const pb = $('#play'), chips = [...m.querySelectorAll('.states .pill')];
    let playing = false;
    const setPlaying = on => { playing = on; pb.textContent = on ? '■ Stop' : '↻ Play demo'; };
    pb.addEventListener('click', () => {
      chips.forEach(x => x.setAttribute('aria-pressed', 'false'));
      if (playing) { send(f, { type: 'live' }); setPlaying(false); } else { send(f, { type: 'play' }); setPlaying(true); }
    });
    chips.forEach(b => b.addEventListener('click', () => {
      chips.forEach(x => x.setAttribute('aria-pressed', x === b)); setPlaying(false);
      send(f, { type: 'snap', state: b.dataset.s });
    }));
    const rm = $('#rm');
    rm.addEventListener('click', () => {
      const on = rm.getAttribute('aria-checked') !== 'true';
      rm.setAttribute('aria-checked', on);
      try { localStorage.setItem('mil-rm', on ? '1' : '0'); } catch (e) {}
      send(f, { type: 'rm', on });
    });
  }
})();
