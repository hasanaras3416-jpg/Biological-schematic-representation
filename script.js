'use strict';
/* ================== Yardımcılar ================== */
const NS = 'http://www.w3.org/2000/svg';
const svg = document.getElementById('diagram');
const layer = document.getElementById('tokens');
const $ = id => document.getElementById(id);
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

/* ---- Statik süslemeler: kristalar, Krebs okları, ATP sentaz başı ---- */
(function decorate() {
  const cr = $('cristae');
  for (const x of [610, 700, 1000, 1090]) {
    const len = x === 700 || x === 1000 ? 150 : 120;
    const d = `M${x - 16},84 L${x - 16},${84 + len} Q${x},${104 + len} ${x + 16},${84 + len} L${x + 16},84`;
    const g = el('g', { 'data-tip': '<b>Krista</b><br>İç zarın matrikse doğru yaptığı kıvrımlar. Yüzeyi genişletir; böylece daha çok ETS proteini ve ATP sentaz yerleşir.' }, cr);
    el('path', { d, fill: '#ffd6bf', stroke: '#be123c', 'stroke-width': 16 }, g);
    el('path', { d, fill: 'none', stroke: '#fda4af', 'stroke-width': 7 }, g);
  }
  const ka = $('krebsArrows');
  for (let a = -45; a < 315; a += 90) {
    const r = a * Math.PI / 180, x = 850 + 115 * Math.cos(r), y = 330 + 115 * Math.sin(r);
    el('path', { d: 'M-9,-9 L9,0 L-9,9 Z', transform: `translate(${x},${y}) rotate(${a + 90})` }, ka);
  }
  const head = $('atpHead');
  for (let i = 0; i < 6; i++) {
    const r = i * Math.PI / 3;
    el('circle', { cx: 1050 + 16 * Math.cos(r), cy: 578 + 16 * Math.sin(r), r: 10, fill: i % 2 ? '#eab308' : '#f59e0b', stroke: '#a16207', 'stroke-width': 1.5 }, head);
  }
  el('circle', { cx: 1050, cy: 578, r: 6, fill: '#78350f' }, head);
})();

/* ================== Animasyon saati (duraklatma + hız destekli) ================== */
let clock = 0, last = null, paused = false, speed = 1, gen = 0;
const tweens = new Set();
function frame(t) {
  if (last == null) last = t;
  const dt = Math.min(50, t - last); last = t;
  if (!paused) { clock += dt * speed; for (const tw of [...tweens]) tw(clock); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const ease = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
const linear = p => p;
const easeOut = p => 1 - (1 - p) * (1 - p);

function tween(dur, onUpdate) {
  const myGen = gen, start = clock;
  return new Promise(res => {
    const tw = now => {
      if (myGen !== gen) { tweens.delete(tw); return; }   // sıfırlandıysa iptal
      const p = Math.min(1, (now - start) / dur);
      onUpdate && onUpdate(p);
      if (p >= 1) { tweens.delete(tw); res(); }
    };
    tweens.add(tw);
  });
}
const wait = ms => tween(ms);

/* ================== Moleküller ================== */
function makeToken(label, cls, x, y, small = false) {
  const g = el('g', { class: 'token ' + cls }, layer);
  const t = { g, x, y, s: 1 };
  let shape;
  if (small) {
    shape = el('circle', { r: 9 }, g);
  } else {
    shape = el('rect', { height: 22, y: -11, rx: 11 }, g);
  }
  const text = el('text', { 'text-anchor': 'middle', y: small ? 3.5 : 4.5 }, g);
  t.setLabel = l => {
    text.textContent = l;
    if (!small) { const w = Math.max(30, l.length * 7.4 + 16); shape.setAttribute('width', w); shape.setAttribute('x', -w / 2); }
  };
  t.setClass = c => g.setAttribute('class', 'token ' + c);
  t.setPos = (nx, ny, s = t.s) => { t.x = nx; t.y = ny; t.s = s; g.setAttribute('transform', `translate(${nx},${ny}) scale(${s})`); };
  t.remove = () => g.remove();
  t.setLabel(label); t.setPos(x, y);
  return t;
}
function moveAlong(tok, pathId, dur, opt = {}) {
  const path = $(pathId), L = path.getTotalLength(), e = opt.ease || ease;
  return tween(dur, p => {
    const q = e(p), pt = path.getPointAtLength(q * L);
    tok.setPos(pt.x, pt.y);
    opt.onProgress && opt.onProgress(q, pt);
  });
}
function moveTo(tok, x2, y2, dur, e = ease) {
  const x1 = tok.x, y1 = tok.y;
  return tween(dur, p => { const q = e(p); tok.setPos(x1 + (x2 - x1) * q, y1 + (y2 - y1) * q); });
}
function fadeOut(tok, dur = 500) {
  return tween(dur, p => tok.g.style.opacity = 1 - p).then(() => tok.remove());
}
function pop(x, y, label, cls, dur = 1700) {
  const t = makeToken(label, cls, x, y);
  return tween(dur, p => {
    const s = p < .15 ? .3 + .7 * (p / .15) : 1;
    t.setPos(x, y - 38 * easeOut(p), s);
    t.g.style.opacity = p < .6 ? 1 : 1 - (p - .6) / .4;
  }).then(() => t.remove());
}

/* ================== Sayaçlar ================== */
const KEYS = ['atp', 'nadh', 'fadh', 'co2', 'o2', 'h2o'];
const count = {};
function setCounts(o) { for (const k of KEYS) { count[k] = o[k] || 0; $('c-' + k).textContent = count[k]; } }
function bump(k, d) {
  count[k] += d;
  const v = $('c-' + k); v.textContent = count[k];
  const box = v.parentElement; box.classList.remove('flash'); void box.offsetWidth; box.classList.add('flash');
}
// Her basamaktan ÖNCEKİ birikimli durum
const PRE = [
  {}, {},
  { atp: 2, nadh: 2 },
  { atp: 2, nadh: 4, co2: 2 },
  { atp: 4, nadh: 10, fadh: 2, co2: 6 },
  { atp: 32, nadh: 0, fadh: 0, co2: 6, o2: 6, h2o: 6 },
];

/* ================== Basamak bilgileri ================== */
const STAGES = [
  { name: 'Genel Bakış', short: 'Tüm süreç', group: null,
    place: 'Hücre (sitoplazma + mitokondri)', o2: '—', inp: '1 Glukoz + 6 O₂', out: '6 CO₂ + 6 H₂O + ~32 ATP', atp: '—',
    desc: 'Hücresel solunum, glukozdaki kimyasal bağ enerjisinin adım adım <b>ATP</b>’ye aktarılmasıdır. 4 temel basamaktan oluşur. <b>▶ Tümünü oynat</b> ile animasyonu başlat ya da listeden bir basamağa tıkla.' },
  { name: '1. Glikoliz', short: 'Sitoplazma', group: 'grp1',
    place: 'Sitoplazma', o2: 'Gerekmez', inp: '1 Glukoz (6C), 2 ATP, 2 NAD⁺', out: '2 Pirüvat (3C), 4 ATP, 2 NADH', atp: 'Net +2 ATP (substrat düzeyinde)',
    desc: 'Glukoz önce <b>2 ATP harcanarak</b> aktifleştirilir ve iki adet 3 karbonlu G3P’ye parçalanır. G3P’ler pirüvata dönüşürken <b>4 ATP</b> ve <b>2 NADH</b> üretilir. Oksijenli ve oksijensiz solunumda ortaktır.' },
  { name: '2. Pirüvat Oksidasyonu', short: 'Matriks', group: 'grp2',
    place: 'Mitokondri matriksi', o2: 'Dolaylı olarak', inp: '2 Pirüvat, 2 NAD⁺, 2 KoA', out: '2 Asetil-KoA (2C), 2 CO₂, 2 NADH', atp: 'ATP üretilmez',
    desc: 'Pirüvat mitokondrinin <b>dış ve iç zarını</b> geçerek matrikse girer. Her pirüvattan bir <b>CO₂</b> ayrılır, kalan 2 karbonlu grup Koenzim-A’ya bağlanarak <b>Asetil-KoA</b> oluşur.' },
  { name: '3. Krebs Döngüsü', short: 'Matriks', group: 'grp3',
    place: 'Mitokondri matriksi', o2: 'Dolaylı olarak', inp: '2 Asetil-KoA', out: '4 CO₂, 6 NADH, 2 FADH₂, 2 ATP', atp: '+2 ATP (substrat düzeyinde)',
    desc: 'Asetil-KoA (2C), oksaloasetat (4C) ile birleşip <b>sitrat (6C)</b> oluşur. Sitrat adım adım CO₂ kaybederek yeniden oksaloasetata dönüşür — bu yüzden bir <b>döngüdür</b>. Her glukoz için <b>2 tur</b> döner.' },
  { name: '4. ETS ve ATP Sentezi', short: 'İç zar (krista)', group: 'grp4',
    place: 'Mitokondri iç zarı (kristalar)', o2: '<b>GEREKİR</b> (son elektron alıcısı)', inp: '10 NADH, 2 FADH₂, 6 O₂', out: '6 H₂O, ~28 ATP, NAD⁺ ve FAD', atp: '~+28 ATP (oksidatif fosforilasyon)',
    desc: 'NADH ve FADH₂ elektronlarını (<b>e⁻</b>) iç zardaki proteinlere verir. Elektronlar I→Q→III→c→IV boyunca ilerlerken <b>H⁺</b> iyonları zarlar arası boşluğa pompalanır. H⁺’lar <b>ATP sentaz</b>dan matrikse geri akarken enzim döner ve ATP üretilir. Zincirin sonunda e⁻ ve H⁺, <b>O₂</b> ile birleşip <b>su</b> oluşturur.' },
  { name: 'Özet', short: 'Toplam kazanç', group: null,
    place: 'Sitoplazma + Mitokondri', o2: '6 O₂ kullanıldı', inp: '1 Glukoz + 6 O₂', out: '6 CO₂ + 6 H₂O', atp: '≈ 32 ATP (2 + 2 + 28)',
    desc: 'ATP’nin çok küçük bir kısmı (4 ATP) substrat düzeyinde, <b>büyük kısmı (~28 ATP) mitokondri iç zarında ETS ve ATP sentaz</b> ile üretilir. Bu yüzden mitokondriye “hücrenin enerji santrali” denir.' },
];

const stepsEl = $('steps');
STAGES.forEach((s, i) => {
  const li = document.createElement('li');
  li.innerHTML = `${s.name}<small>${s.short}</small>`;
  li.onclick = () => { stopAll(); runStage(i); };
  stepsEl.appendChild(li);
});
function showInfo(i) {
  const s = STAGES[i];
  $('info').innerHTML = `<h2>${s.name}</h2>
  <dl><dt>Yer</dt><dd><span class="place">${s.place}</span></dd>
  <dt>O₂</dt><dd>${s.o2}</dd><dt>Girenler</dt><dd>${s.inp}</dd><dt>Çıkanlar</dt><dd>${s.out}</dd><dt>ATP</dt><dd><b>${s.atp}</b></dd></dl>
  <p>${s.desc}</p>`;
  [...stepsEl.children].forEach((li, j) => { li.classList.toggle('active', j === i); li.classList.toggle('done', j < i); });
  svg.classList.toggle('focus', !!s.group);
  document.querySelectorAll('.grp').forEach(g => g.classList.toggle('active', g.id === s.group));
  $('equation').classList.toggle('glow', i === 5);
}

/* ================== Basamak animasyonları ================== */
let tok = {};
function setup(i) {
  layer.innerHTML = '';
  tok = {};
  svg.classList.remove('krebs-spin', 'synth-spin');
  setCounts(PRE[i]);
  $('krebsTurn').textContent = 'her glukoz için 2 tur';
  if (i === 2) tok.pyr = [makeToken('Pirüvat', 't-pyr', 120, 509), makeToken('Pirüvat', 't-pyr', 260, 509)];
  if (i === 3) tok.ac = [makeToken('Asetil-KoA', 't-acetyl', 572, 392), makeToken('Asetil-KoA', 't-acetyl', 572, 414)];
}

async function stage1() {
  const g = makeToken('Glukoz', 't-glu', 190, 116);
  await wait(500);
  const m = moveAlong(g, 'pG1', 2000);
  await wait(500); pop(330, 205, '−1 ATP', 't-atp neg'); bump('atp', -1);
  await wait(600); pop(330, 235, '−1 ATP', 't-atp neg'); bump('atp', -1);
  await m;
  g.setLabel('Fruktoz-1,6-bifosfat'); g.setClass('t-glu');
  await wait(700); g.remove();
  const a = makeToken('G3P', 't-g3p', 190, 292), b = makeToken('G3P', 't-g3p', 190, 292);
  await Promise.all([moveAlong(a, 'pG2L', 1000), moveAlong(b, 'pG2R', 1000)]);
  const side = (t, path, px) => {
    const ev = [[.25, () => { pop(px, 420, '+NADH', 't-nadh'); bump('nadh', 1); }],
                [.5, () => { pop(px, 450, '+ATP', 't-atp'); bump('atp', 1); }],
                [.75, () => { pop(px, 480, '+ATP', 't-atp'); bump('atp', 1); }]];
    return moveAlong(t, path, 2600, { ease: linear, onProgress: q => { while (ev.length && q >= ev[0][0]) ev.shift()[1](); } })
      .then(() => { t.setLabel('Pirüvat'); t.setClass('t-pyr'); });
  };
  await Promise.all([side(a, 'pG3L', 50), side(b, 'pG3R', 330)]);
  await wait(600);
}

async function stage2() {
  const run = async (t, path, offsetY) => {
    await moveAlong(t, path, 2600);
    t.setLabel('Asetil-KoA'); t.setClass('t-acetyl');
    pop(640, 380 + offsetY, 'CO₂', 't-co2', 2000); bump('co2', 1);
    await wait(250);
    pop(500, 470 + offsetY, '+NADH', 't-nadh'); bump('nadh', 1);
  };
  const [L, R] = tok.pyr;
  const a = run(R, 'pPyrR', 0);
  await wait(700);
  await Promise.all([a, run(L, 'pPyrL', 22)]);
  await wait(900);
}

async function stage3() {
  svg.classList.add('krebs-spin');
  const at = f => { const r = (-135 + 360 * f) * Math.PI / 180; return [850 + 165 * Math.cos(r), 330 + 150 * Math.sin(r)]; };
  for (let turn = 0; turn < 2; turn++) {
    $('krebsTurn').textContent = `Tur: ${turn + 1} / 2`;
    const t = tok.ac[turn];
    await moveAlong(t, 'pAcKrebs', 1400);
    t.setLabel('Sitrat (6C)'); t.setClass('t-krebs');
    const ev = [
      [.30, () => { pop(...at(.30), 'CO₂', 't-co2'); bump('co2', 1); }],
      [.33, () => { const [x, y] = at(.33); pop(x, y + 26, '+NADH', 't-nadh'); bump('nadh', 1); t.setLabel('5C'); }],
      [.47, () => { pop(...at(.47), 'CO₂', 't-co2'); bump('co2', 1); }],
      [.50, () => { const [x, y] = at(.50); pop(x, y + 26, '+NADH', 't-nadh'); bump('nadh', 1); t.setLabel('4C'); }],
      [.60, () => { pop(...at(.60), '+ATP', 't-atp'); bump('atp', 1); }],
      [.72, () => { pop(...at(.72), '+FADH₂', 't-fadh'); bump('fadh', 1); }],
      [.86, () => { pop(...at(.86), '+NADH', 't-nadh'); bump('nadh', 1); t.setLabel('Oksaloasetat'); }],
    ];
    await moveAlong(t, 'pKrebs', 6000, { ease: linear, onProgress: q => { while (ev.length && q >= ev[0][0]) ev.shift()[1](); } });
    await fadeOut(t, 400);
  }
  $('krebsTurn').textContent = 'döngü tamamlandı ✓';
  svg.classList.remove('krebs-spin');
  await wait(600);
}

async function protonToSynthase(x, atpGain) {
  const h = makeToken('H⁺', 't-h', x, 598, true);
  await moveTo(h, x, 712, 700);                          // iç zardan zarlar arası boşluğa pompalanır
  await moveTo(h, 1050 + (Math.random() * 16 - 8), 712, 900 + Math.abs(1050 - x) * 2, linear);
  await moveTo(h, 1050, 600, 700);                       // ATP sentazdan matrikse geri akış
  h.remove();
  if (atpGain) { pop(1050 + (Math.random() * 30 - 15), 540, `+${atpGain} ATP`, 't-atp'); bump('atp', atpGain); }
}

async function etsWave(kind) {
  const isN = kind === 'NADH';
  const c = makeToken(isN ? 'NADH' : 'FADH₂', isN ? 't-nadh' : 't-fadh', 850, 490);
  const o2 = (async () => { const o = makeToken('O₂', 't-o2', 30, 712); await moveAlong(o, 'pO2', 3400); return o; })();
  await moveAlong(c, isN ? 'pNadhCI' : 'pFadhCII', 1300);
  bump(isN ? 'nadh' : 'fadh', -2);
  c.setLabel(isN ? 'NAD⁺' : 'FAD'); c.setClass('t-nad');
  moveTo(c, c.x - 30, c.y - 50, 900); fadeOut(c, 900);
  // Elektronlar zincir boyunca + H⁺ pompalama
  const gains = isN ? [2, 2, 1] : [2, 1];
  const pumps = isN ? [630, 830, 940] : [830, 940];
  const hs = [];
  const runE = delay => wait(delay).then(() => {
    const e = makeToken('e⁻', 't-e', 0, 0, true);
    return moveAlong(e, isN ? 'pElecI' : 'pElecII', 2600, { ease: linear }).then(() => e);
  });
  const e1 = runE(0), e2 = runE(350);
  // H⁺ pompalarını elektronun konumuna göre tetikle
  const pathEl = $(isN ? 'pElecI' : 'pElecII'), L = pathEl.getTotalLength();
  await tween(2600, p => {
    const x = pathEl.getPointAtLength(p * L).x;
    while (pumps.length && x >= pumps[0]) {
      const px = pumps.shift();
      hs.push(protonToSynthase(px === 630 ? 625 : px === 830 ? 825 : 945, gains.shift()));
    }
  });
  const eA = await e1;
  const oTok = await o2;
  // ½O₂ + 2H⁺ + 2e⁻ → H₂O
  const eB = await e2;
  eA.remove(); eB.remove(); oTok.remove();
  bump('o2', 1);
  pop(945, 585, 'H₂O', 't-h2o', 2000); bump('h2o', 1);
  await Promise.all(hs);
}

async function stage4() {
  svg.classList.add('synth-spin');
  const waves = [];
  for (let k = 0; k < 6; k++) { waves.push(etsWave(k < 5 ? 'NADH' : 'FADH2')); await wait(1900); }
  await Promise.all(waves);
  svg.classList.remove('synth-spin');
  await wait(500);
}

async function stage5() {
  for (let i = 0; i < 8; i++) { pop(980 + Math.random() * 160, 540 - Math.random() * 60, 'ATP', 't-atp', 1600); await wait(180); }
}

const RUNNERS = [async () => {}, stage1, stage2, stage3, stage4, stage5];

/* ================== Kontrol ================== */
let current = 0, autoplay = false;
function stopAll() { gen++; autoplay = false; setPaused(false); }
async function runStage(i) {
  const myGen = gen;
  current = i;
  showInfo(i);
  setup(i);
  await RUNNERS[i]();
  return myGen === gen;
}
async function playAll(from = 1) {
  stopAll(); autoplay = true;
  const myGen = gen;
  let i = from;
  while (autoplay && myGen === gen) {
    const ok = await runStage(i);
    if (!ok || myGen !== gen) return;
    await wait(800);
    if (i >= 5) { if ($('loop').checked) i = 1; else { autoplay = false; return; } }
    else i++;
  }
}
function setPaused(v) {
  paused = v;
  document.body.classList.toggle('paused', v);
  $('btnPause').textContent = v ? '▶ Devam' : '⏸ Duraklat';
}
$('btnPlay').onclick = () => playAll(1);
$('btnPause').onclick = () => setPaused(!paused);
$('btnNext').onclick = () => { stopAll(); runStage(Math.min(5, current + 1)); };
$('btnPrev').onclick = () => { stopAll(); runStage(Math.max(0, current - 1)); };
$('btnReset').onclick = () => { stopAll(); runStage(0); };
$('speed').oninput = e => { speed = +e.target.value; $('speedVal').textContent = speed + '×'; };

/* ================== İpucu (tooltip) ================== */
const tip = $('tooltip');
function showTip(target, x, y) {
  const host = target.closest('[data-tip]');
  if (!host) { tip.classList.remove('show'); return; }
  tip.innerHTML = host.getAttribute('data-tip');
  tip.classList.add('show');
  const w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = Math.min(window.innerWidth - w - 8, x + 14) + 'px';
  tip.style.top = Math.max(8, y - h - 12) + 'px';
}
svg.addEventListener('mousemove', e => showTip(e.target, e.clientX, e.clientY));
svg.addEventListener('mouseleave', () => tip.classList.remove('show'));
svg.addEventListener('touchstart', e => { const t = e.touches[0]; showTip(e.target, t.clientX, t.clientY); }, { passive: true });

runStage(0);
