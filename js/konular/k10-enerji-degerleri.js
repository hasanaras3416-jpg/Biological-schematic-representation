(() => {
/* ============ 10. Farklı Besinlerdeki Enerji Değerleri ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;
/* 100 g besindeki yaklaşık değerler: [ad, emoji, karbonhidrat, protein, yağ] */
const FOODS = [
  ['Ekmek', '🍞', 49, 9, 3.2], ['Simit', '🥯', 55, 10, 8], ['Pirinç pilavı', '🍚', 28, 2.7, 3], ['Haşlanmış yumurta', '🥚', 1.1, 13, 11],
  ['Tavuk göğsü', '🍗', 0, 31, 3.6], ['Beyaz peynir', '🧀', 1.5, 17, 21], ['Süt', '🥛', 4.8, 3.2, 3.3], ['Elma', '🍎', 14, .3, .2],
  ['Muz', '🍌', 23, 1.1, .3], ['Fındık', '🌰', 7, 15, 61], ['Sütlü çikolata', '🍫', 59, 7.7, 30], ['Patates kızartması', '🍟', 41, 3.4, 15],
  ['Mercimek çorbası', '🥣', 9, 4, 2], ['Kola', '🥤', 10.6, 0, 0],
];
const kcal = f => f[2] * 4 + f[3] * 4 + f[4] * 9;

/* ---------- Sahne 1: Kalori nedir? ---------- */
const beaker = (x, w, h, lbl) => `<path d="M${x - w / 2},${400 - h} L${x - w / 2},400 L${x + w / 2},400 L${x + w / 2},${400 - h}" fill="#e0f2fe" stroke="#64748b" stroke-width="3"/><rect x="${x - w / 2 + 3}" y="${400 - h * .75}" width="${w - 6}" height="${h * .75 - 3}" fill="#7dd3fc"/><text x="${x}" y="430" class="lbl c b">${lbl}</text>`;
const therm = (x, id) => `<rect x="${x - 9}" y="160" width="18" height="200" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect id="${id}" x="${x - 4}" y="300" width="8" height="58" rx="4" fill="#ef4444"/><circle cx="${x}" cy="368" r="14" fill="#ef4444"/><text id="${id}T" x="${x}" y="150" class="lbl c b">20 °C</text>`;
const s1 = {
  title: 'Enerji birimi: kalori',
  text: `<p>Besinlerdeki enerji <b>kalori (cal)</b> ya da <b>joule (J)</b> ile ölçülür.</p>
  <ul><li><b>1 kalori:</b> 1 g suyun sıcaklığını 1 °C artırmak için gereken ısı.</li>
  <li><b>1 kilokalori (kcal) = 1000 cal:</b> 1 kg (1 L) suyu 1 °C ısıtır.</li>
  <li><b>1 kcal ≈ 4,2 kJ</b></li></ul>
  <div class="key">Besin etiketlerinde yazan “kalori” aslında <b>kilokaloridir (kcal)</b>.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text x="230" y="60" class="ttl c">1 kalori</text><text x="660" y="60" class="ttl c">1 kilokalori = 1000 kalori</text>
  <line x1="450" y1="40" x2="450" y2="490" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 6"/>
  ${beaker(200, 50, 60, '1 g su')}${therm(300, 'th1')}
  ${beaker(620, 180, 190, '1000 g (1 L) su')}${therm(770, 'th2')}
  <text x="200" y="470" class="sm c">+1 °C</text><text x="620" y="470" class="sm c">+1 °C</text>
  <g id="lab" class="h"><rect x="250" y="476" width="400" height="38" rx="10" fill="#0f172a"/><text x="450" y="501" class="sm c" style="fill:#fff">Etikette “250 Kalori” = <tspan style="fill:#fde047;font-weight:800">250 kcal</tspan> = 250 000 cal</text></g>`,
  async play(a) {
    const heat = async (bx, id, n, msg, step) => {
      a.say(cap(step, msg));
      for (let k = 0; k < n; k++) { const t = a.tok('ısı', 'energy', bx, 470, { fs: 11 }); a.wait(k * 120).then(() => a.to(t, bx + (k % 5 - 2) * 12, 380, 700)).then(() => a.fade(t, 200)); }
      await a.wait(800 + n * 120);
      await a.tween(900, p => { const h = 58 + 20 * p; a.attr('#' + id, 'y', 358 - h); a.attr('#' + id, 'height', h); a.text('#' + id + 'T', (20 + p).toFixed(1).replace('.', ',') + ' °C'); });
    };
    await heat(200, 'th1', 1, '<b>1 kalori</b> ısı, <b>1 g</b> suyu <b>1 °C</b> ısıtır.', 1);
    await a.wait(1200);
    await heat(620, 'th2', 14, '<b>1000 kalori (1 kcal)</b> ısı, <b>1 L</b> suyu <b>1 °C</b> ısıtır.', 2);
    await a.wait(800);
    await a.show('#lab');
    a.say(cap('✓', 'Besin etiketlerindeki “Kalori” = <b>kcal</b>.'));
  },
};

/* ---------- Sahne 2: Kalorimetre ---------- */
const SAMPLES = [['Fındık', 6.4], ['Ceviz', 6.5], ['Cips', 5.4], ['Şeker', 4.0], ['Ekmek', 2.6]];
const s2 = {
  title: 'Sanal kalorimetre',
  text: `<p><b>Kalorimetre:</b> Besin yakılır, açığa çıkan ısı suyu ısıtır. Suyun sıcaklık artışından besinin enerjisi hesaplanır.</p>
  <div class="key"><b>Q = m · c · ΔT</b><br>Q: ısı (cal) · m: suyun kütlesi (g)<br>c: suyun öz ısısı (1 cal/g·°C) · ΔT: sıcaklık artışı</div>
  <p>Bir besin seç ve <b>🔥 Yak</b> düğmesine bas. (1 g besin, 200 g su; ısı kaybı olmadığı varsayılmıştır.)</p>
  <p style="font-size:.88rem;color:#64748b">Gerçek okul deneyinde ısının bir kısmı havaya kaçtığı için ölçülen değer daha düşük çıkar.</p>`,
  panel: `<label>Besin (1 g)</label><select id="smp">${SAMPLES.map((s, i) => `<option value="${i}">${s[0]}</option>`).join('')}</select>
    <div class="row"><button id="burn" class="btnp">🔥 Yak</button></div><div class="out" id="res"></div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <rect x="80" y="440" width="380" height="16" rx="6" fill="#94a3b8"/>
  <rect x="140" y="160" width="12" height="282" fill="#64748b"/><rect x="140" y="160" width="220" height="10" fill="#64748b"/>
  <path d="M290,100 L290,260 Q290,280 310,280 L390,280 Q410,280 410,260 L410,100" fill="#e0f2fe" stroke="#475569" stroke-width="3" transform="translate(-60,0)"/>
  <rect x="234" y="140" width="112" height="136" rx="10" fill="#7dd3fc" id="water"/>
  <text x="272" y="215" class="sm c b">200 g su</text>
  <line x1="290" y1="380" x2="290" y2="420" stroke="#475569" stroke-width="3"/><rect x="250" y="420" width="80" height="20" rx="4" fill="#475569"/>
  <ellipse id="sample" cx="290" cy="372" rx="16" ry="12" fill="#92400e"/>
  <g id="flame" opacity="0"><path d="M290,365 C270,340 280,310 290,290 C300,310 312,335 290,365 Z" fill="#f97316"/><path d="M290,362 C282,345 286,328 290,318 C295,330 300,345 290,362 Z" fill="#fde047"/></g>
  <rect x="320" y="40" width="14" height="230" rx="7" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect id="mer" x="324" y="230" width="6" height="38" rx="3" fill="#ef4444"/>
  <text id="tT" x="345" y="60" class="lbl b">20,0 °C</text>
  <g transform="translate(500,90)"><rect width="370" height="300" rx="18" fill="#fff" stroke="#e2e8f0" stroke-width="2" filter="url(#sh)"/>
    <text x="185" y="40" class="lbl c b">Hesaplama</text>
    <text x="30" y="90" class="lbl">ΔT =</text><text id="dT" x="100" y="90" class="lbl b">—</text>
    <text x="30" y="140" class="lbl">Q = m · c · ΔT</text>
    <text id="qq" x="30" y="180" class="lbl b">—</text>
    <text id="kc" x="185" y="250" class="ttl c" style="fill:#c2410c">—</text></g>`,
  init(a, panel) {
    let busy = false;
    const res = [];
    panel.querySelector('#burn').onclick = async () => {
      if (busy) return; busy = true;
      const [name, val] = SAMPLES[+panel.querySelector('#smp').value];
      const dT = val * 1000 / 200;
      a.attr('#sample', 'rx', 16); a.attr('#sample', 'ry', 12);
      a.text('#dT', '—'); a.text('#qq', '—'); a.text('#kc', '—');
      a.say(cap(1, `1 g <b>${name}</b> yakılıyor…`));
      await a.show('#flame', 300);
      const fl = a.q('#flame'); let t = 0;
      const steps = 40;
      await a.tween(4000, p => {
        t += 1; fl.setAttribute('transform', `translate(290 ${330}) scale(${1 + .12 * Math.sin(t * .8)} ${1 + .18 * Math.sin(t * .6)}) translate(-290 -330)`);
        const T = 20 + dT * p;
        const h = 38 + (T - 20) / 50 * 180;
        a.attr('#mer', 'y', 268 - h); a.attr('#mer', 'height', h);
        a.text('#tT', T.toFixed(1).replace('.', ',') + ' °C');
        a.attr('#sample', 'rx', 16 * (1 - .7 * p)); a.attr('#sample', 'ry', 12 * (1 - .7 * p));
        if (Math.random() < .2) { const h2 = a.tok('', 'energy', 290 + (Math.random() - .5) * 20, 300, { r: 4 }); a.to(h2, 290 + (Math.random() - .5) * 60, 270, 500).then(() => h2.remove()); }
      });
      await a.hide('#flame', 300);
      a.text('#dT', dT.toFixed(1).replace('.', ',') + ' °C');
      a.text('#qq', `= 200 × 1 × ${dT.toFixed(1).replace('.', ',')} = ${(val * 1000).toLocaleString('tr-TR')} cal`);
      a.text('#kc', `≈ ${val.toString().replace('.', ',')} kcal / g`);
      a.say(cap('✓', `1 g ${name} ≈ <b>${val.toString().replace('.', ',')} kcal</b> enerji içerir.`));
      res.push(`${name}: ${val.toString().replace('.', ',')} kcal/g`);
      panel.querySelector('#res').innerHTML = '<b>Sonuçlar:</b><br>' + res.join('<br>');
      busy = false;
    };
  },
  async play(a) { a.say(cap('🔥', 'Sağdan bir besin seç ve <b>Yak</b> düğmesine bas.')); },
};

/* ---------- Sahne 3: 100 g besinlerin enerjisi ---------- */
const s3 = {
  title: 'Besinlerin enerji değerleri',
  text: `<p>100 gram besinin verdiği yaklaşık enerji:</p>
  <ul><li><b>Yağ oranı yüksek</b> besinler (fındık, çikolata, kızartma) en çok enerjiyi verir.</li>
  <li><b>Su ve lif oranı yüksek</b> besinler (meyve, çorba) daha az enerji verir.</li></ul>
  <div class="key">Çubuk renkleri, besinin enerjisinin hangi gruptan geldiğini gösterir:<br><span style="color:#3b82f6">■</span> karbonhidrat · <span style="color:#e11d48">■</span> protein · <span style="color:#eab308">■</span> yağ</div>
  <p style="font-size:.88rem;color:#64748b">Değerler yaklaşıktır; hesaplama 4–4–9 kcal/g ile yapılmıştır.</p>`,
  svg: `<rect width="900" height="520" fill="#fbfcfe"/><text x="450" y="34" class="lbl c b">100 g besindeki enerji (kcal)</text><g id="rows"></g>`,
  async play(a) {
    const list = [...FOODS].sort((x, y) => kcal(y) - kcal(x));
    const g = a.q('#rows');
    const sc = 560 / 700;
    const rows = list.map((f, i) => {
      const y = 52 + i * 33;
      a.el('text', { x: 190, y: y + 18, class: 'sm r b' }, g).textContent = `${f[1]} ${f[0]}`;
      const parts = [[f[2] * 4, '#3b82f6'], [f[3] * 4, '#e11d48'], [f[4] * 9, '#facc15']].map(([v, c]) => ({ v, r: a.el('rect', { x: 200, y, height: 24, width: 0, fill: c }, g) }));
      const t = a.el('text', { x: 206, y: y + 18, class: 'sm b' }, g);
      return { f, parts, t };
    });
    a.say(cap('📊', 'Hangi besin daha çok enerji veriyor? Çubukların uzunluğunu karşılaştır.'));
    for (const r of rows) {
      a.tween(800, p => {
        let x = 200;
        r.parts.forEach(pt => { const w = pt.v * sc * a.E.out(p); pt.r.setAttribute('x', x); pt.r.setAttribute('width', w); x += w; });
        r.t.setAttribute('x', x + 8); r.t.textContent = Math.round(kcal(r.f) * a.E.out(p));
      });
      await a.wait(120);
    }
    await a.wait(1000);
    a.say(cap('✓', 'En çok enerji veren besinlerde <b>yağ</b> (sarı kısım) payı büyüktür.'));
  },
};

/* ---------- Sahne 4: Enerji hesaplayıcı ---------- */
const ACT = [['🚶 Yürüyüş', 4], ['🚴 Bisiklet', 7], ['⚽ Futbol', 8], ['🏃 Koşu', 10]];
const s4 = {
  title: 'Tabağımın enerjisi',
  text: `<p>Kendi öğününü oluştur ve toplam enerjisini hesapla!</p>
  <p><b>Hesaplama:</b> Enerji (kcal) = KH(g)×4 + Protein(g)×4 + Yağ(g)×9</p>
  <div class="key">15–16 yaşındaki bir gencin günlük enerji ihtiyacı yaklaşık <b>2200–2800 kcal</b>dir. İhtiyaç; yaş, cinsiyet, boy-kilo ve <b>fiziksel aktiviteye</b> göre değişir.</div>
  <p>Alınan enerji harcanandan fazlaysa fazlası <b>yağ</b> olarak depolanır.</p>`,
  panel: `<label>Besin</label><select id="fd">${FOODS.map((f, i) => `<option value="${i}">${f[1]} ${f[0]}</option>`).join('')}</select>
    <label>Miktar (gram / mL)</label><input type="number" id="gr" value="100" min="1" max="1000">
    <div class="row"><button id="add" class="btnp">＋ Tabağa ekle</button><button id="clr">Temizle</button></div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text x="40" y="44" class="ttl">🍽️ Tabağım</text>
  <g id="items"></g>
  <text id="empty" x="40" y="100" class="sm">Sağdan besin seçip “Tabağa ekle”ye bas.</text>
  <g transform="translate(470,20)">
    <rect width="410" height="480" rx="18" fill="#fff" stroke="#e2e8f0" stroke-width="2" filter="url(#sh)"/>
    <text x="205" y="40" class="lbl c">Toplam enerji</text>
    <text id="tot" x="205" y="90" class="ttl c" style="font-size:40px;fill:#c2410c">0 kcal</text>
    <text x="30" y="140" class="sm b">Günlük ihtiyacın (~2500 kcal) içindeki payı</text>
    <rect x="30" y="152" width="350" height="22" rx="11" fill="#f1f5f9"/><rect id="day" x="30" y="152" width="0" height="22" rx="11" fill="#f97316"/>
    <text id="dayT" x="205" y="196" class="sm c b">%0</text>
    <text x="30" y="236" class="sm b">Enerjinin kaynağı</text>
    <rect id="mk" x="30" y="248" width="0" height="22" fill="#3b82f6"/><rect id="mp" x="30" y="248" width="0" height="22" fill="#e11d48"/><rect id="my" x="30" y="248" width="0" height="22" fill="#facc15"/>
    <text id="mT" x="30" y="292" class="xs"></text>
    <text x="30" y="332" class="sm b">Bu enerjiyi harcamak için gereken süre</text>
    ${ACT.map((x, i) => `<text x="30" y="${366 + i * 30}" class="lbl">${x[0]}</text><text id="ac${i}" x="380" y="${366 + i * 30}" class="lbl r b">0 dk</text>`).join('')}
  </g>`,
  init(a, panel) {
    let plate = window.__plate || [];
    const draw = () => {
      const g = a.q('#items'); g.innerHTML = '';
      a.attr('#empty', 'opacity', plate.length ? 0 : 1);
      let K = 0, KH = 0, P = 0, Y = 0;
      plate.slice(-11).forEach((it, i) => {
        const f = FOODS[it.i], m = it.g / 100, e = kcal(f) * m;
        const y = 80 + i * 36;
        a.el('rect', { x: 30, y, width: 420, height: 30, rx: 10, fill: '#f8fafc', stroke: '#e2e8f0' }, g);
        a.el('text', { x: 44, y: y + 21, class: 'sm b' }, g).textContent = `${f[1]} ${f[0]} · ${it.g} g`;
        a.el('text', { x: 440, y: y + 21, class: 'sm r b' }, g).textContent = Math.round(e) + ' kcal';
      });
      plate.forEach(it => { const f = FOODS[it.i], m = it.g / 100; KH += f[2] * 4 * m; P += f[3] * 4 * m; Y += f[4] * 9 * m; });
      K = KH + P + Y;
      a.text('#tot', Math.round(K) + ' kcal');
      const pct = K / 2500; a.attr('#day', 'width', Math.min(350, 350 * pct)); a.text('#dayT', '%' + Math.round(pct * 100));
      const W = 350; let x = 30;
      [['#mk', KH], ['#mp', P], ['#my', Y]].forEach(([id, v]) => { const w = K ? W * v / K : 0; a.attr(id, 'x', x); a.attr(id, 'width', w); x += w; });
      a.text('#mT', K ? `Karbonhidrat %${Math.round(KH / K * 100)} · Protein %${Math.round(P / K * 100)} · Yağ %${Math.round(Y / K * 100)}` : '');
      ACT.forEach((ac, i) => a.text('#ac' + i, Math.round(K / ac[1]) + ' dk'));
      window.__plate = plate;
    };
    panel.querySelector('#add').onclick = () => { const g = Math.max(1, Math.min(1000, +panel.querySelector('#gr').value || 0)); plate.push({ i: +panel.querySelector('#fd').value, g }); draw(); a.say(cap('＋', `Eklendi. Toplam: <b>${a.q('#tot').textContent}</b>`)); };
    panel.querySelector('#clr').onclick = () => { plate = []; draw(); };
    draw();
  },
  async play(a) { a.say(cap('🍽️', 'Kendi öğününü oluştur: besin ve miktar seç, <b>Tabağa ekle</b>.')); },
};

App.add({
  id: 10, code: 'BİY.10.1.10', color: '#ea580c', icon: '🔥',
  title: 'Farklı Besinlerde Bulunan Enerji Değerleri', short: 'Besinlerin Enerji Değerleri',
  summary: 'Kalori kavramı, kalorimetre ile besin enerjisinin ölçülmesi ve günlük besinlerin enerji değerlerinin karşılaştırılması.',
  scenes: [s1, s2, s3, s4],
  quiz: [
    { q: '1 kalori neyi ifade eder?', o: ['1 kg suyu 1 °C ısıtan ısı', '1 g suyu 1 °C ısıtan ısı', '1 g suyu kaynatan ısı', '1 L suyu 10 °C ısıtan ısı'], a: 1, w: '1 cal, 1 g suyun sıcaklığını 1 °C artırır.' },
    { q: 'Bir besin etiketinde “200 Kalori” yazıyorsa bu kaç kaloridir?', o: ['200 cal', '2000 cal', '200 000 cal', '20 cal'], a: 2, w: 'Etiketlerdeki “Kalori” kcal demektir: 200 kcal = 200 000 cal.' },
    { q: '10 g karbonhidrat, 5 g protein ve 10 g yağ içeren bir besin yaklaşık kaç kcal verir?', o: ['100', '150', '190', '250'], a: 1, w: '10×4 + 5×4 + 10×9 = 40 + 20 + 90 = 150 kcal.' },
  ],
});
})();
