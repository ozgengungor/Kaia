/*
 * Mochi's reis — het spelletje rond de toetstraining.
 *
 *   De reis      vanaf MOCHI.reisVanaf (14 december) is elke dag die klaar
 *                is een stap van Mochi op weg naar de Toetstop (de laatste
 *                dag van het plan). Eerdere dagen tellen alleen mee voor
 *                bamboe en badges.
 *   Bamboe       punten voor je inzet: per goed antwoord, per onderdeel en per
 *                dag. Extra voor een herhaling die nu wél goed gaat en voor
 *                een oefenvraag na een fout. Bamboe gaat er nooit af.
 *   Reeks        dagen op rij een hele dag klaar. Eén rustdag per week
 *                (ma–zo) mag: dan blijft de reeks staan.
 *   Badges       voor vaardigheden en doorzetten; eenmaal verdiend blijft een
 *                badge van jou.
 *   Verrassing   na elke dag die klaar is een cadeautje: iets wat Mochi kan
 *                dragen (zie Panda.SPULLEN), of een kist bamboe als alles
 *                al in de kast ligt.
 *   Feest        confetti, zwevende bamboe en een vlammetje bij goede
 *                antwoorden op rij (feest, zweef).
 *
 * Wat er al gedaan was voordat dit spelletje er was, telt mee: bij de eerste
 * keer worden bamboe, stappen en badges uit de bestaande voortgang berekend.
 * De stand staat per kind in localStorage (KaiaApp.laad/bewaar).
 */

const MochiReis = (() => {
  'use strict';

  const OPSLAG = 'lezen-met-kaia:mochi-reis:v1';
  const BAMBOE = { goed: 1, onderdeel: 5, dag: 20, herhaling: 3, oefen: 2, kist: 25 };
  // De volgorde van de cadeautjes. De medaille is voor wie de top haalt.
  const CADEAUS = ['kerstmuts', 'sjaal', 'zonnebril', 'kroon', 'koptelefoon', 'vlinderdas', 'bloem',
    'pet', 'oorwarmers', 'feesthoed', 'bril', 'strik', 'hogeHoed', 'muts'];
  const TOP_CADEAU = 'medaille';
  const WELKOM_CADEAUS = 2;

  // De plekken onderweg, als deel van de reis (0 = begin, 1 = de top).
  const PLEKKEN = [
    { deel: 0, emoji: '🎋', naam: 'het Bamboebos' },
    { deel: 0.2, emoji: '🌉', naam: 'de Hangbrug' },
    { deel: 0.4, emoji: '🏞️', naam: 'het Spiegelmeer' },
    { deel: 0.6, emoji: '⛺', naam: 'Kamp Kompas' },
    { deel: 0.8, emoji: '❄️', naam: 'de Sneeuwpas' }
  ].map((p) => ({ ...p, stap: Math.round(p.deel * (MOCHI.dagen - MOCHI.reisVanaf)) }));
  const reisLengte = () => MOCHI.dagen - MOCHI.reisVanaf;

  let haalVoortgang = () => ({ dagen: {} });
  let st = null;

  const { laad, bewaar, escapeHtml } = window.KaiaApp;

  /* ---------- Hulpjes ---------- */

  function datumTekst(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  // De maandag van de week waarin d valt, als tekst: zo herken je een week.
  function weekVan(d) {
    const m = new Date(d);
    m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
    return datumTekst(m);
  }
  const dagen = () => haalVoortgang().dagen || {};
  const onderdelenVan = (nr) => MOCHI.onderdelenVan(nr);
  function dagKlaar(nr) {
    const r = dagen()[nr] || {};
    return onderdelenVan(nr).every((o) => r[o.id]);
  }
  function bewaarStand() { bewaar(OPSLAG, st); }

  function bamboeVoorOnderdeel(r) {
    return BAMBOE.onderdeel + (typeof r.goed === 'number' ? r.goed * BAMBOE.goed : 10);
  }

  /* ---------- Starten (en de oude voortgang meetellen) ---------- */

  function init(opties) {
    haalVoortgang = opties.voortgang;
    st = laad(OPSLAG, null);
    if (st && st.versie === 1) return;
    st = {
      versie: 1, bamboe: 0, beste: {}, klaarOp: {}, tel: { komma: 0, herhaling: 0, werkwoordTerug: 0, oefen: 0 },
      badges: {}, kast: [], aan: [], verrassingen: {}, welkom: false
    };
    Object.entries(dagen()).forEach(([nr, r]) => {
      Object.entries(r).forEach(([id, uitslag]) => {
        st.bamboe += bamboeVoorOnderdeel(uitslag);
        st.beste[`${nr}:${id}`] = uitslag.goed ?? 0;
      });
      if (dagKlaar(Number(nr))) {
        st.bamboe += BAMBOE.dag;
        // Bewaard is de UTC-datum van het laatst gedane onderdeel: goed genoeg.
        st.klaarOp[nr] = Object.values(r).map((u) => u.op).filter(Boolean).sort().pop() || datumTekst();
      }
    });
    // Een welkomstcadeau voor wat er al gedaan is.
    if (Object.keys(st.klaarOp).length) {
      st.kast = CADEAUS.slice(0, WELKOM_CADEAUS);
      st.aan = [CADEAUS[0]];
      st.welkom = true;
    }
    // De badges die al verdiend waren, stil toekennen.
    badgeLijst().filter((b) => b.verdiend).forEach((b) => { st.badges[b.id] = datumTekst(); });
    bewaarStand();
  }

  function wis() {
    bewaar(OPSLAG, null);
    st = null;
    init({ voortgang: haalVoortgang });
  }

  /* ---------- Bamboe en tellers ---------- */

  function antwoord({ id, v, goed }) {
    if (!goed) return;
    if (v.herhaling) {
      st.bamboe += BAMBOE.herhaling;
      st.tel.herhaling += 1;
      if (id === 'werkwoorden') st.tel.werkwoordTerug += 1;
    }
    if (v.oefen) { st.bamboe += BAMBOE.oefen; st.tel.oefen += 1; }
    if (id === 'zinnen' && v.vorm === 'komma') st.tel.komma += 1;
    bewaarStand();
  }

  // Na het bewaren van een onderdeel. Opnieuw doen levert alleen iets op als
  // het beter ging dan de vorige keer.
  function onderdeelKlaar(nr, id, r) {
    const sleutel = `${nr}:${id}`;
    if (!(sleutel in st.beste)) {
      st.bamboe += bamboeVoorOnderdeel(r);
      st.beste[sleutel] = r.goed ?? 0;
    } else if (typeof r.goed === 'number' && r.goed > st.beste[sleutel]) {
      st.bamboe += (r.goed - st.beste[sleutel]) * BAMBOE.goed;
      st.beste[sleutel] = r.goed;
    }
    bewaarStand();
  }

  // De eerste keer dat een dag klaar is: bamboe, een stap en een verrassing.
  function dagIsKlaar(nr) {
    if (st.klaarOp[nr]) return null;
    st.klaarOp[nr] = datumTekst();
    st.bamboe += BAMBOE.dag;
    let cadeau;
    const top = stappen() >= reisLengte() && !st.kast.includes(TOP_CADEAU);
    const nieuw = top ? TOP_CADEAU : CADEAUS.find((id) => !st.kast.includes(id));
    if (nieuw) {
      st.kast.push(nieuw);
      cadeau = { soort: 'spul', id: nieuw, top };
    } else {
      st.bamboe += BAMBOE.kist;
      cadeau = { soort: 'kist', bamboe: BAMBOE.kist };
    }
    st.verrassingen[nr] = cadeau;
    bewaarStand();
    return { ...cadeau, dag: Number(nr) };
  }

  function draag(id) {
    const spul = Panda.SPULLEN[id];
    if (!spul || !st.kast.includes(id)) return;
    st.aan = st.aan.includes(id)
      ? st.aan.filter((x) => x !== id)
      : st.aan.filter((x) => Panda.SPULLEN[x] && Panda.SPULLEN[x].plek !== spul.plek).concat(id);
    bewaarStand();
  }

  /* ---------- Stappen en reeks ---------- */

  function stappen() { return Object.keys(st.klaarOp).filter((nr) => Number(nr) >= MOCHI.reisVanaf).length; }

  function plekVan(stap) {
    return PLEKKEN.filter((p) => p.stap <= stap).pop();
  }

  // Dagen op rij met een hele dag klaar. Vandaag telt mee zodra het klaar is;
  // zolang het nog niet klaar is, blijft de reeks van gisteren staan.
  function reeks() {
    const gedaan = new Set(Object.values(st.klaarOp));
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    const vandaagGedaan = gedaan.has(datumTekst(d));
    if (!vandaagGedaan) d.setDate(d.getDate() - 1);
    const rust = new Set();
    let telt = 0;
    let rustDezeWeek = false;
    const dezeWeek = weekVan(new Date());
    for (let i = 0; i < 200; i++) {
      if (gedaan.has(datumTekst(d))) telt += 1;
      else {
        const w = weekVan(d);
        if (rust.has(w) || telt === 0 && i > 0) break;
        rust.add(w);
        if (w === dezeWeek) rustDezeWeek = true;
      }
      d.setDate(d.getDate() - 1);
    }
    return { dagen: telt, vandaagGedaan, rustDezeWeek: telt > 0 && rustDezeWeek };
  }

  /* ---------- Badges ---------- */

  function aantalGoedeDagen(id, minimaal) {
    return Object.values(dagen()).filter((r) => r[id] && r[id].van && r[id].goed / r[id].van >= minimaal).length;
  }

  function badgeLijst() {
    const s = stappen();
    const r = reeks().dagen;
    const t = st.tel;
    const lijst = [
      { id: 'reis10', emoji: '🥾', naam: 'Flinke wandelaar', wat: '10 stappen op de reis', nu: s, doel: 10, zin: 'Tien stappen! Mijn pootjes worden er sterk van.' },
      { id: 'reishalf', emoji: '⛺', naam: 'Halverwege', wat: `${Math.ceil(reisLengte() / 2)} stappen op de reis`, nu: s, doel: Math.ceil(reisLengte() / 2), zin: 'We zijn over de helft. Kijk eens hoe ver we al zijn gekomen!' },
      { id: 'reistop', emoji: '🏔️', naam: 'Op de Toetstop', wat: `alle ${reisLengte()} stappen tot de top`, nu: s, doel: reisLengte(), zin: 'De top! Jij bent er helemaal klaar voor.' },
      { id: 'reeks5', emoji: '🔥', naam: 'Doorzetter', wat: '5 dagen op rij', nu: r, doel: 5, zin: 'Vijf dagen op rij. Zo word je echt beter!' },
      { id: 'reeks10', emoji: '🌟', naam: 'Vuurvast', wat: '10 dagen op rij', nu: r, doel: 10, zin: 'Tien dagen op rij! Daar kan ik nog wat van leren.' },
      { id: 'reeks20', emoji: '☄️', naam: 'Onstuitbaar', wat: '20 dagen op rij', nu: r, doel: 20, zin: 'Twintig dagen op rij. Niemand houdt jou meer tegen.' },
      { id: 'komma', emoji: '✒️', naam: 'Komma-kampioen', wat: '20 kommavragen goed bij Zinnen', nu: t.komma, doel: 20, zin: 'Jij zet komma\'s precies waar ze horen.' },
      { id: 'werkwoord', emoji: '🦸', naam: 'Werkwoordwonder', wat: '5 werkwoorden goed die eerst fout gingen', nu: t.werkwoordTerug, doel: 5, zin: 'Eerst fout, nu goed: zo versla je een lastig werkwoord.' },
      { id: 'foutenjager', emoji: '🎯', naam: 'Foutenjager', wat: '15 herhalingen goed', nu: t.herhaling, doel: 15, zin: 'Je jaagt je oude fouten weg, één voor één.' },
      { id: 'tweedekans', emoji: '💪', naam: 'Tweede kans', wat: '5 oefenvragen goed na een fout', nu: t.oefen, doel: 5, zin: 'Je geeft niet op na een fout. Dat is het allerbelangrijkste.' },
      { id: 'zinnen', emoji: '📝', naam: 'Zinnenbouwer', wat: '5 keer Zinnen helemaal goed', nu: aantalGoedeDagen('zinnen', 1), doel: 5, zin: 'Punten, komma\'s en persoonsvormen: jij hebt ze onder controle.' },
      { id: 'rekenen', emoji: '🛡️', naam: 'Rekenridder', wat: '8 keer Rekenen (bijna) foutloos: 90% of meer', nu: aantalGoedeDagen('rekenen', 0.9), doel: 8, zin: 'Met jouw kladblaadje versla je elke som.' },
      { id: 'spelling', emoji: '⭐', naam: 'Spellingster', wat: '15 keer Woorden spellen helemaal goed', nu: aantalGoedeDagen('woorden', 1), doel: 15, zin: 'Geen woord dat jou nog verrast.' },
      { id: 'speurneus', emoji: '🔎', naam: 'Speurneus', wat: '15 keer Korte teksten helemaal goed', nu: aantalGoedeDagen('kort', 1), doel: 15, zin: 'Jij vindt elk antwoord, ook als het verstopt zit.' },
      { id: 'lezer', emoji: '📚', naam: 'Boekenwurm', wat: '10 keer Vragen bij de tekst helemaal goed', nu: aantalGoedeDagen('tekst', 1), doel: 10, zin: 'Jij leest niet alleen wat er staat, maar ook wat er bedoeld wordt.' },
      { id: 'bamboe7500', emoji: '🎋', naam: 'Bamboeboer', wat: '7500 bamboe verzameld', nu: st.bamboe, doel: 7500, zin: 'Zoveel bamboe! Daar kan ik een hele winter van eten.' },
      { id: 'bamboe10000', emoji: '🐼', naam: 'Bamboebos', wat: '10.000 bamboe verzameld', nu: st.bamboe, doel: 10000, zin: 'Een heel bos vol bamboe. Dank je wel!' }
    ];
    return lijst.map((b) => ({ ...b, verdiend: Boolean(st.badges[b.id]) || b.nu >= b.doel }));
  }

  // De badges die er sinds de vorige keer bij gekomen zijn (en nu bewaard).
  function nieuweBadges() {
    const nieuw = badgeLijst().filter((b) => b.verdiend && !st.badges[b.id]);
    nieuw.forEach((b) => { st.badges[b.id] = datumTekst(); });
    if (nieuw.length) bewaarStand();
    return nieuw;
  }

  /* ---------- Tekenen: de kaart van de reis ---------- */

  // Een slingerpad van vier rijen; punt(s) geeft het punt op afstand s.
  const RIJEN = 3;
  const LINKS = 60;
  const RECHTS = 940;
  const BOCHT = 60;
  const RECHT = RECHTS - LINKS;
  const HALF = Math.PI * BOCHT;
  const PADLENGTE = RIJEN * RECHT + (RIJEN - 1) * HALF;
  function punt(s) {
    s = Math.max(0, Math.min(PADLENGTE, s));
    for (let rij = 0; rij < RIJEN; rij++) {
      const y = 60 + rij * 2 * BOCHT;
      const naarRechts = rij % 2 === 0;
      if (s <= RECHT) return { x: naarRechts ? LINKS + s : RECHTS - s, y };
      s -= RECHT;
      if (rij === RIJEN - 1) break;
      if (s <= HALF) {
        const hoek = s / BOCHT;
        const cx = naarRechts ? RECHTS : LINKS;
        const richting = naarRechts ? 1 : -1;
        return { x: cx + richting * BOCHT * Math.sin(hoek), y: y + BOCHT - BOCHT * Math.cos(hoek) };
      }
      s -= HALF;
    }
    return { x: RIJEN % 2 ? RECHTS : LINKS, y: 60 + (RIJEN - 1) * 2 * BOCHT };
  }
  function padD() {
    let d = `M${LINKS} 60`;
    for (let rij = 0; rij < RIJEN; rij++) {
      const y = 60 + rij * 2 * BOCHT;
      const naarRechts = rij % 2 === 0;
      d += ` H${naarRechts ? RECHTS : LINKS}`;
      if (rij < RIJEN - 1) d += ` A${BOCHT} ${BOCHT} 0 0 ${naarRechts ? 1 : 0} ${naarRechts ? RECHTS : LINKS} ${y + 2 * BOCHT}`;
    }
    return d;
  }

  function kaartSvg() {
    const totaal = reisLengte();
    const gezet = Math.min(stappen(), totaal);
    const plek = (i) => punt((i / totaal) * PADLENGTE);
    const hoogte = 60 * 2 + (RIJEN - 1) * 2 * BOCHT;
    const stippen = Array.from({ length: totaal }, (_, k) => {
      const i = k + 1;
      const p = plek(i);
      const cls = i <= gezet ? 'is-gezet' : i === gezet + 1 ? 'is-volgende' : '';
      return `<circle class="mr-stip ${cls}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${i === totaal ? 0 : 12}"/>`;
    }).join('');
    const borden = PLEKKEN.map((pl) => {
      const p = plek(pl.stap);
      return `<text class="mr-bord" x="${p.x.toFixed(1)}" y="${(p.y - 22).toFixed(1)}">${pl.emoji}</text>`;
    }).join('');
    const top = plek(totaal);
    const m = plek(gezet);
    const mochi = Panda.svg('blij', MOCHI.coach, st.aan)
      .replace('<svg class="panda-svg"', `<svg class="mr-mochi" x="${(m.x - 42).toFixed(1)}" y="${(m.y - 78).toFixed(1)}" width="84" height="84"`);
    return `<svg class="mr-kaart-svg" viewBox="0 0 1000 ${hoogte}" role="img" aria-label="${MOCHI.coach} heeft ${gezet} van de ${totaal} stappen gezet">
      <path class="mr-pad" d="${padD()}"/>
      <path class="mr-pad-gezet" d="${padD()}" pathLength="${totaal}" stroke-dasharray="${gezet} ${totaal}"/>
      ${stippen}
      ${borden}
      <text class="mr-datum" x="${plek(0).x.toFixed(1)}" y="${(plek(0).y + 36).toFixed(1)}">14 dec</text>
      <text class="mr-datum" x="${top.x.toFixed(1)}" y="${(top.y + 52).toFixed(1)}">22 jan</text>
      <text class="mr-top" x="${top.x.toFixed(1)}" y="${(top.y + 14).toFixed(1)}">🏔️</text>
      <text class="mr-vlag" x="${(top.x + 26).toFixed(1)}" y="${(top.y - 18).toFixed(1)}">🚩</text>
      ${mochi}
    </svg>`;
  }

  function chipsHtml() {
    const r = reeks();
    return `<div class="mr-chips">
      <span class="mr-chip" title="Bamboe">🎋 <b>${st.bamboe}</b> bamboe</span>
      <span class="mr-chip ${r.dagen ? 'is-vuur' : ''}" title="Dagen op rij">🔥 <b>${r.dagen}</b> ${r.dagen === 1 ? 'dag' : 'dagen'} op rij</span>
      <span class="mr-chip" title="Badges">🏅 <b>${badgeLijst().filter((b) => b.verdiend).length}</b> badges</span>
    </div>`;
  }

  function kaartHtml() {
    const gezet = Math.min(stappen(), reisLengte());
    const over = reisLengte() - gezet;
    const plek = plekVan(gezet);
    const r = reeks();
    const reeksZin = r.vandaagGedaan
      ? 'Vandaag is al klaar. Morgen weer een stap!'
      : r.dagen ? `Maak vandaag af, dan wordt je reeks ${r.dagen + 1}.` : 'Maak vandaag af en begin een nieuwe reeks.';
    return `<section class="mr-kaart" aria-labelledby="mr-kaart-kop">
      <div class="mr-kaart-boven">
        <h2 id="mr-kaart-kop">${escapeHtml(MOCHI.coach)}'s reis naar de Toetstop</h2>
        ${chipsHtml()}
      </div>
      ${kaartSvg()}
      <p class="mr-kaart-onder">${over > 0
        ? `${escapeHtml(MOCHI.coach)} is bij <b>${escapeHtml(plek.naam)}</b> ${plek.emoji}. Nog <b>${over}</b> ${over === 1 ? 'stap' : 'stappen'} tot de top. ${reeksZin}`
        : `🏔️ ${escapeHtml(MOCHI.coach)} staat op de Toetstop! Alle ${reisLengte()} stappen zijn gezet.`}</p>
      <button type="button" class="mr-naar-kast" id="mr-naar-kast">🏅 Badges en ${escapeHtml(MOCHI.coach)}'s kast →</button>
    </section>`;
  }

  /* ---------- Tekenen: badges en de kast ---------- */

  function tekenKast(houder, opnieuw) {
    const r = reeks();
    const badges = badgeLijst();
    const verdiend = badges.filter((b) => b.verdiend).length;
    const kast = Object.keys(Panda.SPULLEN).filter((id) => st.kast.includes(id));
    const nogDicht = Object.keys(Panda.SPULLEN).length - kast.length;
    houder.innerHTML = `
      ${chipsHtml()}
      <div class="mr-kast-paspop">
        <div class="panda panda-groot" id="mr-paspop"></div>
        <div>
          <h2 class="regel-kop">${escapeHtml(MOCHI.coach)}'s kast</h2>
          <p class="mr-uitleg">Elke dag die klaar is, levert een cadeautje op. Tik iets aan om het ${escapeHtml(MOCHI.coach)} aan te doen, of nog een keer om het weer uit te doen.</p>
        </div>
      </div>
      <div class="mr-kast">
        ${kast.map((id) => { const s = Panda.SPULLEN[id]; return `
          <button type="button" class="mr-spul ${st.aan.includes(id) ? 'is-aan' : ''}" data-spul="${id}" aria-pressed="${st.aan.includes(id)}">
            <span class="mr-spul-emoji">${s.emoji}</span><span>${escapeHtml(s.naam.replace(/^(een|pluizige) /, ''))}</span>
          </button>`; }).join('')}
        ${Array.from({ length: nogDicht }, () => '<span class="mr-spul is-dicht" aria-hidden="true"><span class="mr-spul-emoji">🎁</span><span>nog dicht</span></span>').join('')}
      </div>

      <h2 class="regel-kop">Badges <small>${verdiend} van de ${badges.length}</small></h2>
      <div class="mr-badges">
        ${badges.map((b) => `
          <div class="mr-badge ${b.verdiend ? 'is-verdiend' : ''}">
            <span class="mr-badge-emoji">${b.emoji}</span>
            <b>${escapeHtml(b.naam)}</b>
            <small>${escapeHtml(b.wat)}</small>
            ${b.verdiend ? '<span class="mr-badge-klaar">✓ verdiend</span>'
              : `<span class="mr-balk" role="progressbar" aria-valuemin="0" aria-valuemax="${b.doel}" aria-valuenow="${Math.min(b.nu, b.doel)}"><span style="width:${Math.round(Math.min(1, b.nu / b.doel) * 100)}%"></span></span><small>${Math.min(b.nu, b.doel)} van ${b.doel}</small>`}
          </div>`).join('')}
      </div>

      <h2 class="regel-kop">Zo werkt het</h2>
      <ul class="mr-regels">
        <li>🎋 <b>Bamboe:</b> ${BAMBOE.goed} voor elk goed antwoord, ${BAMBOE.onderdeel} voor elk onderdeel en ${BAMBOE.dag} voor een hele dag. Een herhaling die nu goed gaat: +${BAMBOE.herhaling}. Een oefenvraag goed na een fout: +${BAMBOE.oefen}. Doe je een onderdeel opnieuw en gaat het beter? Dan krijg je het verschil erbij.</li>
        <li>🔥 <b>Reeks:</b> elke dag die je helemaal afmaakt, telt. Eén dag per week overslaan mag: dan blijft je reeks staan. ${r.rustDezeWeek ? 'Deze week heb je je rustdag al gebruikt.' : 'Deze week heb je je rustdag nog.'}</li>
        <li>🐾 <b>Stappen:</b> elke dag die klaar is, is een stap. Heb je een dag gemist? Haal hem in, dan haalt ${escapeHtml(MOCHI.coach)} de top toch.</li>
      </ul>`;
    Panda.render(houder.querySelector('#mr-paspop'), 'blij', MOCHI.coach, st.aan);
    houder.querySelectorAll('[data-spul]').forEach((k) => k.addEventListener('click', () => {
      draag(k.dataset.spul);
      tekenKast(houder, opnieuw);
      if (opnieuw) opnieuw();
    }));
  }

  /* ---------- Tekenen: na een onderdeel ---------- */

  function beloningHtml(erbij, badges) {
    if (erbij <= 0 && !badges.length) return '';
    return `<div class="mr-beloning">
      ${erbij > 0 ? `<p class="mr-erbij">+${erbij} 🎋 <span>bamboe erbij · samen ${st.bamboe}</span></p>` : ''}
      ${badges.map((b) => `<div class="mr-nieuwe-badge"><span class="mr-badge-emoji">${b.emoji}</span>
        <span><b>Nieuwe badge: ${escapeHtml(b.naam)}</b><small>${escapeHtml(b.zin)}</small></span></div>`).join('')}
    </div>`;
  }

  /* ---------- Tekenen: de verrassing na een dag ---------- */

  function tekenVerrassing(houder, cadeau, klaar) {
    const spul = cadeau.soort === 'spul' ? Panda.SPULLEN[cadeau.id] : null;
    const over = reisLengte() - Math.min(stappen(), reisLengte());
    const r = reeks();
    houder.innerHTML = `
      <p class="mr-verrassing-kop">Dag ${cadeau.dag + 1} is klaar! 🎉</p>
      <p class="mr-uitleg">${cadeau.dag < MOCHI.reisVanaf ? 'Een ingehaalde dag!' : `${escapeHtml(MOCHI.coach)} zet een stap op de reis${over ? `: nog ${over} tot de top` : ' en staat op de top'}.`} ${r.dagen > 1 ? `🔥 ${r.dagen} dagen op rij!` : ''}</p>
      <button type="button" class="mr-cadeau" id="mr-cadeau" aria-label="Maak het cadeautje open">🎁<span>Tik om het open te maken</span></button>
      <div class="mr-onthulling" id="mr-onthulling" hidden></div>`;
    houder.querySelector('#mr-cadeau').addEventListener('click', (e) => {
      feest({ bij: e.currentTarget, aantal: 36, groot: true, tekens: ['🎉', '✨', '⭐', '🎋', '🎊', '💛'] });
      e.currentTarget.hidden = true;
      const uit = houder.querySelector('#mr-onthulling');
      uit.hidden = false;
      if (spul) {
        const pas = st.aan.filter((x) => Panda.SPULLEN[x] && Panda.SPULLEN[x].plek !== spul.plek).concat(cadeau.id);
        uit.innerHTML = `
          <div class="panda panda-groot mr-pas" id="mr-pas"></div>
          <p class="mr-verrassing-kop">Je krijgt ${escapeHtml(spul.naam)}! ${spul.emoji}</p>
          ${cadeau.top ? '<p class="mr-uitleg">Een gouden medaille, omdat je de hele reis hebt gelopen. Wat ben ik trots op je!</p>' : ''}
          <div class="mr-knoppen">
            <button type="button" class="grote-knop" id="mr-aan">👕 Aandoen</button>
            <button type="button" class="grote-knop knop-grijs" id="mr-bewaar">In de kast</button>
          </div>`;
        Panda.render(uit.querySelector('#mr-pas'), 'juich', MOCHI.coach, pas);
        uit.querySelector('#mr-aan').addEventListener('click', () => { if (!st.aan.includes(cadeau.id)) draag(cadeau.id); klaar(); });
        uit.querySelector('#mr-bewaar').addEventListener('click', klaar);
      } else {
        uit.innerHTML = `
          <p class="mr-kist">🧰</p>
          <p class="mr-verrassing-kop">Een kist vol bamboe: +${cadeau.bamboe} 🎋</p>
          <p class="mr-uitleg">De kast is al helemaal vol, dus vandaag krijg je extra bamboe.</p>
          <div class="mr-knoppen"><button type="button" class="grote-knop" id="mr-bewaar">Naar de reis →</button></div>`;
        uit.querySelector('#mr-bewaar').addEventListener('click', klaar);
      }
    });
  }

  /* ---------- Feest: confetti en zwevende bamboe ---------- */

  const rustig = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Een wolkje tekens dat vanuit een element alle kanten op vliegt.
  function feest({ bij, aantal = 10, groot = false, tekens = ['🎋', '⭐', '✨'] } = {}) {
    if (rustig()) return;
    const r = bij ? bij.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 3, width: 0, height: 0 };
    const laag = document.createElement('div');
    laag.className = 'mr-feest';
    laag.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < aantal; i++) {
      const s = document.createElement('span');
      s.textContent = tekens[Math.floor(Math.random() * tekens.length)];
      const hoek = Math.random() * Math.PI * 2;
      const ver = (groot ? 140 : 60) + Math.random() * (groot ? 220 : 90);
      s.style.left = `${r.left + r.width / 2}px`;
      s.style.top = `${r.top + r.height / 2}px`;
      s.style.setProperty('--dx', `${Math.cos(hoek) * ver}px`);
      s.style.setProperty('--dy', `${Math.sin(hoek) * ver - (groot ? 60 : 30)}px`);
      s.style.setProperty('--draai', `${Math.round(Math.random() * 540 - 270)}deg`);
      s.style.fontSize = `${(groot ? 22 : 16) + Math.random() * 14}px`;
      s.style.animationDelay = `${Math.random() * 120}ms`;
      laag.appendChild(s);
    }
    document.body.appendChild(laag);
    setTimeout(() => laag.remove(), 1800);
  }

  // Een tekstje ("+1 🎋") dat even omhoog zweeft boven een element.
  function zweef(tekst, bij) {
    if (rustig() || !bij) return;
    const r = bij.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'mr-zweef';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = tekst;
    s.style.left = `${r.left + r.width / 2}px`;
    s.style.top = `${r.top}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1300);
  }

  // Een weetje of een mop van Mochi, voor onder de score.
  function weetjeHtml(w) {
    const mop = typeof w === 'object';
    return `<div class="mr-weetje">
      <span class="mr-weetje-panda">🐼</span>
      <div><b>${mop ? 'Mop van Mochi' : 'Weetje van Mochi'}</b>
        <p>${escapeHtml(mop ? w.vraag : w)}</p>
        ${mop ? `<button type="button" class="mr-mop-knop" onclick="this.hidden=true;this.nextElementSibling.hidden=false">Vertel! 🤭</button><p class="mr-mop-antwoord" hidden>${escapeHtml(w.antwoord)} 😂</p>` : ''}
      </div>
    </div>`;
  }

  return {
    feest, zweef, weetjeHtml,
    init, wis, antwoord, onderdeelKlaar, dagIsKlaar, nieuweBadges,
    bamboe: () => st.bamboe,
    // Bamboe uit Mochi's Speeltuin (speeltuin.js).
    spelBamboe: (n) => { st.bamboe += Math.max(0, Math.round(n)); bewaarStand(); },
    aan: () => (st ? st.aan.slice() : []),
    welkom: () => {
      if (!st.welkom) return false;
      st.welkom = false;
      bewaarStand();
      return true;
    },
    kaartHtml, tekenKast, beloningHtml, tekenVerrassing,
    // Voor het testen.
    _stand: () => st, _reeks: reeks, _badges: badgeLijst
  };
})();

if (typeof module !== 'undefined') { module.exports = { MochiReis }; }
