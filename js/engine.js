'use strict';
/* =====================================================================
   Enerji Atlası – sahne motoru
   Her konu App.add({...}) ile kaydolur. Her konu birkaç "sahne"den oluşur.
   Sahne: { title, text, svg, vb, html, panel, init(api, panel), play(api) }
   ===================================================================== */

/* Sitenin altında görünecek isim. Kendi adını yazabilirsin. */
const HAZIRLAYAN = 'Hasan Aras Aslan';

const NS = 'http://www.w3.org/2000/svg';

/* ---------- Animasyon saati (duraklatma + hız) ---------- */
let clock = 0, lastT = null, paused = false, speed = 1, gen = 0;
const tweens = new Set(), loops = new Set();
function frame(t) {
  if (lastT == null) lastT = t;
  const dt = Math.min(50, t - lastT); lastT = t;
  if (!paused) {
    const d = dt * speed; clock += d;
    for (const tw of [...tweens]) tw(clock);
    for (const l of [...loops]) l(d, clock);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const EASE = {
  io: p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2,
  lin: p => p,
  out: p => 1 - (1 - p) * (1 - p),
  back: p => { const c = 1.7; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
};

/* Molekül renkleri: [dolgu, yazı] */
const TC = {
  glu: ['#f59e0b', '#fff'], pyr: ['#fb923c', '#fff'], ac: ['#ef4444', '#fff'],
  nadh: ['#8b5cf6', '#fff'], nad: ['#ddd6fe', '#4c1d95'], fadh: ['#06b6d4', '#fff'], fad: ['#a5f3fc', '#155e75'],
  atp: ['#facc15', '#422006'], adp: ['#fef3c7', '#92400e'], co2: ['#64748b', '#fff'], o2: ['#3b82f6', '#fff'],
  h2o: ['#0ea5e9', '#fff'], h: ['#ec4899', '#fff'], e: ['#fde047', '#713f12'], nadph: ['#10b981', '#fff'],
  nadp: ['#d1fae5', '#065f46'], c: ['#334155', '#fff'], lak: ['#f472b6', '#fff'], alk: ['#a855f7', '#fff'],
  food: ['#65a30d', '#fff'], am: ['#e11d48', '#fff'], yag: ['#eab308', '#422006'], gli: ['#d97706', '#fff'],
  enz: ['#0d9488', '#fff'], s: ['#fde047', '#713f12'], gen: ['#64748b', '#fff'], energy: ['#f97316', '#fff'],
  nh3: ['#7c3aed', '#fff'], ure: ['#a16207', '#fff'], light: ['#fef08a', '#713f12'],
};

const DEFS = `<defs>
  <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b"/></marker>
  <marker id="arG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#16a34a"/></marker>
  <marker id="arR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker>
  <marker id="arW" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#ffffff"/></marker>
  <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#0f172a" flood-opacity=".15"/></filter>
</defs>`;

/* ---------- Sahne API'si ---------- */
function makeApi(svg, ui) {
  const my = gen;
  const alive = () => my === gen;
  const tween = (dur, fn) => new Promise(res => {
    const st = clock;
    const tw = now => {
      if (!alive()) { tweens.delete(tw); return; }
      const p = dur <= 0 ? 1 : Math.min(1, (now - st) / dur);
      fn && fn(p);
      if (p >= 1) { tweens.delete(tw); res(); }
    };
    tweens.add(tw);
  });
  const wait = ms => tween(ms);
  const qa = s => typeof s === 'string' ? [...svg.querySelectorAll(s)] : (Array.isArray(s) ? s : [s]);
  const q = s => typeof s === 'string' ? svg.querySelector(s) : s;
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || layer()).appendChild(e);
    return e;
  };
  const layer = () => svg.querySelector('#tok');
  const show = (s, dur = 500) => { const els = qa(s); return tween(dur, p => els.forEach(e => e.style.opacity = p)); };
  const hide = (s, dur = 400) => {
    const els = qa(s), st = els.map(e => +getComputedStyle(e).opacity);
    return tween(dur, p => els.forEach((e, i) => e.style.opacity = st[i] * (1 - p)));
  };
  const text = (s, str) => qa(s).forEach(e => e.textContent = str);
  const attr = (s, a, v) => qa(s).forEach(e => e.setAttribute(a, v));
  const cls = (s, c, on = true) => qa(s).forEach(e => e.classList.toggle(c, on));
  const flash = s => qa(s).forEach(e => { e.classList.remove('flash'); void e.getBoundingClientRect(); e.classList.add('flash'); });

  function tok(label, color, x, y, o = {}) {
    const [fill, ink] = TC[color] || [color, '#fff'];
    const g = el('g', { class: 'token' + (o.cls ? ' ' + o.cls : '') });
    let shape;
    const fs = o.fs || 14;
    if (o.r) shape = el('circle', { r: o.r, fill, stroke: 'rgba(0,0,0,.2)', 'stroke-width': 1.2 }, g);
    else shape = el('rect', { height: fs + 12, y: -(fs + 12) / 2, rx: (fs + 12) / 2, fill, stroke: 'rgba(0,0,0,.2)', 'stroke-width': 1.2 }, g);
    if (o.glow) g.setAttribute('filter', 'url(#glow)');
    const tx = el('text', { 'text-anchor': 'middle', y: fs * 0.36, fill: ink, 'font-size': o.r ? Math.min(fs, o.r * 1.1) : fs, 'font-weight': 800 }, g);
    const t = { g, x, y, s: 1 };
    t.label = l => {
      tx.textContent = l;
      if (!o.r) {
        let w; try { w = tx.getComputedTextLength(); } catch (e) { w = 0; }
        if (!w) w = l.length * fs * 0.58;
        w = Math.max(fs + 14, w + 20);
        shape.setAttribute('width', w); shape.setAttribute('x', -w / 2);
      }
      return t;
    };
    t.color = c => { const [f, i] = TC[c] || [c, '#fff']; shape.setAttribute('fill', f); tx.setAttribute('fill', i); return t; };
    t.pos = (nx, ny, s = t.s) => { t.x = nx; t.y = ny; t.s = s; g.setAttribute('transform', `translate(${nx},${ny}) scale(${s})`); return t; };
    t.op = v => { g.style.opacity = v; return t; };
    t.remove = () => g.remove();
    t.label(label); t.pos(x, y);
    return t;
  }
  function pathOf(p) {
    if (typeof p === 'string' && /^\s*M/.test(p)) return el('path', { d: p, fill: 'none', stroke: 'none' });
    return q(p);
  }
  function along(t, p, dur, o = {}) {
    const path = pathOf(p), L = path.getTotalLength(), e = o.ease || EASE.io;
    return tween(dur, pr => {
      const k = e(pr), pt = path.getPointAtLength(k * L);
      t.pos(pt.x, pt.y);
      o.on && o.on(k, pt);
    });
  }
  function to(t, x, y, dur = 800, e = EASE.io) {
    const x1 = t.x, y1 = t.y;
    return tween(dur, p => { const k = e(p); t.pos(x1 + (x - x1) * k, y1 + (y - y1) * k); });
  }
  const fade = (t, dur = 450) => tween(dur, p => t.op(1 - p)).then(() => t.remove());
  const appear = (t, dur = 350) => { t.op(0); return tween(dur, p => t.pos(t.x, t.y, .4 + .6 * EASE.back(p)).op(Math.min(1, p * 1.5))); };
  function pop(x, y, label, color, dur = 1700, o = {}) {
    const t = tok(label, color, x, y, o);
    const dy = o.dy == null ? -40 : o.dy;
    return tween(dur, p => {
      const s = p < .15 ? .3 + .7 * (p / .15) : 1;
      t.pos(x, y + dy * EASE.out(p), s);
      t.op(p < .6 ? 1 : 1 - (p - .6) / .4);
    }).then(() => t.remove());
  }
  const loop = fn => { const l = (d, c) => { if (!alive()) { loops.delete(l); return; } fn(d, c); }; loops.add(l); };
  function count(s, from, to, dur = 800, fmt = v => Math.round(v)) {
    return tween(dur, p => text(s, fmt(from + (to - from) * EASE.out(p))));
  }
  function say(html) {
    const c = ui.caption; if (!c) return;
    c.classList.remove('in'); void c.offsetWidth;
    c.innerHTML = html; c.classList.add('in');
  }
  /* Parlak vurgu: bir öğeyi kısa süre parlatır */
  function glowOn(s, on = true) { cls(s, 'hl', on); }
  /* Sırayla göster */
  async function seq(list, gap = 350) { for (const s of list) { await show(s, 400); await wait(gap); } }
  return { svg, alive, tween, wait, q, qa, el, show, hide, text, attr, cls, flash, tok, along, to, fade, appear, pop, loop, count, say, glowOn, seq, E: EASE, panel: ui.panel };
}

/* ---------- Uygulama ---------- */
const App = (() => {
  const topics = [];
  const $ = s => document.querySelector(s);
  const app = () => $('#app');

  function add(t) { topics.push(t); topics.sort((a, b) => a.id - b.id); }

  /* --- Menü --- */
  function buildMenu() {
    const m = $('#menu');
    m.innerHTML = `<div class="menu-inner"><p class="menu-title">Konular</p><div class="menu-grid">${topics.map(t => `<a href="#/konu/${t.id}"><span class="num">${String(t.id).padStart(2, '0')}</span>${t.short || t.title}</a>`).join('')}</div></div>`;
    const btn = $('#menuBtn');
    btn.onclick = e => { e.stopPropagation(); const o = m.classList.toggle('open'); btn.setAttribute('aria-expanded', o); };
    document.addEventListener('click', () => { m.classList.remove('open'); btn.setAttribute('aria-expanded', false); });
    $('#footText').innerHTML = `Enerji Atlası · 10. Sınıf Biyoloji Tema 1: Enerji${HAZIRLAYAN ? ' · Hazırlayan: <b>' + HAZIRLAYAN + '</b>' : ''}`;
  }

  /* --- Ana sayfa --- */
  const pad = n => String(n).padStart(2, '0');
  function home() {
    gen++;
    document.title = 'Enerji Atlası · 10. Sınıf Biyoloji';
    app().innerHTML = `
    <section class="hero">
      <p class="eyebrow">10. Sınıf Biyoloji · Tema 1</p>
      <h1>Enerji Atlası.</h1>
      <p class="lede">Güneşten hücreye, enerjinin yolculuğu.<br>Adım adım ilerleyen şemalarla.</p>
      <div class="ctas"><a class="pill" href="#/konu/1">Başla</a><a class="tlink" href="#konular">Konulara göz at <span>›</span></a></div>
    </section>
    <section class="tile journey-tile">
      <h2>Tek bir hikâye.</h2>
      <p class="sub">Bir basamağa dokun, ilgili konuya git.</p>
      <svg id="journey" viewBox="0 0 640 330" aria-label="Enerjinin yolculuğu"></svg>
    </section>
    <section class="shelf" id="konular">
      <h2 class="shelf-title">Konular. <span>On etkinlik, her biri sahne sahne.</span></h2>
      <div class="cards">
      ${topics.map(t => `
      <a class="card" href="#/konu/${t.id}">
        <span class="num">${pad(t.id)}</span>
        <p class="code"><i class="dot" style="background:${t.color}"></i>${t.code}</p>
        <h3>${t.short || t.title}</h3>
        <p class="desc">${t.summary}</p>
        <span class="more">${t.scenes.length} sahne · ${t.quiz ? t.quiz.length : 0} soru <b>›</b></span>
      </a>`).join('')}
      </div>
    </section>
    <section class="features">
      <div><h3>Sahne sahne.</h3><p>Her konu kısa sahnelere ayrılır. Her sahne tek bir fikri anlatır.</p></div>
      <div><h3>Kendi hızında.</h3><p>Animasyonu duraklat, yavaşlat ya da yeniden oynat. ← → tuşlarıyla ilerle.</p></div>
      <div><h3>Dokun, keşfet.</h3><p>Şemadaki yapıların üzerine gel; kısa açıklaması görünsün.</p></div>
      <div><h3>Kendini dene.</h3><p>Her konunun sonunda açıklamalı kısa bir test var.</p></div>
    </section>`;
    drawJourney();
    window.scrollTo(0, 0);
  }

  function drawJourney() {
    const svg = $('#journey');
    const nodes = [
      { x: 70, y: 60, e: '☀️', t: 'Güneş', k: 1 },
      { x: 236, y: 60, e: '🌿', t: 'Fotosentez', k: 2 },
      { x: 402, y: 60, e: '🍞', t: 'Besin', k: 10 },
      { x: 568, y: 60, e: '🍽️', t: 'Sindirim', k: 6 },
      { x: 568, y: 240, e: '🩸', t: 'Emilim ve taşıma', k: 6 },
      { x: 402, y: 240, e: '🔥', t: 'Hücresel solunum', k: 7 },
      { x: 236, y: 240, e: '🔋', t: 'ATP', k: 1 },
      { x: 70, y: 240, e: '🏃', t: 'Yaşamsal olaylar', k: 1 },
    ];
    let s = DEFS;
    const d = 'M70,60 L568,60 L568,240 L70,240';
    s += `<path d="${d}" fill="none" stroke="#d2d2d7" stroke-width="2" stroke-linejoin="round"/>`;
    nodes.forEach(n => {
      s += `<a href="#/konu/${n.k}"><g class="jnode" transform="translate(${n.x},${n.y})"><circle r="34" fill="#fff" stroke="#d2d2d7" stroke-width="1.5"/><text y="10" text-anchor="middle" font-size="28">${n.e}</text><text y="58" text-anchor="middle" class="jlbl">${n.t}</text></g></a>`;
    });
    s += `<text x="320" y="146" text-anchor="middle" class="jside">Işık yoksa: kemosentez</text>`;
    s += `<text x="320" y="168" text-anchor="middle" class="jside">Oksijen yoksa: fermantasyon</text>`;
    s += '<g id="tok"></g>';
    svg.innerHTML = s;
    const api = makeApi(svg, {});
    const run = async () => {
      while (api.alive()) {
        const t = api.tok('', '#0071e3', 70, 60, { r: 5 });
        await api.along(t, d, 9000, { ease: EASE.lin });
        t.remove();
      }
    };
    run();
  }

  /* --- Konu sayfası --- */
  let cur = null, sceneIdx = 0;
  function topicPage(id, si) {
    const t = topics.find(x => x.id === id);
    if (!t) return home();
    if (cur !== t) {
      cur = t;
      document.title = `${t.id}. ${t.title} · Enerji Atlası`;
      const prev = topics.find(x => x.id === id - 1), next = topics.find(x => x.id === id + 1);
      app().innerHTML = `
      <section class="topic-hero">
        <p class="eyebrow"><i class="dot" style="background:${t.color}"></i>${t.code} · Etkinlik ${t.id}</p>
        <h1>${t.title}</h1><p class="lede">${t.summary}</p>
      </section>
      <div class="seg"><div class="tabs" id="tabs">${t.scenes.map((s, i) => `<button data-i="${i}">${s.title}</button>`).join('')}</div></div>
      <section class="stage-card" id="stageCard" style="--c:${t.color}">
        <div class="stage">
          <div class="stage-box" id="stageBox"><svg id="scene" viewBox="0 0 900 520"></svg><div id="htmlStage" class="html-stage"></div></div>
          <div class="caption" id="caption"></div>
          <div class="tools">
            <button id="btnReplay" title="Tekrar oynat (Boşluk)">Tekrar oynat</button>
            <button id="btnPause" title="Duraklat">Duraklat</button>
            <label class="speed">Hız <select id="speed"><option value="0.6">Yavaş</option><option value="1" selected>Normal</option><option value="1.6">Hızlı</option></select></label>
            <span class="spacer"></span>
            <button id="btnFull" title="Tam ekran">Tam ekran</button>
          </div>
        </div>
        <aside class="explain">
          <div class="scene-no" id="sceneNo"></div>
          <h2 id="sceneTitle"></h2>
          <div class="scene-text" id="sceneText"></div>
          <div class="scene-panel" id="scenePanel"></div>
          <div class="scene-nav"><button id="btnPrev">Önceki</button><button id="btnNext" class="primary">Sonraki</button></div>
        </aside>
      </section>
      ${t.quiz ? `<section class="quiz" id="quiz"><h2>Kendini dene.</h2><p class="sub">Cevabını seç; açıklaması hemen altında.</p><div id="quizBody"></div></section>` : ''}
      <nav class="pager">
        ${prev ? `<a href="#/konu/${prev.id}"><small>Önceki konu</small>‹ ${prev.short || prev.title}</a>` : '<span></span>'}
        ${next ? `<a href="#/konu/${next.id}" class="nx"><small>Sonraki konu</small>${next.short || next.title} ›</a>` : '<a href="#/" class="nx"><small>Bitti</small>Ana sayfa ›</a>'}
      </nav>`;
      $('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); };
      $('#btnReplay').onclick = () => enter(sceneIdx);
      $('#btnPause').onclick = () => setPaused(!paused);
      $('#speed').value = String(speed);
      $('#speed').onchange = e => speed = +e.target.value;
      $('#btnPrev').onclick = () => go(sceneIdx - 1);
      $('#btnNext').onclick = () => go(sceneIdx + 1);
      $('#btnFull').onclick = () => {
        const c = $('#stageCard');
        if (document.fullscreenElement) document.exitFullscreen(); else c.requestFullscreen && c.requestFullscreen();
      };
      if (t.quiz) renderQuiz(t);
      window.scrollTo(0, 0);
    }
    enter(Math.max(0, Math.min(t.scenes.length - 1, si || 0)));
  }

  function go(i) {
    if (!cur) return;
    if (i < 0) return;
    if (i >= cur.scenes.length) { const q = $('#quiz'); if (q) q.scrollIntoView({ behavior: 'smooth' }); return; }
    history.replaceState(null, '', `#/konu/${cur.id}/${i + 1}`);
    enter(i);
  }

  function setPaused(v) {
    paused = v;
    document.body.classList.toggle('paused', v);
    const b = $('#btnPause'); if (b) b.textContent = v ? 'Devam et' : 'Duraklat';
  }

  function enter(i) {
    gen++; setPaused(false);
    sceneIdx = i;
    const s = cur.scenes[i];
    const svg = $('#scene'), hs = $('#htmlStage');
    [...$('#tabs').children].forEach((b, j) => { b.classList.toggle('active', j === i); b.classList.toggle('done', j < i); });
    const ab = $('#tabs').children[i]; if (ab) $('#tabs').scrollTo({ left: ab.offsetLeft - 20, behavior: 'smooth' });
    $('#sceneNo').textContent = `Sahne ${i + 1} / ${cur.scenes.length}`;
    $('#sceneTitle').textContent = s.title;
    $('#sceneText').innerHTML = s.text || '';
    $('#scenePanel').innerHTML = s.panel || '';
    $('#caption').innerHTML = ''; $('#caption').classList.remove('in');
    $('#btnPrev').disabled = i === 0;
    $('#btnNext').textContent = i === cur.scenes.length - 1 ? (cur.quiz ? 'Teste geç' : 'Bitti') : 'Sonraki';
    if (s.html) {
      svg.style.display = 'none'; hs.style.display = 'block'; hs.innerHTML = s.html;
      $('#caption').innerHTML = '<span class="step">Tablo</span><span>Satır satır inceleyin; açıklama sağda.</span>';
    } else {
      hs.style.display = 'none'; svg.style.display = 'block';
      svg.setAttribute('viewBox', s.vb || '0 0 900 520');
      svg.innerHTML = DEFS + (s.svg || '') + '<g id="tok"></g>';
    }
    const api = makeApi(svg, { caption: $('#caption'), panel: $('#scenePanel'), html: hs });
    api.html = hs;
    try {
      s.init && s.init(api, $('#scenePanel'));
      if (s.play) s.play(api).catch(e => console.error(e));
    } catch (e) { console.error(e); }
  }

  /* --- Mini test --- */
  function renderQuiz(t) {
    const body = $('#quizBody');
    let score = 0, answered = 0;
    body.innerHTML = t.quiz.map((q, i) => `
      <div class="q" data-i="${i}">
        <p class="qq"><b>${i + 1}.</b> ${q.q}</p>
        <div class="opts">${q.o.map((o, j) => `<button data-j="${j}">${String.fromCharCode(65 + j)}) ${o}</button>`).join('')}</div>
        <p class="why"></p>
      </div>`).join('') + `<p class="score" id="score"></p>`;
    body.onclick = e => {
      const b = e.target.closest('.opts button'); if (!b) return;
      const qd = b.closest('.q'); if (qd.classList.contains('answered')) return;
      const q = t.quiz[+qd.dataset.i], j = +b.dataset.j;
      qd.classList.add('answered'); answered++;
      const ok = j === q.a; if (ok) score++;
      b.classList.add(ok ? 'right' : 'wrong');
      qd.querySelectorAll('.opts button')[q.a].classList.add('right');
      qd.querySelector('.why').innerHTML = (ok ? '<b class="ok">Doğru.</b> ' : '<b class="no">Doğru cevap: ' + String.fromCharCode(65 + q.a) + '.</b> ') + (q.w || '');
      if (answered === t.quiz.length) $('#score').innerHTML = `Sonuç: <b>${score} / ${t.quiz.length}</b> ${score === t.quiz.length ? 'Harika.' : '— sahnelere dönüp tekrar izleyebilirsin.'}`;
    };
  }

  /* --- Yönlendirme --- */
  function route() {
    const m = location.hash.match(/^#\/konu\/(\d+)(?:\/(\d+))?/);
    $('#menu').classList.remove('open');
    if (m) {
      const id = +m[1], si = m[2] ? +m[2] - 1 : 0;
      if (cur && cur.id === id) { if (si !== sceneIdx) enter(si); return; }
      cur = null;
      topicPage(id, si);
    } else if (location.hash === '#konular') {
      // ana sayfa içi bağlantı
      if (!document.querySelector('.cards')) { cur = null; home(); }
      document.getElementById('konular').scrollIntoView({ behavior: 'smooth' });
    } else { cur = null; home(); }
  }

  /* --- İpucu kutusu --- */
  function tooltips() {
    const tip = $('#tooltip');
    const showTip = (target, x, y) => {
      const host = target.closest && target.closest('[data-tip]');
      if (!host) { tip.classList.remove('show'); return; }
      tip.innerHTML = host.getAttribute('data-tip');
      tip.classList.add('show');
      const w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, x + 14)) + 'px';
      tip.style.top = (y - h - 12 < 8 ? y + 18 : y - h - 12) + 'px';
    };
    document.addEventListener('mousemove', e => showTip(e.target, e.clientX, e.clientY));
    document.addEventListener('touchstart', e => { const t = e.touches[0]; showTip(e.target, t.clientX, t.clientY); }, { passive: true });
  }

  function keys() {
    document.addEventListener('keydown', e => {
      if (!cur || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') go(sceneIdx + 1);
      else if (e.key === 'ArrowLeft') go(sceneIdx - 1);
      else if (e.key === ' ') { e.preventDefault(); enter(sceneIdx); }
    });
  }

  function start() {
    buildMenu(); tooltips(); keys();
    addEventListener('hashchange', route);
    route();
  }
  return { add, start, topics };
})();
