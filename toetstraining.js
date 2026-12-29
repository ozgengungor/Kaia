/*
 * Mochi — de toetstraining: een dagplan van 20 oktober tot en met 22 januari.
 *
 * Drie schermen: alle dagen, één dag met zijn zeven onderdelen, en het
 * oefenscherm. Op het oefenscherm draait één van drie soorten:
 *   woordrij   een minuut lang woorden hardop lezen; daarna tik je aan
 *              tot waar je kwam
 *   hardop     de tekst van de dag hardop lezen met een stopwatch
 *   vragen     meerkeuze, invullen of een getal typen; elke vraag wordt
 *              meteen nagekeken, met uitleg
 * Wat er per dag geoefend wordt, staat in mochi.js; de stof in mochi-lezen.js,
 * mochi-spelling.js en rekensommen.js.
 *
 * Er zijn geen opnames voor Mochi: bij begrijpend lezen en technisch lezen
 * hoort het kind zelf te lezen.
 *
 * De gedeelde hulpjes komen uit app.js via window.KaiaApp. De voortgang staat
 * los van die van de andere groepen.
 */

(() => {
  'use strict';

  const { $, kies, laad, bewaar, escapeHtml, toonScherm, stopSpreken } = window.KaiaApp;

  const NAAM = MOCHI.coach;
  const OPSLAG = 'lezen-met-kaia:mochi:v1';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const WOORDEN_PER_BAND = 20;
  const WOORDRIJ_SECONDEN = 60;
  const GEVOELENS = ['Vlot, bijna geen foutjes', 'Een paar keer gehaperd', 'Best lastig'];

  let voortgang = laad(OPSLAG, null) || { dagen: {} };
  MochiReis.init({ voortgang: () => voortgang });
  // De speeltuin gaat open als de dag van vandaag klaar is (of het plan voorbij is).
  MochiSpeeltuin.init({
    open: () => { const nu = vandaagNr(); return nu >= MOCHI.dagen || (nu >= 0 && dagKlaar(nu)); },
    terug: () => toonStart()
  });
  let dagNr = 0;            // de dag die open is (0 = 20 oktober)
  let onderdeel = null;     // het onderdeel dat open is
  let soort = null;         // 'woordrij' | 'hardop' | 'vragen'
  let vragen = [];
  let vraagNr = 0;
  let keuze = null;
  let nagekeken = false;
  let antwoorden = [];      // per vraag: { goed, gegeven }
  let sessie = null;        // voor het logboek: één keer een onderdeel doen
  let klok = null;          // { start, interval, ... } van de woordrij of de stopwatch
  let meting = null;        // wat de woordrij of het hardop lezen opleverde
  let bamboeBijStart = 0;   // voor "+12 bamboe" na een onderdeel (mochi-reis.js)
  let verrassing = null;    // het cadeautje als de dag net klaar is
  let opRij = 0;            // goede antwoorden op rij in dit onderdeel
  let foutOpRij = 0;

  /* ------------------------------------------------------------------ */
  /*  Hulpjes                                                            */
  /* ------------------------------------------------------------------ */

  function panda(sel, stemming) { Panda.render($(sel), stemming, NAAM, MochiReis.aan()); }
  function zeg(tekst) { $('#m-praatje').textContent = tekst; }
  function vul(tekst) { return tekst.replace('{naam}', NAAM).replace('{dag}', dagNr + 1).replace('{aantal}', MOCHI.onderdelenVan(dagNr).length); }

  // Een kleine toevalsgenerator met een zaadje, zodat een dag altijd dezelfde
  // woordrij en dezelfde volgorde van antwoorden heeft.
  function schud(lijst, zaad) {
    let a = zaad >>> 0;
    const toeval = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const kopie = lijst.slice();
    for (let i = kopie.length - 1; i > 0; i--) {
      const j = Math.floor(toeval() * (i + 1));
      [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
    }
    return kopie;
  }

  function datumVan(nr) {
    const [j, m, d] = MOCHI.begin.split('-').map(Number);
    return new Date(j, m - 1, d + nr);
  }
  function kortDatum(nr) { return datumVan(nr).toLocaleDateString('nl-NL', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function langDatum(nr) { return datumVan(nr).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }); }

  // Welke dag het vandaag is in het plan: -1 ervoor, MOCHI.dagen erna.
  function vandaagNr() {
    const nu = new Date();
    const vandaag = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate());
    return Math.round((vandaag - datumVan(0)) / 86400000);
  }

  // Een onderdeel zoals het op dag nr is: vanaf MOCHI.pittigVanaf met de
  // tijd en uitleg uit `pittig`.
  function info(o, nr = dagNr) {
    let i = o.pittig && nr >= MOCHI.pittigVanaf ? { ...o, ...o.pittig } : o;
    if (o.gericht && nr >= (o.gericht.vanDag === undefined ? MOCHI.gerichtVanaf : o.gericht.vanDag)) {
      const { vanDag, ...anders } = o.gericht;
      i = { ...i, ...anders };
    }
    return i;
  }
  const isGericht = (id, nr = dagNr) => id === 'werkwoorden' && nr >= MOCHI.gerichtVanaf;
  const isPittig = (nr = dagNr) => nr >= MOCHI.pittigVanaf;

  function resultaten(nr) { return voortgang.dagen[nr] || {}; }
  function isGedaan(nr, id) { return Boolean(resultaten(nr)[id]); }
  function aantalGedaan(nr) { return MOCHI.onderdelenVan(nr).filter((o) => isGedaan(nr, o.id)).length; }
  function dagKlaar(nr) { return aantalGedaan(nr) === MOCHI.onderdelenVan(nr).length; }
  function volgendeOnderdeel(nr) { return MOCHI.onderdelenVan(nr).find((o) => !isGedaan(nr, o.id)); }

  function bewaarResultaat(resultaat) {
    if (!voortgang.dagen[dagNr]) voortgang.dagen[dagNr] = {};
    const wasKlaar = dagKlaar(dagNr);
    voortgang.dagen[dagNr][onderdeel.id] = { ...resultaat, op: new Date().toISOString().slice(0, 10) };
    bewaar(OPSLAG, voortgang);
    MochiReis.onderdeelKlaar(dagNr, onderdeel.id, resultaat);
    if (!wasKlaar && dagKlaar(dagNr)) verrassing = MochiReis.dagIsKlaar(dagNr) || verrassing;
    Logboek.klaar({
      wie: 'mochi', onderdeel: onderdeel.id, titel: onderdeel.titel, sessie, dag: dagNr,
      score: resultaat.goed, totaal: resultaat.van, resultaat: resultaatTekst(onderdeel.id, resultaat)
        + (GEVOELENS[resultaat.gevoel] ? ` · ${GEVOELENS[resultaat.gevoel]}` : '')
    });
  }

  function resultaatTekst(id, r) {
    if (!r) return '';
    if (id === 'woordrij') return `${r.woorden} woorden${r.seconden < WOORDRIJ_SECONDEN ? ` in ${r.seconden} sec` : ''}`;
    if (id === 'hardop') return `${perMinuut(r.woorden, r.seconden)} woorden per minuut`;
    return `${r.goed} van ${r.van} goed`;
  }
  function perMinuut(woorden, seconden) { return Math.round((woorden / Math.max(1, seconden)) * 60); }
  function telWoorden(tekst) { return tekst.split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length; }
  // Een regelovergang (\n) blijft staan: zo komen de regels van een gedicht onder elkaar.
  function tekstVan(alineas) { return alineas.map((a) => `<p>${escapeHtml(a).replace(/\n/g, '<br>')}</p>`).join(''); }

  function stopKlok() {
    if (klok) clearInterval(klok.interval);
    klok = null;
  }

  /* ------------------------------------------------------------------ */
  /*  Alle dagen                                                         */
  /* ------------------------------------------------------------------ */

  function toonStart(praatje) {
    stopSpreken();
    stopKlok();
    const nu = vandaagNr();
    if (!praatje && MochiReis.welkom()) {
      praatje = `Nieuw: mijn reis naar de Toetstop! Voor alles wat je al gedaan hebt, kreeg je ${MochiReis.bamboe()} bamboe en twee cadeautjes. Kijk maar eens in mijn kast.`;
    }
    panda('#panda-start', praatje ? 'juich' : 'zwaai');
    $('#m-reis').innerHTML = MochiReis.kaartHtml();
    $('#mr-naar-kast').addEventListener('click', toonKast);
    $('#m-speeltuin').innerHTML = MochiSpeeltuin.ingangHtml();
    $('#m-naar-speeltuin').addEventListener('click', () => MochiSpeeltuin.toon());
    $('#m-welkom').textContent = praatje
      || (nu < 0 ? MOCHI.voorBegin : nu >= MOCHI.dagen ? MOCHI.naEinde : vul(kies(MOCHI.welkom)));

    // De dagen per week (maandag t/m zondag). De week van vandaag staat open.
    const houder = $('#m-dagen');
    houder.innerHTML = '';
    const weken = [];
    for (let nr = 0; nr < MOCHI.dagen; nr++) {
      if (!weken.length || datumVan(nr).getDay() === 1) weken.push([]);
      weken[weken.length - 1].push(nr);
    }
    const open = Math.min(Math.max(nu, 0), MOCHI.dagen - 1);
    // De weken van vóór deze week zitten samen in één dichtgeklapt blok.
    const eerder = document.createElement('details');
    eerder.className = 'm-eerder';
    eerder.innerHTML = '<summary>Eerdere weken</summary>';
    weken.forEach((week, w) => {
      const blok = document.createElement('details');
      blok.className = 'm-week';
      blok.open = week.includes(open);
      const klaar = week.filter(dagKlaar).length;
      const maand = (nr) => datumVan(nr).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' });
      blok.innerHTML = `<summary><b>Week ${w + 1}</b> <span>${escapeHtml(maand(week[0]))} – ${escapeHtml(maand(week[week.length - 1]))}</span>
        <span class="m-week-stand">${klaar === week.length ? '✅' : `${klaar} van ${week.length} klaar`}</span></summary><div class="m-dagen"></div>`;
      const rij = blok.querySelector('.m-dagen');
      week.forEach((nr) => {
        const gedaan = aantalGedaan(nr);
        const knop = document.createElement('button');
        knop.type = 'button';
        knop.className = `m-dag ${dagKlaar(nr) ? 'is-klaar' : gedaan ? 'is-bezig' : ''} ${nr === nu ? 'is-vandaag' : ''}`;
        knop.innerHTML = `
          <span class="m-dag-nr">Dag ${nr + 1}</span>
          <span class="m-dag-datum">${escapeHtml(kortDatum(nr))}</span>
          <span class="m-dag-status">${dagKlaar(nr) ? '✅ Klaar' : gedaan ? `${gedaan} van ${MOCHI.onderdelenVan(nr).length}` : nr === nu ? '👉 Vandaag' : ''}</span>`;
        knop.addEventListener('click', () => toonDag(nr));
        rij.appendChild(knop);
      });
      (week[week.length - 1] < open ? eerder : houder).appendChild(blok);
    });
    if (eerder.children.length > 1) houder.appendChild(eerder);

    tekenStand();
    toonScherm('scherm-m-start');
  }

  // Een paar cijfers onder de dagen, zodat je ziet dat je vooruitgaat.
  function tekenStand() {
    const alle = Object.values(voortgang.dagen);
    const klaar = Array.from({ length: MOCHI.dagen }, (_, nr) => dagKlaar(nr)).filter(Boolean).length;
    const woordrij = alle.map((d) => d.woordrij).filter(Boolean);
    const hardop = alle.map((d) => d.hardop).filter(Boolean);
    const procent = (id) => {
      const lijst = alle.map((d) => d[id]).filter(Boolean);
      if (!lijst.length) return null;
      return Math.round((lijst.reduce((s, r) => s + r.goed, 0) / lijst.reduce((s, r) => s + r.van, 0)) * 100);
    };
    const blokken = [
      ['📅', 'Dagen klaar', `${klaar} van ${MOCHI.dagen}`],
      ['⚡', 'Woordrij: beste minuut', woordrij.length ? `${Math.max(...woordrij.map((r) => perMinuut(r.woorden, r.seconden)))} woorden` : '–'],
      ['🗣️', 'Hardop: snelste', hardop.length ? `${Math.max(...hardop.map((r) => perMinuut(r.woorden, r.seconden)))} per minuut` : '–'],
      ...['werkwoorden', 'zinnen', 'rekenen', 'tekst', 'kort', 'woorden'].map((id) => {
        const o = MOCHI.onderdelen.find((x) => x.id === id);
        const p = procent(id);
        return [o.emoji, o.titel, p === null ? '–' : `${p}% goed`];
      })
    ];
    $('#m-stand').innerHTML = blokken.map(([emoji, naam, waarde]) =>
      `<div class="m-stand-blok"><span class="m-stand-emoji">${emoji}</span><span class="m-stand-naam">${escapeHtml(naam)}</span><b>${escapeHtml(waarde)}</b></div>`).join('');
  }

  /* ------------------------------------------------------------------ */
  /*  Eén dag                                                            */
  /* ------------------------------------------------------------------ */

  function toonDag(nr, praatje) {
    stopSpreken();
    stopKlok();
    dagNr = nr;
    const klaar = dagKlaar(nr);
    panda('#panda-dag', klaar ? 'juich' : 'blij');
    $('#m-dag-praatje').textContent = praatje || vul(kies(klaar ? MOCHI.dagKlaar : MOCHI.dagIntro));
    $('#m-dag-titel').textContent = `Dag ${nr + 1}: ${langDatum(nr)}`;
    $('#m-dag-ondertitel').textContent = `Vandaag lees je "${MOCHI_LEZEN[nr].hardop.titel}". ${aantalGedaan(nr)} van de ${MOCHI.onderdelenVan(nr).length} onderdelen gedaan.`;

    const lijst = $('#m-onderdelen');
    lijst.innerHTML = '';
    const volgende = volgendeOnderdeel(nr);
    const eerst = eerstTerugblik(nr);

    // Bovenaan: de foutjes van de vorige oefendag (als die er zijn).
    const t = terugblikVan(nr);
    if (t) {
      const r = resultaten(nr)[TERUGBLIK.id];
      const li = document.createElement('li');
      li.className = 'm-terugblik-rij';
      li.innerHTML = `
        <button type="button" class="m-onderdeel m-terugblik ${r ? 'is-klaar' : ''} ${eerst ? 'is-volgende' : ''}">
          <span class="m-onderdeel-emoji">${TERUGBLIK.emoji}</span>
          <span class="m-onderdeel-tekst">
            <span class="m-onderdeel-titel">${escapeHtml(terugblikTitel(t))}</span>
            <span class="m-onderdeel-uitleg">${t.vragen.length === 1 ? 'Eén vraag ging' : `${t.vragen.length} vragen gingen`} ${t.gisteren ? 'gisteren' : 'de vorige keer'} mis. Probeer ze nog één keer!</span>
            <span class="m-onderdeel-toets">Extra · telt niet mee voor de dag</span>
          </span>
          <span class="m-onderdeel-rechts">
            <span class="m-onderdeel-score">${r ? `✅ ${escapeHtml(resultaatTekst(TERUGBLIK.id, r))}` : eerst ? '👉' : ''}</span>
          </span>
        </button>`;
      li.querySelector('button').addEventListener('click', () => startOnderdeel(TERUGBLIK));
      lijst.appendChild(li);
    }
    MOCHI.onderdelenVan(nr).forEach((onderdeelVanPlan, i) => {
      const o = info(onderdeelVanPlan, nr);
      const r = resultaten(nr)[o.id];
      const li = document.createElement('li');
      li.innerHTML = `
        <button type="button" class="m-onderdeel ${r ? 'is-klaar' : ''} ${!eerst && o.id === (volgende && volgende.id) ? 'is-volgende' : ''}">
          <span class="m-onderdeel-emoji">${o.emoji}</span>
          <span class="m-onderdeel-tekst">
            <span class="m-onderdeel-titel">${i + 1}. ${escapeHtml(o.titel)}</span>
            <span class="m-onderdeel-uitleg">${escapeHtml(o.uitleg)}</span>
            <span class="m-onderdeel-toets">Boom-toets: ${escapeHtml(o.toets)}</span>
          </span>
          <span class="m-onderdeel-rechts">
            <span class="m-onderdeel-score">${r ? `✅ ${escapeHtml(resultaatTekst(o.id, r))}` : !eerst && o.id === (volgende && volgende.id) ? '👉' : ''}</span>
          </span>
        </button>`;
      li.querySelector('button').addEventListener('click', () => startOnderdeel(onderdeelVanPlan));
      lijst.appendChild(li);
    });

    const knop = $('#m-dag-start');
    knop.textContent = eerst ? `Begin met de ${terugblikTitel(t).toLowerCase()} →` : volgende ? `${aantalGedaan(nr) ? 'Verder met' : 'Begin met'} ${volgende.titel.toLowerCase()} →` : '✅ Klaar! Terug naar alle dagen';
    toonScherm('scherm-m-dag');
  }

  // Begint de dag met de terugblik? Alleen als er nog niets gedaan is.
  function eerstTerugblik(nr) {
    return !resultaten(nr)[TERUGBLIK.id] && aantalGedaan(nr) === 0 && Boolean(terugblikVan(nr));
  }

  /* ------------------------------------------------------------------ */
  /*  Een onderdeel                                                      */
  /* ------------------------------------------------------------------ */

  function startOnderdeel(o) {
    stopSpreken();
    stopKlok();
    bamboeBijStart = MochiReis.bamboe();
    opRij = 0;
    foutOpRij = 0;
    $('#m-combo').hidden = true;
    o = info(o);
    onderdeel = o;
    meting = null;
    sessie = Logboek.nieuweSessie();
    $('#m-onderdeel-label').textContent = `${o.emoji} ${o.titel}`;
    $('#m-onderdeel-toets').textContent = `Dag ${dagNr + 1} · oefent voor ${o.toets}`;
    panda('#panda-oefen', 'blij');
    zeg(o.tip);
    $('#m-stippen').innerHTML = '';
    $('#m-knop-2').hidden = true;

    if (o.id === TERUGBLIK.id) {
      const t = terugblikVan(dagNr);
      soort = 'vragen';
      vragen = t ? t.vragen : [];
      $('#m-onderdeel-label').textContent = `${o.emoji} ${t ? terugblikTitel(t) : o.titel}`;
      $('#m-onderdeel-toets').textContent = `Dag ${dagNr + 1} · telt niet mee voor de dag`;
      vraagNr = 0;
      antwoorden = [];
      if (vragen.length) tekenVraag(); else toonDag(dagNr);
    } else if (o.id === 'woordrij') { soort = 'woordrij'; tekenWoordrij(); }
    else if (o.id === 'hardop') { soort = 'hardop'; tekenHardop(); }
    else {
      soort = 'vragen';
      vragen = maakVragen(o.id).map((v, i) => ({ ...v, bron: { dag: dagNr, nr: i } }));
      // Vanaf 7 december eerst twee basisvragen uit de eerste twee weken.
      if (isPittig()) vragen = basisVragen(o.id).concat(vragen);
      if (HERHAAL.has(o.id)) vragen = vragen.concat(herhalingen(o.id));
      vraagNr = 0;
      antwoorden = [];
      tekenVraag();
    }
    toonScherm('scherm-m-oefen');
  }

  // Alle vraagsoorten worden hier één vorm: { vorm: 'mc' | 'invul' | 'getal', ... }.
  function maakVragen(id, dag = dagNr) {
    const lezen = MOCHI_LEZEN[dag];
    if (id === 'tekst') {
      return lezen.hardop.vragen.map((v) => ({ vorm: 'mc', label: v.vaardigheid, ...v, lade: lezen.hardop }));
    }
    if (id === 'kort') {
      // Vragen die twee teksten combineren tonen ook de andere tekst(en) van
      // die dag, en de lange tekst (dichtgeklapt) voor als er naar dat verhaal
      // verwezen wordt.
      const tweeTeksten = (v) => /vergelijk|twee teksten|schema en tekst/i.test(v.vaardigheid) || /beide teksten|kijk ook naar/i.test(v.vraag);
      return lezen.kort.flatMap((t) => t.vragen.map((v) => ({
        vorm: 'mc', label: v.vaardigheid, ...v, kort: t,
        ...(tweeTeksten(v) ? { ookKort: lezen.kort.filter((x) => x !== t), ookLang: lezen.hardop } : {})
      })));
    }
    if (id === 'werkwoorden') {
      return MOCHI_SPELLING.werkwoorden[dag].map((v) => ({
        vorm: 'invul', label: v.pittig ? '🔥 Extra pittig · Werkwoord' : 'Werkwoord', soort: v.soort, vraag: 'Schrijf het werkwoord in de goede vorm.', zin: v.zin, cue: `werkwoord: ${v.cue}`, goed: v.goed, uitleg: v.uitleg
      }));
    }
    if (id === 'woorden') {
      return MOCHI_SPELLING.woorden[dag].map((v, i) => {
        const opties = schud([v.goed, ...v.fout], dag * 100 + i + 1);
        return { vorm: 'mc', label: v.pittig ? '🔥 Extra pittig · Spelling' : 'Spelling', soort: v.soort, vraag: 'Welk woord hoort op de puntjes?', zin: v.zin, opties, goed: opties.indexOf(v.goed), uitleg: v.uitleg };
      });
    }
    if (id === 'zinnen') {
      return (MOCHI_SPELLING.zinnen[dag] || []).map((v, i) => {
        const label = `${v.pittig ? '🔥 Extra pittig · ' : ''}${ZINSOORT[v.soort] || 'Zinnen'}`;
        const basis = { label, soort: v.soort, uitleg: v.uitleg };
        if (v.vorm === 'welke' || v.vorm === 'kies') {
          const opties = schud([v.goed, ...v.fout], dag * 100 + i + 51);
          return { ...basis, vorm: 'mc', vraag: v.vorm === 'welke' ? 'Welke zin is goed?' : 'Welk woord hoort op de puntjes?', zin: v.vorm === 'kies' ? v.zin : null, opties, goed: opties.indexOf(v.goed), zinsKeuze: v.vorm === 'welke' };
        }
        if (v.vorm === 'komma') return { ...basis, vorm: 'komma', vraag: 'Tik tussen de woorden waar een komma hoort.', woorden: v.zin.split(' '), goedeGaten: v.komma };
        return { ...basis, vorm: 'tik', vraag: v.vraag, woorden: v.zin.split(' '), goedeWoorden: v.goed, eenWoord: v.soort === 'persoonsvorm' };
      });
    }
    // rekenen
    const rekenLabel = (s) => (s.meetkunde ? '📐 Omtrek en oppervlakte' : s.plus ? `🔥 Plus · ${s.domein}` : s.basis ? `🧱 Basis · ${s.domein}` : s.domein);
    return Rekensommen.vanDag(dag).map((s) => (s.opties
      ? { vorm: 'mc', label: rekenLabel(s), domein: s.domein, maker: s.maker, vraag: s.vraag, opties: s.opties, goed: s.goed, uitleg: s.uitleg, figuur: s.figuur }
      : { vorm: 'getal', label: rekenLabel(s), domein: s.domein, maker: s.maker, vraag: s.vraag, som: s, voor: s.voor, na: s.na, uitleg: s.uitleg, figuur: s.figuur }));
  }

  const ZINSOORT = {
    komma: 'Komma', aanhalingstekens: 'Aanhalingstekens', leestekens: 'Leestekens',
    persoonsvorm: 'Persoonsvorm', onderwerp: 'Onderwerp', voornaamwoord: 'Hun, zij, die of dat',
    vergelijken: 'Dan of als', congruentie: 'Enkelvoud of meervoud', zinsbouw: 'Zinsbouw'
  };

  /* ---------- Basis: de eerste twee weken blijven terugkomen ---------- */
  // Vanaf 7 december begint elke dag bij werkwoorden en woorden met twee
  // vragen uit dag 1–14, de basis. Ze draaien op volgorde door een vaste lijst
  // waarin de soorten om en om staan (tt, vt, dd, vd, ...), zodat elke regel
  // regelmatig terugkomt en geen vraag twee keer. Een basisvraag die al als
  // herhaling klaarstaat, wordt overgeslagen. Rekenen heeft zijn basissommen
  // al in Rekensommen.vanDag.
  const BASIS_DAGEN = 14;
  const BASIS_PER_DAG = 2;
  const basisLijsten = {};

  function basisLijst(id) {
    if (basisLijsten[id]) return basisLijsten[id];
    const perSoort = new Map();
    for (let d = 0; d < BASIS_DAGEN; d++) {
      MOCHI_SPELLING[id][d].forEach((v, n) => {
        if (!perSoort.has(v.soort)) perSoort.set(v.soort, []);
        perSoort.get(v.soort).push({ d, n });
      });
    }
    const rijen = [...perSoort.values()].map((rij, i) => schud(rij, 4242 + i));
    const lijst = [];
    for (let i = 0; lijst.length < rijen.reduce((s, r) => s + r.length, 0); i++) {
      rijen.forEach((rij) => { if (rij[i]) lijst.push(rij[i]); });
    }
    basisLijsten[id] = lijst;
    return lijst;
  }

  /* ---------- Gericht: de lastige werkwoorden in de laatste weken ---------- */
  // Vanaf MOCHI.gerichtVanaf (26 december) zijn de twee basiszinnen bij
  // werkwoorden vier 🎯 gerichte zinnen. Die komen uit alles wat al geweest
  // is (dag 1 tot gerichtVanaf), maar alleen uit de soorten waar het om d, t
  // of dt draait en die in de laatste weken weinig voorkomen: -de/-te, het
  // voltooid deelwoord, het deelwoord met -e, stammen op v of z (leefde,
  // verhuisd), de instinkers en de dubbele d of t. Om en om per groep, in een
  // vaste volgorde, zodat er geen zin twee keer komt.
  const GERICHT_PER_DAG = 4;
  const GERICHT_GROEPEN = ['vz', 'vt', 'vd', 'bijv', 'val', 'dd'];
  let gerichtLijst = null;

  // Stam op v of z: leven → leefde, verhuizen → verhuisd ('t kofschip kijkt
  // naar de stam, niet naar het hele werkwoord).
  const isVz = (v, goed) => /[vz]en$/.test(v.cue.toLowerCase()) && /[fs](de|den|d)$/.test(goed);
  function gerichtGroep(v) {
    const goed = String([].concat(v.goed)[0]).toLowerCase().split(' ').pop();
    if (isVz(v, goed)) return 'vz';
    // Bij het deelwoord alleen de zwakke (d of t), niet geschreven of gelachen.
    if ((v.soort === 'vd' || v.soort === 'bijv') && !/[dt]e?$/.test(goed)) return null;
    return GERICHT_GROEPEN.includes(v.soort) ? v.soort : null;
  }

  function gerichteLijst() {
    if (gerichtLijst) return gerichtLijst;
    const perGroep = new Map(GERICHT_GROEPEN.map((g) => [g, []]));
    for (let d = 0; d < MOCHI.gerichtVanaf; d++) {
      MOCHI_SPELLING.werkwoorden[d].forEach((v, n) => {
        const g = gerichtGroep(v);
        if (g) perGroep.get(g).push({ d, n });
      });
    }
    const rijen = [...perGroep.values()].map((rij, i) => schud(rij, 7373 + i));
    gerichtLijst = [];
    for (let i = 0; gerichtLijst.length < rijen.reduce((s, r) => s + r.length, 0); i++) {
      rijen.forEach((rij) => { if (rij[i]) gerichtLijst.push(rij[i]); });
    }
    return gerichtLijst;
  }

  function basisVragen(id) {
    if (id !== 'werkwoorden' && id !== 'woorden') return [];
    const gericht = isGericht(id);
    const lijst = gericht ? gerichteLijst() : basisLijst(id);
    const perDag = gericht ? GERICHT_PER_DAG : BASIS_PER_DAG;
    const open = new Set(fouten().filter((f) => f.o === id).map((f) => `${f.d}:${f.n}`));
    const vragen = [];
    let plek = ((dagNr - (gericht ? MOCHI.gerichtVanaf : MOCHI.pittigVanaf)) * perDag) % lijst.length;
    for (let stap = 0; vragen.length < perDag && stap < lijst.length; stap++, plek = (plek + 1) % lijst.length) {
      const { d, n } = lijst[plek];
      if (open.has(`${d}:${n}`)) continue;
      const v = maakVragen(id, d)[n];
      if (!v) continue;
      vragen.push(gericht
        ? { ...v, label: `🎯 Gericht · ${v.label}`, gericht: true, bron: { dag: d, nr: n } }
        : { ...v, label: `🧱 Basis · ${v.label}`, basis: true, bron: { dag: d, nr: n } });
    }
    return vragen;
  }

  /* ---------- Herhaling ---------- */
  // Wat fout ging bij werkwoorden, woorden en rekenen komt later terug: op
  // een dag die minstens twee plandagen verder is, maximaal twee per onderdeel.
  // Goed bij de herhaling: klaar. Weer fout: dan komt hij nog een keer terug.
  // (Lezen niet: die vragen horen bij de tekst van hun eigen dag.)
  const HERHAAL = new Set(['werkwoorden', 'woorden', 'rekenen', 'zinnen']);
  const HERHAAL_PER_KEER = 2;
  // Werkwoorden in de laatste weken: drie per keer, zodat alles voor de toets nog terugkomt.
  const herhaalPerKeer = (id) => (isGericht(id) ? 3 : HERHAAL_PER_KEER);
  const HERHAAL_NA = 2;

  function fouten() {
    if (!voortgang.fouten) voortgang.fouten = [];
    return voortgang.fouten;
  }
  function onthoudFout(o, d, n) {
    const f = fouten().find((x) => x.o === o && x.d === d && x.n === n);
    if (f) f.op = dagNr; else fouten().push({ o, d, n, op: dagNr });
    bewaar(OPSLAG, voortgang);
  }
  function vergeetFout(o, d, n) {
    voortgang.fouten = fouten().filter((x) => !(x.o === o && x.d === d && x.n === n));
    bewaar(OPSLAG, voortgang);
  }
  function herhalingen(id) {
    return fouten()
      .filter((f) => f.o === id && f.d !== dagNr && f.op <= dagNr - HERHAAL_NA)
      .sort((a, b) => a.op - b.op)
      .slice(0, herhaalPerKeer(id))
      .map((f) => {
        const v = maakVragen(id, f.d)[f.n];
        return v ? { ...v, label: `🔁 Herhaling · ${v.label}`, herhaling: true, bron: { dag: f.d, nr: f.n } } : null;
      })
      .filter(Boolean);
  }

  /* ---------- Foutjes van gisteren ---------- */
  // Elke dag begint (als dat kan) met de vragen die op de vorige oefendag fout
  // gingen, bij alle onderdelen met vragen, ook lezen. Het is een extra stap:
  // hij telt niet mee voor "dag klaar". Wat fout ging staat per plandag in
  // voortgang.mis[dag] = [{ o, d, n, g }] (onderdeel, bron-dag, vraagnummer,
  // het gegeven antwoord). Van vóór die lijst gebruiken we voortgang.fouten.
  const TERUGBLIK_MAX = 10;
  const TERUGBLIK = {
    id: 'terugblik', emoji: '🩹', titel: 'Foutjes van gisteren', toets: 'alle toetsen',
    uitleg: 'Wat gisteren misging, nog één keer. Telt niet mee voor de dag, maar zo onthoud je het wel!',
    tip: 'Dit ging de vorige keer mis. Lees de vraag rustig en denk aan de uitleg van toen.'
  };

  function onthoudMis(o, d, n, g) {
    if (!voortgang.mis) voortgang.mis = {};
    const lijst = voortgang.mis[dagNr] || (voortgang.mis[dagNr] = []);
    if (lijst.some((x) => x.o === o && x.d === d && x.n === n)) return;
    lijst.push({ o, d, n, g: String(g ?? '') });
    bewaar(OPSLAG, voortgang);
  }

  // De laatste dag vóór nr waarop iets geoefend is, of -1.
  function vorigeOefendag(nr) {
    for (let p = nr - 1; p >= 0; p--) {
      if (Object.keys(resultaten(p)).some((id) => id !== TERUGBLIK.id) || (voortgang.mis && voortgang.mis[p])) return p;
    }
    return -1;
  }

  // { dag, gisteren, vragen } of null als er niets te herhalen is.
  function terugblikVan(nr) {
    const p = vorigeOefendag(nr);
    if (p < 0) return null;
    const lijst = (voortgang.mis && voortgang.mis[p]) || fouten().filter((f) => f.op === p);
    const vragen = lijst.slice(0, TERUGBLIK_MAX).map((f) => {
      const v = maakVragen(f.o, f.d)[f.n];
      return v ? { ...v, o: f.o, terugblik: true, label: `🩹 ${p === nr - 1 ? 'Gisteren' : 'Vorige keer'} fout · ${v.label}`, bron: { dag: f.d, nr: f.n } } : null;
    }).filter(Boolean);
    return vragen.length ? { dag: p, gisteren: p === nr - 1, vragen } : null;
  }
  const terugblikTitel = (t) => (t.gisteren ? 'Foutjes van gisteren' : `Foutjes van dag ${t.dag + 1}`);

  // Het onderdeel van een vraag: bij de terugblik heeft elke vraag zijn eigen.
  const oid = (v) => (v && v.o) || onderdeel.id;

  /* ---------- Leren van een fout ---------- */
  // Bij een fout legt Mochi meer uit dan alleen het goede antwoord: wat er
  // misging in jouw antwoord, de regel erachter (mochi-uitleg.js), en je kunt
  // meteen een vergelijkbare oefenvraag doen. Die telt niet mee voor je score.

  function regelkaartVoor(v) {
    if (typeof MOCHI_REGELS === 'undefined') return null;
    const id = oid(v);
    if (id === 'werkwoorden' || id === 'woorden' || id === 'zinnen') return (MOCHI_REGELS[id] && MOCHI_REGELS[id][v.soort]) || null;
    if (id === 'rekenen') {
      const label = typeof Niveaus !== 'undefined' ? Niveaus.van('rekenen', v.bron.dag, v.bron.nr) : null;
      if (!label) return null;
      if (label.laag === 'weten_waarom') return MOCHI_REGELS.rekenen.waarom;
      return MOCHI_REGELS.rekenen[MOCHI_REKENKAART_BIJ[label.sub]] || null;
    }
    const naam = v.vaardigheid || v.label || '';
    const gevonden = MOCHI_LEESKAART_BIJ.find(([patroon]) => patroon.test(naam));
    return gevonden ? MOCHI_REGELS.lezen[gevonden[1]] : null;
  }

  // Een tekening met maten bij een 📐-som (zie MEETKUNDE in rekensommen.js):
  // vormen (vlak, gat, lijn of stippel), maten langs een zijde en tekst erin.
  function figuurHtml(f) {
    const alle = f.vormen.flatMap((v) => v.punten);
    const xs = alle.map((p) => p[0]), ys = alle.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys);
    const s = Math.min(240 / (Math.max(...xs) - x0 || 1), 150 / (Math.max(...ys) - y0 || 1));
    const rx = 52, ry = 26;   // links en rechts ruimte voor een maat als "30 cm"
    const X = (x) => rx + (x - x0) * s, Y = (y) => ry + (y - y0) * s;
    const w = Math.round(X(Math.max(...xs)) + rx), h = Math.round(Y(Math.max(...ys)) + ry);
    const vormen = f.vormen.map((v) => {
      const pts = v.punten.map((p) => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
      if (v.stippel) return `<polyline points="${pts}" class="fig-stippel"/>`;
      return `<polygon points="${pts}" class="${v.gat ? 'fig-gat' : v.lijn ? 'fig-lijn' : 'fig-vlak'}"/>`;
    }).join('');
    const maten = (f.maten || []).map((m) => {
      const ax = X(m.a[0]), ay = Y(m.a[1]), bx = X(m.b[0]), by = Y(m.b[1]);
      const len = Math.hypot(bx - ax, by - ay) || 1, kant = m.kant || 1;
      const nx = ((by - ay) / len) * kant, ny = (-(bx - ax) / len) * kant;
      // Naast een staande zijde: tekst tegen de zijde aan; anders gecentreerd erboven of eronder.
      const opzij = Math.abs(nx) > Math.abs(ny);
      const anker = opzij ? (nx < 0 ? 'end' : 'start') : 'middle';
      const afstand = opzij ? 6 : 12;
      return `<text x="${((ax + bx) / 2 + nx * afstand).toFixed(1)}" y="${((ay + by) / 2 + ny * afstand).toFixed(1)}" class="fig-maat" text-anchor="${anker}">${escapeHtml(m.tekst)}</text>`;
    }).join('');
    const binnen = (f.binnen || []).map((b) => `<text x="${X(b.x).toFixed(1)}" y="${Y(b.y).toFixed(1)}" class="fig-binnen">${escapeHtml(b.tekst)}</text>`).join('');
    return `<figure class="m-figuur"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Tekening bij de som">${vormen}${maten}${binnen}</svg><figcaption>Niet op schaal getekend.</figcaption></figure>`;
  }

  function kaartHtml(k) {
    const lijst = (items) => `<ul>${items.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`;
    return `<details class="m-regel" open>
        <summary>📘 ${escapeHtml(k.titel)}</summary>
        <p>${escapeHtml(k.regel)}</p>
        ${k.stappen ? lijst(k.stappen) : ''}
        ${k.voorbeelden ? `<p class="m-regel-kop">Voorbeelden</p>${lijst(k.voorbeelden)}` : ''}
        ${k.truc ? `<p class="m-regel-truc">💡 ${escapeHtml(k.truc)}</p>` : ''}
      </details>`;
  }

  // Het stuk dat verschilt tussen twee woorden, gemarkeerd: ver<mark>d</mark>.
  function markeerVerschil(woord, ander) {
    const a = String(woord), b = String(ander);
    let begin = 0;
    while (begin < a.length && begin < b.length && a[begin].toLowerCase() === b[begin].toLowerCase()) begin++;
    let eind = 0;
    while (eind < a.length - begin && eind < b.length - begin
      && a[a.length - 1 - eind].toLowerCase() === b[b.length - 1 - eind].toLowerCase()) eind++;
    // Ontbreekt er bij dit woord iets (tomaten tegenover tommaten)? Markeer dan de letter ervoor.
    if (a.length - eind <= begin && begin > 0) begin -= 1;
    const midden = a.slice(begin, Math.max(begin, a.length - eind));
    return `${escapeHtml(a.slice(0, begin))}<mark>${escapeHtml(midden)}</mark>${escapeHtml(a.slice(begin + midden.length))}`;
  }

  function diagnoseWerkwoord(gegeven, juist, soortWw) {
    const g = normaliseer(gegeven);
    const j = normaliseer(juist);
    if (!g) return '';
    const laatste = (w) => w.slice(-1);
    if (soortWw === 'vt-sterk' && /(dt|de|te|den|ten)$/.test(g) && !/(de|te|den|ten)$/.test(j)) {
      return 'Dit is een sterk werkwoord: de klinker verandert (vinden → vond). Er komt dan geen -de, -te of extra t achter.';
    }
    if (g + 't' === j) return 'Je vergat de t aan het eind. Kijk wie het onderwerp is: bij hij, zij, het, u of één persoon of ding komt er stam + t (ook bij jij vóór het werkwoord).';
    if (g === j + 't') return 'Je schreef een t te veel. Bij ik, en als jij of je áchter het werkwoord staat, schrijf je alleen de stam.';
    if (g.length === j.length && g.slice(0, -1) === j.slice(0, -1) && /[dt]/.test(laatste(g)) && /[dt]/.test(laatste(j))) {
      return "Je verwisselde de d en de t aan het eind. Is het een persoonsvorm (nu: hij verhuist) of een voltooid deelwoord (met heeft of is: hij is verhuisd)? Bij het deelwoord kies je met 't kofschip.";
    }
    if (/(dd|tt)(e|en)$/.test(j) && (g === j.replace(/(dd)(e|en)$/, 'd$2') || g === j.replace(/(tt)(e|en)$/, 't$2'))) {
      return 'Je schreef maar één d of t. De stam eindigt al op een d of t, en daar komt -de of -te achter: dan krijg je er twee.';
    }
    if (j === g + 'e') return 'Er moet nog een -e achter: het woord staat vóór een zelfstandig naamwoord en zegt er iets over (de verbrande taart).';
    if (g === j + 'e' || g === j + 'n') return 'Er komt hier niets achter. Kijk nog eens naar het onderwerp en de tijd.';
    if (g.length === j.length && g.slice(0, -2) === j.slice(0, -2) && /^[dt]e$/.test(g.slice(-2)) && /^[dt]e$/.test(j.slice(-2))) {
      return "-de of -te? Eindigt de stam op een letter uit 't kofschip (t, k, f, s, ch, p), dan -te. Anders -de. Kijk naar het hele werkwoord: verhuizen heeft een z, dus verhuisde.";
    }
    return '';
  }

  function diagnoseSom(gegeven, antwoord) {
    const g = Rekensommen.leesGetal(gegeven);
    if (g === null) return 'Typ alleen een getal, met een komma als dat nodig is (zoals 2,5).';
    const zelfde = (x, y) => Math.abs(x - y) < 1e-6 * Math.max(1, Math.abs(y));
    for (const f of [10, 100, 1000]) {
      if (zelfde(g, antwoord * f)) return `Je antwoord is ${f} keer te groot. Kijk naar de komma, of naar de eenheid (bijvoorbeeld cm en m, gram en kilo).`;
      if (zelfde(g, antwoord / f)) return `Je antwoord is ${f} keer te klein. Kijk naar de komma, of naar de eenheid (bijvoorbeeld cm en m, gram en kilo).`;
    }
    if (antwoord !== 0 && zelfde(g, -antwoord)) return 'Je antwoord heeft het verkeerde teken: let op plus en min.';
    if (antwoord !== 0 && Math.abs(g - antwoord) <= Math.abs(antwoord) * 0.05) return 'Je zat er dichtbij. Reken het nog eens precies na, of kijk of je goed hebt afgerond.';
    return '';
  }

  // Wat ging er mis in jouw antwoord? (HTML; leeg als er niets bijzonders te zeggen is.)
  function diagnose(v, gegeven) {
    if (oid(v) === 'werkwoorden') {
      const juist = [].concat(v.goed)[0];
      const zin = diagnoseWerkwoord(gegeven, juist, v.soort);
      return `Jij schreef <b>${markeerVerschil(gegeven, juist)}</b>, het goede antwoord is <b>${markeerVerschil(juist, gegeven)}</b>.${zin ? ` ${escapeHtml(zin)}` : ''}`;
    }
    if (oid(v) === 'woorden') {
      const juist = v.opties[v.goed];
      return `Jij koos <b>${markeerVerschil(gegeven, juist)}</b>, maar het is <b>${markeerVerschil(juist, gegeven)}</b>. Kijk naar het gekleurde stukje.`;
    }
    if (oid(v) === 'rekenen' && v.vorm === 'getal') return escapeHtml(diagnoseSom(gegeven, v.som.antwoord));
    if (v.vorm === 'komma') {
      const goed = v.woorden.map((w, i) => (v.goedeGaten.includes(i) ? metKomma(escapeHtml(w), '<mark>,</mark>') : escapeHtml(w))).join(' ');
      const teVeel = keuze.filter((i) => !v.goedeGaten.includes(i)).length;
      const gemist = v.goedeGaten.filter((i) => !keuze.includes(i)).length;
      return `Zo is het goed: <b>${goed}</b>${gemist ? ` Je miste ${gemist === 1 ? 'een komma' : `${gemist} komma's`}.` : ''}${teVeel ? ` Er ${teVeel === 1 ? 'stond een komma' : `stonden ${teVeel} komma's`} te veel.` : ''}`;
    }
    if (v.vorm === 'tik') {
      return `Het goede antwoord: <b>${escapeHtml(zinTekst(v, v.goedeWoorden))}</b>.${keuze.length ? ` Jij tikte: ${escapeHtml(zinTekst(v, keuze))}.` : ''}`;
    }
    if (oid(v) === 'zinnen' && v.zinsKeuze) {
      const juist = v.opties[v.goed];
      return `Jij koos: ${markeerVerschil(gegeven, juist)}<br>Goed is: <b>${markeerVerschil(juist, gegeven)}</b>`;
    }
    if (oid(v) === 'zinnen') {
      const juist = v.opties[v.goed];
      return `Jij koos <b>${escapeHtml(gegeven)}</b>, het goede woord is <b>${escapeHtml(juist)}</b>.`;
    }
    return '';
  }

  // Een vergelijkbare vraag uit een andere dag: zelfde soort zin of woord,
  // of bij rekenen dezelfde soort som met andere getallen. Liefst van een dag
  // die al geweest is, zodat er niets van later wordt weggegeven.
  function vergelijkbaar(v) {
    const id = oid(v);
    if (!HERHAAL.has(id)) return null;
    const anders = Array.from({ length: MOCHI.dagen }, (_, d) => d).filter((d) => d !== v.bron.dag);
    const eerder = anders.filter((d) => d < dagNr);
    const kandidaten = [];
    for (const d of eerder.length >= 3 ? eerder : anders) {
      if (id === 'rekenen') {
        Rekensommen.vanDag(d).forEach((s, i) => {
          if (s.domein === v.domein && s.maker.lijst === v.maker.lijst && s.maker.index === v.maker.index) kandidaten.push([d, i]);
        });
      } else {
        MOCHI_SPELLING[id][d].forEach((x, i) => {
          if (x.soort === v.soort && x.goed !== [].concat(v.goed)[0] && x.goed !== (v.opties && v.opties[v.goed])) kandidaten.push([d, i]);
        });
      }
    }
    if (!kandidaten.length) return null;
    const [d, i] = kandidaten[Math.floor(Math.random() * kandidaten.length)];
    const nieuw = maakVragen(id, d)[i];
    return nieuw ? { ...nieuw, o: id, label: `✏️ Oefenvraag · ${nieuw.label}`, oefen: true, bron: { dag: d, nr: i } } : null;
  }

  const telt = (i) => !vragen[i].oefen;   // oefenvragen tellen niet mee voor de score

  /* ---------- Vragen ---------- */

  function tekenStippen() {
    $('#m-stippen').innerHTML = vragen.map((_, i) => {
      if (!telt(i)) return '';
      const a = antwoorden[i];
      return `<span class="stip ${a ? (a.goed ? 'goed' : 'fout') : i === vraagNr ? 'nu' : ''}"></span>`;
    }).join('');
  }

  function tekenVraag() {
    const v = vragen[vraagNr];
    keuze = null;
    nagekeken = false;
    tekenStippen();
    panda('#panda-oefen', 'denk');
    const totaal = vragen.filter((_, i) => telt(i)).length;
    const nummer = vragen.slice(0, vraagNr + 1).filter((x) => !x.oefen).length;
    if (v.oefen) zeg('Een oefenvraag van dezelfde soort. Die telt niet mee, dus probeer het gewoon!');
    else if (vraagNr > 0) {
      zeg(nummer === totaal ? 'De laatste! Je kunt het.'
        : totaal >= 6 && nummer === Math.ceil(totaal / 2) + 1 ? kies(MOCHI.halverwege) : `Vraag ${nummer} van ${totaal}.`);
    }

    let context = '';
    if (v.lade) {
      const open = vraagNr === 0 || (v.bron && v.bron.dag >= MOCHI.pittigVanaf && vraagNr === vragen.findIndex((x) => x.lade));
      context = `<details class="tekst-lade m-lade" ${open ? 'open' : ''}>
          <summary>📄 ${escapeHtml(v.lade.titel)}</summary>
          <article class="tekst tekst-klein">${tekstVan(v.lade.alineas)}</article>
        </details>`;
    } else if (v.kort) {
      const kortHtml = (t) => `<article class="tekst tekst-klein m-kort">
          <p class="m-kort-kop"><span class="label">${escapeHtml(t.soort)}</span> <b>${escapeHtml(t.titel)}</b></p>
          ${tekstVan(t.tekst)}
        </article>`;
      context = kortHtml(v.kort);
      if (v.ookKort) {
        context += v.ookKort.map((t) => `<p class="m-kort-ook">En de andere tekst:</p>${kortHtml(t)}`).join('');
        context += `<details class="tekst-lade m-lade">
            <summary>📄 Lange tekst van vandaag: ${escapeHtml(v.ookLang.titel)}</summary>
            <article class="tekst tekst-klein">${tekstVan(v.ookLang.alineas)}</article>
          </details>`;
      }
    }

    let antwoord = '';
    if (v.vorm === 'mc') {
      antwoord = `${v.zin ? `<p class="invul-zin">${escapeHtml(v.zin).replace('___', '<span class="m-gat">…</span>')}</p>` : ''}
        <div class="opties">${v.opties.map((o, i) =>
          `<button type="button" class="optie" data-optie="${i}"><span class="optie-letter">${LETTERS[i]}</span><span>${escapeHtml(o)}</span></button>`).join('')}</div>`;
    } else if (v.vorm === 'komma') {
      // Eindigt een woord met een aanhalingsteken ("dicht”), dan staat het gat
      // vóór dat teken: de komma hoort binnen de aanhaling.
      antwoord = `<p class="m-zinwoorden m-komma-zin">${v.woorden.map((w, i) => {
        if (i === v.woorden.length - 1) return `<span class="m-eenheid">${escapeHtml(w)}</span>`;
        const [, kern, sluit] = /^(.*?)([”"’]?)$/.exec(w);
        return `<span class="m-eenheid">${escapeHtml(kern)}<button type="button" class="m-gat-knop" data-gat="${i}" aria-label="Komma na ${escapeHtml(kern)}" aria-pressed="false"><span>,</span></button>${escapeHtml(sluit)}</span>`;
      }).join('')}</p>
        <p class="invul-cue">Tik nog een keer om een komma weg te halen. Soms horen er meer dan één.</p>`;
    } else if (v.vorm === 'tik') {
      antwoord = `<p class="m-zinwoorden">${v.woorden.map((w, i) =>
        `<button type="button" class="m-tik-woord" data-woord="${i}" aria-pressed="false">${escapeHtml(w)}</button>`).join(' ')}</p>
        <p class="invul-cue">${v.eenWoord ? 'Het is één woord.' : 'Tik alle woorden aan die erbij horen. Nog een keer tikken haalt het weg.'}</p>`;
    } else if (v.vorm === 'invul') {
      const [voor, na] = v.zin.split('___');
      antwoord = `<p class="invul-zin">${escapeHtml(voor)}<input type="text" class="invul-veld" id="m-veld" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Vul het werkwoord in" style="width:${Math.max(8, String([].concat(v.goed)[0]).length + 3)}ch">${escapeHtml(na || '')}</p>
        <p class="invul-cue">${escapeHtml(v.cue)}</p>`;
    } else {
      antwoord = `<p class="m-getal-rij">${v.voor ? `<span>${escapeHtml(v.voor)}</span>` : ''}<input type="text" inputmode="decimal" class="invul-veld m-getal" id="m-veld" autocomplete="off" aria-label="Je antwoord">${v.na ? `<span>${escapeHtml(v.na)}</span>` : ''}</p>
        <p class="invul-cue">Een kommagetal schrijf je met een komma, zoals 2,5.</p>`;
    }

    $('#m-kaart').innerHTML = `
      ${context}
      <span class="label label-vaardigheid">${escapeHtml(v.label)}</span>
      <h2 class="vraag">${escapeHtml(v.vraag)}</h2>
      ${v.figuur ? figuurHtml(v.figuur) : ''}
      ${antwoord}
      <div class="feedback" id="m-feedback" hidden>
        <div class="feedback-tekst"><p class="feedback-kop" id="m-feedback-kop"></p><p class="m-diagnose" id="m-diagnose" hidden></p><p class="feedback-uitleg" id="m-feedback-uitleg"></p></div>
        <div id="m-les"></div>
      </div>`;

    const knop = $('#m-knop');
    knop.textContent = 'Nakijken';
    knop.disabled = true;

    $('#m-kaart').querySelectorAll('.optie').forEach((b) => b.addEventListener('click', () => {
      if (nagekeken) return;
      keuze = Number(b.dataset.optie);
      $('#m-kaart').querySelectorAll('.optie').forEach((x) => x.classList.toggle('gekozen', x === b));
      knop.disabled = false;
    }));
    if (v.vorm === 'komma' || v.vorm === 'tik') {
      keuze = [];
      const sel = v.vorm === 'komma' ? '[data-gat]' : '[data-woord]';
      $('#m-kaart').querySelectorAll(sel).forEach((b) => b.addEventListener('click', () => {
        if (nagekeken) return;
        const n = Number(b.dataset.gat ?? b.dataset.woord);
        if (v.eenWoord) keuze = keuze[0] === n ? [] : [n];
        else keuze = keuze.includes(n) ? keuze.filter((x) => x !== n) : keuze.concat(n).sort((a, c) => a - c);
        $('#m-kaart').querySelectorAll(sel).forEach((x) => {
          const aan = keuze.includes(Number(x.dataset.gat ?? x.dataset.woord));
          x.classList.toggle('is-aan', aan);
          x.setAttribute('aria-pressed', String(aan));
        });
        knop.disabled = !keuze.length;
      }));
    }
    const veld = $('#m-veld');
    if (veld) {
      veld.addEventListener('input', () => { keuze = veld.value.trim(); knop.disabled = !keuze; });
      veld.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !knop.disabled) { e.preventDefault(); knop.click(); }
      });
      if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) veld.focus({ preventScroll: true });
    }
  }

  // Een komma achter een woord, binnen een afsluitend aanhalingsteken: dicht” → dicht,”
  const metKomma = (w, komma = ',') => w.replace(/([”"’]?)$/, `${komma}$1`);

  // Een komma- of tikvraag als tekst (voor het logboek en het overzicht):
  // de zin met de komma's op de gekozen plekken, of de aangetikte woorden.
  function zinTekst(v, keuzes) {
    if (v.vorm === 'komma') return v.woorden.map((w, i) => (keuzes.includes(i) ? metKomma(w) : w)).join(' ');
    return keuzes.map((i) => v.woorden[i]).join(' ') || '(niets)';
  }

  // Hoofdletters, spaties en een krullende apostrof van de tablet tellen niet.
  function normaliseer(woord) {
    return String(woord).toLowerCase().trim().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/[.,!?;:]+$/, '');
  }

  function kijkNa() {
    const v = vragen[vraagNr];
    nagekeken = true;
    let goed;
    let juist = '';
    if (v.vorm === 'mc') {
      goed = keuze === v.goed;
      $('#m-kaart').querySelectorAll('.optie').forEach((b, i) => {
        b.disabled = true;
        b.classList.remove('gekozen');
        if (i === v.goed) b.classList.add('is-goed');
        else if (i === keuze) b.classList.add('is-fout');
      });
    } else if (v.vorm === 'komma' || v.vorm === 'tik') {
      const goede = v.vorm === 'komma' ? v.goedeGaten : v.goedeWoorden;
      goed = goede.length === keuze.length && goede.every((x) => keuze.includes(x));
      const sel = v.vorm === 'komma' ? '[data-gat]' : '[data-woord]';
      $('#m-kaart').querySelectorAll(sel).forEach((b) => {
        const n = Number(b.dataset.gat ?? b.dataset.woord);
        b.disabled = true;
        const moet = goede.includes(n);
        const gekozen = keuze.includes(n);
        b.classList.toggle('is-goed', moet && gekozen);
        b.classList.toggle('is-fout', gekozen && !moet);
        b.classList.toggle('is-gemist', moet && !gekozen);
      });
      juist = zinTekst(v, goede);
    } else {
      const veld = $('#m-veld');
      veld.disabled = true;
      if (v.vorm === 'invul') {
        const goede = [].concat(v.goed);
        goed = goede.some((g) => normaliseer(g) === normaliseer(keuze));
        juist = goede[0];
      } else {
        goed = Rekensommen.klopt(v.som, keuze);
        juist = `${v.voor ? `${v.voor} ` : ''}${Rekensommen.nl(v.som.antwoord)}${v.na ? ` ${v.na}` : ''}`;
      }
      veld.classList.add(goed ? 'is-goed' : 'is-fout');
    }
    const gegeven = v.vorm === 'mc' ? v.opties[keuze] : (v.vorm === 'komma' || v.vorm === 'tik') ? zinTekst(v, keuze) : keuze;
    antwoorden[vraagNr] = { goed, gegeven, juist: v.vorm === 'mc' ? v.opties[v.goed] : juist };
    const id = oid(v);
    MochiReis.antwoord({ id, v, goed });
    if (HERHAAL.has(id) && !v.oefen && !v.terugblik) {
      if (!goed) onthoudFout(id, v.bron.dag, v.bron.nr);
      else if (v.herhaling) vergeetFout(id, v.bron.dag, v.bron.nr);
    }
    // Voor de terugblik van morgen (ook als het bij de terugblik weer misging).
    if (!goed && !v.oefen) onthoudMis(id, v.bron.dag, v.bron.nr, gegeven);
    const label = typeof Niveaus !== 'undefined' ? Niveaus.van(id, v.bron.dag, v.bron.nr) : null;
    if (!v.oefen) Logboek.antwoord({
      wie: 'mochi', onderdeel: id, titel: v.terugblik ? TERUGBLIK.titel : onderdeel.titel, sessie, dag: v.bron.dag, nr: v.bron.nr,
      ...(v.herhaling ? { herhaling: 1 } : {}),
      ...(v.terugblik ? { terugblik: 1 } : {}),
      ...(v.basis ? { basis: 1 } : {}),
      ...(v.gericht ? { gericht: 1 } : {}),
      ...(label ? { niveau: label.niveau, rk: label.domein } : {}),
      vraag: [v.label, v.zin || v.vraag].filter(Boolean).join(' · '),
      antwoord: antwoorden[vraagNr].gegeven, juist: antwoorden[vraagNr].juist, punten: goed ? 1 : 0
    });

    const fb = $('#m-feedback');
    fb.hidden = false;
    fb.className = `feedback ${goed ? 'goed' : 'fout'}`;
    $('#m-feedback-kop').textContent = goed
      ? (v.oefen ? 'Goed zo, nu snap je hem!' : kies(MOCHI.goed))
      : (juist && v.vorm !== 'komma' && v.vorm !== 'tik' ? `Het goede antwoord is: ${juist}` : MOCHI.fout);
    $('#m-feedback-uitleg').textContent = v.uitleg;
    panda('#panda-oefen', goed ? 'juich' : 'troost');
    zeg(goed ? kies(MOCHI.goed) : kies(MOCHI.leerFout));
    tekenStippen();
    vier(v, goed);

    if (!goed) {
      const wat = diagnose(v, v.vorm === 'mc' ? v.opties[keuze] : keuze);
      $('#m-diagnose').innerHTML = wat;
      $('#m-diagnose').hidden = !wat;
      const kaart = regelkaartVoor(v);
      const oefen = v.oefen ? null : vergelijkbaar(v);
      $('#m-les').innerHTML = `${kaart ? kaartHtml(kaart) : ''}${oefen ? '<button type="button" class="m-oefen-knop" id="m-oefen-knop">✏️ Oefen er nog één van deze soort</button>' : ''}`;
      if (oefen) {
        $('#m-oefen-knop').addEventListener('click', (e) => {
          vragen.splice(vraagNr + 1, 0, oefen);
          e.currentTarget.disabled = true;
          e.currentTarget.textContent = '✓ Die komt hierna';
          $('#m-knop').textContent = 'Naar de oefenvraag →';
          $('#m-knop').focus();
        });
      }
    }

    const knop = $('#m-knop');
    knop.disabled = false;
    knop.textContent = vraagNr === vragen.length - 1 ? 'Bekijk je score →' : 'Volgende vraag →';
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Wat er gebeurt na een antwoord, voor de lol: Mochi springt, er vliegt
  // bamboe rond, en bij antwoorden op rij komt er een vlammetje bij.
  function vier(v, goed) {
    const terug = foutOpRij > 0;
    if (!v.oefen) {
      opRij = goed ? opRij + 1 : 0;
      foutOpRij = goed ? 0 : foutOpRij + 1;
    }
    const pandaEl = $('#panda-oefen');
    pandaEl.classList.remove('is-hop', 'is-knik');
    void pandaEl.offsetWidth;
    pandaEl.classList.add(goed ? 'is-hop' : 'is-knik');

    const combo = $('#m-combo');
    combo.hidden = opRij < 3;
    if (opRij >= 3) {
      combo.textContent = `🔥 ${opRij} op rij`;
      combo.classList.remove('is-pop');
      void combo.offsetWidth;
      combo.classList.add('is-pop');
    }
    if (!goed) {
      if (foutOpRij >= 2) zeg(kies(MOCHI.tweeFout));
      return;
    }
    const mijlpaal = [10, 8, 5, 3].find((n) => opRij === n || (n === 10 && opRij > 10 && opRij % 5 === 0));
    if (mijlpaal) zeg(kies(MOCHI.opRij[mijlpaal]));
    else if (terug && !v.oefen) zeg(kies(MOCHI.terugGoed));
    const bij = $('#m-kaart').querySelector('.optie.is-goed, .is-goed') || $('#m-feedback');
    MochiReis.feest({ bij, aantal: mijlpaal ? 22 : 9, groot: Boolean(mijlpaal), tekens: mijlpaal ? ['🔥', '⭐', '🎋', '✨', '🎉'] : ['🎋', '⭐', '✨'] });
    const erbij = 1 + (v.herhaling ? 3 : 0) + (v.oefen ? 2 : 0);
    MochiReis.zweef(`+${erbij} 🎋`, $('#m-knop'));
  }

  function tekenScore() {
    const tellers = vragen.map((_, i) => i).filter(telt);
    const goed = tellers.filter((i) => antwoorden[i] && antwoorden[i].goed).length;
    const van = tellers.length;
    bewaarResultaat({ goed, van });
    const deel = goed / van;
    const stemming = deel >= 0.8 ? 'hoog' : deel >= 0.5 ? 'midden' : 'laag';
    panda('#panda-oefen', stemming === 'laag' ? 'troost' : 'juich');
    zeg(MOCHI.klaar[stemming]);
    $('#m-stippen').innerHTML = tellers.map((i) => `<span class="stip ${antwoorden[i].goed ? 'goed' : 'fout'}"></span>`).join('');
    // De regels die bij de fouten horen, één keer elk: om nog even naar te kijken.
    const kaarten = [...new Set(tellers.filter((i) => !antwoorden[i].goed).map((i) => regelkaartVoor(vragen[i])).filter(Boolean))];
    const nieuweBadges = MochiReis.nieuweBadges();
    const beloning = MochiReis.beloningHtml(MochiReis.bamboe() - bamboeBijStart, nieuweBadges);
    $('#m-combo').hidden = true;
    $('#m-kaart').innerHTML = `
      <p class="m-score"><b>${goed}</b> van de ${van} goed</p>
      ${beloning}
      <ol class="m-overzicht">${tellers.map((i) => { const a = antwoorden[i]; return `
        <li class="${a.goed ? 'is-goed' : 'is-fout'}">
          <span>${a.goed ? '✅' : '❌'}</span>
          <span>${escapeHtml(vragen[i].zin || vragen[i].vraag)}${a.goed ? '' : `<br><small>Jij: <s>${escapeHtml(String(a.gegeven))}</s> · goed: <b>${escapeHtml(String(a.juist))}</b></small>`}</span>
        </li>`; }).join('')}
      </ol>
      ${kaarten.length ? `<div class="m-leerpunten"><h3>Dit neem je mee van vandaag</h3>${kaarten.map((k) => kaartHtml(k).replace('<details class="m-regel" open>', '<details class="m-regel">')).join('')}</div>` : ''}`;
    $('#m-kaart').insertAdjacentHTML('beforeend', MochiReis.weetjeHtml(kies(MOCHI.weetjes)));
    if (goed === van) {
      zeg(kies(MOCHI.perfect));
      MochiReis.feest({ aantal: 40, groot: true, tekens: ['🎉', '⭐', '✨', '🎋', '🎊', '🏆'] });
    } else if (nieuweBadges.length) {
      MochiReis.feest({ bij: $('.mr-nieuwe-badge'), aantal: 24, groot: true, tekens: ['🏅', '⭐', '✨'] });
    }
    naHetOnderdeel();
  }

  // De knoppen onderaan na een onderdeel: door naar het volgende, of terug.
  function naHetOnderdeel() {
    const volgende = volgendeOnderdeel(dagNr);
    const knop = $('#m-knop');
    knop.disabled = false;
    knop.textContent = volgende ? `Verder: ${volgende.titel.toLowerCase()} →` : verrassing ? '🎁 Dag klaar! Open je cadeautje' : '🎉 Dag klaar!';
    soort = 'klaar';
    const terug = $('#m-knop-2');
    terug.hidden = !volgende;
    terug.textContent = 'Terug naar de dag';
  }

  /* ---------- Woordrij ---------- */

  // Vanaf 7 december minder korte en meer lange woorden (nog steeds 80).
  function woordrijVan(nr) {
    const banden = ['kort', 'middel', 'lang', 'moeilijk'];
    const aantal = isPittig(nr) ? [8, 20, 26, 26] : banden.map(() => WOORDEN_PER_BAND);
    return banden.flatMap((band, i) => schud(MOCHI_SPELLING.woordrij[band], nr * 31 + i + 7).slice(0, aantal[i]));
  }

  function tekenWoordrij() {
    const woorden = woordrijVan(dagNr);
    meting = { fase: 'klaar', woorden: woorden.length, seconden: 0, gelezen: 0 };
    $('#m-kaart').innerHTML = `
      <p class="m-klok" id="m-klok">1:00</p>
      <div class="m-woordrij is-wazig" id="m-woordrij">${woorden.map((w, i) =>
        `<button type="button" class="m-woord" data-i="${i}" disabled>${escapeHtml(w)}</button>`).join('')}</div>
      <p class="invul-cue" id="m-woordrij-hulp">De woorden worden scherp zodra je op start drukt. Lees ze rij voor rij, van links naar rechts.</p>`;
    $('#m-knop').disabled = false;
    $('#m-knop').textContent = '▶ Start (1 minuut)';
  }

  function woordrijStart() {
    meting.fase = 'lezen';
    $('#m-woordrij').classList.remove('is-wazig');
    $('#m-woordrij-hulp').textContent = 'Lees maar! Klaar voordat de tijd om is? Druk dan op "Ik ben klaar".';
    panda('#panda-oefen', 'denk');
    zeg('Lezen maar, zo snel en zo goed als je kunt!');
    $('#m-knop').textContent = '■ Ik ben klaar';
    const start = Date.now();
    klok = {
      start,
      interval: setInterval(() => {
        if (!$('#scherm-m-oefen').classList.contains('actief')) { stopKlok(); return; }
        const over = Math.max(0, WOORDRIJ_SECONDEN - Math.floor((Date.now() - start) / 1000));
        $('#m-klok').textContent = `${Math.floor(over / 60)}:${String(over % 60).padStart(2, '0')}`;
        $('#m-klok').classList.toggle('is-bijna', over <= 10);
        if (over === 0) woordrijStop();
      }, 200)
    };
  }

  function woordrijStop() {
    meting.seconden = Math.min(WOORDRIJ_SECONDEN, Math.round((Date.now() - klok.start) / 1000));
    stopKlok();
    meting.fase = 'aanwijzen';
    $('#m-klok').textContent = meting.seconden >= WOORDRIJ_SECONDEN ? 'Tijd!' : `${meting.seconden} sec`;
    panda('#panda-oefen', 'blij');
    zeg('Tik op het laatste woord dat je goed hebt gelezen.');
    $('#m-woordrij-hulp').innerHTML = 'Tik op het <b>laatste woord</b> dat je hebt gelezen. Woorden die je fout las, tellen niet mee: tel ze in je hoofd af en tik dan zoveel woorden eerder.';
    $('#m-knop').textContent = 'Opslaan →';
    $('#m-knop').disabled = true;
    $('#m-woordrij').querySelectorAll('.m-woord').forEach((b) => {
      b.disabled = false;
      b.addEventListener('click', () => {
        meting.gelezen = Number(b.dataset.i) + 1;
        $('#m-woordrij').querySelectorAll('.m-woord').forEach((x) =>
          x.classList.toggle('is-gelezen', Number(x.dataset.i) < meting.gelezen));
        $('#m-klok').textContent = `${meting.gelezen} woorden`;
        $('#m-knop').disabled = false;
      });
    });
  }

  function woordrijBewaar() {
    const vorige = beste('woordrij');
    bewaarResultaat({ woorden: meting.gelezen, seconden: meting.seconden });
    const nu = perMinuut(meting.gelezen, meting.seconden);
    panda('#panda-oefen', 'juich');
    zeg(vorige === null ? 'Dat is je eerste meting. Morgen kijken we of het er meer worden!'
      : nu > vorige ? `Nieuw record! Je vorige beste was ${vorige} woorden per minuut.`
        : `Goed gedaan! Je beste tot nu toe is ${vorige} woorden per minuut.`);
    $('#m-kaart').innerHTML = `<p class="m-score"><b>${meting.gelezen}</b> woorden${meting.seconden < WOORDRIJ_SECONDEN ? ` in ${meting.seconden} seconden (${nu} per minuut)` : ' in één minuut'}</p>`;
    naHetOnderdeel();
  }

  // De beste snelheid tot nu toe, zonder de dag die nu open is.
  function beste(id) {
    const lijst = Object.entries(voortgang.dagen)
      .filter(([nr, d]) => Number(nr) !== dagNr && d[id])
      .map(([, d]) => perMinuut(d[id].woorden, d[id].seconden));
    return lijst.length ? Math.max(...lijst) : null;
  }

  /* ---------- Hardop lezen ---------- */

  function tekenHardop() {
    const t = MOCHI_LEZEN[dagNr].hardop;
    meting = { fase: 'klaar', woorden: telWoorden(t.alineas.join(' ')), seconden: 0, gevoel: null };
    $('#m-kaart').innerHTML = `
      <p class="m-klok" id="m-klok">0:00</p>
      <h2 class="vraag">${t.emoji} ${escapeHtml(t.titel)}</h2>
      <article class="tekst is-wazig" id="m-hardop-tekst">${tekstVan(t.alineas)}</article>
      <div id="m-gevoel" hidden>
        <h3 class="regel-kop">Hoe ging het?</h3>
        <div class="opties">
          ${GEVOELENS.map((g, i) =>
            `<button type="button" class="optie" data-gevoel="${i}"><span class="optie-letter">${['😄', '🙂', '😅'][i]}</span><span>${g}</span></button>`).join('')}
        </div>
      </div>`;
    $('#m-knop').disabled = false;
    $('#m-knop').textContent = '▶ Start de stopwatch';
  }

  function hardopStart() {
    meting.fase = 'lezen';
    $('#m-hardop-tekst').classList.remove('is-wazig');
    panda('#panda-oefen', 'denk');
    zeg('Lees maar hardop. Druk op stop als je bij de laatste punt bent.');
    $('#m-knop').textContent = '■ Klaar met lezen';
    const start = Date.now();
    klok = {
      start,
      interval: setInterval(() => {
        if (!$('#scherm-m-oefen').classList.contains('actief')) { stopKlok(); return; }
        const sec = Math.floor((Date.now() - start) / 1000);
        $('#m-klok').textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
      }, 250)
    };
  }

  function hardopStop() {
    meting.seconden = Math.max(1, Math.round((Date.now() - klok.start) / 1000));
    stopKlok();
    meting.fase = 'gevoel';
    const pm = perMinuut(meting.woorden, meting.seconden);
    $('#m-klok').textContent = `${Math.floor(meting.seconden / 60)}:${String(meting.seconden % 60).padStart(2, '0')} · ${pm} woorden per minuut`;
    panda('#panda-oefen', 'blij');
    zeg(`${meting.woorden} woorden in ${meting.seconden} seconden. Hoe ging het lezen?`);
    $('#m-gevoel').hidden = false;
    $('#m-knop').textContent = 'Opslaan →';
    $('#m-knop').disabled = true;
    $('#m-gevoel').querySelectorAll('.optie').forEach((b) => b.addEventListener('click', () => {
      meting.gevoel = Number(b.dataset.gevoel);
      $('#m-gevoel').querySelectorAll('.optie').forEach((x) => x.classList.toggle('gekozen', x === b));
      $('#m-knop').disabled = false;
    }));
    $('#m-gevoel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hardopBewaar() {
    const vorige = beste('hardop');
    bewaarResultaat({ woorden: meting.woorden, seconden: meting.seconden, gevoel: meting.gevoel });
    const nu = perMinuut(meting.woorden, meting.seconden);
    panda('#panda-oefen', 'juich');
    zeg(meting.gevoel === 2
      ? 'Lastige tekst vandaag! Lees hem straks nog eens, dan gaat het al veel makkelijker.'
      : vorige !== null && nu > vorige ? `Sneller dan ooit! Je vorige beste was ${vorige} woorden per minuut.` : 'Mooi voorgelezen! Bij de volgende onderdelen ga je deze tekst nog gebruiken.');
    $('#m-kaart').innerHTML = `<p class="m-score"><b>${nu}</b> woorden per minuut</p>
      <p class="titel-midden">${meting.woorden} woorden in ${meting.seconden} seconden.</p>`;
    naHetOnderdeel();
  }

  /* ------------------------------------------------------------------ */
  /*  Mochi's reis: de kast met badges, en het cadeautje na een dag      */
  /* ------------------------------------------------------------------ */

  function toonKast() {
    stopSpreken();
    MochiReis.tekenKast($('#mr-kast-inhoud'), () => panda('#panda-start', 'blij'));
    toonScherm('scherm-m-kast');
  }

  function toonVerrassing() {
    const cadeau = verrassing;
    verrassing = null;
    // Na het cadeautje is de speeltuin open: daar gaan we meteen heen.
    MochiReis.tekenVerrassing($('#mr-verrassing-inhoud'), cadeau, () => (
      MochiSpeeltuin.isOpen() && MochiSpeeltuin.beurtenOver()
        ? MochiSpeeltuin.toon('De dag is klaar, dus de speeltuin is open! Kies maar een spelletje. 🎡')
        : toonStart()));
    toonScherm('scherm-m-verrassing');
  }

  /* ------------------------------------------------------------------ */
  /*  De grote knop onderaan                                             */
  /* ------------------------------------------------------------------ */

  function hoofdknop() {
    if (soort === 'klaar') {
      const volgende = volgendeOnderdeel(dagNr);
      if (volgende) startOnderdeel(volgende);
      else if (verrassing) toonVerrassing();
      else toonDag(dagNr);
      return;
    }
    if (soort === 'woordrij') {
      if (meting.fase === 'klaar') woordrijStart();
      else if (meting.fase === 'lezen') woordrijStop();
      else woordrijBewaar();
      return;
    }
    if (soort === 'hardop') {
      if (meting.fase === 'klaar') hardopStart();
      else if (meting.fase === 'lezen') hardopStop();
      else hardopBewaar();
      return;
    }
    if (!nagekeken) { kijkNa(); return; }
    if (vraagNr < vragen.length - 1) { vraagNr += 1; tekenVraag(); }
    else tekenScore();
  }

  /* ------------------------------------------------------------------ */
  /*  Knoppen aansluiten                                                 */
  /* ------------------------------------------------------------------ */

  $('#m-knop').addEventListener('click', hoofdknop);
  $('#m-knop-2').addEventListener('click', () => toonDag(dagNr));
  $('#m-naar-dag').addEventListener('click', () => toonDag(dagNr));
  document.querySelectorAll('[data-m-start]').forEach((k) => k.addEventListener('click', () => toonStart()));
  $('#m-dag-start').addEventListener('click', () => {
    const volgende = volgendeOnderdeel(dagNr);
    if (eerstTerugblik(dagNr)) startOnderdeel(TERUGBLIK);
    else if (volgende) startOnderdeel(volgende);
    else toonStart();
  });
  $('#m-reset').addEventListener('click', () => {
    if (!confirm('Weet je het zeker? Alle resultaten van de toetstraining verdwijnen dan.')) return;
    voortgang = { dagen: {} };
    bewaar(OPSLAG, voortgang);
    MochiReis.wis();
    toonStart();
  });

  // huidigeVraag is alleen om te lezen (handig bij het testen).
  window.Mochi = {
    toonStart,
    huidigeVraag: () => (soort === 'vragen' ? vragen[vraagNr] : null),
    // Voor de Werkwoordenjacht (werkwoordspel.js): dezelfde uitleg bij een fout.
    hulp: { kaartHtml, markeerVerschil, diagnoseWerkwoord }
  };

  // Proefmodus van de speeltuin voor ouders (/?speeltuin=proef, vanaf
  // ouders.html). Alleen met een geldig inlogtoken van de ouderpagina in
  // deze browser; anders gebeurt er niets.
  if (new URLSearchParams(location.search).get('speeltuin') === 'proef') {
    let token = '';
    try { token = localStorage.getItem('lezen-met-kaia:ouders:token') || ''; } catch (e) { /* geen opslag */ }
    // Pas als de pagina helemaal geladen is: dan staat het "Wie oefent er?"-venster
    // er al, en kan het weg (de ouder hoeft geen kind te kiezen).
    const geladen = document.readyState === 'loading'
      ? new Promise((klaar) => document.addEventListener('DOMContentLoaded', klaar)) : Promise.resolve();
    Promise.all([fetch('/api/ouder', { cache: 'no-store', headers: { Authorization: `Bearer ${token}` } }), geladen])
      .then(([r]) => new Promise((klaar) => setTimeout(() => klaar(r), 0)))
      .then((r) => {
        if (!r.ok) throw new Error('niet ingelogd');
        document.querySelector('.groep-kaart[data-groep="mochi"]').click();
        document.querySelectorAll('.profiel-laag').forEach((l) => { l.hidden = true; });
        MochiSpeeltuin.toonProef();
      })
      .catch(() => history.replaceState(null, '', location.pathname));
  }
})();
