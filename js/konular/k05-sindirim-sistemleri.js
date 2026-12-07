(() => {
/* ============ 5. Sindirim Sistemlerini Karşılaştırma ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;

/* ---------- Sahne 1: Hücre içi / hücre dışı ---------- */
const AMIP = 'M150,230 C170,170 260,160 300,200 C340,230 350,300 310,340 C270,380 190,380 160,340 C130,310 135,260 150,230 Z';
const s1 = {
  title: 'Hücre içi ve hücre dışı sindirim',
  text: `<p><b>Hücre içi sindirim:</b> Besin hücre içine alınır (endositoz), <b>besin kofulu</b> oluşur, <b>lizozom</b> enzimleriyle sindirilir. Ör: amip, paramesyum.</p>
  <p><b>Hücre dışı sindirim:</b> Enzimler hücre dışına, bir boşluğa veya kanala salgılanır. Besin orada küçük parçalara ayrılır, sonra hücrelere emilir. Ör: solucan, kuş, insan.</p>
  <div class="key">Hücre dışı sindirim sayesinde hücreden <b>çok daha büyük</b> besinler sindirilebilir.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <line x1="450" y1="30" x2="450" y2="490" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="8 8"/>
  <text x="225" y="60" class="ttl c">Hücre içi</text><text x="225" y="84" class="sm c">amip, paramesyum</text>
  <text x="675" y="60" class="ttl c">Hücre dışı</text><text x="675" y="84" class="sm c">sindirim boşluğu / kanalı</text>
  <path id="amip" d="${AMIP}" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>
  <circle cx="220" cy="300" r="22" fill="#c4b5fd" stroke="#7c3aed" stroke-width="2"/><text x="220" y="305" class="xs c b" style="fill:#4c1d95">çekirdek</text>
  <circle id="vac" cx="255" cy="240" r="30" fill="none" stroke="#0369a1" stroke-width="3" stroke-dasharray="5 4" class="h"/>
  <text id="vacL" x="255" y="190" class="sm c b h">besin kofulu</text>
  <text x="225" y="430" class="sm c">Sindirim hücrenin içinde</text>
  <rect x="520" y="130" width="310" height="300" rx="20" fill="#fef3c7"/>
  ${[0, 1, 2, 3, 4].map(i => `<rect x="${528 + i * 60}" y="380" width="56" height="46" rx="10" fill="#fda4af" stroke="#e11d48" stroke-width="2"/>`).join('')}
  ${[0, 1, 2, 3].map(i => `<rect x="526" y="${138 + i * 60}" width="46" height="56" rx="10" fill="#fda4af" stroke="#e11d48" stroke-width="2"/>`).join('')}
  <text x="700" y="160" class="sm c b" style="fill:#92400e">sindirim boşluğu</text>
  <text x="675" y="460" class="sm c">Enzimler dışarı salgılanır</text>`,
  async play(a) {
    a.say(cap(1, '<b>Amip</b> besini yalancı ayaklarıyla sarar ve içine alır.'));
    const f = a.tok('besin', 'food', 380, 150);
    await a.appear(f);
    await a.to(f, 255, 240, 1600);
    await a.show(['#vac', '#vacL'].map(a.q), 400);
    a.say(cap(2, '<b>Lizozomlar</b> besin kofuluyla birleşir; enzimler besini parçalar.'));
    const lys = [[180, 220], [300, 300], [260, 330]].map(([x, y]) => a.tok('', 'enz', x, y, { r: 10 }));
    await Promise.all(lys.map(l => a.to(l, 255, 240, 1200)));
    lys.forEach(l => l.remove());
    await a.tween(1000, p => f.pos(f.x, f.y, 1 - .7 * p));
    f.remove(); a.hide(['#vac', '#vacL'].map(a.q));
    for (let k = 0; k < 6; k++) { const d = a.tok('', 'food', 255, 240, { r: 5 }); a.to(d, 180 + Math.random() * 120, 220 + Math.random() * 120, 900); }
    await a.wait(1200);
    a.say(cap(3, '<b>Hücre dışı</b>: Hücreler enzimlerini boşluğa salgılar.'));
    const big = a.tok('büyük besin', 'food', 720, 260, { fs: 18 });
    await a.appear(big);
    const enz = [];
    for (let i = 0; i < 6; i++) { const e = a.tok('', 'enz', 556 + (i % 5) * 60, i < 5 ? 378 : 250, { r: 8 }); enz.push(e); a.to(e, 690 + Math.random() * 60, 250 + Math.random() * 30, 1200); }
    await a.wait(1400);
    enz.forEach(e => e.remove());
    a.say(cap(4, 'Besin <b>küçük parçalara</b> ayrılır ve hücrelere <b>emilir</b>.'));
    big.remove();
    const bits = [];
    for (let i = 0; i < 10; i++) { const b = a.tok('', 'food', 720, 260, { r: 6 }); bits.push(b); a.to(b, 640 + Math.random() * 160, 220 + Math.random() * 100, 700); }
    await a.wait(1000);
    await Promise.all(bits.map((b, i) => a.to(b, i % 2 ? 556 + (i % 5) * 60 : 549, i % 2 ? 400 : 160 + (i % 4) * 60, 1000)));
    a.say(cap('✓', 'Hücre içinde: kofulda sindirim. Hücre dışında: boşlukta/kanalda sindirim.'));
  },
};

/* ---------- Sahne 2: Hidra ---------- */
const HYDRA = 'M380,170 C380,260 395,360 420,450 L480,450 C505,360 520,260 520,170 Z';
const s2 = {
  title: 'Hidra: tek açıklıklı sistem',
  text: `<p>Hidrada sindirim için <b>gastrovasküler boşluk</b> bulunur.</p>
  <ul><li>Besin <b>dokunaçlarla</b> yakalanır, <b>ağızdan</b> alınır.</li>
  <li>Boşlukta enzimlerle kısmen sindirilir (<b>hücre dışı</b>).</li>
  <li>Küçük parçalar hücrelere alınıp sindirim tamamlanır (<b>hücre içi</b>).</li>
  <li>Sindirilmeyen artıklar <b>yine ağızdan</b> atılır.</li></ul>
  <div class="key">Tek açıklık olduğu için besin alımı ve atık atımı <b>aynı anda olamaz</b>.</div>`,
  svg: `
  <rect width="900" height="520" fill="#ecfeff"/>
  ${[[-1, 0], [1, 0], [-1, 1], [1, 1]].map(([s, k]) => `<path d="M${450 + s * 50},172 C${450 + s * (110 + k * 40)},${110 - k * 20} ${450 + s * (150 + k * 50)},${60 + k * 30} ${450 + s * (210 + k * 30)},${80 + k * 60}" stroke="#16a34a" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}
  <path d="${HYDRA}" fill="#4ade80" stroke="#15803d" stroke-width="5"/>
  <path d="M410,190 C410,270 420,350 438,430 L462,430 C480,350 490,270 490,190 Z" fill="#fef9c3" stroke="#a3e635" stroke-width="2"/>
  <ellipse cx="450" cy="172" rx="40" ry="8" fill="#fef9c3" stroke="#15803d" stroke-width="3"/>
  <text x="600" y="40" class="lbl b">Dokunaçlar</text><line x1="595" y1="45" x2="560" y2="80" stroke="#334155" stroke-width="2"/>
  <text x="250" y="160" class="lbl r b">Ağız (tek açıklık)</text><line x1="255" y1="155" x2="405" y2="170" stroke="#334155" stroke-width="2"/>
  <text x="600" y="320" class="lbl b">Gastrovasküler boşluk</text><line x1="595" y1="315" x2="470" y2="320" stroke="#334155" stroke-width="2"/>
  <text x="600" y="420" class="lbl b">Vücut hücreleri</text><line x1="595" y1="415" x2="505" y2="400" stroke="#334155" stroke-width="2"/>`,
  async play(a) {
    a.say(cap(1, 'Hidra besini (küçük bir su canlısı) <b>dokunaçlarıyla</b> yakalar.'));
    const f = a.tok('besin', 'food', 720, 120);
    await a.appear(f);
    await a.to(f, 650, 140, 900);
    await a.along(f, 'M650,140 C560,110 480,120 450,172', 1500);
    a.say(cap(2, 'Besin <b>ağızdan</b> gastrovasküler boşluğa girer; enzimler salgılanır.'));
    await a.to(f, 450, 300, 1200);
    for (let i = 0; i < 4; i++) { const e = a.tok('', 'enz', i % 2 ? 488 : 412, 240 + i * 40, { r: 7 }); a.to(e, 450, 300, 900).then(() => e.remove()); }
    await a.wait(1100);
    a.say(cap(3, 'Besin parçalanır (<b>hücre dışı</b>); parçalar hücrelere alınır (<b>hücre içi</b>).'));
    f.remove();
    const bits = [...Array(8)].map(() => a.tok('', 'food', 450, 300, { r: 6 }));
    await Promise.all(bits.map((b, i) => a.to(b, 440 + Math.random() * 20, 260 + Math.random() * 80, 600)));
    await Promise.all(bits.slice(0, 6).map((b, i) => a.to(b, i % 2 ? 494 : 408, 230 + i * 30, 1000)));
    bits.slice(0, 6).forEach(b => a.fade(b));
    a.say(cap(4, 'Sindirilemeyen artıklar <b>yine ağızdan</b> dışarı atılır.'));
    const w = bits.slice(6);
    await Promise.all(w.map((b, i) => a.to(b, 445 + i * 10, 172, 1500)));
    await Promise.all(w.map((b, i) => a.to(b, 300 - i * 30, 250, 1200)));
    w.forEach(b => b.color('#78716c'));
    a.say(cap('✓', 'Hidrada giriş ve çıkış <b>aynı açıklıktan</b> olur.'));
  },
};

/* ---------- Tüp şeklinde sindirim kanalı (solucan, kuş) ---------- */
function tube(organs) {
  let x = 50, s = '', pos = [];
  organs.forEach((o, i) => {
    const h = o.h || 40;
    s += `<g id="o${i}" data-tip="<b>${o.n}</b><br>${o.d}"><rect x="${x}" y="${260 - h / 2}" width="${o.w}" height="${h}" rx="${Math.min(18, h / 2)}" fill="${o.c}" stroke="#7c2d12" stroke-width="2"/></g>`;
    s += `<text x="${x + o.w / 2}" y="${260 + h / 2 + 26}" class="sm c b">${o.n}</text>`;
    pos.push(x + o.w / 2);
    x += o.w;
  });
  return { s, pos };
}
const WORM = [
  { n: 'Ağız', w: 50, c: '#fecaca', d: 'Besin (toprak, çürümüş yaprak) alınır.' },
  { n: 'Yutak', w: 70, c: '#fda4af', d: 'Kaslı yapısıyla besini emer.' },
  { n: 'Yemek borusu', w: 110, c: '#fecaca', d: 'Besini kursağa iletir.' },
  { n: 'Kursak', w: 90, h: 70, c: '#fdba74', d: 'Besin geçici olarak depolanır ve yumuşar.' },
  { n: 'Taşlık', w: 90, h: 80, c: '#a8a29e', d: 'Kaslı duvarı ve kum taneleriyle besini öğütür (mekanik sindirim).' },
  { n: 'Bağırsak', w: 330, c: '#fde68a', d: 'Kimyasal sindirim ve emilim gerçekleşir.' },
  { n: 'Anüs', w: 50, c: '#d6d3d1', d: 'Sindirilmeyen artıklar atılır.' },
];
const BIRD = [
  { n: 'Gaga', w: 60, c: '#fde68a', d: 'Dişler yoktur, besin bütün yutulur.' },
  { n: 'Yemek borusu', w: 100, c: '#fecaca', d: 'Besini iletir.' },
  { n: 'Kursak', w: 90, h: 72, c: '#fdba74', d: 'Besin depolanır ve ıslanarak yumuşar.' },
  { n: 'Bezli mide', w: 90, h: 58, c: '#fda4af', d: 'Sindirim enzimleri salgılanır (kimyasal sindirim başlar).' },
  { n: 'Taşlık', w: 100, h: 86, c: '#a8a29e', d: 'Kalın kaslı duvarı ve yutulan küçük taşlarla besini öğütür. Dişlerin görevini yapar.' },
  { n: 'İnce bağırsak', w: 200, c: '#fde68a', d: 'Kimyasal sindirim tamamlanır, emilim olur.' },
  { n: 'Kalın bağ.', w: 80, c: '#fcd34d', d: 'Su emilir.' },
  { n: 'Kloak', w: 60, c: '#d6d3d1', d: 'Sindirim, boşaltım ve üreme kanallarının ortak açıldığı yer.' },
];
function tubeScene(title, emoji, organs, text, intro, steps, done) {
  const t = tube(organs);
  return {
    title, text,
    svg: `<rect width="900" height="520" fill="#fffbeb"/>
      <text x="60" y="110" font-size="64">${emoji}</text>
      <text x="150" y="88" class="ttl">${title}</text><text x="150" y="114" class="sm">ağızdan anüse tek yönlü sindirim kanalı</text>
      <path d="M50,200 L850,200 M50,320 L850,320" stroke="#e7e5e4" stroke-width="2" stroke-dasharray="4 6"/>
      ${t.s}
      <text x="50" y="440" class="sm b" style="fill:#16a34a">Giriş →</text><text x="850" y="440" class="sm r b" style="fill:#b91c1c">→ Çıkış</text>`,
    async play(a) {
      a.say(cap(0, intro));
      const f = a.tok('besin', 'food', 30, 260);
      await a.appear(f);
      for (let i = 0; i < organs.length; i++) {
        await a.to(f, t.pos[i], 260, i ? 1000 : 600);
        a.glowOn('#o' + i);
        a.say(cap(i + 1, `<b>${organs[i].n}:</b> ${steps && steps[i] || organs[i].d}`));
        if (/Taşlık/.test(organs[i].n)) { for (let k = 0; k < 6; k++) { await a.tween(120, p => f.pos(t.pos[i] + Math.sin(p * Math.PI * 2) * 6, 260)); } f.label('ezilmiş'); }
        if (/Bağırsak|İnce/.test(organs[i].n)) { for (let k = 0; k < 5; k++) { const d = a.tok('', 'food', t.pos[i], 260, { r: 5 }); a.to(d, t.pos[i] + (k - 2) * 20, 200, 900).then(() => a.fade(d, 300)); } f.label('artık').color('#78716c'); }
        await a.wait(1500);
        a.glowOn('#o' + i, false);
      }
      await a.to(f, 880, 260, 800);
      f.remove();
      a.say(cap('✓', done));
    },
  };
}
const s3 = tubeScene('Toprak solucanı', '🪱', WORM,
  `<p>Toprak solucanında <b>iki açıklıklı</b> (ağız ve anüs) <b>tam sindirim kanalı</b> vardır.</p>
  <ul><li><b>Kursak:</b> besin depolanır.</li><li><b>Taşlık:</b> besin öğütülür (mekanik sindirim).</li><li><b>Bağırsak:</b> kimyasal sindirim ve emilim.</li></ul>
  <div class="key">Besin tek yönde ilerler; farklı bölümler farklı görevler üstlenir. Sindirim <b>hücre dışıdır</b>.</div>`,
  'Toprak solucanı toprakla birlikte çürümüş bitki parçalarını yutar.', null,
  'Solucanda besin <b>ağızdan girer, anüsten çıkar</b>. Sindirim kanalının bölümleri iş bölümü yapar.');
const s4 = tubeScene('Kuşlar', '🐔', BIRD,
  `<p>Kuşlarda <b>diş yoktur</b>. Besinler bütün olarak yutulur.</p>
  <ul><li><b>Kursak:</b> besin depolanır, yumuşar.</li><li><b>Bezli mide:</b> enzim salgılanır.</li><li><b>Taşlık:</b> kaslı yapı ve küçük taşlarla öğütme (dişlerin görevi).</li><li><b>Kloak:</b> ortak açıklık.</li></ul>
  <div class="key">Tohumla beslenen kuşlarda taşlık daha gelişmiştir.</div>`,
  'Kuş besini gagasıyla alır ve çiğnemeden yutar.', null,
  'Kuşlarda <b>taşlık</b>, dişlerin yaptığı öğütme işini üstlenir.');

/* ---------- Sahne 5: Geviş getirenler ---------- */
const CH = { isk: [250, 360], bor: [240, 200], kir: [560, 200], sir: [640, 360] };
const s5 = {
  title: 'Geviş getirenler (inek)',
  text: `<p>İnek, koyun, keçi gibi otçulların midesi <b>4 bölmelidir</b>.</p>
  <ul><li><b>İşkembe:</b> En büyük bölme. Buradaki <b>mikroorganizmalar</b> selülozu sindirir.</li>
  <li><b>Börkenek:</b> Besin topak hâline getirilip <b>ağza geri gönderilir</b> (geviş getirme).</li>
  <li><b>Kırkbayır:</b> Su emilir.</li>
  <li><b>Şirden:</b> Asıl midedir; sindirim enzimleri salgılanır.</li></ul>
  <div class="key">Memeliler <b>selülaz</b> enzimi üretemez. Selülozu, işkembedeki bakteri ve tek hücreliler sindirir (ortak yaşam).</div>`,
  svg: `
  <rect width="900" height="520" fill="#f7fee7"/>
  <text x="90" y="95" font-size="64" text-anchor="middle">🐄</text><text x="90" y="125" class="sm c b">Ağız</text>
  <path d="M130,80 C300,70 400,80 420,120 L420,250" stroke="#fecaca" stroke-width="26" fill="none" stroke-linecap="round"/>
  <text x="300" y="66" class="sm c b">Yemek borusu</text>
  <g data-tip="<b>İşkembe (rumen)</b><br>Mikroorganizmalarla selüloz sindirimi."><ellipse cx="${CH.isk[0]}" cy="${CH.isk[1]}" rx="150" ry="100" fill="#bbf7d0" stroke="#15803d" stroke-width="4"/></g>
  <text x="${CH.isk[0]}" y="${CH.isk[1] + 60}" class="lbl c b">1. İşkembe</text>
  <g data-tip="<b>Börkenek</b><br>Besin topakları ağza geri gönderilir."><ellipse cx="${CH.bor[0]}" cy="${CH.bor[1]}" rx="70" ry="50" fill="#d9f99d" stroke="#4d7c0f" stroke-width="4"/></g>
  <text x="${CH.bor[0]}" y="${CH.bor[1] - 60}" class="lbl c b">2. Börkenek</text>
  <g data-tip="<b>Kırkbayır</b><br>Yaprak gibi katlanmış duvarlar; su emilir."><ellipse cx="${CH.kir[0]}" cy="${CH.kir[1]}" rx="70" ry="55" fill="#fef08a" stroke="#a16207" stroke-width="4"/></g>
  <text x="${CH.kir[0]}" y="${CH.kir[1] - 64}" class="lbl c b">3. Kırkbayır</text>
  <g data-tip="<b>Şirden</b><br>Gerçek mide; enzimlerle kimyasal sindirim."><ellipse cx="${CH.sir[0]}" cy="${CH.sir[1]}" rx="90" ry="65" fill="#fecdd3" stroke="#be123c" stroke-width="4"/></g>
  <text x="${CH.sir[0]}" y="${CH.sir[1] + 90}" class="lbl c b">4. Şirden (asıl mide)</text>
  <path d="M728,370 C780,380 800,420 860,420" stroke="#fde68a" stroke-width="22" fill="none" stroke-linecap="round"/><text x="820" y="460" class="sm c b">Bağırsak</text>
  <path id="gevis" d="M190,170 C140,130 120,140 100,135" class="arr h" style="stroke:#dc2626;stroke-dasharray:6 5;marker-end:url(#arR)"/>
  <text id="gevisL" x="150" y="190" class="sm b h" style="fill:#dc2626">geviş (ağza geri)</text>`,
  async play(a) {
    const f = a.tok('ot', 'food', 90, 140);
    await a.appear(f);
    a.say(cap(1, 'İnek otu az çiğner ve yutar. Besin önce <b>işkembeye</b> gider.'));
    await a.along(f, 'M130,80 C300,70 400,80 420,120 L420,250 C380,330 300,360 250,360', 2400);
    a.say(cap(2, 'İşkembedeki <b>mikroorganizmalar</b> selülozu parçalar.'));
    for (let k = 0; k < 8; k++) { const m = a.tok('', 'enz', 160 + Math.random() * 180, 310 + Math.random() * 90, { r: 5 }); a.to(m, 250 + (Math.random() - .5) * 40, 360 + (Math.random() - .5) * 30, 1500).then(() => a.fade(m, 300)); }
    await a.wait(2000);
    a.say(cap(3, '<b>Börkenekte</b> besin topak hâline gelir…'));
    await a.to(f, ...CH.bor, 1200);
    f.label('topak');
    await a.wait(800);
    a.say(cap(4, '…ve <b>ağza geri gönderilir</b>. İnek bunu tekrar çiğner: <b>geviş getirme</b>.'));
    await a.show(['#gevis', '#gevisL'].map(a.q), 400);
    await a.to(f, 90, 140, 1300);
    for (let k = 0; k < 4; k++) await a.tween(160, p => f.pos(90 + Math.sin(p * Math.PI * 2) * 6, 140));
    f.label('çiğnenmiş');
    a.say(cap(5, 'İyice çiğnenen besin bu kez <b>kırkbayıra</b> gider; burada <b>su emilir</b>.'));
    await a.along(f, 'M130,80 C300,70 400,80 420,120 L420,180 C460,200 520,200 560,200', 2000);
    await a.wait(1200);
    a.say(cap(6, '<b>Şirden</b>: Asıl mide. Enzimlerle kimyasal sindirim olur, sonra bağırsağa geçer.'));
    await a.to(f, ...CH.sir, 1200);
    await a.wait(1400);
    await a.along(f, 'M640,360 C700,365 780,380 860,420', 1300);
    a.say(cap('✓', 'Sıra: Ağız → İşkembe → Börkenek → <b>Ağız (geviş)</b> → Kırkbayır → Şirden → Bağırsak'));
  },
};

/* ---------- Sahne 6: Karşılaştırma ---------- */
const s6 = {
  title: 'Karşılaştırma tablosu',
  text: `<p>Canlıların sindirim sistemleri <b>beslenme şekillerine</b> göre farklılaşmıştır.</p>
  <div class="key"><b>Otçul ve etçil memeliler:</b><br>• Otçullarda bağırsak <b>uzundur</b> (selülozun sindirimi zordur); öğütücü azı dişleri gelişmiştir.<br>• Etçillerde bağırsak <b>kısadır</b>; köpek dişleri gelişmiştir.</div>`,
  html: `<div class="fadein"><table class="cmp"><thead><tr><th></th><th>Hidra</th><th>Toprak solucanı</th><th>Kuş</th><th>Geviş getiren</th><th>İnsan</th></tr></thead><tbody>
  <tr><th>Sindirim şekli</th><td>Hücre dışı + hücre içi</td><td>Hücre dışı</td><td>Hücre dışı</td><td>Hücre dışı (+ mikroorganizmalar)</td><td>Hücre dışı</td></tr>
  <tr><th>Açıklık</th><td>Tek (ağız)</td><td>İki (ağız, anüs)</td><td>İki (ağız, kloak)</td><td>İki (ağız, anüs)</td><td>İki (ağız, anüs)</td></tr>
  <tr><th>Kursak</th><td class="no">Yok</td><td class="yes">Var</td><td class="yes">Var</td><td class="no">Yok</td><td class="no">Yok</td></tr>
  <tr><th>Taşlık</th><td class="no">Yok</td><td class="yes">Var</td><td class="yes">Var</td><td class="no">Yok</td><td class="no">Yok</td></tr>
  <tr><th>Mekanik sindirim</th><td>—</td><td>Taşlık</td><td>Taşlık (dişsiz)</td><td>Dişler + geviş</td><td>Dişler, mide</td></tr>
  <tr><th>Özel yapı</th><td>Gastrovasküler boşluk</td><td>Kursak, taşlık</td><td>Kursak, bezli mide, taşlık, kloak</td><td>4 bölmeli mide</td><td>Tükürük, safra, pankreas</td></tr>
  </tbody></table></div>`,
};

App.add({
  id: 5, code: 'BİY.10.1.5', color: '#0d9488', icon: '🐄',
  title: 'Sindirim Sistemlerini Karşılaştırma', short: 'Sindirim Sistemleri',
  summary: 'Hücre içi ve hücre dışı sindirim; hidra, toprak solucanı, kuş ve geviş getirenlerin sindirim sistemleri.',
  scenes: [s1, s2, s3, s4, s5, s6],
  quiz: [
    { q: 'Hidrada sindirilmeyen artıklar nereden atılır?', o: ['Anüs', 'Kloak', 'Ağız', 'Dokunaçlar'], a: 2, w: 'Hidrada tek açıklık vardır; ağız hem giriş hem çıkıştır.' },
    { q: 'Kuşlarda dişlerin görevini yapan yapı hangisidir?', o: ['Kursak', 'Taşlık', 'Kloak', 'Bezli mide'], a: 1, w: 'Taşlık kalın kaslı duvarı ve küçük taşlarla besini öğütür.' },
    { q: 'Geviş getirenlerde selülozu sindiren nedir?', o: ['Tükürük', 'Şirden enzimleri', 'İşkembedeki mikroorganizmalar', 'Safra'], a: 2, w: 'Memeliler selülaz üretemez; işkembedeki mikroorganizmalar selülozu sindirir.' },
    { q: 'Otçul memelilerin bağırsaklarının etçillerden uzun olmasının nedeni nedir?', o: ['Daha az besin almaları', 'Bitkisel besinlerin sindiriminin zor olması', 'Dişlerinin olmaması', 'Midelerinin küçük olması'], a: 1, w: 'Selüloz içeren besinlerin sindirimi uzun sürer.' },
  ],
});
})();
