/*
 * Mochi's Stripverhaal — begrijpend lezen en signaalwoorden (Mochi's Speeltuin).
 *
 * Een verhaaltje van vier plaatjes is door elkaar geraakt. Stap 1: tik de
 * plaatjes in de goede volgorde. Stap 2: in twee plaatjes ontbreekt een
 * signaalwoord (maar, daarom, omdat, toen …): kies het goede. Dan speelt de
 * strip zich af. Drie verhaaltjes per ronde.
 *
 * De verhaaltjes staan in spel-strips.js (MOCHI_STRIPS).
 */
(() => {
  'use strict';
  if (typeof MochiSpeeltuin === 'undefined') return;

  const PER_RONDE = 3;
  const RECENT = 'lezen-met-kaia:mochi-strips-recent:v1';

  function kiesVerhalen(ctx) {
    const { laad, bewaar } = window.KaiaApp;
    const recent = laad(RECENT, null) || [];
    const alle = MOCHI_STRIPS.map((s, i) => ({ ...s, i }));
    const nieuw = ctx.schud(alle.filter((s) => !recent.includes(s.i)));
    const gekozen = [...nieuw, ...ctx.schud(alle.filter((s) => recent.includes(s.i)))].slice(0, PER_RONDE);
    bewaar(RECENT, [...recent, ...gekozen.map((s) => s.i)].slice(-18));
    return gekozen;
  }

  function start(ctx) {
    const { veld, escapeHtml } = ctx;
    const verhalen = typeof MOCHI_STRIPS !== 'undefined' ? kiesVerhalen(ctx) : [];
    veld.innerHTML = `
      <div class="st-kop">
        <div class="panda panda-klein st-panda"></div>
        <div class="bubbel bubbel-links st-bubbel"><p class="st-praat"></p></div>
      </div>
      <p class="st-titel"></p>
      <div class="st-strook"></div>
      <div class="st-stapel"></div>
      <div class="st-keuzes" hidden></div>
      <div class="st-uitleg" hidden></div>
      <div class="st-knoppen"><button type="button" class="grote-knop st-knop" hidden></button></div>`;
    const pandaEl = veld.querySelector('.st-panda');
    const praat = veld.querySelector('.st-praat');
    const titelEl = veld.querySelector('.st-titel');
    const strook = veld.querySelector('.st-strook');
    const stapel = veld.querySelector('.st-stapel');
    const keuzes = veld.querySelector('.st-keuzes');
    const uitleg = veld.querySelector('.st-uitleg');
    const knop = veld.querySelector('.st-knop');
    const stemming = (s) => { pandaEl.innerHTML = ctx.pandaSvg(s); };
    const zeg = (t) => { praat.textContent = t; };

    let vnr = -1;
    let v = null;
    let vakken = [];       // per plek in de strip: paneel-index of null
    let vast = [];         // per plek: al goed?
    let poging = 0;
    let fase = 'volgorde';
    let gaten = [];
    let gnr = 0;
    let foutBijGat = false;
    let punten = 0;
    let goed = 0;
    let knopActie = null;
    const fouten = [];

    knop.addEventListener('click', () => { if (knopActie) knopActie(); });
    const zetKnop = (tekst, actie) => {
      knop.hidden = !tekst;
      knop.textContent = tekst || '';
      knop.disabled = false;
      knopActie = actie;
    };

    function tekst(p, ingevuld) {
      if (!p.gat) return escapeHtml(p.tekst);
      const [voor, na] = p.tekst.split('___');
      return `${escapeHtml(voor)}${ingevuld ? `<b class="st-woord">${escapeHtml(ingevuld)}</b>` : '<span class="st-gat">……</span>'}${escapeHtml(na || '')}`;
    }
    const kaart = (i, ingevuld) => `<span class="st-beeld">${v.panelen[i].beeld}</span><span class="st-tekst">${tekst(v.panelen[i], ingevuld)}</span>`;

    function volgendVerhaal() {
      vnr += 1;
      if (vnr >= verhalen.length) { klaar(); return; }
      v = verhalen[vnr];
      vakken = [null, null, null, null];
      vast = [false, false, false, false];
      poging = 0;
      fase = 'volgorde';
      gaten = v.panelen.map((p, i) => (p.gat ? i : -1)).filter((i) => i >= 0);
      gnr = 0;
      titelEl.textContent = `Verhaal ${vnr + 1} van ${verhalen.length}: ${v.titel}`;
      keuzes.hidden = true;
      uitleg.hidden = true;
      strook.classList.remove('is-speelt');
      stemming('denk');
      zeg('De plaatjes zijn door elkaar gevallen! Tik ze in de goede volgorde. Let op woorden als eerst, toen en daarna.');
      tekenVolgorde();
      zetKnop('Kijk na', kijkVolgordeNa);
      knop.disabled = true;
    }

    function tekenVolgorde() {
      const inStrip = new Set(vakken.filter((x) => x !== null));
      strook.innerHTML = vakken.map((p, plek) => (p === null
        ? `<button type="button" class="st-vak is-leeg" data-plek="${plek}"><span class="st-nr">${plek + 1}</span></button>`
        : `<button type="button" class="st-vak ${vast[plek] ? 'is-vast' : ''}" data-plek="${plek}"><span class="st-nr">${plek + 1}</span>${kaart(p)}</button>`)).join('');
      const volgorde = v.volgorde || (v.volgorde = ctx.schud([0, 1, 2, 3]));
      stapel.innerHTML = volgorde.filter((i) => !inStrip.has(i))
        .map((i) => `<button type="button" class="st-kaart" data-paneel="${i}">${kaart(i)}</button>`).join('');
      stapel.hidden = !stapel.innerHTML;
      strook.querySelectorAll('.st-vak').forEach((b) => b.addEventListener('click', () => {
        const plek = Number(b.dataset.plek);
        if (fase !== 'volgorde' || vakken[plek] === null || vast[plek]) return;
        vakken[plek] = null;
        tekenVolgorde();
      }));
      stapel.querySelectorAll('.st-kaart').forEach((b) => b.addEventListener('click', () => {
        if (fase !== 'volgorde') return;
        const plek = vakken.indexOf(null);
        if (plek < 0) return;
        vakken[plek] = Number(b.dataset.paneel);
        tekenVolgorde();
      }));
      knop.disabled = vakken.includes(null);
    }

    function kijkVolgordeNa() {
      if (vakken.includes(null)) return;
      poging += 1;
      const mis = vakken.map((p, plek) => p !== plek);
      if (!mis.some(Boolean)) {
        const erbij = poging === 1 ? 20 : poging === 2 ? 12 : 6;
        punten += erbij;
        if (poging === 1) goed += 1;
        ctx.score(punten);
        vast = [true, true, true, true];
        tekenVolgorde();
        ctx.zweef(`+${erbij}`, strook);
        stemming('juich');
        zeg(poging === 1 ? 'In één keer goed! Nu de signaalwoorden.' : 'Goed zo, de volgorde klopt! Nu de signaalwoorden.');
        fase = 'gaten';
        zetKnop(null);
        ctx.straks(volgendGat, 900);
        return;
      }
      // Goede plekken blijven liggen, de rest gaat terug op de stapel.
      vast = vast.map((x, plek) => x || !mis[plek]);
      strook.querySelectorAll('.st-vak').forEach((b, plek) => b.classList.add(mis[plek] ? 'is-mis' : 'is-vast'));
      stemming('troost');
      const aantal = mis.filter(Boolean).length;
      zeg(`${4 - aantal} ${4 - aantal === 1 ? 'plaatje ligt' : 'plaatjes liggen'} al goed. Wat gebeurt er eerst, en wat is het gevolg?`);
      knop.disabled = true;
      ctx.straks(() => {
        vakken = vakken.map((p, plek) => (mis[plek] ? null : p));
        tekenVolgorde();
      }, 900);
    }

    function volgendGat() {
      if (gnr >= gaten.length) { speelAf(); return; }
      const i = gaten[gnr];
      const gat = v.panelen[i].gat;
      foutBijGat = false;
      uitleg.hidden = true;
      stemming('denk');
      zeg('Welk woord past in het lege stukje?');
      strook.querySelectorAll('.st-vak').forEach((b, plek) => b.classList.toggle('is-actief', plek === i));
      keuzes.hidden = false;
      keuzes.innerHTML = ctx.schud([gat.goed, ...gat.fout])
        .map((w) => `<button type="button" class="st-keuze">${escapeHtml(w)}</button>`).join('');
      keuzes.querySelectorAll('.st-keuze').forEach((b) => b.addEventListener('click', () => kiesWoord(b, i)));
    }

    function kiesWoord(b, i) {
      const gat = v.panelen[i].gat;
      if (b.disabled) return;
      if (b.textContent === gat.goed) {
        const erbij = foutBijGat ? 3 : 10;
        punten += erbij;
        if (!foutBijGat) goed += 1;
        ctx.score(punten);
        keuzes.querySelectorAll('.st-keuze').forEach((k) => { k.disabled = true; });
        b.classList.add('is-goed');
        const vak = strook.querySelector(`.st-vak[data-plek="${i}"]`);
        vak.innerHTML = `<span class="st-nr">${i + 1}</span>${kaart(i, gat.goed)}`;
        vak.classList.add('is-ingevuld');
        ctx.zweef(`+${erbij}`, vak);
        uitleg.hidden = false;
        uitleg.className = 'st-uitleg is-goed';
        uitleg.innerHTML = `✅ <b>${escapeHtml(gat.goed)}</b>: ${escapeHtml(gat.uitleg)}`;
        stemming('juich');
        zeg(foutBijGat ? 'Ja, die past!' : 'Precies goed!');
        gnr += 1;
        zetKnop(gnr >= gaten.length ? 'Speel de strip af ▶' : 'Volgende →', () => { zetKnop(null); keuzes.hidden = true; volgendGat(); });
      } else {
        b.disabled = true;
        b.classList.add('is-fout');
        if (!foutBijGat) fouten.push({ vraag: v.panelen[i].tekst.replace('___', '…'), goed: gat.goed });
        foutBijGat = true;
        uitleg.hidden = false;
        uitleg.className = 'st-uitleg is-fout';
        uitleg.innerHTML = `Hmm, <b>${escapeHtml(b.textContent)}</b> past hier niet. Lees de zin ervoor nog eens: wat is het verband?`;
        stemming('troost');
      }
    }

    function speelAf() {
      fase = 'speel';
      keuzes.hidden = true;
      uitleg.hidden = true;
      strook.querySelectorAll('.st-vak').forEach((b) => b.classList.remove('is-actief'));
      strook.classList.add('is-speelt');
      zeg('En nu het hele verhaal!');
      stemming('blij');
      strook.querySelectorAll('.st-vak').forEach((b, n) => ctx.straks(() => b.classList.add('is-af'), n * 650));
      ctx.straks(() => {
        stemming('juich');
        ctx.feest({ bij: strook, aantal: 18, tekens: ['💬', '⭐', '📚', '✨'] });
        zeg(vnr + 1 < verhalen.length ? 'Wat een mooi verhaal! Op naar het volgende.' : 'Alle verhalen zijn af!');
        zetKnop(vnr + 1 < verhalen.length ? 'Volgend verhaal →' : 'Klaar! 🎉', () => { zetKnop(null); volgendVerhaal(); });
      }, 4 * 650 + 300);
    }

    function klaar() {
      ctx.klaar({
        score: punten, goed, totaal: verhalen.length * 3,
        kop: goed === verhalen.length * 3 ? 'Alles in één keer goed! 🏆' : 'Wat een stripheld!',
        fouten
      });
    }

    if (!verhalen.length) { zeg('Er zijn nog geen verhaaltjes.'); ctx.straks(klaar, 1500); return; }
    volgendVerhaal();
  }

  MochiSpeeltuin.registreer({
    id: 'strip', titel: "Mochi's Stripverhaal", emoji: '💬', vak: 'Begrijpend lezen',
    uitleg: 'Leg de plaatjes van het verhaal in de goede volgorde en kies de signaalwoorden.',
    start
  });
})();
