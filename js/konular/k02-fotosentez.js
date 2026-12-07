(() => {
/* ============ 2. Fotosentez Reaksiyonları ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;

/* ---------- Sahne 1: Kloroplast ---------- */
const stack = (x, y, n = 5) => [...Array(n)].map((_, i) => `<rect x="${x - 38}" y="${y - n * 9 + i * 18}" width="76" height="14" rx="7" fill="#22c55e" stroke="#15803d" stroke-width="2"/>`).join('');
const s1 = {
  title: 'Kloroplastın yapısı',
  text: `<p>Fotosentez bitki hücrelerinde <b>kloroplast</b> organelinde gerçekleşir.</p>
  <ul><li><b>Dış zar ve iç zar:</b> Organeli çevreler.</li>
  <li><b>Tilakoit:</b> Para şeklindeki kesecikler. Zarlarında <b>klorofil</b> bulunur → <b>ışığa bağlı tepkimeler</b>.</li>
  <li><b>Granum:</b> Üst üste dizilmiş tilakoitler.</li>
  <li><b>Stroma:</b> İçteki sıvı. <b>Işıktan bağımsız tepkimeler</b> (Calvin döngüsü) burada olur.</li></ul>
  <div class="key">Kloroplastın kendi DNA’sı ve ribozomları vardır.</div>`,
  svg: `
  <rect width="900" height="520" fill="#f7fee7"/>
  <text x="24" y="40" class="sm b" style="fill:#3f6212">🍃 Yaprak → hücre → kloroplast</text>
  <g data-tip="<b>Dış zar</b>"><ellipse cx="450" cy="285" rx="350" ry="185" fill="#bbf7d0" stroke="#166534" stroke-width="6"/></g>
  <g data-tip="<b>Stroma</b><br>Calvin döngüsünün gerçekleştiği sıvı."><ellipse cx="450" cy="285" rx="332" ry="167" fill="#ecfccb" stroke="#16a34a" stroke-width="4"/></g>
  <g stroke="#16a34a" stroke-width="4" fill="none"><path d="M268,280 L382,250 M458,250 L536,290 M612,290 L688,262"/></g>
  <g data-tip="<b>Granum</b><br>Üst üste dizilmiş tilakoitler. Işığa bağlı tepkimeler burada olur.">
    <g id="g1">${stack(230, 285)}</g><g>${stack(420, 250, 6)}</g><g>${stack(574, 295)}</g><g>${stack(720, 262, 4)}</g></g>
  <path d="M640,385 q20,-20 40,0 t40,0" stroke="#0f766e" stroke-width="3" fill="none"/>
  ${[[330, 390], [350, 400], [500, 380], [520, 175], [300, 190], [640, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#65a30d"/>`).join('')}

  <g id="L1" class="h"><line x1="660" y1="140" x2="740" y2="90" stroke="#334155" stroke-width="2"/><text x="745" y="88" class="lbl b">Dış zar</text></g>
  <g id="L2" class="h"><line x1="124" y1="330" x2="70" y2="380" stroke="#334155" stroke-width="2"/><text x="30" y="400" class="lbl b">İç zar</text></g>
  <g id="L3" class="h"><line x1="232" y1="240" x2="190" y2="160" stroke="#334155" stroke-width="2"/><rect x="194" y="240" width="76" height="14" rx="7" fill="none" stroke="#facc15" stroke-width="3"/><text x="120" y="150" class="lbl b">Tilakoit</text></g>
  <g id="L4" class="h"><line x1="458" y1="225" x2="520" y2="110" stroke="#334155" stroke-width="2"/><text x="526" y="108" class="lbl b">Granum (tilakoit yığını)</text></g>
  <g id="L5" class="h"><line x1="470" y1="360" x2="470" y2="490" stroke="#334155" stroke-width="2"/><text x="480" y="495" class="lbl b">Stroma (sıvı kısım)</text></g>
  <g id="L6" class="h"><line x1="700" y1="390" x2="780" y2="470" stroke="#334155" stroke-width="2"/><text x="740" y="495" class="lbl b">DNA</text></g>`,
  async play(a) {
    const msgs = ['<b>Dış zar</b> kloroplastı çevreler.', 'Hemen altında <b>iç zar</b> bulunur.', '<b>Tilakoit</b>: zarında klorofil bulunan kesecik.', 'Tilakoitler üst üste dizilerek <b>granumu</b> oluşturur.', '<b>Stroma</b>: tilakoitlerin arasındaki sıvı.', 'Kloroplastın kendi <b>DNA</b>’sı ve ribozomları vardır.'];
    for (let i = 1; i <= 6; i++) { a.say(cap(i, msgs[i - 1])); await a.show('#L' + i, 450); await a.wait(1300); }
    a.say(cap('✓', 'Tilakoit zarı → <b>ışığa bağlı</b> tepkimeler · Stroma → <b>ışıktan bağımsız</b> tepkimeler'));
  },
};

/* ---------- Sahne 2: Genel denklem ---------- */
const LEAF = 'M450,130 C580,150 640,260 600,380 C560,420 470,420 450,410 C430,420 340,420 300,380 C260,260 320,150 450,130 Z';
const s2 = {
  title: 'Fotosentezin denklemi',
  text: `<p>Fotosentezde <b>ışık enerjisi</b>, besindeki <b>kimyasal bağ enerjisine</b> dönüştürülür.</p>
  <ul><li><b>Kullanılanlar:</b> CO₂ (havadan, stomalarla), H₂O (topraktan, köklerle), ışık</li>
  <li><b>Üretilenler:</b> Glukoz (besin), O₂ (atmosfere verilir)</li>
  <li><b>Gerekli:</b> Klorofil ve enzimler</li></ul>
  <div class="key">6 CO₂ + 6 H₂O <span style="white-space:nowrap">— ışık, klorofil →</span> C₆H₁₂O₆ + 6 O₂</div>
  <p>Açığa çıkan O₂, <b>suyun parçalanmasından</b> gelir.</p>`,
  svg: `
  <rect width="900" height="520" fill="#f0f9ff"/>
  <path d="${LEAF}" fill="#4ade80" stroke="#15803d" stroke-width="5"/>
  <path d="M450,140 L450,405 M450,220 L390,180 M450,270 L380,240 M450,220 L510,180 M450,270 L520,240 M450,330 L390,300 M450,330 L510,300" stroke="#166534" stroke-width="3" fill="none"/>
  <text x="450" y="455" class="lbl c b" style="fill:#166534">Yaprak (kloroplast)</text>
  <text x="110" y="70" font-size="60" text-anchor="middle">☀️</text>
  <text x="60" y="240" class="lbl b">Hava</text><text x="60" y="262" class="sm">(stomalar)</text>
  <text x="60" y="420" class="lbl b">Toprak</text><text x="60" y="442" class="sm">(kökler)</text>
  <text x="700" y="250" class="lbl b">→ Atmosfere</text>
  <text x="700" y="390" class="lbl b">→ Besin olarak</text><text x="718" y="412" class="sm">(nişasta depolanır)</text>
  <g id="eq" class="h"><rect x="140" y="470" width="620" height="44" rx="12" fill="#0f172a"/><text x="450" y="499" class="lbl c" style="fill:#fff">6 CO₂ + 6 H₂O + ışık → C₆H₁₂O₆ + 6 O₂</text></g>`,
  async play(a) {
    a.say(cap(1, '<b>Işık</b> enerjisi yapraktaki klorofil tarafından soğurulur.'));
    for (let k = 0; k < 4; k++) { const t = a.tok('ışık', 'light', 140, 100); a.wait(k * 250).then(() => a.to(t, 400 + k * 20, 200, 1000)).then(() => a.fade(t, 200)); }
    await a.wait(1800);
    a.say(cap(2, '<b>CO₂</b> havadan stomalarla, <b>H₂O</b> topraktan köklerle gelir.'));
    const ins = [];
    for (let k = 0; k < 3; k++) {
      const c = a.tok('CO₂', 'co2', 160, 230 + k * 22), w = a.tok('H₂O', 'h2o', 160, 410 + k * 0);
      ins.push(a.wait(k * 400).then(() => Promise.all([a.to(c, 390, 270, 1300).then(() => a.fade(c, 200)), a.to(w, 420, 350, 1300).then(() => a.fade(w, 200))])));
    }
    await Promise.all(ins);
    a.say(cap(3, 'Kloroplastta bu maddelerden <b>glukoz</b> üretilir, <b>O₂</b> açığa çıkar.'));
    for (let k = 0; k < 3; k++) {
      const o = a.tok('O₂', 'o2', 500, 240);
      a.wait(k * 400).then(() => a.to(o, 760, 190 + k * 14, 1300)).then(() => a.fade(o, 800));
    }
    const g = a.tok('Glukoz', 'glu', 480, 330, { fs: 16 });
    await a.appear(g);
    await a.to(g, 760, 340, 1500);
    await a.show('#eq', 500);
    a.say(cap('✓', 'Fotosentez iki evrede gerçekleşir: <b>ışığa bağlı</b> ve <b>ışıktan bağımsız</b> tepkimeler →'));
  },
};

/* ---------- Sahne 3: Işığa bağlı tepkimeler ---------- */
const X = { P2: 170, E: 320, P1: 470, S: 720 };
const s3 = {
  title: 'Işığa bağlı tepkimeler',
  text: `<p><b>Yer:</b> Tilakoit zarı</p>
  <ol style="padding-left:20px;margin:0 0 10px">
  <li><b>Işık</b> klorofili (fotosistem) uyarır, elektron yüksek enerji kazanır.</li>
  <li>Eksilen elektron <b>suyun parçalanmasıyla</b> karşılanır: H₂O → ½O₂ + 2H⁺ + 2e⁻ (fotoliz).</li>
  <li>Elektronlar taşıyıcılarla ilerler, <b>H⁺</b> tilakoit içine pompalanır.</li>
  <li>Elektronlar sonunda <b>NADP⁺</b>’ya geçer → <b>NADPH</b>.</li>
  <li>H⁺ iyonları <b>ATP sentaz</b>dan geri akar → <b>ATP</b> (fotofosforilasyon).</li></ol>
  <div class="key">Ürünler: <b>ATP, NADPH</b> (Calvin’e gider) ve <b>O₂</b> (atmosfere)</div>`,
  svg: `
  <rect width="900" height="240" fill="#ecfccb"/>
  <rect y="300" width="900" height="220" fill="#bbf7d0"/>
  <rect y="240" width="900" height="60" fill="#86efac"/><rect y="240" width="900" height="8" fill="#15803d"/><rect y="292" width="900" height="8" fill="#15803d"/>
  <text x="890" y="34" class="lbl r b" style="fill:#3f6212">STROMA</text>
  <text x="890" y="505" class="lbl r b" style="fill:#166534">TİLAKOİT İÇİ</text>
  <text x="20" y="276" class="xs b" style="fill:#14532d">TİLAKOİT ZARI</text>
  <path d="M${X.P2},270 L${X.P1},270" stroke="#facc15" stroke-width="4" stroke-dasharray="4 6"/>
  <g data-tip="<b>Fotosistem II</b><br>Işığı soğurur; elektronunu suyun parçalanmasıyla geri alır."><rect x="${X.P2 - 45}" y="205" width="90" height="130" rx="22" fill="#15803d" filter="url(#sh)"/><text x="${X.P2}" y="265" class="lbl c b wh">Foto-</text><text x="${X.P2}" y="285" class="lbl c b wh">sistem II</text></g>
  <g data-tip="<b>Elektron taşıyıcıları</b><br>Elektron geçerken H⁺ pompalanır."><rect x="${X.E - 32}" y="215" width="64" height="110" rx="18" fill="#0d9488"/><text x="${X.E}" y="276" class="sm c b wh">ETS</text></g>
  <g data-tip="<b>Fotosistem I</b><br>Işıkla elektronu yeniden yükseltir ve NADP⁺’ya verir."><rect x="${X.P1 - 45}" y="205" width="90" height="130" rx="22" fill="#166534" filter="url(#sh)"/><text x="${X.P1}" y="265" class="lbl c b wh">Foto-</text><text x="${X.P1}" y="285" class="lbl c b wh">sistem I</text></g>
  <g data-tip="<b>ATP sentaz</b>"><rect x="${X.S - 28}" y="240" width="56" height="70" rx="10" fill="#a16207"/><rect x="${X.S - 8}" y="190" width="16" height="52" fill="#ca8a04"/><g id="rotor">${[0, 1, 2, 3, 4, 5].map(i => { const r = i * Math.PI / 3; return `<circle cx="${X.S + 20 * Math.cos(r)}" cy="${160 + 20 * Math.sin(r)}" r="13" fill="${i % 2 ? '#eab308' : '#f59e0b'}" stroke="#a16207" stroke-width="2"/>`; }).join('')}</g></g>
  <text x="${X.S}" y="116" class="sm c b">ATP sentaz</text>
  <g transform="translate(30,40)"><rect width="230" height="100" rx="14" fill="#fff" stroke="#d9f99d" stroke-width="2"/>
    <text x="20" y="32" class="sm b">ATP:</text><text id="cA" x="80" y="32" class="lbl b">0</text>
    <text x="120" y="32" class="sm b">NADPH:</text><text id="cN" x="190" y="32" class="lbl b">0</text>
    <text x="20" y="72" class="sm b">O₂ (atmosfere):</text><text id="cO" x="140" y="72" class="lbl b">0</text></g>`,
  async play(a) {
    const rot = a.q('#rotor'); let ang = 0, spin = false;
    a.loop(d => { if (spin) { ang += d * .4; rot.setAttribute('transform', `rotate(${ang} ${X.S} 160)`); } });
    const c = { cA: 0, cN: 0, cO: 0 }; const inc = k => { c[k]++; a.text('#' + k, c[k]); a.flash('#' + k); };
    const ray = async x => { const t = a.tok('☀ ışık', 'light', x - 140, 60); await a.to(t, x, 200, 900); t.remove(); a.pop(x, 200, '⚡', '#fef08a', 800, { dy: -10 }); };
    const lumenH = [];
    for (let cyc = 1; cyc <= 2; cyc++) {
      const f = cyc === 1;
      if (f) a.say(cap(1, '<b>Işık</b> Fotosistem II’deki klorofili uyarır; elektron enerji kazanır.'));
      await ray(X.P2);
      if (f) a.say(cap(2, '<b>Su parçalanır</b> (fotoliz): O₂ açığa çıkar, H⁺ ve elektron oluşur.'));
      const w = a.tok('H₂O', 'h2o', X.P2, 420); await a.appear(w); await a.wait(f ? 600 : 200);
      w.remove();
      const o = a.tok('O₂', 'o2', X.P2 - 20, 420), h1 = a.tok('H⁺', 'h', X.P2 + 30, 420, { r: 12 });
      lumenH.push(h1);
      a.to(o, 40, 470, 1600).then(() => { a.fade(o, 400); inc('cO'); });
      a.to(h1, X.P2 + 80 + Math.random() * 60, 380 + Math.random() * 90, 900);
      const e = a.tok('e⁻', 'e', X.P2, 420, { r: 11, glow: true });
      await a.to(e, X.P2, 270, 700);
      if (f) a.say(cap(3, 'Elektron taşıyıcılardan geçer; bu sırada <b>H⁺</b> tilakoit içine pompalanır.'));
      await a.to(e, X.E, 270, f ? 1000 : 600, a.E.lin);
      const h2 = a.tok('H⁺', 'h', X.E, 180, { r: 12 }); lumenH.push(h2);
      a.to(h2, X.E + Math.random() * 120, 380 + Math.random() * 90, 900);
      await a.to(e, X.P1, 270, f ? 1000 : 600, a.E.lin);
      if (f) a.say(cap(4, 'Fotosistem I’de <b>ışık</b> elektronu yeniden yükseltir; elektron <b>NADP⁺</b>’ya geçer → <b>NADPH</b>.'));
      await ray(X.P1);
      const n = a.tok('NADP⁺', 'nadp', X.P1 + 110, 120); await a.appear(n);
      await a.to(e, X.P1 + 110, 150, 700); e.remove();
      n.label('NADPH').color('nadph'); inc('cN');
      a.to(n, X.P1 + 110, 60, 900).then(() => a.fade(n, 400));
      if (f) { a.say(cap(5, 'Tilakoit içinde biriken H⁺, <b>ATP sentaz</b>dan stromaya akar → <b>ATP</b> üretilir.')); await a.wait(700); }
      spin = true;
      for (const h of lumenH.splice(0)) { await a.to(h, X.S, 300, 600); await a.to(h, X.S, 160, 400, a.E.lin); h.remove(); }
      a.pop(X.S + 70, 160, '+ATP', 'atp', 1500); inc('cA');
      spin = false;
      await a.wait(600);
    }
    a.say(cap('✓', 'Işık enerjisi <b>ATP</b> ve <b>NADPH</b>’ye aktarıldı. Bunlar stromaya, Calvin döngüsüne gider.'));
  },
};

/* ---------- Sahne 4: Calvin döngüsü ---------- */
const CX = 400, CY = 285, R = 140;
const Pt = d => [CX + R * Math.cos(d * Math.PI / 180), CY + R * Math.sin(d * Math.PI / 180)];
const s4 = {
  title: 'Işıktan bağımsız tepkimeler (Calvin)',
  text: `<p><b>Yer:</b> Stroma</p>
  <ol style="padding-left:20px;margin:0 0 10px">
  <li><b>CO₂ tutulur:</b> CO₂, 5 karbonlu <b>RuBP</b> ile birleşir.</li>
  <li><b>İndirgenme:</b> Oluşan moleküller <b>ATP</b> ve <b>NADPH</b> kullanılarak 3 karbonlu <b>PGAL</b>’e dönüşür.</li>
  <li><b>Glukoz:</b> PGAL’lerin bir kısmından glukoz yapılır.</li>
  <li><b>RuBP yenilenir:</b> Döngü yeniden başlar (ATP harcanır).</li></ol>
  <div class="key">1 glukoz için <b>6 CO₂</b> tutulur, döngü <b>6 kez</b> döner.</div>
  <p>Işık doğrudan kullanılmaz ama ışıkta üretilen ATP ve NADPH gerektiği için ışık yokken uzun süre devam edemez.</p>`,
  svg: `
  <rect width="900" height="520" fill="#ecfccb"/>
  <text x="20" y="34" class="lbl b" style="fill:#3f6212">STROMA</text>
  <circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#bbf7d0" stroke-width="18"/>
  <circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#16a34a" stroke-width="4" stroke-dasharray="14 12" class="live"/>
  ${[-90, 0, 90, 180].map(d => `<circle cx="${Pt(d)[0]}" cy="${Pt(d)[1]}" r="8" fill="#15803d"/>`).join('')}
  <text x="${CX + 18}" y="${CY - R - 14}" class="lbl b">① CO₂ tutulur</text>
  <text x="${CX + R + 16}" y="${CY - 4}" class="lbl b">② İndirgenme</text><text x="${CX + R + 16}" y="${CY + 18}" class="sm">ATP + NADPH harcanır</text>
  <text x="${CX + 18}" y="${CY + R + 34}" class="lbl b">③ PGAL (3C)</text>
  <text x="${CX - R - 16}" y="${CY - 4}" class="lbl r b">④ RuBP (5C)</text><text x="${CX - R - 16}" y="${CY + 18}" class="sm r">yenilenir</text>
  <text x="${CX}" y="${CY - 4}" class="ttl c" style="fill:#15803d">Calvin</text><text x="${CX}" y="${CY + 22}" class="ttl c" style="fill:#15803d">döngüsü</text>
  <text id="turn" x="${CX}" y="${CY + 48}" class="sm c b">Tur 1 / 6</text>
  <g transform="translate(700,120)"><rect width="180" height="90" rx="14" fill="#fff" stroke="#86efac" stroke-width="2"/><text x="90" y="28" class="sm c b">Işığa bağlı</text><text x="90" y="46" class="sm c b">tepkimelerden</text><text x="90" y="72" class="sm c">ATP · NADPH</text></g>
  <text x="${CX}" y="35" class="sm c b">CO₂ (havadan)</text>
  <g transform="translate(640,400)"><rect width="240" height="100" rx="14" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
    <text x="120" y="28" class="sm c b">Glukoz yapımı (6 karbon)</text>
    ${[0, 1, 2, 3, 4, 5].map(i => `<circle id="gc${i}" cx="${45 + i * 30}" cy="62" r="12" fill="#fff" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 3"/>`).join('')}</g>`,
  async play(a) {
    for (let turn = 1; turn <= 6; turn++) {
      const f = turn === 1, sp = f ? 1 : 0.45;
      a.text('#turn', `Tur ${turn} / 6`);
      if (f) a.say(cap(1, '<b>CO₂</b> havadan gelir ve 5 karbonlu <b>RuBP</b> ile birleşir.'));
      const c = a.tok('CO₂', 'co2', CX, 50);
      await a.to(c, ...Pt(-90), 1000 * sp);
      c.label('6C').color('#15803d');
      if (f) a.say(cap(2, 'Oluşan moleküller <b>ATP</b> ve <b>NADPH</b> enerjisiyle 3 karbonlu <b>PGAL</b>’e dönüşür.'));
      const ring = `M${Pt(-90)[0]},${Pt(-90)[1]} A${R},${R} 0 0,1 ${Pt(0)[0]},${Pt(0)[1]}`;
      await a.along(c, ring, 1300 * sp, { ease: a.E.lin });
      const at = a.tok('ATP', 'atp', 790, 180), np = a.tok('NADPH', 'nadph', 790, 200);
      await Promise.all([a.to(at, Pt(0)[0] + 30, Pt(0)[1] - 16, 800 * sp), a.to(np, Pt(0)[0] + 30, Pt(0)[1] + 16, 800 * sp)]);
      at.label('ADP').color('adp'); np.label('NADP⁺').color('nadp');
      a.to(at, 790, 150, 900 * sp).then(() => a.fade(at, 200)); a.to(np, 790, 170, 900 * sp).then(() => a.fade(np, 200));
      c.label('PGAL 3C').color('#65a30d');
      await a.along(c, `M${Pt(0)[0]},${Pt(0)[1]} A${R},${R} 0 0,1 ${Pt(90)[0]},${Pt(90)[1]}`, 1300 * sp, { ease: a.E.lin });
      if (f) a.say(cap(3, 'Her CO₂’den gelen bir karbon <b>glukoza</b> eklenir. (6 CO₂ → 1 glukoz)'));
      const cc = a.tok('C', 'c', ...Pt(90), { r: 11 });
      const slot = a.q('#gc' + (turn - 1));
      a.to(cc, 640 + 45 + (turn - 1) * 30, 462, 900 * sp).then(() => { cc.remove(); slot.setAttribute('fill', '#f59e0b'); slot.setAttribute('stroke-dasharray', ''); });
      if (f) a.say(cap(4, 'Geri kalan moleküller <b>RuBP</b>’yi yeniden oluşturur; döngü tekrar başlar.'));
      c.label('RuBP 5C').color('#166534');
      await a.along(c, `M${Pt(90)[0]},${Pt(90)[1]} A${R},${R} 0 0,1 ${Pt(270)[0]},${Pt(270)[1]}`, 1600 * sp, { ease: a.E.lin });
      c.remove();
      if (f) await a.wait(600);
    }
    a.pop(760, 400, 'Glukoz!', 'glu', 2500, { dy: -30 });
    a.say(cap('✓', '6 tur sonunda <b>1 glukoz</b> oluştu. Glukoz, nişasta olarak depolanabilir.'));
  },
};

/* ---------- Sahne 5: İki evrenin bağlantısı ---------- */
const s5 = {
  title: 'İki evre birlikte',
  text: `<p>İki evre birbirine bağlıdır:</p>
  <ul><li>Işığa bağlı evre <b>ATP</b> ve <b>NADPH</b> üretir → Calvin döngüsüne verir.</li>
  <li>Calvin döngüsü <b>ADP + Pᵢ</b> ve <b>NADP⁺</b>’yı geri gönderir.</li></ul>
  <div class="key"><b>Işığa bağlı:</b> ışık + H₂O → O₂ (tilakoit)<br><b>Işıktan bağımsız:</b> CO₂ → glukoz (stroma)</div>`,
  svg: `
  <rect width="900" height="520" fill="#f7fee7"/>
  <rect x="60" y="150" width="300" height="220" rx="24" fill="#15803d" filter="url(#sh)"/>
  <text x="210" y="245" class="ttl c wh">Işığa bağlı</text><text x="210" y="272" class="lbl c wh">tepkimeler</text><text x="210" y="305" class="sm c" style="fill:#bbf7d0">📍 tilakoit zarı</text>
  <rect x="540" y="150" width="300" height="220" rx="24" fill="#65a30d" filter="url(#sh)"/>
  <text x="690" y="245" class="ttl c wh">Işıktan bağımsız</text><text x="690" y="272" class="lbl c wh">tepkimeler (Calvin)</text><text x="690" y="305" class="sm c" style="fill:#ecfccb">📍 stroma</text>
  <path d="M362,200 L536,200" class="arr live"/><path d="M536,320 L362,320" class="arr live"/>
  <text x="450" y="185" class="sm c b">ATP · NADPH</text><text x="450" y="350" class="sm c b">ADP + Pᵢ · NADP⁺</text>
  <text x="140" y="60" class="lbl c b">☀️ Işık</text><text x="280" y="60" class="lbl c b" style="fill:#0284c7">H₂O</text>
  <path d="M140,72 L160,146" class="arr"/><path d="M280,72 L262,146" class="arr"/>
  <path d="M210,374 L210,450" class="arr"/><text x="210" y="478" class="lbl c b" style="fill:#2563eb">O₂ → atmosfer</text>
  <text x="690" y="60" class="lbl c b">CO₂</text><path d="M690,72 L690,146" class="arr"/>
  <path d="M690,374 L690,450" class="arr"/><text x="690" y="478" class="lbl c b" style="fill:#d97706">Glukoz</text>`,
  async play(a) {
    a.say(cap('↻', 'ATP ve NADPH sağa, ADP ve NADP⁺ sola akar: iki evre <b>birlikte</b> çalışır.'));
    const run = async () => {
      while (a.alive()) {
        const t1 = a.tok('ATP', 'atp', 370, 220), t2 = a.tok('NADPH', 'nadph', 370, 240);
        a.to(t2, 530, 240, 1800);
        await a.to(t1, 530, 220, 1800);
        t1.label('ADP').color('adp'); t2.label('NADP⁺').color('nadp');
        await a.wait(300);
        t1.pos(530, 300); t2.pos(530, 280);
        a.to(t2, 370, 280, 1800);
        await a.to(t1, 370, 300, 1800);
        t1.remove(); t2.remove();
      }
    };
    run();
    const side = async () => {
      while (a.alive()) {
        const o = a.tok('O₂', 'o2', 210, 380), g = a.tok('CO₂', 'co2', 690, 80);
        a.to(o, 210, 445, 1400).then(() => a.fade(o, 300));
        await a.to(g, 690, 150, 1400); g.label('Glukoz').color('glu'); g.pos(690, 380);
        await a.to(g, 690, 445, 1200); await a.fade(g, 300);
        await a.wait(800);
      }
    };
    side();
  },
};

App.add({
  id: 2, code: 'BİY.10.1.2', color: '#16a34a', icon: '🌿',
  title: 'Fotosentez Reaksiyonlarının İşleyişi', short: 'Fotosentez',
  summary: 'Kloroplastın yapısı, ışığa bağlı tepkimeler ve Calvin döngüsü ile ışık enerjisinin besine dönüşmesi.',
  scenes: [s1, s2, s3, s4, s5],
  quiz: [
    { q: 'Fotosentezde açığa çıkan O₂ hangi maddeden gelir?', o: ['CO₂', 'Glukoz', 'H₂O', 'ATP'], a: 2, w: 'O₂, ışığa bağlı tepkimelerde suyun parçalanmasından (fotoliz) gelir.' },
    { q: 'Calvin döngüsü kloroplastın neresinde gerçekleşir?', o: ['Tilakoit zarı', 'Stroma', 'Dış zar', 'Tilakoit içi'], a: 1, w: 'Işıktan bağımsız tepkimeler stromada gerçekleşir.' },
    { q: 'Işığa bağlı tepkimelerin Calvin döngüsüne verdiği ürünler hangileridir?', o: ['O₂ ve H₂O', 'Glukoz ve CO₂', 'ATP ve NADPH', 'ADP ve NADP⁺'], a: 2, w: 'ATP ve NADPH, CO₂’nin glukoza dönüştürülmesinde kullanılır.' },
    { q: '1 glukoz üretmek için Calvin döngüsü kaç kez döner?', o: ['1', '2', '3', '6'], a: 3, w: 'Her turda 1 CO₂ tutulur; 6 karbonlu glukoz için 6 tur gerekir.' },
  ],
});
})();
