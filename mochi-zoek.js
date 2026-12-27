/*
 * Mochi — een antwoord uit het logboek terugvinden in de stof (voor de
 * ouderpagina en de foutenanalyse).
 *
 * Het logboek bewaart per antwoord het onderdeel, de dag, het vraagnummer en
 * de vraagtekst. Hiermee vind je de vraag zelf terug (met zijn soort en
 * uitleg) en de regelkaart die erbij hoort. De stof is groot (vragen,
 * teksten, regelkaarten, tips voor ouders) en laadt pas met laadStof().
 *
 * Nodig vooraf: mochi.js, mochi-niveaus.js, mochi-pittig.js, rekensommen.js
 * en niveaus.js.
 */
window.MochiZoek = (() => {
  'use strict';

  const STOF = ['mochi-lezen.js', 'mochi-lezen-2.js', 'mochi-lezen-3.js', 'mochi-lezen-extra.js', 'mochi-spelling.js', 'mochi-spelling-2.js',
    'pittig', 'mochi-zinnen.js', 'mochi-taal-3.js', 'mochi-uitleg.js', 'ouder-hulp.js'];
  let stofGeladen = null;   // een Promise
  const stofKlaar = () => typeof MOCHI_OUDERHULP !== 'undefined';

  function laadStof() {
    if (!stofGeladen) {
      stofGeladen = STOF.reduce((klaar, bestand) => klaar.then(() => {
        if (bestand === 'pittig') { MOCHI_PITTIG.spellingErbij(); return null; }
        return new Promise((ja, nee) => {
          const el = document.createElement('script');
          el.src = bestand;
          el.onload = ja;
          el.onerror = () => nee(new Error(`${bestand} laadde niet`));
          document.head.appendChild(el);
        });
      }), Promise.resolve()).catch((e) => { stofGeladen = null; throw e; });
    }
    return stofGeladen;
  }

  // Wat de app als vraagtekst in het logboek zette (zie kijkNa in toetstraining.js).
  function vraagTekst(o, v) {
    if (o === 'zinnen') {
      if (v.vorm === 'welke') return 'Welke zin is goed?';
      if (v.vorm === 'kies') return v.zin;
      if (v.vorm === 'komma') return 'Tik tussen de woorden waar een komma hoort.';
      return v.vraag;
    }
    return o === 'tekst' || o === 'kort' || o === 'rekenen' ? v.vraag : v.zin;
  }

  // De vragen van één dag, zoals de app ze nummert.
  const perDag = new Map();
  function vragenVan(o, d) {
    const sleutel = `${o}:${d}`;
    if (!perDag.has(sleutel)) perDag.set(sleutel, maakLijst(o, d));
    return perDag.get(sleutel);
  }
  function maakLijst(o, d) {
    if (o === 'tekst') return (MOCHI_LEZEN[d] && MOCHI_LEZEN[d].hardop.vragen.map((v) => ({ ...v, lade: MOCHI_LEZEN[d].hardop }))) || [];
    if (o === 'kort') return (MOCHI_LEZEN[d] && MOCHI_LEZEN[d].kort.flatMap((t) => t.vragen.map((v) => ({ ...v, kort: t })))) || [];
    if (o === 'rekenen') return Rekensommen.vanDag(d);
    return (MOCHI_SPELLING[o] && MOCHI_SPELLING[o][d]) || [];
  }

  // De vraag bij een fout: eerst op dag en nummer, en anders op de tekst van
  // de vraag (de stof is soms aangepast, en de Werkwoordenjacht heeft geen dag).
  const gevonden = new Map();
  function zoekVraag(g) {
    if (gevonden.has(g.id)) return gevonden.get(g.id);
    const o = g.onderdeel === 'werkwoordspel' ? 'werkwoorden' : g.onderdeel;
    const past = (v) => { const t = vraagTekst(o, v); return Boolean(t) && String(g.vraag || '').endsWith(t); };
    let uit = null;
    const dag = g.dag === undefined ? null : Number(g.dag);
    const nr = g.nr === undefined ? null : Number(g.nr);
    if (dag !== null && nr !== null && g.onderdeel !== 'werkwoordspel') {
      const v = vragenVan(o, dag)[nr];
      if (v && past(v)) uit = { o, v, dag, nr };
    }
    if (!uit) {
      // Zoeken op de tekst: eerst die dag, dan alle dagen. Alleen bij één treffer.
      const dagen = Array.from({ length: MOCHI.dagen }, (_, d) => d);
      for (const reeks of dag !== null ? [[dag], dagen] : [dagen]) {
        const treffers = [];
        reeks.forEach((d) => vragenVan(o, d).forEach((v, n) => { if (past(v)) treffers.push({ o, v, dag: d, nr: n }); }));
        const uniek = new Set(treffers.map((t) => vraagTekst(o, t.v) + (t.v.goed ?? '')));
        if (treffers.length && uniek.size === 1) { uit = treffers[0]; break; }
      }
    }
    gevonden.set(g.id, uit);
    return uit;
  }

  function kaartVoor({ o, v, dag, nr }) {
    if (o === 'werkwoorden' || o === 'woorden' || o === 'zinnen') return { soort: o, sleutel: v.soort };
    if (o === 'rekenen') {
      const label = typeof Niveaus !== 'undefined' ? Niveaus.van('rekenen', dag, nr) : null;
      if (!label) return null;
      return { soort: 'rekenen', sleutel: label.laag === 'weten_waarom' ? 'waarom' : MOCHI_REKENKAART_BIJ[label.sub] };
    }
    const naam = v.vaardigheid || '';
    const bij = MOCHI_LEESKAART_BIJ.find(([patroon]) => patroon.test(naam));
    return bij ? { soort: 'lezen', sleutel: bij[1] } : null;
  }


  return { laadStof, stofKlaar, zoekVraag, kaartVoor, vragenVan };
})();
