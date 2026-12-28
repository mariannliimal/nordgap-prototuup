/* Lehevahetus jagatavas versioonis. Artefakti raam ei kanna #/tee aadresse, seepärast hoiab lehte see objekt, mitte aadressiriba. */
(() => {
  let h = '';
  const teata = () => dispatchEvent(new Event('hashchange'));
  const ajalugu = (viis, v) => { try { history[viis]({ h: v }, ''); } catch {} };
  window.TEE = {
    get hash() { return h; },
    set hash(v) { if (v === h) return; h = v; ajalugu('pushState', v); teata(); },
    asenda(v) { h = v; ajalugu('replaceState', v); },
  };
  addEventListener('popstate', ev => { h = ev.state?.h || ''; teata(); });
  addEventListener('click', ev => {
    const a = ev.target.closest?.('a[href^="#"]');
    if (!a || ev.defaultPrevented) return;
    ev.preventDefault();
    const v = a.getAttribute('href');
    if (v === '#sisu') document.getElementById('sisu').focus(); else if (v.startsWith('#/')) window.TEE.hash = v;
  });
  // Kui artefaktist tuleb uus versioon, jäävad leht ja vormi sisu alles
  const hot = window.claude?.hot, valjad = () => [...document.querySelectorAll('[data-vorm] input:not([type=radio]):not([type=file]), [data-vorm] textarea')];
  hot?.snapshot?.(() => ({ h, a: window.VORM?.saa(), v: Object.fromEntries(valjad().map(x => [x.name, x.value])) }));
  addEventListener('DOMContentLoaded', () => hot?.ready?.(d => { window.VORM?.pane(d?.a); if (d?.h) window.TEE.hash = d.h; valjad().forEach(x => { if (d?.v?.[x.name]) x.value = d.v[x.name]; }); }));
})();
