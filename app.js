/* Nordgapi prototüüp. Tooted, hinnad, käibemaks ja tarnetsoonid tulevad poe andmetest (data.js), midagi ei saadeta. */
(() => {
  const A = window.ANDMED, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const loe = (k, d) => { try { return JSON.parse(localStorage.getItem('ng-' + k)) ?? d; } catch { return d; } };
  const hoia = (k, v) => { try { localStorage.setItem('ng-' + k, JSON.stringify(v)); } catch {} };
  let riik = loe('riik', 'EE'), klient = loe('klient', 'ettevote'), korv = loe('korv', []);
  KEEL.sea(new URLSearchParams(location.search).get('lang') || loe('keel', 'et'));
  A.riigid.push({ iso: 'XX', nimi: 'Muu riik' }); // tarne väljapoole loendit, hind selgub pakkumises
  const riigidRitta = () => A.riigid.sort((a, b) => (a.iso === 'XX') - (b.iso === 'XX') || KEEL.t(a.nimi).localeCompare(KEEL.t(b.nimi), KEEL.arv)); riigidRitta();

  const PINNAD = [['ceiling', 'Laeprofiilid'], ['wall', 'Seina- ja ukseprofiilid'], ['floor', 'Põranda varjuprofiilid'], ['skirting', 'Põrandaliistud'], ['accessories', 'Tarvikud']];
  // Fotod on Nordgapi galeriist. Profiilid on sama pinna valik, mitte väide, et just need on fotol.
  const LAHENDUSED = [
    { id: 'holjuv-lagi', nimi: 'Hõljuv lagi', pilt: '337', alt: 'Magamistuba, kus lae ja seina vahel jookseb valgusjoon', pind: 'ceiling', lause: 'Kitsas vuuk lae ja seina vahel jätab mulje, et lagi hõljub.', pikk: 'Seina ja lae vahele jääb ühtlane vuuk. Ilma valguseta on see terav varjujoon, LED-kanaliga profiilis pehme valgus piki seina.', skud: ['AST8', 'AST5', 'AST22', 'AST201', 'AST14_12', 'AST45'] },
    { id: 'valgusjoon', nimi: 'Valgusjoon laes', pilt: '338', kaader: '50% 15%', alt: 'Köök, mille laes joonistab valgusjoon köögisaare kohale nurga', pind: 'ceiling', lause: 'Lakke süvistatud LED-riba jätab nähtavale ainult valgusjoone.', pikk: 'Eraldusprofiil paigaldatakse lae keskele kipsplaatide vahele. Nii saab lakke joonistada sirgeid jooni ja võrestikke.', skud: ['RST12', 'RST22', 'RST14', 'RST1020'] },
    { id: 'ilma-liistuta', nimi: 'Varjuvuuk põrandaliistu asemel', pilt: '339', alt: 'Valge seina nurk, mille ja puitpõranda vahel on tume varjujoon', pind: 'floor', lause: 'Põranda ja seina vahele jääb ühtlane varjujoon.', pikk: 'Põranda varjuprofiil asendab põrandaliistu. Seina alumine serv jääb sirgeks ja alumiinium kaitseb seda.', skud: ['ASP112', 'ASP106', 'ASP108', 'ASPL35', 'ASPL60', 'ASPL130'] },
    { id: 'uks-seinas', nimi: 'Seinaga tasa uks', pilt: '340', alt: 'Krohvitud sein, milles on samatasa peidetud uks', pind: 'wall', lause: 'Suletud uks jääb seinaga samale tasapinnale. Ukse ümber pole näha piirdeliiste.', pikk: 'Seina peiteprofiil moodustab kipsseina sisse varjuvuugi või seinaga tasa uksepiida. Uks ise ei kuulu profiili juurde.', skud: ['ASP116', 'ASP611', 'ASP168', 'ASP610'] },
    { id: 'valgus-seinas', nimi: 'Niši ja seina valgustus', pilt: '341', alt: 'Vannituba, kus valgusjoon raamib duširuumi ja seinanišši', pind: 'wall', lause: 'Valgusjoon raamib niši, peegli või seina.', pikk: 'LED-kanaliga profiil teeb ühenduskohast endast valgusallika. Niiske ruumi elektrilahenduse peab planeerima elektrik.', skud: ['ASP410', 'ASP610', 'AST14_12', 'AST22'] },
    { id: 'peen-liist', nimi: 'Kitsas põrandaliist', pilt: '342', kaader: '50% 100%', alt: 'Korteri seina alumine serv kitsa alumiiniumist põrandaliistuga', pind: 'skirting', lause: 'Kitsas alumiiniumliist katab seina ja põranda ühenduskoha.', pikk: 'Alumiiniumist põrandaliist kinnitub peidetud klõpsuga. See sobib ka valmis ruumi, sest seina ei ole vaja avada.', skud: ['ASP40', 'ASP60', 'MVP018', 'MPA013', 'MPA301', 'ASP80'] },
  ];
  const TOONID = [['millfinish', 'Töötlemata alumiinium', '#A8A8A8'], ['silver', 'Hõbedane', '#D4D4D4'], ['black', 'Must', '#0A0A0A'], ['white', 'Valge', '#FFFFFF'], ['ral', 'RAL-toon', 'ral']];
  const toonNimi = h => (TOONID.find(t => t[0] === h.k) || [, h.nimi || 'Standard'])[1];

  const toode = sku => A.tooted.find(t => t.sku === sku);
  const nimi = t => t.nimi.split(' · ');
  const riigiNimi = () => (A.riigid.find(r => r.iso === riik) || {}).nimi || '';
  const kmMaar = () => A.km[riik] || 0;
  // Kõik hinnad on ühtemoodi käibemaksuga. Ettevõtte valik üksi määra ei muuda, KMKR-numbri kontrollib müük enne pakkumist.
  const hindKm = n => Math.round(n * (1 + kmMaar() / 100) * 100) / 100;
  const eur = n => new Intl.NumberFormat(KEEL.arv, { style: 'currency', currency: 'EUR' }).format(n);
  const kmSilt = () => kmMaar() ? 'koos käibemaksuga' : 'käibemaksuta';
  const alates = t => { const h = t.hinnad.map(x => x.tk).filter(x => x != null); return h.length ? Math.min(...h) : null; };
  const pilt = id => `p/${id}.webp`;
  const nr = n => n.toLocaleString(KEEL.arv);
  const asenda = u => TEE.asenda(u);
  // Viimistlus käib tootega kaasas aadressis, kaardil ja päringus
  const variant = (t, k) => Math.max(0, t.hinnad.findIndex(h => h.k === k));
  const TUNNUS = { silver: /-(hobe|hall)(?=-|$)/, black: /-must(?=-|$)/, white: /-valge(?=-|$)/ };
  const toonFoto = (t, k) => t.toonFoto ? t.toonFoto[k] : TUNNUS[k] && t.fotod.find(f => TUNNUS[k].test(f));
  const yhik = (t, h) => h.rull ? ['rull', 'rulli', 'rulle'] : t.ryhmad.includes('skirting') ? ['liist', 'liistu', 'liiste'] : ['profiil', 'profiili', 'profiile'];
  // Sama nimega toodete juures näitab kaart omadust, mis neid eristab. Kui andmetes seda ei ole, on kaardil kõrval mõõtjoonis.
  const omadus = (t, k) => t.andmed.find(x => x.k === k)?.v, SAMAD = {};
  A.tooted.forEach(t => (SAMAD[t.nimi] ??= []).push(t));
  const eristab = t => { const l = SAMAD[t.nimi]; if (l.length < 2) return null; const x = t.andmed.find(x => !['Pikkus', 'Viimistlus', 'Ühildub'].includes(x.k) && l.every(y => omadus(y, x.k)) && new Set(l.map(y => omadus(y, x.k))).size === l.length); return x ? `${x.k} ${x.v}` : ''; };
  const VIIM = { millfinish: 'töötlemata alumiinium', silver: 'hõbedane', white: 'valge', black: 'must', mattwhite: 'matt valge' };
  function kirjeldus(t) {
    const algus = t.sku === 'ASP60' ? 'Alumiiniumist põrandaliist kinnitub seinale. Kinnitused jäävad liistu taha peitu.' : t.kirjeldus.split(/(?<=\.)\s+/).filter(s => !/^(Standardpikkus|Saadaolev viimistlus)/.test(s)).join(' ').replace(/ – /g, ', ');
    const k = t.hinnad.map(h => h.k), v = ['silver', 'white', 'black', 'mattwhite'].filter(x => k.includes(x)).map(x => VIIM[x]), loend = v.length > 1 ? v.slice(0, -1).join(', ') + ' ja ' + v.at(-1) : v[0];
    const osad = [k.includes('millfinish') && VIIM.millfinish, loend && loend + ' viimistlus'].filter(Boolean);
    return algus + (osad.length ? ` Saadaval on ${osad.join(' ning ')}.` : '') + (k.includes('ral') ? ' Eritellimusel saad valida ka RAL-tooni.' : '');
  }
  const mitu = n => n === 1 ? '1 toode' : `${n} toodet`;
  const NOOL = (tekst, attr, kl = '') => `<a class="nupp ${kl}" ${attr}><span>${tekst}</span><i></i></a>`;
  const NUPP = (tekst, attr, kl = '') => `<button class="nupp ${kl}" ${attr}><span>${tekst}</span><i></i></button>`;
  const IK = {
    otsi: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.5"/><path d="M16 16l4.5 4.500" stroke="currentColor" stroke-width="1.5"/></svg>',
    korv: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 8.500h14L18 20H6L5 8.500z" stroke="currentColor" stroke-width="1.5"/><path d="M9 8.500V7a3 3 0 016 0v1.500" stroke="currentColor" stroke-width="1.5"/></svg>',
    nool: '<svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true"><path d="M0 7h18M12 1l6 6-6 6" stroke="currentColor" stroke-width="1.5"/></svg>',
    menyy: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 8.500h18M3 15.500h18" stroke="currentColor" stroke-width="1.5"/></svg>',
    sulge: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.5"/></svg>',
  };
  const riigiValik = (id, silt = false) => `<select id="${id}" data-riik ${silt ? '' : 'aria-label="Tarneriik"'}>${A.riigid.map(r => `<option value="${r.iso}" ${r.iso === riik ? 'selected' : ''}>${e(r.nimi)}</option>`).join('')}</select>`;

  /* Päis, menüü, jalus */
  const NAV = [['#/tooted', 'Tooted'], ['#/kiirtellimus?pind=ceiling', 'Ärikliendile'], ['#/lahendused', 'Lahendused'], ['#/paring', 'Hinnapäring'], ['#/edasimuujale', 'Edasimüüjatele']];
  const otsiVorm = () => `<form class="otsi" data-otsi role="search">${IK.otsi}<input type="search" name="q" placeholder="Otsi nime või tootekoodi järgi" aria-label="Otsi nime või tootekoodi järgi"></form>`;
  const keeleNupp = () => `<button class="keel" data-keel="${KEEL.on === 'en' ? 'et' : 'en'}" lang="${KEEL.on === 'en' ? 'et' : 'en'}" data-oma aria-label="${KEEL.on === 'en' ? 'ET, vaata eesti keeles' : 'EN, view in English'}">${KEEL.on === 'en' ? 'ET' : 'EN'}</button>`;
  const MIKROFON = '<svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5.75" y="1" width="6.5" height="12" rx="3.25"/><path d="M1.5 10a7.5 7.5 0 0 0 15 0M9 17.5V21"/></svg>';
  function pais() {
    const n = korv.reduce((s, r) => s + r.tk, 0), tee = '#' + TEE.hash.slice(1).split('?')[0];
    $('#pais').innerHTML = `<a class="pais-logo" href="#/" aria-label="Nordgap, avaleht">${LOGO}</a>
      <nav class="pais-nav" aria-label="Peamenüü">${NAV.map(([h, t]) => `<a href="${h}" ${tee.startsWith(h.split('?')[0]) ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <div class="pais-parem">${otsiVorm()}<label class="riik-vali"><span class="tuhm">Tarneriik</span>${riigiValik('riik-pais')}</label>${keeleNupp()}
      <button type="button" class="ikoon" data-raagi="ava" aria-expanded="${document.body.dataset.raagi === '1'}" aria-controls="raagi" aria-label="Ütle tellimus" title="Ütle tellimus">${MIKROFON}</button>
      <a class="ikoon" href="#/tellimus" aria-label="Valitud tooted, ${n} tk">${IK.korv}<span>${n}</span></a>
      <button class="ikoon pais-menyy" aria-expanded="false" aria-controls="menyy" aria-label="Menüü">${IK.menyy}</button></div>`;
    $('#menyy').innerHTML = `${otsiVorm()}<nav aria-label="Menüü">${NAV.map(([h, t]) => `<a href="${h}" ${tee.startsWith(h.split('?')[0]) ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav><label class="vali">Tarneriik${riigiValik('riik-menyy', true)}</label>`;
  }
  const menyyLahti = on => { $('#menyy').hidden = !on; document.body.style.overflow = on ? 'hidden' : ''; $('#pais').classList.toggle('on-lahti', on); $('#sisu').inert = on; const b = $('.pais-menyy'); b.setAttribute('aria-expanded', on); b.innerHTML = on ? IK.sulge : IK.menyy; b.setAttribute('aria-label', on ? 'Sulge menüü' : 'Menüü'); };
  $('#jalus').innerHTML = `<div>${LOGO}<p class="tuhm" style="margin-top:16px;max-width:360px">Alumiiniumist varjuprofiilid ja põrandaliistud. Tarnime üle Euroopa.</p></div>
    <div><strong class="t-label">Tooted</strong>${PINNAD.map(p => `<a href="#/tooted?pind=${p[0]}">${p[1]}</a>`).join('')}</div>
    <div><strong class="t-label">Hind ja pakkumine</strong><a href="#/paring">Hinnapäring</a><a href="#/kiirtellimus?pind=ceiling">Ärikliendile</a><a href="#/tellimus">Valitud tooted</a><a href="#/edasimuujale">Edasimüüjatele</a></div>
    <div><strong class="t-label">Kontakt</strong><a href="mailto:sales@nordgap.com">sales@nordgap.com</a><a href="tel:+37256989780">+372 56 989 780</a><span>PROSPACE OÜ</span></div>
    <div class="brandid"><strong class="t-label">Meie teised brändid</strong><a class="on-hela" href="https://nordhela.com" target="_blank" rel="noopener" aria-label="Nordhela, uksefurnituur, avaneb uues aknas">${BRANDID.hela}<span>Uksefurnituur</span></a><p class="on-karm">${BRANDID.karm}<span>Peitlenguksed</span><span class="tuhm">Tulekul</span></p></div>`;

  /* Osad */
  // Tooteinfo avaneb samas nimekirjas toote all, korraga üks. Tabelis on koguse lahtrid real olemas, kaardil on paneelis tellimise vorm.
  let info = '';
  const infoSisu = (t, toonK, vorm) => {
    const esi = (toonK && toonFoto(t, toonK)) || t.fotod[0], fotod = t.fotod.filter(f => f !== esi).slice(0, 2), pildid = [...(vorm ? fotod : [esi, ...fotod].filter(Boolean).slice(0, 2)), ...t.joonised.slice(0, 1)], [n, m] = nimi(t), v = toonK ? variant(t, toonK) : t.hinnad.length === 1 ? 0 : -1;
    return `<div class="info${pildid.length ? '' : ' on-pildita'}${vorm ? '' : ' on-rida'}" role="region" aria-label="${e(n)}${m ? `, ${e(m)}` : ''}">${pildid.length ? `<div class="info-pildid">${pildid.map(x => `<img src="${pilt(x, t.joonised.includes(x) ? '' : '-s')}" alt="" class="${t.joonised.includes(x) ? 'on-joonis' : ''}">`).join('')}</div>` : ''}
      <div class="info-tekst"><h4 class="t-h4">${e(n)}${m ? `, ${e(m)}` : ''}</h4><p>${e(kirjeldus(t))}</p><dl class="andmed">${t.andmed.map(a => `<div><dt>${e(a.k)}</dt><dd>${e(a.v)}</dd></div>`).join('')}</dl></div>
      <div class="info-teod">${vorm ? `<form data-info-ost="${t.sku}"><label class="vali">Viimistlus<select name="h">${v < 0 ? '<option value="">Vali viimistlus</option>' : ''}${t.hinnad.map((h, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${e(toonNimi(h))}, ${h.tk == null ? 'hind päringuga' : eur(hindKm(h.tk)) + '/tk'}</option>`).join('')}</select></label><label class="vali">Kogus, tk<input name="tk" inputmode="numeric" autocomplete="off" value="1"></label>${NUPP('Lisa tellimusse', 'type="submit"', 'nupp-lai')}<p class="viga" role="alert"></p></form>` : ''}
      <a class="lisa-link" href="#/toode/${t.sku}${toonK ? '?toon=' + toonK : ''}" data-tooteleht>Ava tooteleht</a><button type="button" class="lisa-link" data-info="${t.sku}">Peida info</button></div></div>`;
  };
  const infoKaart = (t, toonK) => `<li class="kaart-info" data-info-paneel>${infoSisu(t, toonK, true)}</li>`, infoRida = t => `<tr class="info-rida" data-info-paneel><td colspan="7">${infoSisu(t, '', false)}</td></tr>`;
  const infoNupp = (sku, kl) => `<button type="button" class="${kl}" data-info="${sku}" aria-expanded="${info === sku}">${info === sku ? 'Peida info' : 'Rohkem infot'}</button>`;
  function infoLahti(sku, el, fookus) { // paneel lisatakse lehele kohe, muu nimekiri ei liigu klõpsatud toote alt ära
    const koht = el.closest('.kaart, tr[data-toode]') || $(`.kaart[data-kaart="${sku}"], tr[data-toode="${sku}"]`), y = koht.getBoundingClientRect().top, kinni = info === sku && !fookus;
    $$('[data-info-paneel]').forEach(x => x.remove()); info = kinni ? '' : sku;
    if (!kinni) koht.insertAdjacentHTML('afterend', koht.matches('tr') ? infoRida(toode(sku)) : infoKaart(toode(sku), koht.dataset.viimistlus));
    $$('[data-info][aria-expanded]').forEach(b => { const on = b.dataset.info === info; b.setAttribute('aria-expanded', on); b.textContent = on ? 'Peida info' : 'Rohkem infot'; });
    $$('.kaart').forEach(k => k.classList.toggle('on-lahti', k.dataset.kaart === info)); scrollBy(0, koht.getBoundingClientRect().top - y);
    dispatchEvent(new Event('siin')); if (fookus) $('[data-info-ost] select').focus({ preventScroll: true }); else if (kinni && !el.isConnected) $('[data-info]', koht)?.focus({ preventScroll: true });
    const p = $('[data-info-paneel]'); if (p) p.scrollIntoView({ block: 'nearest', behavior: fookus || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  const kaart = (t, toonK) => {
    const [n, m] = nimi(t), kindel = toonK && t.hinnad.some(h => h.k === toonK), yks = kindel || t.hinnad.length === 1, hs = t.hinnad.filter(h => h.tk != null);
    const h = kindel ? t.hinnad[variant(t, toonK)] : hs.length ? hs.reduce((a, b) => b.tk < a.tk ? b : a) : null, f = (kindel && toonFoto(t, toonK)) || t.fotod[0], j = t.joonised[0], eri = eristab(t);
    const tee = `#/toode/${t.sku}${kindel ? '?toon=' + toonK : ''}`, hinnata = !h || h.tk == null;
    return `<li class="kaart${info === t.sku ? ' on-lahti' : ''}" data-kaart="${t.sku}" data-viimistlus="${kindel ? toonK : ''}"><span class="kuva">${f ? `<img src="${pilt(f, '-s')}" alt="" loading="lazy">` : j ? `<img src="${pilt(j, '-s')}" alt="" loading="lazy" style="object-fit:contain;background:#fff">` : '<span class="puudub">Foto lisandub</span>'}${f && j ? `<img class="joonis${eri === '' ? ' on-alati' : ''}" src="${pilt(j, '-s')}" alt="" loading="lazy">` : ''}</span>
      <div class="kaart-tekst"><h3 class="t-label"><a href="${tee}">${e(n)}${m ? `, ${e(m)}` : ''}</a></h3><p class="t-code tuhm">${t.sku}</p>${eri ? `<p class="t-sm">${e(eri)}</p>` : ''}<p class="hind">${hinnata ? 'Hind päringuga' : `${yks ? '' : 'alates '}${eur(hindKm(h.tk))}/tk`}</p>${h?.mm && h.m != null ? `<p class="tuhm t-sm">Pikkus ${nr(h.mm / 1000)} m, ${eur(hindKm(h.m))}/m</p>` : ''}${kindel ? `<p class="tuhm t-sm">Viimistlus: ${toonNimi(h).toLowerCase().replace('ral', 'RAL')}</p>` : ''}</div>
      <div class="kaart-teod">${yks && toonK !== 'ral' ? `<button class="lisa" data-lisa="${t.sku}" data-viim="${t.hinnad[kindel ? variant(t, toonK) : 0].k}" aria-label="Lisa tellimusse ${t.sku}">Lisa tellimusse</button>` : `<button type="button" class="lisa" data-info-telli="${t.sku}" aria-label="Lisa tellimusse ${t.sku}">Lisa tellimusse</button>`}${infoNupp(t.sku, 'lisa')}</div></li>${info === t.sku ? infoKaart(t, kindel ? toonK : '') : ''}`;
  };
  const ruudustik = (l, toonK) => `<ul class="ruudustik">${l.map(t => kaart(t, toonK)).join('')}</ul>`;
  const lahendusKaart = l => { const h = Math.min(...l.skud.map(toode).filter(Boolean).map(alates)); return `<a class="lahendus" href="#/lahendus/${l.id}"><div class="kuva"><img src="${pilt(l.pilt)}" alt="${e(l.alt)}" loading="lazy" style="object-position:${l.kaader || '50% 50%'}"></div><div><h3>${l.nimi}</h3><p class="tuhm">${l.lause}</p><p class="t-sm">Profiilid alates ${eur(hindKm(h))}/tk</p></div></a>`; };

  const SEISUD = [['tava', 'Tavalised liistud', 'Lae- ja põrandaliistud katavad ühenduskohad seinaga.', [['Vaata põrandaliiste', 'pind=skirting']]], ['vuuk', 'Varjuvuuk', 'Liistu asemel jääb seina äärde kitsas varjujoon.', [['Vaata laeprofiile', 'pind=ceiling&led=ei'], ['Vaata põrandaprofiile', 'pind=floor&led=ei']]], ['valgus', 'Valgustatud varjuvuuk', 'Vuuki peidetud LED-riba valgustab seina või põrandat.', [['Vaata laeprofiile', 'pind=ceiling&led=jah'], ['Vaata põrandaprofiile', 'pind=floor&led=jah']]]];
  let seis = 'tava', naidatud = false, ajad = [];
  const peata = () => { ajad.forEach(clearTimeout); ajad = []; naidatud = true; };
  function tubaSeis(s) {
    const g = $('.tuba'); if (!g) return; seis = s;
    $('.muutus').dataset.seis = s; g.setAttribute('aria-label', 'Tuba: ' + SEISUD.find(x => x[0] === s)[1].toLowerCase());
    $('[data-seisulingid]').innerHTML = SEISUD.find(x => x[0] === s)[3].map(([t, q]) => `<a class="link" href="#/tooted?${q}">${t}</a>`).join('');
    $$('[data-seis][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', b.dataset.seis === s));
  }
  function tubaVaatlus() { // ekraanile jõudes mängib kolm seisu ühe korra läbi
    const m = $('.tuba'); if (!m || naidatud || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const v = new IntersectionObserver(([x]) => { if (!x.isIntersecting || naidatud) return; v.disconnect(); naidatud = true; ajad = [setTimeout(() => tubaSeis('vuuk'), 1400), setTimeout(() => tubaSeis('valgus'), 3200)]; }, { threshold: .7 }); v.observe(m);
  }

  const otsi = p => A.tooted.filter(t => (!p.pind || t.ryhmad.includes(p.pind)) && (!p.led || t.led === (p.led === 'jah')) && (!p.toon || t.hinnad.some(h => h.k === p.toon)) && (!p.q || (t.sku + ' ' + t.nimi + ' ' + (window.EN_ANDMED[t.nimi] || '')).toLowerCase().replace(/[-_]/g, '').includes(p.q.toLowerCase().replace(/[-_]/g, ''))));
  const valik = (nm, silt, l, v = '') => `<label class="vali">${silt}<select name="${nm}">${l.map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const LED = [['', 'Kõik'], ['jah', 'LED-kanaliga'], ['ei', 'LED-kanalita']], TOON = [['', 'Kõik viimistlused'], ...TOONID.map(t => [t[0], t[1]])];

  function tarne() {
    const z = A.tsoonid.find(z => z.countries.includes(riik)), r = A.riigid.find(r => r.iso === riik);
    return `<p class="tuhm">Eeldatav saatmiskulu</p><p class="t-h2">${z ? eur(hindKm(z.long)) : 'Selgub pakkumises'}</p><p class="tuhm">${z ? `Kuni ${A.alusAlates - 1} profiili, ${kmSilt()}` : 'Arvutame selle sinu päringu järgi.'}</p>
      ${r.partner ? `<a class="link" href="${r.partner.url}" target="_blank" rel="noopener">Kohalik edasimüüja ${r.partner.silt}</a>` : ''}`;
  }

  const KKK = [['Kas eraisikud saavad tellida?', 'Jah, tooteid saavad tellida nii eraisikud kui ka ettevõtted.'], ['Kuidas maksta?', 'Kui oled pakkumise kinnitanud, saadame sulle arve. Selle saad tasuda pangaülekandega.'], ['Kas varjuprofiili saab paigaldada juba viimistletud ruumi?', 'Süvistatav profiil paigaldatakse tavaliselt enne lõppviimistlust. Valmis ruumis võib olla vaja seina või lage osaliselt avada ja uuesti viimistleda.'], ['Milline LED-riba profiili sobib?', 'LED-riba valik sõltub profiili kanali laiusest ja valgustuslahendusest. Saada meile profiili kood ja aitame valida sobiva riba ning hajuti.'], ['Kas saan paigalduse kohta nõu?', 'Jah. Saada meile profiili kood või joonis ja kirjelda paigalduskohta.']];

  /* Kiirtellimus: ostujuht kirjutab kogused tabelisse. Read on tooted, veerud viimistlused, iga lahter muudab kohe nimekirja (korv). */
  const VEERUD = [['millfinish', 'Töötlemata'], ['silver', 'Hõbedane'], ['white', 'Valge'], ['black', 'Must'], ['ral', 'RAL-toon']];
  let moot = loe('moot', 'tk'), kleebi = { lahti: false, tekst: '', read: null, teade: '' };
  const meetrites = () => moot === 'm' && !TEE.hash.startsWith('#/toode/');
  const lahti = new Set(), veerg = k => k === 'mattwhite' ? 'white' : VEERUD.some(v => v[0] === k) ? k : 'millfinish';
  const lyhem = s => s.replace(/[-_ /.]/g, '').toUpperCase();
  const tarvikud = t => t.ryhmad.includes('accessories') ? [] : A.tooted.filter(x => x.ryhmad.includes('accessories') && (omadus(x, 'Ühildub') || '').split(',').some(v => lyhem(v) === lyhem(t.sku)));
  const poeUrl = (leht, p, o = {}) => { const q = new URLSearchParams(Object.entries({ ...p, ...o }).filter(x => x[1])).toString(); return `#/${leht}${q ? '?' + e(q) : ''}`; };
  const valitud = k => korv.filter(r => !k || toode(r.sku).ryhmad.includes(k)).length;
  const kylgArv = k => valitud(k) ? `<b>${valitud(k)} valitud</b>` : `<span class="tuhm">${k ? A.tooted.filter(t => t.ryhmad.includes(k)).length : A.tooted.length}</span>`;
  const kylg = (leht, p) => `<nav class="kylg" aria-label="Tooterühm">${[['', 'Kõik tooted'], ...PINNAD].map(x => `<a href="${poeUrl(leht, p, { pind: x[0], q: '' })}" ${(p.pind || '') === x[0] ? 'aria-current="true"' : ''}><span>${x[1]}</span><span data-kylg="${x[0]}">${kylgArv(x[0])}</span></a>`).join('')}</nav>`;
  const vaade = (leht, p) => `<div class="valik2 vaade" role="group" aria-label="Vaade">${[['tooted', 'Pildid'], ['kiirtellimus', 'Tabel']].map(x => `<a href="${poeUrl(x[0], p)}" ${x[0] === leht ? 'aria-current="true"' : ''}>${x[1]}</a>`).join('')}</div>`;
  const read = (sku, h) => korv.filter(r => r.sku === sku && r.h === h);
  const lahter = (sku, i) => { // väärtus ja selgitus ühe lahtri jaoks
    const h = toode(sku).hinnad[i], l = read(sku, i), tk = l.reduce((s, r) => s + r.tk, 0), m = meetrites() && !!h.mm;
    return { m, vaartus: !tk ? '' : m ? String(l.length === 1 && l[0].m || tk * h.mm / 1000).replace('.', KEEL.arv === 'et' ? ',' : '.') : String(tk), silt: tk && h.mm ? `${tk} tk, ${nr(tk * h.mm / 1000)} m` : h.tk == null ? 'päringuga' : m && h.m != null ? `${eur(hindKm(h.m))}/m` : eur(hindKm(h.tk)) };
  };
  const reaSumma = t => { const l = korv.filter(r => r.sku === t.sku), s = l.reduce((s, r) => s + hindKm(t.hinnad[r.h].tk || 0) * r.tk, 0); return s ? eur(s) : l.length ? 'päringuga' : ''; };
  function tabeliRida(t, lisadega, kl = '') {
    const [n, m] = nimi(t), f = t.fotod[0] || t.joonised[0], mm = [...new Set(t.hinnad.map(h => h.mm).filter(Boolean))].sort((a, b) => a - b), lis = lisadega ? tarvikud(t) : [], on = lahti.has(t.sku), eri = eristab(t);
    return `<tr class="${kl}" data-toode="${t.sku}"><th scope="row"><div class="toode-lahter">${f ? `<img src="${pilt(f, '-s')}" data-suurelt="${pilt(f)}" class="${t.fotod.length ? '' : 'on-joonis'}" alt="" loading="lazy" width="48" height="48">` : '<i class="pilt0"></i>'}<div><a href="#/toode/${t.sku}">${e(n)}${m ? `, ${e(m)}` : ''}</a><span class="tuhm toode-info"><span class="t-code" data-oma>${t.sku}</span>${mm.length ? `<span>${mm.map(x => nr(x / 1000)).join(' / ')} m</span>` : ''}${eri ? `<span>${e(eri)}</span>` : ''}</span><span class="rea-teod">${infoNupp(t.sku, 'lisa-link')}${lis.length ? `<button type="button" class="lisa-link" data-tarvikud="${t.sku}" aria-expanded="${on}">${on ? 'Peida tarvikud' : `Tarvikud (${lis.length})`}</button>` : ''}</span></div></div></th>
      ${VEERUD.map(([k, lyhi]) => { const i = t.hinnad.findIndex(h => veerg(h.k) === k); if (i < 0) return '<td class="tyhi"></td>'; const x = lahter(t.sku, i), nm = toonNimi(t.hinnad[i]); return `<td><span class="silt" aria-hidden="true">${t.hinnad[i].k === k ? lyhi : e(nm)}</span><input data-kog="${t.sku},${i}" inputmode="${x.m ? 'decimal' : 'numeric'}" autocomplete="off" placeholder="${x.m ? 'm' : 'tk'}" value="${x.vaartus}" aria-label="${t.sku}, ${e(nm)}, ${x.m ? 'm' : 'tk'}"><small>${x.silt}</small>${t.hinnad[i].k !== k ? `<small class="muu">${e(nm)}</small>` : ''}</td>`; }).join('')}<td class="arv" data-reasumma>${reaSumma(t)}</td></tr>${info === t.sku ? infoRida(t) : ''}${on ? lis.map(x => tabeliRida(x, false, 'on-tarvik')).join('') : ''}`;
  }
  // Kogu korv e-kirjaks ostujuhi enda postkasti. Väga pikk nimekiri ei mahu mailto-lingile, siis läheb see lõikelauale.
  const korvTekst = (read = korv) => read.map(r => { const h = toode(r.sku).hinnad[r.h]; return [r.sku, h.k === 'ral' ? r.ral || 'RAL' : KEEL.t(toonNimi(h)), `${r.tk} ${KEEL.t('tk')}`, ...(h.mm ? [`${nr(r.tk * h.mm / 1000)} m`] : [])].join(', '); }).join('\n');
  const MEIL_MAX = 1900;
  function meil(read) {
    const kiri = x => `mailto:sales@nordgap.com?subject=${encodeURIComponent(KEEL.t('Hinnapäring'))}&body=${encodeURIComponent([KEEL.t('Tere!'), KEEL.t('Palun hinnapakkumist nendele toodetele.'), x, `${KEEL.t('Tarneriik')}: ${KEEL.t(riigiNimi())}`].join('\n\n').replace(/\n/g, '\r\n'))}`;
    const l = kiri(korvTekst(read)); return l.length <= MEIL_MAX ? [l, false] : [kiri(KEEL.t('Kleebi nimekiri siia, see on juba kopeeritud.')), true];
  }
  const meiliNupp = () => `<a class="nupp2" data-meil href="${e(meil()[0])}">Saada e-postiga</a>`;
  const tabel = sisu => `<table class="tabel"><thead><tr><th scope="col">Toode, hind ${kmSilt()}</th>${VEERUD.map(v => `<th scope="col">${v[1]}</th>`).join('')}<th scope="col" class="arv">Summa</th></tr></thead>${sisu}</table>`;
  function ribaSisu() {
    const s = summa(), n = korv.reduce((s, r) => s + r.tk, 0);
    return `<p><b>Tellimuses ${korv.length} rida, ${n} tk</b><span class="tuhm t-sm">Tarne lisandub</span></p><p><b>${eur(s.tooted)}</b><span class="tuhm t-sm">${s.maar ? `Käibemaksuta ${eur(s.tooted / (1 + s.maar / 100))}` : 'käibemaksuta'}</span></p>${meiliNupp()}<a class="nupp" href="#/tellimus"><span>Vaata üle ja saada</span><i></i></a>`;
  }
  const nimekirjaRiba = () => `<div class="nimekiri" role="region" aria-label="Sinu nimekiri" ${korv.length ? '' : 'hidden'}>${ribaSisu()}</div>`;
  function sea(sku, i, tk, m) { // lahtri kogus nimekirja. Kui samal tootel on mitu RAL-koodi, muutub esimene rida.
    const l = read(sku, i), muud = l.slice(1).reduce((s, r) => s + r.tk, 0);
    if (!tk) korv = korv.filter(r => !l.includes(r));
    else if (!l.length) korv.push({ sku, h: i, tk, ral: '', ...(m ? { m } : {}) });
    else { if (tk > muud) l[0].tk = tk - muud; else { korv = korv.filter(r => !l.slice(1).includes(r)); l[0].tk = tk; } if (m && l.length === 1) l[0].m = m; else delete l[0].m; }
    hoia('korv', korv);
  }
  const arvuks = s => { const n = parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); return n > 0 ? n : 0; };
  const tukke = (h, m) => Math.ceil(Math.round(m * 1000) / h.mm);
  function varskenda() { // korv muutus väljaspool tabelit
    $$('[data-kog]').forEach(y => { const [sku, i] = y.dataset.kog.split(','), x = lahter(sku, +i); y.value = x.vaartus; y.nextElementSibling.textContent = x.silt; });
    $$('[data-reasumma]').forEach(y => y.textContent = reaSumma(toode(y.closest('tr').dataset.toode)));
    const r = $('.nimekiri'); if (r) { r.hidden = !korv.length; r.innerHTML = ribaSisu(); }
  }
  function kirjuta(x) {
    const [sku, i] = x.dataset.kog.split(','), t = toode(sku), h = t.hinnad[+i], v = arvuks(x.value), m = meetrites() && !!h.mm;
    const halb = x.value.trim() !== '' && !/^\d[\d\s]*([.,]\d*)?$/.test(x.value.trim()); x.setAttribute('aria-invalid', halb);
    sea(sku, +i, halb ? 0 : Math.min(99999, m ? tukke(h, v) : Math.ceil(v)), m ? v : 0);
    $$(`[data-kog="${x.dataset.kog}"]`).forEach(y => { y.nextElementSibling.textContent = halb ? 'Kirjuta arv' : lahter(sku, +i).silt; if (y !== x) y.value = x.value; });
    $$(`[data-toode="${sku}"] [data-reasumma]`).forEach(y => y.textContent = reaSumma(t));
    $$('[data-kylg]').forEach(y => y.innerHTML = kylgArv(y.dataset.kylg));
    const r = $('.nimekiri'); r.hidden = !korv.length; r.innerHTML = ribaSisu(); pais();
  }

  /* Kleebitud nimekiri: igal real tootekood, viimistlus ja kogus, eraldajaks tabulaator, semikoolon või tühik */
  const KOODID = new Map(A.tooted.map(t => [lyhem(t.sku), t]));
  const VARVID = [['mattwhite', /matt ?(valge|white)/i], ['black', /\b(must|black)\b/i], ['white', /\b(valge|white)\b/i], ['silver', /h[õo]be\S*|\bsilver\b/i], ['millfinish', /t[öo][öo]tlemata( alumiinium)?|\btoor\S*|\bmill ?finish\b/i]];
  function loeRida(rida) {
    let s = ' ' + rida.replace(/"/g, ' ') + ' ', ral = '', k = '';
    s = s.replace(/\bRAL[- ]?(\d{4})\b/i, (_, c) => { ral = 'RAL ' + c; k = 'ral'; return ' '; }).replace(/\bRAL\b(-toon)?/i, () => { k ||= 'ral'; return ' '; });
    const o = s.split(/[\t; ]+|,(?!\d)|(?<=[A-Za-z][\w-]*),/).filter(Boolean); let t;
    for (let n = 3; n && !t; n--) for (let i = 0; i + n <= o.length && !t; i++) if ((t = KOODID.get(lyhem(o.slice(i, i + n).join(''))))) o.splice(i, n);
    s = ' ' + o.join(' ') + ' ';
    if (!k) for (const [x, m] of VARVID) if (m.test(s)) { k = x; s = s.replace(m, ' '); break; }
    const kog = [...s.matchAll(/(?<![\w.,])(\d+(?:[.,]\d+)?)\s*(jm|m|tk|pcs|pc)?(?![\w.,])/gi)], q = kog.findLast(x => x[2]) || kog.at(-1);
    const h = !t ? -1 : t.hinnad.length === 1 && !k ? 0 : k ? t.hinnad.findIndex(x => x.k === k || (k === 'white' && x.k === 'mattwhite')) : -1;
    return { rida: rida.trim(), sku: t?.sku, h, ral, arv: q ? arvuks(q[1]) : 0, m: !!q && /^j?m$/i.test(q[2] || '') };
  }
  const reaTk = r => { const h = toode(r.sku).hinnad[Math.max(0, r.h)]; return r.m && h.mm ? tukke(h, r.arv) : Math.ceil(r.arv); };
  const korras = r => r.sku && r.h >= 0 && r.arv > 0;
  function kleebiVaade() {
    const l = kleebi.read, n = l?.filter(korras).length;
    return `<div class="kleebi"><label class="vali">Tootekoodid ja kogused<textarea data-kleebi rows="4" placeholder="ASP60 must 120 m&#10;ASP60-NV must 12 tk&#10;AST22 valge 40">${e(kleebi.tekst)}</textarea></label>
      <p class="tuhm t-sm">Kopeeri read Excelist või e-kirjast. Kui ühikut pole, loeme tükkidena.</p><div class="kleebi-teod"><button type="button" class="nupp2" data-kleebi-loe>Kontrolli nimekirja</button><label class="lisa-link fail-link"><input type="file" data-kleebi-fail accept=".xlsx,.xls,.csv,.txt">Lisa Exceli või CSV-fail</label></div><p role="status">${kleebi.teade}</p>
      ${l?.length ? `<ul class="leitud">${l.map((r, i) => { const t = r.sku && toode(r.sku); return `<li class="${korras(r) ? '' : 'on-puudu'}">${t ? `<div><b>${e(t.nimi.replace(' · ', ', '))}</b><span class="tuhm t-sm"><span data-oma>${t.sku}</span>${r.ral ? `, <span data-oma>${e(r.ral)}</span>` : ''}</span></div><select data-kleebi-toon="${i}" aria-label="Viimistlus, ${t.sku}">${r.h < 0 ? '<option value="-1">Vali viimistlus</option>' : ''}${t.hinnad.map((h, j) => `<option value="${j}" ${j === r.h ? 'selected' : ''}>${e(toonNimi(h))}</option>`).join('')}</select><span class="arv">${r.arv ? `${r.m && t.hinnad[0].mm ? `<span class="tuhm">${nr(r.arv)} m</span> ` : ''}<b>${reaTk(r)} tk</b>` : '<span class="viga">Kogus puudub</span>'}</span>` : `<div><b data-oma>${e(r.rida)}</b></div><span class="viga">Koodi ei leidnud</span>`}</li>`; }).join('')}</ul>${n ? NUPP(`Lisa ${n} rida tellimusse`, 'type="button" data-kleebi-lisa') : ''}` : ''}</div>`;
  }
  const kleebiUus = () => { $('#kleebi').innerHTML = kleebi.lahti ? kleebiVaade() : ''; };
  const vajab = () => { const n = kleebi.read.filter(r => !korras(r)).length; kleebi.teade = n ? `${n} rida vajab täpsustamist.` : 'Kõik read on korras.'; };
  // Exceli fail on zip: loeme esimese töölehe read brauseris, faili ei saadeta kuhugi
  async function loeXlsx(buf) {
    const v = new DataView(buf), u = new Uint8Array(buf), td = new TextDecoder(), f = {};
    let i = u.length - 22; while (i >= 0 && v.getUint32(i, true) !== 0x06054b50) i--;
    if (i < 0) throw new Error('zip');
    for (let k = 0, p = v.getUint32(i + 16, true), n = v.getUint16(i + 10, true); k < n; k++) { const nl = v.getUint16(p + 28, true); f[td.decode(u.subarray(p + 46, p + 46 + nl))] = [v.getUint16(p + 10, true), v.getUint32(p + 20, true), v.getUint32(p + 42, true)]; p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
    const ava = async nimi => { const x = f[nimi]; if (!x) return ''; const a = x[2] + 30 + v.getUint16(x[2] + 26, true) + v.getUint16(x[2] + 28, true), osa = u.subarray(a, a + x[1]); return x[0] ? new Response(new Blob([osa]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : td.decode(osa); };
    const xml = s => new DOMParser().parseFromString(s, 'application/xml'), tekst = el => [...el.getElementsByTagName('t')].map(x => x.textContent).join('');
    const ss = [...xml(await ava('xl/sharedStrings.xml') || '<a/>').getElementsByTagName('si')].map(tekst), leht = Object.keys(f).filter(x => /^xl\/worksheets\/[^/]+\.xml$/.test(x)).sort()[0];
    if (!leht) throw new Error('leht');
    return [...xml(await ava(leht)).getElementsByTagName('row')].map(r => [...r.getElementsByTagName('c')].map(c => { const t = c.getAttribute('t'), w = c.getElementsByTagName('v')[0]?.textContent ?? ''; return t === 's' ? ss[+w] ?? '' : t === 'inlineStr' ? tekst(c) : w; }).filter(Boolean).join(' ')).join('\n');
  }
  async function kleebiFail(fail) {
    const nimi = fail.name.toLowerCase(); let tekst = null, teade = '';
    if (nimi.endsWith('.xls')) teade = 'Vana .xls-faili ei saa lugeda. Salvesta see Excelis .xlsx-failina.';
    else try { tekst = nimi.endsWith('.xlsx') ? await loeXlsx(await fail.arrayBuffer()) : await fail.text(); } catch { teade = 'Faili ei saanud lugeda. Kopeeri read Excelist ja kleebi siia.'; }
    kleebi.lahti = true; $('#kleebi').hidden = false; $('[data-kleebi-ava]')?.setAttribute('aria-expanded', 'true');
    if (tekst == null) { kleebi.teade = teade; kleebiUus(); } else { kleebi.tekst = tekst.trim(); kleebiLoe(); }
    $('[data-kleebi]')?.focus({ preventScroll: true }); $('#kleebi').scrollIntoView({ block: 'nearest' });
  }
  function kleebiLoe() { kleebi.read = kleebi.tekst.split(/\r?\n/).filter(x => /\d/.test(x)).map(loeRida); if (kleebi.read.length) vajab(); else kleebi.teade = 'Kleebi vähemalt üks rida koodi ja kogusega.'; kleebiUus(); }
  function lisaRida(r) { if (toode(r.sku).hinnad[r.h].k !== 'ral') r.ral = ''; const s = korv.find(x => x.sku === r.sku && x.h === r.h && (x.ral || '') === (r.ral || '')); if (s) { s.tk += r.tk; delete s.m; } else korv.push({ sku: r.sku, h: r.h, tk: r.tk, ral: r.ral || '' }); }
  const uuesti = v => { hoia('korv', korv); const y = scrollY; joonista(false); scrollTo(0, y); $(v)?.focus({ preventScroll: true }); };

  /* Lehed */
  const lehed = {
    ''() {
      const pop = ['AST8', 'AST22', 'ASP60', 'ASPL35'].map(toode).filter(Boolean);
      const h = (p, led) => eur(hindKm(Math.min(...otsi({ pind: p, led }).map(alates).filter(x => x != null))));
      return `<section class="ava"><div class="ava-tekst"><h1 class="t-display">Varjuprofiilid ja põrandaliistud</h1><p class="t-lg">Varjuprofiil jätab lae või põranda äärde kitsa vuugi. Valgusjoone loomiseks vali LED-kanaliga profiil.</p><div class="ava-teod">${NOOL('Vaata tooteid', 'href="#/tooted"')}<a class="link" href="#/paring?vaba=1">Saada joonis või nimekiri</a></div>
        <form class="ava-raagi" data-raagi-avaleht><label for="ava-raagi">Kirjelda oma sõnadega, mida vajad</label><div><input id="ava-raagi" autocomplete="off" placeholder="must põrandaliist 60 mm, 120 m"><button type="button" class="ikoon ava-mikrofon" data-raagi="kohe" aria-label="Räägi" title="Räägi">${MIKROFON}</button><button class="nupp2">Edasi</button></div></form><p class="tuhm t-sm">Tarnime üle Euroopa.</p></div>
        <div class="ava-kuva"><div class="ava-foto"><img src="p/ava.jpg" alt="Hämar minimalistlik eluruum: lae all jookseb valgusjoon, seinas on peened vuugid ja põranda kohal vari" fetchpriority="high">
          <a class="punkt" style="left:55%;top:23.700%" href="#/tooted?pind=ceiling&led=jah"><i></i><span>LED-kanaliga laeprofiilid <b>alates ${h('ceiling', 'jah')}/tk</b></span></a>
          <a class="punkt" style="left:55%;top:47%" href="#/tooted?pind=wall"><i></i><span>Seinaprofiilid <b>alates ${h('wall')}/tk</b></span></a>
          <a class="punkt" style="left:50%;top:78.700%" href="#/tooted?pind=floor"><i></i><span>Põranda varjuprofiilid <b>alates ${h('floor')}/tk</b></span></a></div></div></section>
      <form class="kiir" data-kiir><h2 class="t-h4">Vali sobiv profiil</h2>${valik('pind', 'Tooterühm', [['', 'Kõik'], ...PINNAD])}${valik('led', 'LED-kanal', LED)}${valik('toon', 'Viimistlus', TOON)}${NUPP('<span data-arv></span>', 'type="submit"')}</form>
      <section class="jaotis"><div class="jaotis-pea"><div><h2 class="t-h1">Võrdle lahendusi samas ruumis</h2></div></div><div class="muutus" data-seis="tava"><div>${TUBA()}</div><div class="muutus-parem"><div class="valikud">${SEISUD.map(s => `<button data-seis="${s[0]}" aria-pressed="false"><strong class="t-h4">${s[1]}</strong><p>${s[2]}</p></button>`).join('')}</div><div class="lahivaated">${LAHI()}</div><div class="seisulingid" data-seisulingid></div></div></div></section>
      <section class="jaotis"><div class="jaotis-pea"><div><h2 class="t-h1">Varjuprofiilid ja liistud interjööris</h2><p class="t-lg tuhm">Vali lahendus ja vaata, millised profiilid selleks sobivad.</p></div></div><div class="lahendused libis">${LAHENDUSED.map(lahendusKaart).join('')}</div></section>
      <section class="jaotis"><div class="jaotis-pea"><div><h2 class="t-h1">Populaarsed profiilid</h2><p class="tuhm">Hinnad ${kmSilt()}</p></div><a class="link" href="#/tooted">Vaata kõiki tooteid</a></div>${ruudustik(pop)}</section>
      <section class="rohe"><div><h2 class="t-h1">Vajad abi profiilide valimisel?</h2><p>Saada joonis, tabel või lühikirjeldus. Aitame valida profiilid ja arvutame vajaliku koguse.</p>${NOOL('Saada joonis', 'href="#/paring?vaba=1"', 'nupp-hele')}<p>Eelistad kirjutada? <a class="tekstilink" href="mailto:sales@nordgap.com">sales@nordgap.com</a></p></div><img src="${pilt('343')}" alt="Pikk hele koridor seinaga tasa ustega" loading="lazy"></section>
      <section class="jaotis"><div class="kaks"><div style="display:grid;gap:16px"><h2 class="t-h1">Tarne ja maksmine</h2><p class="t-lg tuhm" style="max-width:480px">Kinnitame lõpliku hinna ja tarneaja pakkumises. Kui pakkumine sobib, saadame arve, mille saad tasuda pangaülekandega.</p></div>
        <div class="tarne"><label class="vali">Tarneriik${riigiValik('riik-tarne', true)}</label><div data-tarne style="display:grid;gap:8px;justify-items:start">${tarne()}</div></div></div></section>
      <section class="jaotis"><div class="kaks"><h2 class="t-h1">Korduvad küsimused</h2><div class="kkk">${KKK.map(k => `<details><summary>${k[0]}</summary><p>${k[1]}</p></details>`).join('')}</div></div></section>`;
    },
    tooted(_, p) {
      const l = otsi(p), P = PINNAD.find(x => x[0] === p.pind);
      l.sort((a, b) => p.jrk === 'hind' ? alates(a) - alates(b) : (b.fotod.length > 0) - (a.fotod.length > 0) || a.ryhmad.includes('accessories') - b.ryhmad.includes('accessories'));
      const pea = l.filter(t => !t.ryhmad.includes('accessories')), lisad = l.filter(t => t.ryhmad.includes('accessories'));
      return `<div class="leht-pea"><h1 class="t-h1">${p.q ? `Otsing: ${e(p.q)}` : P ? P[1] : 'Profiilid, põrandaliistud ja tarvikud'}</h1></div><div class="pood">${kylg('tooted', p)}<div class="pood-sisu"><form class="filtrid" data-filter>${valik('led', 'LED-kanal', LED, p.led)}${valik('toon', 'Viimistlus', TOON, p.toon)}${valik('jrk', 'Sordi', [['', 'Soovitatud'], ['hind', 'Soodsamad enne']], p.jrk)}<p class="tuhm" role="status" style="min-height:48px;display:flex;align-items:center">${mitu(l.length)}, hinnad ${kmSilt()}</p>${vaade('tooted', p)}</form>
        ${!l.length ? `<p class="t-lg">${p.q ? 'Selle nime või koodiga toodet ei leidnud. Kontrolli koodi või küsi nõu.' : 'Valitud filtritele ei vasta ükski toode. Muuda filtreid või küsi nõu.'}</p><div class="ava-teod"><a class="link" href="#/tooted${p.pind ? '?pind=' + p.pind : ''}">Eemalda filtrid</a><a class="link" href="#/paring">Küsi nõu</a></div>` : p.q && pea.length && lisad.length ? `${ruudustik(pea, p.toon)}<h2 class="t-h3 vahe">Tarvikud</h2>${ruudustik(lisad, p.toon)}` : ruudustik(l, p.toon)}</div></div>`;
    },
    kiirtellimus(_, p) {
      const l = otsi({ pind: p.pind, led: p.led, q: p.q }), P = PINNAD.find(x => x[0] === p.pind);
      const osad = P ? [[P[1], l]] : PINNAD.map(([k, n]) => [n, l.filter(t => t.ryhmad[0] === k)]).filter(x => x[1].length), eelmine = loe('eelmine', []);
      return `<div class="leht-pea"><h1 class="t-h1">Ärikliendile</h1><p class="t-lg tuhm">Telli mitu toodet korraga, saada joonis või nimekiri ja saa pakkumine ettevõtte nimele.</p></div><nav class="paringu-tee on-kolm" aria-label="Ärikliendi valikud">${[['#/kiirtellimus?pind=ceiling', 'Kiirtellimus', 'Kirjuta kogus, lisa Exceli fail või ütle tellimus.', 1], ['#/paring?vaba=1', 'Hinnapäring joonise järgi', 'Lisa fail ja kontakt, valmis.'], ['#/edasimuujale', 'Edasimüüjale', 'Hakka Nordgapi edasimüüjaks.']].map(x => `<a href="${x[0]}" ${x[3] ? 'aria-current="true"' : ''}><strong>${x[1]}</strong><span>${x[2]}</span></a>`).join('')}</nav><div class="pood">${kylg('kiirtellimus', p)}<div class="pood-sisu">
        <div class="filtrid"><fieldset class="valik2"><legend>Kogus</legend>${[['tk', 'Tükkides'], ['m', 'Meetrites']].map(x => `<label><input type="radio" name="yhik" value="${x[0]}" ${x[0] === moot ? 'checked' : ''}><span>${x[1]}</span></label>`).join('')}</fieldset><form data-filter>${valik('led', 'LED-kanal', LED, p.led)}</form><button type="button" class="nupp2" data-kleebi-ava aria-expanded="${kleebi.lahti}" aria-controls="kleebi">Kleebi nimekiri</button><label class="nupp2 fail-link"><input type="file" data-kleebi-fail accept=".xlsx,.xls,.csv,.txt">Lisa Exceli fail</label><button type="button" class="nupp2" data-raagi="ava" aria-controls="raagi" aria-expanded="${document.body.dataset.raagi === '1'}">${MIKROFON}<span>Ütle tellimus</span></button>${vaade('kiirtellimus', p)}</div>
        <div id="kleebi" ${kleebi.lahti ? '' : 'hidden'}>${kleebi.lahti ? kleebiVaade() : ''}</div>
        ${!korv.length && eelmine.length ? `<p class="eelmine"><span>${eelmine.length} rida eelmisest päringust</span><button type="button" class="lisa-link" data-eelmine>Lisa samad tooted</button></p>` : ''}
        ${p.q ? `<p class="eelmine"><span>Otsing: ${e(p.q)}</span><a class="lisa-link" href="${poeUrl('kiirtellimus', p, { q: '' })}">Eemalda otsing</a></p>` : ''}
        ${l.length ? tabel(osad.map(([n, x]) => `<tbody>${osad.length > 1 ? `<tr class="ryhm"><th scope="colgroup" colspan="${VEERUD.length + 2}">${n}</th></tr>` : ''}${x.map(t => tabeliRida(t, p.pind !== 'accessories')).join('')}</tbody>`).join('')) : `<p class="t-lg">${p.q ? 'Selle nime või koodiga toodet ei leidnud. Kontrolli koodi või küsi nõu.' : 'Valitud filtritele ei vasta ükski toode. Muuda filtreid või küsi nõu.'}</p>`}</div></div>${nimekirjaRiba()}`;
    },
    lahendused: () => `<div class="leht-pea"><h1 class="t-h1">Varjuprofiilid ja liistud interjööris</h1><p class="t-lg tuhm">Vali lahendus ja vaata, millised profiilid selleks sobivad.</p></div><div class="sisu lahendused">${LAHENDUSED.map(lahendusKaart).join('')}</div>`,
    lahendus(id) {
      const l = LAHENDUSED.find(x => x.id === id); if (!l) return lehed.lahendused();
      return `<div class="kaks" style="padding:32px var(--serv) 0;align-items:end"><img src="${pilt(l.pilt)}" alt="${e(l.alt)}" style="width:100%;max-height:720px;object-fit:cover;object-position:${l.kaader || '50% 50%'}"><div style="display:grid;gap:32px;justify-items:start"><h1 class="t-h1">${l.nimi}</h1><p class="t-lg">${l.pikk}</p>${NOOL('Vaata profiile', 'href="#profiilid" data-keri')}<a class="link" href="#/paring?lahendus=${l.id}">Küsi nõu</a></div></div>
      <section class="jaotis" id="profiilid"><div class="jaotis-pea"><div><h2 class="t-h2">Sobivad profiilid</h2><p class="tuhm">Profiili valik sõltub ${{ ceiling: 'lae', floor: 'seina ja põranda' }[l.pind] || 'seina'} ehitusest ja viimistlusest. Aitame leida sobiva mudeli.</p></div><a class="link" href="#/tooted?pind=${l.pind}">Kõik ${PINNAD.find(x => x[0] === l.pind)[1].toLowerCase()}</a></div>${ruudustik(l.skud.map(toode).filter(Boolean))}</section>
      <section class="jaotis"><h2 class="t-h2" style="margin-bottom:32px">Teised lahendused</h2><div class="pinnad">${LAHENDUSED.filter(x => x !== l).slice(0, 4).map(x => `<a class="pind" href="#/lahendus/${x.id}"><img src="${pilt(x.pilt)}" alt="" loading="lazy" style="object-position:${x.kaader || '50% 50%'}"><h3 class="t-h4">${x.nimi}</h3></a>`).join('')}</div></section>`;
    },
    toode(sku, p) {
      const t = toode(sku); if (!t) return `<div class="valmis"><h1 class="t-h1">Seda toodet ei ole valikus</h1>${NOOL('Vaata tooteid', 'href="#/tooted"')}</div>`;
      const [n, m] = nimi(t), pildid = [...t.fotod, ...t.joonised], esi = Math.max(0, pildid.indexOf(toonFoto(t, t.hinnad[variant(t, p?.toon)].k)));
      const lyh = s => s.replace(/[-_ ]/g, '').toUpperCase(), sobib = A.tooted.filter(x => x.ryhmad.includes('accessories') && x.andmed.some(a => a.k === 'Ühildub' && a.v.split(',').some(v => lyh(v) === lyh(t.sku))));
      const mituKorraga = sobib.length || t.hinnad.length > 1;
      const lah = LAHENDUSED.filter(l => l.skud.includes(t.sku))[0] || LAHENDUSED.find(l => l.pind === t.ryhmad[0]);
      return `<div class="toode"><div class="galerii">${pildid.length ? `<div class="suurpilt"><img id="suur" ${pildid.length > 1 ? 'data-edasi' : ''} src="${pilt(pildid[esi])}" alt="${e(n)} ${t.sku}">${pildid.length > 1 ? `<div class="sirvi"><button data-samm="-1" aria-label="Eelmine pilt">${IK.nool}</button><span id="mitmes" aria-live="polite">${esi + 1} / ${pildid.length}</span><button data-samm="1" aria-label="Järgmine pilt">${IK.nool}</button></div>` : ''}</div><div class="pisi">${pildid.map((x, i) => `<button data-pilt="${x}" aria-pressed="${i === esi}" aria-label="${i < t.fotod.length ? 'Foto' : 'Mõõtjoonis'} ${i < t.fotod.length ? i + 1 : i - t.fotod.length + 1}"><img src="${pilt(x, '-s')}" alt="" loading="lazy"></button>`).join('')}</div>` : '<p class="tuhm">Foto lisandub. Mõõtjoonise saad müügist küsida.</p>'}</div>
        <form class="ost" data-ost="${t.sku}"><div><h1 class="t-h2">${e(n)}${m ? `, ${e(m)}` : ''}</h1><p class="t-code tuhm">${t.sku}</p></div>
        <div><p class="t-h3" data-hind></p><p class="tuhm t-sm" data-hind2></p></div>
        <div><p class="t-label">Viimistlus</p><div class="toonid">${t.hinnad.map((h, i) => { const v = (TOONID.find(x => x[0] === h.k) || [, , '#F4F4F4'])[2]; return `<button type="button" data-toon="${i}" aria-pressed="false"><span class="toon ${v === 'ral' ? 'ral' : ''}" style="${v === 'ral' ? '' : 'background:' + v}"></span>${e(toonNimi(h))}</button>`; }).join('')}</div>${t.hinnad.some(h => h.k === 'ral') ? '<label class="vali" data-ral hidden>RAL-kood<input name="ral" autocomplete="off" placeholder="näiteks RAL 9010"></label>' : ''}</div>
        <div><div class="kogus">${t.hinnad[0]?.mm ? '<label class="vali">Vajalik kogupikkus (m)<input name="m" inputmode="decimal" placeholder="näiteks 18"></label>' : ''}<label class="vali">Kogus (tk)<input name="tk" type="number" min="1" max="9999" value="1"></label></div><p class="tuhm t-sm" data-pikkus aria-live="polite"></p></div>
        <div><label class="vali">Tarneriik${riigiValik('riik-toode', true)}</label><p class="summa"><span class="tuhm">Tooted</span><span data-summa></span></p><p class="summa"><span class="tuhm">Eeldatav saatmiskulu</span><span data-saatmine></span></p><p class="summa"><span>Hinnanguline kogusumma</span><strong class="t-h4" data-kokku></strong></p><p class="tuhm t-sm" data-summasilt></p>${NUPP('Lisa tellimusse', 'type="submit"', 'nupp-lai')}<div class="ost-teod"><a class="lisa-link" data-meil-toode href="mailto:sales@nordgap.com">Saada e-postiga</a>${mituKorraga ? `<a class="lisa-link" href="#korraga" data-keri>${sobib.length ? 'Telli koos tarvikutega' : 'Telli mitu viimistlust korraga'}</a>` : ''}</div><p class="tuhm t-sm">Päring ei kohusta ostma. Enne pakkumise saatmist kontrollime saadavust ja tarneaega.</p><a class="link" data-kysi href="#/paring?toode=${t.sku}">Küsi selle toote kohta nõu</a></div></form></div>
      <div class="osta-riba"><span><b class="t-label" data-summa></b><span class="tuhm t-sm" data-riba></span></span>${NUPP('Lisa tellimusse', 'data-osta')}</div>
      ${mituKorraga ? `<section class="jaotis" id="korraga"><div class="jaotis-pea"><div><h2 class="t-h2">${sobib.length ? 'Telli koos tarvikutega' : 'Telli mitu viimistlust korraga'}</h2><p class="tuhm">Kirjuta kogused, need lähevad kohe tellimusse.</p></div></div>${tabel(`<tbody>${tabeliRida(t, false)}${sobib.map(x => tabeliRida(x, false)).join('')}</tbody>`)}</section>` : ''}
      <section class="jaotis"><div class="kaks"><div style="display:grid;gap:16px"><h2 class="t-h2">Andmed</h2><p class="tuhm">${e(kirjeldus(t))}</p></div><dl class="andmed">${t.andmed.map(a => `<div><dt>${e(a.k === 'Pikkus' && t.hinnad[0]?.mm && !t.hinnad[0].rull ? (t.ryhmad.includes('skirting') ? 'Liistu pikkus' : 'Profiili pikkus') : a.k)}</dt><dd ${a.k === 'Pikkus' ? 'data-pikk' : ''}>${e(a.v.replace(' · ', ', '))}</dd></div>`).join('')}</dl></div></section>
      ${lah ? `<section class="jaotis"><div class="kaks" style="align-items:end"><img src="${pilt(lah.pilt)}" alt="${e(lah.alt)}" loading="lazy" style="width:100%;max-height:560px;object-fit:cover;object-position:${lah.kaader || '50% 50%'}"><div style="display:grid;gap:16px;justify-items:start"><h2 class="t-h2">Ruumis: ${lah.nimi.toLowerCase()}</h2><p class="tuhm">${lah.pikk}</p><a class="link" href="#/lahendus/${lah.id}">Vaata lahendust</a></div></div></section>` : ''}
      ${nimekirjaRiba()}`;
    },
    tellimus() {
      if (!korv.length) return `<div class="valmis"><h1 class="t-h1">Sa pole veel tooteid valinud</h1><p class="t-lg tuhm">Vali tooted või saada meile projekti kirjeldus. Aitame leida sobivad profiilid.</p>${loe('eelmine', []).length ? `<button type="button" class="nupp2" data-eelmine>Lisa eelmise päringu tooted</button>` : ''}${NOOL('Vaata tooteid', 'href="#/tooted"')}<a class="link" href="#/paring">Küsi hinnapakkumist</a></div>`;
      const s = summa();
      return `<div class="leht-pea"><h1 class="t-h1">Valitud tooted</h1><div class="tell-teod"><a class="lisa-link" href="#/kiirtellimus?pind=ceiling">Lisa veel tooteid</a><button type="button" class="lisa-link" data-kopeeri-nimekiri>Kopeeri nimekiri</button><a class="lisa-link" data-meil href="${e(meil()[0])}">Saada e-postiga</a></div></div><div class="tell${korv.length > 5 ? ' on-tihe' : ''}"><div>${korv.map((r, i) => { const t = toode(r.sku), h = t.hinnad[r.h], f = toonFoto(t, h.k) || t.fotod[0] || t.joonised[0]; return `<div class="rida">${f ? `<img src="${pilt(f, '-s')}" alt="">` : '<span class="kuva"></span>'}<div><a class="t-label" href="#/toode/${t.sku}?toon=${h.k}">${e(t.nimi.replace(' · ', ', '))}</a><span class="tuhm t-sm">${t.sku}, ${e(toonNimi(h))}${h.mm ? `, kokku ${nr(r.tk * h.mm / 1000)} m` : ''}</span>${h.k === 'ral' ? `<label class="ral-rida">RAL-kood<input data-ral-rida="${i}" value="${e(r.ral || '')}" autocomplete="off" placeholder="näiteks RAL 9010"></label>` : ''}<span class="mitu"><button data-mitu="${i},-1" aria-label="Vähem, ${t.sku}">−</button><input data-kogus="${i}" inputmode="numeric" autocomplete="off" value="${r.tk}" aria-label="Kogus, ${t.sku}"><button data-mitu="${i},1" aria-label="Rohkem, ${t.sku}">+</button><button data-mitu="${i},0" style="width:auto;font-size:14px;padding:0 12px;text-decoration:underline;text-underline-offset:3px">Eemalda</button></span></div><strong class="t-label">${h.tk == null ? 'päringuga' : eur(hindKm(h.tk) * r.tk)}</strong></div>`; }).join('')}
        <dl class="andmed" style="margin-top:32px"><div><dt>Tooted</dt><dd>${eur(s.tooted)}</dd></div><div><dt>Eeldatav saatmiskulu, ${e(riigiNimi())}</dt><dd>${s.tarne == null ? 'selgub pakkumises' : eur(s.tarne)}</dd></div><div><dt style="color:inherit" class="t-h4">Hinnanguline kogusumma</dt><dd class="t-h4">${eur(s.kokku)}</dd></div>${s.maar ? `<div><dt>Sellest käibemaks ${s.maar}%</dt><dd class="tuhm">${eur(s.km)}</dd></div>` : ''}</dl><p class="tuhm t-sm">${s.maar ? '' : 'Hinnad on käibemaksuta. '}Lõpliku hinna ja tarneaja kinnitame pakkumises. Arve saad tasuda pangaülekandega.</p>${klient !== 'era' && s.maar ? '<p class="tuhm t-sm">Summa on esialgne ja sisaldab käibemaksu. Kontrollime KMKR-numbri ja kinnitame käibemaksu pakkumises.</p>' : ''}</div>
        <form class="vorm" data-vorm="tellimus" novalidate><h2 class="t-h3 lai">Kontaktandmed</h2>
        ${kontakt()}<div class="lai">${NUPP('Saada hinnapäring', 'type="submit"', 'nupp-lai')}<p class="viga" data-viga role="alert"></p></div><p class="tuhm t-sm lai">Hinnapäring ei kohusta ostma. Vastame tavaliselt ühe tööpäeva jooksul.</p></form></div>`;
    },
    paring(_, p) {
      if (!p.vaba) return abiLeht(p);
      const l = LAHENDUSED.find(x => x.id === p.lahendus), t = toode(p.toode), teema = l || t, h = t && t.hinnad[variant(t, p.toon)];
      const v = l ? 'lahendus=' + l.id : t ? 'toode=' + t.sku + (p.toon ? '&toon=' + p.toon : '') : '';
      const sisu = `<label class="vali lai">${teema ? 'Mida soovid teada?' : 'Tootekoodid ja kogused või projekti kirjeldus'}<textarea name="sisu" aria-describedby="abi-sisu viga-sisu"></textarea><span class="t-sm" id="abi-sisu">${teema ? 'Märgi ka ligikaudne kogupikkus ja viimistlus.' : 'Näiteks ASP60, must, 120 m. Kui joonis on lisatud, võib see väli tühjaks jääda.'}</span><span class="viga" id="viga-sisu"></span></label>`;
      return `<div class="leht-pea"><h1 class="t-h1">Hinnapäring</h1><p class="t-lg tuhm">Lisa joonis või tootenimekiri. Kogused arvutame ise ja saadame pakkumise.</p></div>${paringuTee(v, true)}<div class="tell"><form class="vorm" data-vorm="paring" novalidate>
        ${teema ? `<div class="lai teema"><p>${l ? `Päring puudutab lahendust „${l.nimi}“.` : `Päring puudutab toodet ${t.sku}, ${e(t.nimi.replace(' · ', ', '))}${p.toon ? `. Viimistlus: ${toonNimi(h).toLowerCase().replace('ral', 'RAL')}` : ''}.`}</p><label class="vali">Mille kohta küsid?<select data-teema>${[['', 'Kogu projekt'], ...(t && !l ? [[v, 'Toode ' + t.sku]] : []), ...LAHENDUSED.map(x => ['lahendus=' + x.id, x.nimi])].map(x => `<option value="${x[0]}" ${x[0] === v ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label></div>` : ''}
        <div class="lai failid"><span class="tuhm t-sm" id="failid-silt">PDF, DWG, Excel või pilt</span><label class="nupp2 nupp2-fail"><input type="file" name="fail" multiple accept=".pdf,.xls,.xlsx,.dwg,.jpg,.png" aria-describedby="failid-silt">Lisa joonis või nimekiri</label><ul data-failid aria-live="polite"></ul></div>
        ${sisu}${vali('nimi', 'Nimi', 'name')}${vali('epost', 'E-post', 'email', 'email')}<label class="vali">Ettevõte (valikuline)<input name="firma" autocomplete="organization"></label><label class="vali">Tarneriik${riigiValik('riik-par', true)}</label>
        <div class="lai">${NUPP('Saada hinnapäring', 'type="submit"')}<p class="viga" data-viga role="alert"></p></div><p class="tuhm t-sm lai">Hinnapäring ei kohusta ostma. Vastame tavaliselt ühe tööpäeva jooksul.</p></form>
        <div class="paring-korval"><div class="kaader"><img src="${pilt('344')}" alt="Vaade uksest vannituppa, kus vanni all on valgusjoon"></div><div><p>Eelistad kirjutada? Saada päring aadressile <a class="tekstilink" href="mailto:sales@nordgap.com">sales@nordgap.com</a>.</p><button class="lisa-link" data-kopeeri="sales@nordgap.com">Kopeeri aadress</button></div><a class="link" href="#/edasimuujale">Soovid saada edasimüüjaks?</a></div></div>`;
    },
    edasimuujale: () => `<div class="kaks" style="padding:64px var(--serv) 0;align-items:center"><div style="display:grid;gap:32px;justify-items:start"><h1 class="t-h1">Hakka Nordgapi edasimüüjaks</h1><p class="t-lg">Meie valikus on lae-, seina- ja põrandaprofiilid ning põrandaliistud. Edasimüüjatele pakume koolitust, tootejooniseid ja fotosid.</p>${NOOL('Küsi koostöötingimusi', 'href="mailto:partners@nordgap.com"')}<p>Kirjuta aadressil <a class="tekstilink" href="mailto:partners@nordgap.com">partners@nordgap.com</a></p></div><img src="${pilt('339')}" alt="Valge seina nurk varjujoonega põranda kohal" style="width:100%"></div><section class="jaotis"><h2 class="t-h2" style="margin-bottom:32px">Kohalikud edasimüüjad</h2><div class="pinnad">${A.riigid.filter(r => r.partner).map(r => `<div><h3 class="t-h4">${e(r.nimi)}</h3><p class="tuhm">${e(r.partner.firma)}</p><a class="link" href="${r.partner.url}" target="_blank" rel="noopener">${r.partner.silt}</a></div>`).join('')}</div></section>`,
    tanan: () => `<div class="valmis"><h1 class="t-h1">Aitäh! Saime sinu hinnapäringu kätte.</h1><p class="t-lg">Vastame e-posti teel, tavaliselt ühe tööpäeva jooksul.</p><p class="tuhm">See on prototüüp, päriselt päringut ei saadetud.</p>${NOOL('Tagasi avalehele', 'href="#/"')}</div>`,
  };
  const vali = (n, silt, ac, tyyp = 'text') => `<label class="vali">${silt}<input name="${n}" type="${tyyp}" autocomplete="${ac}" required aria-describedby="viga-${n}"><span class="viga" id="viga-${n}"></span></label>`;

  /* Kontaktandmed. Ettevõte leitakse nime või registrikoodi järgi äriregistrist, EL-i ettevõte KMKR-numbri järgi, teisel korral on kõik juba täidetud. */
  const FIRMAD = [["PROSPACE OÜ", "16821459", "Harju maakond, Tallinn, Põhja-Tallinna linnaosa, Vana-Kalamaja tn 8-110", "10412"], ["Aktsiaselts Merko Ehitus Eesti", "12203636", "Harju maakond, Tallinn, Kesklinna linnaosa, Järvevana tee 9g", "11314"], ["Nordecon AS", "10099962", "Harju maakond, Tallinn, Põhja-Tallinna linnaosa, Toompuiestee 35", "10149"], ["NOBE DBH OÜ", "16804189", "Pärnu maakond, Häädemeeste vald, Laadi küla, Siimu tee 6", "86503"], ["OÜ Astlanda Ehitus", "11366804", "Harju maakond, Tallinn, Mustamäe linnaosa, Mäealuse tn 2/4", "12618"], ["Osaühing Mapri Ehitus", "10131080", "Tartu maakond, Tartu linn, Tartu linn, Tiigi tn 78", "50410"], ["aktsiaselts EHITUSFIRMA RAND JA TUULBERG", "10086190", "Tartu maakond, Tartu linn, Tartu linn, Paju tn 2", "50603"], ["OÜ Fund Ehitus", "11277437", "Harju maakond, Tallinn, Kesklinna linnaosa, Veerenni tn 40a", "10138"], ["AS YIT Eesti", "10093801", "Harju maakond, Tallinn, Kesklinna linnaosa, Pärnu mnt 102b", "11312"], ["AS Oma Ehitaja", "11146149", "Harju maakond, Tallinn, Kesklinna linnaosa, Pärnu mnt 105", "11312"]].map(f => ({ nimi: f[0], kood: f[1], aadress: lyhiAadress(f[2], f[3]), riik: 'EE' }));
  // VIES-i päris vastused 28.12.2026. Brauserist otse VIES-ist küsida ei saa, päris lehel teeb seda server. Saksamaa kinnitab numbri, aga nime ei anna.
  const KMKR = { FI01126502: ['YIT Oyj', 'PL 36, 00621 Helsinki'], LV42103000187: ['Akciju sabiedrība "UPB"', 'Dzintaru iela 17, Liepāja, LV-3401'], DE811115368: null };
  function lyhiAadress(a, ind) { const o = a.split(', ').filter((x, i, l) => !/ (maakond|linnaosa)$/.test(x) && l.indexOf(x) === i).reverse(); const linn = (o.pop() || '').replace(/ linn$/, ''); return [...o, `${ind || ''} ${linn}`.trim()].join(', '); }
  let ettevote = null, kasitsi = false, koht = 'firma', meeles = false, muudab = false, tuttav = loe('tuttav', null), registrita = !!window.TEE, leiud = [], aktiivne = -1, otsija, otsiAeg;
  const EL = Object.keys(A.km).map(x => x === 'GR' ? 'EL' : x);
  const onKmkr = s => { const x = s.replace(/[\s.-]/g, '').toUpperCase(); return EL.includes(x.slice(0, 2)) && /^[A-Z]{2}[0-9A-Z]{8,12}$/.test(x) && /\d{5}/.test(x) ? x : ''; };
  const nimeta = r => (A.riigid.find(x => x.iso === r) || {}).nimi || '';
  // Tuttava kliendi andmed avatakse vormis: ta soovib muuta või on tarneriik teine kui eelmisel korral
  const VALJAD = ['nimi', 'epost', 'tel', 'linn', 'muuriik', 'firma', 'kmkr'];
  function eeltaida() { muudab = meeles = true; klient = tuttav.klient; ettevote = tuttav.ettevote; koht = tuttav.koht; kasitsi = !ettevote && !!tuttav.firma; mustand = { ...mustand, ...Object.fromEntries(VALJAD.map(k => [k, tuttav[k] || ''])) }; }
  function kontakt() {
    if (tuttav && !muudab && tuttav.riik !== riik) { eeltaida(); if (koht === 'firma') mustand.linn = ''; }
    if (ettevote && koht === 'firma' && ettevote.riik !== riik) koht = 'objekt';
    if (tuttav && !muudab) return `<div class="lai tuttav"><p class="t-label">Kasutame sinu eelmise päringu andmeid</p><dl class="andmed">${[['Ettevõte', tuttav.ettevote?.nimi || tuttav.firma], ['Nimi', tuttav.nimi], ['E-post', tuttav.epost], ['Telefon', tuttav.tel], ['Tarne', [tuttav.koht === 'firma' && tuttav.ettevote ? tuttav.ettevote.aadress : tuttav.linn, riik === 'XX' ? tuttav.muuriik : nimeta(riik)].filter(Boolean).join(', ')]].filter(x => x[1]).map(x => `<div><dt>${x[0]}</dt><dd ${x[0] === 'Tarne' ? '' : 'data-oma'}>${e(x[1])}</dd></div>`).join('')}</dl><div class="tell-teod"><button type="button" class="lisa-link" data-tuttav="muuda">Muuda andmeid</button><button type="button" class="lisa-link" data-tuttav="unusta">Kustuta andmed</button></div></div><label class="vali lai">Lisainfo (valikuline)<textarea name="mark"></textarea></label>`;
    const firma = klient !== 'era', aadress = '<label class="vali lai">Tarneaadress<input name="linn" autocomplete="street-address" placeholder="tänav, linn ja sihtnumber"></label>';
    return `<fieldset class="raadio lai"><legend>Kellele pakkumine teha?</legend>${[['ettevote', 'Ettevõte'], ['era', 'Eraisik']].map(x => `<label><input type="radio" name="klient" value="${x[0]}" ${(x[0] === 'era') === !firma ? 'checked' : ''}>${x[1]}</label>`).join('')}</fieldset>
      ${firma ? `<div class="lai firma">${ettevote ? `<div class="firma-valik"><div><b data-oma>${e(ettevote.nimi)}</b><span class="t-sm">${ettevote.kmkr ? 'KMKR-number' : 'Registrikood'} <span data-oma>${ettevote.kmkr || ettevote.kood}</span></span><span class="t-sm" data-oma>${e(ettevote.aadress)}</span></div><button type="button" class="lisa-link" data-firma-muuda>Muuda</button></div>`
        : kasitsi ? `<div class="firma-kasi">${vali('firma', 'Ettevõtte nimi', 'organization')}<label class="vali">Registrikood või KMKR-number<input name="kmkr" autocomplete="off"></label></div><button type="button" class="lisa-link" data-firma-muuda>Otsi registrist</button>`
        : `<label class="vali">Ettevõte<input name="otsing" data-firma role="combobox" aria-expanded="false" aria-controls="firma-leiud" aria-autocomplete="list" autocomplete="off" required placeholder="nimi, registrikood või KMKR-number" aria-describedby="firma-abi viga-otsing"><span class="viga" id="viga-otsing"></span></label><ul id="firma-leiud" class="firma-leiud" role="listbox" aria-label="Leitud ettevõtted" hidden></ul><p class="t-sm tuhm" id="firma-abi" role="status">${FIRMA_ABI()}</p><button type="button" class="lisa-link" data-firma-kasi>Sisesta ise</button>`}</div>` : ''}
      <label class="vali lai">Tarneriik${riigiValik('riik-tell', true)}</label>${riik === 'XX' ? vali('muuriik', 'Riigi nimi', 'country-name').replace('"vali"', '"vali lai"') : ''}
      ${firma && ettevote ? `<fieldset class="raadio lai"><legend>Kuhu tarnida?</legend>${[['firma', 'Ettevõtte aadressile'], ['objekt', 'Mujale, näiteks objektile']].map(x => `<label><input type="radio" name="koht" value="${x[0]}" ${koht === x[0] ? 'checked' : ''}>${x[1]}</label>`).join('')}</fieldset>${koht === 'objekt' ? aadress : ''}` : aadress}
      ${vali('nimi', firma ? 'Kontaktisik' : 'Nimi', 'name')}${vali('epost', 'E-post', 'email', 'email')}<label class="vali">Telefon (valikuline)<input name="tel" type="tel" autocomplete="tel"></label><label class="vali lai">Lisainfo (valikuline)<textarea name="mark"></textarea></label>
      <label class="meeles lai"><input type="checkbox" name="meeles" ${meeles ? 'checked' : ''}><span>Jäta andmed selles seadmes meelde, siis on järgmine päring kohe täidetud</span></label>`;
  }
  const FIRMA_ABI = () => registrita ? 'Näidis otsib väikesest valimist. Proovi Merko, Nordecon või FI01126502.' : 'Eesti ettevõtte leiad nime, teise EL-i riigi oma KMKR-numbri järgi.';
  const vormUuesti = (v, y = scrollY) => { joonista(false); scrollTo(0, y); $(v)?.focus({ preventScroll: true }); };
  function valiFirma(f) {
    ettevote = f; kasitsi = false; leiud = [];
    if (f.riik === riik) koht = 'firma'; else koht = 'objekt'; // riiki ise ei muuda, sest see muudab hinda
    delete mustand.otsing; vormUuesti('[name=nimi]');
  }
  function naitaLeide(teade = '') {
    const u = $('#firma-leiud'), x = $('[data-firma]'); if (!u) return;
    u.innerHTML = leiud.map((f, i) => `<li role="option" id="firma-${i}" data-leid="${i}" aria-selected="${i === aktiivne}"><b data-oma>${e(f.nimi)}</b><span class="t-sm" data-oma>${f.kmkr || f.kood}, ${e(f.aadress)}</span></li>`).join('');
    u.hidden = !leiud.length; x.setAttribute('aria-expanded', !!leiud.length); if (aktiivne >= 0) x.setAttribute('aria-activedescendant', 'firma-' + aktiivne); else x.removeAttribute('aria-activedescendant');
    $('#firma-abi').textContent = teade || FIRMA_ABI();
  }
  async function registrist(q, signal) { // viskab AbortErrori, kui otsing on vahepeal uuendatud
    const nr = onKmkr(q);
    if (nr && !nr.startsWith('EE')) { const l = KMKR[nr]; return l ? [{ nimi: l[0], aadress: l[1], kmkr: nr, riik: nr.slice(0, 2).replace('EL', 'GR') }] : []; }
    if (q.length < 3) return [];
    if (!registrita) try {
      const v = await fetch('https://ariregister.rik.ee/est/api/autocomplete?q=' + encodeURIComponent(q), { signal }); if (!v.ok) throw new Error(v.status);
      return ((await v.json()).data || []).filter(f => f.status === 'R').slice(0, 6).map(f => ({ nimi: f.name, kood: String(f.reg_code), aadress: lyhiAadress(f.legal_address, f.zip_code), riik: 'EE' }));
    } catch (viga) { if (viga.name === 'AbortError') throw viga; registrita = true; }
    return FIRMAD.filter(f => (f.nimi + ' ' + f.kood).toLowerCase().includes(q.toLowerCase())).slice(0, 6);
  }
  async function otsiFirmat(s) {
    otsija?.abort(); otsija = new AbortController(); leiud = []; aktiivne = -1; const q = s.trim(), nr = onKmkr(q);
    try { leiud = await registrist(q, otsija.signal); } catch { return; }
    if (leiud.length) { aktiivne = 0; naitaLeide(); return; }
    naitaLeide(nr && !nr.startsWith('EE') ? (KMKR[nr] === null ? 'Number kehtib, aga see riik nime ei avalda. Sisesta nimi ise.' : 'Prototüüp seda numbrit kontrollida ei saa. Sisesta andmed ise.') : q.length < 3 || registrita ? '' : 'Sellist ettevõtet ei leidnud. Kontrolli nime või sisesta andmed ise.');
  }

  function summa(read = korv) { // tarneloogika on sama mis poes (src/scripts/quote.ts), summad liidetakse kuvatud hindadest
    let tooted = 0, tk = 0, pikim = 0;
    for (const r of read) { const h = toode(r.sku).hinnad[r.h]; if (h.tk != null) tooted += hindKm(h.tk) * r.tk; if (h.mm && !h.rull) { tk += r.tk; pikim = Math.max(pikim, h.mm); } }
    const z = A.tsoonid.find(z => z.countries.includes(riik));
    const liik = !tk ? 'box' : tk >= A.alusAlates || (z && z.id >= 3 && pikim > A.pikkMax) ? 'pallet' : 'long';
    const tarne = z ? hindKm(z[liik]) : null, maar = kmMaar(), kokku = tooted + (tarne || 0);
    return { tooted, tarne, maar, km: kokku - kokku / (1 + maar / 100), kokku };
  }

  /* Tooteleht */
  let toon = 0;
  function arvuta(allikas) {
    const f = $('[data-ost]'); if (!f) return; const t = toode(f.dataset.ost), h = t.hinnad[toon]; if (!h) return;
    if (allikas === 'tk' && f.m) f.m.value = '';
    const soov = f.m ? parseFloat(f.m.value.replace(',', '.')) : 0, [yks, osa, mitmus] = yhik(t, h);
    // Kui klient andis pikkuse, arvutame tükid iga viimistluse järgi uuesti. Kui ta valis tükid, jääb tükkide arv.
    if (soov > 0 && h.mm) f.tk.value = Math.ceil(Math.round(soov * 1000) / h.mm);
    const tk = Math.max(1, parseInt(f.tk.value) || 1), mm = tk * h.mm, yle = Math.round(mm - soov * 1000), s = summa([{ sku: t.sku, h: toon, tk }]);
    $('[data-hind]').textContent = h.tk == null ? 'Hind päringuga' : `${eur(hindKm(h.tk))}/tk`;
    $('[data-hind2]').textContent = h.m != null ? `${eur(hindKm(h.m))}/m ${kmSilt()}` : kmSilt();
    $('[data-pikkus]').textContent = !h.mm ? '' : soov > 0 ? `${tk} ${tk === 1 ? yks : osa} × ${nr(h.mm / 1000)} m = ${nr(mm / 1000)} m.${yle > 0 ? ` See ületab soovitud pikkust ${yle < 1000 ? nr(yle / 10) + ' cm' : nr(yle / 1000) + ' m'} võrra.` : ''} Lõikevaru ei ole arvestatud.` : `Ühe ${osa} pikkus on ${nr(h.mm / 1000)} m.${h.rull ? '' : ` Müüme ${mitmus} täispikkuses.`}${tk > 1 ? ` Kokku ${nr(mm / 1000)} m.` : ''}`;
    if (h.mm && !h.rull && $('[data-pikk]')) $('[data-pikk]').textContent = `${h.mm} mm`;
    $$('[data-summa]').forEach(x => x.textContent = h.tk == null ? 'selgub pakkumises' : eur(s.tooted));
    $('[data-saatmine]').textContent = s.tarne == null ? 'selgub pakkumises' : eur(s.tarne);
    $('[data-kokku]').textContent = h.tk == null ? 'selgub pakkumises' : eur(s.kokku);
    $('[data-summasilt]').textContent = `${kmSilt().replace('k', 'K')}, kui tellid ainult seda toodet. Saatmiskulu sõltub riigist, kogusest ja pikkusest.`;
    $('[data-riba]').textContent = `${toonNimi(h)}, ${tk} tk`;
    $('[data-kysi]').href = `#/paring?toode=${t.sku}&toon=${h.k}`;
    if ($('[data-ral]')) $('[data-ral]').hidden = h.k !== 'ral';
    $$('[data-toon]').forEach((b, i) => b.setAttribute('aria-pressed', i === toon));
  }
  let aeg;
  function lisa(sku, h, tk, ral = '') {
    const oli = JSON.stringify(korv);
    const r = korv.find(r => r.sku === sku && r.h === h && (r.ral || '') === ral); if (r) { r.tk += tk; delete r.m; } else korv.push({ sku, h, tk, ral }); hoia('korv', korv); pais(); varskenda();
    naitaLisatud([{ sku, h, tk, ral }]); window.RAAGI?.klopsuga(oli); // ka klõpsuga lisatut saab häälega tagasi võtta
  }
  /* Kinnitus: toote pilt lendab tellimuse ikooni juurde ja kaart ütleb, mis lisati */
  const lisatudKast = document.createElement('div'); lisatudKast.className = 'lisatud'; lisatudKast.setAttribute('role', 'status'); document.body.append(lisatudKast);
  let lisatudAeg; const peidaLisatud = () => { clearTimeout(lisatudAeg); lisatudKast.innerHTML = ''; }, lisatudOota = ms => { clearTimeout(lisatudAeg); lisatudAeg = setTimeout(peidaLisatud, ms); };
  function naitaLisatud(read) {
    $('#teade').innerHTML = ''; const kuva = r => { const t = toode(r.sku), f = toonFoto(t, t.hinnad[r.h].k) || t.fotod[0] || t.joonised[0]; return f ? pilt(f, '-s') : ''; }, tkKokku = korv.reduce((s, r) => s + r.tk, 0);
    lisatudKast.innerHTML = `<div class="lisatud-kaart"><p class="lisatud-pea"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path pathLength="1" d="M6 17l7 7L26 9"/></svg><strong>Lisatud tellimusse</strong></p>
      <ul>${read.slice(0, 3).map(r => { const t = toode(r.sku), h = t.hinnad[r.h], src = kuva(r); return `<li>${src ? `<img src="${src}" alt="">` : '<i class="pilt0"></i>'}<div><b>${e(t.nimi.replace(' · ', ', '))}</b><span><span data-oma>${r.sku}</span>, <span>${e(toonNimi(h))}</span>${r.ral ? `, <span data-oma>${e(r.ral)}</span>` : ''}</span><span class="lisatud-kogus">${r.tk} tk</span></div></li>`; }).join('')}</ul>
      <p class="tuhm t-sm">Tellimuses ${korv.length} rida, ${tkKokku} tk</p><div class="lisatud-teod"><a class="nupp2" href="#/tellimus">Vaata tellimust</a><button type="button" class="lisa-link" data-lisatud-sulge>Jätka valimist</button></div></div>`;
    lisatudOota(7000); const siht = $('#pais a.ikoon'); if (!siht) return; siht.classList.remove('on-lisatud'); void siht.offsetWidth; siht.classList.add('on-lisatud'); setTimeout(() => siht.classList.remove('on-lisatud'), 2600);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    read.slice(0, 3).forEach((r, i) => {
      const src = kuva(r); if (!src) return; const alt = [TEE.hash.startsWith('#/toode/' + r.sku) && $('#suur'), $(`.kaart[data-kaart="${r.sku}"] .kuva`), $(`tr[data-toode="${r.sku}"] img`)].find(x => { const b = x && x.getBoundingClientRect(); return b && b.width && b.bottom > 80 && b.top < innerHeight; });
      const a = alt ? alt.getBoundingClientRect() : { left: innerWidth / 2 - 100, top: innerHeight / 2 - 100, width: 200, height: 200 }, b = siht.getBoundingClientRect(), k = Math.min(200, a.width), x = a.left + (a.width - k) / 2, y = Math.max(80, Math.min(innerHeight - k, a.top + (a.height - k) / 2)), dx = b.left + b.width / 2 - x - k / 2, dy = b.top + b.height / 2 - y - k / 2;
      const p = document.createElement('img'); p.src = src; p.alt = ''; p.className = 'lendab'; Object.assign(p.style, { left: x + 'px', top: y + 'px', width: k + 'px', height: k + 'px' }); document.body.append(p);
      p.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.06)', opacity: 1, offset: .2 }, { transform: `translate(${dx}px, ${dy}px) scale(.1)`, opacity: .6 }], { duration: 1000, delay: i * 150, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'both' }); setTimeout(() => p.remove(), 1050 + i * 150);
    });
  }
  lisatudKast.addEventListener('mouseenter', () => clearTimeout(lisatudAeg)); lisatudKast.addEventListener('mouseleave', () => lisatudOota(2500)); lisatudKast.addEventListener('focusin', () => clearTimeout(lisatudAeg));
  lisatudKast.addEventListener('click', ev => { if (ev.target.closest('a, button')) peidaLisatud(); });

  /* Hinnapäringu abiline: küsimused ükshaaval. Reeglipõhine, tehisaru taga ei ole. Hinda, tarneaega ega sobivust ta ei luba. */
  const TEADMATA = 'Ei tea veel';
  const ABI = {
    koht: { n: 'Lahendus', q: 'Milline tulemus sulle meeldib?', abi: 'Võid valida mitu.', mitu: 1, pildid: 1, v: LAHENDUSED.map(l => l.nimi) },
    led: { n: 'Valgus', q: 'Kas soovid ka valgust?', v: ['LED-valgusega', 'Ilma valguseta', TEADMATA] },
    maht: { n: 'Kogus', q: 'Mitu meetrit umbes vaja on?', abi: 'Ligikaudne arv sobib. Täpse koguse arvutame ise.', v: ['Kuni 10 m', '10 kuni 50 m', '50 kuni 200 m', 'Üle 200 m', TEADMATA] },
    toon: { n: 'Viimistlus', q: 'Mis viimistlust soovid?', v: ['Valge', 'Must', 'Hõbedane', 'Töötlemata alumiinium', 'RAL-toon', TEADMATA] },
    aeg: { n: 'Aeg', q: 'Millal profiile vajad?', v: ['Kuu aja jooksul', 'Kolme kuu jooksul', 'Hiljem', TEADMATA] },
    lisa: { n: 'Fail ja märkused', q: 'Kas sul on joonis või midagi lisada?', abi: 'Mõlemad on vabatahtlikud.', vaba: 1 },
  };
  const paringuTee = (v, kiire) => `<nav class="paringu-tee" aria-label="Kuidas soovid pakkumist küsida?">${[['#/paring?vaba=1' + (v ? '&' + v : ''), 'Mul on joonis või nimekiri', 'Lisa fail ja kontakt, valmis.', kiire], ['#/paring' + (v ? '?' + v : ''), 'Aita mul valida', 'Lühikesed küsimused ükshaaval.', !kiire]].map(x => `<a href="${x[0]}" ${x[3] ? 'aria-current="true"' : ''}><strong>${x[1]}</strong><span>${x[2]}</span></a>`).join('')}</nav>`;
  const uusAbi = () => ({ samm: 0, v: {}, teema: '' });
  let abi = uusAbi();
  // Tootelt tulles on lahendus, valgus ja viimistlus teada. Nõu küsides on esimene küsimus see, mida klient teada soovib.
  const sammud = p => toode(p.toode) ? ['lisa', 'maht', ...(p.toon ? [] : ['toon']), 'aeg'] : p.lahendus ? ['lisa', 'led', 'maht', 'toon', 'aeg'] : Object.keys(ABI);
  const vastus = k => k === 'lisa' ? [(abi.v.failid || []).join(', '), abi.v.lisa].filter(Boolean).join('. ') : k === 'koht' ? (abi.v.koht || []).join(', ') : abi.v[k] || '';
  function pakutud() {
    const l = LAHENDUSED.filter(x => (abi.v.koht || []).includes(x.nimi)), led = { 'LED-valgusega': true, 'Ilma valguseta': false }[abi.v.led], k = TOONID.find(t => t[1] === abi.v.toon)?.[0];
    const sobib = t => t && (led === undefined || t.led === led) && (!k || t.hinnad.some(h => h.k === k));
    const read = l.map(x => x.skud.map(toode).filter(sobib)), valja = []; // igast valitud lahendusest vaheldumisi
    for (let i = 0; i < 6 && valja.length < 3; i++) for (const x of read) if (x[i] && !valja.includes(x[i]) && valja.length < 3) valja.push(x[i]);
    return { l, k, valja };
  }
  function abiLeht(p) {
    const teema = p.toode || p.lahendus || '', t = toode(p.toode), l = LAHENDUSED.find(x => x.id === p.lahendus);
    if (abi.teema !== teema) { abi.samm = 0; abi.teema = teema; if (l) abi.v.koht = [l.nimi]; }
    const S = sammud(p), n = S.length, s = abi.samm = Math.min(abi.samm, n), k = S[s], a = ABI[k], { valja, k: toonK } = t ? { valja: [] } : pakutud(), vaba = new URLSearchParams({ vaba: 1, ...p });
    const read = [...(l ? ['koht'] : []), ...S], onVastus = read.some(x => vastus(x)) || t;
    const kokku = !onVastus ? '' : `<aside class="abi-kokku" aria-label="Sinu päring"><h2 class="t-h4">Sinu päring</h2>
      <dl>${t ? `<div><dt>Toode</dt><dd>${e(t.nimi.replace(' · ', ', '))}, ${t.sku}${p.toon ? ', ' + toonNimi(t.hinnad[variant(t, p.toon)]).toLowerCase().replace('ral', 'RAL') : ''}</dd></div>` : ''}${read.filter(vastus).map(x => `<div><dt>${ABI[x].n}</dt><dd ${x === 'lisa' ? 'data-oma' : ''}>${e(vastus(x))}</dd>${S.includes(x) && S.indexOf(x) !== s ? `<button type="button" class="lisa-link" data-abi-samm="${S.indexOf(x)}" aria-label="Muuda: ${ABI[x].n}">Muuda</button>` : ''}</div>`).join('')}</dl>
      ${valja.length ? `<div class="abi-pakub"><h3 class="t-label">Võimalikud profiilid</h3><ul>${valja.map(x => { const f = (toonK && toonFoto(x, toonK)) || x.fotod[0] || x.joonised[0]; return `<li>${f ? `<img src="${pilt(f, '-s')}" alt="">` : '<span></span>'}<a href="#/toode/${x.sku}${toonK ? '?toon=' + toonK : ''}">${e(x.nimi.replace(' · ', ', '))}</a><span class="tuhm t-sm">${x.sku}, ${toonK ? eur(hindKm(x.hinnad[variant(x, toonK)].tk)) : 'alates ' + eur(hindKm(alates(x)))}/tk</span></li>`; }).join('')}</ul><p class="tuhm t-sm">Sobivust kontrollime enne pakkumist.</p></div>` : ''}</aside>`;
    const tagasi = s ? `<button type="button" class="lisa-link" data-abi-samm="${s - 1}">Tagasi</button>` : '';
    const rada = `<div class="abi-rada"><span class="tuhm t-sm">${s < n ? `Küsimus ${s + 1} / ${n}` : 'Viimane samm'}</span><div><i style="width:${Math.round(s / n * 100)}%"></i></div></div>`;
    const kysimus = (q, abi) => `<div class="abi-q"><h2 class="t-h2" id="abi-q" tabindex="-1">${q}</h2>${abi ? `<p class="tuhm">${abi}</p>` : ''}</div>`;
    const v = abi.v[k], sees = x => a.mitu ? (v || []).includes(x) : v === x;
    const sisu = s >= n ? `<form class="vorm" data-vorm="abi" novalidate>${kysimus('Kuhu pakkumise saadame?')}${vali('nimi', 'Nimi', 'name')}${vali('epost', 'E-post', 'email', 'email')}<label class="vali lai">Tarneriik${riigiValik('riik-abi', true)}</label><div class="lai abi-jalg">${NUPP('Saada hinnapäring', 'type="submit"')}${tagasi}</div><p class="viga lai" data-viga role="alert"></p><p class="tuhm t-sm lai">Hinnapäring ei kohusta ostma. Vastame tavaliselt ühe tööpäeva jooksul.</p></form>`
      : `${kysimus(k === 'lisa' && teema ? 'Mida soovid teada?' : a.q, a.abi)}${a.vaba ? `<label class="vali">${teema ? 'Sinu küsimus' : 'Märkused'}<textarea data-abi-lisa placeholder="${teema ? 'näiteks kas profiil sobib kipsseina' : 'näiteks ruumid, seina materjal või RAL-kood'}">${e(abi.v.lisa || '')}</textarea></label><div class="failid"><label class="nupp2"><input type="file" multiple data-abi-fail accept=".pdf,.xls,.xlsx,.dwg,.jpg,.png">Lisa failid</label><ul>${(abi.v.failid || []).map((x, i) => `<li><span data-oma>${e(x)}</span><button type="button" class="lisa-link" data-abi-failiks="${i}" aria-label="Eemalda ${e(x)}">Eemalda</button></li>`).join('')}</ul></div>`
        : `<div class="abi-valikud${a.pildid ? ' on-pildid' : ''}" role="group" aria-labelledby="abi-q">${a.v.map((x, i) => `<button type="button" data-abi-vali="${e(x)}" aria-pressed="${sees(x)}">${a.pildid ? `<img src="${pilt(LAHENDUSED[i].pilt)}" alt="" style="object-position:${LAHENDUSED[i].kaader || '50% 50%'}">` : ''}<span>${x}</span></button>`).join('')}</div>`}
        <div class="abi-jalg">${a.mitu || a.vaba ? NUPP(vastus(k) || a.vaba ? 'Edasi' : 'Ma ei tea veel', `type="button" data-abi-samm="${s + 1}"`) : ''}${tagasi}${a.mitu || a.vaba ? '' : `<button type="button" class="lisa-link" data-abi-samm="${s + 1}">Jäta vahele</button>`}</div>`;
    return `<div class="leht-pea"><h1 class="t-h1">Hinnapäring</h1><p class="t-lg tuhm">${t ? `Päring puudutab toodet ${t.sku}.` : l ? `Päring puudutab lahendust „${l.nimi}“.` : 'Vasta mõnele lühikesele küsimusele. Mida sa veel ei tea, selgitame koos välja.'}</p></div>${paringuTee([...vaba].filter(x => x[0] !== 'vaba').map(x => x.join('=')).join('&'), false)}
      <div class="abi${kokku ? '' : ' on-tyhi'}"><div class="abi-kys">${rada}${sisu}</div>${kokku}</div>
      <div class="abi-muu"><p>Võid saata ka kirja aadressile <a class="tekstilink" href="mailto:sales@nordgap.com">sales@nordgap.com</a></p></div>`;
  }
  const abiUus = keri => { joonista(false); const q = $('#abi-q'); if (keri) { q.focus({ preventScroll: true }); const y = $('.abi').getBoundingClientRect().top; if (y < 0 || y > innerHeight * .6) scrollTo(0, scrollY + y - $('#pais').offsetHeight - 16); } };
  // Jagatav versioon hoiab selle abil vastused alles, kui artefakt uueneb
  // Räägitud tellimus (raagi.js) kasutab sama korvi ja sama reegleid
  const siinToode = () => { const m = TEE.hash.match(/^#\/toode\/([^?]+)/), t = m && toode(decodeURIComponent(m[1])); return t ? t.sku : info; };
  // Vestluses kogutud andmed lähevad samasse vormi, mis on tellimuse lehel
  const vormi = d => { klient = d.kes || klient; hoia('klient', klient); ettevote = klient !== 'era' && d.firma?.aadress ? d.firma : null; kasitsi = klient !== 'era' && !!d.firma && !ettevote; koht = d.koht || 'objekt'; muudab = !!tuttav; mustand = { ...mustand, nimi: d.nimi || '', epost: d.epost || '', tel: d.tel || '', linn: d.linn || '', muuriik: d.muuriik || '', firma: kasitsi ? d.firma.nimi : '' }; };
  window.POOD = { eristab, alates: t => { const x = alates(t); return x == null ? '' : `${eur(hindKm(x))}/tk`; }, riik: () => riik, riigiNimi, tuttav: () => tuttav, firmad: q => registrist(q).catch(() => []), vormi,
    saada: d => { vormi(d); mustand = {}; lopetaTellimus(); pais(); TEE.hash = '#/tanan/tellimus'; }, kokku: () => { const s = summa(); return { tooted: eur(s.tooted), tarne: s.tarne == null ? 'selgub pakkumises' : eur(s.tarne), kokku: eur(s.kokku) }; }, kirjeldus, kysi: (lisa, sku) => { const u = '#/paring' + (sku ? '?toode=' + sku : ''); abi = { ...uusAbi(), v: { ...abi.v, lisa }, teema: sku || '' }; if (TEE.hash === u) joonista(false); else TEE.hash = u; }, e, IK, nr, toode, toonNimi, loeRida, arvuks, tukke, korv: () => korv, siin: siinToode, toon: () => { if (TEE.hash.startsWith('#/toode/')) return toon; const v = $('[data-info-ost] select')?.value; return v ? +v : -1; }, lisatud: naitaLisatud, peidaLisatud, pildid: t => [t.joonised[0], t.fotod[0]].filter(Boolean).slice(0, 1).map(f => pilt(f, '-s'))[0] || '', varvid: k => (TOONID.find(x => x[0] === k) || [, , '#F4F4F4'])[2], varv: s => (/\bRAL\b/i.test(s) ? 'ral' : (VARVID.find(x => x[1].test(s)) || [''])[0]), lisa: lisaRida, sea: x => { korv = x; }, mine: h => { TEE.hash = h; }, uuenda: () => { if (TEE.hash.startsWith('#/tellimus')) uuesti(); else { hoia('korv', korv); varskenda(); $$('[data-kylg]').forEach(y => y.innerHTML = kylgArv(y.dataset.kylg)); pais(); } } };
  window.VORM = { saa: () => ({ abi, mustand }), pane: x => { if (x?.abi) { abi = x.abi; mustand = x.mustand || {}; joonista(false); } } };

  /* Tagasitee kõigil alamlehtedel: avaleht, ülemine leht, praegune leht */
  function rada(leht, id, p) {
    const T = ['#/tooted', 'Tooted'], P = leht === 'toode' && toode(id) && PINNAD.find(x => x[0] === toode(id).ryhmad[0]);
    const yla = leht === 'toode' ? [T, ...(P ? [['#/tooted?pind=' + P[0], P[1]]] : [])] : leht === 'tooted' && (p.pind || p.q) ? [T] : leht === 'lahendus' ? [['#/lahendused', 'Lahendused']] : [];
    const nimi = leht === 'tellimus' ? 'Valitud tooted' : !yla.length && NAV.find(x => x[0].split('?')[0] === '#/' + leht)?.[1] || $('h1').textContent;
    return `<nav class="tee" aria-label="Asukoht"><ol>${[['#/', 'Avaleht'], ...yla].map(x => `<li><a href="${x[0]}">${x[1]}</a></li>`).join('')}<li aria-current="page">${e(nimi)}</li></ol></nav>`;
  }

  function joonista(keri = true, koht = 0) {
    const [tee, q] = TEE.hash.replace(/^#\/?/, '').split('?'), [leht, id] = tee.split('/'), p = Object.fromEntries(new URLSearchParams(q || ''));
    if (keri) info = ''; const f = lehed[leht] || lehed['']; toon = leht === 'toode' && toode(decodeURIComponent(id)) ? variant(toode(decodeURIComponent(id)), p.toon) : 0;
    document.body.className = !leht ? 'on-avaleht' : 'on-' + leht;
    $('#sisu').innerHTML = f(id && decodeURIComponent(id), p); if (lehed[leht] && leht) $('#sisu').insertAdjacentHTML('afterbegin', rada(leht, id && decodeURIComponent(id), p)); pais(); menyyLahti(false); tubaSeis(seis); tubaVaatlus(); const kr = $('.kylg'), ka = kr && $('[aria-current]', kr); if (ka) kr.scrollLeft = ka.offsetLeft - kr.offsetLeft - 16; arvuta(); kiir(); taasta();
    document.title = KEEL.t(($('h1')?.textContent || 'Nordgap') + ' - Nordgap prototüüp');
    if (keri) { scrollTo(0, koht); $('#teade').innerHTML = ''; }
  }
  const kiir = () => { const f = $('[data-kiir]'); if (f) { const n = otsi(Object.fromEntries(new FormData(f))).length; $('[data-arv]').textContent = n ? `Näita ${mitu(n).replace('1 toode', '1 toodet')}` : 'Tooteid ei ole'; $('.nupp', f).disabled = !n; } };

  /* Tootelehe pildid: pisipilt, nooled ja klõps suure pildi vasakul või paremal poolel */
  function naitaPilti(b) {
    const l = $$('[data-pilt]'), s = $('#suur'); s.src = pilt(b.dataset.pilt); s.alt = `${$('h1').textContent}, ${b.getAttribute('aria-label').toLowerCase()}`;
    l.forEach(x => x.setAttribute('aria-pressed', x === b)); if ($('#mitmes')) $('#mitmes').textContent = `${l.indexOf(b) + 1} / ${l.length}`;
  }
  const sirvi = n => { const l = $$('[data-pilt]'); naitaPilti(l[(l.findIndex(x => x.getAttribute('aria-pressed') === 'true') + n + l.length) % l.length]); };

  /* Sündmused */
  // Lingist avatud leht algab ülevalt, brauseri tagasinupp toob samasse kohta, kust lahkuti
  const kohad = {}; let lingist = false; history.scrollRestoration = 'manual';
  addEventListener('scroll', () => { kohad[TEE.hash] = scrollY; }, { passive: true });
  addEventListener('hashchange', () => { const koht = lingist ? 0 : kohad[TEE.hash] || 0; lingist = false; if (TEE.hash === '#sisu') { $('#sisu').focus(); return; } if (TEE.hash.startsWith('#/') || !TEE.hash) { joonista(true, koht); $('#sisu').focus({ preventScroll: true }); } });
  addEventListener('scroll', () => $('#pais').classList.toggle('on-keritud', scrollY > 8), { passive: true });
  // „Üles“ ilmub, kui lehte on keritud üle ühe ekraani
  const ules = $('#ules'), ulesNaita = () => { ules.hidden = scrollY < innerHeight; };
  ules.classList.toggle('on-jaga', !!window.TEE); // jagatud vaates on nurgas kommentaarinupp
  // Telefonis on tootelehel all ostunupp, tabelini jõudes asendab seda korvi kokkuvõte
  addEventListener('scroll', () => { const k = $('#korraga'); if (k) document.body.classList.toggle('on-korraga', k.getBoundingClientRect().top < innerHeight / 2); }, { passive: true });
  addEventListener('scroll', ulesNaita, { passive: true }); addEventListener('resize', ulesNaita);
  ules.addEventListener('click', () => { $('#sisu').focus({ preventScroll: true }); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && !$('#menyy').hidden) { menyyLahti(false); $('.pais-menyy').focus(); } });
  document.addEventListener('click', ev => {
    // Hiire mugavus: suur pilt ja tuba vahetuvad ka pildil klõpsates, klaviatuuril on samad valikud nuppudena
    const suur = ev.target.closest('#suur[data-edasi]');
    if (suur) { const r = suur.getBoundingClientRect(); sirvi(ev.clientX < r.left + r.width / 2 ? -1 : 1); return; }
    if (ev.target.closest('.tuba')) { peata(); tubaSeis(SEISUD[(SEISUD.findIndex(x => x[0] === seis) + 1) % 3][0]); return; }
    const leid = ev.target.closest('[data-leid]'); if (leid) { valiFirma(leiud[+leid.dataset.leid]); return; }
    const b = ev.target.closest('button, a'); if (!b) return; const d = b.dataset;
    if (b.matches('.kaart-tekst a, .toode-lahter a') && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) { ev.preventDefault(); infoLahti(b.closest('[data-kaart], [data-toode]').dataset[b.closest('.kaart') ? 'kaart' : 'toode'], b); return; }
    if (d.info) { infoLahti(d.info, b); return; } if (d.infoTelli) { infoLahti(d.infoTelli, b, true); return; }
    if (b.hash && b.hash !== TEE.hash && !b.target && !ev.metaKey && !ev.ctrlKey) lingist = true;
    if (d.kleebiAva != null) { kleebi.lahti = !kleebi.lahti; $('#kleebi').hidden = !kleebi.lahti; b.setAttribute('aria-expanded', kleebi.lahti); kleebiUus(); if (kleebi.lahti) $('[data-kleebi]').focus(); }
    else if (d.kleebiLoe != null) { kleebiLoe(); ($('[data-kleebi-lisa]') || $('[data-kleebi]')).focus(); }
    else if (d.kleebiLisa != null) { // korras read lähevad nimekirja, ülejäänud jäävad parandamiseks alles
      const ok = kleebi.read.filter(korras), jaak = kleebi.read.filter(r => !korras(r)); ok.forEach(r => lisaRida({ ...r, tk: reaTk(r) }));
      kleebi = { lahti: true, tekst: jaak.map(r => r.rida).join('\n'), read: jaak, teade: `${ok.length} rida lisatud tellimusse.` }; uuesti('[data-kleebi]');
    }
    else if (d.tarvikud) { lahti.has(d.tarvikud) ? lahti.delete(d.tarvikud) : lahti.add(d.tarvikud); uuesti(`[data-tarvikud="${d.tarvikud}"]`); }
    else if (d.meil != null || d.meilToode != null) {
      const f = d.meilToode != null && $('[data-ost]'), read = f ? [...korv, { sku: f.dataset.ost, h: toon, tk: Math.max(1, parseInt(f.tk.value) || 1), ral: f.ral?.value.trim() }] : korv, [l, pikk] = meil(read); b.href = l;
      const teata = s => { $('#teade').innerHTML = `<span>${s}</span>`; clearTimeout(aeg); aeg = setTimeout(() => $('#teade').innerHTML = '', 8000); };
      if (pikk) navigator.clipboard?.writeText(korvTekst(read)).then(() => teata('Nimekiri on kopeeritud, kleebi see e-kirja.'), () => teata('Kopeerimine ei õnnestunud'));
    }
    else if (d.firmaMuuda != null) { ettevote = null; kasitsi = false; vormUuesti('[data-firma]'); }
    else if (d.firmaKasi != null) { kasitsi = true; if (!mustand.firma && mustand.otsing) mustand[/^\d+$/.test(mustand.otsing.trim()) || onKmkr(mustand.otsing) ? 'kmkr' : 'firma'] = mustand.otsing; delete mustand.otsing; vormUuesti('[name=firma]'); }
    else if (d.tuttav === 'muuda') { eeltaida(); vormUuesti('[name=nimi]'); }
    else if (d.tuttav === 'unusta') { tuttav = null; muudab = meeles = false; try { localStorage.removeItem('ng-tuttav'); } catch {} vormUuesti('[name=klient]:checked'); }
    else if (d.eelmine != null) { korv = loe('eelmine', []).filter(r => toode(r.sku)); uuesti('.nimekiri .nupp'); }
    else if (d.kopeeriNimekiri != null) navigator.clipboard?.writeText(korv.map(r => { const h = toode(r.sku).hinnad[r.h]; return [r.sku, h.k === 'ral' ? r.ral || 'RAL' : KEEL.t(toonNimi(h)), r.tk, KEEL.t('tk')].join('\t'); }).join('\n')).then(() => { b.textContent = 'Kopeeritud'; }, () => { b.textContent = 'Kopeerimine ei õnnestunud'; });
    else if (d.keel) { // leht, vastused, valitud tooted ja vormi sisu jäävad alles
      const f = $('[name=fail]') && [...$('[name=fail]').files], o = $('[data-ost]'), vana = o && ['m', 'tk', 'ral'].filter(n => o[n]).map(n => [n, o[n].value]), y = scrollY;
      KEEL.sea(d.keel); hoia('keel', d.keel); riigidRitta(); joonista(false);
      if (vana) { vana.forEach(([n, x]) => $('[data-ost]')[n].value = x); arvuta(); }
      if (f?.length) { const dt = new DataTransfer(); f.forEach(x => dt.items.add(x)); $('[name=fail]').files = dt.files; failid(); }
      scrollTo(0, y); $('#teade').innerHTML = ''; $('#pais .keel').focus({ preventScroll: true });
    }
    else if (b.matches('.pais-menyy')) menyyLahti($('#menyy').hidden);
    else if (d.keri != null) { ev.preventDefault(); lingist = false; $(b.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); }
    else if (d.seis) { peata(); tubaSeis(d.seis); }
    else if (d.lisa) { const t = toode(d.lisa); lisa(t.sku, variant(t, d.viim), 1); }
    else if (d.pilt) naitaPilti(b);
    else if (d.samm) sirvi(+d.samm);
    else if (d.toon != null) {
      toon = +d.toon; const t = toode($('[data-ost]').dataset.ost), k = t.hinnad[toon].k, foto = toonFoto(t, k), b2 = foto && $$('[data-pilt]').find(x => x.dataset.pilt === String(foto));
      asenda(`#/toode/${t.sku}?toon=${k}`); arvuta(); if (b2) naitaPilti(b2); if (k === 'ral') $('[name=ral]').focus();
    }
    else if (d.failiks != null) { const f = $('[name=fail]'), dt = new DataTransfer(); [...f.files].forEach((x, i) => { if (i !== +d.failiks) dt.items.add(x); }); f.files = dt.files; failid(); f.focus(); }
    else if (d.abiVali != null) {
      const p = new URLSearchParams(TEE.hash.split('?')[1] || ''), k = sammud(Object.fromEntries(p))[abi.samm], x = d.abiVali;
      if (ABI[k].mitu) { const l = abi.v[k] || []; abi.v[k] = l.includes(x) ? l.filter(y => y !== x) : [...l, x]; const y = scrollY; abiUus(false); scrollTo(0, y); $$('[data-abi-vali]').find(b => b.dataset.abiVali === x).focus({ preventScroll: true }); }
      else { abi.v[k] = x; abi.samm++; abiUus(true); }
    }
    else if (d.abiSamm != null) { abi.samm = +d.abiSamm; abiUus(true); }
    else if (d.abiFailiks != null) { abi.v.failid.splice(+d.abiFailiks, 1); const y = scrollY; abiUus(false); scrollTo(0, y); $('[data-abi-fail]').focus({ preventScroll: true }); }
    else if (d.kopeeri) navigator.clipboard?.writeText(d.kopeeri).then(() => { b.textContent = 'Kopeeritud'; }, () => { b.textContent = 'Kopeerimine ei õnnestunud'; });
    else if (d.osta != null) $('[data-ost]').requestSubmit();
    else if (d.mitu) { const [i, n] = d.mitu.split(',').map(Number); delete korv[i].m; if (n) korv[i].tk += n; if (!n || korv[i].tk < 1) korv.splice(i, 1); hoia('korv', korv); const y = scrollY; joonista(false); scrollTo(0, y); ($(`[data-mitu="${i},${n || 0}"]`) || $('#sisu')).focus({ preventScroll: true }); }
  });
  // Tabelis viib Enter või nool samas veerus järgmisele reale, nagu Excelis
  document.addEventListener('keydown', ev => {
    if (ev.target.dataset?.firma != null && leiud.length && ['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(ev.key)) {
      ev.preventDefault(); if (ev.key === 'Enter') { if (leiud[aktiivne]) valiFirma(leiud[aktiivne]); return; }
      if (ev.key === 'Escape') leiud = []; else aktiivne = (aktiivne + (ev.key === 'ArrowDown' ? 1 : -1) + leiud.length) % leiud.length; naitaLeide(); return;
    }
    const x = ev.target; if (!x.dataset?.kog || !['Enter', 'ArrowDown', 'ArrowUp'].includes(ev.key)) return; ev.preventDefault();
    const v = x.closest('td').cellIndex, s = ev.key === 'ArrowUp' || ev.shiftKey ? -1 : 1, l = $$('.tabel tr[data-toode]'); let i = l.indexOf(x.closest('tr')) + s;
    while (l[i] && !l[i].cells[v].querySelector('input')) i += s;
    const u = l[i]?.cells[v].querySelector('input'); if (u) { u.focus(); u.scrollIntoView({ block: 'nearest' }); }
  });
  // Kleebitud read loetakse kohe, eraldi nuppu ei ole vaja vajutada
  document.addEventListener('paste', ev => { if (ev.target.dataset?.kleebi != null) setTimeout(() => { kleebi.tekst = $('[data-kleebi]').value; kleebiLoe(); $('[data-kleebi-lisa]')?.focus(); }); });
  document.addEventListener('focusin', ev => { if (ev.target.dataset?.kog) ev.target.select(); });
  document.addEventListener('input', ev => { if (ev.target.dataset.firma != null) { const x = ev.target; meelde(x); clearTimeout(otsiAeg); otsija?.abort(); otsiAeg = setTimeout(() => x.isConnected && otsiFirmat(x.value), 200); } else if (ev.target.dataset.kog) kirjuta(ev.target); else if (ev.target.dataset.kleebi != null) kleebi.tekst = ev.target.value; else if (ev.target.dataset.ralRida) { korv[+ev.target.dataset.ralRida].ral = ev.target.value.trim(); hoia('korv', korv); } else if (ev.target.dataset.abiLisa != null) abi.v.lisa = ev.target.value.trim(); else if (ev.target.closest('[data-ost]')) { if (ev.target.name !== 'ral') arvuta(ev.target.name); } else if (ev.target.closest('[data-vorm]')) meelde(ev.target); });
  document.addEventListener('change', ev => {
    const t = ev.target;
    if (t.name === 'yhik') { moot = t.value; hoia('moot', moot); uuesti(`[name=yhik][value=${moot}]`); }
    else if (t.dataset.kleebiToon) { const i = t.dataset.kleebiToon; kleebi.read[i].h = +t.value; vajab(); kleebiUus(); $(`[data-kleebi-toon="${i}"]`).focus(); }
    else if (t.dataset.kleebiFail != null) { if (t.files[0]) kleebiFail(t.files[0]); }
    else if (t.dataset.kogus) { const i = +t.dataset.kogus, n = Math.ceil(arvuks(t.value)); if (n) { korv[i].tk = Math.min(99999, n); delete korv[i].m; } uuesti(`[data-kogus="${i}"]`); }
    else if (t.dataset.riik != null) {
      riik = t.value; hoia('riik', riik); const id = t.id, y = scrollY, o = $('[data-ost]'), vana = o && ['m', 'tk', 'ral'].filter(n => o[n]).map(n => [n, o[n].value]);
      if ($('[data-vorm=paring]')) { $$('[data-riik]').forEach(x => x.value = riik); pais(); $('#' + id)?.focus(); return; }
      joonista(false); if (vana) { vana.forEach(([n, x]) => $('[data-ost]')[n].value = x); arvuta(); } scrollTo(0, y); $('#' + id)?.focus({ preventScroll: true });
    }
    else if (t.name === 'meeles') meeles = t.checked;
    else if (t.name === 'koht') { koht = t.value; if (koht === 'firma' && A.riigid.some(r => r.iso === ettevote.riik)) { riik = ettevote.riik; hoia('riik', riik); } vormUuesti(koht === 'objekt' ? '[name=linn]' : '[name=koht]:checked'); }
    else if (t.name === 'klient') { klient = t.value; hoia('klient', klient); const y = scrollY; joonista(false); scrollTo(0, y); $(`[name=klient][value=${klient}]`).focus({ preventScroll: true }); }
    else if (t.dataset.teema != null) { const f = [...$('[name=fail]').files]; asenda('#/paring?vaba=1' + (t.value ? '&' + t.value : '')); joonista(false); const dt = new DataTransfer(); f.forEach(x => dt.items.add(x)); $('[name=fail]').files = dt.files; failid(); $('[data-teema]').focus({ preventScroll: true }); }
    else if (t.name === 'fail') failid();
    else if (t.dataset.abiFail != null) { abi.v.failid = [...(abi.v.failid || []), ...[...t.files].map(x => x.name)]; const y = scrollY; abiUus(false); scrollTo(0, y); $('[data-abi-fail]').focus({ preventScroll: true }); }
    else if (t.closest('[data-kiir]')) kiir();
    else if (t.closest('[data-filter]')) { const p = new URLSearchParams(TEE.hash.split('?')[1] || ''); t.value ? p.set(t.name, t.value) : p.delete(t.name); asenda(TEE.hash.split('?')[0] + '?' + p); const n = t.name; joonista(false); $(`[data-filter] [name=${n}]`).focus({ preventScroll: true }); }
  });
  // Kontaktandmed ja märkused jäävad alles, kui muutub kogus, riik, klienditüüp või leht. Ainult mälus, brauserisse ei salvestata.
  let mustand = {};
  const lopetaTellimus = () => { muudab = false; hoia('eelmine', korv); korv = []; hoia('korv', korv); };
  const meelde = x => { if (x.name && !['file', 'radio', 'checkbox'].includes(x.type) || x.name === 'kes') mustand[x.name] = x.value; };
  function taasta() { $$('[data-vorm] input:not([type=file]), [data-vorm] textarea').forEach(x => { if (x.type === 'radio') { if (x.name === 'kes') x.checked = mustand.kes === x.value; } else if (mustand[x.name]) x.value = mustand[x.name]; }); }
  function failid() { $('[data-failid]').innerHTML = [...$('[name=fail]').files].map((x, i) => `<li><span data-oma>${e(x.name)}</span><button type="button" class="lisa-link" data-failiks="${i}" aria-label="Eemalda ${e(x.name)}">Eemalda</button></li>`).join(''); }
  /* Tabeli väike pilt suurelt hiire all. Ainult hiirega, puutel ja klaviatuuril on pildid paneelis „Rohkem infot“. */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const s = document.createElement('img'); s.className = 'suurelt'; s.alt = ''; s.hidden = true; document.body.append(s);
    let ootan, kes = null; const peida = () => { clearTimeout(ootan); kes = null; s.hidden = true; };
    document.addEventListener('mouseover', ev => {
      const p = ev.target.closest?.('[data-suurelt]'); if (p === kes) return; peida(); if (!p) return; kes = p;
      ootan = setTimeout(() => { // väike viide, et üle tabeli liikudes pildid ei vilguks
        if (!p.isConnected) return peida(); const r = p.getBoundingClientRect(), k = 320;
        s.src = p.dataset.suurelt; s.classList.toggle('on-joonis', p.classList.contains('on-joonis'));
        s.style.left = Math.min(r.right + 12, innerWidth - k - 16) + 'px'; s.style.top = Math.max(16, Math.min(r.top, innerHeight - k - 16)) + 'px'; s.hidden = false;
      }, 120);
    });
    for (const n of ['scroll', 'hashchange', 'blur']) addEventListener(n, peida, { passive: true }); document.addEventListener('mouseleave', peida); document.addEventListener('click', peida);
  }
  document.addEventListener('submit', ev => {
    ev.preventDefault(); const f = ev.target, enne = TEE.hash;
    if (f.dataset.otsi != null) TEE.hash = (TEE.hash.startsWith('#/kiirtellimus') ? '#/kiirtellimus' : '#/tooted') + '?q=' + encodeURIComponent(f.q.value.trim());
    else if (f.dataset.kiir != null) TEE.hash = '#/tooted?' + new URLSearchParams([...new FormData(f)].filter(x => x[1]));
    else if (f.dataset.infoOst) {
      const tk = Math.ceil(arvuks(f.tk.value)), viga = f.h.value === '' ? 'Vali enne viimistlus' : !tk ? 'Kirjuta kogus' : '';
      $('.viga', f).textContent = viga; f.h.setAttribute('aria-invalid', f.h.value === ''); f.tk.setAttribute('aria-invalid', !tk);
      if (viga) (f.h.value === '' ? f.h : f.tk).focus(); else lisa(f.dataset.infoOst, +f.h.value, Math.min(99999, tk));
    }
    else if (f.dataset.ost) lisa(f.dataset.ost, toon, Math.max(1, parseInt(f.tk.value) || 1), toode(f.dataset.ost).hinnad[toon].k === 'ral' ? f.ral.value.trim() : '');
    else if (f.dataset.vorm) {
      const vead = $$('[required]', f).filter(x => { const halb = !x.value.trim() ? (x.name === 'otsing' ? 'Vali ettevõte loendist või sisesta andmed ise.' : 'See väli on vajalik.') : !x.validity.valid ? 'Kontrolli e-posti aadressi.' : x.name === 'otsing' ? 'Vali ettevõte loendist või sisesta andmed ise.' : ''; $('#viga-' + x.name).textContent = halb; x.setAttribute('aria-invalid', !!halb); return halb; });
      if (f.dataset.vorm === 'paring') { const tyhi = !f.sisu.value.trim() && !f.fail.files.length; $('#viga-sisu').textContent = tyhi ? 'Lisa fail või kirjelda lühidalt, millist lahendust vajad.' : ''; f.sisu.setAttribute('aria-invalid', tyhi); if (tyhi) vead.push(f.sisu); }
      vead.sort((a, b) => a.compareDocumentPosition(b) & 4 ? -1 : 1);
      if (vead.length) { vead[0].focus(); return; }
      if (f.dataset.vorm === 'abi' && !$('.abi-kokku')) { $('[data-viga]', f).textContent = 'Vasta vähemalt ühele küsimusele, siis saame pakkumise teha.'; return; }
      if (!navigator.onLine) { $('[data-viga]', f).textContent = 'Päringut ei õnnestunud saata. Proovi uuesti või kirjuta aadressil sales@nordgap.com.'; return; }
      mustand = {}; if (f.dataset.vorm !== 'tellimus') abi = uusAbi();
      if (f.dataset.vorm === 'tellimus') {
        if (!tuttav || muudab) { if (meeles) hoia('tuttav', tuttav = { riik, klient, ettevote: klient === 'era' ? null : ettevote, koht, ...Object.fromEntries(VALJAD.map(k => [k, f[k]?.value.trim() || ''])) }); else if (tuttav) { tuttav = null; try { localStorage.removeItem('ng-tuttav'); } catch {} } }
        lopetaTellimus();
      }
      TEE.hash = '#/tanan/' + f.dataset.vorm;
    }
    if (TEE.hash !== enne) lingist = true;
  });
  joonista();
})();
