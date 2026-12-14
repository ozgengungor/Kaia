/*
 * Spellingspelonk — woorden spellen in een donkere grot (Mochi's Speeltuin).
 *
 * Mochi loopt met een lantaarn door de grot. Op de rotsen lichten woorden op.
 * Tik op de FOUTE woorden: dan spat de steen uit elkaar. Goede woorden laat je
 * met rust; die worden een edelsteen. Tik je een goed woord kapot, dan kost
 * dat een hartje. Een fout woord dat je laat ontsnappen kost geen hartje, maar
 * Mochi laat wel even zien hoe het moet.
 *
 * De woorden komen uit Woorden spellen van Mochi (dagen die al geweest zijn,
 * wat fout ging eerst). Woorden die alleen in een zin fout of goed zijn
 * (hoofdletters, 's avonds) doen niet mee.
 */
(() => {
  'use strict';
  if (typeof MochiSpeeltuin === 'undefined') return;

  const WOORDEN = 20;
  const LEVENS = 3;
  // Tempo: genoeg tijd om elk woord echt te lezen en bewust te kiezen.
  const MAX_TEGELIJK = 2;      // en de eerste woorden één voor één
  const EEN_VOOR_EEN = 6;
  const LANG = 8000;           // ms dat een woord oplicht, aan het begin …
  const KORT = 6000;           // … en aan het eind van de ronde
  const PAUZE_NA_FOUT = 1800;  // even geen nieuwe woorden na een fout
  const PLEKKEN = [];     // 3 kolommen × 3 rijen boven Mochi
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) PLEKKEN.push({ x: 4 + k * 32, y: 4 + r * 22 });
  const factor = (r) => (r >= 6 ? 3 : r >= 3 ? 2 : 1);

  function start(ctx) {
    const { veld } = ctx;
    const items = ctx.voorraad(MOCHI_SPELLING.woorden, 'woorden', (v) => (
      /^(hoofdletter|apostrof)$/.test(v.soort) || !v.fout || !v.fout.length ? null
        : { goed: v.goed, fout: v.fout.filter((f) => f && f !== v.goed && !/\s/.test(f)) }
    )).filter((x) => x.fout.length).slice(0, WOORDEN);

    veld.innerHTML = `
      <div class="sl-grot">
        <div class="sl-lint" hidden></div>
        <div class="sl-stenen"></div>
        <div class="sl-teller">💎 <b>0</b></div>
        <div class="sl-mochi"><div class="panda"></div><span class="sl-lamp">🏮</span></div>
        <p class="sl-uitleg">Tik op de <b>foute</b> woorden!<small>Goede woorden laat je staan. Neem rustig de tijd om te lezen.</small></p>
      </div>`;
    const stenen = veld.querySelector('.sl-stenen');
    const lint = veld.querySelector('.sl-lint');
    const teller = veld.querySelector('.sl-teller b');
    const mochi = veld.querySelector('.sl-mochi');
    const mochiPanda = mochi.querySelector('.panda');
    const uitleg = veld.querySelector('.sl-uitleg');
    const stemming = (s) => { mochiPanda.innerHTML = ctx.pandaSvg(s); };
    stemming('blij');

    let nr = 0;
    let bezig = 0;
    let levens = LEVENS;
    let punten = 0;
    let goed = 0;
    let gedaan = 0;
    let opRij = 0;
    let edel = 0;
    let gestopt = false;
    const vrij = new Set(PLEKKEN.map((_, i) => i));
    const fouten = [];
    let lintTijd = null;

    const tempo = () => Math.min(1, nr / WOORDEN);
    const levensduur = () => LANG - (LANG - KORT) * tempo();
    const tussen = () => 3400 - 1000 * tempo();
    let pauzeTot = 0;
    const pauze = () => { pauzeTot = Date.now() + PAUZE_NA_FOUT; };

    function toonLint(html, soort, ms = 2200) {
      lint.innerHTML = html;
      lint.className = `sl-lint ${soort}`;
      lint.hidden = false;
      clearTimeout(lintTijd);
      lintTijd = setTimeout(() => { lint.hidden = true; }, ms);
    }

    function steen() {
      if (gestopt) return;
      if (nr >= items.length) { if (!bezig) klaar(); return; }
      const max = nr < EEN_VOOR_EEN ? 1 : MAX_TEGELIJK;
      if (bezig >= max || !vrij.size || Date.now() < pauzeTot) { ctx.straks(steen, 300); return; }
      const item = items[nr];
      nr += 1;
      const isFout = Math.random() < 0.5;
      const woord = isFout ? ctx.kies(item.fout) : item.goed;
      const plekken = [...vrij];
      const plek = plekken[Math.floor(Math.random() * plekken.length)];
      vrij.delete(plek);
      bezig += 1;
      const duur = levensduur();
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'sl-steen';
      el.style.left = `${PLEKKEN[plek].x}%`;
      el.style.top = `${PLEKKEN[plek].y}%`;
      el.style.setProperty('--duur', `${duur}ms`);
      el.textContent = woord;
      stenen.appendChild(el);
      let weg = false;

      const opruimen = (na) => {
        weg = true;
        bezig -= 1;
        ctx.straks(() => { el.remove(); vrij.add(plek); }, na);
        if (nr >= items.length && !bezig) ctx.straks(klaar, na + 200);
      };

      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (weg || gestopt) return;
        gedaan += 1;
        if (isFout) {
          goed += 1;
          opRij += 1;
          const erbij = 10 * factor(opRij);
          punten += erbij;
          ctx.score(punten);
          el.classList.add('is-kapot');
          ctx.zweef(`+${erbij}`, el);
          ctx.feest({ bij: el, aantal: 8, tekens: ['💥', '🪨', '✨'] });
          toonLint(`<s>${ctx.escapeHtml(woord)}</s> → <b>${ctx.escapeHtml(item.goed)}</b>`, 'is-goed');
          stemming('juich');
          if (opRij === 3 || opRij === 6 || opRij === 10) toonLint(`🔥 ${opRij} op rij! ×${factor(opRij)}`, 'is-combo');
          opruimen(500);
        } else {
          levens -= 1;
          opRij = 0;
          ctx.levens(levens);
          el.classList.add('is-oeps');
          toonLint(`<b>${ctx.escapeHtml(woord)}</b> was goed! Laat goede woorden staan.`, 'is-fout', 3200);
          pauze();
          fouten.push({ vraag: 'Dit was goed gespeld', goed: woord });
          stemming('troost');
          opruimen(900);
          if (levens <= 0) ctx.straks(klaar, 1000);
        }
      });

      ctx.straks(() => {
        if (weg) return;
        gedaan += 1;
        if (isFout) {
          opRij = 0;
          el.classList.add('is-ontsnapt');
          toonLint(`Ontsnapt: <s>${ctx.escapeHtml(woord)}</s> → <b>${ctx.escapeHtml(item.goed)}</b>`, 'is-fout', 3200);
          pauze();
          fouten.push({ vraag: woord, goed: item.goed });
          stemming('denk');
        } else {
          goed += 1;
          edel += 1;
          punten += 3;
          ctx.score(punten);
          teller.textContent = edel;
          el.classList.add('is-edel');
          el.textContent = '💎';
        }
        opruimen(600);
      }, duur);

      ctx.straks(steen, tussen());
    }

    function klaar() {
      if (gestopt) return;
      gestopt = true;
      clearTimeout(lintTijd);
      ctx.klaar({
        score: punten, goed, totaal: gedaan,
        kop: levens <= 0 ? 'De lantaarn is op!' : !fouten.length ? 'Geen enkele fout! 🏆' : null,
        fouten
      });
    }

    if (!items.length) { uitleg.textContent = 'Er zijn nog geen woorden.'; ctx.straks(klaar, 1500); return; }
    ctx.straks(() => { uitleg.hidden = true; steen(); }, 3000);
    return () => clearTimeout(lintTijd);
  }

  MochiSpeeltuin.registreer({
    id: 'spelonk', titel: 'Spellingspelonk', emoji: '🔦', vak: 'Woorden spellen',
    uitleg: 'Tik de fout gespelde woorden kapot. Goede woorden worden edelstenen.',
    levens: LEVENS, start
  });
})();
