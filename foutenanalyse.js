/*
 * Foutenanalyse — patronen zoeken in de antwoorden van Mochi (zie analyse.html).
 *
 * Alles wat hier gebeurt is rekenen op de antwoorden uit het logboek; er gaat
 * niets naar buiten. De analyse kijkt naar:
 *   - onderwerpen (de regelkaarten): waar gaat het vaker mis dan gemiddeld?
 *   - soorten fouten: bij werkwoorden (t vergeten, d/t verwisseld …), bij
 *     spelling (ei/ij, dubbele medeklinker …) en bij rekenen (komma op de
 *     verkeerde plek, net ernaast …)
 *   - omstandigheden: snel antwoorden, het eind van een oefenbeurt, het
 *     tijdstip, het niveau van de vraag
 *   - vragen die steeds fout blijven gaan, en hoe het gaat bij herhalingen
 *   - wat er veranderd is sinds een eerdere analyse
 *
 * analyseer(antwoorden, { info }) — info(g) geeft bij een antwoord
 * { vak, sleutel, titel, soort } (het onderwerp), of null.
 */
(function (wereld) {
  'use strict';

  const VAK = {
    werkwoorden: '✍️ Werkwoorden', woorden: '🔤 Woorden spellen', zinnen: '📝 Zinnen',
    rekenen: '🧮 Rekenen', lezen: '📖 Lezen'
  };
  const DAG = 86400000;
  const pct = (fout, n) => (n ? Math.round((fout / n) * 100) : 0);
  const isFout = (g) => !(Number(g.punten) >= 1);
  const norm = (w) => String(w ?? '').toLowerCase().trim().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/[.,!?;:]+$/, '');

  // De vraag zonder de labels ervoor ("🔁 Herhaling · Werkwoord · Mijn tante ___ …").
  const kern = (g) => String(g.vraag || '').split(' · ').pop();

  /* ---------- Soorten fouten ---------- */

  const WW_TYPES = {
    't-vergeten': { titel: 'De t vergeten', uitleg: 'Stam geschreven waar stam + t hoort (hij word → wordt). Meestal bij hij/zij/het, een naam of jij vóór het werkwoord.', kaart: 'tt' },
    't-te-veel': { titel: 'Een t te veel', uitleg: 'Stam + t waar alleen de stam hoort (ik wordt, wordt jij). Meestal bij ik, of als jij/je áchter het werkwoord staat.', kaart: 'tt' },
    'd-t': { titel: 'd en t verwisseld aan het eind', uitleg: 'Persoonsvorm en voltooid deelwoord door elkaar (gebeurt/gebeurd, verhuist/verhuisd).', kaart: 'vd' },
    dubbel: { titel: 'Eén d of t waar er twee horen', uitleg: 'Bij een stam op d of t komt er -de of -te achter: antwoordde, praatte.', kaart: 'dd' },
    'de-te': { titel: '-de en -te verwisseld', uitleg: "'t kofschip niet (goed) gebruikt, of gekeken naar wat je hoort in plaats van naar de stam.", kaart: 'vt' },
    sterk: { titel: 'Sterk werkwoord als zwak vervoegd', uitleg: 'Een sterk werkwoord krijgt in de verleden tijd geen -de, -te of t: werd (niet werdt), vond.', kaart: 'vt-sterk' },
    'e-vergeten': { titel: 'De -e vergeten', uitleg: 'Een deelwoord vóór een zelfstandig naamwoord krijgt vaak een -e: de verbrande taart.', kaart: 'bijv' },
    'e-te-veel': { titel: 'Een -e of -n te veel', uitleg: 'Er kwam iets achter dat er niet hoort; kijk nog eens naar het onderwerp en de tijd.', kaart: 'tt' },
    meervoud: { titel: 'Enkelvoud en meervoud door elkaar', uitleg: 'Hele werkwoord (meervoud) waar enkelvoud hoort, of andersom. Het onderwerp goed zoeken helpt.', kaart: 'tt' },
    leeg: { titel: 'Niets ingevuld', uitleg: 'De vraag is overgeslagen of leeg nagekeken.', kaart: null },
    anders: { titel: 'Een andere vorm', uitleg: 'Een andere tijd of een ander werkwoord dan bedoeld.', kaart: null }
  };

  function werkwoordFout(antwoord, juist, soort) {
    const g = norm(antwoord);
    const j = norm(juist);
    if (!g) return 'leeg';
    if (soort === 'vt-sterk' && /(dt|de|te|den|ten|t)$/.test(g) && !/(de|te|den|ten)$/.test(j) && g !== j) return 'sterk';
    if (g + 't' === j) return 't-vergeten';
    if (g === j + 't') return 't-te-veel';
    if (g.length === j.length && g.slice(0, -1) === j.slice(0, -1) && /[dt]$/.test(g) && /[dt]$/.test(j)) return 'd-t';
    if (/(dd|tt)(e|en)$/.test(j) && (g === j.replace(/dd(e|en)$/, 'd$1') || g === j.replace(/tt(e|en)$/, 't$1'))) return 'dubbel';
    if (g.length === j.length && g.slice(0, -2) === j.slice(0, -2) && /[dt]e$/.test(g) && /[dt]e$/.test(j)) return 'de-te';
    if (g.length === j.length && g.slice(0, -3) === j.slice(0, -3) && /[dt]en$/.test(g) && /[dt]en$/.test(j)) return 'de-te';
    if (j === g + 'e') return 'e-vergeten';
    if (g === j + 'e') return 'e-te-veel';
    const stam = (w) => w.replace(/t$/, '');
    if (g + 'n' === j || g === j + 'n' || g + 'en' === j || g === j + 'en' || g === stam(j) + 'en' || j === stam(g) + 'en'
      || g === stam(j) + 'n' || j === stam(g) + 'n') return 'meervoud';
    return 'anders';
  }

  const SP_TYPES = {
    'ei-ij': { titel: 'ei en ij door elkaar', kaart: 'ei-ij' },
    'au-ou': { titel: 'au en ou door elkaar', kaart: 'au-ou' },
    'g-ch': { titel: 'g en ch door elkaar', kaart: 'g-ch' },
    'dubbel-mist': { titel: 'Dubbele letter vergeten', kaart: 'klankgroepen' },
    'dubbel-extra': { titel: 'Letter onnodig verdubbeld', kaart: 'klankgroepen' },
    klinker: { titel: 'Eén of twee klinkers (aa/a, ee/e, ie/i …)', kaart: 'klankgroepen' },
    'd-t': { titel: 'd of t aan het eind', kaart: null },
    's-z': { titel: 's en z door elkaar', kaart: null },
    'f-v': { titel: 'f en v door elkaar', kaart: null },
    'c-k-s': { titel: 'c, k of s', kaart: 'c-k-s' },
    tie: { titel: '-tie, -sie of -cie', kaart: '-tie' },
    'ig-lijk': { titel: '-ig, -lijk of -isch', kaart: '-ig-lijk-isch' },
    'tussen-n': { titel: 'Tussen-n vergeten of te veel', kaart: 'tussen-n' },
    'tussen-s': { titel: 'Tussen-s vergeten of te veel', kaart: 'tussen-s' },
    hoofdletter: { titel: 'Hoofdletter of kleine letter', kaart: 'hoofdletter' },
    teken: { titel: 'Trema, koppelteken of apostrof', kaart: null },
    anders: { titel: 'Andere spellingfout', kaart: null }
  };

  // Het stuk dat verschilt tussen twee woorden: [stuk van a, stuk van b, plek].
  function verschil(a, b) {
    let begin = 0;
    while (begin < a.length && begin < b.length && a[begin] === b[begin]) begin++;
    let eind = 0;
    while (eind < a.length - begin && eind < b.length - begin && a[a.length - 1 - eind] === b[b.length - 1 - eind]) eind++;
    return [a.slice(begin, a.length - eind), b.slice(begin, b.length - eind), begin];
  }

  function spellingFout(antwoord, juist, soort) {
    const ruwA = String(antwoord ?? '').trim();
    const ruwJ = String(juist ?? '').trim();
    if (!ruwA) return 'anders';
    if (ruwA.toLowerCase() === ruwJ.toLowerCase()) return 'hoofdletter';
    const a = ruwA.toLowerCase();
    const j = ruwJ.toLowerCase();
    const [x, y, plek] = verschil(a, j);
    const paar = (p, q) => (x.includes(p) && y.includes(q)) || (x.includes(q) && y.includes(p));
    const kaal = (w) => w.normalize('NFD').replace(/[\u0300-\u036f'’\- ]/g, '');
    if (kaal(a) === kaal(j)) return 'teken';
    if (paar('ei', 'ij') || (x === 'e' && y === 'j') || (x === 'j' && y === 'e')) return 'ei-ij';
    if (paar('au', 'ou') || (x === 'a' && y === 'o') && a.slice(plek + 1, plek + 2) === 'u') return 'au-ou';
    if (paar('ch', 'g') || (x === 'g' && y === 'ch') || (x === 'ch' && y === 'g')) return 'g-ch';
    if (/(t|s|c|ts|ss|ks|ct)ie(s|n)?$/.test(a) && /(t|s|c|ts|ss|ct)ie(s|n)?$/.test(j) && plek >= Math.min(a.length, j.length) - 6 && /^[tsck]*$/.test(x) && /^[tsck]*$/.test(y)) return 'tie';
    if (/(ig|lijk|isch)e?n?$/.test(j) && /(ug|ich|uch|luk|lek|lik|ies|iesch|ish|isch|ig|lijk)e?n?$/.test(a) && plek >= a.length - 6 && !/(ig|lijk|isch)e?n?$/.test(a)) return 'ig-lijk';
    if (soort === 'tussen-n' && (x === 'n' || y === 'n' || x === 'en' || y === 'en')) return 'tussen-n';
    if (soort === 'tussen-s' && (x === 's' || y === 's')) return 'tussen-s';
    // Een letter die naast dezelfde letter staat: één te weinig of één te veel.
    const naast = (woord, letter) => letter.length === 1 && (woord[plek - 1] === letter || woord[plek + 1] === letter);
    if (x === '' && naast(j, y) && !/[aeiou]/.test(y)) return 'dubbel-mist';
    if (y === '' && naast(a, x) && !/[aeiou]/.test(x)) return 'dubbel-extra';
    if ((x === '' && /^[aeiou]$/.test(y) && naast(j, y)) || (y === '' && /^[aeiou]$/.test(x) && naast(a, x)) || (paar('ie', 'i') && Math.abs(x.length - y.length) === 1)) return 'klinker';
    if (paar('d', 't') && x.length === 1 && y.length === 1) return 'd-t';
    if (x.length <= 2 && y.length <= 2 && paar('s', 'z')) return 's-z';
    if (x.length <= 2 && y.length <= 2 && paar('f', 'v')) return 'f-v';
    if (/[ck]/.test(x + y) && x.length <= 2 && y.length <= 2 && /^[cks]*$/.test(x) && /^[cks]*$/.test(y)) return 'c-k-s';
    return 'anders';
  }

  const RK_TYPES = {
    komma: { titel: 'Komma of eenheid verschoven (10, 100 of 1000 keer te groot of te klein)', kaart: 'eenheden' },
    dichtbij: { titel: 'Net ernaast (rekenfoutje of afronden)', kaart: 'afronden' },
    teken: { titel: 'Plus en min verwisseld', kaart: null },
    anders: { titel: 'Een andere aanpak (de som zelf niet goed opgezet)', kaart: null },
    keuze: { titel: 'Meerkeuzevraag fout', kaart: null }
  };

  function leesGetal(tekst) {
    const m = String(tekst ?? '').replace(/[−–]/g, '-').match(/-?\d[\d.]*(,\d+)?/);
    if (!m) return null;
    let t = m[0];
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
  }

  function rekenFout(antwoord, juist) {
    const g = leesGetal(antwoord);
    const j = leesGetal(juist);
    if (g === null || j === null || !/^\s*[-−–]?[\d.,\s€]+\s*$/.test(String(antwoord))) return 'keuze';
    const zelfde = (p, q) => Math.abs(p - q) < 1e-6 * Math.max(1, Math.abs(q));
    if (zelfde(g, j)) return 'anders';
    if (j !== 0 && [10, 100, 1000].some((f) => zelfde(g, j * f) || zelfde(g, j / f))) return 'komma';
    if (j !== 0 && zelfde(g, -j)) return 'teken';
    if (j !== 0 && Math.abs(g - j) <= Math.max(Math.abs(j) * 0.05, 0)) return 'dichtbij';
    if (Number.isInteger(j) && Math.abs(g - j) <= 2) return 'dichtbij';
    return 'anders';
  }

  /* ---------- Tellen ---------- */

  function teller() { return { n: 0, fout: 0 }; }
  function tel(t, g) { t.n += 1; if (isFout(g)) t.fout += 1; }

  function analyseer(alle, opties) {
    const info = opties.info || (() => null);
    const nu = opties.nu || Date.now();
    const antwoorden = alle.filter((g) => g.soort === 'antwoord' && g.wie === 'mochi')
      .slice().sort((a, b) => a.t.localeCompare(b.t));
    const uit = {
      totaal: teller(), van: null, tot: null, dagen: 0,
      onderwerpen: [], werkwoorden: [], spelling: [], rekenen: [],
      omstandigheden: {}, hardnekkig: [], herhaling: teller(), terugblik: teller(), inzichten: [], vooruit: []
    };
    if (!antwoorden.length) return uit;
    uit.van = antwoorden[0].t;
    uit.tot = antwoorden[antwoorden.length - 1].t;
    uit.dagen = new Set(antwoorden.map((g) => g.t.slice(0, 10))).size;
    const grens = nu - 7 * DAG;

    // Per antwoord: het onderwerp en wat extra's.
    const rijen = antwoorden.map((g) => ({ g, i: info(g), fout: isFout(g), tijd: Date.parse(g.t) }));
    rijen.forEach((r) => tel(uit.totaal, r.g));
    const gemiddeld = pct(uit.totaal.fout, uit.totaal.n);

    /* Onderwerpen */
    const perOnderwerp = new Map();
    rijen.forEach((r) => {
      if (!r.i) return;
      const id = `${r.i.vak}:${r.i.sleutel}`;
      if (!perOnderwerp.has(id)) perOnderwerp.set(id, { id, vak: r.i.vak, vakNaam: VAK[r.i.vak] || r.i.vak, sleutel: r.i.sleutel, titel: r.i.titel, ...teller(), recent: teller(), eerder: teller(), voorbeelden: [] });
      const o = perOnderwerp.get(id);
      tel(o, r.g);
      tel(r.tijd >= grens ? o.recent : o.eerder, r.g);
      if (r.fout) o.voorbeelden.push(r.g);
    });
    uit.onderwerpen = [...perOnderwerp.values()].map((o) => ({ ...o, pct: pct(o.fout, o.n), voorbeelden: o.voorbeelden.slice(-3).reverse() }))
      .sort((a, b) => b.pct - a.pct || b.fout - a.fout);

    /* Soorten fouten */
    const soorten = (lijst, typen, bepaal) => {
      const per = new Map();
      lijst.forEach((r) => {
        const b = bepaal(r);
        if (!b) return;
        const type = typeof b === 'string' ? b : b.type;
        if (!per.has(type)) per.set(type, { type, ...(typen[type] || b), aantal: 0, voorbeelden: [] });
        const t = per.get(type);
        t.aantal += 1;
        t.voorbeelden.push(r.g);
      });
      return [...per.values()].map((t) => ({ ...t, voorbeelden: t.voorbeelden.slice(-3).reverse() })).sort((a, b) => b.aantal - a.aantal);
    };
    const fouteRijen = rijen.filter((r) => r.fout);
    const ww = fouteRijen.filter((r) => r.g.onderdeel === 'werkwoorden' || r.g.onderdeel === 'werkwoordspel');
    uit.werkwoorden = soorten(ww, WW_TYPES, (r) => werkwoordFout(r.g.antwoord, r.g.juist, r.i && r.i.soort));
    uit.werkwoordenTotaal = ww.length;
    const sp = fouteRijen.filter((r) => r.g.onderdeel === 'woorden');
    // Past een fout in geen enkel hokje, dan telt het onderwerp van de vraag (leenwoord, trema …).
    uit.spelling = soorten(sp, SP_TYPES, (r) => {
      const type = spellingFout(r.g.antwoord, r.g.juist, r.i && r.i.soort);
      if (type !== 'anders' || !r.i) return type;
      return { type: `onderwerp:${r.i.sleutel}`, titel: `Overig: ${r.i.titel.toLowerCase()}`, kaart: r.i.sleutel };
    });
    uit.spellingTotaal = sp.length;
    const rk = fouteRijen.filter((r) => r.g.onderdeel === 'rekenen');
    uit.rekenen = soorten(rk, RK_TYPES, (r) => rekenFout(r.g.antwoord, r.g.juist));
    uit.rekenenTotaal = rk.length;

    /* Omstandigheden */
    // Snel geantwoord: de tijd sinds het vorige antwoord in dezelfde oefenbeurt,
    // vergeleken met wat gewoon is bij dat onderdeel.
    const perSessie = new Map();
    rijen.forEach((r) => {
      const s = `${r.g.sessie}`;
      if (!perSessie.has(s)) perSessie.set(s, []);
      perSessie.get(s).push(r);
    });
    const tussenPerOnderdeel = new Map();
    perSessie.forEach((lijst) => lijst.forEach((r, k) => {
      if (!k) return;
      const ms = r.tijd - lijst[k - 1].tijd;
      if (ms < 1500 || ms > 10 * 60000) return;
      r.tussen = ms;
      const o = r.g.onderdeel;
      if (!tussenPerOnderdeel.has(o)) tussenPerOnderdeel.set(o, []);
      tussenPerOnderdeel.get(o).push(ms);
    }));
    const mediaan = new Map([...tussenPerOnderdeel].map(([o, l]) => [o, l.slice().sort((a, b) => a - b)[Math.floor(l.length / 2)]]));
    const snel = teller();
    const rustig = teller();
    rijen.forEach((r) => {
      if (!r.tussen || (tussenPerOnderdeel.get(r.g.onderdeel) || []).length < 8) return;
      tel(r.tussen < mediaan.get(r.g.onderdeel) * 0.5 ? snel : rustig, r.g);
    });
    uit.omstandigheden.haast = { snel, rustig };

    // Begin of eind van een oefenbeurt (beurten van minstens 8 vragen).
    const begin = teller();
    const eind = teller();
    perSessie.forEach((lijst) => {
      if (lijst.length < 8) return;
      lijst.forEach((r, k) => tel(k < lijst.length / 2 ? begin : eind, r.g));
    });
    uit.omstandigheden.moe = { begin, eind };

    // Tijdstip.
    const dagdelen = [['Ochtend (vóór 12 uur)', 0, 12], ['Middag (12–16 uur)', 12, 16], ['Na school (16–19 uur)', 16, 19], ['Avond (vanaf 19 uur)', 19, 24]]
      .map(([naam, van, tot]) => ({ naam, van, tot, ...teller() }));
    rijen.forEach((r) => {
      const uur = new Date(r.tijd).getHours();
      const d = dagdelen.find((x) => uur >= x.van && uur < x.tot);
      tel(d, r.g);
    });
    uit.omstandigheden.dagdeel = dagdelen.filter((d) => d.n).map((d) => ({ ...d, pct: pct(d.fout, d.n) }));

    // Niveau van de vraag (referentieniveau).
    const laag = teller();
    const hoog = teller();
    rijen.forEach((r) => { if (r.g.niveau) tel(r.g.niveau === '1F' ? laag : hoog, r.g); });
    uit.omstandigheden.niveau = { laag, hoog };

    /* Herhalingen en hardnekkige vragen */
    rijen.forEach((r) => {
      if (r.g.herhaling) tel(uit.herhaling, r.g);
      if (r.g.terugblik) tel(uit.terugblik, r.g);
    });
    const perVraag = new Map();
    rijen.forEach((r) => {
      const sleutel = `${r.g.onderdeel === 'werkwoordspel' ? 'werkwoorden' : r.g.onderdeel}|${kern(r.g)}`;
      if (!perVraag.has(sleutel)) perVraag.set(sleutel, { vraag: kern(r.g), onderdeel: r.g.onderdeel, juist: r.g.juist, fout: 0, goed: 0, antwoorden: [], laatst: null, info: r.i, g: r.g });
      const v = perVraag.get(sleutel);
      if (r.fout) { v.fout += 1; v.antwoorden.push(r.g.antwoord); v.g = r.g; } else v.goed += 1;
      v.laatst = r.fout ? 'fout' : 'goed';
    });
    uit.hardnekkig = [...perVraag.values()].filter((v) => v.fout >= 2)
      .sort((a, b) => (a.laatst === 'fout' ? -1 : 0) - (b.laatst === 'fout' ? -1 : 0) || b.fout - a.fout);

    /* Inzichten: de belangrijkste patronen, zwaarste eerst */
    const inz = [];
    uit.onderwerpen.forEach((o) => {
      if (o.n < 6 || o.pct < 30 || o.pct - gemiddeld < 10) return;
      const trend = o.recent.n >= 3 && o.eerder.n >= 3 ? pct(o.recent.fout, o.recent.n) - pct(o.eerder.fout, o.eerder.n) : null;
      inz.push({
        gewicht: o.fout * (o.pct / 100) * 1.5,
        soort: 'onderwerp', kop: `${o.vakNaam}: ${o.titel}`,
        tekst: `${o.fout} van de ${o.n} vragen fout (${o.pct}%), terwijl gemiddeld ${gemiddeld}% fout gaat.${trend === null ? '' : trend <= -10 ? ` De laatste week gaat het al beter (${pct(o.recent.fout, o.recent.n)}% fout).` : trend >= 10 ? ` De laatste week gaat het juist vaker mis (${pct(o.recent.fout, o.recent.n)}% fout).` : ''}`,
        kaart: { soort: o.vak, sleutel: o.sleutel }, voorbeelden: o.voorbeelden
      });
    });
    const typeInzicht = (lijst, totaal, vak, typen, naam) => lijst.forEach((t) => {
      if (t.aantal < 3 || t.type === 'anders' || t.type === 'keuze' || t.type === 'leeg' || t.type.startsWith('onderwerp:')) return;
      inz.push({
        gewicht: t.aantal * 1.2 + (totaal ? (t.aantal / totaal) * 4 : 0),
        soort: 'type', type: t.titel, aantal: t.aantal, kop: `${naam}: ${t.titel.toLowerCase()}`,
        tekst: `${t.aantal} van de ${totaal} fouten bij ${naam.toLowerCase()} zijn van deze soort.${t.uitleg ? ` ${t.uitleg}` : ''}`,
        kaart: t.kaart ? { soort: vak, sleutel: t.kaart } : null, voorbeelden: t.voorbeelden
      });
    });
    typeInzicht(uit.werkwoorden, uit.werkwoordenTotaal, 'werkwoorden', WW_TYPES, 'Werkwoorden');
    typeInzicht(uit.spelling, uit.spellingTotaal, 'woorden', SP_TYPES, 'Spelling');
    typeInzicht(uit.rekenen, uit.rekenenTotaal, 'rekenen', RK_TYPES, 'Rekenen');

    const { haast, moe, dagdeel, niveau } = uit.omstandigheden;
    if (haast.snel.n >= 10 && haast.rustig.n >= 10 && pct(haast.snel.fout, haast.snel.n) - pct(haast.rustig.fout, haast.rustig.n) >= 12) {
      inz.push({
        gewicht: 6 + haast.snel.fout / 2, soort: 'omstandigheid', kop: 'Haastfouten: snelle antwoorden gaan vaker fout',
        tekst: `Bij vragen die je kind veel sneller dan normaal beantwoordt, gaat ${pct(haast.snel.fout, haast.snel.n)}% fout; met meer tijd ${pct(haast.rustig.fout, haast.rustig.n)}%. Vraag je kind om de vraag eerst helemaal te lezen en het antwoord nog één keer te controleren.`
      });
    }
    if (moe.begin.n >= 20 && pct(moe.eind.fout, moe.eind.n) - pct(moe.begin.fout, moe.begin.n) >= 10) {
      inz.push({
        gewicht: 5 + moe.eind.fout / 4, soort: 'omstandigheid', kop: 'Aan het eind van een oefenbeurt gaat er meer mis',
        tekst: `In de eerste helft van een onderdeel gaat ${pct(moe.begin.fout, moe.begin.n)}% fout, in de tweede helft ${pct(moe.eind.fout, moe.eind.n)}%. Een korte pauze tussen de onderdelen (even bewegen, wat drinken) kan helpen.`
      });
    }
    const genoeg = dagdeel.filter((d) => d.n >= 15);
    if (genoeg.length >= 2) {
      const best = genoeg.reduce((a, b) => (b.pct < a.pct ? b : a));
      const slecht = genoeg.reduce((a, b) => (b.pct > a.pct ? b : a));
      if (slecht.pct - best.pct >= 12) {
        inz.push({
          gewicht: 5 + (slecht.pct - best.pct) / 3, soort: 'omstandigheid', kop: `${({ Ochtend: "'s Ochtends", Middag: "'s Middags", Avond: "'s Avonds" })[slecht.naam.split(' (')[0]] || slecht.naam.split(' (')[0]} gaat het minder goed`,
          tekst: `${slecht.naam}: ${slecht.pct}% fout (${slecht.n} vragen). ${best.naam}: ${best.pct}% fout (${best.n} vragen). Misschien is ${best.naam.split(' (')[0].toLowerCase()} een beter moment om te oefenen.`
        });
      }
    }
    if (niveau.hoog.n >= 15 && niveau.laag.n >= 15 && pct(niveau.hoog.fout, niveau.hoog.n) - pct(niveau.laag.fout, niveau.laag.n) >= 15) {
      inz.push({
        gewicht: 3, soort: 'omstandigheid', kop: 'De moeilijkere vragen (2F/1S) zijn nog lastig',
        tekst: `Vragen op het basisniveau (1F): ${pct(niveau.laag.fout, niveau.laag.n)}% fout. Vragen op het streefniveau eind groep 8 (2F/1S): ${pct(niveau.hoog.fout, niveau.hoog.n)}% fout. Dat verschil is normaal; het laat zien waar de groei nog zit.`
      });
    }
    const blijft = uit.hardnekkig.filter((v) => v.laatst === 'fout');
    if (blijft.length >= 2) {
      inz.push({
        gewicht: 4 + blijft.length, soort: 'hardnekkig', kop: `${blijft.length} vragen blijven fout gaan`,
        tekst: 'Deze vragen gingen al minstens twee keer fout, ook de laatste keer. Dat zijn goede vragen om samen rustig door te nemen; ze staan onderaan deze pagina.',
        voorbeelden: blijft.slice(0, 3).map((v) => v.g)
      });
    }
    if (uit.herhaling.n >= 8 && pct(uit.herhaling.fout, uit.herhaling.n) >= 40) {
      inz.push({
        gewicht: 4, soort: 'hardnekkig', kop: 'Herhalingen gaan vaak opnieuw fout',
        tekst: `Van de vragen die terugkomen als herhaling gaat ${pct(uit.herhaling.fout, uit.herhaling.n)}% opnieuw fout. De uitleg bij de eerste fout blijft dus nog niet goed hangen: lees de uitleg samen hardop na een fout.`
      });
    }
    // Een soort fout die bij een opvallend onderwerp hoort, voegen we daarbij:
    // "Tegenwoordige tijd … Meestal: de t vergeten (9×)." Zo staat niets dubbel.
    const sleutel = (z) => (z.kaart ? `${z.kaart.soort}:${z.kaart.sleutel}` : null);
    const onderwerpBij = new Map(inz.filter((z) => z.soort === 'onderwerp').map((z) => [sleutel(z), z]));
    const samen = inz.filter((z) => {
      if (z.soort !== 'type' || !onderwerpBij.has(sleutel(z))) return true;
      const o = onderwerpBij.get(sleutel(z));
      o.tekst += ` Meestal ging het zo mis: ${z.type.toLowerCase()} (${z.aantal}×).`;
      o.gewicht += z.gewicht / 2;
      if (z.voorbeelden && z.voorbeelden.length) o.voorbeelden = z.voorbeelden;
      return false;
    });
    uit.inzichten = samen.sort((a, b) => b.gewicht - a.gewicht).slice(0, 8);

    // Vooruitgang: onderwerpen die de laatste week duidelijk beter gaan.
    uit.vooruit = uit.onderwerpen.filter((o) => o.recent.n >= 4 && o.eerder.n >= 4
      && pct(o.eerder.fout, o.eerder.n) - pct(o.recent.fout, o.recent.n) >= 20)
      .map((o) => ({ ...o, toen: pct(o.eerder.fout, o.eerder.n), nu: pct(o.recent.fout, o.recent.n) }));
    uit.gemiddeld = gemiddeld;
    return uit;
  }

  // Vergelijking met een eerdere analyse: de antwoorden van daarna tegenover
  // alles daarvóór, per onderwerp.
  function sinds(alle, { info, tijd }) {
    const antwoorden = alle.filter((g) => g.soort === 'antwoord' && g.wie === 'mochi');
    const grens = new Date(tijd).toISOString();
    const voor = antwoorden.filter((g) => g.t <= grens);
    const na = antwoorden.filter((g) => g.t > grens);
    const totaal = (l) => ({ n: l.length, fout: l.filter(isFout).length });
    const per = new Map();
    [[voor, 'voor'], [na, 'na']].forEach(([lijst, kant]) => lijst.forEach((g) => {
      const i = info(g);
      if (!i) return;
      const id = `${i.vak}:${i.sleutel}`;
      if (!per.has(id)) per.set(id, { id, vakNaam: VAK[i.vak] || i.vak, titel: i.titel, voor: teller(), na: teller() });
      tel(per.get(id)[kant], g);
    }));
    const onderwerpen = [...per.values()].filter((o) => o.voor.n >= 3 && o.na.n >= 3)
      .map((o) => ({ ...o, toen: pct(o.voor.fout, o.voor.n), nu: pct(o.na.fout, o.na.n) }))
      .sort((a, b) => (a.nu - a.toen) - (b.nu - b.toen));
    return { voor: totaal(voor), na: totaal(na), onderwerpen };
  }

  const api = { analyseer, sinds, werkwoordFout, spellingFout, rekenFout, WW_TYPES, SP_TYPES, RK_TYPES, VAK, pct };
  if (typeof module !== 'undefined') module.exports = api;
  else wereld.FoutenAnalyse = api;
})(typeof window !== 'undefined' ? window : globalThis);
