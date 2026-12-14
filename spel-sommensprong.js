/*
 * Sommensprong — hoofdrekenen bij de rivier (Mochi's Speeltuin).
 *
 * Mochi staat op een steen die langzaam zinkt. Bovenaan staat een som; in de
 * rivier drijven drie stenen met een antwoord. Tik op de goede steen en Mochi
 * springt erheen. Een foute steen zinkt meteen (en kost wat tijd). Ben je te
 * laat, dan valt Mochi in het water: dat kost een hartje.
 *
 * De sommen worden hier gemaakt en worden moeilijker naarmate je verder komt:
 * tafels en plussen/minnen tot 100, dan delen, ×10/×100 en tot 1000, dan
 * kommagetallen, procenten en breuken van een getal, en als laatste
 * vermenigvuldigen met kommagetallen en 15%.
 */
(() => {
  'use strict';
  if (typeof MochiSpeeltuin === 'undefined') return;

  const SOMMEN = 20;
  const LEVENS = 3;
  const PER_NIVEAU = 5;
  const STRAF = 1.5;      // seconden eraf bij een foute steen
  const factor = (r) => (r >= 6 ? 3 : r >= 3 ? 2 : 1);
  const PLEKKEN = [{ x: 64, y: 16 }, { x: 74, y: 44 }, { x: 62, y: 72 }];

  function maakSom(ctx, niveau) {
    const g = ctx.getal;
    const r = (n) => Math.round(n * 1000) / 1000;
    const nl = ctx.nl;
    const soorten = [
      [
        () => { const a = g(3, 9), b = g(3, 10); return [`${a} × ${b}`, a * b]; },
        () => { const a = g(18, 69), b = g(13, 98 - a); return [`${a} + ${b}`, a + b]; },
        () => { const a = g(41, 99), b = g(12, a - 10); return [`${a} − ${b}`, a - b]; }
      ],
      [
        () => { const b = g(3, 9), q = g(3, 12); return [`${b * q} : ${b}`, q]; },
        () => { const a = g(3, 99), m = ctx.kies([10, 100]); return [`${a} × ${m}`, a * m]; },
        () => { const a = g(120, 580), b = g(120, 390); return [`${a} + ${b}`, a + b]; },
        () => { const n = g(12, 150) * 2; return [`de helft van ${n}`, n / 2]; },
        () => { const a = g(310, 900), b = g(120, a - 100); return [`${a} − ${b}`, a - b]; }
      ],
      [
        () => { const a = g(11, 59) / 10, b = g(5, 45) / 10; return [`${nl(a)} + ${nl(b)}`, r(a + b)]; },
        () => { const n = g(3, 90) * 10; return [`10% van ${n}`, n / 10]; },
        () => { const n = g(3, 30) * 4; return [`25% van ${n}`, n / 4]; },
        () => { const n = g(2, 15) * 4; return [`¾ van ${n}`, n * 3 / 4]; },
        () => { const n = g(3, 20) * 3; return [`⅓ van ${n}`, n / 3]; },
        () => { const n = g(105, 890); return [`1000 − ${n}`, 1000 - n]; },
        () => { const a = g(25, 95) / 10, b = g(4, 18) / 10; return [`${nl(a)} − ${nl(b)}`, r(a - b)]; }
      ],
      [
        () => { const n = g(3, 40) * 2; return [`1,5 × ${n}`, n * 1.5]; },
        () => { const n = g(2, 25) * 4; return [`0,25 × ${n}`, n / 4]; },
        () => { const n = g(12, 99); return [`${n} : 10`, n / 10]; },
        () => { const a = g(11, 99) / 10; return [`${nl(a)} × 10`, r(a * 10)]; },
        () => { const n = g(2, 15) * 20; return [`15% van ${n}`, n * 0.15]; },
        () => { const a = g(12, 49), b = g(3, 8); return [`${a} × ${b}`, a * b]; },
        () => { const n = g(2, 12) * 5; return [`⅖ van ${n}`, n * 2 / 5]; }
      ]
    ];
    const [vraag, antwoord] = ctx.kies(soorten[Math.min(niveau, soorten.length - 1)])();
    return { vraag, antwoord, opties: opties(ctx, antwoord) };
  }

  function opties(ctx, a) {
    const r = (n) => Math.round(n * 1000) / 1000;
    const heel = Number.isInteger(a);
    const kandidaten = heel
      ? [a + 1, a - 1, a + 10, a - 10, a + 2, a * 10, a + 100, a - 100]
      : [r(a + 0.1), r(a - 0.1), r(a + 1), r(a - 1), r(a * 10), r(a / 10), r(a + 0.5)];
    const fout = ctx.schud([...new Set(kandidaten)].filter((x) => x > 0 && x !== a)).slice(0, 2);
    return ctx.schud([a, ...fout]);
  }

  function start(ctx) {
    const { veld } = ctx;
    veld.innerHTML = `
      <div class="ss-rivier">
        <div class="ss-water"></div>
        <div class="ss-bord"><p class="ss-som">Klaar?</p><div class="ss-tijd"><span></span></div></div>
        <div class="ss-vlak">
          <div class="ss-thuis"></div>
          <div class="ss-stenen"></div>
          <div class="ss-mochi"><div class="ss-hop"><div class="panda"></div></div></div>
        </div>
      </div>`;
    const water = veld.querySelector('.ss-water');
    const somEl = veld.querySelector('.ss-som');
    const balk = veld.querySelector('.ss-tijd span');
    const thuis = veld.querySelector('.ss-thuis');
    const stenen = veld.querySelector('.ss-stenen');
    const mochi = veld.querySelector('.ss-mochi');
    const hop = veld.querySelector('.ss-hop');
    const mochiPanda = veld.querySelector('.ss-mochi .panda');
    const stemming = (s) => { mochiPanda.innerHTML = ctx.pandaSvg(s); };
    stemming('blij');

    let nr = 0;
    let som = null;
    let levens = LEVENS;
    let punten = 0;
    let goed = 0;
    let opRij = 0;
    let tijd = 0;
    let duur = 12;
    let loopt = false;
    let foutBijDeze = false;
    let stroom = 0;
    const fouten = [];

    const vlak = veld.querySelector('.ss-vlak');
    // Mochi gaat midden op een steen staan (zijn voeten op de bovenkant).
    function zetOp(el) {
      const r = el.getBoundingClientRect();
      const v = vlak.getBoundingClientRect();
      mochi.style.left = `${r.left - v.left + r.width / 2}px`;
      mochi.style.top = `${r.top - v.top + r.height * 0.4}px`;
    }
    const naarThuis = () => zetOp(thuis);

    function nieuweSom() {
      if (nr >= SOMMEN || levens <= 0) { klaar(); return; }
      som = maakSom(ctx, Math.floor(nr / PER_NIVEAU));
      nr += 1;
      foutBijDeze = false;
      duur = Math.max(6, 12.5 - nr * 0.35);
      tijd = duur;
      somEl.textContent = `${som.vraag} = ?`;
      thuis.classList.remove('is-zinkt', 'is-weg');
      stenen.innerHTML = '';
      som.opties.forEach((o, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ss-steen';
        b.style.left = `${PLEKKEN[i].x}%`;
        b.style.top = `${PLEKKEN[i].y}%`;
        b.style.animationDelay = `${i * 90}ms`;
        b.textContent = ctx.nl(o);
        b.dataset.waarde = o;
        b.addEventListener('pointerdown', (e) => { e.preventDefault(); kies(b, o, i); });
        stenen.appendChild(b);
      });
      stemming('blij');
      loopt = true;
    }

    function kies(knop, waarde, i) {
      if (!loopt || knop.classList.contains('is-plons')) return;
      if (waarde === som.antwoord) {
        loopt = false;
        goed += foutBijDeze ? 0 : 1;
        opRij = foutBijDeze ? 0 : opRij + 1;
        const erbij = 10 * factor(opRij) + Math.round((tijd / duur) * 5);
        punten += erbij;
        ctx.score(punten);
        knop.classList.add('is-goed');
        stenen.querySelectorAll('.ss-steen:not(.is-goed)').forEach((s) => s.classList.add('is-weg'));
        // Springen: Mochi gaat naar de steen, met een boogje.
        zetOp(knop);
        hop.classList.remove('is-spring'); void hop.offsetWidth; hop.classList.add('is-spring');
        stemming('juich');
        ctx.straks(() => {
          ctx.zweef(`+${erbij}`, mochi);
          if (opRij && (opRij === 3 || opRij === 6 || opRij % 5 === 0)) {
            ctx.feest({ bij: mochi, aantal: 14, tekens: ['💧', '⭐', '🔥', '🎋'] });
            somEl.textContent = `🔥 ${opRij} op rij! ×${factor(opRij)}`;
          }
        }, 420);
        // Dan stroomt alles op: de steen van Mochi wordt de nieuwe thuissteen.
        ctx.straks(() => {
          knop.classList.add('is-schuif');
          mochi.classList.add('is-schuif');
          naarThuis();
        }, 700);
        ctx.straks(() => { mochi.classList.remove('is-schuif'); nieuweSom(); }, 1250);
      } else {
        knop.classList.add('is-plons');
        tijd = Math.max(0.01, tijd - STRAF);
        opRij = 0;
        if (!foutBijDeze) fouten.push({ vraag: som.vraag, goed: ctx.nl(som.antwoord) });
        foutBijDeze = true;
        stemming('denk');
      }
    }

    function teLaat() {
      loopt = false;
      levens -= 1;
      opRij = 0;
      ctx.levens(levens);
      if (!foutBijDeze) fouten.push({ vraag: som.vraag, goed: ctx.nl(som.antwoord) });
      somEl.textContent = `${som.vraag} = ${ctx.nl(som.antwoord)}`;
      thuis.classList.add('is-weg');
      mochi.classList.add('is-plons');
      stemming('troost');
      stenen.querySelectorAll('.ss-steen').forEach((s) => {
        s.classList.add(Number(s.dataset.waarde) === som.antwoord ? 'is-juist' : 'is-weg');
      });
      ctx.straks(() => { mochi.classList.remove('is-plons'); naarThuis(); }, 1400);
      ctx.straks(nieuweSom, 2200);
    }

    function klaar() {
      loopt = false;
      ctx.klaar({
        score: punten, goed, totaal: nr,
        kop: levens <= 0 ? 'Plons! Mochi is kletsnat.' : goed === SOMMEN ? 'De hele rivier over! 🏆' : 'Overgestoken!',
        fouten
      });
    }

    ctx.elkeFrame((dt) => {
      stroom = (stroom + dt * 40) % 400;
      water.style.backgroundPositionX = `${-stroom}px`;
      if (!loopt) return;
      tijd -= dt;
      const deel = Math.max(0, tijd / duur);
      balk.style.width = `${deel * 100}%`;
      balk.classList.toggle('is-bijna', deel < 0.3);
      thuis.classList.toggle('is-zinkt', deel < 0.3);
      if (tijd <= 0) teLaat();
    });

    naarThuis();
    somEl.textContent = 'Spring naar het goede antwoord!';
    ctx.straks(nieuweSom, 1500);
  }

  MochiSpeeltuin.registreer({
    id: 'sommensprong', titel: 'Sommensprong', emoji: '🐸', vak: 'Rekenen',
    uitleg: 'Spring van steen naar steen: tik op het goede antwoord voordat je steen zinkt.',
    levens: LEVENS, start
  });
})();
