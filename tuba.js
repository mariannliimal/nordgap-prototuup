/* Joonis „Mis ruumis muutub“. Tuba on arvutatud ühepunktiperspektiivis: P(x, y, z), kaugem sein on z = 2.
   Seis (tava, vuuk, valgus) on svg atribuudis data-seis, üleminekud on style.css-is. */
(() => {
  const L = -660, R = 540, T = -340, B = 460, Z = 2;
  const P = (x, y, z) => [(660 + x / z).toFixed(1), (340 + y / z).toFixed(1)].join(',');
  const pg = (p, a) => `<polygon points="${p.map(q => P(...q)).join(' ')}" ${a}/>`;
  const tahk = (x0, x1, y0, y1, z, a) => pg([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], a);          // seinaga paralleelne
  const kylg = (x, y0, y1, z0, z1, a) => pg([[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], a);          // külgseina suunas
  const pind = (y, x0, x1, z0, z1, a) => pg([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], a);          // põranda või lae suunas
  const kast = (x0, x1, y0, y1, z0, z1, [ees, peal, korval]) => pind(y0, x0, x1, z0, z1, `fill="${peal}"`) + (x1 < 0 ? kylg(x1, y0, y1, z0, z1, `fill="${korval}"`) : x0 > 0 ? kylg(x0, y0, y1, z0, z1, `fill="${korval}"`) : '') + tahk(x0, x1, y0, y1, z0, `fill="${ees}"`);
  // Sujuv hääbumine servast: kihid katavad üksteist, nii ei teki triipe
  const haabu = (f, ulatus, varv, a, n = 20) => Array.from({ length: n }, (_, i) => f(ulatus * ((i + 1) / n) ** 1.5, `fill="${varv}" fill-opacity="${(a / n).toFixed(4)}"`)).join('');
  const D = d => d / 1200; // sügavus samades ühikutes
  const seinYlalt = [(d, a) => tahk(L, R, T, T + d, Z, a), (d, a) => kylg(L, T, T + d, 1, Z, a), (d, a) => kylg(R, T, T + d, 1, Z, a)];
  const seinAlt = [(d, a) => tahk(L, R, B - d, B, Z, a), (d, a) => kylg(L, B - d, B, 1, Z, a), (d, a) => kylg(R, B - d, B, 1, Z, a)];
  const porandServ = [(d, a) => pind(B, L, R, Z - D(d), Z, a), (d, a) => pind(B, L, L + d, 1, Z, a), (d, a) => pind(B, R - d, R, 1, Z, a)];
  const lagiServ = [(d, a) => pind(T, L, R, Z - D(d), Z, a), (d, a) => pind(T, L, L + d, 1, Z, a), (d, a) => pind(T, R - d, R, 1, Z, a)];
  const koik = (l, ...r) => l.map(f => haabu(f, ...r)).join('');

  function porand() {
    let s = '', r = 7; const j = () => (r = (r * 73 + 41) % 101) / 101, toonid = ['#C9B697', '#C3AF8F', '#CEBC9F', '#BFAA89', '#C7B393', '#D1C0A4'];
    for (let x = L; x < R; x += 60) { let z = 1; const vahed = [1.05 + j() * .3, 1.45 + j() * .25, 2]; for (const v of vahed) { s += pind(B, x, x + 60, z, v, `fill="${toonid[Math.floor(j() * 6)]}" stroke="#A8946F" stroke-width=".7" stroke-opacity=".55"`); z = v; } }
    return s;
  }
  const UKS = [130, 395, -157]; // vasak, parem, ülemine serv
  const maaling = () => `${tahk(-478, -202, -198, 98, Z, 'fill="#141414"')}${tahk(-470, -210, -190, 90, Z, 'fill="#F1EEE7"')}${tahk(-470, -330, -60, 90, Z, 'fill="#2E4A3F"')}${tahk(-330, -210, -190, -20, Z, 'fill="#D8CDB8"')}<circle cx="510" cy="320" r="26" fill="#C4794B"/>`;
  function moobel() {
    const e = '#8F9A90', p = '#A9B2A8', k = '#77827A';
    const leht = (x, y, dx, dy, w, v) => { const [a, b] = P(x, y, 1.8).split(',').map(Number), c = a + dx, d = b + dy, n = Math.hypot(dx, dy), ox = -dy / n * w, oy = dx / n * w, mx = a + dx * .45, my = b + dy * .62; return `<path d="M${a} ${b}Q${mx + ox} ${my + oy} ${c} ${d}Q${mx - ox} ${my - oy} ${a} ${b}z" fill="${v}"/>`; };
    return `${pind(B, -610, -70, 1.7, 1.99, 'fill="#1C2724" fill-opacity=".22" filter="url(#hagu)"')}
      ${kast(-590, -575, 395, 460, 1.74, 1.755, ['#141414', '#141414', '#141414'])}${kast(-115, -100, 395, 460, 1.74, 1.755, ['#141414', '#141414', '#141414'])}
      ${kast(-600, -90, 190, 400, 1.92, 1.98, [e, p, k])}${kast(-560, -130, 318, 400, 1.72, 1.92, [e, p, k])}
      ${tahk(-560, -347, 318, 352, 1.72, 'fill="#99A49A"')}${tahk(-343, -130, 318, 352, 1.72, 'fill="#99A49A"')}
      ${kast(-610, -560, 270, 400, 1.72, 1.96, [e, p, k])}${kast(-130, -80, 270, 400, 1.72, 1.96, [e, p, k])}
      ${tahk(-540, -430, 220, 318, 1.86, 'fill="#D8CDB8"')}${tahk(-455, -350, 232, 318, 1.84, 'fill="#C4794B"')}
      <ellipse cx="506" cy="654" rx="62" ry="12" fill="#1C2724" fill-opacity=".2" filter="url(#hagu)"/><path d="M500 588h8v64h-8z" fill="#141414"/><ellipse cx="504" cy="653" rx="30" ry="6" fill="#141414"/><ellipse cx="504" cy="591" rx="72" ry="14.500" fill="#141414"/><ellipse cx="504" cy="587" rx="72" ry="14.500" fill="#2B2B2A"/>
      <path d="M484 584v-14q0-5 8-5t8 5v14z" fill="#EDE9E0"/><path d="M516 580h34v5h-34zM519 575h30v5h-30z" fill="#D8CDB8"/>
      <ellipse cx="898" cy="600" rx="40" ry="8" fill="#1C2724" fill-opacity=".25" filter="url(#hagu)"/>
      ${[[-52, -96, 13, '#3C5A4D'], [40, -88, 13, '#2E4A3F'], [-24, -150, 14, '#2E4A3F'], [14, -168, 14, '#46685A'], [-66, -44, 11, '#46685A'], [52, -40, 11, '#3C5A4D'], [-6, -118, 12, '#557868'], [30, -128, 12, '#3C5A4D'], [-40, -128, 11, '#557868']].map(l => leht(424, 372, ...l)).join('')}
      <path d="M872 546h48l-6 54h-36z" fill="#EDE9E0"/><path d="M904 546h16l-6 54h-14z" fill="#D5CFC3"/>`;
  }
  const kaunis = (f, toonid) => toonid.map(([a, b, v]) => f(a, b, `fill="${v}"`)).join('');
  function liistud() { // karniis, põrandaliist, piirdeliist
    const k = 58, K = [[0, .22, '#FFFFFF'], [.22, .34, '#D9D5CC'], [.34, .74, '#F6F4F0'], [.74, .84, '#D3CFC5'], [.84, 1, '#FFFFFF']], y = t => T + k * (1 - t), n = t => k * t;
    const p = 46, S = [[0, .16, '#CFCBC1'], [.16, .3, '#FFFFFF'], [.3, 1, '#F4F2EE']], ys = t => B - p * (1 - t), [a, b, t] = UKS, o = 38;
    const alus = (x0, x1) => kaunis((u, v, c) => tahk(x0, x1, ys(u), ys(v), Z - .008, c), S);
    return kaunis((u, v, c) => pg([[L, y(u), Z - D(n(u))], [R, y(u), Z - D(n(u))], [R, y(v), Z - D(n(v))], [L, y(v), Z - D(n(v))]], c), K)
      + [L, R].map(x => { const m = x === L ? 1 : -1; return kaunis((u, v, c) => pg([[x + m * n(u), y(u), .88], [x + m * n(u), y(u), Z - D(n(u))], [x + m * n(v), y(v), Z - D(n(v))], [x + m * n(v), y(v), .88]], c), K); }).join('')
      + alus(L, a - o) + alus(b + o, R)
      + [L, R].map(x => { const X = x + (x === L ? 9 : -9); return kaunis((u, v, c) => kylg(X, ys(u), ys(v), .88, Z - .008, c), S); }).join('')
      + tahk(a - o - 3, b + o + 3, t - o - 3, B, Z, 'fill="#BDB8AD" fill-opacity=".55"') + tahk(a - o, b + o, t - o, B, Z, 'fill="#FBFAF8"') + tahk(a - o + 9, b + o - 9, t - o + 9, B, Z, 'fill="none" stroke="#D3CFC5" stroke-width="1.500"')
      + tahk(a, b, t, B, Z, 'fill="#F3F1EC" stroke="#BDB8AD" stroke-width="1.500"')
      + [[t + 40, t + 270], [t + 310, B - 60]].map(([u, v]) => tahk(a + 42, b - 42, u, v, Z, 'fill="#EAE7E0" stroke="#CFCBC1" stroke-width="1.500"') + tahk(a + 54, b - 54, u + 12, v - 12, Z, 'fill="#F6F4F0"')).join('')
      + `<path d="M${660 + (b - 34) / 2} ${340 + 145 / 2}h-18" stroke="#B08A4A" stroke-width="5" stroke-linecap="round"/>`;
  }
  function vuugid(kl, varv, lagi, por) { // sama vuuk tumedana või valgusena
    const [a, b] = UKS, f = `class="${kl}" fill="${varv}"`;
    return pind(T, L, R, Z - D(lagi * 2.4), Z, f) + pind(T, L, L + lagi, 1, Z, f) + pind(T, R - lagi, R, 1, Z, f)
      + tahk(L, a, B - por, B, Z, f) + tahk(b, R, B - por, B, Z, f) + kylg(L, B - por, B, 1, Z, f) + kylg(R, B - por, B, 1, Z, f);
  }
  const aken = () => { const z0 = 1.2, z1 = 1.66, y0 = -215, y1 = 250, zm = 1.42;
    return kylg(L, y0 - 8, y1 + 8, z0 - .012, z1 + .012, 'fill="#FDFCFA"') + `<g class="taevas">${kylg(L, y0, y1, z0, z1, 'fill="currentColor"')}</g>` + kylg(L, y0, y1, z0, z1, 'fill="url(#klaas)"') + kylg(L, y0, y1, zm - .008, zm + .008, 'fill="#FDFCFA"') + pind(y1 + 8, L, L + 30, z0 - .02, z1 + .02, 'fill="#FFFFFF"') + kylg(L + 30, y1 + 8, y1 + 16, z0 - .02, z1 + .02, 'fill="#D9D5CC"'); };

  // Iga seis on omaette valmis kiht, üleminek on ainult läbipaistvus, muidu jääb brauser joonistamisega hätta
  const kiht = s => { const oo = s === 'valgus', tume = v => oo ? `style="filter:${v}"` : ''; return `<svg class="kiht kiht-${s}" viewBox="15 10 1170 780" aria-hidden="true">
    <defs><filter id="hagu-${s}" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="7"/></filter><filter id="pehme-${s}" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="7"/></filter><filter id="kuma-${s}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter>
    <linearGradient id="klaas-${s}" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".4"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <g ${tume('brightness(.5) sepia(.28)')}><rect width="1200" height="800" fill="#D9D5CC"/>${pind(T, L, R, 1, Z, 'fill="#F7F5F1"')}${kylg(L, T, B, 1, Z, 'fill="#DAD6CD"')}${kylg(R, T, B, 1, Z, 'fill="#E6E2DA"')}${tahk(L, R, T, B, Z, 'fill="#EBE8E1"')}${porand()}
      ${koik(lagiServ, 190, '#5A5344', .1)}${koik(seinYlalt, 150, '#5A5344', .09)}${koik(seinAlt, 170, '#5A5344', .1)}${koik(porandServ, 220, '#3A2F1C', .2)}</g>
    <g ${tume('brightness(.66) sepia(.18)')}>${pind(B, -575, 40, 1.32, 1.66, 'fill="#E9E5DC"')}${pind(B, -560, 25, 1.335, 1.645, 'fill="none" stroke="#CFC8B9" stroke-width="1.5"')}</g>
    ${oo ? `<g filter="url(#pehme)">${koik(seinYlalt, 430, '#FFBE7A', .85)}${koik(lagiServ, 150, '#FFBE7A', .35)}${koik(seinAlt, 130, '#FFBE7A', .45)}${koik(porandServ, 330, '#FFBE7A', .8)}</g>` : `${[[1.215, 1.4], [1.435, 1.64]].map(([a, b]) => pg([[L + 90, B, a + .02], [L + 560, B, a + .16], [L + 560, B, b + .16], [L + 90, B, b + .02]], 'fill="#FFF8E8" fill-opacity=".5"')).join('')}`}
    ${s === 'tava' ? liistud() : `${tahk(...UKS.slice(0, 2), UKS[2], B, Z, 'fill="none" stroke="#1C2724" stroke-width="2"')}<path d="M${660 + (UKS[1] - 30) / 2} ${340 + 145 / 2}h-19" stroke="#141414" stroke-width="5"/>`}
    ${s === 'vuuk' ? vuugid('', '#1C2724', 15, 17) : oo ? `<g filter="url(#kuma)" opacity=".9">${vuugid('', '#FFD69A', 26, 28)}</g>${vuugid('', '#FFF3DC', 13, 13)}` : ''}
    <g ${tume('brightness(.6)')} color="${oo ? '#3A5566' : '#DCE8EC'}">${aken()}</g><g ${tume('brightness(.66) sepia(.18)')}>${maaling()}${moobel()}</g></svg>`.replace(/url\(#(hagu|kuma|klaas|pehme)\)/g, `url(#$1-${s})`); };
  window.TUBA = () => `<div class="tuba" role="img">${['tava', 'vuuk', 'valgus'].map(kiht).join('')}</div>`;

  /* Lähivaated lõikes, põhimõtteline skeem, mitte konkreetse toote mõõtjoonis */
  const muster = '<defs><pattern id="kivi" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v10" stroke="#B9B3A7" stroke-width="2"/></pattern><radialGradient id="led"><stop offset="0" stop-color="#FFE2B0"/><stop offset=".35" stop-color="#FFC67A" stop-opacity=".75"/><stop offset="1" stop-color="#FFC67A" stop-opacity="0"/></radialGradient></defs>';
  const alu = 'fill="#A9AEB1" stroke="#6F7679" stroke-width="1"';
  window.LAHI = () => `<figure><svg class="lahi" viewBox="0 0 240 180" role="img" aria-label="Lõige: seina ja lae ühenduskoht">${muster}
      <rect width="240" height="180" class="ohk"/><g class="s-valgus"><ellipse cx="66" cy="52" rx="70" ry="150" fill="url(#led)"/></g>
      <rect width="46" height="180" fill="#DAD6CD"/><rect width="46" height="180" fill="url(#kivi)"/><rect x="46" width="6" height="180" fill="#F7F5F1"/>
      <g class="s-tava"><rect x="52" width="188" height="44" fill="#EDEAE3"/><rect x="52" y="24" width="188" height="20" fill="#F7F5F1" stroke="#CFCBC1"/><path d="M52 44h62v10q-8 0-10 8-6 26-34 32-8 2-8 10H52z" fill="#DDD8CD" stroke="#8F897C" stroke-width="1.500"/></g>
      <g class="s-uks"><rect x="84" width="156" height="44" fill="#EDEAE3"/><rect x="84" y="24" width="156" height="20" fill="#F7F5F1" stroke="#CFCBC1"/><rect x="52" y="0" width="32" height="44" fill="#1C2724"/><path d="M52 2h28v18h58v4H84v20h-4V6H56v18h-4z" ${alu}/></g>
      <g class="s-valgus"><rect x="58" y="6" width="22" height="38" fill="#FFE7BD"/><rect x="60" y="7" width="17" height="4" fill="#fff"/></g></svg><figcaption>Lae ääres</figcaption></figure>
    <figure><svg class="lahi" viewBox="0 0 240 180" role="img" aria-label="Lõige: seina ja põranda ühenduskoht">
      <rect width="240" height="180" class="ohk"/><g class="s-valgus"><ellipse cx="74" cy="136" rx="160" ry="46" fill="url(#led)"/></g>
      <rect y="136" width="240" height="14" fill="#C9B697" stroke="#A8946F" stroke-width="1"/><rect y="150" width="240" height="30" fill="#DAD6CD"/><rect y="150" width="240" height="30" fill="url(#kivi)"/>
      <rect width="40" height="136" fill="#DAD6CD"/><rect width="40" height="136" fill="url(#kivi)"/>
      <g class="s-tava"><rect x="40" width="24" height="136" fill="#F7F5F1" stroke="#CFCBC1"/><path d="M64 60q12 0 14 12v64H64z" fill="#DDD8CD" stroke="#8F897C" stroke-width="1.500"/></g>
      <g class="s-uks"><rect x="40" width="24" height="98" fill="#F7F5F1" stroke="#CFCBC1"/><rect x="40" y="98" width="24" height="38" fill="#1C2724"/><path d="M40 62h4v34h20v5H45v35h-5z" ${alu}/></g>
      <g class="s-valgus"><rect x="46" y="102" width="18" height="34" fill="#FFE7BD"/><rect x="47" y="102" width="15" height="4" fill="#fff"/></g></svg><figcaption>Põranda ääres</figcaption></figure>`;
})();
