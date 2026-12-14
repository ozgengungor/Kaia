/*
 * Mochi's Bamboebaan — werkwoordspelling als rennerspel (Mochi's Speeltuin).
 *
 * Mochi rent over een bamboepad. Boven staat een zin met een gat; er komen
 * poorten aan met links en rechts een vorm (wordt / word). Ga op tijd naar de
 * goede kant: tik links of rechts, veeg, of gebruik de pijltjestoetsen. Elke
 * poort komt wat sneller. Drie keer de verkeerde poort en de ronde is voorbij.
 *
 * De zinnen komen uit de werkwoorden van Mochi (alleen dagen die al geweest
 * zijn, wat fout ging eerst). De foute vorm maakt WerkwoordVarianten
 * (werkwoordspel.js).
 */
(() => {
  'use strict';
  if (typeof MochiSpeeltuin === 'undefined') return;

  const POORTEN = 15;
  const LEVENS = 3;
  const TRAAG = 8;      // seconden voor de eerste poort
  const SNEL = 3.6;     // de snelste poort
  const VERSNEL = 0.32;

  const hoofdletter = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const factor = (r) => (r >= 6 ? 3 : r >= 3 ? 2 : 1);

  function zinnen(ctx) {
    return ctx.voorraad(MOCHI_SPELLING.werkwoorden, 'werkwoorden', (v) => {
      if (typeof WerkwoordVarianten === 'undefined' || !/___/.test(v.zin)) return null;
      const fout = WerkwoordVarianten.maak(v.goed, v.soort, v.cue);
      if (!fout) return null;
      const begin = v.zin.startsWith('___');
      const vorm = (w) => (begin ? hoofdletter(w) : w);
      return { zin: v.zin, cue: v.cue, goed: vorm([].concat(v.goed)[0]), fout: fout.map(vorm) };
    }).slice(0, POORTEN);
  }

  function start(ctx) {
    const { veld, escapeHtml } = ctx;
    const rij = zinnen(ctx);
    veld.innerHTML = `
      <div class="bb-bord" aria-live="polite"><p class="bb-zin"></p></div>
      <div class="bb-baan" id="bb-baan">
        <div class="bb-bos"></div>
        <div class="bb-pad"></div>
        <div class="bb-poort" hidden><span class="bb-vak bb-vak-l"></span><span class="bb-vak bb-vak-r"></span></div>
        <div class="bb-mochi is-links"><div class="panda"></div></div>
        <div class="bb-combo" hidden></div>
        <button type="button" class="bb-knop bb-knop-l" aria-label="Naar links">◀</button>
        <button type="button" class="bb-knop bb-knop-r" aria-label="Naar rechts">▶</button>
      </div>`;
    const baan = veld.querySelector('.bb-baan');
    const bos = veld.querySelector('.bb-bos');
    const poort = veld.querySelector('.bb-poort');
    const vakL = veld.querySelector('.bb-vak-l');
    const vakR = veld.querySelector('.bb-vak-r');
    const mochi = veld.querySelector('.bb-mochi');
    const mochiPanda = mochi.querySelector('.panda');
    const zinEl = veld.querySelector('.bb-zin');
    const comboEl = veld.querySelector('.bb-combo');

    let kant = 0;         // 0 links, 1 rechts
    let nr = -1;
    let z = null;
    let goedeKant = 0;
    let p = 0;            // 0 = poort bovenaan, 1 = bij Mochi
    let duur = TRAAG;
    let rent = false;
    let levens = LEVENS;
    let punten = 0;
    let goed = 0;
    let opRij = 0;
    let scroll = 0;
    const fouten = [];

    const stemming = (s) => { mochiPanda.innerHTML = ctx.pandaSvg(s); };
    stemming('blij');

    function naar(k) {
      kant = k;
      mochi.classList.toggle('is-links', k === 0);
      mochi.classList.toggle('is-rechts', k === 1);
    }

    function zinHtml(item, ingevuld, klasse) {
      const [voor, na] = item.zin.split('___');
      const gat = ingevuld ? `<b class="bb-gat ${klasse}">${escapeHtml(ingevuld)}</b>` : '<span class="bb-gat">…</span>';
      return `${escapeHtml(voor)}${gat}${escapeHtml(na || '')} <span class="bb-cue">(${escapeHtml(item.cue)})</span>`;
    }

    function volgende() {
      nr += 1;
      if (nr >= rij.length || levens <= 0) { klaar(); return; }
      z = rij[nr];
      goedeKant = Math.random() < 0.5 ? 0 : 1;
      const fout = ctx.kies(z.fout);
      vakL.textContent = goedeKant === 0 ? z.goed : fout;
      vakR.textContent = goedeKant === 1 ? z.goed : fout;
      vakL.className = 'bb-vak bb-vak-l';
      vakR.className = 'bb-vak bb-vak-r';
      zinEl.innerHTML = zinHtml(z);
      duur = Math.max(SNEL, TRAAG - nr * VERSNEL);
      p = 0;
      poort.hidden = false;
      zet();
      rent = true;
      stemming('blij');
    }

    function zet() {
      const h = baan.clientHeight;
      const doel = h - 150;               // de poort stopt net boven Mochi
      const y = -40 + p * (doel + 40);
      const schaal = 0.55 + 0.45 * p;
      poort.style.transform = `translate(-50%, ${y}px) scale(${schaal})`;
    }

    function aan() {
      rent = false;
      const isGoed = kant === goedeKant;
      const vak = kant === 0 ? vakL : vakR;
      const ander = kant === 0 ? vakR : vakL;
      if (isGoed) {
        goed += 1;
        opRij += 1;
        const erbij = 10 * factor(opRij);
        punten += erbij;
        ctx.score(punten);
        vak.classList.add('is-goed');
        zinEl.innerHTML = zinHtml(z, z.goed, 'is-goed');
        stemming('juich');
        ctx.zweef(`+${erbij}`, mochi);
        if (opRij === 3 || opRij === 6 || opRij % 5 === 0) {
          comboEl.hidden = false;
          comboEl.textContent = `🔥 ${opRij} op rij! ×${factor(opRij)}`;
          comboEl.classList.remove('is-pop'); void comboEl.offsetWidth; comboEl.classList.add('is-pop');
          ctx.feest({ bij: mochi, aantal: 14, tekens: ['🎋', '🔥', '⭐'] });
        }
        ctx.straks(() => { poort.hidden = true; volgende(); }, 650);
      } else {
        levens -= 1;
        opRij = 0;
        comboEl.hidden = true;
        ctx.levens(levens);
        vak.classList.add('is-fout');
        ander.classList.add('is-juist');
        zinEl.innerHTML = zinHtml(z, z.goed, 'is-juist');
        fouten.push({ vraag: `${z.zin.replace('___', '…')} (${z.cue})`, goed: z.goed });
        mochi.classList.remove('is-struikel'); void mochi.offsetWidth; mochi.classList.add('is-struikel');
        stemming('troost');
        ctx.straks(() => { poort.hidden = true; volgende(); }, 2300);
      }
    }

    function klaar() {
      rent = false;
      ctx.klaar({
        score: punten, goed, totaal: Math.min(rij.length, nr),
        kop: levens <= 0 ? 'Oeps, Mochi is moe!' : goed === rij.length ? 'Alle poorten goed! 🏆' : null,
        fouten
      });
    }

    // Besturen: tikken op een helft, vegen, knoppen en pijltjes.
    let veegX = null;
    ctx.luister(baan, 'pointerdown', (e) => {
      veegX = e.clientX;
      if (e.target.closest('.bb-knop')) return;
      const r = baan.getBoundingClientRect();
      naar(e.clientX - r.left < r.width / 2 ? 0 : 1);
    });
    ctx.luister(baan, 'pointerup', (e) => {
      if (veegX !== null && Math.abs(e.clientX - veegX) > 30) naar(e.clientX > veegX ? 1 : 0);
      veegX = null;
    });
    veld.querySelector('.bb-knop-l').addEventListener('click', () => naar(0));
    veld.querySelector('.bb-knop-r').addEventListener('click', () => naar(1));
    ctx.luister(document, 'keydown', (e) => {
      if (e.key === 'ArrowLeft') { naar(0); e.preventDefault(); }
      if (e.key === 'ArrowRight') { naar(1); e.preventDefault(); }
    });

    ctx.elkeFrame((dt) => {
      // Het bos schuift mee: sneller als de poorten sneller gaan.
      scroll = (scroll + dt * (90 + (TRAAG - duur) * 30)) % 2000;
      bos.style.backgroundPositionY = `${scroll}px`;
      if (!rent) return;
      p = Math.min(1, p + dt / duur);
      zet();
      if (p >= 1) aan();
    });

    if (!rij.length) { zinEl.textContent = 'Er zijn nog geen zinnen.'; ctx.straks(klaar, 1500); return; }
    naar(0);
    zinEl.innerHTML = '<b>Klaar?</b> Ga naar de poort met het goede werkwoord!';
    ctx.straks(volgende, 1400);
  }

  MochiSpeeltuin.registreer({
    id: 'bamboebaan', titel: "Mochi's Bamboebaan", emoji: '🏃', vak: 'Werkwoorden',
    uitleg: 'Ren door de poort met het goede werkwoord: wordt of word, -de of -te?',
    levens: LEVENS, start
  });
})();
