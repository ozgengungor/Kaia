/*
 * Werkwoordenjacht — een oefenspel bij de toetstraining van Mochi.
 *
 * Een ronde is twaalf zinnen. Bij elke zin kies je uit drie vormen die
 * (bijna) hetzelfde klinken: wordt / word / wort, meldde / melde / meldte.
 * Zo vraagt de IEP-toets het ook. Een reeks goede antwoorden geeft een
 * vermenigvuldiger (×2 na drie goed, ×3 na zes). Gaat een zin fout, dan legt
 * Mochi het uit met de regelkaart, en komt de zin drie zinnen later terug: de
 * ronde is pas klaar als alles een keer goed is gegaan. Alleen de eerste
 * poging telt voor de score.
 *
 * De zinnen komen uit de werkwoorden van Mochi (mochi-spelling.js en
 * mochi-spelling-2.js), alleen van dagen die al geweest zijn, zodat er niets
 * van later wordt weggegeven. De foute keuzes maakt dit bestand zelf (zie
 * Varianten hieronder).
 *
 * "Slimme mix" kiest vaker uit de soorten die het minst goed gaan, en neemt
 * de zinnen mee die bij Mochi fout gingen of hier eerder fout gingen.
 */

/* ---------- Foute vormen die (bijna) hetzelfde klinken ---------- */
// Los van de app, zodat het ook in Node te testen is. Geeft twee foute
// vormen, of null als de zin niet geschikt is voor drie keuzes (bijvoorbeeld
// "gestreken" of "zij liepen": daar zit de moeilijkheid niet in d, t of dt).
const WerkwoordVarianten = (() => {
  function maak(goed, soort, cue) {
    const w = [].concat(goed)[0];
    // Stam die zelf al op een t eindigt (bijten → bijt, laten → laat): in de
    // tegenwoordige tijd valt er dan niets te kiezen tussen d, t en dt.
    if (/^(tt|val)$/.test(soort) && /[^d]t$/.test(w) && /ten$/.test(cue || '')) return null;
    const c = [];
    const m = /^(.*)([dt])(e|en)$/.exec(w);
    // Een zwakke verleden tijd (-de, -te, -den, -ten) of een deelwoord met -e.
    const zwak = m && (
      /^(vt|dd|engels)$/.test(soort)
      || (soort === 'bijv' && m[3] === 'e')
      || (soort === 'val' && (m[3] === 'e' || /([dt]{2}|tst)en$/.test(w)))   // verbrandde, kletsten
    );

    if (/en$/.test(w) && /^(vd|bijv|vt-sterk)$/.test(soort)) return null;     // gestreken, liepen
    if (zwak) {
      const [, r, l, e] = m;
      const ander = l === 'd' ? 't' : 'd';
      if (r.endsWith(l)) c.push(r.slice(0, -1) + l + e);       // meldde → melde
      else if (soort === 'val' && l === 'd') c.push(r + 'dd' + e);  // verbrande → verbrandde
      c.push(r + ander + e);                                     // meldde → meldte
      if (soort === 'bijv') c.push(r + l);                       // gekookte → gekookt
      else c.push(r + l + (e === 'e' ? 'en' : 'e'));             // fietsten → fietste
    } else if (/en$/.test(w)) {
      // Meervoud in de tegenwoordige tijd: alleen als de stam op een d eindigt
      // (wij rijden → hij rijdt, ik rijd). Anders gaat het niet om d of t.
      if (!/^(tt|val)$/.test(soort) || !/den$/.test(w)) return null;
      const b = w.slice(0, -2);
      c.push(b + 't', b);
    } else if (/dt$/.test(w)) {
      const b = w.slice(0, -2);
      c.push(b + 'd', b + 't');
    } else if (/d$/.test(w)) {
      c.push(w + 't', w.slice(0, -1) + 't');
    } else if (/t$/.test(w)) {
      const b = w.slice(0, -1);
      if (soort === 'vt-sterk') c.push(b + 'dt', w + 'te');            // beet → beedt, beette
      else if (/^(tt|val)$/.test(soort)) {
        // staat → sta, staad; bakt → bak, bakd
        c.push(/([aeou])\1$/.test(b) ? b.slice(0, -1) : b, b + 'd');
      } else c.push(b + 'd', b + 'dt');                                // gekocht → gekochd
    } else if (/[^a]a$/.test(w)) {
      c.push(w + 'at', w + 't');                                       // sta → staat, stat
    } else {
      c.push(w + 't', w + 'd');                                        // fiets → fietst, fietsd
    }
    const goede = new Set([].concat(goed).map((g) => g.toLowerCase()));
    const fout = [...new Set(c)].filter((x) => x && x !== w && !goede.has(x.toLowerCase()));
    return fout.length >= 2 ? fout.slice(0, 2) : null;
  }
  return { maak };
})();
if (typeof module !== 'undefined') module.exports = WerkwoordVarianten;

(() => {
  'use strict';
  if (typeof window === 'undefined' || !window.KaiaApp) return;

  const { $, kies, laad, bewaar, escapeHtml, toonScherm, stopSpreken } = window.KaiaApp;

  const OPSLAG = 'lezen-met-kaia:werkwoordspel:v1';
  const MOCHI_OPSLAG = 'lezen-met-kaia:mochi:v1';
  const NAAM = MOCHI.coach;
  const TITEL = 'Werkwoordenjacht';
  const PER_RONDE = 12;
  const TERUG_NA = 3;          // een foute zin komt na drie andere zinnen terug
  const ONTHOUD = 20;          // per soort tellen de laatste 20 antwoorden
  const MAX_PER_SOORT = 4;     // in de slimme mix
  const LETTERS = ['A', 'B', 'C'];

  const SOORTEN = [
    { id: 'tt', emoji: '⏱️', naam: 'Nu: word of wordt?', voorbeeld: 'hij vindt · vind jij?' },
    { id: 'val', emoji: '🪤', naam: 'De instinkers', voorbeeld: 'wordt je broer? · het is gebeurd' },
    { id: 'vt', emoji: '⏪', naam: 'Verleden tijd: -de of -te', voorbeeld: 'fietste · speelde' },
    { id: 'dd', emoji: '✌️', naam: 'Dubbele d of t', voorbeeld: 'meldde · wachtten' },
    { id: 'vt-sterk', emoji: '💪', naam: 'Sterke werkwoorden', voorbeeld: 'werd · hield · vond' },
    { id: 'vd', emoji: '✅', naam: 'Voltooid deelwoord', voorbeeld: 'gebeurd · gefietst' },
    { id: 'bijv', emoji: '🍳', naam: 'Deelwoord met een -e', voorbeeld: 'de gekookte eieren' },
    { id: 'engels', emoji: '💻', naam: 'Engelse werkwoorden', voorbeeld: 'gedownload · updatete' }
  ];
  const SOORT = Object.fromEntries(SOORTEN.map((s) => [s.id, s]));

  const PRAAT = {
    welkom: [
      'Twaalf zinnen, drie keuzes. Hoe lang kun jij een reeks volhouden?',
      'Werkwoorden jagen! Neem bij elke zin de stappen: welke tijd, wie is het onderwerp, en dan pas d, t of dt.',
      'Wie snel klikt, mist de instinkers. Rustig kijken levert de meeste punten op!'
    ],
    reeks: { 3: 'Drie goed op rij: nu krijg je dubbele punten! 🔥', 6: 'Zes op rij! Driedubbele punten! 🔥🔥', 10: 'Tien op rij. Jij bent een echte werkwoordjager!' },
    terug: 'Deze zin had je net fout. Nu weet je het!',
    terugGoed: ['Ja, nu zit hij erin!', 'Zie je wel, je snapt hem nu.', 'Goed! Die vergeet je niet meer.'],
    klaar: [
      'Helemaal klaar! Elke zin is uiteindelijk goed gegaan.',
      'Ronde af! De zinnen die fout gingen, heb je daarna toch goed gedaan.'
    ]
  };

  let stand = laad(OPSLAG, null) || { soorten: {}, zinnen: {}, beste: 0, rondes: 0 };
  let keuzeSoort = null;     // null = slimme mix
  let rij = [];              // de zinnen van deze ronde, met terugkomers ertussen
  let plek = 0;
  let nagekeken = false;
  let hintGebruikt = false;
  let reeks = 0;
  let punten = 0;
  let eerste = [];           // per zin uit de ronde: { item, goed, gegeven }
  let sessie = null;

  /* ---------- Hulpjes ---------- */
  function panda(sel, stemming) { Panda.render($(sel), stemming, NAAM); }
  function zeg(tekst) { $('#ws-praatje').textContent = tekst; }
  const hulp = () => (window.Mochi && window.Mochi.hulp) || {};
  const regelkaart = (soort) => (typeof MOCHI_REGELS !== 'undefined' && MOCHI_REGELS.werkwoorden[soort]) || null;
  const schud = (lijst) => {
    const a = lijst.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const hoofdletter = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const factor = (r) => (r >= 6 ? 3 : r >= 3 ? 2 : 1);

  function vandaagNr() {
    const [j, m, d] = MOCHI.begin.split('-').map(Number);
    const nu = new Date();
    return Math.round((new Date(nu.getFullYear(), nu.getMonth(), nu.getDate()) - new Date(j, m - 1, d)) / 86400000);
  }

  // Welke zinnen bij Mochi fout gingen en nog niet zijn hersteld.
  function mochiFouten() {
    const v = laad(MOCHI_OPSLAG, null);
    return new Set(((v && v.fouten) || []).filter((f) => f.o === 'werkwoorden').map((f) => `${f.d}:${f.n}`));
  }

  /* ---------- De zinnen ---------- */
  // Alle bruikbare zinnen van de dagen die al geweest zijn (minstens de
  // eerste week, zodat er ook vóór de start genoeg is), plus de zinnen die bij
  // Mochi fout gingen.
  function voorraad() {
    const tot = Math.min(MOCHI_SPELLING.werkwoorden.length, Math.max(7, vandaagNr()));
    const fout = mochiFouten();
    const lijst = [];
    MOCHI_SPELLING.werkwoorden.forEach((dag, d) => dag.forEach((v, n) => {
      const id = `${d}:${n}`;
      if (d >= tot && !fout.has(id)) return;
      if (!SOORT[v.soort]) return;
      const fouteVormen = WerkwoordVarianten.maak(v.goed, v.soort, v.cue);
      if (!fouteVormen) return;
      lijst.push({ id, dag: d, nr: n, soort: v.soort, zin: v.zin, cue: v.cue, goed: [].concat(v.goed), uitleg: v.uitleg, fouteVormen, bijMochiFout: fout.has(id) });
    }));
    return lijst;
  }

  // Hoe het per soort gaat: de laatste 20 antwoorden.
  function score(soort) {
    const r = stand.soorten[soort] || [];
    return { n: r.length, goed: r.filter(Boolean).length };
  }
  // Kans op fout, met een voorzichtige schatting als er nog weinig antwoorden zijn.
  function foutkans(soort) {
    const { n, goed } = score(soort);
    return (n - goed + 1) / (n + 4);
  }

  function kiesRonde() {
    const alles = voorraad();
    const pool = keuzeSoort ? alles.filter((z) => z.soort === keuzeSoort) : alles;
    const ronde = stand.rondes;
    const gewicht = (z) => {
      const eerder = stand.zinnen[z.id];
      let g = keuzeSoort ? 1 : 0.15 + foutkans(z.soort);
      if (z.bijMochiFout) g *= 40;                         // bijna altijd mee
      if (eerder && eerder.f > eerder.g) g *= 3;
      if (eerder && eerder.r >= ronde - 2) g *= 0.1;       // net nog gehad
      return g;
    };
    // Gewogen trekken zonder terugleggen (Efraimidis–Spirakis).
    const getrokken = pool
      .map((z) => ({ z, k: Math.pow(Math.random(), 1 / gewicht(z)) }))
      .sort((a, b) => b.k - a.k)
      .map((x) => x.z);
    const per = {};
    const gekozen = [];
    for (const z of getrokken) {
      if (gekozen.length === PER_RONDE) break;
      if (!keuzeSoort && (per[z.soort] || 0) >= MAX_PER_SOORT) continue;
      per[z.soort] = (per[z.soort] || 0) + 1;
      gekozen.push(z);
    }
    return schud(gekozen);
  }

  function metOpties(z, terug) {
    const opties = schud([z.goed[0], ...z.fouteVormen]).map((o) => (z.zin.startsWith('___') ? hoofdletter(o) : o));
    return { ...z, opties, terug: Boolean(terug) };
  }

  /* ---------- Startscherm ---------- */
  function toonStart(praatje) {
    stopSpreken();
    panda('#ws-panda-start', praatje ? 'juich' : 'zwaai');
    $('#ws-welkom').textContent = praatje || kies(PRAAT.welkom);
    const alles = voorraad();
    const aantal = (s) => alles.filter((z) => z.soort === s).length;

    $('#ws-record').innerHTML = stand.rondes
      ? `🏆 Record: <b>${stand.beste}</b> punten · ${stand.rondes} ${stand.rondes === 1 ? 'ronde' : 'rondes'} gespeeld`
      : 'Nog geen rondes gespeeld. Wat wordt jouw record?';

    $('#ws-soorten').innerHTML = SOORTEN.filter((s) => aantal(s.id) >= 4).map((s) => {
      const { n, goed } = score(s.id);
      const p = n ? Math.round((goed / n) * 100) : null;
      const kleur = p === null ? '' : p >= 90 ? 'is-sterk' : p >= 70 ? 'is-bijna' : 'is-zwak';
      return `<button type="button" class="ws-soort ${kleur}" data-ws-soort="${s.id}">
          <span class="ws-soort-emoji">${s.emoji}</span>
          <span class="ws-soort-tekst"><b>${escapeHtml(s.naam)}</b><small>${escapeHtml(s.voorbeeld)}</small></span>
          <span class="ws-meter" aria-label="${p === null ? 'nog niet geoefend' : `${p}% goed`}"><span style="width:${p ?? 0}%"></span></span>
          <span class="ws-soort-stand">${p === null ? 'nieuw' : `${p}%${p >= 90 && n >= 10 ? ' ⭐' : ''}`}</span>
        </button>`;
    }).join('');

    // Wat het lastigst is, voor de uitleg bij de slimme mix.
    const geoefend = SOORTEN.filter((s) => score(s.id).n >= 5 && aantal(s.id) >= 4);
    const lastig = geoefend.sort((a, b) => foutkans(b.id) - foutkans(a.id)).slice(0, 2).filter((s) => foutkans(s.id) > 0.12);
    const herstel = mochiFouten().size;
    $('#ws-mix-uitleg').textContent = [
      lastig.length ? `Extra veel: ${lastig.map((s) => s.naam.toLowerCase()).join(' en ')}.` : 'Van alles wat, en meer van wat je nog lastig vindt.',
      herstel ? `Met ${herstel === 1 ? 'de zin' : `de ${herstel} zinnen`} die bij ${NAAM} fout ${herstel === 1 ? 'ging' : 'gingen'}.` : ''
    ].filter(Boolean).join(' ');

    toonScherm('scherm-ws-start');
  }

  /* ---------- Een ronde ---------- */
  function startRonde(soort) {
    keuzeSoort = soort || null;
    const zinnen = kiesRonde();
    if (!zinnen.length) { toonStart('Hier zijn nog geen zinnen voor. Kies een andere soort!'); return; }
    rij = zinnen.map((z) => metOpties(z, false));
    eerste = [];
    plek = 0;
    reeks = 0;
    punten = 0;
    sessie = Logboek.nieuweSessie();
    $('#ws-soort-label').textContent = keuzeSoort ? `${SOORT[keuzeSoort].emoji} ${SOORT[keuzeSoort].naam}` : '🎯 Slimme mix';
    toonScherm('scherm-ws-spel');
    tekenZin();
  }

  function tekenStand() {
    const f = factor(reeks);
    $('#ws-punten').textContent = punten;
    $('#ws-reeks').innerHTML = reeks ? `🔥 ${reeks}${f > 1 ? ` <b>×${f}</b>` : ''}` : '';
    $('#ws-reeks').classList.toggle('is-heet', f > 1);
    const totaal = rij.filter((z) => !z.terug).length;
    $('#ws-stippen').innerHTML = Array.from({ length: totaal }, (_, i) => {
      const e = eerste[i];
      const nu = !nagekeken && !rij[plek].terug && i === eerste.length;
      return `<span class="stip ${e ? (e.goed ? 'goed' : 'fout') : nu ? 'nu' : ''}"></span>`;
    }).join('');
  }

  function tekenZin() {
    const z = rij[plek];
    nagekeken = false;
    hintGebruikt = false;
    panda('#ws-panda', 'denk');
    if (z.terug) zeg(PRAAT.terug);
    else {
      const nummer = eerste.length + 1;
      const totaal = rij.filter((x) => !x.terug).length;
      zeg(nummer === 1 ? 'Daar gaan we! Eerst de tijd, dan het onderwerp, dan pas de letters.' : nummer === totaal ? 'De laatste nieuwe zin!' : `Zin ${nummer} van ${totaal}.`);
    }
    const kaart = regelkaart(z.soort);
    $('#ws-kaart').innerHTML = `
      <p class="ws-kaart-kop">
        ${keuzeSoort ? '' : `<span class="label label-vaardigheid">${SOORT[z.soort].emoji} ${escapeHtml(SOORT[z.soort].naam)}</span>`}
        ${z.terug ? '<span class="label ws-terug">🔁 Nog een keer</span>' : ''}
      </p>
      <p class="invul-zin">${escapeHtml(z.zin).replace('___', '<span class="m-gat" id="ws-gat">…</span>')}</p>
      <p class="invul-cue">werkwoord: ${escapeHtml(z.cue)}</p>
      <div class="opties ws-opties">${z.opties.map((o, i) =>
        `<button type="button" class="optie" data-ws-optie="${i}"><span class="optie-letter">${LETTERS[i]}</span><span>${escapeHtml(o)}</span></button>`).join('')}</div>
      ${kaart && kaart.stappen ? `<button type="button" class="hintknop" id="ws-hint">💡 Stappenplan</button>
      <div class="hint" id="ws-hint-tekst" hidden><ol>${kaart.stappen.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
        <small>Met hulp krijg je de helft van de punten, maar je reeks blijft staan.</small></div>` : ''}
      <div class="feedback" id="ws-feedback" hidden>
        <div class="feedback-tekst"><p class="feedback-kop" id="ws-feedback-kop"></p><p class="m-diagnose" id="ws-diagnose" hidden></p><p class="feedback-uitleg" id="ws-feedback-uitleg"></p></div>
        <div id="ws-les"></div>
      </div>`;
    $('#ws-knop').hidden = true;
    tekenStand();
  }

  function kiesOptie(i) {
    if (nagekeken) return;
    nagekeken = true;
    const z = rij[plek];
    const gegeven = z.opties[i];
    const juist = z.opties.find((o) => z.goed.some((g) => g.toLowerCase() === o.toLowerCase()));
    const goed = gegeven === juist;

    $('#ws-kaart').querySelectorAll('[data-ws-optie]').forEach((b, j) => {
      b.disabled = true;
      if (z.opties[j] === juist) b.classList.add('is-goed');
      else if (j === i) b.classList.add('is-fout');
    });
    const gat = $('#ws-gat');
    gat.textContent = juist;
    gat.classList.add(goed ? 'is-goed' : 'is-fout');
    const hintKnop = $('#ws-hint');
    if (hintKnop) hintKnop.disabled = true;

    let erbij = 0;
    if (!z.terug) {
      eerste.push({ item: z, goed, gegeven });
      onthoud(z, goed);
      if (goed) {
        reeks += 1;
        erbij = 10 * factor(reeks - 1) / (hintGebruikt ? 2 : 1);
        punten += erbij;
      } else reeks = 0;
      const label = typeof Niveaus !== 'undefined' ? Niveaus.van('werkwoorden', z.dag, z.nr) : null;
      Logboek.antwoord({
        wie: 'mochi', onderdeel: 'werkwoordspel', titel: TITEL, sessie, nr: eerste.length - 1,
        ...(label ? { niveau: label.niveau, rk: label.domein } : {}),
        vraag: `${SOORT[z.soort].naam} · ${z.zin}`, antwoord: gegeven, juist, punten: goed ? 1 : 0
      });
    }
    if (!goed) {
      // Drie zinnen later nog een keer, met de keuzes in een andere volgorde.
      rij.splice(Math.min(plek + 1 + TERUG_NA, rij.length), 0, metOpties(z, true));
    }

    const fb = $('#ws-feedback');
    fb.hidden = false;
    fb.className = `feedback ${goed ? 'goed' : 'fout'}`;
    if (goed) {
      const pop = erbij ? ` <span class="ws-pop">+${erbij}</span>` : '';
      $('#ws-feedback-kop').innerHTML = `${escapeHtml(z.terug ? kies(PRAAT.terugGoed) : kies(MOCHI.goed))}${pop}`;
      panda('#ws-panda', 'juich');
      zeg(PRAAT.reeks[reeks] && !z.terug ? PRAAT.reeks[reeks] : z.terug ? 'Mooi hersteld!' : kies(MOCHI.goed));
      $('#ws-les').innerHTML = '';
    } else {
      $('#ws-feedback-kop').textContent = `Het is: ${juist}`;
      const h = hulp();
      const zin = h.diagnoseWerkwoord ? h.diagnoseWerkwoord(gegeven, juist, z.soort) : '';
      const d = $('#ws-diagnose');
      d.innerHTML = h.markeerVerschil
        ? `Jij koos <b>${h.markeerVerschil(gegeven, juist)}</b>, het goede antwoord is <b>${h.markeerVerschil(juist, gegeven)}</b>.${zin ? ` ${escapeHtml(zin)}` : ''}`
        : '';
      d.hidden = !d.innerHTML;
      const kaart = regelkaart(z.soort);
      $('#ws-les').innerHTML = `${kaart && h.kaartHtml ? h.kaartHtml(kaart) : ''}<p class="ws-komt-terug">🔁 Deze zin komt zo nog een keer terug.</p>`;
      panda('#ws-panda', 'troost');
      zeg(z.terug ? 'Nog niet. Lees de regel rustig, hij komt nog een keer.' : kies(MOCHI.leerFout));
    }
    $('#ws-feedback-uitleg').textContent = z.uitleg;
    tekenStand();
    const knop = $('#ws-knop');
    knop.hidden = false;
    knop.textContent = plek + 1 < rij.length ? 'Volgende zin →' : 'Bekijk je score →';
    knop.focus({ preventScroll: true });
    if (!goed) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function onthoud(z, goed) {
    const r = stand.soorten[z.soort] || (stand.soorten[z.soort] = []);
    r.push(goed ? 1 : 0);
    if (r.length > ONTHOUD) r.splice(0, r.length - ONTHOUD);
    const e = stand.zinnen[z.id] || (stand.zinnen[z.id] = { g: 0, f: 0 });
    if (goed) e.g += 1; else e.f += 1;
    e.r = stand.rondes;
    bewaar(OPSLAG, stand);
  }

  function volgende() {
    if (!nagekeken) return;
    plek += 1;
    if (plek < rij.length) { tekenZin(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    eindeRonde();
  }

  function eindeRonde() {
    const goed = eerste.filter((e) => e.goed).length;
    const van = eerste.length;
    const record = punten > stand.beste;
    stand.rondes += 1;
    if (record) stand.beste = punten;
    bewaar(OPSLAG, stand);
    Logboek.klaar({ wie: 'mochi', onderdeel: 'werkwoordspel', titel: TITEL, sessie, score: goed, totaal: van, resultaat: `${goed} van ${van} goed · ${punten} punten` });

    const sterren = goed === van ? 3 : goed >= van - 2 ? 2 : goed >= van / 2 ? 1 : 0;
    const fout = eerste.filter((e) => !e.goed);
    const regels = [...new Set(fout.map((e) => e.item.soort))];
    panda('#ws-panda', sterren >= 2 ? 'juich' : 'blij');
    zeg(record ? `Nieuw record: ${punten} punten! 🏆` : kies(PRAAT.klaar));
    $('#ws-stippen').innerHTML = '';
    $('#ws-reeks').textContent = '';
    $('#ws-kaart').innerHTML = `
      <p class="ws-sterren" aria-label="${sterren} van de 3 sterren">${'⭐'.repeat(sterren)}${'<span class="ws-ster-leeg">☆</span>'.repeat(3 - sterren)}</p>
      <p class="m-score"><b>${punten}</b> punten · ${goed} van de ${van} meteen goed</p>
      ${record ? '<p class="ws-record">🏆 Dat is je nieuwe record!</p>' : `<p class="ws-record-oud">Je record is ${stand.beste} punten.</p>`}
      ${fout.length ? `<div class="m-leerpunten"><h3>Hier zat de valkuil</h3>
        <ul class="m-overzicht">${fout.map((e) => `<li class="is-fout"><span>❌</span><span>${escapeHtml(e.item.zin).replace('___', `<b>${escapeHtml(e.item.goed[0])}</b>`)}<br><small>Jij koos ${escapeHtml(e.gegeven)} · ${escapeHtml(SOORT[e.item.soort].naam)}</small></span></li>`).join('')}</ul>
        ${regels.length === 1 ? `<p>Tip: speel een ronde <b>${escapeHtml(SOORT[regels[0]].naam)}</b> om dit vast te zetten.</p>` : ''}</div>`
        : '<p class="ws-alles-goed">Alles in één keer goed. Wauw!</p>'}`;
    $('#ws-knop').hidden = false;
    $('#ws-knop').textContent = 'Nog een ronde →';
    $('#ws-knop').dataset.einde = '1';
    $('#ws-knop-2').hidden = false;
    $('#ws-punten').textContent = punten;
  }

  /* ---------- Knoppen ---------- */
  $('#m-naar-spel').addEventListener('click', () => toonStart());
  $('#ws-mix').addEventListener('click', () => startRonde(null));
  $('#ws-soorten').addEventListener('click', (e) => {
    const k = e.target.closest('[data-ws-soort]');
    if (k) startRonde(k.dataset.wsSoort);
  });
  $('#ws-naar-mochi').addEventListener('click', () => window.Mochi.toonStart());
  $('#ws-stop').addEventListener('click', () => toonStart());
  $('#ws-knop-2').addEventListener('click', () => { $('#ws-knop-2').hidden = true; delete $('#ws-knop').dataset.einde; toonStart(); });
  $('#ws-kaart').addEventListener('click', (e) => {
    const o = e.target.closest('[data-ws-optie]');
    if (o) { kiesOptie(Number(o.dataset.wsOptie)); return; }
    if (e.target.closest('#ws-hint')) {
      hintGebruikt = true;
      $('#ws-hint').hidden = true;
      $('#ws-hint-tekst').hidden = false;
    }
  });
  $('#ws-knop').addEventListener('click', () => {
    if ($('#ws-knop').dataset.einde) {
      delete $('#ws-knop').dataset.einde;
      $('#ws-knop-2').hidden = true;
      startRonde(keuzeSoort);
      return;
    }
    volgende();
  });
  // Met het toetsenbord: 1, 2, 3 (of a, b, c) kiezen, Enter voor verder.
  document.addEventListener('keydown', (e) => {
    if (!$('#scherm-ws-spel').classList.contains('actief') || e.ctrlKey || e.metaKey || e.altKey) return;
    const i = '123'.indexOf(e.key) >= 0 ? '123'.indexOf(e.key) : 'abc'.indexOf(e.key.toLowerCase());
    if (!nagekeken && i >= 0 && rij[plek] && i < rij[plek].opties.length) { e.preventDefault(); kiesOptie(i); }
  });

  window.Werkwoordspel = { toonStart };
})();
