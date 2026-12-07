(() => {
/* ============ 7. Hücresel Solunum ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;

/* ---------- Sahne 1: Genel bakış ---------- */
const s1 = {
  title: 'Genel bakış',
  text: `<p>Hücresel solunum, besinlerdeki (glukoz) enerjinin <b>ATP</b>’ye aktarılmasıdır. Birbirini izleyen <b>4 basamaktan</b> oluşur.</p>
  <ul><li><b>Glikoliz</b> → sitoplazma</li><li><b>Pirüvat oksidasyonu</b> → mitokondri matriksi</li><li><b>Krebs döngüsü</b> → mitokondri matriksi</li><li><b>ETS ve ATP sentezi</b> → mitokondri iç zarı</li></ul>
  <div class="key">C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~32 ATP</div>`,
  svg: `
  <rect x="10" y="40" width="880" height="380" rx="28" fill="#fff7e6" stroke="#f5c77e" stroke-width="3"/>
  <text x="34" y="74" class="lbl b" fill="#b45309" style="fill:#b45309;letter-spacing:2px">SİTOPLAZMA</text>
  <rect x="262" y="88" width="618" height="316" rx="110" fill="#ffe1cf" stroke="#ea580c" stroke-width="5"/>
  <rect x="284" y="110" width="574" height="272" rx="90" fill="#fff5ee" stroke="#e11d48" stroke-width="4"/>
  <text x="571" y="102" class="xs c b" style="fill:#c2410c;letter-spacing:2px">MİTOKONDRİ</text>

  <g id="bG"><rect x="40" y="190" width="190" height="90" rx="16" class="box" filter="url(#sh)"/>
    <text x="135" y="232" class="lbl c b">Glikoliz</text><text x="135" y="258" class="sm c">sitoplazma</text></g>
  <g id="bP"><rect x="305" y="190" width="160" height="90" rx="16" class="box" filter="url(#sh)"/>
    <text x="385" y="224" class="lbl c b">Pirüvat</text><text x="385" y="244" class="lbl c b">oksidasyonu</text><text x="385" y="266" class="sm c">matriks</text></g>
  <g id="bK"><rect x="490" y="190" width="160" height="90" rx="16" class="box" filter="url(#sh)"/>
    <text x="570" y="232" class="lbl c b">Krebs döngüsü</text><text x="570" y="258" class="sm c">matriks</text></g>
  <g id="bE"><rect x="675" y="190" width="160" height="90" rx="16" class="box" filter="url(#sh)"/>
    <text x="755" y="224" class="lbl c b">ETS ve</text><text x="755" y="244" class="lbl c b">ATP sentezi</text><text x="755" y="266" class="sm c">iç zar</text></g>
  <path d="M232,235 L300,235" class="arr"/><path d="M467,235 L485,235" class="arr"/><path d="M652,235 L670,235" class="arr"/>

  <g class="h" id="aG"><rect x="95" y="300" width="80" height="34" rx="17" fill="#facc15"/><text x="135" y="323" class="lbl c b" style="fill:#422006">2 ATP</text></g>
  <g class="h" id="aP"><rect x="345" y="300" width="80" height="34" rx="17" fill="#e2e8f0"/><text x="385" y="323" class="lbl c b" style="fill:#475569">0 ATP</text></g>
  <g class="h" id="aK"><rect x="530" y="300" width="80" height="34" rx="17" fill="#facc15"/><text x="570" y="323" class="lbl c b" style="fill:#422006">2 ATP</text></g>
  <g class="h" id="aE"><rect x="705" y="300" width="100" height="34" rx="17" fill="#facc15"/><text x="755" y="323" class="lbl c b" style="fill:#422006">~28 ATP</text></g>

  <g class="h" id="total"><rect x="300" y="440" width="300" height="60" rx="30" fill="#0f172a"/>
    <text x="450" y="479" class="ttl c" style="fill:#fff">Toplam ≈ <tspan id="tot" style="fill:#facc15">0</tspan> ATP</text></g>`,
  async play(a) {
    const t = a.tok('Glukoz', 'glu', 135, 150, { fs: 15 });
    await a.appear(t);
    const steps = [
      ['#bG', '#aG', 135, 'Glukoz, sitoplazmada 2 pirüvata parçalanır.', '2 Pirüvat', 'pyr', 2],
      ['#bP', '#aP', 385, 'Pirüvat mitokondriye girer ve Asetil-KoA’ya dönüşür.', '2 Asetil-KoA', 'ac', 2],
      ['#bK', '#aK', 570, 'Asetil-KoA Krebs döngüsünde parçalanır; NADH ve FADH₂ toplanır.', 'NADH · FADH₂', 'nadh', 4],
      ['#bE', '#aE', 755, 'NADH ve FADH₂ iç zarda ETS’ye elektron verir; ATP’nin çoğu burada üretilir.', 'ATP', 'atp', 32],
    ];
    let total = 0;
    for (let i = 0; i < steps.length; i++) {
      const [b, chip, x, msg, lab, col, tot] = steps[i];
      a.say(cap(i + 1, msg));
      await a.to(t, x, 150, i ? 1100 : 400);
      a.glowOn(b);
      await a.wait(500);
      t.label(lab).color(col);
      await a.show(chip, 450);
      a.count('#tot', total, tot, 700); total = tot;
      await a.wait(1500);
      a.glowOn(b, false);
    }
    await a.show('#total', 500);
    a.count('#tot', 0, 32, 1400);
    a.say(cap('✓', 'Bir glukozdan yaklaşık <b>32 ATP</b> elde edilir. Şimdi her basamağı yakından inceleyelim →'));
  },
};

/* ---------- Sahne 2: Glikoliz ---------- */
const s2 = {
  title: 'Glikoliz',
  text: `<p><b>Yer:</b> Sitoplazma · <b>O₂:</b> gerekmez</p>
  <ul><li>Glukoz (6 karbonlu) önce <b>2 ATP</b> harcanarak aktifleştirilir.</li>
  <li>İkiye bölünür: iki adet <b>3 karbonlu</b> molekül.</li>
  <li>Bunlar <b>pirüvata</b> dönüşürken <b>4 ATP</b> ve <b>2 NADH</b> üretilir.</li></ul>
  <div class="key"><b>Net kazanç:</b> 4 − 2 = <b>2 ATP</b> + 2 NADH + 2 Pirüvat</div>
  <p>Şemadaki her siyah top bir <b>karbon (C)</b> atomudur.</p>`,
  svg: `
  <rect x="0" y="0" width="900" height="520" fill="#fffaf0"/>
  <line x1="250" y1="70" x2="250" y2="420" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 6"/>
  <line x1="460" y1="70" x2="460" y2="420" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 6"/>
  <text x="130" y="60" class="lbl c b" style="fill:#dc2626">① Yatırım</text>
  <text x="355" y="60" class="lbl c b" style="fill:#7c3aed">② Bölünme</text>
  <text x="680" y="60" class="lbl c b" style="fill:#15803d">③ Kazanç</text>
  <text id="gluLbl" x="130" y="345" class="lbl c">Glukoz (6C)</text>
  <text id="pyrLbl1" x="790" y="225" class="lbl c b h" style="fill:#c2410c">Pirüvat (3C)</text>
  <text id="pyrLbl2" x="790" y="385" class="lbl c b h" style="fill:#c2410c">Pirüvat (3C)</text>
  <g id="ledger" class="h">
    <rect x="90" y="440" width="720" height="56" rx="14" fill="#0f172a"/>
    <text x="450" y="475" class="lbl c" style="fill:#fff">Harcanan <tspan style="fill:#fca5a5;font-weight:800">2 ATP</tspan>  ·  Üretilen <tspan style="fill:#fde047;font-weight:800">4 ATP</tspan> + <tspan style="fill:#c4b5fd;font-weight:800">2 NADH</tspan>  ·  Net: <tspan style="fill:#facc15;font-weight:800">2 ATP</tspan></text>
  </g>`,
  async play(a) {
    const C = [];
    for (let k = 0; k < 6; k++) {
      const ang = (k * 60 - 90) * Math.PI / 180;
      C.push(a.tok('C', 'c', 130 + 38 * Math.cos(ang), 270 + 38 * Math.sin(ang), { r: 15 }));
    }
    a.say(cap(1, 'Glukoz 6 karbonlu bir moleküldür.'));
    await a.wait(1400);
    a.say(cap(2, 'Glukozu aktifleştirmek için <b>2 ATP harcanır</b> (ATP → ADP).'));
    for (const [x, y] of [[60, 130], [200, 130]]) {
      const t = a.tok('ATP', 'atp', x, y - 40);
      await a.appear(t);
      await a.to(t, x < 130 ? 100 : 160, 220, 800);
      t.label('ADP').color('adp');
      a.pop(t.x, t.y - 10, '−1 ATP', '#fecaca', 1400);
      await a.fade(t, 500);
    }
    C.forEach(c => c.color('#ea580c'));
    a.text('#gluLbl', 'Aktif glukoz (6C)');
    await a.wait(700);
    a.say(cap(3, '6 karbonlu molekül <b>ikiye bölünür</b>: iki adet 3 karbonlu molekül oluşur.'));
    a.hide('#gluLbl');
    await Promise.all(C.map((c, k) => a.to(c, 320 + (k % 3) * 34, k < 3 ? 190 : 350, 1200)));
    await a.wait(600);
    a.say(cap(4, 'Her 3C molekül pirüvata dönüşürken <b>2 ATP</b> ve <b>1 NADH</b> üretir.'));
    const half = (grp, y) => (async () => {
      await Promise.all(grp.map((c, k) => a.to(c, 756 + k * 34, y, 2200)));
    })();
    const p1 = half(C.slice(0, 3), 190), p2 = half(C.slice(3), 350);
    for (const y of [190, 350]) { a.pop(560, y - 30, '+1 NADH', 'nadh', 1800); }
    await a.wait(700);
    for (const y of [190, 350]) { a.pop(620, y - 30, '+1 ATP', 'atp', 1800); }
    await a.wait(500);
    for (const y of [190, 350]) { a.pop(680, y - 30, '+1 ATP', 'atp', 1800); }
    await Promise.all([p1, p2]);
    C.forEach(c => c.color('pyr'));
    await a.show(['#pyrLbl1', '#pyrLbl2'].map(s => a.q(s)), 500);
    await a.show('#ledger', 500);
    a.say(cap('✓', 'Sonuç: 1 glukoz → <b>2 pirüvat</b>, net <b>2 ATP</b> ve <b>2 NADH</b>. Pirüvatlar mitokondriye gider.'));
  },
};

/* ---------- Sahne 3: Pirüvat oksidasyonu ---------- */
const s3 = {
  title: 'Pirüvat oksidasyonu',
  text: `<p><b>Yer:</b> Mitokondri matriksi</p>
  <ul><li>Pirüvat mitokondrinin <b>dış ve iç zarını</b> geçer.</li>
  <li>Bir karbonu <b>CO₂</b> olarak ayrılır.</li>
  <li>Kalan 2 karbonlu grup <b>Koenzim-A</b>’ya bağlanır → <b>Asetil-KoA</b>.</li>
  <li>Bu sırada NAD⁺ → <b>NADH</b> olur.</li></ul>
  <div class="key">1 glukozdan 2 pirüvat geldiği için: <b>2 Asetil-KoA, 2 CO₂, 2 NADH</b>. ATP üretilmez.</div>`,
  svg: `
  <rect x="0" y="0" width="300" height="520" fill="#fff7e6"/>
  <rect x="300" y="0" width="22" height="520" fill="#ea580c"/><rect x="306" y="0" width="10" height="520" fill="#fdba74"/>
  <rect x="322" y="0" width="52" height="520" fill="#ffe1cf"/>
  <rect x="374" y="0" width="22" height="520" fill="#e11d48"/><rect x="380" y="0" width="10" height="520" fill="#fda4af"/>
  <rect x="396" y="0" width="504" height="520" fill="#fff5ee"/>
  <text x="150" y="40" class="lbl c b" style="fill:#b45309">SİTOPLAZMA</text>
  <text x="648" y="40" class="lbl c b" style="fill:#be123c">MATRİKS</text>
  <text x="311" y="500" class="xs c b" transform="rotate(-90 311 500)" style="fill:#fff">DIŞ ZAR</text>
  <text x="385" y="500" class="xs c b" transform="rotate(-90 385 500)" style="fill:#fff">İÇ ZAR</text>
  <text id="pyrL" x="120" y="310" class="lbl c">Pirüvat (3C)</text>
  <text id="acL" x="700" y="315" class="lbl c b h" style="fill:#dc2626">Asetil-KoA (2C)</text>
  <g id="ledger" class="h"><rect x="420" y="420" width="460" height="70" rx="14" fill="#0f172a"/>
  <text x="650" y="450" class="sm c" style="fill:#cbd5e1">1 glukoz için bu olay 2 kez olur:</text>
  <text x="650" y="476" class="lbl c" style="fill:#fff"><tspan style="fill:#fca5a5;font-weight:800">2 Asetil-KoA</tspan> · <tspan style="font-weight:800">2 CO₂</tspan> · <tspan style="fill:#c4b5fd;font-weight:800">2 NADH</tspan></text></g>`,
  async play(a) {
    const C = [0, 1, 2].map(k => a.tok('C', 'pyr', 86 + k * 34, 270, { r: 15 }));
    a.say(cap(1, 'Glikolizden gelen <b>pirüvat</b> (3 karbon) sitoplazmadadır.'));
    await a.wait(1200);
    a.hide('#pyrL');
    a.say(cap(2, 'Pirüvat mitokondrinin <b>dış zarını</b> ve <b>iç zarını</b> geçerek matrikse girer.'));
    await Promise.all(C.map((c, k) => a.to(c, 470 + k * 34, 270, 2000)));
    a.say(cap(3, 'Bir karbon <b>CO₂</b> olarak ayrılır ve hücreden atılır.'));
    const last = C[2];
    await a.to(last, 560, 200, 700);
    last.remove();
    const co2 = a.tok('CO₂', 'co2', 560, 200);
    await a.to(co2, 560, 70, 1200);
    a.fade(co2, 500);
    a.say(cap(4, 'NAD⁺ elektron ve hidrojen alarak <b>NADH</b>’ye dönüşür.'));
    const n = a.tok('NAD⁺', 'nad', 470, 400);
    await a.appear(n);
    await a.to(n, 500, 330, 700);
    n.label('NADH').color('nadh');
    a.flash(n.g);
    await a.wait(900);
    a.say(cap(5, 'Kalan 2 karbonlu grup <b>Koenzim-A</b> ile birleşir → <b>Asetil-KoA</b>.'));
    const koa = a.tok('KoA', 'gen', 820, 400);
    await a.appear(koa);
    await Promise.all([a.to(koa, 650, 270, 1000), a.to(C[0], 690, 270, 1000), a.to(C[1], 724, 270, 1000)]);
    C[0].color('ac'); C[1].color('ac'); koa.color('ac');
    await a.show('#acL', 500);
    await a.show('#ledger', 500);
    a.say(cap('✓', 'Asetil-KoA artık <b>Krebs döngüsüne</b> girmeye hazır.'));
  },
};

/* ---------- Sahne 4: Krebs döngüsü ---------- */
const CX = 390, CY = 270, R = 150;
const P = deg => [CX + R * Math.cos(deg * Math.PI / 180), CY + R * Math.sin(deg * Math.PI / 180)];
const Q = (deg, rr) => [CX + rr * Math.cos(deg * Math.PI / 180), CY + rr * Math.sin(deg * Math.PI / 180)];
const station = (deg, txt, id) => { const [x, y] = P(deg); return `<circle cx="${x}" cy="${y}" r="8" fill="#ea580c"/>`; };
const s4 = {
  title: 'Krebs döngüsü',
  text: `<p><b>Yer:</b> Mitokondri matriksi</p>
  <ul><li>Asetil-KoA (2C), <b>oksaloasetat</b> (4C) ile birleşir → <b>sitrat</b> (6C).</li>
  <li>Sitrat adım adım <b>2 CO₂</b> kaybeder ve yeniden oksaloasetat olur. Bu yüzden bir <b>döngüdür</b>.</li>
  <li>Her turda: <b>3 NADH, 1 FADH₂, 1 ATP, 2 CO₂</b></li></ul>
  <div class="key">1 glukoz için döngü <b>2 tur</b> döner → <b>6 NADH, 2 FADH₂, 2 ATP, 4 CO₂</b></div>`,
  svg: `
  <rect x="0" y="0" width="900" height="520" fill="#fff5ee"/>
  <text x="20" y="34" class="lbl b" style="fill:#be123c">MATRİKS</text>
  <circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#fed7aa" stroke-width="18"/>
  <circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#fb923c" stroke-width="4" stroke-dasharray="14 12" class="live"/>
  ${station(-90)}${station(0)}${station(90)}${station(180)}
  <text x="${CX}" y="${CY - R - 18}" class="lbl c b">Sitrat (6C)</text>
  <text x="${CX + R + 16}" y="${CY + 6}" class="lbl b">5C</text>
  <text x="${CX}" y="${CY + R + 32}" class="lbl c b">4C</text>
  <text x="${CX - R - 16}" y="${CY - 2}" class="lbl r b">Oksaloasetat</text><text x="${CX - R - 16}" y="${CY + 18}" class="sm r">(4C)</text>
  <text x="${CX}" y="${CY - 6}" class="ttl c" style="fill:#c2410c">Krebs</text>
  <text x="${CX}" y="${CY + 20}" class="ttl c" style="fill:#c2410c">döngüsü</text>
  <text id="turn" x="${CX}" y="${CY + 48}" class="sm c b">Tur 1 / 2</text>
  <path d="M70,70 Q190,70 ${P(-135)[0]},${P(-135)[1]}" class="arr live"/>
  <text x="60" y="58" class="sm b" style="fill:#dc2626">Asetil-KoA girer</text>
  <g transform="translate(680,90)">
    <rect width="200" height="260" rx="16" fill="#fff" stroke="#e2e8f0" stroke-width="2" filter="url(#sh)"/>
    <text x="100" y="32" class="lbl c b">Toplanan</text>
    <rect x="20" y="52" width="90" height="30" rx="15" fill="#8b5cf6"/><text x="65" y="73" class="sm c b wh">NADH</text><text id="nN" x="160" y="74" class="ttl c">0</text>
    <rect x="20" y="98" width="90" height="30" rx="15" fill="#06b6d4"/><text x="65" y="119" class="sm c b wh">FADH₂</text><text id="nF" x="160" y="120" class="ttl c">0</text>
    <rect x="20" y="144" width="90" height="30" rx="15" fill="#facc15"/><text x="65" y="165" class="sm c b" style="fill:#422006">ATP</text><text id="nA" x="160" y="166" class="ttl c">0</text>
    <rect x="20" y="190" width="90" height="30" rx="15" fill="#64748b"/><text x="65" y="211" class="sm c b wh">CO₂</text><text id="nC" x="160" y="212" class="ttl c">0</text>
  </g>`,
  async play(a) {
    const cnt = { nN: 0, nF: 0, nA: 0, nC: 0 };
    const add = (id) => { cnt[id]++; a.text('#' + id, cnt[id]); a.flash('#' + id); };
    const ring = `M${P(-135)[0]},${P(-135)[1]} A${R},${R} 0 0,1 ${P(45)[0]},${P(45)[1]} A${R},${R} 0 0,1 ${P(-135)[0]},${P(-135)[1]}`;
    const out = (deg, lab, col, id) => { const [x, y] = Q(deg, R + 52); a.pop(x, y, lab, col, 2000, { dy: -30 }); add(id); };
    for (let turn = 1; turn <= 2; turn++) {
      a.text('#turn', `Tur ${turn} / 2`);
      a.say(cap(1, `<b>Tur ${turn}:</b> Asetil-KoA (2C) döngüye girer ve oksaloasetat (4C) ile birleşir.`));
      const t = a.tok('Asetil-KoA', 'ac', 70, 70);
      await a.appear(t);
      await a.along(t, `M70,70 Q190,70 ${P(-135)[0]},${P(-135)[1]}`, 1400);
      t.label('Sitrat 6C').color('#c2410c');
      const ev = [
        [.13, () => a.say(cap(2, '2C + 4C → <b>Sitrat (6C)</b> oluşur.'))],
        [.36, () => { t.label('5C'); a.say(cap(3, 'Bir karbon <b>CO₂</b> olarak ayrılır; <b>NADH</b> oluşur.')); out(-25, 'CO₂', 'co2', 'nC'); }],
        [.40, () => out(15, '+NADH', 'nadh', 'nN')],
        [.60, () => { t.label('4C'); a.say(cap(4, 'Bir karbon daha <b>CO₂</b> olur; <b>NADH</b> ve <b>ATP</b> oluşur.')); out(65, 'CO₂', 'co2', 'nC'); }],
        [.64, () => out(95, '+NADH', 'nadh', 'nN')],
        [.68, () => out(125, '+ATP', 'atp', 'nA')],
        [.80, () => { a.say(cap(5, '4C molekül yeniden düzenlenir; <b>FADH₂</b> ve bir <b>NADH</b> daha oluşur.')); out(160, '+FADH₂', 'fadh', 'nF'); }],
        [.90, () => out(200, '+NADH', 'nadh', 'nN')],
        [.97, () => t.label('Oksaloasetat')],
      ];
      await a.along(t, ring, 9000, { ease: a.E.lin, on: k => { while (ev.length && k >= ev[0][0]) ev.shift()[1](); } });
      await a.fade(t, 400);
      if (turn === 1) { a.say(cap('↻', 'Oksaloasetat yeniden oluştu. İkinci Asetil-KoA için döngü <b>bir kez daha</b> döner.')); await a.wait(1600); }
    }
    a.text('#turn', 'Tamamlandı ✓');
    a.say(cap('✓', '2 turda: <b>6 NADH, 2 FADH₂, 2 ATP, 4 CO₂</b>. NADH ve FADH₂ enerjiyi ETS’ye taşır.'));
  },
};

/* ---------- Sahne 5: ETS ve ATP sentezi ---------- */
const PX = { I: 170, III: 340, IV: 510, S: 740 };
const s5 = {
  title: 'ETS ve ATP sentezi',
  text: `<p><b>Yer:</b> Mitokondri iç zarı (kristalar) · <b>O₂ gerekir</b></p>
  <ol style="padding-left:20px;margin:0 0 10px"><li><b>NADH</b> elektronlarını (e⁻) zardaki proteinlere verir.</li>
  <li>Elektronlar proteinler arasında ilerlerken <b>H⁺</b> iyonları zarlar arası boşluğa <b>pompalanır</b>.</li>
  <li>Zincirin sonunda elektronları <b>O₂</b> alır ve <b>su (H₂O)</b> oluşur.</li>
  <li>Biriken H⁺ iyonları <b>ATP sentaz</b>dan geri akar; enzim döner ve <b>ATP</b> üretir.</li></ol>
  <div class="key"><b>Oksijen neden önemli?</b> Son elektron alıcısıdır. O₂ yoksa zincir durur ve ATP üretimi büyük ölçüde biter.</div>
  <p style="font-size:.88rem;color:#64748b">FADH₂ elektronlarını zincire biraz daha ileriden (Kompleks II) verir, bu yüzden daha az ATP sağlar.</p>`,
  svg: `
  <rect x="0" y="0" width="900" height="250" fill="#fff5ee"/>
  <rect x="0" y="310" width="900" height="210" fill="#ffe1cf"/>
  <rect x="0" y="250" width="900" height="60" fill="#fda4af"/>
  <rect x="0" y="250" width="900" height="10" fill="#e11d48"/><rect x="0" y="300" width="900" height="10" fill="#e11d48"/>
  <text x="20" y="34" class="lbl b" style="fill:#be123c">MATRİKS</text>
  <text x="20" y="505" class="lbl b" style="fill:#c2410c">ZARLAR ARASI BOŞLUK</text>
  <text x="890" y="285" class="xs r b" style="fill:#881337">İÇ ZAR</text>
  <path d="M${PX.I},280 L${PX.IV},280" stroke="#facc15" stroke-width="4" stroke-dasharray="4 6" fill="none"/>
  ${['I', 'III', 'IV'].map((k, i) => `<g data-tip="<b>Kompleks ${k}</b><br>${k === 'IV' ? 'Elektronları O₂’ye verir, su oluşur.' : 'Elektron geçerken H⁺ pompalar.'}">
    <rect x="${PX[k] - 36}" y="220" width="72" height="120" rx="20" fill="${['#7c3aed', '#2563eb', '#059669'][i]}" filter="url(#sh)"/>
    <text x="${PX[k]}" y="288" class="ttl c wh">${k}</text></g>`).join('')}
  <g data-tip="<b>ATP sentaz</b><br>H⁺ akışıyla döner, ADP + Pᵢ’den ATP yapar.">
    <rect x="${PX.S - 30}" y="250" width="60" height="70" rx="10" fill="#a16207"/>
    <rect x="${PX.S - 8}" y="200" width="16" height="52" fill="#ca8a04"/>
    <g class="spin-off" id="rotor">${[0, 1, 2, 3, 4, 5].map(i => { const r = i * Math.PI / 3; return `<circle cx="${PX.S + 22 * Math.cos(r)}" cy="${170 + 22 * Math.sin(r)}" r="14" fill="${i % 2 ? '#eab308' : '#f59e0b'}" stroke="#a16207" stroke-width="2"/>`; }).join('')}<circle cx="${PX.S}" cy="170" r="8" fill="#78350f"/></g>
  </g>
  <text x="${PX.S}" y="122" class="sm c b">ATP sentaz</text>
  <g transform="translate(690,370)"><rect width="190" height="70" rx="14" fill="#fff" stroke="#e2e8f0" stroke-width="2"/>
    <text x="95" y="28" class="sm c">Bu animasyonda ATP</text><text id="atpN" x="95" y="58" class="ttl c" style="fill:#a16207">0</text></g>`,
  async play(a) {
    const rot = a.q('#rotor');
    let ang = 0, spinning = false;
    a.loop(d => { if (spinning) { ang += d * 0.4; rot.setAttribute('transform', `rotate(${ang} ${PX.S} 170)`); } });
    const Hs = [];
    let atp = 0;
    for (let cyc = 1; cyc <= 3; cyc++) {
      const first = cyc === 1;
      if (first) a.say(cap(1, '<b>NADH</b> elektronlarını Kompleks I’e verir.'));
      const n = a.tok('NADH', 'nadh', 60, 110);
      await a.appear(n);
      await a.to(n, PX.I, 195, first ? 1200 : 700);
      n.label('NAD⁺').color('nad');
      a.to(n, PX.I - 70, 120, 900).then(() => a.fade(n, 300));
      if (first) a.say(cap(2, 'Elektronlar (e⁻) proteinler boyunca ilerler; her proteinde <b>H⁺ aşağıya pompalanır</b>.'));
      const e = a.tok('e⁻', 'e', PX.I, 280, { r: 11, glow: true });
      for (const k of ['I', 'III', 'IV']) {
        await a.to(e, PX[k], 280, k === 'I' ? 200 : (first ? 1000 : 600), a.E.lin);
        const h = a.tok('H⁺', 'h', PX[k] + 20, 200, { r: 12 });
        Hs.push(h);
        a.to(h, PX[k] + 20 + (Math.random() * 40 - 20), 360 + Math.random() * 100, 900);
      }
      if (first) a.say(cap(3, 'Zincirin sonunda elektronları <b>O₂</b> alır ve <b>su</b> oluşur. (O₂ = son elektron alıcısı)'));
      const o = a.tok('O₂', 'o2', PX.IV, 60);
      await a.appear(o);
      await a.to(o, PX.IV, 190, first ? 1000 : 600);
      e.remove(); o.label('H₂O').color('h2o');
      await a.to(o, PX.IV + 60, 120, 800);
      a.fade(o, 400);
      if (first) { a.say(cap(4, 'Zarlar arası boşlukta H⁺ birikir. H⁺ iyonları <b>ATP sentaz</b>dan geri akar → enzim döner → <b>ATP</b>!')); await a.wait(800); }
      spinning = true;
      const batch = Hs.splice(0, 3);
      for (const h of batch) {
        await a.to(h, PX.S, 330, 700);
        await a.to(h, PX.S, 160, 500, a.E.lin);
        h.remove();
        atp++; a.text('#atpN', atp); a.flash('#atpN');
        a.pop(PX.S + 70, 160, '+ATP', 'atp', 1500);
      }
      spinning = false;
    }
    a.say(cap('✓', 'Bu döngü tüm NADH ve FADH₂’ler için tekrarlanır → toplam <b>~28 ATP</b>. ATP’nin büyük kısmı burada üretilir.'));
  },
};

/* ---------- Sahne 6: Özet ---------- */
const rows = [
  ['Glikoliz', 'Sitoplazma', 2, '#f59e0b'],
  ['Pirüvat oksidasyonu', 'Matriks', 0, '#94a3b8'],
  ['Krebs döngüsü', 'Matriks', 2, '#fb923c'],
  ['ETS + ATP sentaz', 'İç zar', 28, '#e11d48'],
];
const s6 = {
  title: 'ATP hesabı (özet)',
  text: `<p>ATP iki farklı yolla üretilir:</p>
  <ul><li><b>Substrat düzeyinde fosforilasyon:</b> Glikoliz ve Krebs → 4 ATP</li>
  <li><b>Oksidatif fosforilasyon:</b> ETS + ATP sentaz → ~28 ATP</li></ul>
  <div class="key">Toplam ≈ <b>32 ATP</b>. Bazı kitaplarda 36–38 ATP olarak da geçer; güncel hesaplarda 1 NADH ≈ 2,5 ATP, 1 FADH₂ ≈ 1,5 ATP alınır.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text x="450" y="50" class="ttl c">1 glukozdan elde edilen ATP</text>
  ${rows.map((r, i) => `
    <text x="40" y="${118 + i * 80}" class="lbl b">${r[0]}</text>
    <text x="40" y="${140 + i * 80}" class="sm">${r[1]}</text>
    <rect x="250" y="${100 + i * 80}" width="560" height="40" rx="10" fill="#f1f5f9"/>
    <rect id="bar${i}" x="250" y="${100 + i * 80}" width="0" height="40" rx="10" fill="${r[3]}"/>
    <text id="val${i}" x="262" y="${127 + i * 80}" class="lbl b">0</text>`).join('')}
  <g id="sum" class="h"><rect x="250" y="430" width="560" height="56" rx="14" fill="#0f172a"/>
  <text x="530" y="466" class="ttl c" style="fill:#fff">Toplam ≈ <tspan style="fill:#facc15">32 ATP</tspan></text></g>`,
  async play(a) {
    a.say(cap('Σ', 'Basamakların ürettiği ATP miktarlarını karşılaştıralım.'));
    for (let i = 0; i < rows.length; i++) {
      const v = rows[i][2], w = Math.max(4, v / 28 * 540);
      const bar = a.q('#bar' + i), lab = a.q('#val' + i);
      await a.tween(900, p => {
        const k = a.E.out(p);
        bar.setAttribute('width', w * k);
        lab.setAttribute('x', 262 + w * k);
        lab.textContent = Math.round(v * k) + ' ATP';
      });
      await a.wait(300);
    }
    await a.show('#sum', 500);
    a.say(cap('✓', 'ATP’nin yaklaşık <b>%88</b>’i mitokondri <b>iç zarında</b> üretilir. Bu yüzden mitokondri “hücrenin enerji santrali”dir.'));
  },
};

App.add({
  id: 7, code: 'BİY.10.1.7', color: '#9333ea', icon: '🔥',
  title: 'Hücresel Solunum Reaksiyonları', short: 'Hücresel Solunum',
  summary: 'Glukozdaki enerjinin glikoliz, pirüvat oksidasyonu, Krebs döngüsü ve ETS basamaklarıyla ATP’ye dönüştürülmesi.',
  scenes: [s1, s2, s3, s4, s5, s6],
  quiz: [
    { q: 'Glikoliz hücrenin neresinde gerçekleşir?', o: ['Mitokondri matriksi', 'Sitoplazma', 'Mitokondri iç zarı', 'Çekirdek'], a: 1, w: 'Glikoliz sitoplazmada gerçekleşir ve O₂ gerektirmez.' },
    { q: 'ETS’de son elektron alıcısı hangisidir?', o: ['NAD⁺', 'CO₂', 'O₂', 'ATP'], a: 2, w: 'Elektronları en son O₂ alır ve su oluşur.' },
    { q: 'ATP’nin en çok üretildiği basamak hangisidir?', o: ['Glikoliz', 'Krebs döngüsü', 'Pirüvat oksidasyonu', 'ETS ve ATP sentezi'], a: 3, w: 'Yaklaşık 28 ATP, iç zarda ETS ve ATP sentaz ile üretilir.' },
    { q: 'Krebs döngüsünde CO₂’nin açığa çıkmasının nedeni nedir?', o: ['Sitratın karbon kaybetmesi', 'Suyun parçalanması', 'ATP’nin yıkılması', 'Oksijenin bağlanması'], a: 0, w: '6 karbonlu sitrat adım adım iki karbonunu CO₂ olarak kaybeder.' },
  ],
});
})();
