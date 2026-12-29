/*
 * Mochi — rekenen en wiskunde.
 *
 * De sommen staan hier niet uitgeschreven: ze worden per dag gemaakt door
 * kleine "makers", met een vaste toevalsgenerator per dag. Dag 3 heeft dus
 * altijd dezelfde sommen, ook na herladen, en het antwoord en de uitleg
 * worden uitgerekend in plaats van overgetypt.
 *
 * Elke dag krijgt twee sommen uit elk van de acht domeinen: een gewone en
 * een moeilijkere in de stijl van de IEP-doorstroomtoets (meer stappen,
 * verhaaltjes, terugrekenen). Eerder stond hier: één som uit elk van de acht domeinen van de Boom-toets
 * rekenen-wiskunde (getallen, bewerkingen, kommagetallen, breuken,
 * procenten, verhoudingen, meten, meetkunde en verbanden). Per domein draait
 * de soort som mee met de dag, en vanaf dag 6 en dag 11 worden de getallen
 * wat groter.
 *
 * Een som:
 *   { domein, vraag, antwoord, voor?, na?, uitleg }             typ een getal
 *   { domein, vraag, opties: [..], goed, uitleg }                 meerkeuze
 *   `voor` en `na` staan voor en achter het invulvak ("€", "km").
 */

const Rekensommen = (() => {
  // Een kleine toevalsgenerator met een zaadje (mulberry32).
  function generator(zaad) {
    let a = zaad >>> 0;
    const volgende = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
      getal: (van, tot) => van + Math.floor(volgende() * (tot - van + 1)),
      kies: (lijst) => lijst[Math.floor(volgende() * lijst.length)],
      schud: (lijst) => {
        const kopie = lijst.slice();
        for (let i = kopie.length - 1; i > 0; i--) {
          const j = Math.floor(volgende() * (i + 1));
          [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
        }
        return kopie;
      }
    };
  }

  // Getallen op z'n Nederlands: 4.678 en 3,75.
  function nl(n, decimalen) {
    const afgerond = Math.round(n * 10000) / 10000;
    const [heel, rest] = (decimalen === undefined ? String(Math.abs(afgerond)) : Math.abs(afgerond).toFixed(decimalen)).split('.');
    const metPunten = heel.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${afgerond < 0 ? '−' : ''}${metPunten}${rest ? `,${rest}` : ''}`;
  }
  const euro = (n) => `€ ${nl(n, Number.isInteger(n) ? undefined : 2)}`;
  const tijd = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;

  // Schuift het goede antwoord tussen de foute en geeft de plek terug.
  function meerkeuze(r, goed, fout) {
    const opties = r.schud([goed, ...fout]);
    return { opties, goed: opties.indexOf(goed) };
  }

  // Hoe je een percentage van een getal uitrekent, met de handigste route.
  function uitlegProcent(procent, totaal, antwoord) {
    const breuk = { 25: '1/4', 50: '1/2', 75: '3/4' }[procent];
    if (breuk) return `${procent}% is ${breuk} deel. ${breuk} van ${totaal} = ${nl(antwoord)}.`;
    const tien = totaal / 10;
    if (procent % 10 === 0) return `Eerst 10%: ${totaal} : 10 = ${nl(tien)}. Je wilt ${procent}%, dus ${procent / 10} × ${nl(tien)} = ${nl(antwoord)}.`;
    return `Eerst 10%: ${totaal} : 10 = ${nl(tien)}. 5% is de helft daarvan: ${nl(tien / 2)}. ${procent === 5 ? 'Dus' : `10% + 5% = ${nl(tien)} + ${nl(tien / 2)}, dus`} ${procent}% = ${nl(antwoord)}.`;
  }

  function ggd(a, b) { return b ? ggd(b, a % b) : a; }

  /* ------------------------------------------------------------------ */
  /*  De makers, per domein                                              */
  /* ------------------------------------------------------------------ */

  const DOMEINEN = [
    {
      naam: 'Getallen',
      iep: [
        (r, n) => {
          const start = r.kies([1.5, 2.5, 0.75, 3.2, 1.25]);
          const factor = n === 3 ? r.kies([2, 3]) : 2;
          const rij = [start, start * factor, start * factor ** 2, start * factor ** 3];
          const antwoord = start * factor ** 4;
          return {
            vraag: `Hoe gaat deze rij verder? ${rij.map((g) => nl(g)).join(' – ')} – ?`,
            antwoord,
            uitleg: `Kijk wat er elke keer gebeurt: ${nl(rij[0])} × ${factor} = ${nl(rij[1])}, ${nl(rij[1])} × ${factor} = ${nl(rij[2])}. Steeds × ${factor}. Dus ${nl(rij[3])} × ${factor} = ${nl(antwoord)}.`
          };
        },
        (r) => {
          const getal = r.getal(10001, 99999) / 1000;
          const decimalen = r.kies([1, 2]);
          const antwoord = Math.round(getal * 10 ** decimalen) / 10 ** decimalen;
          const volgend = Math.floor((getal * 10 ** (decimalen + 1)) % 10);
          return {
            vraag: `Rond ${nl(getal, 3)} af op ${decimalen === 1 ? 'één cijfer' : 'twee cijfers'} achter de komma.`,
            antwoord,
            uitleg: `Kijk naar het cijfer dáárna: dat is een ${volgend}. ${volgend >= 5 ? 'Dat is 5 of meer, dus naar boven' : 'Dat is minder dan 5, dus naar beneden'}: ${nl(antwoord, decimalen)}.`
          };
        },
        (r) => {
          const miljoen = r.getal(1, 9);
          const duizend = r.kies([4, 40, 400, 15, 250, 7]);
          const een = r.kies([5, 30, 0, 18, 600]);
          const woorden = {
            4: 'vierduizend', 40: 'veertigduizend', 400: 'vierhonderdduizend', 15: 'vijftienduizend', 250: 'tweehonderdvijftigduizend', 7: 'zevenduizend',
            5: ' vijf', 30: ' dertig', 0: '', 18: ' achttien', 600: ' zeshonderd'
          };
          const telwoord = ['', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen'][miljoen];
          const antwoord = miljoen * 1000000 + duizend * 1000 + een;
          return {
            vraag: `Schrijf als getal: ${telwoord} miljoen ${woorden[duizend]}${woorden[een]}.`,
            antwoord,
            uitleg: `Miljoen heeft 6 nullen: ${nl(miljoen * 1000000)}. Daar komt ${nl(duizend * 1000)}${een ? ` en ${een}` : ''} bij. Samen ${nl(antwoord)}. Lege plekken vul je met een 0.`
          };
        },
        (r) => {
          const a = r.kies([398, 402, 497, 503, 698, 789, 812]);
          const b = r.kies([49, 51, 19, 21, 99, 31]);
          const ra = Math.round(a / 100) * 100;
          const rb = Math.round(b / 10) * 10;
          const goed = ra * rb;
          const { opties, goed: plek } = meerkeuze(r, nl(goed), [nl(goed / 10), nl(goed * 10), nl(goed * 100)]);
          return {
            vraag: `Ongeveer hoeveel is ${a} × ${b}?`,
            opties,
            goed: plek,
            uitleg: `Schatten: maak er mooie ronde getallen van. ${a} is ongeveer ${ra} en ${b} is ongeveer ${rb}. ${ra} × ${rb} = ${nl(goed)}.`
          };
        }
      ],
      makers: [
        (r, n) => {
          const getal = r.getal(n === 1 ? 10000 : 100000, n === 1 ? 99999 : 999999);
          const op = n === 1 ? 100 : r.kies([1000, 10000]);
          const woord = { 100: 'honderdtallen', 1000: 'duizendtallen', 10000: 'tienduizendtallen' }[op];
          const antwoord = Math.round(getal / op) * op;
          const cijfer = Math.floor((getal % op) / (op / 10));
          return {
            vraag: `Rond ${nl(getal)} af op ${woord}.`,
            antwoord,
            uitleg: `Kijk naar het cijfer rechts van de ${woord}: dat is een ${cijfer}. ${cijfer >= 5 ? 'Dat is 5 of meer, dus je rondt naar boven af' : 'Dat is minder dan 5, dus je rondt naar beneden af'}: ${nl(antwoord)}.`
          };
        },
        (r) => {
          // Een patroon uit een situatie: er komen er steeds evenveel bij.
          const p = r.kies([
            { start: 4, stap: 2, ding: 'tafel', meer: 'tafels', wat: 'stoelen',
              zin: 'Aan 1 vierkante tafel passen 4 stoelen. Schuif je tafels in een rij tegen elkaar, dan passen er aan 2 tafels 6 stoelen en aan 3 tafels 8.' },
            { start: 6, stap: 4, ding: 'lange tafel', meer: 'lange tafels', wat: 'stoelen',
              zin: 'Aan 1 lange tafel passen 6 stoelen. Zet je ze met de korte kanten tegen elkaar, dan passen er aan 2 tafels 10 stoelen en aan 3 tafels 14.' },
            { start: 4, stap: 3, ding: 'vierkantje', meer: 'vierkantjes', wat: 'lucifers',
              zin: 'Voor 1 vierkantje van lucifers heb je 4 lucifers nodig. Leg je de vierkantjes in een rij tegen elkaar, dan heb je voor 2 vierkantjes 7 lucifers nodig en voor 3 vierkantjes 10.' }
          ]);
          const aantal = r.getal(8, 25);
          const antwoord = p.start + (aantal - 1) * p.stap;
          return {
            vraag: `${p.zin} Hoeveel ${p.wat} zijn het bij ${aantal} ${p.meer}?`,
            antwoord,
            na: p.wat,
            uitleg: `Er komen er steeds ${p.stap} bij. Bij 1 ${p.ding} zijn het er ${p.start}, en daarna komt er nog ${aantal - 1} keer ${p.stap} bij: ${p.start} + ${aantal - 1} × ${p.stap} = ${antwoord}. Alles tekenen hoeft dus niet.`
          };
        },
        (r, n) => {
          const stap = n === 1 ? 100 : 1000;
          const van = r.getal(2, 80) * stap * 10;
          const tot = van + r.getal(1, 9) * stap * 2;
          const antwoord = (van + tot) / 2;
          return {
            vraag: `Welk getal ligt precies in het midden tussen ${nl(van)} en ${nl(tot)}?`,
            antwoord,
            uitleg: `Het verschil is ${nl(tot - van)}. De helft daarvan is ${nl((tot - van) / 2)}. ${nl(van)} + ${nl((tot - van) / 2)} = ${nl(antwoord)}.`
          };
        },
        (r) => {
          const cijfers = r.schud([1, 2, 3, 4, 5, 6, 8, 9]).slice(0, 6);
          const getal = Number(cijfers.join(''));
          const plek = r.getal(0, 3);
          const cijfer = cijfers[plek];
          const waarde = cijfer * 10 ** (5 - plek);
          return {
            vraag: `Wat is de waarde van de ${cijfer} in het getal ${nl(getal)}?`,
            antwoord: waarde,
            uitleg: `De ${cijfer} staat op de plek van de ${['honderdduizendtallen', 'tienduizendtallen', 'duizendtallen', 'honderdtallen'][plek]}. Dus hij is ${nl(waarde)} waard.`
          };
        }
      ]
    },
    {
      naam: 'Bewerkingen',
      iep: [
        (r) => {
          const a = r.getal(10, 40), b = r.getal(3, 9), c = r.getal(3, 9), d = r.kies([2, 4, 5]), e = d * r.getal(3, 12);
          const antwoord = a + b * c - e / d;
          return {
            vraag: `Reken uit: ${a} + ${b} × ${c} − ${e} : ${d}`,
            antwoord,
            uitleg: `Eerst keer en delen, daarna plus en min. ${b} × ${c} = ${b * c} en ${e} : ${d} = ${e / d}. Dan ${a} + ${b * c} − ${e / d} = ${antwoord}.`
          };
        },
        (r) => {
          const aantal = r.getal(2, 4);
          const prijs = r.getal(495, 1595) / 100;
          const prijsAfgerond = Math.round(prijs * 20) / 20;
          const totaal = Math.round(aantal * prijsAfgerond * 100) / 100;
          const betaald = Math.ceil(totaal / 10) * 10 + r.kies([0, 10, 20]);
          const antwoord = Math.round((betaald - totaal) * 100) / 100;
          return {
            vraag: `Je koopt ${aantal} boeken van ${euro(prijsAfgerond)} per stuk en betaalt met ${euro(betaald)}. Hoeveel krijg je terug?`,
            antwoord,
            voor: '€',
            uitleg: `Eerst wat je moet betalen: ${aantal} × ${euro(prijsAfgerond)} = ${euro(totaal)}. Dan het wisselgeld: ${euro(betaald)} − ${euro(totaal)} = ${euro(antwoord)}.`
          };
        },
        (r) => {
          const touw = r.getal(30, 95) * 10;           // cm
          const stuk = r.kies([15, 25, 35, 45, 60, 75]);
          const antwoord = Math.floor(touw / stuk);
          return {
            vraag: `Een touw van ${nl(touw / 100)} meter wordt in stukken van ${stuk} cm geknipt. Hoeveel hele stukken krijg je?`,
            antwoord,
            na: 'stukken',
            uitleg: `Maak eerst alles cm: ${nl(touw / 100)} m = ${touw} cm. ${touw} : ${stuk} = ${antwoord} rest ${touw % stuk}. Het stukje van ${touw % stuk} cm is te kort, dus ${antwoord} hele stukken.`
          };
        },
        (r) => {
          const a = r.getal(14, 48);
          const b = r.getal(17, 36);
          return {
            vraag: `Welk getal moet op de puntjes? … × ${b} = ${nl(a * b)}`,
            antwoord: a,
            uitleg: `Het omgekeerde van keer is delen: ${nl(a * b)} : ${b} = ${a}. Controleer: ${a} × ${b} = ${nl(a * b)}.`
          };
        }
      ],
      makers: [
        (r, n) => {
          const a = r.getal(23, n === 3 ? 189 : 89);
          const b = r.getal(12, 48);
          return {
            vraag: `Reken uit: ${a} × ${b}`,
            antwoord: a * b,
            uitleg: `Splits het: ${a} × ${Math.floor(b / 10) * 10} = ${nl(a * Math.floor(b / 10) * 10)} en ${a} × ${b % 10} = ${nl(a * (b % 10))}. Samen ${nl(a * b)}.`
          };
        },
        (r, n) => {
          const deler = r.getal(12, n === 1 ? 19 : 32);
          const uitkomst = r.getal(14, 64);
          return {
            vraag: `Reken uit: ${nl(deler * uitkomst)} : ${deler}`,
            antwoord: uitkomst,
            uitleg: `Hoe vaak past ${deler} in ${nl(deler * uitkomst)}? Probeer ${deler} × ${Math.floor(uitkomst / 10) * 10} = ${nl(deler * Math.floor(uitkomst / 10) * 10)}, dan blijft er ${nl(deler * (uitkomst % 10))} over, en dat is nog ${uitkomst % 10} keer ${deler}. Samen ${uitkomst}.`
          };
        },
        (r) => {
          const per = r.kies([6, 8, 9, 12, 15]);
          const kinderen = r.getal(5, 30) * per + r.getal(1, per - 1);
          const antwoord = Math.ceil(kinderen / per);
          return {
            vraag: `Er gaan ${kinderen} kinderen op schoolreis. In één busje passen ${per} kinderen. Hoeveel busjes zijn er minstens nodig?`,
            antwoord,
            na: 'busjes',
            uitleg: `${kinderen} : ${per} = ${antwoord - 1} rest ${kinderen % per}. Die ${kinderen % per} kinderen moeten ook mee, dus je hebt één busje extra nodig: ${antwoord}.`
          };
        },
        (r) => {
          // Weten waarom: klopt de manier van rekenen van een ander kind?
          const soort = r.getal(0, 2);
          if (soort === 0) {
            const k = r.getal(6, 19);
            const goed = `Ja, want ${4 * k} = 4 × ${k}, dus 25 × ${4 * k} = 25 × 4 × ${k}`;
            const { opties, goed: plek } = meerkeuze(r, goed, ['Nee, een keersom mag je niet in stukjes knippen', `Nee, hij had 100 + ${k} moeten doen`, 'Ja, maar het werkt alleen met het getal 25']);
            return {
              vraag: `Sem rekent 25 × ${4 * k} zo uit: 25 × 4 = 100, en 100 × ${k} = ${nl(100 * k)}. Klopt zijn manier?`,
              opties, goed: plek,
              uitleg: `Sem splitst ${4 * k} in 4 × ${k}. Dat mag altijd bij keer: 25 × ${4 * k} = 25 × 4 × ${k} = 100 × ${k} = ${nl(100 * k)}. Een handige manier dus.`
            };
          }
          if (soort === 1) {
            const a = r.getal(2, 4) * 10 + r.getal(2, 9);
            const b = r.getal(2, 4) * 10 + r.getal(2, 9);
            const [at, ae, bt, be] = [a - (a % 10), a % 10, b - (b % 10), b % 10];
            const fout = at * bt + ae * be;
            const goed = `Nee, ze vergeet ${at} × ${be} en ${ae} × ${bt}`;
            const { opties, goed: plek } = meerkeuze(r, goed, ['Ja, zo splits je een keersom precies goed', `Nee, ze had ${at} + ${bt} moeten doen`, 'Nee, ze had eerst moeten afronden']);
            return {
              vraag: `Noor rekent ${a} × ${b} zo uit: ${at} × ${bt} = ${nl(at * bt)} en ${ae} × ${be} = ${ae * be}, samen ${nl(fout)}. Klopt dat?`,
              opties, goed: plek,
              uitleg: `Bij ${a} × ${b} moet élk stuk van ${a} keer élk stuk van ${b}: ${at} × ${bt}, ${at} × ${be}, ${ae} × ${bt} en ${ae} × ${be}. Samen ${nl(a * b)}, niet ${nl(fout)}.`
            };
          }
          const a = r.getal(3, 9) * 100 + r.getal(1, 9);
          const h = r.getal(1, Math.floor(a / 100) - 1);
          const d = r.getal(1, 3);
          const b = h * 100 - d;
          const goed = `Ja, hij haalde ${d} te veel weg, dus die moeten er weer bij`;
          const { opties, goed: plek } = meerkeuze(r, goed, [`Nee, hij moet die ${d} er ook nog af halen`, 'Nee, je mag bij min niet afronden', `Ja, maar alleen omdat ${a} een oneven getal is`].filter((o) => o !== goed));
          return {
            vraag: `Daan rekent ${a} − ${b} zo uit: ${a} − ${h * 100} = ${a - h * 100}, en dan ${d} erbij: ${a - b}. Klopt zijn manier?`,
            opties, goed: plek,
            uitleg: `${b} is ${d} minder dan ${h * 100}. Als je ${h * 100} aftrekt, haal je ${d} te veel weg. Daarom moet je er ${d} bij doen: ${a} − ${b} = ${a - b}.`
          };
        }
      ]
    },
    {
      naam: 'Kommagetallen',
      iep: [
        (r) => {
          const [a, b] = r.kies([[3.6, 2.5], [1.2, 0.5], [4.8, 0.25], [2.4, 1.5], [0.6, 0.4], [7.5, 0.2], [1.6, 2.5]]);
          const antwoord = Math.round(a * b * 1000) / 1000;
          return {
            vraag: `Reken uit: ${nl(a)} × ${nl(b)}`,
            antwoord,
            uitleg: `Reken eerst zonder komma's: ${nl(a * 10)} × ${nl(b * (b < 1 && b * 10 % 1 ? 100 : 10))}. Tel dan hoeveel cijfers er samen achter de komma's stonden en zet de komma terug. Zo krijg je ${nl(antwoord)}.`
          };
        },
        (r) => {
          // Weten waarom: veelgemaakte denkfouten met kommagetallen.
          const soort = r.getal(0, 2);
          if (soort === 0) {
            const klein = r.getal(1, 7);
            const groot = r.getal(klein + 1, 9);
            const langNl = nl(klein / 10 + r.getal(1, 9) / 100, 2);   // bv. 0,25
            const goed = `Nee: ${nl(groot / 10)} = ${nl(groot / 10, 2)}, en dat is meer dan ${langNl}`;
            const { opties, goed: plek } = meerkeuze(r, goed, [`Ja, want ${langNl.slice(2)} is meer dan ${groot}`, 'Ja, want een getal met meer cijfers is groter', 'Nee, ze zijn allebei even groot']);
            return {
              vraag: `Noor zegt: "${langNl} is groter dan ${nl(groot / 10)}, want ${langNl.slice(2)} is meer dan ${groot}." Klopt dat?`,
              opties, goed: plek,
              uitleg: `Vul aan tot evenveel cijfers achter de komma: ${nl(groot / 10)} = ${nl(groot / 10, 2)}. ${groot}0 honderdsten is meer dan ${langNl.slice(2)} honderdsten. Meer cijfers betekent niet groter.`
            };
          }
          if (soort === 1) {
            const getal = r.getal(12, 98) / 10;
            const goed = `Nee: ${nl(getal, 1)}0 is even groot als ${nl(getal, 1)}. Bij × 10 schuift de komma: ${nl(getal * 10)}`;
            const { opties, goed: plek } = meerkeuze(r, goed, ['Ja, bij × 10 zet je er altijd een 0 achter', `Nee, het moet ${nl(getal + 10)} zijn`, `Ja, want ${nl(getal, 1)}0 heeft een 0 meer`]);
            return {
              vraag: `Sem zegt: "Bij × 10 zet je er gewoon een 0 achter. Dus ${nl(getal, 1)} × 10 = ${nl(getal, 1)}0." Klopt dat?`,
              opties, goed: plek,
              uitleg: `Een 0 achter de komma verandert niets: ${nl(getal, 1)}0 = ${nl(getal, 1)}. Bij × 10 worden alle cijfers 10 keer zoveel waard: de komma schuift één plek naar rechts. ${nl(getal, 1)} × 10 = ${nl(getal * 10)}.`
            };
          }
          const heel = r.getal(3, 12);
          const deler = r.kies([0.5, 0.25]);
          const goed = `Nee: in ${heel} passen ${heel / deler} keer ${nl(deler)}, dus ${heel} : ${nl(deler)} = ${heel / deler}`;
          const { opties, goed: plek } = meerkeuze(r, goed, ['Ja, delen maakt een getal altijd kleiner', `Ja, want ${heel} : ${nl(deler)} = ${nl(heel * deler)}`, 'Nee, delen maakt een getal altijd groter']);
          return {
            vraag: `Lotte zegt: "Als je deelt, wordt de uitkomst altijd kleiner." Klopt dat? Denk aan ${heel} : ${nl(deler)}.`,
            opties, goed: plek,
            uitleg: `${heel} : ${nl(deler)} betekent: hoe vaak past ${nl(deler)} in ${heel}? ${deler === 0.5 ? 'Er passen 2 halven in 1' : 'Er passen 4 kwarten in 1'}, dus in ${heel} passen er ${heel / deler}. Delen door een getal kleiner dan 1 maakt de uitkomst juist groter.`
          };
        },
        (r) => {
          const kiloprijs = r.getal(80, 240) / 10;
          const gram = r.kies([250, 300, 400, 450, 600, 750]);
          const antwoord = Math.round(kiloprijs * gram / 10) / 100;
          const wat = r.kies(['kaas', 'gehakt', 'kipfilet', 'drop']);
          return {
            vraag: `${wat[0].toUpperCase()}${wat.slice(1)} kost ${euro(kiloprijs)} per kilo. Je koopt ${gram} gram. Hoeveel betaal je? Rond af op hele centen.`,
            antwoord,
            voor: '€',
            uitleg: `${gram} gram is ${nl(gram / 1000)} kilo. ${nl(gram / 1000)} × ${euro(kiloprijs)} = ${euro(antwoord)}. Handig: eerst 100 gram (${euro(kiloprijs / 10)}), dan × ${gram / 100}.`
          };
        },
        (r) => {
          const kinderen = r.kies([4, 5, 6, 8]);
          const ieder = r.getal(250, 1275) / 100;
          const per = Math.round(ieder * 4) / 4;
          const totaal = per * kinderen;
          return {
            vraag: `${kinderen} kinderen verdelen ${euro(totaal)} eerlijk. Hoeveel krijgt ieder kind?`,
            antwoord: per,
            voor: '€',
            uitleg: `${euro(totaal)} : ${kinderen}. Reken in centen als dat makkelijker is: ${Math.round(totaal * 100)} : ${kinderen} = ${Math.round(per * 100)} cent = ${euro(per)}.`
          };
        }
      ],
      makers: [
        (r) => {
          const a = r.getal(105, 1995);       // in honderdsten
          const b = r.getal(11, 99) * 10;     // één cijfer achter de komma
          return {
            vraag: `Reken uit: ${nl(a / 100, 2)} + ${nl(b / 100, 1)}`,
            antwoord: (a + b) / 100,
            uitleg: `Zet de komma's onder elkaar: ${nl(a / 100, 2)} + ${nl(b / 100, 2)}. Dan tel je gewoon op: ${nl((a + b) / 100, 2)}.`
          };
        },
        (r) => {
          const centen = r.getal(45, 395) * 5;            // stappen van 5 cent
          const aantal = r.getal(3, 9);
          const ding = r.kies(['een ijsje', 'een schrift', 'een pakje drinken', 'een kaartje voor de bus', 'een zakje snoep']);
          return {
            vraag: `${ding[0].toUpperCase()}${ding.slice(1)} kost ${euro(centen / 100)}. Hoeveel betaal je voor ${aantal} stuks?`,
            antwoord: (centen * aantal) / 100,
            voor: '€',
            uitleg: `Reken in centen: ${centen} × ${aantal} = ${centen * aantal} cent. Dat is ${euro((centen * aantal) / 100)}.`
          };
        },
        (r) => {
          const getal = r.getal(12, 980) / 10;
          const keer = r.kies([10, 100, 1000]);
          const delen = r.getal(0, 1) === 1;
          const antwoord = delen ? getal / keer : getal * keer;
          return {
            vraag: `Reken uit: ${nl(getal)} ${delen ? ':' : '×'} ${nl(keer)}`,
            antwoord,
            uitleg: `${delen ? 'Delen' : 'Keer'} door ${nl(keer)}: de komma schuift ${String(keer).length - 1} ${keer === 10 ? 'plaats' : 'plaatsen'} naar ${delen ? 'links' : 'rechts'}. Zo krijg je ${nl(antwoord)}.`
          };
        },
        (r) => {
          // Het grootste getal is juist het kortste: daar trappen kinderen in.
          const basis = r.getal(2, 8);
          const grootste = (basis + 1) / 10;
          const getallen = [grootste, basis / 10 + 0.05, basis / 10 + 0.095, (basis + 1) / 100];
          const { opties, goed } = meerkeuze(r, nl(grootste), getallen.filter((g) => g !== grootste).map((g) => nl(g)));
          return {
            vraag: 'Welk getal is het grootst?',
            opties,
            goed,
            uitleg: `Vul ze aan tot evenveel cijfers achter de komma: ${getallen.map((g) => nl(g, 3)).join(', ')}. Dan zie je dat ${nl(grootste, 3)} het grootst is. Een lang getal achter de komma is dus niet vanzelf groter.`
          };
        }
      ]
    },
    {
      naam: 'Breuken',
      iep: [
        (r) => {
          const [a, b, c, d] = r.kies([[1, 2, 1, 3], [1, 4, 2, 3], [2, 5, 1, 2], [1, 3, 1, 6], [3, 4, 1, 6], [1, 2, 2, 5]]);
          const noemer = (b * d) / ggd(b, d);
          const teller = a * (noemer / b) + c * (noemer / d);
          const g = ggd(teller, noemer);
          const goed = `${teller / g}/${noemer / g}`;
          const fout = [`${a + c}/${b + d}`, `${a + c}/${noemer}`, `${teller + 1}/${noemer}`].filter((f) => f !== goed);
          const { opties, goed: plek } = meerkeuze(r, goed, fout.slice(0, 3));
          return {
            vraag: `Reken uit: ${a}/${b} + ${c}/${d}`,
            opties,
            goed: plek,
            uitleg: `Maak de noemers gelijk: ${noemer}. ${a}/${b} = ${a * (noemer / b)}/${noemer} en ${c}/${d} = ${c * (noemer / d)}/${noemer}. Samen ${teller}/${noemer}${g > 1 ? ` = ${goed}` : ''}. Tellers en noemers gewoon optellen mag niet!`
          };
        },
        (r) => {
          const [t, nm] = r.kies([[3, 5], [2, 3], [3, 4], [5, 8], [4, 7]]);
          const stuk = r.getal(3, 7);
          const deel = t * stuk;
          const totaal = nm * stuk;
          const wie = r.kies(['meisjes', 'kinderen met een huisdier', 'kinderen die op de fiets komen']);
          return {
            vraag: `${t}/${nm} deel van een groep zijn ${wie}. Dat zijn er ${deel}. Hoeveel kinderen zitten er in de groep?`,
            antwoord: totaal,
            na: 'kinderen',
            uitleg: `${t}/${nm} deel is ${deel}, dus 1/${nm} deel is ${deel} : ${t} = ${stuk}. De hele groep is ${nm}/${nm}: ${nm} × ${stuk} = ${totaal}.`
          };
        },
        (r) => {
          const uren = r.getal(1, 4);
          const [t, nm] = r.kies([[1, 4], [3, 4], [1, 3], [2, 3], [1, 2], [1, 6], [5, 6]]);
          const antwoord = uren * 60 + (60 / nm) * t;
          return {
            vraag: `Hoeveel minuten is ${uren} ${t}/${nm} uur?`,
            antwoord,
            na: 'minuten',
            uitleg: `${uren} uur is ${uren * 60} minuten. 1/${nm} uur is 60 : ${nm} = ${60 / nm} minuten, dus ${t}/${nm} uur is ${(60 / nm) * t} minuten. Samen ${antwoord} minuten.`
          };
        },
        (r) => {
          const [t, nm] = r.kies([[3, 4], [2, 3], [4, 5], [3, 8], [5, 6]]);
          const k = r.getal(3, 6);
          const groot = `${t * k}/${nm * k}`;
          const goed = `${t}/${nm}`;
          const fout = [`${t + 1}/${nm + 1}`, `${t}/${nm + 1}`, `${Math.max(1, t - 1)}/${nm}`].filter((f, i, l) => f !== goed && l.indexOf(f) === i);
          const { opties, goed: plek } = meerkeuze(r, goed, fout);
          return {
            vraag: `Welke breuk is even groot als ${groot}?`,
            opties,
            goed: plek,
            uitleg: `Deel teller en noemer door hetzelfde getal, hier ${k}: ${t * k} : ${k} = ${t} en ${nm * k} : ${k} = ${nm}. Dus ${groot} = ${goed}.`
          };
        }
      ],
      makers: [
        (r, n) => {
          const noemer = r.kies(n === 1 ? [2, 3, 4, 5] : [3, 4, 5, 6, 8]);
          const teller = r.getal(1, noemer - 1);
          const geheel = noemer * r.getal(6, n === 1 ? 20 : 40);
          const antwoord = (geheel / noemer) * teller;
          return {
            vraag: `Hoeveel is ${teller}/${noemer} deel van ${geheel}?`,
            antwoord,
            uitleg: `Eerst 1/${noemer} deel: ${geheel} : ${noemer} = ${geheel / noemer}.${teller > 1 ? ` Dan ${teller} van die stukken: ${teller} × ${geheel / noemer} = ${antwoord}.` : ''}`
          };
        },
        (r) => {
          const sets = [
            ['2/3', '3/5', '5/8', '7/12'], ['3/4', '2/3', '5/8', '7/10'], ['4/5', '3/4', '7/10', '5/8'],
            ['5/6', '4/5', '7/9', '3/4'], ['3/8', '2/5', '1/3', '3/10']
          ];
          const breuken = r.kies(sets);
          const waarde = (b) => { const [t, nm] = b.split('/').map(Number); return t / nm; };
          const grootste = breuken.reduce((a, b) => (waarde(b) > waarde(a) ? b : a));
          const { opties, goed } = meerkeuze(r, grootste, breuken.filter((b) => b !== grootste));
          return {
            vraag: 'Welke breuk is het grootst?',
            opties,
            goed,
            uitleg: `Maak er kommagetallen van (teller : noemer): ${breuken.map((b) => `${b} ≈ ${nl(Math.round(waarde(b) * 100) / 100, 2)}`).join(', ')}. Dan zie je dat ${grootste} het grootst is.`
          };
        },
        (r) => {
          const [teller, noemer] = r.kies([[1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [7, 10], [3, 20], [9, 25], [1, 8], [3, 8], [7, 20]]);
          const antwoord = teller / noemer;
          const naar = 100 % noemer === 0 ? 100 : 1000;
          return {
            vraag: `Schrijf ${teller}/${noemer} als kommagetal.`,
            antwoord,
            uitleg: `Maak de noemer ${naar}: ${teller}/${noemer} = ${teller * (naar / noemer)}/${naar}. Dat is ${nl(antwoord)}.`
          };
        },
        (r) => {
          const noemer = r.kies([8, 10, 12]);
          const a = r.getal(1, Math.floor(noemer / 3));
          const b = r.getal(1, Math.floor(noemer / 3));
          const over = noemer - a - b;
          const wat = r.kies(['pizza', 'taart', 'reep chocola']);
          const fout = [`${a + b === over ? over - 1 : a + b}/${noemer}`, `${over + 1}/${noemer}`, `${over}/${noemer * 2}`];
          const { opties, goed } = meerkeuze(r, `${over}/${noemer}`, fout);
          return {
            vraag: `Een ${wat} is in ${noemer} gelijke stukken verdeeld. Jij eet ${a}/${noemer} deel en je broer eet ${b}/${noemer} deel. Welk deel is er nog over?`,
            opties,
            goed,
            uitleg: `Samen eten jullie ${a + b}/${noemer}. Het hele ding is ${noemer}/${noemer}. ${noemer}/${noemer} − ${a + b}/${noemer} = ${over}/${noemer}.`
          };
        }
      ]
    },
    {
      naam: 'Procenten',
      iep: [
        (r) => {
          const procent = r.kies([20, 25, 40, 50, 10]);
          const oud = r.getal(3, 15) * 20;
          const nieuw = oud * (100 - procent) / 100;
          const ding = r.kies(['jas', 'skateboard', 'koptelefoon', 'tent']);
          return {
            vraag: `Na ${procent}% korting kost een ${ding} nog ${euro(nieuw)}. Wat was de prijs vóór de korting?`,
            antwoord: oud,
            voor: '€',
            uitleg: `Na ${procent}% korting betaal je nog ${100 - procent}%. Dus ${100 - procent}% is ${euro(nieuw)}. Dan is 1% ${euro(nieuw)} : ${100 - procent} = ${euro(oud / 100)}, en 100% is ${euro(oud)}. Niet ${procent}% van ${euro(nieuw)} erbij tellen!`
          };
        },
        (r) => {
          const prijs = r.getal(2, 16) * 20;
          const procent = r.kies([5, 10, 15, 20, 25]);
          const antwoord = prijs * (100 + procent) / 100;
          return {
            vraag: `Een abonnement kost ${euro(prijs)} per jaar. Volgend jaar wordt het ${procent}% duurder. Wat kost het dan?`,
            antwoord,
            voor: '€',
            uitleg: `${uitlegProcent(procent, prijs, prijs * procent / 100)} Dat komt erbij: ${euro(prijs)} + ${euro(prijs * procent / 100)} = ${euro(antwoord)}.`
          };
        },
        (r) => {
          const totaal = r.kies([40, 80, 120, 160, 200, 300]);
          const procent = r.kies([15, 35, 45, 55, 65, 85].filter((p) => (totaal * p) % 100 === 0));
          const deel = totaal * procent / 100;
          return {
            vraag: `Van de ${totaal} leerlingen komen er ${deel} op de fiets naar school. Hoeveel procent is dat?`,
            antwoord: procent,
            na: '%',
            uitleg: `1% van ${totaal} is ${nl(totaal / 100)}. ${deel} : ${nl(totaal / 100)} = ${procent}. Of: ${deel}/${totaal} en maak de noemer 100. Dus ${procent}%.`
          };
        },
        (r) => {
          // Weten waarom: procenten mag je niet zomaar optellen en aftrekken.
          const prijs = r.kies([100, 200, 50, 80, 120]);
          const p = r.kies([10, 20, 25, 50]);
          if (r.getal(0, 1) === 0) {
            const duur = prijs * (100 + p) / 100;
            const nu = duur * (100 - p) / 100;
            const goed = `Minder dan ${euro(prijs)}: de korting gaat van een hogere prijs af`;
            const { opties, goed: plek } = meerkeuze(r, goed, [`Precies ${euro(prijs)}: ${p}% erbij en ${p}% eraf heft elkaar op`, `Meer dan ${euro(prijs)}: er kwam eerst iets bij`, 'Dat kun je niet weten zonder rekenmachine']);
            return {
              vraag: `Een jas kost ${euro(prijs)}. Eerst wordt hij ${p}% duurder, en later krijg je op die nieuwe prijs ${p}% korting. Wat kost de jas dan?`,
              opties, goed: plek,
              uitleg: `${p}% erbij: ${euro(prijs)} + ${euro(prijs * p / 100)} = ${euro(duur)}. Dan ${p}% van ${euro(duur)} eraf, en dat is meer dan ${euro(prijs * p / 100)}: ${euro(duur)} − ${euro(duur * p / 100)} = ${euro(nu)}. Procenten gaan steeds over een ander bedrag, daarom mag je ze niet zomaar wegstrepen.`
            };
          }
          const q = p === 50 ? 20 : p;
          const eerst = prijs * (100 - q) / 100;
          const daarna = eerst * (100 - q) / 100;
          const goed = `Nee, minder: de tweede ${q}% gaat van een lagere prijs af`;
          const { opties, goed: plek } = meerkeuze(r, goed, [`Ja, ${q}% + ${q}% = ${2 * q}%`, `Nee, meer dan ${2 * q}%`, 'Dat hangt af van de winkel']);
          return {
            vraag: `Een spel kost ${euro(prijs)}. Je krijgt ${q}% korting, en op die nieuwe prijs nog eens ${q}% korting. Is dat samen ${2 * q}% korting?`,
            opties, goed: plek,
            uitleg: `Eerst ${q}% van ${euro(prijs)} eraf: ${euro(eerst)}. Dan ${q}% van ${euro(eerst)} eraf: ${euro(daarna)}. Samen ${euro(prijs - daarna)} korting, en dat is ${nl((prijs - daarna) / prijs * 100)}%, niet ${2 * q}%.`
          };
        }
      ],
      makers: [
        (r) => {
          const procent = r.kies([10, 20, 25, 50, 75, 5, 15, 30, 40]);
          const totaal = r.getal(2, 30) * 20;
          const antwoord = (totaal * procent) / 100;
          const wat = r.kies(['leerlingen komt op de fiets naar school', 'bezoekers van de dierentuin is kind', 'deelnemers haalt de finish binnen een uur']);
          return {
            vraag: `${procent}% van de ${totaal} ${wat}. Hoeveel zijn dat er?`,
            antwoord,
            uitleg: uitlegProcent(procent, totaal, antwoord)
          };
        },
        (r) => {
          const prijs = r.getal(2, 12) * 20;
          const procent = r.kies([10, 20, 25, 30, 50]);
          const korting = (prijs * procent) / 100;
          const ding = r.kies(['jas', 'skateboard', 'paar schoenen', 'tent', 'fiets', 'spel']);
          return {
            vraag: `Een ${ding} kost ${euro(prijs)}. Je krijgt ${procent}% korting. Hoeveel betaal je nog?`,
            antwoord: prijs - korting,
            voor: '€',
            uitleg: `Eerst de korting: ${procent}% van ${euro(prijs)} = ${euro(korting)}. Dan haal je die eraf: ${euro(prijs)} − ${euro(korting)} = ${euro(prijs - korting)}.`
          };
        },
        (r) => {
          const totaal = r.kies([20, 25, 40, 50, 200]);
          const procent = r.kies([10, 20, 30, 40, 60, 70, 80, 90].filter((p) => (totaal * p) % 100 === 0));
          const deel = (totaal * procent) / 100;
          return {
            vraag: `Bij een toets met ${totaal} vragen had Sem er ${deel} goed. Hoeveel procent is dat?`,
            antwoord: procent,
            na: '%',
            uitleg: `Procent betekent "van de honderd". ${deel} van de ${totaal} is ${deel}/${totaal}. Maak de noemer 100: ${deel * (100 / totaal)}/100 = ${procent}%.`
          };
        },
        (r) => {
          const totaal = r.getal(4, 16) * 50;
          const procent = r.kies([10, 20, 30, 40, 60]);
          const deel = (totaal * procent) / 100;
          return {
            vraag: `Op een feest zijn ${totaal} gasten. ${procent}% van hen eet vegetarisch. Hoeveel gasten eten niet vegetarisch?`,
            antwoord: totaal - deel,
            na: 'gasten',
            uitleg: `${100 - procent}% eet niet vegetarisch. 10% van ${totaal} is ${totaal / 10}, dus ${100 - procent}% is ${(100 - procent) / 10} × ${totaal / 10} = ${totaal - deel}.`
          };
        }
      ]
    },
    {
      naam: 'Verhoudingen',
      iep: [
        (r) => {
          const [snelheid, km] = r.kies([[90, 135], [80, 100], [60, 45], [120, 300], [100, 75], [40, 50], [15, 25]]);
          const minuten = km / snelheid * 60;
          return {
            vraag: `Een ${snelheid >= 60 ? 'trein' : 'fietser'} gaat ${snelheid} km per uur. Hoeveel minuten doet hij over ${km} km?`,
            antwoord: minuten,
            na: 'minuten',
            uitleg: `In 60 minuten gaat hij ${snelheid} km. Dat is ${nl(snelheid / 60)} km per minuut. ${km} : ${nl(snelheid / 60)} = ${minuten} minuten. Of met een verhoudingstabel: ${snelheid} km → 60 min, ${km} km → ${minuten} min.`
          };
        },
        (r) => {
          const water = r.kies([4, 5, 7, 9]);
          const liter = r.kies([1, 1.5, 2, 2.5, 3]);
          const delen = water + 1;
          const ml = liter * 1000;
          if (ml % delen) return { vraag: `Ranja maak je met 1 deel siroop op 4 delen water. Hoeveel ml siroop heb je nodig voor 1,5 liter ranja?`, antwoord: 300, na: 'ml', uitleg: `1 deel siroop + 4 delen water = 5 delen. 1,5 liter = 1.500 ml. Eén deel is 1.500 : 5 = 300 ml siroop.` };
          return {
            vraag: `Ranja maak je met 1 deel siroop op ${water} delen water. Hoeveel ml siroop heb je nodig voor ${nl(liter)} liter ranja?`,
            antwoord: ml / delen,
            na: 'ml',
            uitleg: `1 deel siroop + ${water} delen water = ${delen} delen samen. ${nl(liter)} liter = ${nl(ml)} ml. Eén deel is ${nl(ml)} : ${delen} = ${nl(ml / delen)} ml siroop. Let op: niet delen door ${water}!`
          };
        },
        (r) => {
          // Weten waarom: wat gebeurt er met de oppervlakte (of inhoud) bij een vergroting?
          const k = r.kies([2, 3]);
          const inhoud = r.getal(0, 2) === 2;
          const uitkomst = inhoud ? k ** 3 : k ** 2;
          const kandidaten = [k, 2 * k, k * k, k ** 3, k * k + 1].filter((x, i, l) => l.indexOf(x) === i);
          const fout = kandidaten.filter((x) => x !== uitkomst).slice(0, 3).map((x) => `${x} keer zo groot`);
          const { opties, goed: plek } = meerkeuze(r, `${uitkomst} keer zo groot`, fout);
          if (inhoud) {
            return {
              vraag: `Een doos is ${k} keer zo lang, ${k} keer zo breed én ${k} keer zo hoog als een kleinere doos. Hoeveel keer zo groot is de inhoud?`,
              opties, goed: plek,
              uitleg: `Inhoud = lengte × breedte × hoogte. Alle drie worden ${k} keer zo groot, dus de inhoud ${k} × ${k} × ${k} = ${uitkomst} keer. Probeer het met een doos van 1 bij 1 bij 1: die wordt ${k} bij ${k} bij ${k} = ${uitkomst}.`
            };
          }
          const [l, b] = r.kies([[10, 15], [4, 6], [8, 12], [5, 10]]);
          return {
            vraag: `Een foto van ${l} bij ${b} cm wordt vergroot: ${k} keer zo lang en ${k} keer zo breed. Hoeveel keer zo groot wordt de oppervlakte?`,
            opties, goed: plek,
            uitleg: `Eerst: ${l} × ${b} = ${l * b} cm². Daarna: ${l * k} × ${b * k} = ${l * b * k * k} cm². Dat is ${k} × ${k} = ${uitkomst} keer zo groot, niet ${k} keer: de lengte én de breedte worden groter.`
          };
        },
        (r) => {
          const schaal = r.kies([25000, 50000, 100000]);
          const km = r.kies([1.5, 2, 3, 4, 5, 7.5]);
          const cm = km * 100000 / schaal;
          return {
            vraag: `Op een kaart met schaal 1 : ${nl(schaal)} wil je een route tekenen die echt ${nl(km)} km lang is. Hoeveel cm wordt die lijn op de kaart?`,
            antwoord: cm,
            na: 'cm',
            uitleg: `1 cm op de kaart is ${nl(schaal)} cm = ${nl(schaal / 100000)} km echt. ${nl(km)} : ${nl(schaal / 100000)} = ${nl(cm)} cm.`
          };
        }
      ],
      makers: [
        (r) => {
          const basis = r.kies([2, 4, 5]);
          const doel = r.kies([3, 6, 8, 10].filter((d) => d !== basis));
          const per = r.kies([25, 50, 75, 100, 125]);
          const wat = r.kies(['pasta', 'bloem', 'rijst', 'kaas']);
          return {
            vraag: `In een recept voor ${basis} personen staat ${nl(basis * per)} gram ${wat}. Hoeveel gram heb je nodig voor ${doel} personen?`,
            antwoord: per * doel,
            na: 'gram',
            uitleg: `Reken eerst uit wat één persoon nodig heeft: ${nl(basis * per)} : ${basis} = ${per} gram. Voor ${doel} personen: ${doel} × ${per} = ${nl(per * doel)} gram.`
          };
        },
        (r) => {
          const schaal = r.kies([25000, 50000, 100000, 200000]);
          const cm = r.getal(2, 9);
          const km = (cm * schaal) / 100000;
          return {
            vraag: `Een kaart heeft schaal 1 : ${nl(schaal)}. Op de kaart is een fietsroute ${cm} cm lang. Hoeveel kilometer is dat echt?`,
            antwoord: km,
            na: 'km',
            uitleg: `1 cm op de kaart is ${nl(schaal)} cm echt. Dat is ${nl(schaal / 100)} m, dus ${nl(schaal / 100000)} km. ${cm} × ${nl(schaal / 100000)} = ${nl(km)} km.`
          };
        },
        (r) => {
          const opties = [[12, 30], [12, 45], [15, 20], [15, 40], [18, 20], [18, 40], [20, 15], [20, 45], [24, 30], [24, 45], [30, 40], [60, 25]];
          const [snelheid, minuten] = r.kies(opties);
          const km = (snelheid * minuten) / 60;
          return {
            vraag: `Lotte fietst met een snelheid van ${snelheid} km per uur. Hoeveel kilometer fietst ze in ${minuten} minuten?`,
            antwoord: km,
            na: 'km',
            uitleg: `Een uur is 60 minuten, en ${minuten} minuten is ${minuten / ggd(minuten, 60)}/${60 / ggd(minuten, 60)} deel van een uur. ${minuten / ggd(minuten, 60)}/${60 / ggd(minuten, 60)} van ${snelheid} km = ${nl(km)} km.`
          };
        },
        (r) => {
          const aantal = r.kies([2, 3, 4]);
          const stuk = r.getal(5, 30) * 25;          // centen
          const doel = r.kies([5, 6, 7, 9, 10].filter((d) => d !== aantal));
          const ding = r.kies(['schriften', 'pennen', 'kaarten', 'bekers']);
          return {
            vraag: `${aantal} ${ding} kosten samen ${euro((aantal * stuk) / 100)}. Wat kosten ${doel} ${ding}?`,
            antwoord: (doel * stuk) / 100,
            voor: '€',
            uitleg: `Eén kost ${euro((aantal * stuk) / 100)} : ${aantal} = ${euro(stuk / 100)}. Dan ${doel} × ${euro(stuk / 100)} = ${euro((doel * stuk) / 100)}.`
          };
        }
      ]
    },
    {
      naam: 'Meten',
      iep: [
        (r) => {
          const m2 = r.kies([0.3, 0.5, 1.2, 2, 0.75, 0.04]);
          return {
            vraag: `Hoeveel cm² is ${nl(m2)} m²?`,
            antwoord: Math.round(m2 * 10000),
            na: 'cm²',
            uitleg: `1 m² is 100 cm × 100 cm = 10.000 cm². Dus ${nl(m2)} × 10.000 = ${nl(Math.round(m2 * 10000))} cm². Niet × 100: bij oppervlakte tel je in het kwadraat.`
          };
        },
        (r) => {
          const fles = r.kies([1, 1.5, 2, 0.75]);
          const glas = r.kies([150, 200, 250]);
          const ml = fles * 1000;
          const antwoord = Math.floor(ml / glas);
          return {
            vraag: `Een fles bevat ${nl(fles)} liter. Hoeveel glazen van ${glas} ml kun je helemaal vullen?`,
            antwoord,
            na: 'glazen',
            uitleg: `${nl(fles)} liter = ${nl(ml)} ml. ${nl(ml)} : ${glas} = ${antwoord}${ml % glas ? ` rest ${ml % glas}. Met die ${ml % glas} ml vul je geen heel glas` : ''}. Dus ${antwoord} glazen.`
          };
        },
        (r) => {
          const vertrek = r.getal(19 * 4, 23 * 4) * 15;
          const duur = r.getal(10, 22) * 15 + r.kies([0, 5, 10]);
          const aankomst = (vertrek + duur) % (24 * 60);
          const klok = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
          const goed = klok(aankomst);
          const fout = [klok((aankomst + 60) % 1440), klok((aankomst + 1440 - 60) % 1440), klok((vertrek + Math.floor(duur / 60) * 100 % 1440 + duur % 60) % 1440)]
            .filter((f, i, l) => f !== goed && l.indexOf(f) === i);
          while (fout.length < 3) fout.push(klok((aankomst + 30 * (fout.length + 1)) % 1440));
          const { opties, goed: plek } = meerkeuze(r, goed, fout.slice(0, 3));
          return {
            vraag: `Een nachtbus vertrekt om ${klok(vertrek)}. De reis duurt ${Math.floor(duur / 60)} uur en ${duur % 60} minuten. Hoe laat komt de bus aan?`,
            opties,
            goed: plek,
            uitleg: `Tel eerst de hele uren erbij, dan de minuten. Na middernacht begin je weer bij 00:00. ${klok(vertrek)} + ${Math.floor(duur / 60)} uur en ${duur % 60} minuten = ${goed}.`
          };
        },
        (r) => {
          const [km, minuten] = r.kies([[12, 150], [9, 120], [6, 90], [15, 180], [10, 150], [21, 210]]);
          const snelheid = km / (minuten / 60);
          return {
            vraag: `Een wandeling van ${km} km duurt ${Math.floor(minuten / 60)} uur${minuten % 60 ? ` en ${minuten % 60} minuten` : ''}. Wat is de gemiddelde snelheid in km per uur?`,
            antwoord: snelheid,
            na: 'km/u',
            uitleg: `${minuten % 60 ? `${Math.floor(minuten / 60)} uur en ${minuten % 60} minuten is ${nl(minuten / 60)} uur. ` : ''}Snelheid = afstand : tijd = ${km} : ${nl(minuten / 60)} = ${nl(snelheid)} km per uur.`
          };
        }
      ],
      makers: [
        (r) => {
          const soorten = [
            { van: 'km', naar: 'm', factor: 1000, getal: () => r.getal(12, 95) / 10 },
            { van: 'm', naar: 'cm', factor: 100, getal: () => r.getal(105, 980) / 100 },
            { van: 'cm', naar: 'm', factor: 0.01, getal: () => r.getal(35, 950) },
            { van: 'm', naar: 'km', factor: 0.001, getal: () => r.getal(3, 95) * 50 }
          ];
          const s = r.kies(soorten);
          const getal = s.getal();
          const antwoord = getal * s.factor;
          return {
            vraag: `Hoeveel ${s.naar} is ${nl(getal)} ${s.van}?`,
            antwoord,
            na: s.naar,
            uitleg: `1 ${s.factor > 1 ? s.van : s.naar} = ${nl(s.factor > 1 ? s.factor : 1 / s.factor)} ${s.factor > 1 ? s.naar : s.van}. Dus je ${s.factor > 1 ? 'doet keer' : 'deelt door'} ${nl(s.factor > 1 ? s.factor : 1 / s.factor)}: ${nl(antwoord)} ${s.naar}.`
          };
        },
        (r) => {
          const soorten = [
            { van: 'liter', naar: 'dl', factor: 10 }, { van: 'liter', naar: 'cl', factor: 100 },
            { van: 'liter', naar: 'ml', factor: 1000 }, { van: 'kg', naar: 'gram', factor: 1000 }
          ];
          const s = r.kies(soorten);
          const getal = r.getal(3, 48) / 4;
          return {
            vraag: `Hoeveel ${s.naar} is ${nl(getal)} ${s.van}?`,
            antwoord: getal * s.factor,
            na: s.naar,
            uitleg: `1 ${s.van} = ${nl(s.factor)} ${s.naar}. ${nl(getal)} × ${nl(s.factor)} = ${nl(getal * s.factor)} ${s.naar}.`
          };
        },
        (r) => {
          const start = r.getal(8 * 12, 16 * 12) * 5;
          const duur = r.getal(7, 34) * 5;
          return {
            vraag: `De film begint om ${tijd(start)} en is afgelopen om ${tijd(start + duur)}. Hoeveel minuten duurt de film?`,
            antwoord: duur,
            na: 'minuten',
            uitleg: `Tel in stapjes: van ${tijd(start)} naar het volgende hele uur, en dan verder tot ${tijd(start + duur)}. Samen is dat ${duur} minuten${duur >= 60 ? ` (${Math.floor(duur / 60)} uur en ${duur % 60} minuten)` : ''}.`
          };
        },
        (r) => {
          let gram = r.getal(3, 19) * 250;
          if (gram % 1000 === 0) gram += 250;
          return {
            vraag: `Een pak meel weegt ${nl(gram)} gram. Hoeveel kilo is dat?`,
            antwoord: gram / 1000,
            na: 'kg',
            uitleg: `1 kg = 1.000 gram. Dus ${nl(gram)} : 1.000 = ${nl(gram / 1000)} kg.`
          };
        }
      ]
    },
    {
      naam: 'Meetkunde en verbanden',
      iep: [
        (r) => {
          const l = r.getal(6, 10), b = r.getal(4, 7);
          const el = r.getal(2, l - 3), eb = r.getal(1, b - 2);
          const antwoord = l * b - el * eb;
          return {
            vraag: `Een kamer heeft de vorm van een L. Het is een rechthoek van ${l} bij ${b} meter, waar in één hoek een stuk van ${el} bij ${eb} meter uit is gehaald. Hoeveel m² vloer heeft de kamer?`,
            antwoord,
            na: 'm²',
            uitleg: `Reken de grote rechthoek uit en haal het stuk eraf. ${l} × ${b} = ${l * b} m². ${el} × ${eb} = ${el * eb} m². ${l * b} − ${el * eb} = ${antwoord} m².`
          };
        },
        (r) => {
          const blok = r.kies([5, 10]);
          const [l, b, h] = r.kies(blok === 5 ? [[30, 20, 10], [25, 15, 10], [40, 20, 15], [20, 20, 20]] : [[60, 40, 30], [50, 30, 20], [40, 40, 30]]);
          const antwoord = (l / blok) * (b / blok) * (h / blok);
          return {
            vraag: `Een doos is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Hoeveel kubusjes van ${blok} bij ${blok} bij ${blok} cm passen er precies in?`,
            antwoord,
            na: 'kubusjes',
            uitleg: `In de lengte passen er ${l} : ${blok} = ${l / blok}, in de breedte ${b / blok} en in de hoogte ${h / blok}. ${l / blok} × ${b / blok} × ${h / blok} = ${antwoord} kubusjes.`
          };
        },
        (r) => {
          const aantal = r.kies([3, 4]);
          const gem = r.kies([6, 6.5, 7, 7.5]);
          const doel = gem + r.kies([0.2, 0.3, 0.5]);
          const nodig = Math.round((doel * (aantal + 1) - gem * aantal) * 10) / 10;
          if (nodig > 10 || nodig < 1) return { vraag: `Na 4 toetsen heeft Sem gemiddeld een 7. Welk cijfer moet hij voor de vijfde toets halen om gemiddeld een 7,2 te staan?`, antwoord: 8, uitleg: 'Na 4 toetsen heeft hij samen 4 × 7 = 28 punten. Voor gemiddeld 7,2 na 5 toetsen heb je 5 × 7,2 = 36 punten nodig. 36 − 28 = 8.' };
          return {
            vraag: `Na ${aantal} toetsen heeft Sem gemiddeld een ${nl(gem)}. Welk cijfer moet hij voor de volgende toets halen om gemiddeld een ${nl(doel)} te staan?`,
            antwoord: nodig,
            uitleg: `Na ${aantal} toetsen heeft hij samen ${aantal} × ${nl(gem)} = ${nl(aantal * gem)} punten. Voor gemiddeld ${nl(doel)} na ${aantal + 1} toetsen heb je ${aantal + 1} × ${nl(doel)} = ${nl(doel * (aantal + 1))} punten nodig. ${nl(doel * (aantal + 1))} − ${nl(aantal * gem)} = ${nl(nodig)}.`
          };
        },
        (r) => {
          // Een dienstregeling lezen en ermee rekenen.
          const haltes = r.schud(['Station', 'Markt', 'Ziekenhuis', 'Strand', 'Zwembad', 'School', 'Bibliotheek', 'Dierentuin']).slice(0, 5);
          let t = r.getal(7 * 60 + 5, 16 * 60 + 40);
          const tijden = haltes.map(() => { const nu = t; t += r.getal(7, 19); return nu; });
          const klok = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
          const van = r.getal(0, 2);
          const tot = r.getal(van + 2, 4);
          const lijn = r.getal(2, 48);
          const antwoord = tijden[tot] - tijden[van];
          return {
            vraag: `Bus ${lijn} rijdt zo: ${haltes.map((h, i) => `${h} ${klok(tijden[i])}`).join(' – ')}. Hoeveel minuten duurt de rit van halte ${haltes[van]} naar halte ${haltes[tot]}?`,
            antwoord,
            na: 'minuten',
            uitleg: `${haltes[van]} ${klok(tijden[van])}, ${haltes[tot]} ${klok(tijden[tot])}. ${Math.floor(tijden[van] / 60) !== Math.floor(tijden[tot] / 60)
              ? `Tel via het hele uur: tot ${klok(Math.ceil(tijden[van] / 60) * 60)} is ${Math.ceil(tijden[van] / 60) * 60 - tijden[van]} minuten, daarna nog ${tijden[tot] - Math.ceil(tijden[van] / 60) * 60}. Samen ${antwoord} minuten.`
              : `Dat is ${antwoord} minuten.`} De haltes ertussen maken niet uit.`
          };
        }
      ],
      makers: [
        (r) => {
          const l = r.getal(6, 18);
          const b = r.getal(3, l - 1);
          return {
            vraag: `Een tuin is ${l} meter lang en ${b} meter breed. Hoeveel vierkante meter (m²) is de tuin?`,
            antwoord: l * b,
            na: 'm²',
            uitleg: `Oppervlakte = lengte × breedte = ${l} × ${b} = ${l * b} m².`
          };
        },
        (r) => {
          const l = r.getal(8, 30);
          const b = r.getal(4, l - 2);
          return {
            vraag: `Om een rechthoekig weiland van ${l} bij ${b} meter komt een hek. Hoeveel meter hek is er nodig?`,
            antwoord: 2 * (l + b),
            na: 'm',
            uitleg: `Het hek gaat helemaal rond: dat is de omtrek. ${l} + ${b} + ${l} + ${b} = ${2 * (l + b)} meter.`
          };
        },
        (r) => {
          const [l, b, h] = r.kies([[50, 30, 40], [40, 25, 30], [60, 30, 50], [80, 40, 50], [50, 20, 30], [100, 40, 50]]);
          const liter = (l * b * h) / 1000;
          return {
            vraag: `Een aquarium is ${l} cm lang, ${b} cm breed en ${h} cm hoog. Hoeveel liter water past erin?`,
            antwoord: liter,
            na: 'liter',
            uitleg: `Inhoud = ${l} × ${b} × ${h} = ${nl(l * b * h)} cm³. 1 liter = 1.000 cm³, dus ${nl(l * b * h)} : 1.000 = ${nl(liter)} liter.`
          };
        },
        (r) => {
          const aantal = 5;
          let scores = Array.from({ length: aantal }, () => r.getal(4, 10));
          const rest = scores.reduce((a, b) => a + b, 0) % aantal;
          if (rest) scores[0] = scores[0] - rest < 4 ? scores[0] + (aantal - rest) : scores[0] - rest;
          const som = scores.reduce((a, b) => a + b, 0);
          return {
            vraag: `Noor haalde deze cijfers: ${scores.join(', ')}. Wat is haar gemiddelde cijfer?`,
            antwoord: som / aantal,
            uitleg: `Tel alles op: ${scores.join(' + ')} = ${som}. Deel door het aantal cijfers: ${som} : ${aantal} = ${nl(som / aantal)}.`
          };
        },
        (r) => {
          const dagen = ['ma', 'di', 'wo', 'do', 'vr'];
          const temps = dagen.map(() => r.getal(2, 18));   // geen negatieve getallen: die zijn 2F
          const max = Math.max(...temps);
          const min = Math.min(...temps);
          return {
            vraag: `De temperatuur om 7 uur 's ochtends: ${dagen.map((d, i) => `${d} ${nl(temps[i])} °C`).join(', ')}. Hoeveel graden verschil is er tussen de warmste en de koudste ochtend?`,
            antwoord: max - min,
            na: 'graden',
            uitleg: `De warmste ochtend was ${nl(max)} °C, de koudste ${nl(min)} °C. ${min < 0 && max > 0 ? `Van ${nl(min)} naar 0 is ${-min} graden, en van 0 naar ${max} is ${max}. Samen ${max - min} graden.` : `Het verschil is ${max - min} graden.`}`
          };
        }
      ]
    }
  ];

  /* ------------------------------------------------------------------ */
  /*  Plus-sommen: nog een stapje moeilijker (vanaf 7 december)          */
  /* ------------------------------------------------------------------ */
  // Per domein twee makers met meer stappen, terugrekenen, of twee dingen
  // tegelijk (een breuk van wat over is, procenten én een breuk). Ze komen
  // vanaf dag 49 elke dag twee keer voor; zie vanDag. De niveaus staan in
  // mochi-pittig.js.
  const breuk = (t, n) => { const g = ggd(t, n); return n / g === 1 ? `${t / g}` : `${t / g}/${n / g}`; };
  const PLUS = {
    Getallen: [
      (r) => {
        const begin = r.getal(2, 6);
        const zakt1 = r.getal(4, 8);
        const zakt2 = r.getal(3, 6);
        const antwoord = begin - zakt1 - zakt2;
        return {
          vraag: `Om zes uur 's avonds is het ${begin} °C. Tot middernacht wordt het ${zakt1} graden kouder, en daarna tot de ochtend nog eens ${zakt2} graden. Hoeveel graden is het 's ochtends?`,
          antwoord,
          na: '°C',
          uitleg: `${begin} − ${zakt1} = ${nl(begin - zakt1)}, en dan nog ${zakt2} eraf: ${nl(antwoord)} °C. Onder nul tel je verder naar beneden: −1, −2, −3 … Een min typ je met het streepje.`
        };
      },
      (r) => {
        const getal = r.getal(6, 25);
        const keer = r.kies([3, 4, 6, 7]);
        const plus = r.getal(11, 39);
        const uit = getal * keer + plus;
        return {
          vraag: `Ik denk aan een getal. Ik doe het keer ${keer}, en dan tel ik er ${plus} bij op. Dan krijg ik ${uit}. Aan welk getal dacht ik?`,
          antwoord: getal,
          uitleg: `Reken terug, en doe alles andersom: eerst ${plus} eraf (${uit} − ${plus} = ${uit - plus}), dan delen door ${keer} (${uit - plus} : ${keer} = ${getal}). Controle: ${getal} × ${keer} + ${plus} = ${uit}.`
        };
      }
    ],
    Bewerkingen: [
      (r) => {
        const kinderen = r.kies([24, 26, 28, 30]);
        const doel = r.kies([400, 450, 500, 600]);
        const perKind = r.getal(4, 11);
        const al = doel - kinderen * perKind;
        return {
          vraag: `De ${kinderen} kinderen van groep 8 sparen samen ${euro(doel)} voor het eindfeest. Er zit al ${euro(al)} in de pot. De rest betalen ze samen, iedereen hetzelfde. Hoeveel moet elk kind nog meenemen?`,
          antwoord: perKind,
          voor: '€',
          uitleg: `Eerst wat er nog nodig is: ${euro(doel)} − ${euro(al)} = ${euro(doel - al)}. Dat delen door ${kinderen} kinderen: ${nl(doel - al)} : ${kinderen} = ${perKind}. Elk kind neemt ${euro(perKind)} mee.`
        };
      },
      (r) => {
        const c = r.getal(3, 9);
        const b = r.getal(2, 9);
        const a = b + r.getal(3, 12);
        const e = r.kies([2, 3, 4, 5]);
        const d = e * r.getal(2, 9);
        const antwoord = (a - b) * c - d / e;
        return {
          vraag: `Reken uit: (${a} − ${b}) × ${c} − ${d} : ${e}`,
          antwoord,
          uitleg: `Eerst wat tussen de haakjes staat: ${a} − ${b} = ${a - b}. Dan keer en delen: ${a - b} × ${c} = ${(a - b) * c} en ${d} : ${e} = ${d / e}. Als laatste min: ${(a - b) * c} − ${d / e} = ${nl(antwoord)}.`
        };
      }
    ],
    Kommagetallen: [
      (r) => {
        // Prijs per liter vergelijken. De literprijzen zijn veelvouden van
        // 4 cent, zodat ook 0,75 liter een prijs in hele centen heeft.
        const [la, lb] = r.kies([[1.5, 2], [0.75, 1.5], [2, 2.5], [1.5, 2.5], [0.75, 2]]);
        const pa = 4 * r.getal(28, 45);
        const verschil = 4 * r.getal(2, 6);
        const pb = pa - verschil;
        return {
          vraag: `Fles A: ${nl(la)} liter appelsap voor ${euro((pa * la) / 100)}. Fles B: ${nl(lb)} liter voor ${euro((pb * lb) / 100)}. Hoeveel cent per liter is fles B goedkoper?`,
          antwoord: verschil,
          na: 'cent',
          uitleg: `Reken bij allebei de prijs voor 1 liter uit. A: ${euro((pa * la) / 100)} : ${nl(la)} = ${euro(pa / 100)}. B: ${euro((pb * lb) / 100)} : ${nl(lb)} = ${euro(pb / 100)}. Het verschil is ${verschil} cent per liter.`
        };
      },
      (r) => {
        const doel = r.kies([2, 3, 5]);
        const goedStap = r.kies([0.01, 0.009, 0.008]);
        const goedGetal = Math.round((doel + (r.getal(0, 1) ? goedStap : -goedStap)) * 1000) / 1000;
        const fouten = r.schud([
          Math.round((doel - 0.1) * 1000) / 1000,
          Math.round((doel + 0.09) * 1000) / 1000,
          Math.round((doel - 0.05) * 1000) / 1000,
          Math.round((doel + 0.2) * 1000) / 1000
        ]).slice(0, 3);
        const { opties, goed } = meerkeuze(r, nl(goedGetal), fouten.map((f) => nl(f)));
        const dichtste = fouten.slice().sort((a, b) => Math.abs(a - doel) - Math.abs(b - doel))[0];
        return {
          vraag: `Welk getal ligt het dichtst bij ${doel}?`,
          opties,
          goed,
          uitleg: `Reken bij elk getal uit hoe ver het van ${doel} af ligt. ${nl(goedGetal)} scheelt maar ${nl(Math.abs(goedGetal - doel), 3)}; ${nl(dichtste)} scheelt al ${nl(Math.abs(dichtste - doel), 3)}. Twijfel je? Maak de getallen even lang: ${nl(goedGetal, 3)} en ${nl(dichtste, 3)}.`
        };
      }
    ],
    Breuken: [
      (r) => {
        const [a, b] = r.kies([[1, 3], [1, 4], [2, 5], [1, 5], [3, 8]]);
        const c = r.kies([2, 3]);
        const wat = r.kies(['pizza', 'taart', 'reep chocola']);
        const goedT = (b - a) * (c - 1);
        const goedN = b * c;
        const goedB = breuk(goedT, goedN);
        const kandidaten = [breuk(b - a, b), breuk(b - a, b * c), breuk(Math.max(b * c - a * c - b, 1), b * c), breuk(a * c + (b - a), b * c)];
        const fout = [...new Set(kandidaten)].filter((f) => f !== goedB).slice(0, 3);
        const { opties, goed } = meerkeuze(r, goedB, fout);
        return {
          vraag: `Sem eet ${a}/${b} deel van een ${wat}. Van wat er over is, eet Noor ${c === 2 ? 'de helft' : '1/3 deel'}. Welk deel van de hele ${wat} is er dan nog over?`,
          opties,
          goed,
          uitleg: `Na Sem is er ${breuk(b - a, b)} over. Noor eet daar ${c === 2 ? 'de helft' : '1/3 deel'} van, dus er blijft ${c === 2 ? 'de helft' : '2/3 deel'} van ${breuk(b - a, b)} over: ${c - 1}/${c} × ${b - a}/${b} = ${goedT}/${goedN}${goedB !== `${goedT}/${goedN}` ? ` = ${goedB}` : ''}. Let op: Noor eet een deel van wat óver is, niet van de hele ${wat}.`
        };
      },
      (r) => {
        const [t1, n1, t2, n2] = r.kies([[3, 4, 2, 3], [2, 3, 3, 4], [3, 5, 1, 2], [2, 5, 3, 4], [5, 6, 2, 3]]);
        const deel = n1 * n2 / ggd(n1, n2);
        const geheel = deel * r.getal(2, 5);
        const bekend = (geheel * t1) / n1;
        const antwoord = (geheel * t2) / n2;
        return {
          vraag: `${t1}/${n1} deel van een getal is ${bekend}. Hoeveel is ${t2}/${n2} deel van dat getal?`,
          antwoord,
          uitleg: `Eerst het hele getal. ${t1}/${n1} deel is ${bekend}, dus 1/${n1} deel is ${bekend} : ${t1} = ${bekend / t1}, en het hele getal is ${n1} × ${bekend / t1} = ${geheel}. Dan ${t2}/${n2} deel daarvan: ${geheel} : ${n2} = ${geheel / n2}, × ${t2} = ${antwoord}.`
        };
      }
    ],
    Procenten: [
      (r) => {
        const [prijs, aan, maanden] = r.kies([[480, 25, 6], [600, 20, 8], [360, 25, 9], [800, 10, 12], [450, 20, 6], [720, 25, 9]]);
        const rest = prijs * (100 - aan) / 100;
        return {
          vraag: `Een fiets kost ${euro(prijs)}. Je betaalt eerst ${aan}% meteen, en de rest in ${maanden} gelijke bedragen per maand. Hoeveel betaal je per maand?`,
          antwoord: rest / maanden,
          voor: '€',
          uitleg: `${aan}% van ${euro(prijs)} is ${euro(prijs * aan / 100)}. Dan is er nog ${euro(prijs)} − ${euro(prijs * aan / 100)} = ${euro(rest)} over. Verdeeld over ${maanden} maanden: ${nl(rest)} : ${maanden} = ${euro(rest / maanden)}.`
        };
      },
      (r) => {
        const totaal = r.kies([30, 60, 45, 90]);
        const procent = totaal % 10 === 0 ? r.kies([20, 30, 40]) : r.kies([20, 40]);
        const [bt, bn] = r.kies([[1, 3], [1, 5], [1, 3]]);
        const a = (totaal * procent) / 100;
        const b = (totaal * bt) / bn;
        if (!Number.isInteger(a) || !Number.isInteger(b) || a + b >= totaal) {
          return { vraag: 'Groep 8 heeft 30 kinderen. 40% gaat naar de havo en 1/3 deel naar het vwo. De rest gaat naar het vmbo. Hoeveel kinderen gaan naar het vmbo?', antwoord: 8, na: 'kinderen', uitleg: '40% van 30 = 12 en 1/3 van 30 = 10. Samen 22, dus 30 − 22 = 8 kinderen gaan naar het vmbo.' };
        }
        return {
          vraag: `Op een school zitten ${totaal} kinderen in groep 8. ${procent}% gaat naar de havo en ${bt}/${bn} deel naar het vwo. De rest gaat naar het vmbo. Hoeveel kinderen gaan naar het vmbo?`,
          antwoord: totaal - a - b,
          na: 'kinderen',
          uitleg: `${procent}% van ${totaal} = ${a} (havo). ${bt}/${bn} van ${totaal} = ${b} (vwo). Samen ${a + b}, dus ${totaal} − ${a + b} = ${totaal - a - b} kinderen gaan naar het vmbo.`
        };
      }
    ],
    Verhoudingen: [
      (r) => {
        const snelheid = r.kies([60, 72, 80, 90, 120]);
        const uren = r.kies([2, 3]);
        const km2Opties = [40, 60, 100, 120, 150, 200, 210, 240, 300].filter((k) => (k * 60) % snelheid === 0 && k !== snelheid * uren);
        const km2 = r.kies(km2Opties);
        const minuten = (km2 * 60) / snelheid;
        return {
          vraag: `Mama rijdt ${snelheid * uren} km in ${uren} uur. Hoeveel minuten doet ze, met dezelfde snelheid, over ${km2} km?`,
          antwoord: minuten,
          na: 'minuten',
          uitleg: `Eerst de snelheid: ${snelheid * uren} : ${uren} = ${snelheid} km per uur. Over ${km2} km doet ze dan ${km2} : ${snelheid} = ${breuk(km2, snelheid)} uur. Een uur is 60 minuten: ${breuk(km2, snelheid)} × 60 = ${minuten} minuten.`
        };
      },
      (r) => {
        const [a, b] = r.kies([[2, 3], [3, 5], [1, 4], [3, 4], [2, 5]]);
        const k = r.getal(4, 15);
        const totaal = (a + b) * k;
        return {
          vraag: `Lotte en Daan verdienen samen ${euro(totaal)} met sneeuwruimen. Ze verdelen het geld in de verhouding ${a} : ${b}. Daan krijgt het grootste deel. Hoeveel krijgt Daan?`,
          antwoord: b * k,
          voor: '€',
          uitleg: `${a} : ${b} betekent: samen ${a + b} gelijke delen. Eén deel is ${euro(totaal)} : ${a + b} = ${euro(k)}. Daan krijgt ${b} delen: ${b} × ${euro(k)} = ${euro(b * k)}.`
        };
      }
    ],
    Meten: [
      (r) => {
        const km = r.kies([1.2, 2.5, 0.8, 1.75, 3.4]);
        const m = r.getal(12, 95) * 10;
        const cm = r.getal(3, 80) * 100;
        const antwoord = Math.round(km * 1000 + m + cm / 100);
        return {
          vraag: `Tel op: ${nl(km)} km + ${m} m + ${nl(cm)} cm. Hoeveel meter is dat samen?`,
          antwoord,
          na: 'm',
          uitleg: `Maak eerst alles meter. ${nl(km)} km = ${nl(km * 1000)} m. ${nl(cm)} cm = ${nl(cm / 100)} m (100 cm is 1 m). Samen: ${nl(km * 1000)} + ${m} + ${nl(cm / 100)} = ${nl(antwoord)} m.`
        };
      },
      (r) => {
        const ml = r.kies([5, 10, 15, 20, 25]);
        const uren = r.kies([24, 12, 10]);
        const totaalMl = ml * 60 * uren;
        return {
          vraag: `Een kraan lekt ${ml} ml water per minuut. Hoeveel liter water is dat in ${uren === 24 ? 'een hele dag (24 uur)' : `${uren} uur`}?`,
          antwoord: totaalMl / 1000,
          na: 'liter',
          uitleg: `In een uur lekt er ${ml} × 60 = ${nl(ml * 60)} ml. In ${uren} uur is dat ${nl(ml * 60)} × ${uren} = ${nl(totaalMl)} ml. 1 liter is 1000 ml, dus ${nl(totaalMl)} : 1000 = ${nl(totaalMl / 1000)} liter.`
        };
      }
    ],
    'Meetkunde en verbanden': [
      (r) => {
        const zijde = r.getal(5, 14);
        return {
          vraag: `Een vierkant heeft een omtrek van ${zijde * 4} cm. Wat is de oppervlakte van dat vierkant?`,
          antwoord: zijde * zijde,
          na: 'cm²',
          uitleg: `Een vierkant heeft vier even lange zijden. Eén zijde is dus ${zijde * 4} : 4 = ${zijde} cm. De oppervlakte is ${zijde} × ${zijde} = ${zijde * zijde} cm². Pas op: omtrek is de rand, oppervlakte is wat erbinnen past.`
        };
      },
      (r) => {
        const per = r.kies([1.5, 2, 2.5, 0.5]);
        const uren = r.getal(4, 12);
        const over = r.kies([4, 6, 8, 9, 10]);
        const lengte = over + per * uren;
        return {
          vraag: `Een kerstkaars is ${nl(lengte)} cm lang. Elk uur dat hij brandt, wordt hij ${nl(per)} cm korter. Na hoeveel uur branden is de kaars nog ${over} cm lang?`,
          antwoord: uren,
          na: 'uur',
          uitleg: `Er moet ${nl(lengte)} − ${over} = ${nl(lengte - over)} cm af. Per uur gaat er ${nl(per)} cm af: ${nl(lengte - over)} : ${nl(per)} = ${uren} uur.`
        };
      }
    ]
  };

  /* ------------------------------------------------------------------ */
  /*  Verhaalsommen (vanaf VERHAAL_VANAF)                                */
  /* ------------------------------------------------------------------ */
  // Vanaf 27 december zijn de IEP-sommen van getallen, bewerkingen,
  // kommagetallen en breuken verhaalsommen, zoals op de doorstroomtoets:
  // een situatie, soms een gegeven dat je niet nodig hebt, en een vraag die
  // niet meteen zegt welke som het is (hoeveel busjes heb je minstens nodig,
  // hoeveel houd je over, hoeveel moet je nog). De kale sommen blijven als
  // 🧱 basis. Elke maker heeft een paar verhalen, zodat dezelfde situatie
  // niet steeds terugkomt.
  const NAMEN = ['Noor', 'Daan', 'Sem', 'Lotte', 'Finn', 'Yara', 'Milan', 'Sara', 'Bram', 'Fenna', 'Jesse', 'Liv'];
  const uur = (min) => `${Math.floor(min / 60) % 24}:${String(min % 60).padStart(2, '0')}`;
  const kgv = (a, b) => (a * b) / ggd(a, b);

  const VERHAAL = {
    Getallen: [
      // Delen met rest: naar boven afronden.
      (r) => {
        const v = r.getal(0, 2);
        const per = v === 0 ? r.getal(7, 9) : v === 1 ? r.kies([6, 8]) : r.kies([12, 15, 16]);
        let totaal = v === 0 ? r.getal(56, 70) : v === 1 ? r.getal(75, 110) : r.getal(130, 220);
        if (totaal % per === 0) totaal += 1;
        const heel = Math.floor(totaal / per), rest = totaal % per, antwoord = heel + 1;
        const kinderen = totaal - r.getal(4, 7);
        const vraag = [
          `Groep 8 gaat op kamp met ${kinderen} kinderen en ${totaal - kinderen} begeleiders. Het kamp duurt drie dagen. In een busje passen ${per} personen, de chauffeur niet meegerekend. Hoeveel busjes zijn er minstens nodig?`,
          `Op het eindfeest komen ${totaal} gasten. Aan een tafel kunnen ${per} mensen zitten. Het feest duurt van 19:00 tot 23:00 uur. Hoeveel tafels moeten er minstens klaarstaan?`,
          `De bibliotheek verhuist ${totaal} boeken naar een nieuw gebouw. In een doos passen ${per} boeken. Een lege doos weegt 400 gram. Hoeveel dozen zijn er minstens nodig?`
        ][v];
        const wat = ['busjes', 'tafels', 'dozen'][v];
        return {
          vraag, antwoord, na: wat,
          uitleg: `${totaal}${v === 0 ? ` (${kinderen} + ${totaal - kinderen})` : ''} : ${per} = ${heel} rest ${rest}. Met ${heel} ${wat} blijven er nog ${rest} over, en die moeten ook ergens heen. Dus ${antwoord} ${wat}. ${['Hoe lang het kamp duurt', 'Hoe laat het feest is', 'Hoe zwaar een doos is'][v]}, heb je niet nodig.`
        };
      },
      // Afronden in een krantenbericht.
      (r) => {
        const v = r.getal(0, 1);
        const getal = v === 0 ? r.getal(12001, 49999) : r.getal(101001, 989999);
        const op = v === 0 ? 100 : 1000;
        const antwoord = Math.round(getal / op) * op;
        const plek = op === 100 ? 'honderdtallen' : 'duizendtallen';
        const vraag = v === 0
          ? `Voetbalclub De Zwaluwen had dit seizoen in ${r.getal(14, 19)} thuiswedstrijden samen ${nl(getal)} bezoekers. In de krant staat het aantal afgerond op ${plek}. Welk getal staat er in de krant?`
          : `Een filmpje van ${r.kies(['Noor', 'Daan', 'Sem', 'Liv'])} is ${nl(getal)} keer bekeken. Het is ${r.getal(3, 9)} minuten lang. Op de website staat het aantal keer bekeken afgerond op ${plek}. Welk getal staat er?`;
        const cijfer = Math.floor(getal / (op / 10)) % 10;
        return {
          vraag, antwoord,
          uitleg: `Afronden op ${plek}: kijk naar het cijfer rechts daarvan. Dat is een ${cijfer}: ${cijfer >= 5 ? '5 of meer, dus naar boven' : 'minder dan 5, dus naar beneden'}. ${nl(getal)} wordt ${nl(antwoord)}. Het aantal ${v === 0 ? 'wedstrijden' : 'minuten'} heb je niet nodig.`
        };
      },
      // Rekenen met jaartallen.
      (r) => {
        const v = r.getal(0, 1);
        if (v === 0) {
          const naam = r.kies(NAMEN);
          const geboren = r.getal(1948, 1960);
          const later = r.getal(50, 56);
          const kind = geboren + later;
          const antwoord = 2027 - kind;
          return {
            vraag: `De opa van ${naam} is geboren in ${geboren}. ${naam} is ${later} jaar later geboren dan opa. Opa heeft vier kleinkinderen. Hoe oud wordt ${naam} in 2027?`,
            antwoord, na: 'jaar',
            uitleg: `Eerst het geboortejaar van ${naam}: ${geboren} + ${later} = ${kind}. Dan de leeftijd in 2027: 2027 − ${kind} = ${antwoord} jaar. Dat opa vier kleinkinderen heeft, doet er niet toe.`
          };
        }
        const bouw = r.getal(1210, 1490);
        const verbouw = bouw + r.getal(180, 420);
        const antwoord = verbouw - bouw;
        return {
          vraag: `Een kasteel werd gebouwd in ${bouw}. In ${verbouw} kreeg het een nieuwe toren. Sinds 1975 is het een museum. Hoeveel jaar stond het kasteel er al toen de nieuwe toren kwam?`,
          antwoord, na: 'jaar',
          uitleg: `Het gaat om de tijd tussen de bouw en de nieuwe toren: ${verbouw} − ${bouw} = ${antwoord} jaar. Handig: tel eerst door naar een rond jaartal. 1975 heb je niet nodig.`
        };
      },
      // Een getal in woorden, en dan verdelen.
      (r) => {
        const prijzen = [['twee miljoen vierhonderdduizend', 2400000], ['vijf miljoen tweehonderdduizend', 5200000], ['drie miljoen zeshonderdduizend', 3600000],
          ['een miljoen achthonderdduizend', 1800000], ['zes miljoen driehonderdduizend', 6300000], ['vier miljoen achthonderdduizend', 4800000]];
        const [woorden, bedrag] = r.kies(prijzen);
        const winnaars = r.kies([2, 3, 4, 6].filter((k) => bedrag % k === 0));
        const antwoord = bedrag / winnaars;
        return {
          vraag: `De hoofdprijs van een loterij is ${woorden} euro. Er zijn ${winnaars} winnaars, die de prijs eerlijk delen. Hoeveel euro krijgt elke winnaar?`,
          antwoord, voor: '€',
          uitleg: `Schrijf het bedrag eerst als getal: ${woorden} = ${nl(bedrag)}. Dan delen: ${nl(bedrag)} : ${winnaars} = ${nl(antwoord)}. Tip: reken met duizendtallen: ${nl(bedrag / 1000)} : ${winnaars} = ${nl(antwoord / 1000)} duizend.`
        };
      }
    ],
    Bewerkingen: [
      // Keer, en dan iets eraf.
      (r) => {
        const v = r.getal(0, 1);
        const rijen = r.getal(16, 28), per = r.getal(14, 24), weg = r.getal(23, 61);
        const totaal = rijen * per, antwoord = totaal - weg;
        const vraag = v === 0
          ? `Een theaterzaal heeft ${rijen} rijen met elk ${per} stoelen. Een kaartje kost € ${r.getal(9, 15)}. Bij de voorstelling van vanavond blijven ${weg} stoelen leeg. Hoeveel mensen zitten er in de zaal?`
          : `Boer Jansen plant ${rijen} rijen met elk ${per} kroppen sla. Een week later hebben de slakken er ${weg} opgegeten. Het veld is 40 meter lang. Hoeveel kroppen sla zijn er nog over?`;
        return {
          vraag, antwoord, na: v === 0 ? 'mensen' : 'kroppen',
          uitleg: `Eerst hoeveel er in totaal zijn: ${rijen} × ${per} = ${totaal} (bijvoorbeeld ${rijen} × ${per - (per % 10)} = ${rijen * (per - (per % 10))} en ${rijen} × ${per % 10} = ${rijen * (per % 10)}). Dan ${totaal} − ${weg} = ${antwoord}. ${v === 0 ? 'De prijs van een kaartje' : 'De lengte van het veld'} heb je niet nodig.`
        };
      },
      // Delen met rest: wat houd je over, of hoeveel kun je kopen?
      (r) => {
        const naam = r.kies(NAMEN);
        const prijs = r.getal(6, 9);
        let geld = r.getal(40, 95);
        if (geld % prijs === 0) geld += 1;
        const aantal = Math.floor(geld / prijs), rest = geld % prijs;
        const overVraag = r.getal(0, 1) === 1;
        return {
          vraag: `${naam} heeft € ${geld} gespaard. Een kaartje voor het zwembad kost € ${prijs}. ${naam} koopt zo veel mogelijk kaartjes. ${overVraag ? `Hoeveel euro houdt ${naam} over?` : 'Hoeveel kaartjes zijn dat?'}`,
          antwoord: overVraag ? rest : aantal, ...(overVraag ? { voor: '€' } : { na: 'kaartjes' }),
          uitleg: `${geld} : ${prijs} = ${aantal} rest ${rest}. ${naam} kan ${aantal} kaartjes kopen (${aantal} × € ${prijs} = € ${aantal * prijs})${overVraag ? `, en houdt € ${geld} − € ${aantal * prijs} = € ${rest} over` : `. Voor nog een kaartje is de € ${rest} die overblijft te weinig`}.`
        };
      },
      // Een patroon dat steeds terugkomt.
      (r) => {
        const v = r.getal(0, 2);
        const [a, b] = r.kies([[2, 4], [3, 2], [2, 5], [1, 3], [3, 5], [4, 2]]);
        const keer = r.getal(8, 20), totaal = (a + b) * keer;
        const vraagA = r.getal(0, 1) === 1;
        const [x, y, ding, meer] = [
          ['zwarte', 'rode', 'tegels', 'Een tegel is 30 bij 30 cm.'],
          ['blauwe', 'witte', 'kralen', 'De ketting is 45 cm lang.'],
          ['tulpen', 'narcissen', 'bloembollen', 'Ze plant ze in oktober.']
        ][v];
        const begin = [
          `Op een terras ligt steeds een rij van ${a} ${x} en ${b} ${y} tegels, en dat telkens opnieuw. ${meer} Het hele terras heeft ${totaal} ${ding}.`,
          `Yara rijgt een ketting: steeds ${a} ${x} en dan ${b} ${y} kralen. ${meer} Er zitten ${totaal} kralen aan de ketting.`,
          `Oma plant in een lange rij steeds ${a} ${x} en dan ${b} ${y}. ${meer} Ze plant ${totaal} ${ding}.`
        ][v];
        const kleur = vraagA ? x : y;
        const antwoord = (vraagA ? a : b) * keer;
        return {
          vraag: `${begin} Hoeveel ${kleur}${v === 2 ? '' : ` ${ding}`} zijn het?`,
          antwoord,
          uitleg: `Eén keer het patroon is ${a} + ${b} = ${a + b} ${ding}. Dat past ${totaal} : ${a + b} = ${keer} keer. Elke keer zitten er ${vraagA ? a : b} ${kleur} in: ${vraagA ? a : b} × ${keer} = ${antwoord}. ${['De maat van een tegel', 'De lengte van de ketting', 'De maand waarin ze plant'][v]} heb je niet nodig.`
        };
      },
      // Terugrekenen: hoeveel per week?
      (r) => {
        const naam = r.kies(NAMEN);
        const had = r.getal(15, 60), weken = r.getal(6, 12), per = r.getal(3, 9);
        const heeft = had + weken * per;
        return {
          vraag: `${naam} had al € ${had} in de spaarpot. Daarna spaart ${naam} elke week hetzelfde bedrag. De broer van ${naam} spaart € ${per + r.getal(1, 3)} per week. Na ${weken} weken zit er € ${heeft} in de spaarpot van ${naam}. Hoeveel euro spaart ${naam} per week?`,
          antwoord: per, voor: '€',
          uitleg: `Eerst wat er in die weken bij is gekomen: € ${heeft} − € ${had} = € ${heeft - had}. Dat is in ${weken} weken gespaard: ${heeft - had} : ${weken} = ${per}. Wat de broer spaart, heb je niet nodig.`
        };
      }
    ],
    Kommagetallen: [
      // Het gemiddelde.
      (r) => {
        const v = r.getal(0, 2);
        const aantal = v === 0 ? 4 : 3;
        const [min, max, stap] = [[250, 600, 25], [280, 420, 1], [820, 1180, 1]][v];
        const gem = Math.round(r.getal(min + 40, max - 40) / (v === 0 ? 5 : 1)) * (v === 0 ? 5 : 1);   // in honderdsten
        let waarden;
        for (let poging = 0; poging < 50; poging++) {
          waarden = Array.from({ length: aantal - 1 }, () => Math.round(r.getal(min, max) / stap) * stap);
          const laatste = gem * aantal - waarden.reduce((s, w) => s + w, 0);
          if (laatste >= min && laatste <= max) { waarden.push(laatste); break; }
          waarden = null;
        }
        if (!waarden) waarden = Array(aantal).fill(gem);
        const som = waarden.reduce((s, w) => s + w, 0);
        const toon = (w) => (v === 0 ? euro(w / 100) : `${nl(w / 100, 2)} ${v === 1 ? 'm' : 'seconden'}`);
        const lijst = waarden.map(toon);
        const opsomming = `${lijst.slice(0, -1).join(', ')} en ${lijst[lijst.length - 1]}`;
        const vraag = [
          `Vier vrienden leggen geld bij elkaar voor een cadeau voor hun zieke vriend. Ze geven ${opsomming}. Het cadeau kost € ${Math.ceil(som / 100) + r.getal(2, 6)}. Hoeveel euro hebben ze gemiddeld gegeven?`,
          `Bij verspringen springt ${r.kies(NAMEN)} drie keer: ${opsomming}. De zandbak is 9 meter lang. Hoeveel meter is dat gemiddeld?`,
          `${r.kies(NAMEN)} loopt drie keer de 60 meter: ${opsomming}. Het record van school is 8,10 seconden. Wat is de gemiddelde tijd?`
        ][v];
        return {
          vraag, antwoord: gem / 100, ...(v === 0 ? { voor: '€' } : { na: v === 1 ? 'm' : 'seconden' }),
          uitleg: `Gemiddelde: alles optellen en delen door het aantal. ${lijst.join(' + ')} = ${toon(som)}. Dat delen door ${aantal}: ${toon(gem)}. ${['Wat het cadeau kost', 'Hoe lang de zandbak is', 'Het schoolrecord'][v]}, heb je niet nodig.`
        };
      },
      // Per stuk, en dan in een kleinere maat.
      (r) => {
        const v = r.getal(0, 1);
        const stuks = v === 0 ? r.kies([20, 25, 40, 50, 100]) : r.kies([20, 24, 25, 30, 32]);
        const per = v === 0 ? r.getal(45, 90) : r.kies([120, 125, 150, 175, 200, 250]);
        const totaal = (per * stuks) / 1000;
        const vraag = v === 0
          ? `De bakker maakt ${nl(totaal)} kilo deeg. De oven staat op 220 graden. Van het deeg bakt hij ${stuks} even grote broodjes. Hoeveel gram deeg gaat er in één broodje?`
          : `Voor het klassenfeest verdeelt de juf ${nl(totaal)} liter limonade eerlijk over ${stuks} bekers. Het feest begint om half drie. Hoeveel milliliter limonade komt er in elke beker?`;
        return {
          vraag, antwoord: per, na: v === 0 ? 'gram' : 'ml',
          uitleg: `Reken eerst om naar de kleine maat: ${nl(totaal)} ${v === 0 ? 'kilo' : 'liter'} = ${nl(per * stuks)} ${v === 0 ? 'gram' : 'ml'}. Dan delen: ${nl(per * stuks)} : ${stuks} = ${per} ${v === 0 ? 'gram' : 'ml'}. ${v === 0 ? 'De temperatuur van de oven' : 'Hoe laat het feest begint'}, heb je niet nodig.`
        };
      },
      // Tanken: hoeveel past erbij, of wat kost het?
      (r) => {
        const tank = r.kies([45, 50, 55, 60]);
        const in_ = r.getal(5, 15) + r.kies([0.25, 0.5, 0.75]);
        const liters = tank - in_;
        const prijs = r.getal(189, 215) / 100;
        // In hele getallen rekenen (honderdsten liter × centen), dan klopt het afronden altijd.
        const kosten = Math.round((Math.round(liters * 100) * Math.round(prijs * 100)) / 100) / 100;
        const geld = r.getal(0, 1) === 1;
        return {
          vraag: `In de tank van de auto past ${tank} liter. Er zit nog ${nl(in_)} liter in. Mama tankt de tank helemaal vol. Benzine kost ${euro(prijs)} per liter. ${geld ? 'Hoeveel moet mama betalen? Rond af op hele centen.' : 'Hoeveel liter tankt mama?'}`,
          antwoord: geld ? kosten : liters, ...(geld ? { voor: '€' } : { na: 'liter' }),
          uitleg: `Eerst hoeveel er nog bij past: ${tank} − ${nl(in_)} = ${nl(liters)} liter.${geld ? ` Dan de prijs: ${nl(liters)} × ${euro(prijs)} = ${euro(kosten)}.` : ' De prijs per liter heb je hier niet nodig.'}`
        };
      },
      // Hoeveel kun je kopen met je geld?
      (r) => {
        const naam = r.kies(NAMEN);
        const v = r.getal(0, 1);
        const prijs = v === 0 ? r.getal(65, 95) : r.getal(115, 245);            // centen
        let geld = v === 0 ? r.getal(1500, 3000) : r.getal(2000, 4000);
        geld -= geld % 5;
        if (geld % prijs === 0) geld += 5;
        const aantal = Math.floor(geld / prijs), rest = geld - aantal * prijs;
        const overVraag = r.getal(0, 2) === 0;
        const wat = v === 0 ? 'postzegels' : 'stripboekjes op de rommelmarkt';
        return {
          vraag: `${naam} krijgt ${euro(geld / 100)} mee om ${wat} te kopen. ${v === 0 ? 'Een postzegel' : 'Een stripboekje'} kost ${euro(prijs / 100)}. ${naam} koopt er zo veel mogelijk. ${overVraag ? 'Hoeveel geld houdt ' + naam + ' over?' : `Hoeveel ${v === 0 ? 'postzegels' : 'stripboekjes'} kan ${naam} kopen?`}`,
          antwoord: overVraag ? rest / 100 : aantal, ...(overVraag ? { voor: '€' } : { na: v === 0 ? 'postzegels' : 'stripboekjes' }),
          uitleg: `Reken in centen: ${geld} : ${prijs} = ${nl(Math.floor((geld / prijs) * 100) / 100, 2)}... Een half ${v === 0 ? 'postzegeltje' : 'boekje'} kun je niet kopen, dus ${aantal}. Dat kost ${aantal} × ${euro(prijs / 100)} = ${euro((aantal * prijs) / 100)}${overVraag ? `, en dan houd je ${euro(geld / 100)} − ${euro((aantal * prijs) / 100)} = ${euro(rest / 100)} over` : ''}.`
        };
      }
    ],
    Breuken: [
      // Twee delen weggeven: hoeveel blijft er over?
      (r) => {
        const naam = r.kies(NAMEN);
        const [a, b] = r.kies([[3, 4], [2, 5], [4, 6], [3, 5], [4, 5], [3, 6]]);
        const totaal = kgv(a, b) * r.getal(2, 5);
        const [x, y] = r.kies([['een vriendin', 'de buurjongen'], ['een neefje', 'een nichtje'], ['de juf', 'een klasgenoot']]);
        const ding = r.kies(['knikkers', 'stickers', 'flippo\'s', 'kaartjes']);
        const antwoord = totaal - totaal / a - totaal / b;
        return {
          vraag: `${naam} heeft ${totaal} ${ding}. ${naam} geeft 1/${a} deel aan ${x} en 1/${b} deel aan ${y}. Hoeveel ${ding} houdt ${naam} zelf over?`,
          antwoord, na: ding,
          uitleg: `1/${a} van ${totaal} = ${totaal} : ${a} = ${totaal / a}. 1/${b} van ${totaal} = ${totaal} : ${b} = ${totaal / b}. Weggegeven: ${totaal / a} + ${totaal / b} = ${totaal / a + totaal / b}. Over: ${totaal} − ${totaal / a + totaal / b} = ${antwoord}.`
        };
      },
      // Een film van 2 3/4 uur: hoe laat is hij afgelopen?
      (r) => {
        const start = 18 * 60 + 15 * r.getal(0, 10);
        const uren = r.getal(1, 2);
        const [t, nm] = r.kies([[3, 4], [1, 4], [1, 3], [2, 3], [1, 2]]);
        const duur = uren * 60 + (60 / nm) * t;
        const goed = uur(start + duur);
        const fout = [uur(start + uren * 60 + Math.round((100 * t) / nm)), uur(start + uren * 60 + t * 10), uur(start + duur + 15), uur(start + duur - 15)]
          .filter((f, i, l) => f !== goed && l.indexOf(f) === i).slice(0, 3);
        const { opties, goed: plek } = meerkeuze(r, goed, fout);
        const [wat, hij] = r.kies([['De film', 'hij'], ['De musical', 'die'], ['Het concert', 'het']]);
        return {
          vraag: `${wat} begint om ${uur(start)} en duurt ${uren} ${t}/${nm} uur. Er is geen pauze. Hoe laat is ${hij} afgelopen?`,
          opties, goed: plek,
          uitleg: `${t}/${nm} uur is ${t} × (60 : ${nm}) = ${(60 / nm) * t} minuten, niet ${Math.round((100 * t) / nm)}: een uur heeft 60 minuten. De hele duur is ${uren} uur en ${(60 / nm) * t} minuten. ${uur(start)} + ${uren} uur = ${uur(start + uren * 60)}, + ${(60 / nm) * t} minuten = ${goed}.`
        };
      },
      // Welke groep heeft het grootste deel?
      (r) => {
        const breuken = [[3, 4], [2, 3], [5, 8], [3, 5], [4, 5], [5, 6], [7, 10], [1, 2]];
        const [p, q] = r.schud(breuken);
        const k1 = r.getal(3, 6), k2 = r.getal(3, 6);
        const [a1, b1, a2, b2] = [p[0] * k1, p[1] * k1, q[0] * k2, q[1] * k2];
        const waarde1 = a1 / b1, waarde2 = a2 / b2;
        const goed = waarde1 > waarde2 ? 'Groep 8a' : 'Groep 8b';
        const { opties, goed: plek } = meerkeuze(r, goed, [goed === 'Groep 8a' ? 'Groep 8b' : 'Groep 8a', 'Bij allebei even groot']);
        return {
          vraag: `In groep 8a komen ${a1} van de ${b1} kinderen op de fiets naar school. In groep 8b zijn het er ${a2} van de ${b2}. In welke groep komt het grootste deel van de kinderen op de fiets?`,
          opties, goed: plek,
          uitleg: `Het gaat om het deel, niet om het aantal. Vereenvoudig: ${a1}/${b1} = ${p[0]}/${p[1]} en ${a2}/${b2} = ${q[0]}/${q[1]}. Als procent: ${Math.round(waarde1 * 100)}% en ${Math.round(waarde2 * 100)}%. Dus in ${goed.replace('Groep', 'groep')}.`
        };
      },
      // Een deel is klaar: hoeveel moet er nog?
      (r) => {
        const naam = r.kies(NAMEN);
        const [t, nm] = r.kies([[3, 5], [2, 3], [3, 4], [5, 8], [4, 7], [2, 5]]);
        const v = r.getal(0, 1);
        const k = v === 0 ? r.getal(12, 40) : r.getal(3, 8);
        const klaar = t * k, totaal = nm * k, nog = totaal - klaar;
        const vraag = v === 0
          ? `${naam} heeft ${t}/${nm} deel van een boek gelezen. Dat zijn ${klaar} bladzijden. Hoeveel bladzijden moet ${naam} nog lezen?`
          : `Op een fietstocht heeft ${naam} na een uur ${t}/${nm} deel van de route gefietst. Dat is ${klaar} km. Hoeveel kilometer moet ${naam} nog?`;
        return {
          vraag, antwoord: nog, na: v === 0 ? 'bladzijden' : 'km',
          uitleg: `${t}/${nm} deel is ${klaar}, dus 1/${nm} deel is ${klaar} : ${t} = ${k}. Er moet nog ${nm - t}/${nm} deel: ${nm - t} × ${k} = ${nog}. (Het hele ${v === 0 ? 'boek' : 'stuk'} is ${totaal}.)`
        };
      }
    ]
  };

  // Referentieniveaus van de verhaalsommen (zelfde soort label als in
  // mochi-niveaus.js; de descriptor letterlijk uit het referentiekader).
  const L = (domein, sub, niveau, laag, descriptor, pagina, twijfel) => ({ domein, sub, niveau, laag, descriptor, pagina, ...(twijfel ? { twijfel } : {}) });
  const REST = L('getallen', 'delen_met_rest', '1F', 'functioneel', 'in contexten de “rest” (bij delen met rest) interpreteren of verwerken', 30);
  const VERHAAL_NIVEAUS = {
    Getallen: [REST,
      L('getallen', 'afronden', '1S', 'functioneel', 'afronden van gehele getallen op ronde getallen', 28),
      L('getallen', 'getallenlijn', '1S', 'paraat', 'getallenlijn met gehele getallen en eenvoudige decimale getallen', 28, true),
      L('getallen', 'getalnotatie', '1S', 'functioneel', 'uitspraak en schrijfwijze van gehele getallen, breuken, decimale getallen', 28)],
    Bewerkingen: [
      L('getallen', 'vermenigvuldigen', '1F', 'paraat', 'vermenigvuldigen van een getal van twee cijfers met een getal van twee cijfers', 29),
      REST,
      L('verhoudingen', 'verhoudingstabel', '1F', 'functioneel', 'eenvoudige verhoudingsproblemen (met mooie getallen) oplossen', 37),
      L('getallen', 'delen', '1S', 'paraat', 'getallen met maximaal drie cijfers delen door een getal met maximaal 2 cijfers, al dan niet met een rest', 29, true)],
    Kommagetallen: [
      L('getallen', 'gemiddelde', '1S', 'functioneel', 'standaardprocedures met inzicht gebruiken binnen situaties waarin gehele getallen, breuken en decimale getallen voorkomen', 30, true),
      L('getallen', 'kommagetallen', '1S', 'paraat', 'ook met complexere getallen en decimale getallen: 18 : 100 1,8 × 1000', 29, true),
      L('getallen', 'kommagetallen', '1F', 'paraat', 'optellen en aftrekken (waaronder ook verschil bepalen) met gehele getallen en eenvoudige decimale getallen', 29, true),
      L('getallen', 'delen_decimaal', '1S', 'paraat', 'delen met rest of (afgerond) decimaal getal', 29)],
    Breuken: [
      L('getallen', 'breuken', '1F', 'paraat', 'optellen en aftrekken van veel voorkomende gelijknamige en ongelijknamige breuken binnen een betekenisvolle situatie', 29),
      L('meten_meetkunde', 'tijd', '1S', 'functioneel', 'tijd (maanden, weken, dagen in een jaar, uren, minuten, seconden)', 43, true),
      L('verhoudingen', 'deel_geheel', '1S', 'functioneel', 'problemen oplossen waarin de relatie niet direct te leggen is', 37, true),
      L('verhoudingen', 'deel_geheel', '1S', 'functioneel', 'problemen oplossen waarin de relatie niet direct te leggen is', 37, true)]
  };

  /* ------------------------------------------------------------------ */
  /*  📐 Omtrek en oppervlakte (vanaf MEETKUNDE_VANAF)                   */
  /* ------------------------------------------------------------------ */
  // Vanaf 29 december elke dag één extra som over omtrek en oppervlakte, op
  // IEP-niveau: terugrekenen, samengestelde figuren, driehoeken, een pad om
  // een zwembad, tegels, kosten per m² en de vraag of het om de rand of om de
  // binnenkant gaat. Bij elke som hoort een tekening met maten (figuur), zoals
  // op de toets. Coördinaten in meters (of cm), y naar beneden; de zijden van
  // een vorm met de klok mee, dan staat een maat met kant 1 aan de buitenkant.
  const rh = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const zijden = (p, teksten) => teksten.map((tekst, i) => (tekst ? { a: p[i], b: p[(i + 1) % p.length], tekst } : null)).filter(Boolean);

  const MEETKUNDE = [
    // 0. Terugrekenen vanuit de oppervlakte (en soms daarna de omtrek).
    (r) => {
      const b = r.getal(4, 9), l = r.getal(b + 2, 15), opp = l * b, v = r.getal(0, 1);
      const [ding, lw, e] = r.kies([['moestuin', 'de', 'e'], ['speelveld', 'het', ''], ['terras', 'het', '']]);
      const p = rh(0, 0, l, b);
      const Lw = lw[0].toUpperCase() + lw.slice(1);
      return {
        vraag: `Een rechthoekig${e} ${ding} heeft een oppervlakte van ${opp} m². ${Lw} ${ding} is ${b} meter breed. ${v ? `Hoeveel meter is de omtrek van ${lw} ${ding}?` : `Hoe lang is ${lw} ${ding}?`}`,
        antwoord: v ? 2 * (l + b) : l,
        na: 'm',
        figuur: { vormen: [{ punten: p }], maten: zijden(p, ['? m', '', '', `${b} m`]), binnen: [{ x: l / 2, y: b / 2, tekst: `${opp} m²` }] },
        uitleg: `Oppervlakte = lengte × breedte, dus lengte = oppervlakte : breedte = ${opp} : ${b} = ${l} m.${v ? ` De omtrek is de rand: ${l} + ${b} + ${l} + ${b} = ${2 * (l + b)} m.` : ''}`
      };
    },
    // 1. Terugrekenen vanuit de omtrek.
    (r) => {
      const l = r.getal(8, 20), b = r.getal(3, l - 2), omtrek = 2 * (l + b), v = r.getal(0, 1);
      const ding = r.kies(['voetbalveldje', 'hondenren', 'zandbak']);
      const p = rh(0, 0, l, b);
      return {
        vraag: `Om een rechthoekig ${ding} staat een hek van ${omtrek} meter, helemaal rond. Het ${ding} is ${l} meter lang. ${v ? `Hoeveel m² is het ${ding}?` : 'Hoe breed is het?'}`,
        antwoord: v ? l * b : b,
        na: v ? 'm²' : 'm',
        figuur: { vormen: [{ punten: p }], maten: zijden(p, ['', '? m', `${l} m`, '']), binnen: [{ x: l / 2, y: b / 2, tekst: `omtrek ${omtrek} m` }] },
        uitleg: `Het hek gaat langs twee lange en twee korte kanten. Eén lange en één korte kant samen is de helft: ${omtrek} : 2 = ${l + b} m. De breedte is dus ${l + b} − ${l} = ${b} m.${v ? ` Oppervlakte = ${l} × ${b} = ${l * b} m².` : ''} Pas op: ${omtrek} − ${l} is niet goed, want de lengte zit er twee keer in.`
      };
    },
    // 2. De omtrek van een L-vorm: even groot als die van de hele rechthoek.
    (r) => {
      const l = r.getal(8, 14), b = r.getal(6, 10), el = r.getal(2, l - 4), eb = r.getal(2, b - 3);
      const p = [[0, 0], [l - el, 0], [l - el, eb], [l, eb], [l, b], [0, b]];
      const ding = r.kies([['een kamer', 'Langs alle muren komt een plint'], ['een tuin', 'Om de hele tuin komt een heg'], ['een zwembad', 'Langs de hele rand komen tegels van één meter']]);
      return {
        vraag: `De tekening hoort bij ${ding[0]} in de vorm van een L. ${ding[1]}. Hoeveel meter is de omtrek?`,
        antwoord: 2 * (l + b),
        na: 'm',
        figuur: { vormen: [{ punten: p }], maten: [...zijden(p, ['', `${eb} m`, '', '', `${l} m`, `${b} m`]), { a: p[2], b: p[3], tekst: `${el} m`, kant: -1 }] },
        uitleg: `Twee zijden hebben geen maat. Boven: ${l} − ${el} = ${l - el} m. Rechts: ${b} − ${eb} = ${b - eb} m. Alle zes zijden samen: ${l - el} + ${eb} + ${el} + ${b - eb} + ${l} + ${b} = ${2 * (l + b)} m. Handig om te weten: dat is even veel als de omtrek van de hele rechthoek van ${l} bij ${b} m, want de randjes van de inham zijn samen even lang als het stuk dat eruit is.`
      };
    },
    // 3. Driehoek: de helft van de rechthoek eromheen.
    (r) => {
      const v = r.getal(0, 1), h = r.getal(4, 10);
      let b = r.getal(3, 9);
      if ((b * h) % 2) b += 1;
      const t = r.getal(1, b - 1);
      const p = v ? [[t, 0], [b, h], [0, h]] : [[0, 0], [b, h], [0, h]];
      const [vraag, na] = v
        ? [`Een vlag voor het schoolfeest is een driehoek. De onderkant is ${b * 10} cm en de driehoek is ${h * 10} cm hoog. Hoeveel cm² stof is er nodig voor één vlag?`, 'cm²']
        : [`Het zeil van een bootje is een rechthoekige driehoek. De onderkant is ${b} m en de rechte kant is ${h} m hoog. Hoeveel m² zeil is dat?`, 'm²'];
      const k = v ? 10 : 1, e = v ? 'cm' : 'm';
      return {
        vraag, antwoord: (b * k * h * k) / 2, na,
        figuur: v
          ? { vormen: [{ punten: p }, { punten: [[t, 0], [t, h]], stippel: true }], maten: [{ a: [b, h], b: [0, h], tekst: `${b * k} ${e}` }, { a: [t, 0], b: [t, h], tekst: `${h * k} ${e}` }] }
          : { vormen: [{ punten: p }], maten: zijden(p, ['', `${b * k} ${e}`, `${h * k} ${e}`]) },
        uitleg: `Een driehoek is precies de helft van de rechthoek eromheen. Die rechthoek is ${b * k} × ${h * k} = ${nl(b * k * h * k)} ${e}². De helft is ${nl(b * k * h * k)} : 2 = ${nl((b * k * h * k) / 2)} ${e}². ${v ? 'Gebruik de hoogte (het stippellijntje), niet een schuine zijde.' : 'Vergeet niet te delen door 2.'}`
      };
    },
    // 4. Huisvorm: rechthoek met een driehoek erop (soms met een deur eruit).
    (r) => {
      const w = r.getal(4, 9), hh = r.getal(3, 5), v = r.getal(0, 1);
      let t = r.getal(2, 4);
      if ((w * t) % 2) t += 1;
      const opp = w * hh + (w * t) / 2, antwoord = v ? opp - 2 : opp;
      const p = [[0, t], [w / 2, 0], [w, t], [w, t + hh], [0, t + hh]];
      const vormen = [{ punten: p }, { punten: [[0, t], [w, t]], stippel: true }, { punten: [[w / 2, 0], [w / 2, t]], stippel: true }];
      if (v) vormen.push({ punten: rh(w / 2 - 0.5, t + hh - 2, 1, 2), lijn: true });
      return {
        vraag: `De voorkant van een schuur heeft de vorm van een huisje: een rechthoek van ${w} m breed en ${hh} m hoog, met daarop een driehoek van ${t} m hoog. ${v ? 'In de voorkant zit een deur van 1 m breed en 2 m hoog. De voorkant wordt geverfd, de deur niet. Hoeveel m² moet er geverfd worden?' : 'Hoeveel m² is de voorkant?'}`,
        antwoord, na: 'm²',
        figuur: { vormen, maten: [{ a: [w, t + hh], b: [0, t + hh], tekst: `${w} m` }, { a: [0, t + hh], b: [0, t], tekst: `${hh} m` }, { a: [w / 2, 0], b: [w / 2, t], tekst: `${t} m` }] },
        uitleg: `Splits de vorm in stukken. Rechthoek: ${w} × ${hh} = ${w * hh} m². Driehoek: ${w} × ${t} : 2 = ${(w * t) / 2} m². Samen ${opp} m².${v ? ` De deur is 1 × 2 = 2 m², die gaat eraf: ${opp} − 2 = ${antwoord} m².` : ''}`
      };
    },
    // 5. Een pad om een zwembad, of gras om een vijver: groot min klein.
    (r) => {
      const v = r.getal(0, 1);
      if (!v) {
        const l = r.getal(6, 12), b = r.getal(3, 6), pad = r.kies([1, 1, 2]);
        const L = l + 2 * pad, B = b + 2 * pad, antwoord = L * B - l * b;
        const binnen = rh(pad, pad, l, b);
        return {
          vraag: `Om een zwembad van ${l} bij ${b} meter komt een tegelpad van ${pad} meter breed, aan alle kanten. Hoeveel m² is het pad?`,
          antwoord, na: 'm²',
          figuur: { vormen: [{ punten: rh(0, 0, L, B) }, { punten: binnen, gat: true }], binnen: [{ x: L / 2, y: B / 2, tekst: `zwembad ${l} × ${b} m` }, { x: L / 2, y: B - pad / 2, tekst: `pad ${pad} m` }] },
          uitleg: `Zwembad met pad samen: ${l} + ${pad} + ${pad} = ${L} m lang en ${b} + ${pad} + ${pad} = ${B} m breed, dus ${L} × ${B} = ${L * B} m². Haal het zwembad eraf: ${l} × ${b} = ${l * b} m². Het pad is ${L * B} − ${l * b} = ${antwoord} m². Let op: het pad zit aan twee kanten, dus er komt ${2 * pad} m bij de lengte, niet ${pad} m.`
        };
      }
      const L = r.getal(10, 16), B = r.getal(6, 10), el = r.getal(2, 4), eb = r.getal(2, 3);
      const vijver = rh(r.getal(2, L - el - 2), r.getal(1, B - eb - 1), el, eb);
      const p = rh(0, 0, L, B);
      return {
        vraag: `Een tuin van ${L} bij ${B} meter is helemaal gras, behalve een vijver van ${el} bij ${eb} meter. Er komen ook twee bankjes in de tuin. Hoeveel m² gras is er?`,
        antwoord: L * B - el * eb, na: 'm²',
        figuur: { vormen: [{ punten: p }, { punten: vijver, gat: true }], maten: [...zijden(p, ['', '', `${L} m`, `${B} m`]), { a: vijver[0], b: vijver[1], tekst: `${el} m` }, { a: vijver[3], b: vijver[0], tekst: `${eb} m` }], binnen: [{ x: vijver[0][0] + el / 2, y: vijver[0][1] + eb / 2, tekst: 'vijver' }] },
        uitleg: `Hele tuin: ${L} × ${B} = ${L * B} m². Vijver: ${el} × ${eb} = ${el * eb} m². Gras: ${L * B} − ${el * eb} = ${L * B - el * eb} m². De bankjes doen er niet toe.`
      };
    },
    // 6. Tegels: eerst cm en m gelijk maken.
    (r) => {
      const [cm, m] = r.kies([[50, 0.5], [50, 0.5], [25, 0.25], [20, 0.2]]);
      const l = m === 0.5 ? r.getal(6, 14) / 2 : r.getal(2, 4), b = m === 0.5 ? r.getal(4, Math.max(5, l * 2 - 1)) / 2 : r.getal(2, l);
      const nl1 = Math.round(l / m), nb = Math.round(b / m), p = rh(0, 0, l, b);
      const ruimte = r.kies(['De vloer van een badkamer', 'Een terras', 'De vloer van een gang']);
      return {
        vraag: `${ruimte} is ${nl(l)} m lang en ${nl(b)} m breed. Er komen vierkante tegels van ${cm} bij ${cm} cm op. Hoeveel tegels zijn er nodig?`,
        antwoord: nl1 * nb, na: 'tegels',
        figuur: { vormen: [{ punten: p }, { punten: rh(0, 0, m, m), lijn: true }], maten: zijden(p, ['', '', `${nl(l)} m`, `${nl(b)} m`]) },
        uitleg: `${cm} cm = ${nl(m)} m. In de lengte passen ${nl(l)} : ${nl(m)} = ${nl1} tegels, in de breedte ${nl(b)} : ${nl(m)} = ${nb} tegels. Samen ${nl1} × ${nb} = ${nl1 * nb} tegels. (Of: in 1 m² passen ${Math.round(1 / (m * m))} tegels, en de vloer is ${nl(l * b)} m².)`
      };
    },
    // 7. Kosten: per m² (oppervlakte) of per meter (omtrek).
    (r) => {
      const v = r.getal(0, 1);
      if (!v) {
        const l = r.getal(4, 9), b = r.getal(3, 6), prijs = r.kies([7.5, 12.5, 8, 15, 6.5]), p = rh(0, 0, l, b);
        return {
          vraag: `Een grasveldje van ${l} bij ${b} meter krijgt kunstgras. Kunstgras kost ${euro(prijs).replace(' ', '\u00a0')} per m². Hoeveel kost het kunstgras voor het hele veldje?`,
          antwoord: l * b * prijs, voor: '€',
          figuur: { vormen: [{ punten: p }], maten: zijden(p, ['', '', `${l} m`, `${b} m`]) },
          uitleg: `Per m² betalen, dus eerst de oppervlakte: ${l} × ${b} = ${l * b} m². Dan ${l * b} × ${euro(prijs)} = ${euro(l * b * prijs)}.`
        };
      }
      const l = r.getal(4, 8), b = r.getal(3, 6), prijs = r.kies([2, 3, 4, 2.5]), lengte = 2 * (l + b) - 1, p = rh(0, 0, l, b);
      return {
        vraag: `Een kamer is ${l} m lang en ${b} m breed. Langs alle muren komt een plint, behalve bij de deur. De deur is 1 m breed. Een plint kost ${euro(prijs).replace(' ', '\u00a0')} per meter. Hoeveel kosten de plinten?`,
        antwoord: lengte * prijs, voor: '€',
        figuur: { vormen: [{ punten: p }], maten: zijden(p, ['', '', `${l} m`, `${b} m`]), binnen: [{ x: l / 2, y: b / 2, tekst: 'deur 1 m' }] },
        uitleg: `Een plint gaat langs de rand, dus eerst de omtrek: ${l} + ${b} + ${l} + ${b} = ${2 * (l + b)} m. Bij de deur niet: ${2 * (l + b)} − 1 = ${lengte} m. Dan ${lengte} × ${euro(prijs)} = ${euro(lengte * prijs)}.`
      };
    },
    // 8. Omtrek of oppervlakte? Kies het antwoord met het goede getal én de goede maat.
    (r) => {
      const situaties = [
        { rand: true, e: 'cm', tekst: (a, b) => `Noor plakt een lint rond een prikbord van ${a} bij ${b} cm. Hoeveel lint is er nodig?` },
        { rand: true, e: 'm', tekst: (a, b) => `Om een moestuin van ${a} bij ${b} m komt gaas tegen de konijnen. Hoeveel gaas is er nodig?` },
        { rand: true, e: 'cm', tekst: (a, b) => `Om een schilderij van ${a} bij ${b} cm komt een lijst. Hoe lang is de lijst samen?` },
        { rand: false, e: 'm', tekst: (a, b) => `Op een grasveld van ${a} bij ${b} m wordt graszaad gestrooid. Hoe groot is het stuk dat ingezaaid wordt?` },
        { rand: false, e: 'm', tekst: (a, b) => `Een kamer van ${a} bij ${b} m krijgt een nieuwe vloer. Hoeveel vloer is er nodig?` },
        { rand: false, e: 'cm', tekst: (a, b) => `Een tafelblad van ${a} bij ${b} cm wordt helemaal beplakt met plakfolie. Hoeveel folie is er nodig?` }
      ];
      const s = r.kies(situaties);
      const a = s.e === 'cm' ? r.getal(4, 9) * 10 : r.getal(5, 12);
      let b = s.e === 'cm' ? r.getal(2, a / 10 - 1) * 10 : r.getal(3, a - 1);
      if (2 * (a + b) === a * b) b -= 1;
      const om = 2 * (a + b), opp = a * b, e = s.e;
      const goed = s.rand ? `${nl(om)} ${e}` : `${nl(opp)} ${e}²`;
      const fout = s.rand ? [`${nl(opp)} ${e}²`, `${nl(a + b)} ${e}`, `${nl(om)} ${e}²`] : [`${nl(om)} ${e}`, `${nl(opp)} ${e}`, `${nl(a + b)} ${e}²`];
      const { opties, goed: plek } = meerkeuze(r, goed, fout);
      return {
        vraag: s.tekst(a, b), opties, goed: plek,
        figuur: { vormen: [{ punten: rh(0, 0, a, b) }], maten: zijden(rh(0, 0, a, b), ['', '', `${a} ${e}`, `${b} ${e}`]) },
        uitleg: s.rand
          ? `Dit gaat om de rand eromheen: de omtrek. ${a} + ${b} + ${a} + ${b} = ${nl(om)} ${e}. Een lengte meet je in ${e}, niet in ${e}².`
          : `Dit gaat om wat je bedekt: de oppervlakte. ${a} × ${b} = ${nl(opp)} ${e}². Een oppervlakte meet je in ${e}² (vierkante ${e === 'm' ? 'meter' : 'centimeter'}).`
      };
    },
    // 9. Zelfde omtrek, andere oppervlakte.
    (r) => {
      const omtrek = r.kies([20, 24, 28, 32, 36]), s = omtrek / 4, k = r.getal(2, Math.min(4, s - 1)), l = s + k, b = s - k;
      const [een, twee] = r.schud(NAMEN).slice(0, 2);
      return {
        vraag: `${een} en ${twee} hebben allebei ${omtrek} meter hek voor een konijnenren. ${een} maakt een vierkante ren. ${twee} maakt een rechthoekige ren van ${l} meter lang. Ze gebruiken allebei al het hek. Hoeveel m² is de ren van ${een} groter?`,
        antwoord: s * s - l * b, na: 'm²',
        figuur: { vormen: [{ punten: rh(0, 0, s, s) }, { punten: rh(s + 2, s - b, l, b) }], maten: [{ a: [s, s], b: [0, s], tekst: '? m' }, { a: [s + 2 + l, s], b: [s + 2, s], tekst: `${l} m` }], binnen: [{ x: s / 2, y: s / 2, tekst: een }, { x: s + 2 + l / 2, y: s - b / 2, tekst: twee }] },
        uitleg: `${een}: vier even lange zijden, ${omtrek} : 4 = ${s} m. Oppervlakte ${s} × ${s} = ${s * s} m². ${twee}: lengte + breedte = ${omtrek} : 2 = ${omtrek / 2} m, dus de breedte is ${omtrek / 2} − ${l} = ${b} m. Oppervlakte ${l} × ${b} = ${l * b} m². Verschil: ${s * s} − ${l * b} = ${s * s - l * b} m². Zelfde omtrek betekent dus niet zelfde oppervlakte.`
      };
    }
  ];
  const MK_FORMULE = 'formules gebruiken bij berekenen van oppervlakte en inhoud van eenvoudige figuren';
  const MK_FIGUREN = 'omtrek en oppervlakte bepalen/berekenen van figuren (ook niet rechthoekige) via (globaal) rekenen';
  const MEETKUNDE_NIVEAUS = [
    L('meten_meetkunde', 'oppervlakte', '1S', 'functioneel', MK_FORMULE, 44),
    L('meten_meetkunde', 'omtrek', '1S', 'paraat', MK_FIGUREN, 44, true),
    L('meten_meetkunde', 'omtrek', '1S', 'paraat', MK_FIGUREN, 44),
    L('meten_meetkunde', 'oppervlakte', '1S', 'functioneel', MK_FORMULE, 44),
    L('meten_meetkunde', 'oppervlakte', '1S', 'paraat', MK_FIGUREN, 44),
    L('meten_meetkunde', 'oppervlakte', '1S', 'paraat', MK_FIGUREN, 44),
    L('meten_meetkunde', 'oppervlakte', '1S', 'functioneel', 'samenhang tussen (standaard)maten ook door terugrekenen, in complexere situaties en ook met decimale getallen', 43, true),
    L('meten_meetkunde', 'oppervlakte', '1S', 'functioneel', MK_FORMULE, 44, true),
    L('meten_meetkunde', 'omtrek', '1F', 'paraat', 'omtrek en oppervlakte berekenen van rechthoekige figuren', 44),
    L('meten_meetkunde', 'oppervlakte', '1S', 'functioneel', MK_FORMULE, 44, true)
  ];
  // De volgorde over de dagen: zo komen moeilijke en makkelijkere om en om.
  const MEETKUNDE_VOLGORDE = [2, 0, 5, 8, 3, 7, 1, 4, 9, 6];

  // De sommen van één dag (dagNr begint bij 0). Altijd dezelfde voor die dag.
  // Per domein eerst de gewone som, dan een moeilijkere in de stijl van de
  // IEP-doorstroomtoets. De gewone sommen hebben hun eigen generator, zodat
  // die hetzelfde blijven als voordat de IEP-sommen erbij kwamen.
  function vanDag(dagNr) {
    const r = generator(20261020 + dagNr * 7919);
    const rIep = generator(20261020 + dagNr * 7919 + 104729);
    const niveau = dagNr < 5 ? 1 : dagNr < 10 ? 2 : 3;
    const gewoon = DOMEINEN.map((domein, i) => {
      const index = (dagNr + i) % domein.makers.length;
      return { domein: domein.naam, maker: { lijst: 'makers', index }, ...domein.makers[index](r, niveau) };
    });
    const iep = DOMEINEN.map((domein, i) => {
      // Vanaf 27 december: bij vier domeinen een verhaalsom in plaats van de IEP-som.
      const verhaal = dagNr >= VERHAAL_VANAF && VERHAAL[domein.naam];
      if (verhaal) {
        const index = (dagNr + i) % verhaal.length;
        return { domein: domein.naam, iep: true, verhaal: true, maker: { lijst: 'verhaal', index }, ...verhaal[index](rIep) };
      }
      const index = (dagNr + i) % domein.iep.length;
      return { domein: domein.naam, iep: true, maker: { lijst: 'iep', index }, ...domein.iep[index](rIep, dagNr < 7 ? 2 : 3) };
    });
    // Vanaf dag 28 (16 november) zijn het er minder: elke dag alle acht
    // IEP-sommen, maar van de gewone sommen om de dag de helft (wisselend per
    // domein). Zo blijven er 12 nieuwe sommen over; met de herhalingen erbij
    // hooguit 14. Eerdere dagen blijven precies zoals ze waren.
    const houdGewoon = (i) => dagNr < MINDER_VANAF || (dagNr + i) % 2 === 0;
    if (dagNr < PLUS_VANAF) return gewoon.flatMap((som, i) => (houdGewoon(i) ? [som, iep[i]] : [iep[i]]));

    // Vanaf dag 49 (7 december): nog steeds 12 sommen, maar pittiger. Elke
    // dag alle acht IEP-sommen; bij twee domeinen eerst een gewone som als
    // basis, en bij twee andere domeinen erna een plus-som. Per domein draait
    // dat mee met de dag, zodat elk domein om de vier dagen allebei krijgt.
    const rPlus = generator(20261020 + dagNr * 7919 + 2 * 104729);
    return DOMEINEN.flatMap((domein, i) => {
      const rol = (dagNr + i) % 4;
      const plus = PLUS[domein.naam];
      const index = Math.floor(dagNr / 4) % plus.length;
      return [
        ...(rol === 0 ? [{ ...gewoon[i], basis: true }] : []),
        iep[i],
        ...(rol === 1 ? [{ domein: domein.naam, plus: true, maker: { lijst: 'plus', index }, ...plus[index](rPlus) }] : [])
      ];
    }).concat(dagNr >= MEETKUNDE_VANAF ? [meetkundeSom(dagNr)] : []);
  }

  // De 📐-som van een dag: altijd achteraan, zodat de nummers van de andere
  // sommen (en dus oude antwoorden en herhalingen) niet verschuiven.
  function meetkundeSom(dagNr) {
    const index = MEETKUNDE_VOLGORDE[(dagNr - MEETKUNDE_VANAF) % MEETKUNDE_VOLGORDE.length];
    const r = generator(20261020 + dagNr * 7919 + 3 * 104729);
    return { domein: 'Meetkunde en verbanden', meetkunde: true, maker: { lijst: 'meetkunde', index }, ...MEETKUNDE[index](r) };
  }
  const MINDER_VANAF = 27;   // dag-index 27 = 16 november 2026
  const PLUS_VANAF = 48;     // dag-index 48 = 7 december 2026
  const VERHAAL_VANAF = 68;  // dag-index 68 = 27 december 2026
  const MEETKUNDE_VANAF = 70; // dag-index 70 = 29 december 2026

  // Een getypt antwoord lezen: "3,5", "3.5", "4.678", "€ 12,50" en "−7" mogen.
  function leesGetal(tekst) {
    let t = String(tekst).trim().replace(/[€\s]/g, '').replace(/[−–]/g, '-');
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    return Number(t);
  }

  function klopt(som, tekst) {
    const getal = leesGetal(tekst);
    return getal !== null && Math.abs(getal - som.antwoord) < 1e-6;
  }

  return { vanDag, leesGetal, klopt, nl, aantalDomeinen: DOMEINEN.length, niveaus: { verhaal: VERHAAL_NIVEAUS, meetkunde: MEETKUNDE_NIVEAUS } };
})();

if (typeof module !== 'undefined') { module.exports = { Rekensommen }; }
