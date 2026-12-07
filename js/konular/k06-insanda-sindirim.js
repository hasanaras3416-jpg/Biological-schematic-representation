(() => {
/* ============ 6. İnsanda Sindirim, Emilim ve Taşıma ============ */
const cap = (n, t) => `<span class="step">${n}</span><span>${t}</span>`;

/* ---------- Sahne 1: Sindirim kanalı ---------- */
const STEPS = [
  ['Ağız', 'Dişler besini parçalar (mekanik). Tükürük amilazı nişastayı sindirmeye başlar (kimyasal).'],
  ['Yemek borusu', 'Kasların dalga şeklindeki hareketiyle (peristaltik) besin mideye iner. Sindirim olmaz.'],
  ['Mide', 'Mide öz suyundaki HCl ve pepsin ile protein sindirimi başlar. Mide kasları besini karıştırır.'],
  ['İnce bağırsak', 'Safra yağları küçük damlalara ayırır. Pankreas ve bağırsak enzimleri sindirimi tamamlar.'],
  ['Emilim', 'Sindirim ürünleri ince bağırsaktaki villuslardan kana ve lenfe geçer.'],
  ['Kalın bağırsak', 'Su ve mineraller emilir. Buradaki bakteriler bazı vitaminleri (K, B) üretir.'],
  ['Anüs', 'Sindirilmeyen artıklar dışkı olarak atılır.'],
];
const SI = 'M350,232 C380,260 370,300 360,330 L160,330 C140,330 140,360 160,360 L360,360 C380,360 380,390 360,390 L160,390 C140,390 140,420 160,420 L300,420';
const LI = 'M300,420 C220,440 130,450 118,420 L118,300 C118,288 128,282 140,282 L400,282 C412,282 420,290 420,302 L420,440 C420,470 340,470 310,480 L300,505';
const s1 = {
  title: 'Sindirim kanalında yolculuk',
  text: `<p>Sindirim, büyük besin moleküllerinin hücre zarından geçebilecek <b>küçük yapı taşlarına</b> ayrılmasıdır.</p>
  <ul><li><b>Mekanik sindirim:</b> Fiziksel parçalama (dişler, mide hareketleri, safra).</li>
  <li><b>Kimyasal sindirim:</b> Enzimlerle yapılan sindirim (hidroliz).</li></ul>
  <p><b>Yardımcı organlar:</b> Tükürük bezleri, karaciğer (safra üretir), safra kesesi (depolar), pankreas (enzim salgılar).</p>
  <div class="key">Sindirim <b>ağızda</b> başlar, <b>ince bağırsakta</b> tamamlanır.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fff7f7"/>
  <ellipse cx="250" cy="44" rx="46" ry="22" fill="#fecaca" stroke="#be123c" stroke-width="3"/><text x="250" y="50" class="xs c b" style="fill:#9f1239">Ağız</text>
  <circle cx="186" cy="54" r="12" fill="#fde68a" stroke="#ca8a04" stroke-width="2" data-tip="<b>Tükürük bezleri</b><br>Tükürük amilazı salgılar."/><circle cx="314" cy="54" r="12" fill="#fde68a" stroke="#ca8a04" stroke-width="2" data-tip="<b>Tükürük bezleri</b>"/>
  <path d="M250,66 L250,170 C250,185 262,190 275,185" stroke="#fda4af" stroke-width="18" fill="none" stroke-linecap="round" data-tip="<b>Yemek borusu</b>"/>
  <g data-tip="<b>Karaciğer</b><br>Safra üretir; fazla glukozu glikojen olarak depolar."><path d="M90,150 C110,110 230,120 240,160 C240,200 160,230 110,220 C80,210 80,170 90,150 Z" fill="#b45309" opacity=".85"/></g>
  <text x="140" y="170" class="xs c b wh">Karaciğer</text>
  <g data-tip="<b>Safra kesesi</b><br>Safrayı depolar ve ince bağırsağa verir."><ellipse cx="190" cy="232" rx="16" ry="11" fill="#65a30d"/></g>
  <g data-tip="<b>Mide</b><br>HCl ve pepsin salgılar."><path d="M270,180 C300,150 380,160 385,200 C390,240 360,255 330,248 C315,245 300,240 290,230 C280,220 265,200 270,180 Z" fill="#fda4af" stroke="#be123c" stroke-width="3"/></g>
  <text x="335" y="207" class="sm c b" style="fill:#9f1239">Mide</text>
  <g data-tip="<b>Pankreas</b><br>Amilaz, tripsin, lipaz salgılar."><path d="M250,262 C290,250 370,255 410,262 C400,275 300,276 255,272 Z" fill="#fcd34d" stroke="#ca8a04" stroke-width="2"/></g>
  <text x="440" y="268" class="xs b">Pankreas</text>
  <path d="${LI}" stroke="#d6b48a" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round" data-tip="<b>Kalın bağırsak</b><br>Su ve mineral emilimi."/>
  <path d="${SI}" stroke="#fbcfe8" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round" data-tip="<b>İnce bağırsak</b><br>Sindirimin tamamlandığı ve emilimin olduğu yer."/>
  <text x="300" y="516" class="xs c b">Anüs</text>
  ${STEPS.map((s, i) => `<g id="li${i}" class="stp"><rect x="500" y="${30 + i * 68}" width="380" height="58" rx="12" fill="#fff" stroke="#e2e8f0" stroke-width="2" id="lr${i}"/>
    <circle cx="528" cy="${59 + i * 68}" r="15" fill="#e2e8f0" id="lc${i}"/><text x="528" y="${64 + i * 68}" class="sm c b">${i + 1}</text>
    <text x="554" y="${65 + i * 68}" class="lbl b">${s[0]}</text></g>`).join('')}`,
  async play(a) {
    const f = a.tok('besin', 'food', 250, 44);
    await a.appear(f);
    const on = i => { a.attr('#lr' + i, 'stroke', '#db2777'); a.attr('#lr' + i, 'fill', '#fdf2f8'); a.attr('#lc' + i, 'fill', '#db2777'); a.say(cap(i + 1, `<b>${STEPS[i][0]}:</b> ${STEPS[i][1]}`)); };
    const off = i => { a.attr('#lr' + i, 'stroke', '#e2e8f0'); a.attr('#lr' + i, 'fill', '#fff'); a.attr('#lc' + i, 'fill', '#dcfce7'); };
    on(0);
    for (let k = 0; k < 6; k++) await a.tween(150, p => f.pos(250 + Math.sin(p * Math.PI * 2) * 5, 44));
    const am = a.tok('amilaz', 'enz', 186, 54, { fs: 11 }); await a.to(am, 240, 44, 600); a.fade(am);
    await a.wait(1500); off(0);
    on(1); await a.along(f, 'M250,66 L250,170 C250,185 262,190 290,200', 1800); await a.wait(800); off(1);
    on(2); await a.to(f, 335, 210, 600);
    for (let k = 0; k < 8; k++) await a.tween(140, p => f.pos(335 + Math.sin(p * Math.PI * 2) * 8, 210 + Math.cos(p * Math.PI * 2) * 4));
    const pe = a.tok('HCl + pepsin', 'enz', 335, 150, { fs: 11 }); await a.appear(pe); await a.wait(900); a.fade(pe);
    f.label('bulamaç');
    await a.wait(800); off(2);
    on(3);
    await a.to(f, 350, 232, 500);
    const sf = a.tok('safra', '#65a30d', 190, 232, { fs: 11 }), pk = a.tok('enzimler', 'yag', 330, 266, { fs: 11 });
    a.to(sf, 340, 250, 900).then(() => a.fade(sf)); a.to(pk, 350, 250, 900).then(() => a.fade(pk));
    await a.along(f, SI, 5200, { ease: a.E.lin, on: (k, pt) => { if (k > .45 && f._l !== 1) { f._l = 1; f.label('glukoz, amino asit…'); off(3); on(4); } if (k > .5 && Math.random() < .08) { const d = a.tok('', 'glu', pt.x, pt.y, { r: 5 }); a.to(d, pt.x + (Math.random() - .5) * 30, pt.y - 22, 600).then(() => a.fade(d, 300)); } } });
    off(4);
    f.label('artık').color('#92400e');
    on(5); await a.along(f, LI, 4500, { ease: a.E.lin, on: k => { if (k > .9 && f._l !== 2) { f._l = 2; off(5); on(6); } } });
    await a.wait(600); off(6); f.remove();
    a.say(cap('✓', 'Besinler sindirim kanalında <b>yapı taşlarına</b> ayrılır ve <b>ince bağırsakta</b> emilir.'));
  },
};

/* ---------- Sahne 2: Kimyasal sindirim ---------- */
const COLS = [330, 545, 765];
const s2 = {
  title: 'Enzimlerle kimyasal sindirim',
  text: `<p>Büyük moleküller enzimlerle <b>yapı taşlarına</b> ayrılır:</p>
  <ul><li><b>Karbonhidratlar</b> → glukoz (ağızda başlar)</li><li><b>Proteinler</b> → amino asitler (midede başlar)</li><li><b>Yağlar</b> → yağ asitleri + gliserol (ince bağırsakta başlar)</li></ul>
  <div class="key"><b>Safra</b> bir enzim değildir; yağları küçük damlacıklara ayırarak (emülsiyon) lipazın işini kolaylaştırır.</div>
  <p>Sindirimin hepsi <b>ince bağırsakta tamamlanır</b>.</p>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  ${['Ağız', 'Mide', 'İnce bağırsak'].map((n, i) => `<rect x="${COLS[i] - 105}" y="20" width="210" height="490" rx="16" fill="${['#fff1f2', '#fdf2f8', '#fff7ed'][i]}"/><text x="${COLS[i]}" y="52" class="lbl c b">${n}</text>`).join('')}
  <text x="20" y="108" class="lbl b">Karbonhidrat</text><text x="20" y="244" class="lbl b">Protein</text><text x="20" y="384" class="lbl b">Yağ</text>
  <line x1="20" y1="190" x2="880" y2="190" stroke="#e2e8f0" stroke-width="2"/><line x1="20" y1="328" x2="880" y2="328" stroke="#e2e8f0" stroke-width="2"/>
  <g class="sm c b" style="fill:#0f766e">
    <text id="e0" class="h" x="${COLS[0]}" y="172">tükürük amilazı</text>
    <text id="e1" class="h" x="${COLS[1]}" y="172" style="fill:#94a3b8">— (asit ortam)</text>
    <text id="e2" class="h" x="${COLS[2]}" y="172">amilaz, maltaz</text>
    <text id="e3" class="h" x="${COLS[1]}" y="308">pepsin + HCl</text>
    <text id="e4" class="h" x="${COLS[2]}" y="308">tripsin, peptidaz</text>
    <text id="e5" class="h" x="${COLS[2]}" y="448">1) safra: emülsiyon</text>
    <text id="e6" class="h" x="${COLS[2]}" y="470">2) lipaz</text>
  </g>
  <g class="sm b" style="fill:#475569">
    <text id="r0" x="880" y="108" class="r h" style="fill:#d97706">Glukoz ✓</text>
    <text id="r1" x="880" y="244" class="r h" style="fill:#e11d48">Amino asit ✓</text>
    <text id="r2" x="880" y="370" class="r h" style="fill:#ca8a04">Yağ asidi + gliserol ✓</text>
  </g>`,
  async play(a) {
    const arrange = (ps, cx, cy, g, sp = 16, gap = 12) => {
      const n = ps.length, groups = Math.ceil(n / g), w = n * sp + (groups - 1) * gap - sp;
      return Promise.all(ps.map((p, i) => a.to(p, cx - w / 2 + i * sp + Math.floor(i / g) * gap, cy, 1000)));
    };
    // Karbonhidrat
    a.say(cap(1, '<b>Nişasta</b> (uzun glukoz zinciri) ağızda <b>tükürük amilazı</b> ile küçük parçalara (maltoz) ayrılır.'));
    const kh = [...Array(8)].map((_, i) => a.tok('', 'glu', 0, 135, { r: 7 }));
    await arrange(kh, 110, 135, 8);
    await a.wait(400);
    await arrange(kh, COLS[0], 135, 8); a.show('#e0'); await a.wait(400); await arrange(kh, COLS[0], 135, 2); await a.wait(700);
    a.say(cap(2, 'Midede asidik ortamda amilaz çalışmaz; karbonhidrat sindirimi <b>durur</b>.'));
    await arrange(kh, COLS[1], 135, 2); a.show('#e1'); await a.wait(1000);
    a.say(cap(3, 'İnce bağırsakta <b>pankreas amilazı</b> ve <b>maltaz</b> ile <b>glukoza</b> kadar parçalanır.'));
    await arrange(kh, COLS[2], 135, 2); a.show('#e2'); await a.wait(400); await arrange(kh, COLS[2], 135, 1, 16, 8); a.show('#r0'); await a.wait(900);
    // Protein
    a.say(cap(4, '<b>Protein</b> sindirimi midede <b>pepsin</b> ile başlar: daha küçük peptitler oluşur.'));
    const cols = ['#e11d48', '#f97316', '#0ea5e9', '#22c55e', '#a855f7', '#e11d48', '#eab308', '#0ea5e9'];
    const pr = cols.map(c => a.tok('', c, 0, 270, { r: 7 }));
    await arrange(pr, 110, 270, 8);
    await arrange(pr, COLS[0], 270, 8); await a.wait(300);
    await arrange(pr, COLS[1], 270, 8); a.show('#e3'); await a.wait(300); await arrange(pr, COLS[1], 270, 3); await a.wait(800);
    a.say(cap(5, 'İnce bağırsakta <b>tripsin</b> ve <b>peptidazlar</b> ile <b>amino asitlere</b> ayrılır.'));
    await arrange(pr, COLS[2], 270, 3); a.show('#e4'); await a.wait(300); await arrange(pr, COLS[2], 270, 1, 16, 8); a.show('#r1'); await a.wait(900);
    // Yağ
    a.say(cap(6, '<b>Yağlar</b> ağızda ve midede sindirilmez. İnce bağırsakta önce <b>safra</b> onları küçük damlalara ayırır.'));
    const big = a.tok('yağ', 'yag', 110, 410, { r: 26 });
    await a.to(big, COLS[0], 410, 1000); await a.to(big, COLS[1], 410, 1000); await a.to(big, COLS[2], 410, 1000);
    a.show('#e5'); big.remove();
    const dr = [...Array(6)].map(() => a.tok('', 'yag', COLS[2], 410, { r: 10 }));
    await arrange(dr, COLS[2], 405, 1, 24, 6);
    await a.wait(700);
    a.say(cap(7, 'Sonra <b>lipaz</b> enzimi damlaları <b>yağ asitleri</b> ve <b>gliserole</b> ayırır.'));
    a.show('#e6');
    dr.forEach((d, i) => d.label('').color(i % 3 ? 'yag' : 'gli'));
    await Promise.all(dr.map((d, i) => a.to(d, COLS[2] - 70 + i * 28, 405 + (i % 2 ? -10 : 10), 700)));
    a.show('#r2');
    a.say(cap('✓', 'Tüm besinler ince bağırsakta <b>emilebilecek küçük moleküllere</b> dönüştü.'));
  },
};

/* ---------- Sahne 3: Villus ve emilim ---------- */
const VIL = 'M330,500 L330,180 C330,80 570,80 570,180 L570,500';
const s3 = {
  title: 'Emilim: villuslar',
  text: `<p>İnce bağırsağın iç yüzeyinde parmak şeklinde çıkıntılar vardır: <b>villuslar</b>. Villus hücrelerinin üzerinde de <b>mikrovilluslar</b> bulunur. Bunlar emilim yüzeyini çok artırır.</p>
  <ul><li><b>Glukoz, amino asitler</b>, su, mineraller → <b>kan kılcalları</b> → kapı toplardamarı → <b>karaciğer</b></li>
  <li><b>Yağ asitleri ve gliserol</b> (ve A, D, E, K vitaminleri) → <b>lenf kılcalı</b> → lenf → kan</li></ul>
  <div class="key">Emilim, sindirimin amacına ulaştığı yerdir: besinler artık vücudun içine girmiştir.</div>`,
  svg: `
  <rect width="900" height="520" fill="#fff7ed"/>
  <text x="30" y="40" class="lbl b" style="fill:#9a3412">İnce bağırsak boşluğu</text>
  <path d="${VIL}" fill="#fecdd3" stroke="#e11d48" stroke-width="4"/>
  ${[...Array(24)].map((_, i) => { const t = i / 23; const ang = Math.PI * (1 - t); const x = 450 + 120 * Math.cos(ang), y = 180 - 100 * Math.sin(ang); return i % 1 === 0 ? `<line x1="${x}" y1="${y}" x2="${x + 12 * Math.cos(ang)}" y2="${y - 12 * Math.sin(ang)}" stroke="#e11d48" stroke-width="2"/>` : ''; }).join('')}
  ${[220, 280, 340, 400, 460].map(y => `<line x1="330" y1="${y}" x2="318" y2="${y}" stroke="#e11d48" stroke-width="2"/><line x1="570" y1="${y}" x2="582" y2="${y}" stroke="#e11d48" stroke-width="2"/>`).join('')}
  <path id="cap" d="M380,500 L380,190 C380,140 520,140 520,190 L520,500" fill="none" stroke="#dc2626" stroke-width="10"/>
  <path d="M380,240 L520,260 M380,300 L520,320 M380,360 L520,380 M380,420 L520,440" stroke="#f87171" stroke-width="5"/>
  <path id="lac" d="M450,500 L450,200" stroke="#a3e635" stroke-width="22" stroke-linecap="round"/>
  <g class="h" id="lb1"><line x1="590" y1="140" x2="680" y2="110" stroke="#334155" stroke-width="2"/><text x="686" y="108" class="lbl b">Mikrovilluslar</text></g>
  <g class="h" id="lb2"><line x1="525" y1="300" x2="680" y2="250" stroke="#334155" stroke-width="2"/><text x="686" y="248" class="lbl b" style="fill:#dc2626">Kan kılcalı</text><text x="686" y="270" class="sm">→ karaciğer</text></g>
  <g class="h" id="lb3"><line x1="460" y1="380" x2="680" y2="380" stroke="#334155" stroke-width="2"/><text x="686" y="378" class="lbl b" style="fill:#4d7c0f">Lenf kılcalı</text><text x="686" y="400" class="sm">→ lenf → kan</text></g>
  <text x="450" y="515" class="sm c b" style="fill:#9a3412">VİLLUS</text>`,
  async play(a) {
    a.say(cap(1, 'Villus, ince bağırsak yüzeyindeki <b>parmak şeklinde</b> bir çıkıntıdır.'));
    await a.show('#lb1'); await a.wait(1400);
    a.say(cap(2, '<b>Glukoz</b> ve <b>amino asitler</b> kan kılcallarına geçer.'));
    await a.show('#lb2');
    const go = async (lab, col, sx, sy, path) => {
      const t = a.tok(lab, col, sx, sy, { fs: 12 }); await a.appear(t);
      await a.to(t, path[0][0], path[0][1], 1000);
      await a.to(t, path[1][0], path[1][1], 1400, a.E.lin);
      await a.fade(t, 300);
    };
    for (let k = 0; k < 2; k++) {
      go('glukoz', 'glu', 200, 120 + k * 60, [[380, 200 + k * 40], [380, 500]]);
      await a.wait(400);
      go('amino asit', 'am', 720, 160 + k * 60, [[520, 200 + k * 40], [520, 500]]);
      await a.wait(600);
    }
    await a.wait(1600);
    a.say(cap(3, '<b>Yağ asitleri</b> ve <b>gliserol</b> villusun ortasındaki <b>lenf kılcalına</b> geçer.'));
    await a.show('#lb3');
    for (let k = 0; k < 2; k++) {
      go('yağ asidi', 'yag', 200, 70 + k * 40, [[450, 210], [450, 500]]);
      await a.wait(500);
      go('gliserol', 'gli', 700, 60 + k * 40, [[450, 210], [450, 500]]);
      await a.wait(700);
    }
    await a.wait(2400);
    a.say(cap('✓', 'Kan ve lenf, emilen besinleri <b>vücudun tüm hücrelerine</b> taşır.'));
  },
};

/* ---------- Sahne 4: Taşıma ---------- */
const N = { bag: [140, 420], kar: [140, 170], kalp: [450, 280], akc: [450, 70], hc: [760, 280] };
const s4 = {
  title: 'Taşıma: besinden hücreye',
  text: `<p>Emilen besinler <b>dolaşım sistemi</b> ile hücrelere taşınır.</p>
  <ul><li>İnce bağırsaktan gelen kan önce <b>kapı toplardamarı</b> ile <b>karaciğere</b> gider. Karaciğer fazla glukozu <b>glikojen</b> olarak depolar.</li>
  <li>Kan <b>kalbe</b>, oradan da tüm <b>vücut hücrelerine</b> pompalanır.</li>
  <li>Akciğerlerden alınan <b>O₂</b> de kanla hücrelere taşınır.</li>
  <li>Hücrede glukoz ve O₂, <b>hücresel solunumda</b> kullanılır → <b>ATP</b>.</li></ul>
  <div class="key">Sindirim → emilim → taşıma → hücresel solunum → ATP</div>`,
  svg: `
  <rect width="900" height="520" fill="#fbfcfe"/>
  <path id="pa" d="M140,380 L140,215" class="arr live" style="stroke:#dc2626"/>
  <path id="pb" d="M190,180 C300,190 360,240 400,270" class="arr live" style="stroke:#dc2626"/>
  <path id="pc" d="M500,280 L700,280" class="arr live" style="stroke:#dc2626"/>
  <path id="pd" d="M450,120 L450,226" class="arr live" style="stroke:#2563eb"/>
  ${[['bag', '🫃', 'İnce bağırsak', 'emilim'], ['kar', '🟤', 'Karaciğer', 'glikojen deposu'], ['kalp', '❤️', 'Kalp', 'kanı pompalar'], ['akc', '🫁', 'Akciğerler', 'O₂ alınır'], ['hc', '🧫', 'Vücut hücresi', 'hücresel solunum']].map(([k, e, n, s]) => `
    <g><circle cx="${N[k][0]}" cy="${N[k][1]}" r="${k === 'hc' ? 62 : 48}" fill="#fff" stroke="#e2e8f0" stroke-width="3" filter="url(#sh)"/>
    <text x="${N[k][0]}" y="${N[k][1] + 14}" font-size="40" text-anchor="middle">${e}</text>
    <text x="${N[k][0] + (k === 'akc' ? 64 : 0)}" y="${N[k][1] + (k === 'akc' ? 0 : k === 'hc' ? 90 : 74)}" class="lbl ${k === 'akc' ? '' : 'c'} b">${n}</text>
    <text x="${N[k][0] + (k === 'akc' ? 64 : 0)}" y="${N[k][1] + (k === 'akc' ? 22 : k === 'hc' ? 112 : 96)}" class="sm ${k === 'akc' ? '' : 'c'}">${s}</text></g>`).join('')}
  <text x="150" y="300" class="sm b" style="fill:#dc2626">kapı toplardamarı</text>
  <g id="mito" class="h"><ellipse cx="790" cy="300" rx="30" ry="16" fill="#fb923c" stroke="#c2410c" stroke-width="2"/><path d="M768,300 q6,-10 12,0 t12,0 t12,0 t12,0" stroke="#c2410c" stroke-width="2" fill="none"/></g>`,
  async play(a) {
    for (let r = 0; r < 2; r++) {
      const f = r === 0;
      if (f) a.say(cap(1, 'İnce bağırsakta emilen <b>glukoz</b> kana geçer ve önce <b>karaciğere</b> gider.'));
      const g = a.tok('glukoz', 'glu', ...N.bag, { fs: 13 }); await a.appear(g);
      await a.along(g, 'M140,380 L140,215', 1300);
      if (f) { a.say(cap(2, 'Karaciğer kandaki glukoz miktarını düzenler; fazlasını <b>glikojen</b> olarak depolar.')); const gk = a.tok('glikojen', '#92400e', 140, 170, { fs: 12 }); await a.appear(gk); await a.wait(1400); a.fade(gk); }
      if (f) a.say(cap(3, 'Kan <b>kalbe</b> ulaşır. Akciğerlerden gelen <b>O₂</b> de kana katılır.'));
      await a.along(g, 'M190,180 C300,190 360,240 400,270', 1300);
      const o = a.tok('O₂', 'o2', ...N.akc, { fs: 13 }); await a.appear(o);
      await a.along(o, 'M450,120 L450,250', 1000);
      if (f) a.say(cap(4, 'Kalp, glukoz ve O₂ taşıyan kanı <b>vücut hücrelerine</b> pompalar.'));
      await Promise.all([a.to(g, 740, 270, 1500), a.to(o, 740, 300, 1500)]);
      if (f) { await a.show('#mito'); a.say(cap(5, 'Hücrede glukoz ve O₂ <b>mitokondride</b> kullanılır → <b>ATP</b> üretilir!')); }
      await Promise.all([a.to(g, 790, 300, 700), a.to(o, 790, 300, 700)]);
      g.remove(); o.remove();
      for (let k = 0; k < 4; k++) a.pop(790 + (k - 1.5) * 26, 260, 'ATP', 'atp', 1600);
      a.pop(840, 330, 'CO₂', 'co2', 1600, { dy: 30 });
      await a.wait(1800);
    }
    a.say(cap('✓', 'Sindirim → emilim → taşıma → <b>hücresel solunum</b> → ATP. (7. konu)'));
  },
};

App.add({
  id: 6, code: 'BİY.10.1.6', color: '#db2777', icon: '🍽️',
  title: 'İnsanda Sindirim, Emilim ve Taşıma', short: 'İnsanda Sindirim',
  summary: 'Besinlerin sindirim kanalında yapı taşlarına ayrılması, villuslardan emilmesi ve kanla hücrelere taşınması.',
  scenes: [s1, s2, s3, s4],
  quiz: [
    { q: 'Protein sindirimi nerede başlar?', o: ['Ağız', 'Mide', 'İnce bağırsak', 'Kalın bağırsak'], a: 1, w: 'Pepsin enzimi ve HCl ile midede başlar.' },
    { q: 'Safranın görevi nedir?', o: ['Proteini sindirmek', 'Nişastayı sindirmek', 'Yağları küçük damlacıklara ayırmak', 'Su emmek'], a: 2, w: 'Safra enzim değildir; yağları emülsiyon hâline getirir.' },
    { q: 'Yağ asitleri ve gliserol villusta nereye geçer?', o: ['Kan kılcalına', 'Lenf kılcalına', 'Kalın bağırsağa', 'Mideye'], a: 1, w: 'Yağların sindirim ürünleri lenf kılcalı ile taşınır.' },
    { q: 'Sindirimin tamamlandığı ve emilimin en çok olduğu organ hangisidir?', o: ['Mide', 'Yemek borusu', 'İnce bağırsak', 'Kalın bağırsak'], a: 2, w: 'Sindirim ince bağırsakta tamamlanır ve villuslardan emilim olur.' },
  ],
});
})();
