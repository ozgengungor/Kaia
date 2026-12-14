/*
 * Getallenlijn-glijbaan — getallen, kommagetallen, breuken en procenten op
 * een getallenlijn (Mochi's Speeltuin).
 *
 * Mochi glijdt op een slee heen en weer over een getallenlijn. Bovenaan staat
 * waar hij moet stoppen (3,75 · ¾ · 60% · 2750). Tik op het scherm (of druk op
 * de spatiebalk) om Mochi te laten stoppen. Hoe dichterbij, hoe meer punten.
 * Daarna zie je met een vlaggetje waar het getal echt ligt.
 *
 * Tien opdrachten per ronde. In het begin staan er streepjes op de lijn om te
 * helpen, later alleen het begin, het eind en soms het midden.
 */
(() => {
  'use strict';
  if (typeof MochiSpeeltuin === 'undefined') return;

  const OPDRACHTEN = 10;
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
        <button type="button" class="grote-knop gl-stop">✋ Stop!</button>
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
    const stemming = (s) => { mochiPanda.innerHTML = ctx.pandaSvg(s); };
    stemming('blij');

    let nr = 0;
    let o = null;
    let pos = 0;          // 0 … 1 over de lijn
    let richting = 1;
    let glijdt = false;
    let duur = 3.4;
    let punten = 0;
    let goed = 0;
    const fouten = [];

    // Waar op het scherm een deel (0 … 1) van de lijn ligt, in px binnen de heuvel.
    function xVan(deel) {
      const l = lijn.offsetLeft;
      return l + deel * lijn.offsetWidth;
    }
    function zetMochi() { mochi.style.left = `${xVan(pos)}px`; }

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

    function volgende() {
      if (nr >= OPDRACHTEN) { klaar(); return; }
      o = maakOpdracht(ctx, nr);
      nr += 1;
      duur = Math.max(2.3, 3.6 - nr * 0.13);
      opdrachtEl.innerHTML = `Stop Mochi bij <b>${escapeHtml(o.tekst)}</b>`;
      uitslagEl.textContent = '';
      uitslagEl.className = 'gl-uitslag';
      vlag.hidden = true;
      tekenLijn();
      pos = 0;
      richting = 1;
      zetMochi();
      stemming('blij');
      stopKnop.disabled = false;
      glijdt = true;
    }

    function stop() {
      if (!glijdt) return;
      glijdt = false;
      stopKnop.disabled = true;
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
      ctx.straks(volgende, erbij ? 1700 : 2400);
    }

    function klaar() {
      glijdt = false;
      ctx.klaar({
        score: punten, goed, totaal: OPDRACHTEN,
        kop: goed === OPDRACHTEN ? 'Alles raak! 🏆' : punten >= 200 ? 'Wat een glijder!' : null,
        fouten
      });
    }

    ctx.luister(heuvel, 'pointerdown', (e) => { if (glijdt) { e.preventDefault(); stop(); } });
    ctx.luister(document, 'keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop(); } });

    ctx.elkeFrame((dt) => {
      if (!glijdt) return;
      pos += richting * (dt / duur);
      if (pos >= 1) { pos = 1; richting = -1; }
      if (pos <= 0) { pos = 0; richting = 1; }
      mochi.classList.toggle('is-terug', richting < 0);
      zetMochi();
    });

    opdrachtEl.textContent = 'Tik als Mochi op de goede plek is!';
    ctx.straks(volgende, 1500);
  }

  MochiSpeeltuin.registreer({
    id: 'glijbaan', titel: 'Getallenlijn-glijbaan', emoji: '🛷', vak: 'Getallen, breuken en procenten',
    uitleg: 'Mochi glijdt over de getallenlijn. Tik op het goede moment: stop precies bij het getal!',
    start
  });
})();
