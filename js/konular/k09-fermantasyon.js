(() => {
/* ============ 9. Fermantasyon ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;
const box = (x, y, w, h, fill, stroke, t1, t2, id = '') => `<g ${id ? `id="${id}"` : ''}><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="3" filter="url(#sh)"/><text x="${x}" y="${y + (t2 ? -4 : 6)}" class="lbl c b">${t1}</text>${t2 ? `<text x="${x}" y="${y + 18}" class="sm c">${t2}</text>` : ''}</g>`;

/* ---------- Sahne 1: Oksijen var mı? ---------- */
let o2 = false;
const s1 = {
  title: 'Oksijen var mı?',
  text: `<p><b>Glikoliz</b> oksijenli ve oksijensiz ortamda aynıdır. Pirüvatın ne olacağını <b>oksijen</b> belirler:</p>
  <ul><li><b>O₂ varsa:</b> Pirüvat mitokondriye girer → oksijenli solunum → <b>~32 ATP</b></li>
  <li><b>O₂ yoksa:</b> Pirüvat sitoplazmada kalır → <b>fermantasyon</b> → sadece <b>2 ATP</b> (glikolizden)</li></ul>
  <div class="key">Fermantasyon <b>sitoplazmada</b> gerçekleşir ve O₂ kullanılmaz. Ürünü <b>laktik asit</b> ya da <b>etil alkol + CO₂</b> olabilir.</div>
  <p>Aşağıdan ortamı değiştir:</p>`,
  panel: `<div class="row"><button id="bY" class="">🫁 O₂ var</button><button id="bN" class="on">🚫 O₂ yok</button></div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  ${box(450, 50, 170, 50, '#fff7ed', '#f59e0b', 'Glukoz')}
  <path d="M450,76 L450,106" class="arr"/>
  ${box(450, 140, 240, 60, '#fff', '#f59e0b', 'Glikoliz', 'sitoplazma · net 2 ATP')}
  <path d="M450,172 L450,200" class="arr"/>
  ${box(450, 228, 170, 50, '#fff7ed', '#fb923c', '2 Pirüvat')}
  <polygon points="450,262 540,310 450,358 360,310" fill="#eef2ff" stroke="#6366f1" stroke-width="3"/><text x="450" y="316" class="lbl c b" style="fill:#3730a3">O₂ var mı?</text>
  <path id="pY" d="M360,310 C250,310 210,330 210,372" class="arr" style="stroke:#16a34a;stroke-width:4;marker-end:url(#arG)"/><text x="270" y="300" class="lbl b" style="fill:#16a34a">Evet</text>
  <path id="pN" d="M540,310 C650,310 690,330 690,372" class="arr" style="stroke:#dc2626;stroke-width:4;marker-end:url(#arR)"/><text x="590" y="300" class="lbl b" style="fill:#dc2626">Hayır</text>
  ${box(210, 420, 300, 80, '#f0fdf4', '#16a34a', 'Oksijenli solunum', 'mitokondri · CO₂ + H₂O · ~32 ATP', 'bxY')}
  ${box(690, 420, 300, 80, '#fef2f2', '#dc2626', 'Fermantasyon', 'sitoplazma · toplam 2 ATP', 'bxN')}
  <text x="690" y="490" class="sm c b" style="fill:#be185d">Laktik asit  ya da  Etil alkol + CO₂</text>`,
  init(a, panel) {
    const upd = () => {
      panel.querySelector('#bY').classList.toggle('on', o2); panel.querySelector('#bN').classList.toggle('on', !o2);
      a.attr('#bxY', 'opacity', o2 ? 1 : .35); a.attr('#bxN', 'opacity', o2 ? .35 : 1);
      a.attr('#pY', 'opacity', o2 ? 1 : .25); a.attr('#pN', 'opacity', o2 ? .25 : 1);
    };
    panel.querySelector('#bY').onclick = () => { o2 = true; upd(); };
    panel.querySelector('#bN').onclick = () => { o2 = false; upd(); };
    upd();
  },
  async play(a) {
    while (a.alive()) {
      const t = a.tok('Glukoz', 'glu', 450, 50);
      await a.appear(t);
      a.say(cap(1, 'Glukoz glikolizle <b>2 pirüvata</b> parçalanır (<b>2 ATP</b> kazanılır).'));
      await a.to(t, 450, 140, 900); a.pop(560, 140, '+2 ATP', 'atp', 1400); await a.wait(500);
      await a.to(t, 450, 228, 800); t.label('2 Pirüvat').color('pyr');
      await a.to(t, 450, 310, 700);
      if (o2) {
        a.say(cap(2, '<b>O₂ var</b> → pirüvat mitokondriye girer: oksijenli solunum, <b>~32 ATP</b>.'));
        await a.along(t, '#pY', 1300); t.label('CO₂ + H₂O').color('h2o');
        for (let k = 0; k < 6; k++) a.pop(110 + k * 40, 380, 'ATP', 'atp', 1600);
      } else {
        a.say(cap(2, '<b>O₂ yok</b> → pirüvat sitoplazmada kalır: <b>fermantasyon</b>, ATP üretilmez.'));
        await a.along(t, '#pN', 1300); t.label('Laktik asit / Etil alkol').color('lak');
      }
      await a.wait(2200); await a.fade(t); await a.wait(300);
    }
  },
};

/* ---------- Fermantasyon zinciri ortak çizimi ---------- */
const chainSvg = (endLabel, endColor, co2) => `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text x="20" y="34" class="lbl b" style="fill:#b45309">SİTOPLAZMA · O₂ yok</text>
  ${box(110, 110, 150, 50, '#fff7ed', '#f59e0b', 'Glukoz')}
  <path d="M187,110 L232,110" class="arr"/>
  ${box(320, 110, 170, 60, '#fff', '#f59e0b', 'Glikoliz', '+2 ATP')}
  <path d="M407,110 L462,110" class="arr"/>
  ${box(545, 110, 150, 50, '#fff7ed', '#fb923c', '2 Pirüvat')}
  <path d="M622,110 L672,110" class="arr"/>
  ${box(780, 110, 200, 50, '#fff', endColor, endLabel)}
  ${co2 ? `<path d="M650,108 L650,40" class="arr" style="stroke:#64748b"/><text x="660" y="44" class="sm b">2 CO₂</text>` : ''}
  <ellipse cx="545" cy="270" rx="230" ry="62" fill="none" stroke="#c4b5fd" stroke-width="10"/>
  <path d="M330,250 A230,62 0 0,1 760,250" fill="none" stroke="#8b5cf6" stroke-width="3" class="live" marker-end="url(#ar)"/>
  <path d="M760,290 A230,62 0 0,1 330,290" fill="none" stroke="#8b5cf6" stroke-width="3" class="live" marker-end="url(#ar)"/>
  <rect x="270" y="252" width="90" height="36" rx="18" fill="#ddd6fe"/><text x="315" y="276" class="lbl c b" style="fill:#4c1d95">NAD⁺</text>
  <rect x="730" y="252" width="90" height="36" rx="18" fill="#8b5cf6"/><text x="775" y="276" class="lbl c b wh">NADH</text>
  <text x="545" y="198" class="sm c b" style="fill:#6d28d9">glikolizde NADH oluşur</text>
  <text x="545" y="356" class="sm c b" style="fill:#6d28d9">${endLabel.replace('2 ', '').toLowerCase()} oluşurken NAD⁺ geri kazanılır</text>`;

/* ---------- Sahne 2: Laktik asit ---------- */
const s2 = {
  title: 'Laktik asit fermantasyonu',
  text: `<p><b>Glukoz → 2 Pirüvat → 2 Laktik asit</b> · Net <b>2 ATP</b> · CO₂ çıkmaz</p>
  <p><b>Neden gerekli?</b> Glikolizin devam edebilmesi için <b>NAD⁺</b> gerekir. Pirüvat, NADH’nin hidrojenlerini alıp laktik aside dönüşür; böylece NAD⁺ <b>geri kazanılır</b> ve glikoliz durmaz.</p>
  <div class="key"><b>Nerede görülür?</b><br>🥛 Yoğurt, 🧀 peynir, 🥒 turşu yapımında (laktik asit bakterileri)<br>🏋️ Ağır egzersizde O₂ yetmeyince <b>kas hücrelerinde</b> (kas yorgunluğu)</div>`,
  svg: chainSvg('2 Laktik asit', '#ec4899', false) + `
  <g transform="translate(0,410)">${[['🥛', 'Yoğurt'], ['🧀', 'Peynir'], ['🥒', 'Turşu'], ['🏋️', 'Kas']].map(([e, n], i) => `<g id="ex${i}" class="h"><rect x="${80 + i * 195}" y="0" width="170" height="80" rx="16" class="box"/><text x="${125 + i * 195}" y="52" font-size="36" text-anchor="middle">${e}</text><text x="${160 + i * 195}" y="47" class="lbl b">${n}</text></g>`).join('')}</g>`,
  async play(a) {
    a.say(cap(1, 'Glukoz, glikolizle <b>2 pirüvata</b> ayrılır; <b>2 ATP</b> kazanılır ve <b>NADH</b> oluşur.'));
    const g = a.tok('Glukoz', 'glu', 110, 110); await a.appear(g);
    await a.to(g, 320, 110, 1000); a.pop(320, 70, '+2 ATP', 'atp', 1500);
    const n = a.tok('NAD⁺', 'nad', 315, 270); await a.appear(n);
    await a.along(n, 'M330,250 A230,62 0 0,1 760,250', 1700); n.label('NADH').color('nadh');
    await a.to(g, 545, 110, 1000); g.label('2 Pirüvat').color('pyr');
    await a.wait(600);
    a.say(cap(2, 'Pirüvat, NADH’deki hidrojeni alarak <b>laktik aside</b> dönüşür.'));
    await a.to(n, 690, 150, 900);
    await a.to(g, 780, 110, 900); g.label('2 Laktik asit').color('lak');
    a.say(cap(3, 'NADH, <b>NAD⁺</b>’ya dönüşür ve glikolize geri döner. Böylece glikoliz <b>devam edebilir</b>.'));
    n.label('NAD⁺').color('nad'); await a.to(n, 775, 290, 600);
    await a.along(n, 'M760,290 A230,62 0 0,1 330,290', 1700);
    await a.wait(500);
    a.say(cap(4, 'Laktik asit fermantasyonu günlük hayatta:'));
    await a.seq(['#ex0', '#ex1', '#ex2', '#ex3'], 300);
    a.say(cap('✓', 'Laktik asit fermantasyonu: <b>2 ATP</b>, <b>CO₂ çıkmaz</b>, enerjinin çoğu laktik asitte kalır.'));
  },
};

/* ---------- Sahne 3: Etil alkol ---------- */
const s3 = {
  title: 'Etil alkol fermantasyonu',
  text: `<p><b>Glukoz → 2 Pirüvat → 2 Etil alkol + 2 CO₂</b> · Net <b>2 ATP</b></p>
  <p>Pirüvattan önce <b>CO₂ ayrılır</b>, sonra NADH’den hidrojen alınarak <b>etil alkol</b> oluşur. NAD⁺ geri kazanılır.</p>
  <div class="key"><b>Nerede görülür?</b><br>🍞 <b>Ekmek hamurunun kabarması:</b> Maya (bir mantar) CO₂ çıkarır.<br>🎈 Şekerli suya maya eklenirse çıkan CO₂ balonu şişirir.</div>`,
  svg: chainSvg('2 Etil alkol', '#a855f7', true) + `
  <g transform="translate(160,395)">
    <path d="M0,40 L0,110 Q0,120 10,120 L70,120 Q80,120 80,110 L80,40 Q80,20 60,15 L60,0 L20,0 L20,15 Q0,20 0,40 Z" fill="#e0f2fe" stroke="#64748b" stroke-width="3"/>
    <rect x="4" y="60" width="72" height="56" rx="6" fill="#fde68a" opacity=".8"/>
    <ellipse id="bal" cx="40" cy="-14" rx="16" ry="16" fill="#f43f5e"/>
    <text x="110" y="60" class="lbl b">Maya + şekerli su</text><text x="110" y="84" class="sm">çıkan CO₂ balonu şişirir</text>
  </g>
  <g transform="translate(560,385)">
    <rect x="0" y="80" width="200" height="20" rx="6" fill="#a16207"/>
    <rect id="dough" x="20" y="40" width="160" height="40" rx="20" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>
    <text x="100" y="125" class="sm c b">🍞 Hamur kabarır</text>
  </g>`,
  async play(a) {
    const bal = a.q('#bal'), dough = a.q('#dough');
    let size = 0;
    const grow = () => { size = Math.min(1, size + .17); bal.setAttribute('rx', 16 + 22 * size); bal.setAttribute('ry', 16 + 26 * size); bal.setAttribute('cy', -14 - 26 * size); dough.setAttribute('y', 40 - 30 * size); dough.setAttribute('height', 40 + 30 * size); };
    for (let r = 0; r < 3; r++) {
      const f = r === 0;
      if (f) a.say(cap(1, 'Maya hücresi glukozu glikolizle <b>2 pirüvata</b> ayırır; <b>2 ATP</b> kazanılır.'));
      const g = a.tok('Glukoz', 'glu', 110, 110); await a.appear(g);
      await a.to(g, 320, 110, f ? 1000 : 600); a.pop(320, 70, '+2 ATP', 'atp', 1400);
      const n = a.tok('NAD⁺', 'nad', 315, 270); a.along(n, 'M330,250 A230,62 0 0,1 760,250', 1600).then(() => n.label('NADH').color('nadh'));
      await a.to(g, 545, 110, f ? 1000 : 600); g.label('2 Pirüvat').color('pyr');
      if (f) a.say(cap(2, 'Pirüvattan <b>CO₂ ayrılır</b>.'));
      await a.to(g, 650, 110, 700);
      const c = a.tok('CO₂', 'co2', 650, 100); a.to(c, 650, 30, 900).then(() => { c.pos(175, 395); return a.to(c, 200, 380, 500); }).then(() => { c.remove(); grow(); });
      await a.wait(900);
      if (f) a.say(cap(3, 'NADH’den hidrojen alınarak <b>etil alkol</b> oluşur; <b>NAD⁺</b> geri kazanılır.'));
      await a.to(n, 690, 150, 600);
      await a.to(g, 780, 110, 700); g.label('2 Etil alkol').color('alk');
      n.label('NAD⁺').color('nad'); await a.to(n, 775, 290, 400); await a.along(n, 'M760,290 A230,62 0 0,1 330,290', f ? 1600 : 1000);
      n.remove(); await a.fade(g);
      if (f) a.say(cap(4, 'Çıkan <b>CO₂</b> balonu şişirir ve hamuru kabartır.'));
    }
    a.say(cap('✓', 'Etil alkol fermantasyonu: <b>2 ATP</b>, ürünler <b>etil alkol + CO₂</b>.'));
  },
};

/* ---------- Sahne 4: Karşılaştırma ---------- */
const s4 = {
  title: 'Karşılaştırma',
  text: `<p>Fermantasyonda glukozun enerjisinin büyük kısmı <b>ürünlerde (laktik asit, etil alkol) kalır</b>. Bu yüzden oksijenli solunumdan çok daha az ATP elde edilir.</p>
  <div class="key">Ortak noktalar: Üçü de <b>glikoliz</b> ile başlar ve glikolizde <b>2 ATP</b> kazanılır.</div>`,
  html: `<div class="fadein"><table class="cmp"><thead><tr><th></th><th>Oksijenli solunum</th><th>Laktik asit fermantasyonu</th><th>Etil alkol fermantasyonu</th></tr></thead><tbody>
  <tr><th>O₂</th><td class="yes">Kullanılır</td><td class="no">Kullanılmaz</td><td class="no">Kullanılmaz</td></tr>
  <tr><th>Gerçekleştiği yer</th><td>Sitoplazma + mitokondri</td><td>Sitoplazma</td><td>Sitoplazma</td></tr>
  <tr><th>Son ürünler</th><td>CO₂ + H₂O</td><td>Laktik asit</td><td>Etil alkol + CO₂</td></tr>
  <tr><th>CO₂ çıkışı</th><td class="yes">Var</td><td class="no">Yok</td><td class="yes">Var</td></tr>
  <tr><th>Net ATP</th><td><b>~32</b></td><td><b>2</b></td><td><b>2</b></td></tr>
  <tr><th>Enerji</th><td>Glukoz tamamen parçalanır</td><td>Enerjinin çoğu laktik asitte kalır</td><td>Enerjinin çoğu etil alkolde kalır</td></tr>
  <tr><th>Örnekler</th><td>Hayvan, bitki, birçok mikroorganizma</td><td>Laktik asit bakterileri, yorgun kas hücresi</td><td>Maya mantarı, bazı bakteriler</td></tr>
  <tr><th>Günlük hayat</th><td>Nefes alıp vermemiz</td><td>Yoğurt, peynir, turşu, ayran</td><td>Ekmek, (alkollü içecekler)</td></tr>
  </tbody></table></div>`,
};

App.add({
  id: 9, code: 'BİY.10.1.9', color: '#b45309', icon: '🍞',
  title: 'Fermantasyon', short: 'Fermantasyon',
  summary: 'Oksijen yokken glukozdan enerji elde edilmesi: laktik asit ve etil alkol fermantasyonu ve günlük hayattaki örnekleri.',
  scenes: [s1, s2, s3, s4],
  quiz: [
    { q: 'Fermantasyon hücrenin neresinde gerçekleşir?', o: ['Mitokondri', 'Sitoplazma', 'Kloroplast', 'Çekirdek'], a: 1, w: 'Fermantasyon sitoplazmada, O₂ kullanılmadan gerçekleşir.' },
    { q: 'Fermantasyonda 1 glukozdan net kaç ATP elde edilir?', o: ['2', '4', '32', '38'], a: 0, w: 'ATP sadece glikolizde üretilir: net 2 ATP.' },
    { q: 'Ekmek hamurunun kabarmasına ne neden olur?', o: ['Laktik asit', 'O₂', 'Maya mantarının çıkardığı CO₂', 'Su buharı'], a: 2, w: 'Etil alkol fermantasyonunda çıkan CO₂ hamuru kabartır.' },
    { q: 'Fermantasyonda pirüvatın laktik aside dönüşmesinin hücreye yararı nedir?', o: ['Çok ATP üretmek', 'NAD⁺’nın geri kazanılması', 'O₂ üretmek', 'CO₂ depolamak'], a: 1, w: 'NAD⁺ geri kazanılınca glikoliz devam eder ve ATP üretimi sürer.' },
  ],
});
})();
