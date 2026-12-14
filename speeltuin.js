/*
 * Mochi's Speeltuin — spelletjes die opengaan als de dag van vandaag klaar is.
 *
 *   Open         alleen als alle onderdelen van vandaag gedaan zijn (of als
 *                het plan voorbij is). Dat bepaalt toetstraining.js; die geeft
 *                een functie `open` mee aan init.
 *   Beurten      BEURTEN spelletjes per dag, zodat het oefenen het
 *                belangrijkste blijft. Een beurt gaat eraf bij het starten.
 *   Bamboe       per ronde 1 bamboe per goed antwoord, hoogstens 10
 *                (MochiReis.spelBamboe).
 *
 * Elk spel staat in een eigen bestand (spel-*.js) en meldt zich hier aan met
 * MochiSpeeltuin.registreer({ id, titel, emoji, vak, uitleg, levens?, start }).
 * start(ctx) krijgt een speelveld en hulpjes (zie maakCtx) en geeft een
 * stop-functie terug, of niets. Het spel roept ctx.klaar({...}) aan als de
 * ronde voorbij is.
 *
 * De stand (beurten van vandaag, record per spel) staat per kind in
 * localStorage via KaiaApp.laad/bewaar.
 *
 * Proefmodus (voor ouders, via "Speeltuin uitproberen" op ouders.html): alles
 * staat open en niets telt mee: geen beurten, geen bamboe, geen records.
 */

const MochiSpeeltuin = (() => {
  'use strict';

  const { $, kies, laad, bewaar, escapeHtml, toonScherm, stopSpreken } = window.KaiaApp;

  const OPSLAG = 'lezen-met-kaia:mochi-speeltuin:v1';
  const MOCHI_OPSLAG = 'lezen-met-kaia:mochi:v1';
  const BEURTEN = 5;
  const MAX_BAMBOE = 10;

  const PRAAT = {
    open: [
      'Je hebt vandaag hard gewerkt. Tijd om te spelen! Kies maar een spelletje.',
      'De speeltuin is open! Welk spelletje doen we eerst?',
      'Goed gedaan vandaag! Nu mag je even lekker spelen.'
    ],
    dicht: 'De speeltuin gaat open als je de dag van vandaag af hebt. Zet hem op, dan spelen we straks samen!',
    op: 'Je hebt alle spelletjes van vandaag gespeeld. Morgen gaat de speeltuin weer open!'
  };

  const spellen = [];
  let isOpen = () => false;
  let naarStart = () => {};
  let st = null;
  let lopend = null;   // { spel, stoppen: [] }
  let proef = false;   // proefmodus voor ouders

  /* ---------- Stand ---------- */

  function datumTekst(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function stand() {
    if (!st) st = laad(OPSLAG, null) || { datum: '', beurten: 0, beste: {}, keer: {} };
    if (st.datum !== datumTekst()) { st.datum = datumTekst(); st.beurten = 0; }
    return st;
  }
  const bewaarStand = () => bewaar(OPSLAG, st);
  const beurtenOver = () => Math.max(0, BEURTEN - stand().beurten);

  /* ---------- Hulpjes voor de spellen ---------- */

  const schud = (lijst) => {
    const a = lijst.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const getal = (van, tot) => van + Math.floor(Math.random() * (tot - van + 1));

  // Getallen op z'n Nederlands: 4.678 en 3,75.
  function nl(n) {
    const afgerond = Math.round(n * 10000) / 10000;
    const [heel, rest] = String(Math.abs(afgerond)).split('.');
    return `${afgerond < 0 ? '−' : ''}${heel.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}${rest ? `,${rest}` : ''}`;
  }

  // De dag van vandaag in het plan (0 = 20 oktober).
  function vandaagNr() {
    const [j, m, d] = MOCHI.begin.split('-').map(Number);
    const nu = new Date();
    return Math.round((new Date(nu.getFullYear(), nu.getMonth(), nu.getDate()) - new Date(j, m - 1, d)) / 86400000);
  }
  // Tot en met welke dag de oefenstof al geweest is.
  const totDag = () => Math.min(MOCHI.dagen - 1, Math.max(6, vandaagNr()));

  // De vragen die bij Mochi fout gingen en nog niet hersteld zijn: "d:n".
  function mochiFouten(onderdeel) {
    const v = laad(MOCHI_OPSLAG, null);
    return new Set(((v && v.fouten) || []).filter((f) => f.o === onderdeel).map((f) => `${f.d}:${f.n}`));
  }

  // Een voorraad uit een lijst per dag (MOCHI_SPELLING.werkwoorden of .woorden):
  // alleen dagen die al geweest zijn, en wat fout ging staat vooraan (geschud).
  function voorraad(perDag, onderdeel, geschikt) {
    const fout = mochiFouten(onderdeel);
    const tot = totDag();
    const eerst = [];
    const rest = [];
    perDag.forEach((dag, d) => {
      if (d > tot) return;
      dag.forEach((v, n) => {
        const item = geschikt(v);
        if (!item) return;
        const id = `${d}:${n}`;
        (fout.has(id) ? eerst : rest).push({ ...item, id, dag: d });
      });
    });
    // Recente dagen wat vaker: de laatste twee weken tellen dubbel.
    const recent = rest.filter((x) => x.dag > tot - 14);
    return [...schud(eerst), ...schud([...recent, ...rest]).filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i)];
  }

  function pandaSvg(stemming) { return Panda.svg(stemming, MOCHI.coach, MochiReis.aan()); }

  /* ---------- De ingang op het startscherm ---------- */

  function ingangHtml() {
    const open = isOpen();
    const over = beurtenOver();
    const sub = !open ? 'Gaat open als de dag van vandaag klaar is.'
      : over ? `Je hebt vandaag nog ${over} ${over === 1 ? 'spelletje' : 'spelletjes'}. Kies maar!`
        : 'Alle spelletjes van vandaag gespeeld. Morgen weer!';
    return `<button type="button" class="sp-ingang ${open && over ? 'is-open' : ''}" id="m-naar-speeltuin">
      <span class="sp-ingang-emoji">${open ? '🎡' : '🔒'}</span>
      <span class="sp-ingang-tekst"><b>Mochi's Speeltuin</b><small>${sub}</small></span>
      <span class="sp-ingang-pijl">→</span>
    </button>`;
  }

  /* ---------- De speeltuin: alle spellen ---------- */

  function toon(praatje) {
    stopSpel();
    stopSpreken();
    const open = proef || isOpen();
    const over = beurtenOver();
    const kan = proef || (open && over > 0);
    if (proef && !praatje) praatje = 'Hallo! Hier kun je alle spelletjes uitproberen. Voor de oefenaar telt dit niet mee.';
    const houder = $('#sp-speeltuin');
    houder.innerHTML = `
      <div class="welkom">
        <div class="panda panda-groot" id="sp-panda"></div>
        <div class="bubbel bubbel-links"><p>${escapeHtml(praatje || (!open ? PRAAT.dicht : over ? kies(PRAAT.open) : PRAAT.op))}</p></div>
      </div>
      <h1 class="titel">Mochi's Speeltuin</h1>
      <p class="sp-beurten">${proef
        ? '👀 <span>Proefmodus voor ouders: alles staat open, en er gaan geen beurten, bamboe of records mee.</span>'
        : open
        ? `${'🎟️'.repeat(over)}${'<span class="sp-beurt-op">🎟️</span>'.repeat(BEURTEN - over)} <span>nog ${over} van ${BEURTEN} vandaag</span>`
        : '🔒 <span>Maak eerst de dag van vandaag af</span>'}</p>
      <div class="sp-kaarten">
        ${spellen.map((s) => {
          const beste = stand().beste[s.id];
          return `<button type="button" class="sp-kaart" data-spel="${s.id}" ${kan ? '' : 'disabled'}>
            <span class="sp-kaart-emoji">${s.emoji}</span>
            <span class="sp-kaart-tekst">
              <b>${escapeHtml(s.titel)}</b>
              <span class="sp-vak">${escapeHtml(s.vak)}</span>
              <small>${escapeHtml(s.uitleg)}</small>
              ${beste ? `<span class="sp-record">🏆 Record: ${beste}</span>` : ''}
            </span>
          </button>`;
        }).join('')}
      </div>`;
    Panda.render($('#sp-panda'), open && over ? 'juich' : open ? 'blij' : 'denk', MOCHI.coach, MochiReis.aan());
    houder.querySelectorAll('[data-spel]').forEach((k) => k.addEventListener('click', () => start(k.dataset.spel)));
    toonScherm('scherm-m-speeltuin');
  }

  /* ---------- Een spel spelen ---------- */

  function stopSpel() {
    if (!lopend) return;
    lopend.stoppen.forEach((f) => { try { f(); } catch (e) { /* al gestopt */ } });
    lopend = null;
    document.body.classList.remove('sp-speelt');
  }

  function start(id) {
    const spel = spellen.find((s) => s.id === id);
    if (!spel || (!proef && (!isOpen() || beurtenOver() <= 0))) { toon(); return; }
    stopSpel();
    if (!proef) {
      stand().beurten += 1;
      stand().keer[id] = (stand().keer[id] || 0) + 1;
      bewaarStand();
    }

    $('#sp-titel').textContent = `${spel.emoji} ${spel.titel}`;
    $('#sp-einde').hidden = true;
    $('#sp-einde').innerHTML = '';
    const veld = $('#sp-veld');
    veld.innerHTML = '';
    veld.hidden = false;
    veld.className = `sp-veld sp-veld-${id}`;
    lopend = { spel, stoppen: [] };
    const ctx = maakCtx(spel, veld, lopend);
    ctx.score(0);
    ctx.levens(spel.levens || 0);
    toonScherm('scherm-m-spel');
    document.body.classList.add('sp-speelt');
    const stop = spel.start(ctx);
    if (typeof stop === 'function') lopend.stoppen.push(stop);
  }

  function maakCtx(spel, veld, deze) {
    const nog = () => lopend === deze;
    const scherm = $('#scherm-m-spel');
    let maxLevens = spel.levens || 0;
    const ctx = {
      veld,
      nl, schud, getal, kies, escapeHtml, vandaagNr, totDag, voorraad, pandaSvg,
      feest: MochiReis.feest,
      zweef: MochiReis.zweef,
      nog,
      // Een setTimeout die vanzelf stopt als het spel stopt.
      straks(fn, ms) {
        const t = setTimeout(() => { if (nog()) fn(); }, ms);
        deze.stoppen.push(() => clearTimeout(t));
        return t;
      },
      // Een animatielus: fn(dt in seconden). Stopt als het spel stopt of het
      // scherm niet meer zichtbaar is. Geeft een stop-functie terug.
      elkeFrame(fn) {
        let vorige = performance.now();
        let id = 0;
        let aan = true;
        const stap = (nu) => {
          if (!aan || !nog()) return;
          if (!scherm.classList.contains('actief')) { stopSpel(); return; }
          const dt = Math.min(0.05, (nu - vorige) / 1000);
          vorige = nu;
          fn(dt);
          if (aan) id = requestAnimationFrame(stap);
        };
        id = requestAnimationFrame(stap);
        const stop = () => { aan = false; cancelAnimationFrame(id); };
        deze.stoppen.push(stop);
        return stop;
      },
      // Een event-listener die vanzelf weer weggaat.
      luister(el, type, fn, opties) {
        el.addEventListener(type, fn, opties);
        deze.stoppen.push(() => el.removeEventListener(type, fn, opties));
      },
      score(n) { $('#sp-score').textContent = `${n} punten`; },
      levens(n, max) {
        if (max) maxLevens = max;
        const el = $('#sp-levens');
        el.hidden = !maxLevens;
        el.textContent = '❤️'.repeat(Math.max(0, n)) + '🤍'.repeat(Math.max(0, maxLevens - n));
        if (n < maxLevens) { el.classList.remove('is-tik'); void el.offsetWidth; el.classList.add('is-tik'); }
      },
      klaar(uitslag) { if (nog()) einde(spel, uitslag); }
    };
    return ctx;
  }

  // uitslag: { score, goed, totaal, kop?, fouten?: [{ vraag, goed }] }
  function einde(spel, uitslag) {
    const s = stand();
    const record = !proef && uitslag.score > (s.beste[spel.id] || 0);
    if (record) s.beste[spel.id] = uitslag.score;
    if (!proef) bewaarStand();
    const bamboe = proef ? 0 : Math.min(MAX_BAMBOE, Math.max(0, uitslag.goed || 0));
    if (bamboe && MochiReis.spelBamboe) MochiReis.spelBamboe(bamboe);
    const over = beurtenOver();
    stopSpel();

    const fouten = (uitslag.fouten || []).slice(0, 6);
    const el = $('#sp-einde');
    el.innerHTML = `
      <div class="sp-einde-kaart">
        <div class="panda panda-groot" id="sp-einde-panda"></div>
        <p class="sp-einde-kop">${escapeHtml(uitslag.kop || (record ? 'Nieuw record! 🏆' : 'Goed gespeeld!'))}</p>
        <p class="sp-einde-score"><b>${uitslag.score}</b> punten${typeof uitslag.totaal === 'number' ? ` · ${uitslag.goed} van ${uitslag.totaal} goed` : ''}</p>
        ${bamboe ? `<p class="mr-erbij">+${bamboe} 🎋 <span>bamboe erbij · samen ${MochiReis.bamboe()}</span></p>` : ''}
        ${fouten.length ? `<div class="sp-fouten"><b>Onthoud deze even:</b><ul>${fouten.map((f) =>
          `<li>${f.vraag ? `${escapeHtml(f.vraag)} → ` : ''}<b>${escapeHtml(f.goed)}</b></li>`).join('')}</ul></div>` : ''}
        <div class="sp-einde-knoppen">
          ${proef ? '<button type="button" class="grote-knop" id="sp-nog">Nog een keer</button>'
            : isOpen() && over ? `<button type="button" class="grote-knop" id="sp-nog">Nog een keer <small>(nog ${over})</small></button>` : ''}
          <button type="button" class="grote-knop ${proef || over ? 'knop-grijs' : ''}" id="sp-naar-tuin">Naar de speeltuin</button>
        </div>
      </div>`;
    el.hidden = false;
    $('#sp-veld').hidden = true;
    $('#sp-veld').innerHTML = '';
    window.scrollTo({ top: 0 });
    Panda.render($('#sp-einde-panda'), record || (uitslag.goed && uitslag.goed >= (uitslag.totaal || 1) * 0.8) ? 'juich' : 'blij', MOCHI.coach, MochiReis.aan());
    if (record) MochiReis.feest({ bij: $('#sp-einde-panda'), aantal: 30, groot: true, tekens: ['🏆', '⭐', '✨', '🎋', '🎉'] });
    const nogKnop = $('#sp-nog');
    if (nogKnop) nogKnop.addEventListener('click', () => start(spel.id));
    $('#sp-naar-tuin').addEventListener('click', () => toon());
  }

  /* ---------- Aansluiten ---------- */

  function init(opties) {
    isOpen = opties.open;
    naarStart = opties.terug;
    $('#sp-stop').addEventListener('click', () => { stopSpel(); toon(); });
    $('#sp-terug').addEventListener('click', () => {
      stopSpel();
      if (proef) {
        proef = false;
        history.replaceState(null, '', location.pathname);
      }
      naarStart();
    });
  }

  return {
    init, toon, ingangHtml, start, stopSpel,
    toonProef: () => { proef = true; toon(); },
    registreer: (spel) => spellen.push(spel),
    isOpen: () => isOpen(),
    beurtenOver,
    // Voor het testen.
    _stand: stand, _spellen: spellen, _nl: nl
  };
})();

if (typeof module !== 'undefined') module.exports = { MochiSpeeltuin };
