/* Kursor on ainult fotode ja ruumijoonise peal, tekstil, nuppudel ja vormidel on tavaline kursor. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(forced-colors: active)').matches) return;
  const tapp = document.createElement('div'), raam = document.createElement('div'), juur = document.documentElement;
  tapp.className = 'kur'; raam.className = 'kur-raam'; raam.setAttribute('aria-hidden', 'true');
  raam.innerHTML = '<i><svg viewBox="0 1.4 69.97 80" fill="currentColor"><path d="M0 1.4h11.08v80H0zM17.14 6.83l35.69 50.37v18.77L17.14 25.6zM58.89 1.4h11.08v80H58.89z"/></svg></i><span class="kur-silt"></span>';
  document.body.append(tapp, raam);
  const silt = raam.lastChild, kiirus = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.28;
  let x = 0, y = 0, rx = 0, ry = 0, sees = false, kaib = false, olek = null;

  const NOOL = '<svg width="20" height="14" viewBox="0 0 20 14" fill="none"><path d="M0 7h18M12 1l6 6-6 6" stroke="currentColor" stroke-width="1.5"/></svg>';
  const sirvi = () => { // vasakul pool eelmine, paremal järgmine
    const l = [...document.querySelectorAll('[data-pilt]')], r = document.querySelector('#suur').getBoundingClientRect(), n = x < r.left + r.width / 2 ? -1 : 1;
    const uus = l[(l.findIndex(p => p.getAttribute('aria-pressed') === 'true') + n + l.length) % l.length];
    const tekst = !/^(Foto|Photo)/.test(uus.getAttribute('aria-label')) ? 'Mõõtjoonis' : n < 0 ? 'Eelmine foto' : 'Järgmine foto';
    return n < 0 ? `<b class="vasak">${NOOL}</b>${tekst}` : `${tekst}<b>${NOOL}</b>`;
  };
  const TUBA = { tava: 'Eemalda liistud', vuuk: 'Lülita valgus sisse', valgus: 'Pane liistud tagasi' };
  const JUHIS = [
    ['.tuba', () => TUBA[document.querySelector('.muutus').dataset.seis]],
    ['#suur[data-edasi]', sirvi],
    ['.kaart', el => el.closest('.kaart').classList.contains('on-lahti') ? 'Peida info' : 'Lisa tellimusse'],
    ['.lahendus, .pind[href*="lahendus/"]', () => 'Vaata lahendust'],
  ];

  const PILT = '.tuba, .suurpilt img, .kaart .kuva, .lahendus .kuva, .pind img, .ava-foto img';
  function uuenda(el) {
    // Tootekaardil katab link kogu kaarti, seepärast vaatame, kas hiir on pildi kohal
    const kuva = el?.closest?.('.kaart a:not(.lisa)')?.closest('.kaart').querySelector('.kuva'), k = kuva && kuva.getBoundingClientRect();
    const foto = kuva ? x >= k.left && x <= k.right && y >= k.top && y <= k.bottom : !!el?.closest?.(PILT);
    juur.classList.toggle('on-kur', sees && foto); if (!foto) { olek = null; return; }
    const juhis = JUHIS.find(j => el.closest(j[0])), kl = juhis ? ' on-silt' : ' on-foto';
    const tekst = juhis ? juhis[1](el) : '';
    if (kl + tekst !== olek) { olek = kl + tekst; tapp.className = 'kur' + kl; raam.className = 'kur-raam' + kl; if (tekst) silt.innerHTML = tekst; }
    if (tekst) { // ekraani servas pöördub silt teisele poole
      const l = silt.offsetWidth, dx = x + 22 + l > innerWidth ? -14 - l : 14, dy = y + 58 > innerHeight ? -58 : 14;
      silt.style.transform = `translate(${dx}px, ${dy}px)`;
    }
  }
  function samm() {
    rx += (x - rx) * kiirus; ry += (y - ry) * kiirus;
    raam.style.transform = `translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)`;
    kaib = Math.abs(x - rx) + Math.abs(y - ry) > 0.2;
    if (kaib) requestAnimationFrame(samm);
  }
  const varskenda = () => { if (sees) uuenda(document.elementFromPoint(x, y)); };
  addEventListener('mousemove', ev => {
    x = ev.clientX; y = ev.clientY;
    if (!sees || !juur.classList.contains('on-kur')) { sees = true; rx = x; ry = y; }
    tapp.style.transform = `translate(${x}px, ${y}px)`;
    uuenda(ev.target);
    if (!kaib) { kaib = true; requestAnimationFrame(samm); }
  }, { passive: true });
  document.addEventListener('mouseleave', () => { sees = false; juur.classList.remove('on-kur'); });
  addEventListener('scroll', varskenda, { passive: true });
  addEventListener('click', () => setTimeout(varskenda, 50));
  addEventListener('hashchange', () => setTimeout(varskenda, 50));
  addEventListener('mousedown', () => raam.classList.add('on-all'));
  addEventListener('mouseup', () => raam.classList.remove('on-all'));
})();
