(() => {
/* ============ 8. Farklı Besin Gruplarından Enerji Eldesi ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;

/* ---------- Sahne 1: Tüm yollar solunuma çıkar ---------- */
const PIPE = [['Glikoliz', 230], ['Pirüvat', 290], ['Asetil-KoA', 350], ['Krebs döngüsü', 410], ['ETS → ATP', 470]];
const pill = (x, y, w, t, fill, ink = '#fff', id = '') => `<g ${id ? `id="${id}"` : ''}><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="40" rx="20" fill="${fill}" filter="url(#sh)"/><text x="${x}" y="${y + 6}" class="lbl c b" style="fill:${ink}">${t}</text></g>`;
const s1 = {
  title: 'Tüm yollar solunuma çıkar',
  text: `<p>Hücreler sadece glukozdan değil, <b>yağ</b> ve <b>proteinlerden</b> de enerji elde edebilir. Hepsi hücresel solunumun bir basamağına katılır:</p>
  <ul><li><b>Karbonhidrat</b> → glukoz → <b>glikoliz</b></li>
  <li><b>Yağ</b> → gliserol → <b>glikoliz</b>; yağ asitleri → <b>Asetil-KoA</b></li>
  <li><b>Protein</b> → amino asit → önce <b>azot (NH₂) ayrılır</b>, kalan kısım pirüvat, Asetil-KoA veya Krebs’e katılır.</li></ul>
  <div class="key">Hücresel solunum, tüm besinlerin enerjisini ATP’ye çeviren <b>ortak yoldur</b>.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  ${pill(140, 40, 190, '🍞 Karbonhidrat', '#f59e0b')}${pill(450, 40, 150, '🧈 Yağ', '#eab308', '#422006')}${pill(760, 40, 170, '🥩 Protein', '#e11d48')}
  <path d="M140,62 L140,118" class="arr"/><path d="M430,62 L390,118" class="arr"/><path d="M470,62 L520,118" class="arr"/><path d="M760,62 L760,118" class="arr"/>
  ${pill(140, 140, 120, 'Glukoz', '#fff7ed', '#b45309')}${pill(380, 140, 120, 'Gliserol', '#fff7ed', '#b45309')}${pill(540, 140, 150, 'Yağ asitleri', '#fefce8', '#854d0e')}${pill(760, 140, 160, 'Amino asitler', '#fff1f2', '#be123c')}
  <rect x="340" y="200" width="220" height="300" rx="22" fill="#f5f3ff" stroke="#a78bfa" stroke-width="2"/>
  <text x="450" y="512" class="xs c b" style="fill:#6d28d9">HÜCRESEL SOLUNUM</text>
  ${PIPE.map(([t, y], i) => pill(450, y, 180, t, ['#f59e0b', '#fb923c', '#ef4444', '#c2410c', '#9333ea'][i], '#fff', 'pp' + i)).join('')}
  <g id="deam" class="h"><rect x="660" y="210" width="200" height="70" rx="14" fill="#fff" stroke="#e11d48" stroke-width="2"/><text x="760" y="238" class="sm c b" style="fill:#be123c">Azot (NH₂) ayrılır</text><text x="760" y="260" class="xs c">NH₃ → karaciğerde üre</text></g>
  <path id="pg" d="M140,162 C140,220 260,230 360,230" class="arr h"/>
  <path id="pgl" d="M380,162 C380,190 400,200 420,210" class="arr h"/>
  <path id="pya" d="M560,162 C640,220 640,330 541,350" class="arr h"/>
  <path id="pa1" d="M760,162 L760,206" class="arr h"/>
  <path id="pa2" d="M680,282 C620,290 580,290 541,290" class="arr h" style="stroke:#e11d48;stroke-dasharray:6 5"/>
  <path id="pa3" d="M700,282 C680,330 600,350 545,355" class="arr h" style="stroke:#e11d48;stroke-dasharray:6 5"/>
  <path id="pa4" d="M740,282 C730,380 640,410 545,410" class="arr h" style="stroke:#e11d48;stroke-dasharray:6 5"/>`,
  async play(a) {
    a.say(cap(1, '<b>Karbonhidratlar</b> glukoza sindirilir; glukoz <b>glikolize</b> girer.'));
    await a.show('#pg');
    let t = a.tok('glukoz', 'glu', 140, 140, { fs: 12 }); await a.along(t, '#pg', 1400); a.fade(t); a.glowOn('#pp0'); await a.wait(1200); a.glowOn('#pp0', false);
    a.say(cap(2, '<b>Yağlar</b> gliserol ve yağ asitlerine ayrılır. Gliserol <b>glikolize</b> katılır.'));
    await a.show('#pgl');
    t = a.tok('gliserol', 'gli', 380, 140, { fs: 12 }); await a.along(t, '#pgl', 1000); a.fade(t); a.glowOn('#pp0'); await a.wait(1000); a.glowOn('#pp0', false);
    a.say(cap(3, '<b>Yağ asitleri</b> iki karbonlu parçalara ayrılarak <b>Asetil-KoA</b>’ya dönüşür.'));
    await a.show('#pya');
    for (let k = 0; k < 3; k++) { const u = a.tok('2C', 'yag', 540, 140, { fs: 12 }); a.wait(k * 400).then(() => a.along(u, '#pya', 1400)).then(() => a.fade(u)); }
    await a.wait(2000); a.glowOn('#pp2'); await a.wait(1000); a.glowOn('#pp2', false);
    a.say(cap(4, '<b>Amino asitlerden</b> önce azotlu grup (NH₂) ayrılır. Bu azot <b>amonyağa</b>, karaciğerde <b>üreye</b> dönüşür.'));
    await a.show('#pa1'); await a.show('#deam');
    t = a.tok('amino asit', 'am', 760, 140, { fs: 12 }); await a.along(t, '#pa1', 900);
    const n = a.tok('NH₃', 'nh3', 760, 220, { fs: 12 }); a.to(n, 860, 190, 900).then(() => a.fade(n));
    await a.wait(900);
    a.say(cap(5, 'Kalan karbon iskeleti <b>pirüvat</b>, <b>Asetil-KoA</b> veya <b>Krebs</b> ara ürünü olarak solunuma katılır.'));
    await a.show(['#pa2', '#pa3', '#pa4'].map(a.q));
    t.remove();
    for (const [p, b] of [['#pa2', '#pp1'], ['#pa3', '#pp2'], ['#pa4', '#pp3']]) { const u = a.tok('C iskeleti', 'am', 700, 282, { fs: 11 }); a.along(u, p, 1300).then(() => { a.fade(u); a.glowOn(b); a.wait(800).then(() => a.glowOn(b, false)); }); await a.wait(400); }
    await a.wait(1800);
    a.glowOn('#pp4');
    for (let k = 0; k < 5; k++) a.pop(590 + k * 30, 470, 'ATP', 'atp', 1600);
    a.say(cap('✓', 'Hangi besin olursa olsun, enerji sonunda <b>ATP</b> olarak elde edilir.'));
  },
};

/* ---------- Sahne 2: Kullanım sırası ---------- */
const TANKS = [
  { x: 180, n: 'Karbonhidrat', s: 'kan glukozu + glikojen', c: '#f59e0b' },
  { x: 450, n: 'Yağ', s: 'yağ dokusu', c: '#eab308' },
  { x: 720, n: 'Protein', s: 'kaslar, enzimler', c: '#e11d48' },
];
const s2 = {
  title: 'Vücut hangisini önce kullanır?',
  text: `<p>Vücut enerji ihtiyacını karşılarken besinleri belirli bir sırayla kullanır:</p>
  <ol style="padding-left:20px;margin:0 0 10px"><li><b>Karbonhidratlar:</b> En hızlı kullanılan kaynak (kan glukozu, karaciğer ve kas glikojeni).</li>
  <li><b>Yağlar:</b> Karbonhidrat azalınca devreye girer; uzun süreli enerji deposudur.</li>
  <li><b>Proteinler:</b> En son kullanılır. Uzun açlıkta kaslar yıkılır.</li></ol>
  <div class="key"><b>Proteinler neden en son?</b> Yapı ve görev molekülleridir (kas, enzim, hormon). Ayrıca yıkımında zehirli <b>amonyak</b> oluşur.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text id="clk" x="450" y="50" class="ttl c">⏱ 0 saat</text>
  <rect x="150" y="66" width="600" height="12" rx="6" fill="#e2e8f0"/><rect id="tl" x="150" y="66" width="0" height="12" rx="6" fill="#6366f1"/>
  ${TANKS.map((t, i) => `
    <g data-tip="<b>${t.n}</b><br>${t.s}">
    <rect x="${t.x - 70}" y="120" width="140" height="280" rx="24" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="3"/>
    <rect id="lv${i}" x="${t.x - 64}" y="126" width="128" height="268" rx="20" fill="${t.c}" opacity=".85"/></g>
    <text id="pc${i}" x="${t.x}" y="270" class="ttl c wh">100%</text>
    <text x="${t.x}" y="432" class="lbl c b">${t.n}</text><text x="${t.x}" y="454" class="sm c">${t.s}</text>
    <text id="use${i}" x="${t.x}" y="110" class="sm c b h" style="fill:#16a34a">▼ kullanılıyor</text>`).join('')}
  <text id="warn" x="720" y="490" class="sm c b h" style="fill:#b91c1c">⚠ kas kaybı!</text>`,
  async play(a) {
    const lv = [100, 100, 100];
    const set = (i, v) => { lv[i] = v; const h = 268 * v / 100; a.attr('#lv' + i, 'y', 126 + 268 - h); a.attr('#lv' + i, 'height', h); a.text('#pc' + i, Math.round(v) + '%'); };
    const phase = async (h0, h1, dur, deltas) => {
      const st = lv.slice();
      await a.tween(dur, p => {
        a.text('#clk', '⏱ ' + Math.round(h0 + (h1 - h0) * p) + ' saat aç kalındı');
        a.attr('#tl', 'width', 600 * (h0 + (h1 - h0) * p) / 72);
        deltas.forEach((d, i) => set(i, st[i] - d * p));
      });
    };
    a.say(cap(1, 'Yemekten sonra enerji önce <b>karbonhidratlardan</b> (glukoz ve glikojen) sağlanır.'));
    a.show('#use0'); await phase(0, 12, 3500, [75, 8, 0]); a.hide('#use0');
    a.say(cap(2, 'Karbonhidrat depoları azalınca <b>yağlar</b> ana enerji kaynağı olur.'));
    a.show('#use1'); await phase(12, 48, 4000, [15, 45, 3]); a.hide('#use1');
    a.say(cap(3, 'Açlık çok uzarsa <b>proteinler</b> (kaslar) yıkılarak enerji için kullanılır.'));
    a.show('#use2'); a.show('#warn'); await phase(48, 72, 3500, [5, 20, 22]);
    a.say(cap('✓', 'Kullanım sırası: <b>Karbonhidrat → Yağ → Protein</b>'));
  },
};

/* ---------- Sahne 3: Gram başına enerji ---------- */
const BARS = [['Karbonhidrat', 4, '#f59e0b', '🍞'], ['Protein', 4, '#e11d48', '🥩'], ['Yağ', 9, '#eab308', '🧈']];
const s3 = {
  title: '1 gramdaki enerji',
  text: `<p>Aynı kütledeki besinlerin verdiği enerji farklıdır:</p>
  <ul><li>1 g karbonhidrat ≈ <b>4 kcal</b></li><li>1 g protein ≈ <b>4 kcal</b></li><li>1 g yağ ≈ <b>9 kcal</b></li></ul>
  <div class="key">Yağlarda karbon ve hidrojen (C–H bağı) <b>fazla</b>, oksijen <b>az</b> olduğu için daha çok enerji verirler. Bu yüzden yağ, iyi bir <b>uzun süreli depo</b> maddesidir.</div>
  <p>Karbonhidratlar ise <b>hızlı</b> enerji kaynağıdır.</p>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text x="450" y="50" class="ttl c">1 gram besinden elde edilen enerji</text>
  <line x1="120" y1="440" x2="800" y2="440" stroke="#94a3b8" stroke-width="3"/>
  ${BARS.map(([n, v, c, e], i) => `
    <rect id="b${i}" x="${180 + i * 220}" y="440" width="120" height="0" rx="12" fill="${c}"/>
    <text id="v${i}" x="${240 + i * 220}" y="430" class="ttl c">0</text>
    <text x="${240 + i * 220}" y="480" class="lbl c b">${e} ${n}</text>`).join('')}
  <g id="x2" class="h"><path d="M300,250 C400,170 560,150 640,150" class="arr" style="stroke:#ca8a04;stroke-width:4"/><text x="470" y="160" class="lbl c b" style="fill:#a16207">2 katından fazla!</text></g>`,
  async play(a) {
    a.say(cap(1, '1 gram <b>karbonhidrat</b> ve <b>protein</b> yaklaşık <b>4 kcal</b> enerji verir.'));
    for (let i = 0; i < 3; i++) {
      if (i === 2) a.say(cap(2, '1 gram <b>yağ</b> ise yaklaşık <b>9 kcal</b> enerji verir.'));
      const v = BARS[i][1], h = v * 36;
      await a.tween(1100, p => { const k = a.E.out(p); a.attr('#b' + i, 'y', 440 - h * k); a.attr('#b' + i, 'height', h * k); a.attr('#v' + i, 'y', 430 - h * k); a.text('#v' + i, Math.round(v * k) + ' kcal'); });
      await a.wait(500);
    }
    await a.show('#x2');
    a.say(cap('✓', 'Yağ, aynı kütlede karbonhidratın <b>2 katından fazla</b> enerji depolar.'));
  },
};

/* ---------- Sahne 4: Protein yıkımı ve azot ---------- */
const s4 = {
  title: 'Protein yıkımında azot',
  text: `<p>Amino asitler enerji için kullanılırken önce <b>amino grubu (–NH₂)</b> ayrılır. Buna <b>deaminasyon</b> denir.</p>
  <ul><li>Ayrılan azot <b>amonyağa (NH₃)</b> dönüşür; amonyak <b>çok zehirlidir</b>.</li>
  <li><b>Karaciğer</b> amonyağı daha az zehirli <b>üreye</b> çevirir.</li>
  <li>Üre kanla <b>böbreklere</b> taşınır ve <b>idrarla</b> atılır.</li>
  <li>Kalan <b>karbon iskeleti</b> hücresel solunumda kullanılır.</li></ul>
  <div class="key">Karbonhidrat ve yağların yıkımında azotlu atık oluşmaz; sadece CO₂ ve H₂O oluşur.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <g transform="translate(150,260)"><circle r="70" fill="#fff1f2" stroke="#e11d48" stroke-width="3" filter="url(#sh)"/>
    <text y="-6" class="lbl c b" style="fill:#be123c">Amino asit</text><text y="20" class="sm c">NH₂ – C – COOH</text><text y="40" class="xs c">|  R</text></g>
  <g transform="translate(450,120)"><circle r="60" fill="#fff" stroke="#b45309" stroke-width="3" filter="url(#sh)"/><text y="8" font-size="34" text-anchor="middle">🟤</text><text y="88" class="lbl c b">Karaciğer</text><text y="108" class="sm c">NH₃ → üre</text></g>
  <g transform="translate(760,120)"><circle r="60" fill="#fff" stroke="#7c3aed" stroke-width="3" filter="url(#sh)"/><text y="12" font-size="34" text-anchor="middle">🫘</text><text y="88" class="lbl c b">Böbrek</text><text y="108" class="sm c">idrarla atılır</text></g>
  <g transform="translate(450,400)"><rect x="-110" y="-40" width="220" height="80" rx="18" fill="#f5f3ff" stroke="#9333ea" stroke-width="3"/><text y="-6" class="lbl c b" style="fill:#7e22ce">Hücresel solunum</text><text y="18" class="sm c">Krebs → ETS</text></g>
  <path id="q1" d="M215,230 C300,170 340,140 388,125" class="arr"/>
  <path id="q2" d="M512,120 L698,120" class="arr"/>
  <path id="q3" d="M215,295 C280,370 300,395 338,400" class="arr"/>
  <text x="285" y="160" class="sm b" style="fill:#7c3aed">NH₂ ayrılır</text>
  <text x="250" y="380" class="sm b" style="fill:#be123c">karbon iskeleti</text>`,
  async play(a) {
    a.say(cap(1, 'Amino asitten <b>amino grubu (NH₂)</b> ayrılır ve <b>amonyak (NH₃)</b> oluşur.'));
    const n = a.tok('NH₃ (zehirli)', 'nh3', 150, 220, { fs: 13 }); await a.appear(n);
    await a.along(n, '#q1', 1500);
    a.say(cap(2, '<b>Karaciğer</b>, zehirli amonyağı daha az zehirli <b>üreye</b> çevirir.'));
    await a.wait(900); n.label('Üre').color('ure'); a.flash(n.g); await a.wait(900);
    a.say(cap(3, 'Üre kanla <b>böbreklere</b> taşınır ve <b>idrarla</b> atılır.'));
    await a.along(n, '#q2', 1500); await a.wait(600); await a.to(n, 760, 230, 900); a.fade(n);
    a.say(cap(4, 'Geri kalan <b>karbon iskeleti</b> hücresel solunuma katılır ve <b>ATP</b> üretilir.'));
    const c = a.tok('C iskeleti', 'am', 150, 300, { fs: 13 }); await a.appear(c);
    await a.along(c, '#q3', 1500); a.fade(c);
    for (let k = 0; k < 4; k++) a.pop(590 + k * 34, 400, 'ATP', 'atp', 1600);
    a.pop(590, 440, 'CO₂ + H₂O', 'co2', 1700, { dy: 20 });
    await a.wait(1800);
    a.say(cap('✓', 'Protein yıkımında fazladan <b>azotlu atık (üre)</b> oluşur; bu yüzden vücut proteini enerji için son tercih eder.'));
  },
};

App.add({
  id: 8, code: 'BİY.10.1.8', color: '#65a30d', icon: '🥗',
  title: 'Farklı Besin Gruplarından Enerji Eldesi', short: 'Besin Gruplarından Enerji',
  summary: 'Karbonhidrat, yağ ve proteinlerin hücresel solunuma katıldığı noktalar, kullanım sırası ve verdikleri enerji.',
  scenes: [s1, s2, s3, s4],
  quiz: [
    { q: 'Yağ asitleri hücresel solunuma hangi molekül olarak katılır?', o: ['Glukoz', 'Pirüvat', 'Asetil-KoA', 'Oksaloasetat'], a: 2, w: 'Yağ asitleri iki karbonlu parçalara ayrılarak Asetil-KoA’ya dönüşür.' },
    { q: 'Vücut uzun açlıkta besinleri hangi sırayla kullanır?', o: ['Protein → Yağ → Karbonhidrat', 'Karbonhidrat → Yağ → Protein', 'Yağ → Protein → Karbonhidrat', 'Hepsi aynı anda eşit'], a: 1, w: 'Önce karbonhidrat, sonra yağ, en son protein kullanılır.' },
    { q: '1 gramı en fazla enerji veren besin hangisidir?', o: ['Karbonhidrat', 'Protein', 'Yağ', 'Vitamin'], a: 2, w: 'Yağlar yaklaşık 9 kcal/g enerji verir.' },
    { q: 'Amino asitlerin yıkımında oluşan amonyak karaciğerde neye dönüştürülür?', o: ['Üre', 'Glikojen', 'Safra', 'Glukoz'], a: 0, w: 'Karaciğer zehirli amonyağı daha az zehirli üreye çevirir.' },
  ],
});
})();
