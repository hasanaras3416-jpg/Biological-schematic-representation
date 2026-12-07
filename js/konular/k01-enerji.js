(() => {
/* ============ 1. Canlılar İçin Enerjinin Gerekliliği ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;
const emo = (x, y, e, size = 64) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${e}</text>`;

/* ---------- Sahne 1: Enerji nereden gelir? ---------- */
const chain = [
  { x: 100, e: '☀️', n: 'Güneş', s: 'enerji kaynağı' },
  { x: 330, e: '🌿', n: 'Üretici', s: 'ototrof (fotosentez)' },
  { x: 560, e: '🐇', n: 'Birincil tüketici', s: 'heterotrof (otçul)' },
  { x: 790, e: '🦊', n: 'İkincil tüketici', s: 'heterotrof (etçil)' },
];
const s1 = {
  title: 'Enerji nereden gelir?',
  text: `<p>Yeryüzündeki enerjinin temel kaynağı <b>Güneş</b>’tir.</p>
  <ul><li><b>Ototroflar</b> (üreticiler) ışık enerjisini fotosentezle besindeki <b>kimyasal enerjiye</b> çevirir.</li>
  <li><b>Heterotroflar</b> (tüketiciler) bu enerjiyi besin yoluyla alır.</li>
  <li>Her basamakta enerjinin bir kısmı <b>ısı</b> olarak kaybolur; bu yüzden enerji döngü yapmaz, <b>akış</b> hâlindedir.</li></ul>
  <div class="key">Canlılar enerjiyi doğrudan kullanamaz; önce <b>ATP</b>’ye dönüştürür.</div>`,
  svg: `
  <rect width="900" height="520" fill="#f0f9ff"/>
  <rect y="360" width="900" height="160" fill="#dcfce7"/>
  ${chain.map((c, i) => `
    <g id="n${i}" ${i ? 'class="h"' : ''}>
      <circle cx="${c.x}" cy="250" r="62" fill="#fff" stroke="${i ? '#86efac' : '#fde047'}" stroke-width="4" filter="url(#sh)"/>
      ${emo(c.x, 272, c.e)}
      <text x="${c.x}" y="352" class="lbl c b">${c.n}</text>
      <text x="${c.x}" y="372" class="sm c">${c.s}</text>
      ${i ? `<rect x="${c.x - 50}" y="392" width="100" height="16" rx="8" fill="#fff" stroke="#cbd5e1"/><rect id="bar${i}" x="${c.x - 50}" y="392" width="0" height="16" rx="8" fill="#f97316"/>` : ''}
    </g>
    ${i < 3 ? `<path id="ar${i}" class="arr h" d="M${c.x + 70},250 L${chain[i + 1].x - 72},250"/>` : ''}`).join('')}
  <g id="sunrays" class="spin-slow">${[...Array(12)].map((_, k) => { const r = k * Math.PI / 6; return `<line x1="${100 + 68 * Math.cos(r)}" y1="${250 + 68 * Math.sin(r)}" x2="${100 + 80 * Math.cos(r)}" y2="${250 + 80 * Math.sin(r)}" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>`; }).join('')}</g>
  <text x="450" y="440" class="sm c h" id="barlbl">Turuncu çubuk: canlıya ulaşan enerji miktarı</text>
  <text x="450" y="60" class="ttl c">Enerji akışı: Güneş → Üretici → Tüketici</text>`,
  async play(a) {
    a.say(cap(1, 'Enerjinin kaynağı <b>Güneş</b>’tir.'));
    await a.wait(1200);
    const fills = [0, 100, 40, 14];
    for (let i = 1; i < 4; i++) {
      a.show('#ar' + (i - 1));
      await a.show('#n' + i, 500);
      a.show('#barlbl');
      a.say(cap(i + 1, i === 1 ? 'Üretici (bitki) ışık enerjisini <b>fotosentezle</b> besindeki kimyasal enerjiye çevirir.'
        : i === 2 ? 'Otçul, bitkiyi yiyerek enerjiyi alır. Bir kısmı <b>ısı</b> olarak kaybolur.'
          : 'Etçil, otçulu yer. Her basamakta enerji <b>azalır</b>.'));
      const n = i === 1 ? 8 : i === 2 ? 5 : 3;
      const ps = [];
      for (let k = 0; k < n; k++) {
        const t = a.tok('', 'energy', chain[i - 1].x + 30, 240 + (k % 3) * 10, { r: 7 });
        ps.push(a.wait(k * 160).then(() => a.to(t, chain[i].x - 30, 240 + (k % 3) * 10, 1100)).then(() => a.fade(t, 200)));
      }
      if (i > 1) for (let k = 0; k < 3; k++) a.wait(400 + k * 300).then(() => a.pop(chain[i - 1].x + (k - 1) * 30, 170, '🔥 ısı', '#fecaca', 1600));
      await Promise.all(ps);
      const bar = a.q('#bar' + i);
      await a.tween(600, p => bar.setAttribute('width', fills[i] * p));
      await a.wait(900);
    }
    a.say(cap('✓', 'Enerji <b>tek yönlü akar</b> ve her basamakta azalır. Canlılar aldıkları enerjiyi <b>ATP</b> olarak kullanır.'));
  },
};

/* ---------- Sahne 2: ATP ---------- */
const s2 = {
  title: 'ATP: enerji parası',
  text: `<p><b>ATP (Adenozin trifosfat)</b> hücrenin doğrudan kullandığı enerji molekülüdür.</p>
  <ul><li><b>Adenin</b> (azotlu organik baz) + <b>Riboz</b> (5C şeker) = <b>Adenozin</b></li>
  <li>Adenozine bağlı <b>3 fosfat</b> grubu</li>
  <li>Fosfatlar arasındaki bağlar <b>yüksek enerjilidir</b> (~).</li></ul>
  <div class="key"><b>ATP + H₂O → ADP + Pᵢ + Enerji</b> (hidroliz)<br><b>ADP + Pᵢ + Enerji → ATP + H₂O</b> (fosforilasyon)</div>
  <p>ATP depolanmaz; sürekli harcanır ve yeniden üretilir. Bu yüzden “enerji parası”na benzetilir.</p>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text id="title" x="450" y="60" class="ttl c">ATP (Adenozin trifosfat)</text>
  <line x1="260" y1="250" x2="300" y2="250" stroke="#475569" stroke-width="5"/>
  <line x1="372" y1="250" x2="415" y2="250" stroke="#475569" stroke-width="5"/>
  <path d="M480,250 q10,-12 20,0 t20,0" stroke="#dc2626" stroke-width="5" fill="none"/>
  <path id="bond3" d="M576,250 q10,-12 20,0 t20,0" stroke="#dc2626" stroke-width="5" fill="none"/>
  <g data-tip="<b>Adenin</b><br>Azotlu organik baz."><rect x="130" y="205" width="130" height="90" rx="16" fill="#60a5fa"/><text x="195" y="257" class="lbl c b wh">Adenin</text></g>
  <g data-tip="<b>Riboz</b><br>5 karbonlu şeker."><polygon points="336,195 380,228 364,285 308,285 292,228" fill="#34d399"/><text x="336" y="257" class="lbl c b wh">Riboz</text></g>
  <circle cx="448" cy="250" r="32" fill="#fbbf24"/><text x="448" y="257" class="lbl c b">P</text>
  <circle cx="544" cy="250" r="32" fill="#fbbf24"/><text x="544" y="257" class="lbl c b">P</text>
  <g id="p3"><circle cx="640" cy="250" r="32" fill="#fbbf24"/><text x="640" y="257" class="lbl c b">P</text></g>
  <g id="lAd" class="h"><path d="M135,320 q0,14 14,14 h172 q14,0 14,14 q0,-14 14,-14 h0 q14,0 14,-14" fill="none" stroke="#64748b" stroke-width="2"/><text x="256" y="372" class="lbl c b">Adenozin</text></g>
  <g id="lP" class="h"><path d="M418,190 q0,-14 14,-14 h92 q14,0 14,-14 q0,14 14,14 h92 q14,0 14,14" fill="none" stroke="#64748b" stroke-width="2"/><text x="544" y="148" class="lbl c b">3 fosfat grubu</text></g>
  <text id="lB" x="548" y="310" class="sm c b h" style="fill:#dc2626">~ yüksek enerjili bağlar</text>
  <g id="eqBox" class="h"><rect x="150" y="420" width="600" height="60" rx="14" fill="#0f172a"/><text id="eq" x="450" y="458" class="lbl c" style="fill:#fff">ATP + H₂O → ADP + Pᵢ + Enerji</text></g>`,
  async play(a) {
    a.say(cap(1, 'ATP üç kısımdan oluşur: <b>adenin</b>, <b>riboz</b> şekeri ve <b>3 fosfat</b>.'));
    await a.seq(['#lAd', '#lP', '#lB'], 500);
    const p3 = a.q('#p3');
    for (let r = 0; r < 2; r++) {
      a.say(cap(2, 'Son fosfat bağı koparsa (hidroliz) <b>enerji açığa çıkar</b> → ADP + Pᵢ'));
      a.text('#eq', 'ATP + H₂O → ADP + Pᵢ + Enerji'); a.show('#eqBox');
      await a.wait(800);
      a.hide('#bond3', 250);
      await a.tween(900, p => p3.setAttribute('transform', `translate(${150 * a.E.out(p)},0)`));
      a.text('#title', 'ADP (Adenozin difosfat) + Pᵢ');
      for (let k = 0; k < 6; k++) { const ang = k * 60; a.pop(600 + 40 * Math.cos(ang * Math.PI / 180), 250 + 40 * Math.sin(ang * Math.PI / 180), '⚡', '#fed7aa', 1200, { dy: -20 }); }
      a.pop(620, 180, 'Enerji → kas, taşıma, sentez…', 'energy', 2200, { dy: -30 });
      await a.wait(2600);
      a.say(cap(3, 'Besinlerden (solunumla) gelen enerjiyle fosfat geri bağlanır → <b>ATP yeniden oluşur</b>.'));
      a.text('#eq', 'ADP + Pᵢ + Enerji → ATP + H₂O');
      const en = a.tok('Enerji', 'energy', 870, 360);
      await a.appear(en);
      await a.to(en, 790, 260, 900);
      a.fade(en, 300);
      await a.tween(900, p => p3.setAttribute('transform', `translate(${150 * (1 - a.E.io(p))},0)`));
      await a.show('#bond3', 300);
      a.text('#title', 'ATP (Adenozin trifosfat)');
      await a.wait(1800);
    }
    a.say(cap('✓', 'ATP ⇄ ADP + Pᵢ döngüsü hücrede saniyede milyonlarca kez tekrarlanır.'));
  },
};

/* ---------- Sahne 3: Enerji nerelerde kullanılır? ---------- */
const uses = [
  ['🏃', 'Kas kasılması', 'hareket'], ['🚪', 'Aktif taşıma', 'madde pompalama'], ['🧱', 'Sentez olayları', 'büyüme ve onarım'],
  ['⚡', 'Sinir iletimi', 'uyartıların iletilmesi'], ['🌡️', 'Vücut sıcaklığı', 'kuş ve memelilerde ısı'], ['🧬', 'Hücre bölünmesi', 'üreme ve gelişme'],
];
const UP = [[150, 120], [150, 260], [150, 400], [750, 120], [750, 260], [750, 400]];
const s3 = {
  title: 'Enerji nerelerde kullanılır?',
  text: `<p>Canlılar yaşamsal olayların hepsi için enerjiye (ATP) ihtiyaç duyar:</p>
  <ul><li>Hareket ve kas kasılması</li><li>Aktif taşıma, endositoz, ekzositoz</li><li>Protein, yağ, DNA sentezi (büyüme ve onarım)</li><li>Sinir uyartılarının iletimi</li><li>Vücut sıcaklığının korunması</li><li>Hücre bölünmesi ve üreme</li><li>Biyolüminesans (ateş böceğinin ışık saçması)</li></ul>
  <div class="key">Enerji olmadan hücre yaşamını sürdüremez.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <circle cx="450" cy="260" r="80" fill="#facc15" stroke="#ca8a04" stroke-width="5" filter="url(#sh)"/>
  <text x="450" y="270" class="ttl c" style="fill:#422006;font-size:34px">ATP</text>
  ${uses.map((u, i) => { const [x, y] = UP[i]; return `
    <g id="u${i}" class="h"><rect x="${x - 125}" y="${y - 45}" width="250" height="90" rx="16" class="box" filter="url(#sh)"/>
    <text x="${x - 85}" y="${y + 15}" font-size="40" text-anchor="middle">${u[0]}</text>
    <text x="${x - 50}" y="${y - 4}" class="lbl b">${u[1]}</text><text x="${x - 50}" y="${y + 20}" class="sm">${u[2]}</text></g>`; }).join('')}`,
  async play(a) {
    a.say(cap(1, 'Hücre, ATP’deki enerjiyi farklı işler için harcar.'));
    await a.wait(900);
    for (let i = 0; i < 6; i++) {
      const [x, y] = UP[i];
      const t = a.tok('ATP', 'atp', 450, 260);
      await a.to(t, x + (x < 450 ? 125 : -125), y, 700);
      t.label('ADP + Pᵢ').color('adp');
      a.fade(t, 500);
      await a.show('#u' + i, 350);
      a.glowOn('#u' + i); a.wait(800).then(() => a.glowOn('#u' + i, false));
      a.say(cap(i + 2, `<b>${uses[i][1]}</b> → ${uses[i][2]}`));
      await a.wait(700);
    }
    a.say(cap('✓', 'Yaşamsal olayların hepsi ATP harcar.'));
  },
};

/* ---------- Sahne 4: ATP nasıl üretilir? ---------- */
const ways = [
  { x: 150, t: 'Fotofosforilasyon', w: 'Kloroplast', src: '☀️ Işık', col: '#16a34a', d: 'Fotosentezde ışık enerjisiyle' },
  { x: 450, t: 'Substrat düzeyinde', w: 'Sitoplazma, matriks', src: '🧪 Enzim', col: '#f59e0b', d: 'Bir molekülden fosfat aktarılarak' },
  { x: 750, t: 'Oksidatif', w: 'Mitokondri iç zarı', src: 'H⁺ akışı', col: '#9333ea', d: 'ETS ve ATP sentaz ile' },
];
const s4 = {
  title: 'ATP nasıl üretilir?',
  text: `<p>ADP’ye fosfat eklenmesine <b>fosforilasyon</b> denir. Üç yolu vardır:</p>
  <ul><li><b>Fotofosforilasyon:</b> Işık enerjisiyle, kloroplastta (fotosentez).</li>
  <li><b>Substrat düzeyinde fosforilasyon:</b> Enzimler bir molekülden fosfatı doğrudan ADP’ye aktarır (glikoliz, Krebs).</li>
  <li><b>Oksidatif fosforilasyon:</b> Elektron taşıma sistemi ve ATP sentaz ile, mitokondride.</li></ul>
  <div class="key">Bitkiler üç yolu da kullanır; hayvanlar fotofosforilasyon yapamaz.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <text x="450" y="50" class="ttl c">ADP + Pᵢ + Enerji → ATP</text>
  ${ways.map((w, i) => `
    <g id="w${i}" class="h">
      <rect x="${w.x - 135}" y="85" width="270" height="390" rx="20" fill="#fff" stroke="${w.col}" stroke-width="3" filter="url(#sh)"/>
      <rect x="${w.x - 135}" y="85" width="270" height="70" rx="20" fill="${w.col}"/><rect x="${w.x - 135}" y="130" width="270" height="25" fill="${w.col}"/>
      <text x="${w.x}" y="117" class="lbl c b wh">${w.t}</text><text x="${w.x}" y="142" class="sm c wh">fosforilasyon</text>
      <text x="${w.x}" y="190" class="sm c b">📍 ${w.w}</text>
      <text x="${w.x}" y="440" class="sm c">${w.d}</text>
    </g>`).join('')}`,
  async play(a) {
    for (let i = 0; i < 3; i++) {
      const w = ways[i];
      await a.show('#w' + i, 450);
      a.say(cap(i + 1, `<b>${w.t} fosforilasyon</b> — ${w.d.toLowerCase()} (${w.w}).`));
      const adp = a.tok('ADP', 'adp', w.x - 50, 290), p = a.tok('Pᵢ', 'gen', w.x + 50, 290);
      const src = a.tok(w.src, 'energy', w.x, 230);
      await Promise.all([a.appear(adp), a.appear(p), a.appear(src)]);
      await a.wait(500);
      await Promise.all([a.to(adp, w.x, 340, 800), a.to(p, w.x, 340, 800), a.to(src, w.x, 340, 800)]);
      p.remove(); src.remove(); adp.label('ATP').color('atp');
      a.flash(adp.g);
      await a.to(adp, w.x, 380, 500);
      await a.wait(700);
    }
    a.say(cap('✓', 'Üç yolun da sonucu aynıdır: <b>ADP + Pᵢ → ATP</b>. Fark, enerjinin kaynağıdır.'));
  },
};

App.add({
  id: 1, code: 'BİY.10.1.1', color: '#2563eb', icon: '🔋',
  title: 'Canlılar İçin Enerjinin Gerekliliği', short: 'Enerjinin Gerekliliği',
  summary: 'Enerjinin kaynağı, canlılar arasındaki akışı, ATP molekülü ve enerjinin kullanıldığı yaşamsal olaylar.',
  scenes: [s1, s2, s3, s4],
  quiz: [
    { q: 'Hücrenin doğrudan kullandığı enerji molekülü hangisidir?', o: ['Glukoz', 'ATP', 'Nişasta', 'Yağ'], a: 1, w: 'Hücre, besinlerdeki enerjiyi önce ATP’ye aktarır ve ATP’yi kullanır.' },
    { q: 'ATP’nin yapısında hangisi bulunmaz?', o: ['Adenin', 'Riboz', 'Deoksiriboz', 'Üç fosfat'], a: 2, w: 'ATP’de riboz şekeri bulunur; deoksiriboz DNA’nın şekeridir.' },
    { q: 'Enerjinin bir basamaktan diğerine geçerken azalmasının nedeni nedir?', o: ['Isı olarak kaybolması', 'Döngü yapması', 'Fotosentez', 'ATP’nin depolanması'], a: 0, w: 'Her basamakta enerjinin bir kısmı ısı olarak çevreye verilir.' },
    { q: 'Hangisi ATP harcanan bir olay değildir?', o: ['Kas kasılması', 'Aktif taşıma', 'Protein sentezi', 'Difüzyon'], a: 3, w: 'Difüzyon, yoğunluk farkıyla gerçekleşen pasif bir taşımadır; ATP harcanmaz.' },
  ],
});
})();
