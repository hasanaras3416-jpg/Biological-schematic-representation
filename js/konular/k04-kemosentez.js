(() => {
/* ============ 4. Işık Olmadan Yaşam: Kemosentez ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;

/* ---------- Sahne 1: Okyanus tabanı ---------- */
const worm = (x, h) => `<g><rect x="${x - 5}" y="${440 - h}" width="10" height="${h}" rx="5" fill="#f8fafc" stroke="#cbd5e1"/><ellipse cx="${x}" cy="${436 - h}" rx="12" ry="9" fill="#ef4444"/></g>`;
const s1 = {
  title: 'Okyanus tabanında yaşam',
  text: `<p>Okyanusun derinliklerine <b>güneş ışığı ulaşmaz</b>, yani fotosentez yapılamaz. Yine de burada zengin bir yaşam vardır!</p>
  <ul><li><b>Hidrotermal bacalar</b> sıcak ve <b>H₂S</b> (hidrojen sülfür) bakımından zengin su çıkarır.</li>
  <li><b>Kemosentetik bakteriler</b> bu kimyasallardan enerji elde edip besin üretir → <b>üreticidir</b>.</li>
  <li>Tüp solucanları, midyeler, yengeçler bu bakterilere bağlı yaşar.</li></ul>
  <div class="key">Bu ekosistemin enerji kaynağı Güneş değil, <b>kimyasal maddelerdir</b>.</div>`,
  svg: `
  <defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0369a1"/><stop offset=".35" stop-color="#0c4a6e"/><stop offset="1" stop-color="#020617"/></linearGradient>
  <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fef9c3" stop-opacity=".55"/><stop offset="1" stop-color="#fef9c3" stop-opacity="0"/></linearGradient></defs>
  <rect width="900" height="520" fill="url(#sea)"/>
  <polygon points="250,0 330,0 400,190 280,190" fill="url(#ray)"/><polygon points="420,0 480,0 520,170 440,170" fill="url(#ray)"/>
  <g font-size="13" fill="#bae6fd"><line x1="60" y1="20" x2="60" y2="440" stroke="#7dd3fc" stroke-width="2"/>
    <text x="70" y="30">0 m</text><text x="70" y="160">200 m — ışık biter</text><text x="70" y="300">1000 m</text><text x="70" y="430">2500 m</text></g>
  <path d="M0,440 Q120,420 240,445 T480,438 T720,446 T900,436 L900,520 L0,520 Z" fill="#292524"/>
  <polygon points="500,440 520,330 540,320 560,440" fill="#44403c"/><polygon points="660,440 672,360 690,352 706,440" fill="#57534e"/>
  <g id="smoke"></g>
  <g data-tip="<b>Tüp solucanları</b><br>Ağız ve sindirim kanalları yoktur; vücutlarındaki kemosentetik bakterilerin ürettiği besinle yaşar.">${worm(430, 70)}${worm(450, 90)}${worm(468, 60)}${worm(760, 80)}${worm(780, 64)}</g>
  <text x="600" y="470" font-size="30" text-anchor="middle">🦀</text><text x="830" y="468" font-size="24" text-anchor="middle">🦐</text><text x="390" y="466" font-size="24">🐚</text>
  <g id="bact"></g>
  <g id="L1" class="h"><rect x="560" y="200" width="220" height="50" rx="10" fill="#0f172a" stroke="#f97316"/><text x="670" y="222" class="sm c b" style="fill:#fdba74">Hidrotermal baca</text><text x="670" y="240" class="xs c" style="fill:#fed7aa">~350 °C, H₂S zengin su</text></g>
  <g id="L2" class="h"><rect x="300" y="280" width="220" height="50" rx="10" fill="#0f172a" stroke="#a3e635"/><text x="410" y="302" class="sm c b" style="fill:#bef264">Kemosentetik bakteriler</text><text x="410" y="320" class="xs c" style="fill:#d9f99d">üretici (besin yapar)</text></g>
  <g id="L3" class="h"><rect x="720" y="300" width="170" height="50" rx="10" fill="#0f172a" stroke="#f87171"/><text x="805" y="322" class="sm c b" style="fill:#fca5a5">Tüketiciler</text><text x="805" y="340" class="xs c" style="fill:#fecaca">solucan, yengeç, midye</text></g>`,
  async play(a) {
    const sm = a.q('#smoke'), bg = a.q('#bact');
    const parts = [];
    const bs = [...Array(26)].map(() => {
      const c = a.el('circle', { r: 3.5, fill: '#a3e635', filter: 'url(#glow)' }, bg);
      return { c, x: 400 + Math.random() * 400, y: 330 + Math.random() * 110, p: Math.random() * 6 };
    });
    a.loop(d => {
      if (Math.random() < d / 70) for (const vx of [530, 683]) {
        const c = a.el('circle', { cx: vx, cy: vx === 530 ? 322 : 354, r: 6, fill: '#1c1917', opacity: .8 }, sm);
        parts.push({ c, x: vx, y: vx === 530 ? 322 : 354, r: 6, o: .8, dx: (Math.random() - .5) * .03 });
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.y -= d * .05; p.x += p.dx * d; p.r += d * .02; p.o -= d * .00035;
        p.c.setAttribute('cy', p.y); p.c.setAttribute('cx', p.x); p.c.setAttribute('r', p.r); p.c.setAttribute('opacity', Math.max(0, p.o));
        if (p.o <= 0) { p.c.remove(); parts.splice(i, 1); }
      }
      for (const b of bs) { b.p += d * .003; b.c.setAttribute('cx', b.x + Math.sin(b.p) * 8); b.c.setAttribute('cy', b.y + Math.cos(b.p * 1.3) * 5); b.c.setAttribute('opacity', .5 + .5 * Math.sin(b.p * 2)); }
    });
    a.say(cap(1, 'Okyanus derinliklerine <b>güneş ışığı ulaşmaz</b>. Burada bitki yoktur.'));
    await a.wait(2500);
    a.say(cap(2, '<b>Hidrotermal bacalar</b> sıcak ve kimyasal maddelerce zengin su püskürtür.'));
    await a.show('#L1'); await a.wait(2200);
    a.say(cap(3, '<b>Kemosentetik bakteriler</b> bu kimyasallardan enerji alıp besin üretir.'));
    await a.show('#L2'); await a.wait(2200);
    a.say(cap(4, 'Diğer canlılar bu bakterilerle beslenir ya da onlarla <b>ortak yaşar</b>.'));
    await a.show('#L3'); await a.wait(1500);
    a.say(cap('✓', 'Işık olmadan da yaşam mümkündür: enerji kaynağı <b>kimyasal maddelerdir</b>.'));
  },
};

/* ---------- Sahne 2: Kemosentez mekanizması ---------- */
const TYPES = {
  kukurt: { n: 'Kükürt bakterileri', r: ['H₂S', 'O₂'], p: ['S', 'H₂O'], w: 'Hidrotermal bacalar, kükürtlü kaynaklar' },
  nitrit: { n: 'Nitrit bakterileri', r: ['NH₃', 'O₂'], p: ['NO₂⁻', 'H₂O'], w: 'Toprak (azot döngüsü)' },
  nitrat: { n: 'Nitrat bakterileri', r: ['NO₂⁻', 'O₂'], p: ['NO₃⁻'], w: 'Toprak — bitkiler nitratı kullanır' },
  demir: { n: 'Demir bakterileri', r: ['Fe²⁺', 'O₂'], p: ['Fe³⁺'], w: 'Demirce zengin sular' },
};
let cur = 'kukurt';
const s2 = {
  title: 'Kemosentez nasıl olur?',
  text: `<p><b>Kemosentez</b>, inorganik maddelerin <b>oksitlenmesiyle</b> açığa çıkan kimyasal enerjiyle CO₂ ve sudan organik madde üretilmesidir.</p>
  <ol style="padding-left:20px;margin:0 0 10px"><li><b>Enerji elde etme:</b> NH₃, H₂S, Fe²⁺ gibi maddeler O₂ ile tepkimeye girer → enerji açığa çıkar.</li>
  <li><b>Besin üretme:</b> Bu enerjiyle CO₂ + H₂O → organik madde (glukoz).</li></ol>
  <div class="key">Kemosentez yapan bakteriler <b>ototroftur</b> (kendi besinini üretir) ama <b>klorofil kullanmaz</b>.</div>
  <p>Aşağıdan bakteri türü seçebilirsin:</p>`,
  panel: `<div class="row" id="types">${Object.entries(TYPES).map(([k, t]) => `<button data-k="${k}" class="${k === cur ? 'on' : ''}">${t.n}</button>`).join('')}</div><p class="out" id="where"></p>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <rect x="30" y="80" width="380" height="330" rx="22" fill="#fff7ed" stroke="#fb923c" stroke-width="3"/>
  <text x="220" y="118" class="lbl c b" style="fill:#c2410c">1. Enerji elde etme</text><text x="220" y="140" class="sm c">inorganik madde + O₂ → enerji</text>
  <rect x="490" y="80" width="380" height="330" rx="22" fill="#f0fdf4" stroke="#22c55e" stroke-width="3"/>
  <text x="680" y="118" class="lbl c b" style="fill:#15803d">2. Besin üretme</text><text x="680" y="140" class="sm c">CO₂ + H₂O + enerji → glukoz</text>
  <path d="M412,250 L486,250" class="arr live"/>
  <text id="tname" x="450" y="50" class="ttl c">Kükürt bakterileri</text>
  <g id="eq1"><rect x="40" y="440" width="820" height="56" rx="14" fill="#0f172a"/><text id="eqT" x="450" y="475" class="lbl c" style="fill:#fff"></text></g>`,
  init(a, panel) {
    const upd = () => {
      const t = TYPES[cur];
      a.text('#tname', t.n);
      a.text('#eqT', `${t.r.join(' + ')} → ${t.p.join(' + ')} + ENERJİ   ⟹   CO₂ + H₂O + ENERJİ → Organik madde`);
      panel.querySelector('#where').innerHTML = '📍 Yaşadığı yer: <b>' + t.w + '</b>';
      panel.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === cur));
    };
    panel.querySelector('#types').onclick = e => { const b = e.target.closest('button'); if (b) { cur = b.dataset.k; upd(); } };
    upd();
  },
  async play(a) {
    let first = true;
    while (a.alive()) {
      const t = TYPES[cur];
      if (first) a.say(cap(1, `<b>${t.r[0]}</b>, oksijenle tepkimeye girer (oksitlenir).`));
      const r = t.r.map((l, i) => a.tok(l, i ? 'o2' : 'nh3', 120 + i * 200, 200, { fs: 16 }));
      await Promise.all(r.map(x => a.appear(x)));
      await Promise.all(r.map(x => a.to(x, 220, 240, 1000)));
      r.forEach(x => x.remove());
      const p = t.p.map((l, i) => a.tok(l, i ? 'h2o' : 'gen', 220, 240, { fs: 16 }));
      const en = a.tok('⚡ ENERJİ', 'energy', 220, 250, { fs: 16 });
      if (first) a.say(cap(2, 'Bu tepkimede <b>enerji</b> açığa çıkar.'));
      await Promise.all([...p.map((x, i) => a.to(x, 140 + i * 160, 360, 900)), a.appear(en)]);
      await a.wait(600);
      if (first) a.say(cap(3, 'Bakteri bu enerjiyle <b>CO₂ ve sudan</b> organik madde (glukoz) üretir.'));
      const c = a.tok('CO₂', 'co2', 600, 190, { fs: 16 }), w = a.tok('H₂O', 'h2o', 760, 190, { fs: 16 });
      await Promise.all([a.appear(c), a.appear(w), a.to(en, 680, 270, 1200)]);
      await Promise.all([a.to(c, 680, 270, 900), a.to(w, 680, 270, 900)]);
      c.remove(); w.remove(); en.remove();
      const g = a.tok('Glukoz (organik madde)', 'glu', 680, 270, { fs: 16 });
      await a.appear(g);
      await a.to(g, 680, 360, 700);
      if (first) a.say(cap('✓', 'Kemosentez = <b>kimyasal enerji</b> ile besin üretimi. Yukarıdan farklı bakteri türlerini seçebilirsin.'));
      first = false;
      await a.wait(1800);
      p.forEach(x => a.fade(x)); await a.fade(g);
      await a.wait(400);
    }
  },
};

/* ---------- Sahne 3: Azot döngüsündeki rolü ---------- */
const s3 = {
  title: 'Topraktaki kemosentez',
  text: `<p>Kemosentetik bakteriler sadece okyanus tabanında değil, <b>toprakta</b> da yaşar.</p>
  <ul><li>Ölü canlılar ve atıklar ayrışınca <b>amonyak (NH₃)</b> oluşur.</li>
  <li><b>Nitrit bakterileri:</b> NH₃ → NO₂⁻ (enerji kazanır)</li>
  <li><b>Nitrat bakterileri:</b> NO₂⁻ → NO₃⁻ (enerji kazanır)</li>
  <li>Bitkiler <b>nitratı (NO₃⁻)</b> kökleriyle alıp protein ve DNA yapımında kullanır.</li></ul>
  <div class="key">Bu olaya <b>nitrifikasyon</b> denir. Hem bakteri enerji kazanır hem de toprak verimli olur.</div>`,
  svg: `
  <rect width="900" height="200" fill="#e0f2fe"/><rect y="200" width="900" height="320" fill="#a16207"/><rect y="200" width="900" height="16" fill="#65a30d"/>
  <text x="140" y="190" font-size="50" text-anchor="middle">🍂</text><text x="140" y="120" class="sm c b">Ölü canlılar, atıklar</text>
  <g transform="translate(760,0)"><path d="M0,200 L0,80" stroke="#15803d" stroke-width="8"/><circle cx="0" cy="70" r="40" fill="#22c55e"/><circle cx="-30" cy="95" r="26" fill="#16a34a"/><circle cx="30" cy="95" r="26" fill="#16a34a"/>
    <path d="M0,215 L-30,300 M0,215 L0,320 M0,215 L30,300 M-15,260 L-50,280 M15,260 L50,285" stroke="#fef3c7" stroke-width="4" fill="none"/></g>
  <text x="760" y="350" class="sm c b" style="fill:#fef3c7">Bitki kökleri</text>
  ${[[160, 'NH₃', 'Amonyak', '#7c3aed'], [400, 'NO₂⁻', 'Nitrit', '#db2777'], [620, 'NO₃⁻', 'Nitrat', '#2563eb']].map(([x, f, n, c], i) => `
    <g id="m${i}" class="h"><circle cx="${x}" cy="290" r="44" fill="${c}" stroke="#fff" stroke-width="4"/><text x="${x}" y="292" class="lbl c b wh">${f}</text><text x="${x}" y="312" class="xs c wh">${n}</text></g>`).join('')}
  <g id="b0" class="h"><path d="M206,290 L354,290" class="arr" style="stroke:#fef3c7;marker-end:url(#arW)"/><text x="280" y="270" class="sm c b" style="fill:#fef3c7">Nitrit bakterisi</text><text x="280" y="320" class="xs c b" style="fill:#fde047">⚡ enerji</text></g>
  <g id="b1" class="h"><path d="M446,290 L574,290" class="arr" style="stroke:#fef3c7;marker-end:url(#arW)"/><text x="510" y="270" class="sm c b" style="fill:#fef3c7">Nitrat bakterisi</text><text x="510" y="320" class="xs c b" style="fill:#fde047">⚡ enerji</text></g>
  <g id="b2" class="h"><path d="M666,290 L726,270" class="arr" style="stroke:#fef3c7;marker-end:url(#arW)"/></g>
  <text x="450" y="470" class="lbl c b" style="fill:#fef3c7">TOPRAK</text>`,
  async play(a) {
    a.say(cap(1, 'Ölü canlılar ayrışınca toprağa <b>amonyak (NH₃)</b> karışır.'));
    await a.show('#m0'); await a.wait(1500);
    a.say(cap(2, '<b>Nitrit bakterileri</b> amonyağı nitrite çevirir ve <b>enerji</b> kazanır.'));
    await a.show('#b0'); a.pop(280, 340, '⚡', 'energy', 1400); await a.show('#m1'); await a.wait(1600);
    a.say(cap(3, '<b>Nitrat bakterileri</b> nitriti nitrata çevirir ve <b>enerji</b> kazanır.'));
    await a.show('#b1'); a.pop(510, 340, '⚡', 'energy', 1400); await a.show('#m2'); await a.wait(1600);
    a.say(cap(4, 'Bitkiler <b>nitratı</b> kökleriyle emer; protein ve DNA yapımında kullanır.'));
    await a.show('#b2');
    for (let k = 0; k < 4; k++) { const t = a.tok('NO₃⁻', '#2563eb', 620, 290, { fs: 12 }); a.wait(k * 350).then(() => a.to(t, 760, 180, 1200)).then(() => a.fade(t, 300)); }
    await a.wait(2000);
    a.say(cap('✓', 'Kemosentetik bakteriler <b>azot döngüsünün</b> önemli bir parçasıdır.'));
  },
};

/* ---------- Sahne 4: Karşılaştırma ---------- */
const s4 = {
  title: 'Fotosentez ve kemosentez',
  text: `<p><b>Benzerlikler:</b></p><ul><li>İkisi de <b>ototrof</b> canlılarda görülür (üreticiler).</li><li>İkisinde de CO₂ ve sudan <b>organik madde</b> üretilir.</li><li>İkisi de enzimlerle gerçekleşir.</li></ul>
  <p><b>Temel fark:</b> kullanılan <b>enerjinin kaynağı</b>.</p>`,
  html: `<div class="fadein">
  <table class="cmp"><thead><tr><th></th><th>🌿 Fotosentez</th><th>🌋 Kemosentez</th></tr></thead><tbody>
  <tr><th>Enerji kaynağı</th><td>Işık enerjisi</td><td>İnorganik maddelerin oksitlenmesinden açığa çıkan kimyasal enerji</td></tr>
  <tr><th>Yapan canlılar</th><td>Bitkiler, algler, siyanobakteriler, bazı protistler</td><td>Bazı bakteriler ve arkeler</td></tr>
  <tr><th>Klorofil</th><td class="yes">Gerekli</td><td class="no">Gerekmez</td></tr>
  <tr><th>Işık</th><td class="yes">Gerekli</td><td class="no">Gerekmez</td></tr>
  <tr><th>Hammaddeler</th><td>CO₂ + H₂O</td><td>CO₂ + H₂O (+ NH₃, H₂S, Fe²⁺ vb.)</td></tr>
  <tr><th>Ürünler</th><td>Organik madde + O₂</td><td>Organik madde (O₂ çıkmaz)</td></tr>
  <tr><th>Ortam</th><td>Işık alan yerler</td><td>Okyanus tabanı, toprak, kaplıcalar</td></tr>
  <tr><th>Beslenme tipi</th><td colspan="2" style="text-align:center"><b>İkisi de ototrof (üretici)</b></td></tr>
  </tbody></table></div>`,
};

App.add({
  id: 4, code: 'BİY.10.1.4', color: '#1e3a8a', icon: '🌋',
  title: 'Işık Olmadan Yaşam', short: 'Işık Olmadan Yaşam',
  summary: 'Güneş ışığının ulaşmadığı ortamlarda kemosentez yapan bakterilerin kimyasal enerjiyle besin üretmesi.',
  scenes: [s1, s2, s3, s4],
  quiz: [
    { q: 'Kemosentezde kullanılan enerji nereden gelir?', o: ['Güneş ışığından', 'İnorganik maddelerin oksitlenmesinden', 'ATP’nin sentezinden', 'Glukozun yıkılmasından'], a: 1, w: 'NH₃, H₂S, Fe²⁺ gibi maddelerin oksitlenmesi enerji verir.' },
    { q: 'Hidrotermal baca ekosisteminde üretici hangisidir?', o: ['Tüp solucanı', 'Yengeç', 'Kemosentetik bakteriler', 'Midye'], a: 2, w: 'Bakteriler kimyasal enerjiyle besin üretir.' },
    { q: 'Hangisi hem fotosentezde hem kemosentezde ortaktır?', o: ['Klorofil kullanılması', 'Işık gerekmesi', 'O₂ açığa çıkması', 'CO₂’den organik madde üretilmesi'], a: 3, w: 'İkisi de CO₂ ve sudan organik madde üretir.' },
  ],
});
})();
