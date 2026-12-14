/*
 * Getallenlijn-glijbaan — getallen, kommagetallen, breuken en procenten op
 * een getallenlijn (Mochi's Speeltuin).
 *
 * Bovenaan staat waar Mochi moet stoppen (3,75 · ¾ · 60% · 2750). Eerst is er
 * even tijd om de lijn te bekijken; dan glijdt Mochi rustig heen en weer. Tik
 * op het scherm (of de spatiebalk) om te stoppen, schuif zo nodig bij met
 * ◀ ▶ (of de pijltjes) en bevestig met "✓ Hier!". Het gaat dus om schatten,
 * niet om snel reageren. Hoe dichterbij, hoe meer punten; daarna wijst een
 * markering aan waar het getal echt ligt.
 *
 * Tien opdrachten per ronde. In het begin staan er streepjes op de lijn om te
 * helpen, later alleen het begin, het eind en soms het midden.
 */
(() => {
  'use strict';
  if (typeof MochiSpeeltuin === 'undefined') return;

  const OPDRACHTEN = 10;
  const LEESTIJD = 2200;   // ms om de opdracht te lezen voordat Mochi gaat glijden
  const TRAAG = 6.5;       // seconden om de hele lijn over te glijden
  const SNEL = 4.8;        // de snelste keer (bij de laatste opdrachten)
  const DUW = 0.005;       // één tik op ◀ of ▶ schuift een half procent van de lijn
  const BREUKEN = [
    ['¼', 1 / 4], ['½', 1 / 2], ['¾', 3 / 4], ['⅕', 1 / 5], ['⅖', 2 / 5], ['⅗', 3 / 5], ['⅘', 4 / 5],
    ['⅓', 1 / 3], ['⅔', 2 / 3], ['⅛', 1 / 8], ['⅜', 3 / 8], ['⅝', 5 / 8], ['⅞', 7 / 8]
  ];

  function maakOpdracht(ctx, i) {
    const g = ctx.getal;
    const nl = ctx.nl;
    const r = (n) => Math.round(n * 1000) / 1000;
    const niveaus = [
      [
        () => ({ van: 0, tot: 100, doel: g(4, 96), stap: 10 }),
        () => { const d = g(1, 19) * 50; return { van: 0, tot: 1000, doel: d, stap: 100 }; },
        () => { const d = g(1, 19) / 2; return { van: 0, tot: 10, doel: d, stap: 1 }; }
      ],
      [
        () => { const d = ctx.kies([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 0.25, 0.75]); return { van: 0, tot: 1, doel: d, stap: 0.1 }; },
        () => { const [t, d] = ctx.kies(BREUKEN.slice(0, 9)); return { van: 0, tot: 1, doel: d, tekst: t, midden: true }; },
        () => { const d = g(1, 19) * 5; return { van: 0, tot: 100, doel: d, tekst: `${d}%`, stap: 10, procent: true }; },
        () => { const d = g(11, 89); return { van: 0, tot: 100, doel: d, midden: true }; }
      ],
      [
        () => { const d = 2000 + g(1, 39) * 25; return { van: 2000, tot: 3000, doel: d, midden: true }; },
        () => { const [t, d] = ctx.kies([['1½', 1.5], ['1¼', 1.25], ['¾', 0.75], ['1¾', 1.75], ['¼', 0.25]]); return { van: 0, tot: 2, doel: d, tekst: t, stap: 1 }; },
        () => { const d = g(11, 99) / 10; return { van: 0, tot: 10, doel: d, midden: true }; },
        () => { const d = r(g(1, 19) * 0.05); return { van: 0, tot: 1, doel: d, midden: true }; },
        () => { const [t, d] = ctx.kies(BREUKEN); return { van: 0, tot: 1, doel: d, tekst: t }; },
        () => { const d = g(1, 9) * 10 + 5; return { van: 0, tot: 100, doel: d, tekst: `${d}%`, procent: true }; },
        () => { const d = g(2, 38) * 25 + 10000; return { van: 10000, tot: 11000, doel: d, midden: true }; }
      ]
    ];
    const niveau = i < 3 ? 0 : i < 6 ? 1 : 2;
    const o = ctx.kies(niveaus[niveau])();
    const fmt = (n) => (o.procent ? `${nl(n)}%` : nl(n));
    return { ...o, tekst: o.tekst || nl(o.doel), fmt };
  }

  function start(ctx) {
    const { veld, escapeHtml } = ctx;
    veld.innerHTML = `
      <div class="gl-heuvel">
        <div class="gl-bord" aria-live="polite"><p class="gl-opdracht">Klaar?</p><p class="gl-uitslag"></p></div>
        <div class="gl-lijn"><div class="gl-streepjes"></div></div>
        <div class="gl-vlag" hidden><span class="gl-vlag-teken">▲</span><b></b></div>
        <div class="gl-mochi"><div class="panda"></div><span class="gl-slee">🛷</span></div>
        <div class="gl-onder">
          <button type="button" class="grote-knop gl-stop">✋ Stop!</button>
          <div class="gl-stuur" hidden>
            <button type="button" class="gl-duw" data-duw="-1" aria-label="Een stukje naar links">◀</button>
            <button type="button" class="grote-knop gl-hier">✓ Hier!</button>
            <button type="button" class="gl-duw" data-duw="1" aria-label="Een stukje naar rechts">▶</button>
          </div>
        </div>
      </div>`;
    const heuvel = veld.querySelector('.gl-heuvel');
    const lijn = veld.querySelector('.gl-lijn');
    const streepjes = veld.querySelector('.gl-streepjes');
    const opdrachtEl = veld.querySelector('.gl-opdracht');
    const uitslagEl = veld.querySelector('.gl-uitslag');
    const vlag = veld.querySelector('.gl-vlag');
    const mochi = veld.querySelector('.gl-mochi');
    const mochiPanda = mochi.querySelector('.panda');
    const stopKnop = veld.querySelector('.gl-stop');
    const stuur = veld.querySelector('.gl-stuur');
    const hierKnop = veld.querySelector('.gl-hier');
    const stemming = (s) => { mochiPanda.innerHTML = ctx.pandaSvg(s); };
    stemming('blij');

    let nr = 0;
    let o = null;
    let pos = 0;          // 0 … 1 over de lijn
    let richting = 1;
    let fase = 'wacht';   // 'lezen' | 'glijdt' | 'bijstellen' | 'wacht'
    let duur = TRAAG;
    let punten = 0;
    let goed = 0;
    let duwTimer = null;
    const fouten = [];

    // Waar op het scherm een deel (0 … 1) van de lijn ligt, in px binnen de heuvel.
    function xVan(deel) {
      const l = lijn.offsetLeft;
      return l + deel * lijn.offsetWidth;
    }
    function zetMochi() { mochi.style.left = `${xVan(pos)}px`; }

    function zetFase(f) {
      fase = f;
      stopKnop.hidden = f === 'bijstellen';
      stopKnop.disabled = f !== 'glijdt';
      stuur.hidden = f !== 'bijstellen';
      heuvel.classList.toggle('is-glijdt', f === 'glijdt');
    }

    function tekenLijn() {
      const merk = [];
      const label = (w, t) => merk.push(`<span class="gl-merk is-groot" style="left:${((w - o.van) / (o.tot - o.van)) * 100}%"><i></i><b>${escapeHtml(t)}</b></span>`);
      const streep = (w) => merk.push(`<span class="gl-merk" style="left:${((w - o.van) / (o.tot - o.van)) * 100}%"><i></i></span>`);
      label(o.van, o.fmt(o.van));
      label(o.tot, o.fmt(o.tot));
      if (o.stap) {
        for (let w = o.van + o.stap; w < o.tot - o.stap / 2; w += o.stap) {
          const ww = Math.round(w * 1000) / 1000;
          if (o.stap === 1 && o.tot === 2) label(ww, o.fmt(ww)); else streep(ww);
        }
      }
      if (o.midden) streep((o.van + o.tot) / 2);
      streepjes.innerHTML = merk.join('');
    }

    // Eerst rustig de opdracht lezen en de lijn bekijken; dan pas glijden.
    function volgende() {
      if (nr >= OPDRACHTEN) { klaar(); return; }
      o = maakOpdracht(ctx, nr);
      nr += 1;
      duur = Math.max(SNEL, TRAAG - nr * 0.15);
      opdrachtEl.innerHTML = `Stop Mochi bij <b>${escapeHtml(o.tekst)}</b>`;
      uitslagEl.textContent = 'Kijk goed naar de lijn: waar ligt het ongeveer?';
      uitslagEl.className = 'gl-uitslag is-tip';
      vlag.hidden = true;
      tekenLijn();
      pos = 0;
      richting = 1;
      zetMochi();
      stemming('denk');
      zetFase('lezen');
      ctx.straks(() => {
        uitslagEl.textContent = '';
        stemming('blij');
        zetFase('glijdt');
      }, LEESTIJD);
    }

    // Stoppen: Mochi remt, en daarna mag je nog bijschuiven.
    function stop() {
      if (fase !== 'glijdt') return;
      zetFase('bijstellen');
      mochi.classList.remove('is-rem'); void mochi.offsetWidth; mochi.classList.add('is-rem');
      uitslagEl.textContent = 'Nog een stukje schuiven? Tik dan op ✓ Hier!';
      uitslagEl.className = 'gl-uitslag is-tip';
    }

    function duw(r) {
      if (fase !== 'bijstellen') return;
      pos = Math.min(1, Math.max(0, pos + r * DUW));
      mochi.classList.toggle('is-terug', r < 0);
      zetMochi();
    }

    function bevestig() {
      if (fase !== 'bijstellen') return;
      zetFase('wacht');
      clearInterval(duwTimer);
      const doelDeel = (o.doel - o.van) / (o.tot - o.van);
      const af = Math.abs(pos - doelDeel);
      const [erbij, tekst, klasse] = af <= 0.015 ? [30, 'Precies! 🎯', 'is-top']
        : af <= 0.04 ? [20, 'Heel dichtbij! ⭐', 'is-goed']
          : af <= 0.08 ? [10, 'Bijna!', 'is-bijna']
            : [0, 'Kijk, hier ligt het.', 'is-mis'];
      punten += erbij;
      if (af <= 0.04) goed += 1;
      else {
        // Waar Mochi stopte, afgerond op een getal dat bij de lijn past.
        const stap = (o.tot - o.van) / 100;
        const rond = Math.pow(10, Math.floor(Math.log10(stap)));
        const gestopt = Math.round((o.van + pos * (o.tot - o.van)) / rond) * rond;
        fouten.push({ vraag: `${o.tekst} (lijn van ${o.fmt(o.van)} tot ${o.fmt(o.tot)})`, goed: `jij stopte bij ongeveer ${o.fmt(Math.round(gestopt * 1000) / 1000)}` });
      }
      ctx.score(punten);
      vlag.hidden = false;
      vlag.style.left = `${xVan(doelDeel)}px`;
      vlag.querySelector('b').textContent = o.tekst;
      uitslagEl.textContent = erbij ? `${tekst} +${erbij}` : tekst;
      uitslagEl.className = `gl-uitslag ${klasse}`;
      stemming(erbij >= 20 ? 'juich' : erbij ? 'blij' : 'denk');
      if (erbij >= 20) ctx.feest({ bij: mochi, aantal: erbij === 30 ? 20 : 10, tekens: ['⭐', '❄️', '✨', '🎯'] });
      if (erbij) ctx.zweef(`+${erbij}`, mochi);
      ctx.straks(volgende, erbij ? 2200 : 3200);
    }

    function klaar() {
      zetFase('wacht');
      ctx.klaar({
        score: punten, goed, totaal: OPDRACHTEN,
        kop: goed === OPDRACHTEN ? 'Alles raak! 🏆' : punten >= 200 ? 'Wat een glijder!' : null,
        fouten
      });
    }

    // Tikken (ergens op het veld) stopt Mochi. Bijschuiven met ◀ ▶ (ingedrukt
    // houden schuift door), bevestigen met ✓ Hier!
    ctx.luister(heuvel, 'pointerdown', (e) => {
      if (fase === 'glijdt') { e.preventDefault(); stop(); }
    });
    veld.querySelectorAll('.gl-duw').forEach((k) => {
      const r = Number(k.dataset.duw);
      const los = () => clearInterval(duwTimer);
      k.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        duw(r);
        clearInterval(duwTimer);
        duwTimer = setInterval(() => duw(r), 110);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => k.addEventListener(t, los));
    });
    hierKnop.addEventListener('click', bevestig);
    ctx.luister(document, 'keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); duw(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); duw(1); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (fase === 'glijdt') stop(); else bevestig(); }
    });

    ctx.elkeFrame((dt) => {
      if (fase !== 'glijdt') return;
      pos += richting * (dt / duur);
      if (pos >= 1) { pos = 1; richting = -1; }
      if (pos <= 0) { pos = 0; richting = 1; }
      mochi.classList.toggle('is-terug', richting < 0);
      zetMochi();
    });

    zetFase('wacht');
    opdrachtEl.textContent = 'Stop Mochi op de goede plek. Daarna mag je nog bijschuiven!';
    ctx.straks(volgende, 2200);
    return () => clearInterval(duwTimer);
  }

  MochiSpeeltuin.registreer({
    id: 'glijbaan', titel: 'Getallenlijn-glijbaan', emoji: '🛷', vak: 'Getallen, breuken en procenten',
    uitleg: 'Stop Mochi op de getallenlijn bij het goede getal. Daarna mag je nog bijschuiven.',
    start
  });
})();
