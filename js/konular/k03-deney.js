(() => {
/* ============ 3. Fotosentezde Kontrollü Deney ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;

/* ---------- Sahne 1: Deney basamakları ---------- */
const steps = [
  ['Problem', '#2563eb', ['Işık şiddeti fotosentez', 'hızını etkiler mi?']],
  ['Hipotez', '#7c3aed', ['Işık şiddeti arttıkça', 'fotosentez hızı artar.']],
  ['Değişkenler', '#db2777', ['Bağımsız: ışık şiddeti', 'Bağımlı: O₂ kabarcığı sayısı', 'Kontrol: sıcaklık, CO₂, bitki']],
  ['Deney ve kontrol', '#ea580c', ['Deney: farklı ışık şiddetleri', 'Kontrol: aynı düzenek,', 'ışıksız ortam']],
  ['Veri toplama', '#0d9488', ['Her dakika kabarcıklar', 'sayılır, tabloya yazılır.']],
  ['Sonuç', '#16a34a', ['Grafik çizilir; hipotez', 'desteklenir ya da', 'reddedilir.']],
];
const BP = [[150, 150], [450, 150], [750, 150], [750, 370], [450, 370], [150, 370]];
const s1 = {
  title: 'Deney nasıl tasarlanır?',
  text: `<p>Kontrollü deneyde <b>yalnızca bir değişken</b> değiştirilir, diğerleri sabit tutulur.</p>
  <ul><li><b>Bağımsız değişken:</b> Araştırmacının değiştirdiği (ör. ışık şiddeti).</li>
  <li><b>Bağımlı değişken:</b> Ölçülen sonuç (ör. çıkan O₂ miktarı).</li>
  <li><b>Kontrol edilen değişkenler:</b> Sabit tutulanlar (sıcaklık, CO₂, bitki türü, süre).</li>
  <li><b>Kontrol grubu:</b> Karşılaştırma yapılan, bağımsız değişkenin uygulanmadığı grup.</li></ul>
  <div class="key">Birden fazla değişken aynı anda değişirse sonucu hangisinin etkilediği anlaşılamaz.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  ${steps.map((s, i) => { const [x, y] = BP[i]; return `
    <g id="b${i}" class="h">
      <rect x="${x - 130}" y="${y - 80}" width="260" height="160" rx="18" fill="#fff" stroke="${s[1]}" stroke-width="3" filter="url(#sh)"/>
      <rect x="${x - 130}" y="${y - 80}" width="260" height="44" rx="18" fill="${s[1]}"/><rect x="${x - 130}" y="${y - 50}" width="260" height="14" fill="${s[1]}"/>
      <text x="${x}" y="${y - 50}" class="lbl c b wh">${i + 1}. ${s[0]}</text>
      ${s[2].map((l, j) => `<text x="${x}" y="${y - 6 + j * 24}" class="sm c">${l}</text>`).join('')}
    </g>`; }).join('')}
  <path id="a0" class="arr h" d="M283,150 L315,150"/><path id="a1" class="arr h" d="M583,150 L615,150"/>
  <path id="a2" class="arr h" d="M750,233 L750,285"/><path id="a3" class="arr h" d="M617,370 L585,370"/><path id="a4" class="arr h" d="M317,370 L285,370"/>`,
  async play(a) {
    const msg = ['Önce merak edilen bir <b>soru</b> belirlenir.', 'Soruya test edilebilir bir <b>geçici cevap</b> (hipotez) yazılır.', '<b>Değiştirilecek</b>, <b>ölçülecek</b> ve <b>sabit tutulacak</b> değişkenler seçilir.', 'Sonuçları karşılaştırmak için bir <b>kontrol grubu</b> kurulur.', 'Ölçümler <b>tekrarlanır</b> ve kaydedilir.', 'Veriler yorumlanır ve <b>sonuç</b> çıkarılır.'];
    for (let i = 0; i < 6; i++) {
      a.say(cap(i + 1, msg[i]));
      await a.show('#b' + i, 450);
      if (i < 5) a.show('#a' + i, 300);
      await a.wait(1700);
    }
    a.say(cap('→', 'Bir sonraki sahnede bu deneyi <b>kendin</b> yapabilirsin!'));
  },
};

/* ---------- Sahne 2: Sanal Elodea deneyi ---------- */
const s2 = {
  title: 'Sanal deney: su bitkisi',
  text: `<p>Elodea (su veba otu) ışıkta fotosentez yapar ve <b>O₂ kabarcıkları</b> çıkarır. Kabarcık sayısı fotosentez hızını gösterir.</p>
  <p><b>Görev:</b> Sadece <b>ışık şiddetini</b> değiştir, diğerlerini sabit tut. Her ayarda <b>“Ölçümü kaydet”</b>e bas.</p>
  <div class="key"><b>Sınırlayıcı faktör:</b> CO₂ azsa ışığı artırmak hızı artırmaz. En az bulunan etken hızı belirler. Çok yüksek sıcaklıkta enzimler bozulur.</div>`,
  svg: `
  <defs><linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#7dd3fc"/></linearGradient>
  <radialGradient id="beamG" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#fef08a" stop-opacity=".9"/><stop offset="1" stop-color="#fef08a" stop-opacity="0"/></radialGradient></defs>
  <rect width="900" height="520" fill="#f8fafc"/>
  <rect y="460" width="900" height="60" fill="#e2e8f0"/>
  <g id="lamp"><polygon id="beam" points="80,240 420,150 420,420" fill="url(#beamG)"/>
    <rect x="20" y="210" width="40" height="60" rx="8" fill="#334155"/><circle cx="70" cy="240" r="24" fill="#fde047" id="bulb" stroke="#ca8a04" stroke-width="3"/>
    <rect x="34" y="270" width="12" height="190" fill="#475569"/><rect x="10" y="452" width="60" height="10" rx="4" fill="#334155"/></g>
  <rect x="420" y="140" width="260" height="320" rx="8" fill="url(#wat)" stroke="#64748b" stroke-width="4"/>
  <rect x="420" y="140" width="260" height="20" fill="#e0f2fe" opacity=".7"/>
  <g stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M520,450 C515,380 530,320 520,250"/><path d="M570,450 C580,390 565,330 580,270"/>
  </g>
  <g fill="#22c55e">${[[520, 250], [520, 300], [522, 350], [518, 400], [580, 270], [575, 320], [572, 370], [578, 420]].map(([x, y], i) => `<ellipse cx="${x - 14}" cy="${y}" rx="14" ry="6" transform="rotate(-25 ${x - 14} ${y})"/><ellipse cx="${x + 14}" cy="${y}" rx="14" ry="6" transform="rotate(25 ${x + 14} ${y})"/>`).join('')}</g>
  <text x="550" y="490" class="sm c b">Elodea + su (+ NaHCO₃ = CO₂ kaynağı)</text>
  <g transform="translate(730,140)"><rect x="0" y="0" width="22" height="260" rx="11" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
    <rect id="therm" x="5" y="200" width="12" height="55" rx="6" fill="#ef4444"/><circle cx="11" cy="270" r="18" fill="#ef4444"/>
    <text id="tempT" x="34" y="140" class="lbl b">25 °C</text></g>
  <g transform="translate(20,30)"><rect width="300" height="90" rx="16" fill="#0f172a"/>
    <text x="150" y="34" class="sm c" style="fill:#cbd5e1">Fotosentez hızı</text>
    <text x="150" y="72" class="ttl c" style="fill:#fde047"><tspan id="rate">0</tspan> kabarcık/dk</text></g>
  <text id="limit" x="550" y="120" class="sm c b" style="fill:#b91c1c"></text>`,
  panel: `
    <label>💡 Işık şiddeti: <span id="vL">60</span>%</label><input type="range" id="sL" min="0" max="100" value="60">
    <label>🫧 CO₂ (NaHCO₃) miktarı: <span id="vC">60</span>%</label><input type="range" id="sC" min="0" max="100" value="60">
    <label>🌡️ Su sıcaklığı: <span id="vT">25</span> °C</label><input type="range" id="sT" min="5" max="50" value="25">
    <div class="row"><button id="rec" class="btnp">＋ Ölçümü kaydet</button><button id="clr">Temizle</button></div>
    <svg id="chart" viewBox="0 0 300 170" style="width:100%;margin-top:10px;background:#fff;border-radius:10px;border:1px solid #e2e8f0"></svg>
    <div class="out" id="tbl"></div>`,
  init(a, panel) {
    const $ = id => panel.querySelector('#' + id);
    const st = { L: 60, C: 60, T: 25 };
    let data = window.__elodea || [];
    const rate = () => {
      const L = st.L / 100, C = .12 + .88 * st.C / 100;
      const T = st.T, tf = T <= 30 ? Math.max(0, (T - 2) / 28) : Math.max(0, 1 - Math.pow((T - 30) / 16, 2));
      return Math.round(60 * Math.min(L, C) * tf);
    };
    const limiting = () => {
      const L = st.L / 100, C = .12 + .88 * st.C / 100;
      if (st.L === 0) return 'Işık yok → fotosentez olmaz';
      if (st.T > 40) return 'Sıcaklık çok yüksek → enzimler bozuluyor';
      if (st.T < 12) return 'Sıcaklık düşük → enzimler yavaş';
      if (C < L - .05) return 'Sınırlayıcı faktör: CO₂';
      if (L < C - .05) return 'Sınırlayıcı faktör: ışık';
      return '';
    };
    const update = () => {
      for (const k of ['L', 'C', 'T']) { st[k] = +$('s' + k).value; $('v' + k).textContent = st[k]; }
      a.text('#rate', rate()); a.text('#limit', limiting());
      a.attr('#bulb', 'opacity', .25 + .75 * st.L / 100);
      a.attr('#beam', 'opacity', st.L / 100);
      a.text('#tempT', st.T + ' °C');
      const h = 20 + (st.T - 5) / 45 * 220; a.attr('#therm', 'y', 255 - h); a.attr('#therm', 'height', h);
    };
    const chart = () => {
      const svg = $('chart');
      let s = '<line x1="34" y1="140" x2="290" y2="140" stroke="#94a3b8"/><line x1="34" y1="10" x2="34" y2="140" stroke="#94a3b8"/>';
      s += '<text x="160" y="164" font-size="11" text-anchor="middle" fill="#475569">Işık şiddeti (%)</text><text x="12" y="80" font-size="11" text-anchor="middle" fill="#475569" transform="rotate(-90 12 80)">kabarcık/dk</text>';
      for (const v of [0, 50, 100]) s += `<text x="${34 + v * 2.5}" y="153" font-size="9" text-anchor="middle" fill="#64748b">${v}</text>`;
      for (const v of [0, 30, 60]) s += `<text x="30" y="${143 - v * 2.1}" font-size="9" text-anchor="end" fill="#64748b">${v}</text>`;
      const pts = [...data].sort((p, q) => p.L - q.L);
      if (pts.length > 1) s += `<polyline fill="none" stroke="#16a34a" stroke-width="2" points="${pts.map(p => `${34 + p.L * 2.5},${140 - p.r * 2.1}`).join(' ')}"/>`;
      pts.forEach(p => s += `<circle cx="${34 + p.L * 2.5}" cy="${140 - p.r * 2.1}" r="4" fill="#16a34a"/>`);
      svg.innerHTML = s;
      $('tbl').innerHTML = data.length ? `<b>Ölçümler:</b> ` + data.map(p => `ışık %${p.L} → ${p.r}`).join(' · ') + (new Set(data.map(p => p.C + '/' + p.T)).size > 1 ? '<br><span style="color:#b91c1c">⚠ CO₂ veya sıcaklığı değiştirdin! Kontrollü deneyde bunlar sabit kalmalı.</span>' : '') : '<span style="color:#64748b">Henüz ölçüm yok.</span>';
    };
    panel.addEventListener('input', update);
    $('rec').onclick = () => { data.push({ L: st.L, r: rate(), C: st.C, T: st.T }); window.__elodea = data; chart(); };
    $('clr').onclick = () => { data = []; window.__elodea = data; chart(); };
    update(); chart();
    // Kabarcıklar
    const tips = [[520, 250], [580, 270], [522, 350], [575, 320], [518, 400]];
    let acc = 0; const bubbles = [];
    a.loop(d => {
      acc += rate() / 60 * d / 1000 * 4;
      while (acc >= 1) {
        acc--;
        const [x, y] = tips[Math.floor(Math.random() * tips.length)];
        const c = a.el('circle', { cx: x, cy: y, r: 3 + Math.random() * 3, fill: '#fff', stroke: '#38bdf8', 'stroke-width': 1.5, opacity: .9 });
        bubbles.push({ c, x, y, v: .05 + Math.random() * .04, w: Math.random() * 6 });
      }
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i]; b.y -= b.v * d; b.w += d * .005;
        b.c.setAttribute('cy', b.y); b.c.setAttribute('cx', b.x + Math.sin(b.w) * 3);
        if (b.y < 160) { b.c.remove(); bubbles.splice(i, 1); }
      }
    });
  },
  async play(a) { a.say(cap('🔬', 'Kaydırıcıları değiştir ve kabarcık hızını izle. Sadece <b>ışığı</b> değiştirip ölçüm kaydet.')); },
};

/* ---------- Sahne 3: Nişasta (iyot) deneyi ---------- */
const LEAF = 'M450,90 C600,110 690,230 640,360 C600,430 500,450 450,440 C400,450 300,430 260,360 C210,230 300,110 450,90 Z';
const s3 = {
  title: 'Nişasta deneyi (iyot testi)',
  text: `<p><b>Soru:</b> Fotosentez için ışık gerekli midir?</p>
  <ol style="padding-left:20px;margin:0 0 10px"><li>Bitki 48 saat karanlıkta tutulur → yapraktaki <b>nişasta tükenir</b>.</li>
  <li>Yaprağın bir bölümü <b>folyo</b> ile kapatılır, bitki ışıkta bekletilir.</li>
  <li>Yaprak kaynar suda ve sıcak <b>alkolde</b> bekletilir → klorofil çıkar, yaprak solar.</li>
  <li><b>İyot</b> damlatılır: nişasta varsa <b>mavi-siyah</b> renk oluşur.</li></ol>
  <div class="key">Işık alan kısım mavi-siyah, folyolu kısım sarı-kahverengi → <b>Işık yoksa nişasta (glukoz) üretilmez.</b><br>Folyosuz kısımlar <b>kontrol</b> görevi görür.</div>`,
  svg: `
  <defs><clipPath id="leafClip"><path d="${LEAF}"/></clipPath></defs>
  <rect id="bg" width="900" height="520" fill="#f0f9ff" style="transition:fill 1s"/>
  <g clip-path="url(#leafClip)">
    <rect id="up" x="200" y="80" width="500" height="150" fill="#22c55e" style="transition:fill 1.6s"/>
    <rect id="band" x="200" y="230" width="500" height="90" fill="#22c55e" style="transition:fill 1.6s"/>
    <rect id="low" x="200" y="320" width="500" height="140" fill="#22c55e" style="transition:fill 1.6s"/>
  </g>
  <path d="${LEAF}" fill="none" stroke="#166534" stroke-width="4" id="leafEdge"/>
  <path d="M450,95 L450,440" stroke="#166534" stroke-width="3" opacity=".5"/>
  <path d="M450,440 L450,500" stroke="#166534" stroke-width="6"/>
  <g id="foil" class="h"><rect x="220" y="230" width="460" height="90" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
    <path d="M240,250 L660,250 M240,275 L660,275 M240,300 L660,300" stroke="#e2e8f0" stroke-width="3"/><text x="450" y="282" class="lbl c b" style="fill:#334155">alüminyum folyo</text></g>
  <text id="sun" x="110" y="110" font-size="70" text-anchor="middle" class="h">☀️</text>
  <text id="moon" x="110" y="110" font-size="60" text-anchor="middle" class="h">🌙</text>
  <g id="res" class="h">
    <line x1="660" y1="150" x2="760" y2="130" stroke="#1e1b4b" stroke-width="2"/><text x="765" y="126" class="lbl b">Mavi-siyah</text><text x="765" y="148" class="sm">nişasta VAR</text>
    <line x1="680" y1="275" x2="760" y2="275" stroke="#1e1b4b" stroke-width="2"/><text x="765" y="271" class="lbl b">Sarı-kahve</text><text x="765" y="293" class="sm">nişasta YOK</text>
  </g>
  <text id="stepT" x="450" y="50" class="ttl c"></text>`,
  async play(a) {
    const set = (id, c) => a.attr(id, 'fill', c);
    a.text('#stepT', '1. Karanlıkta 48 saat');
    a.say(cap(1, 'Bitki 48 saat <b>karanlıkta</b> bekletilir; yapraktaki nişasta harcanır.'));
    set('#bg', '#1e293b'); a.show('#moon'); a.attr('#stepT', 'style', 'fill:#fff');
    await a.wait(2800);
    a.hide('#moon'); set('#bg', '#f0f9ff'); a.attr('#stepT', 'style', '');
    a.text('#stepT', '2. Folyo + ışık');
    a.say(cap(2, 'Yaprağın ortası <b>folyoyla</b> kapatılır ve bitki birkaç saat <b>ışıkta</b> bekletilir.'));
    await a.show('#foil', 600); a.show('#sun');
    for (let k = 0; k < 8; k++) { const t = a.tok('ışık', 'light', 140, 120, { fs: 12 }); a.wait(k * 250).then(() => a.to(t, 300 + k * 45, 160 + (k % 3) * 100, 1000)).then(() => a.fade(t, 200)); }
    await a.wait(3200);
    a.hide('#sun');
    a.text('#stepT', '3. Kaynatma + alkol');
    a.say(cap(3, 'Folyo çıkarılır. Yaprak kaynar suda ve alkolde bekletilir; <b>klorofil çıkar</b>, yaprak solar.'));
    await a.hide('#foil', 500);
    ['#up', '#band', '#low'].forEach(s => set(s, '#fef9c3'));
    await a.wait(2600);
    a.text('#stepT', '4. İyot damlatılır');
    a.say(cap(4, '<b>İyot</b> çözeltisi damlatılır. Nişasta olan yerler <b>mavi-siyah</b> olur.'));
    for (let k = 0; k < 6; k++) { const d = a.tok('', '#92400e', 300 + k * 60, 40, { r: 7 }); a.wait(k * 150).then(() => a.to(d, 300 + k * 60, 200 + (k % 2) * 160, 700, a.E.lin)).then(() => d.remove()); }
    await a.wait(1400);
    set('#up', '#1e1b4b'); set('#low', '#1e1b4b'); set('#band', '#d97706');
    await a.wait(1600);
    await a.show('#res', 500);
    a.say(cap('✓', 'Sadece <b>ışık alan</b> kısımlarda nişasta oluştu. Sonuç: <b>Fotosentez için ışık gereklidir.</b>'));
  },
};

/* ---------- Sahne 4: Bromtimol mavisi (CO₂) ---------- */
const tubes = [
  { x: 210, t: 'A: Bitki + ışık', p: true, l: true, end: '#3b82f6' },
  { x: 450, t: 'B: Bitki + karanlık', p: true, l: false, end: '#eab308' },
  { x: 690, t: 'C: Bitki yok + ışık', p: false, l: true, end: '#eab308' },
];
const s4 = {
  title: 'CO₂ kullanımı (bromtimol mavisi)',
  text: `<p><b>Bromtimol mavisi</b> bir belirteçtir: CO₂ çoksa <b>sarı</b>, CO₂ azsa <b>mavi</b> renk alır.</p>
  <ul><li>Tüm tüplere CO₂ verilir (üflenir) → hepsi <b>sarı</b> olur.</li>
  <li><b>A</b> (bitki + ışık): bitki CO₂ kullanır → <b>maviye</b> döner.</li>
  <li><b>B</b> (bitki + karanlık): fotosentez yok, solunum var → <b>sarı</b> kalır.</li>
  <li><b>C</b> (bitkisiz): <b>kontrol grubu</b> → değişmez.</li></ul>
  <div class="key">Sonuç: Bitki ışıkta CO₂ kullanır. C tüpü, renk değişiminin bitkiden kaynaklandığını kanıtlar.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  ${tubes.map((t, i) => `
    <g>
      ${t.l ? `<text x="${t.x}" y="70" font-size="44" text-anchor="middle">☀️</text>` : `<rect x="${t.x - 70}" y="40" width="140" height="400" rx="16" fill="#1e293b" opacity=".85"/><text x="${t.x}" y="74" font-size="36" text-anchor="middle">🌙</text>`}
      <path d="M${t.x - 40},110 L${t.x - 40},370 a40,40 0 0,0 80,0 L${t.x + 40},110" fill="#e0f2fe" stroke="#64748b" stroke-width="4"/>
      <path id="liq${i}" d="M${t.x - 36},150 L${t.x - 36},370 a36,36 0 0,0 72,0 L${t.x + 36},150 Z" fill="#3b82f6" style="transition:fill 2s"/>
      ${t.p ? `<path d="M${t.x},400 C${t.x - 6},330 ${t.x + 8},260 ${t.x},180" stroke="#15803d" stroke-width="5" fill="none"/>${[200, 240, 280, 320, 360].map(y => `<ellipse cx="${t.x - 12}" cy="${y}" rx="12" ry="5" fill="#22c55e" transform="rotate(-25 ${t.x - 12} ${y})"/><ellipse cx="${t.x + 12}" cy="${y}" rx="12" ry="5" fill="#22c55e" transform="rotate(25 ${t.x + 12} ${y})"/>`).join('')}` : ''}
      <text x="${t.x}" y="470" class="lbl c b">${t.t}</text>
      ${i === 2 ? `<text x="${t.x}" y="494" class="sm c b" style="fill:#ea580c">(kontrol grubu)</text>` : ''}
    </g>`).join('')}
  <text id="clock" x="450" y="30" class="lbl c b"></text>`,
  async play(a) {
    a.say(cap(1, 'Üç tüpte de <b>bromtimol mavisi</b> var (başlangıçta mavi).'));
    await a.wait(1800);
    a.say(cap(2, 'Tüplere <b>CO₂ üflenir</b> → belirteç <b>sarıya</b> döner.'));
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) { const c = a.tok('CO₂', 'co2', tubes[i].x, 100); a.wait(k * 250).then(() => a.to(c, tubes[i].x, 250, 700)).then(() => a.fade(c, 200)); }
    await a.wait(1000);
    [0, 1, 2].forEach(i => a.attr('#liq' + i, 'fill', '#eab308'));
    await a.wait(2400);
    a.say(cap(3, 'Tüpler birkaç saat bekletilir…'));
    await a.count('#clock', 0, 4, 2500, v => '⏱ ' + v.toFixed(1).replace('.', ',') + ' saat');
    tubes.forEach((t, i) => a.attr('#liq' + i, 'fill', t.end));
    for (let k = 0; k < 4; k++) { const c = a.tok('CO₂', 'co2', tubes[0].x + (k % 2 ? 15 : -15), 330 - k * 30); a.to(c, tubes[0].x, 260, 800).then(() => a.fade(c, 300)); }
    await a.wait(1500);
    a.say(cap('✓', 'Sadece <b>A</b> maviye döndü: bitki <b>ışıkta CO₂ kullanır</b>. C tüpü değişmediği için sonuç güvenilirdir.'));
  },
};

App.add({
  id: 3, code: 'BİY.10.1.3', color: '#4f46e5', icon: '🧪',
  title: 'Fotosentezde Kullanılan ve Üretilen Maddeler: Kontrollü Deney', short: 'Kontrollü Deney',
  summary: 'Değişkenler, kontrol grubu ve sanal deneylerle fotosentezde kullanılan (CO₂, ışık) ve üretilen (O₂, nişasta) maddelerin kanıtlanması.',
  scenes: [s1, s2, s3, s4],
  quiz: [
    { q: 'Işık şiddetinin fotosentez hızına etkisini inceleyen bir deneyde bağımlı değişken hangisidir?', o: ['Işık şiddeti', 'Su sıcaklığı', 'Çıkan O₂ kabarcığı sayısı', 'Bitki türü'], a: 2, w: 'Ölçülen sonuç bağımlı değişkendir.' },
    { q: 'İyot testinde mavi-siyah renk neyin varlığını gösterir?', o: ['Glukoz', 'Nişasta', 'Protein', 'Klorofil'], a: 1, w: 'İyot nişasta ile mavi-siyah renk verir.' },
    { q: 'Bromtimol mavisi deneyinde bitkisiz tüpün görevi nedir?', o: ['Bağımsız değişken', 'Kontrol grubu', 'Bağımlı değişken', 'Hipotez'], a: 1, w: 'Renk değişiminin bitkiden kaynaklandığını göstermek için karşılaştırma yapılan gruptur.' },
    { q: 'CO₂ çok az iken ışık şiddetini artırmak fotosentez hızını neden artırmaz?', o: ['Işık zararlıdır', 'CO₂ sınırlayıcı faktördür', 'Sıcaklık düşer', 'Klorofil azalır'], a: 1, w: 'En az bulunan etken hızı sınırlar.' },
  ],
});
})();
