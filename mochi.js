/*
 * Mochi — toetstraining voor groep 8: eerst twee weken voor de Boom-toetsen,
 * daarna door tot de IEP-doorstroomtoets (t/m 22 januari 2027).
 *
 * Dit bestand is het plan: welke dagen, welke onderdelen per dag, hoe lang
 * en wat Mochi zegt. De oefenstof zelf staat in:
 *   mochi-lezen.js     de teksten en vragen voor hardop en begrijpend lezen
 *   mochi-spelling.js  werkwoorden, woorden en de woordrijen
 *   rekensommen.js     de rekensommen (die worden per dag uitgerekend)
 * De logica zit in toetstraining.js.
 *
 * Tot en met 6 december deden alle zeven toetsen mee. Vanaf 7 december
 * (dag 49) alleen nog wat er op de IEP-toets komt: de woordrij en hardop lezen
 * vallen weg, en Zinnen (leestekens en zinsbouw, mochi-zinnen.js) komt erbij;
 * zie onderdelenVan onderaan. Tot dan was het zo: zo'n 48 minuten. Sinds de
 * IEP-doorstroomtoets (januari) het doel is, zijn begrijpend lezen,
 * werkwoorden, rekenen en woorden verdubbeld met moeilijkere vragen. De tijd is
 * verdeeld naar de uitslag van de vorige toets: waar het kind een C haalde
 * (spelling werkwoorden, begrijpend lezen 2012 en rekenen) gaat de meeste
 * tijd naartoe, bij de B's wat minder en bij de A (technisch lezen tekst)
 * alleen een korte opwarmer om het vast te houden.
 *
 * Een onderdeel:
 *   id        sleutel voor de voortgang; toetstraining.js kent elk id
 *   titel     naam op de dagkaart
 *   toets     de Boom-toets waar het voor oefent
 *   uitslag   de vorige uitslag (alleen voor de ouder: staat niet in beeld)
 *   minuten   geschatte tijd
 *   uitleg    één zin op de dagkaart
 *   tip       Mochi's tip vóór de start
 */

const MOCHI = {
  coach: 'Mochi',
  begin: '2026-10-20',   // dag 1; het plan loopt 95 dagen, tot en met 22 januari 2027
  dagen: 95,              // dag 1–14 voor de Boom-toetsen, dag 15–95 op weg naar de IEP-toets (t/m 22 januari 2027)
  reisVanaf: 55,         // Mochi's reis (mochi-reis.js) begint op maandag 14 december
  // Vanaf dag 49 (7 december) een tandje moeilijker, met elke dag ook een paar
  // basisvragen uit de eerste twee weken. Wat er per onderdeel dan anders is,
  // staat bij dat onderdeel onder `pittig` (zie mochi-pittig.js).
  pittigVanaf: 48,
  // Vanaf dag 68 (26 december) bij werkwoorden vier 🎯 gerichte zinnen in
  // plaats van twee basiszinnen, en drie herhalingen in plaats van twee.
  gerichtVanaf: 67,

  onderdelen: [
    {
      id: 'woordrij', titel: 'Woordrij', emoji: '⚡', toets: 'Technisch lezen woorden', uitslag: 'B', minuten: 2,
      tot: 48,   // niet op de IEP-toets: vanaf 7 december niet meer
      uitleg: 'Lees in één minuut zoveel woorden als je kunt, hardop.',
      pittig: { uitleg: 'Lees in één minuut zoveel woorden als je kunt, hardop. De rij begint nu meteen met langere woorden.' },
      tip: 'Lees hardop en zo snel als je kunt, maar wel goed. Een woord fout? Verbeter het en ga door. Je begint bij de korte woorden; ze worden steeds langer.'
    },
    {
      id: 'hardop', titel: 'Hardop lezen', emoji: '🗣️', toets: 'Technisch lezen tekst', uitslag: 'A', minuten: 2,
      tot: 48,   // niet op de IEP-toets: vanaf 7 december niet meer
      uitleg: 'Lees de tekst van vandaag hardop voor, met de stopwatch aan.',
      tip: 'Lees de tekst hardop voor, alsof je hem voorleest aan de klas. Let op de punten en komma\'s: daar adem je even.'
    },
    {
      id: 'tekst', titel: 'Vragen bij de tekst', emoji: '🔍', toets: 'Begrijpend lezen', uitslag: 'B', minuten: 7,
      uitleg: 'Zes vragen over de tekst die je net hardop las. De laatste drie zijn pittig, net als bij de IEP-toets.',
      tip: 'Lees de vraag goed, en zoek dan het stukje in de tekst waar het antwoord staat. Kijk naar alle antwoorden voordat je kiest.',
      pittig: {
        minuten: 10,
        uitleg: 'Lees eerst de tekst van vandaag rustig door. Daarna zes vragen; de laatste drie zijn pittig, net als bij de IEP-toets.',
        tip: 'Lees eerst de hele tekst rustig door. Bij elke vraag kun je hem weer openklappen. Zoek het stukje waar het antwoord staat, en kijk naar alle antwoorden voordat je kiest.'
      },
      // Vanaf 27 december drie vragen meer (mochi-lezen-extra.js).
      gericht: {
        vanDag: 68,
        minuten: 13,
        uitleg: 'Lees eerst de tekst van vandaag rustig door. Daarna negen vragen: drie pittige zoals op de IEP-toets, en drie over de hoofdgedachte, de opbouw en feit of mening.'
      }
    },
    {
      id: 'werkwoorden', titel: 'Werkwoorden', emoji: '✍️', toets: 'Spelling werkwoorden', uitslag: 'C', minuten: 11,
      uitleg: 'Twaalf zinnen: schrijf het werkwoord goed. De tweede helft zit vol instinkers.',
      tip: 'Elke keer dezelfde stappen: 1. Welke tijd is het (nu, vroeger, of met hebben/zijn)? 2. Wat is de stam? 3. Dan pas: d, t, dt, de of te?',
      pittig: {
        minuten: 13,
        uitleg: 'Veertien zinnen: eerst twee 🧱 basiszinnen om op te warmen, dan tien van vandaag, en als laatste twee 🔥 extra pittige.'
      },
      gericht: {
        minuten: 15,
        uitleg: 'Zestien zinnen: eerst vier 🎯 gerichte zinnen met de lastigste instinkers, dan tien van vandaag, en als laatste twee 🔥 extra pittige.'
      }
    },
    {
      id: 'zinnen', titel: 'Zinnen', emoji: '📝', toets: 'Taalverzorging (IEP)', uitslag: '–', minuten: 6,
      vanaf: 48,   // nieuw vanaf 7 december, in plaats van woordrij en hardop lezen
      uitleg: 'Zes vragen over leestekens en zinsbouw: waar hoort de komma, wat is de persoonsvorm, hun of zij? De laatste twee zijn 🔥 extra pittig.',
      tip: 'Lees de hele zin eerst hardop in je hoofd. Bij een komma: waar adem je even, en welke regel past? Bij de persoonsvorm: maak er een vraag van, of zet de zin in een andere tijd.'
    },
    {
      id: 'rekenen', titel: 'Rekenen', emoji: '🧮', toets: 'Rekenen-wiskunde', uitslag: 'C', minuten: 13,
      uitleg: 'Twaalf sommen: uit elk deel van de rekentoets een pittige IEP-som, en uit vier delen ook een gewone. Plus soms een herhaling.',
      pittig: {
        minuten: 14,
        uitleg: 'Twaalf sommen: uit elk deel van de rekentoets een IEP-som, twee 🧱 basissommen en twee 🔥 plus-sommen met een extra stap.'
      },
      // Vanaf 29 december elke dag een 📐-som over omtrek en oppervlakte erbij.
      gericht: {
        vanDag: 70,
        minuten: 15,
        uitleg: 'Dertien sommen: uit elk deel van de rekentoets een IEP-som, twee 🧱 basissommen, twee 🔥 plus-sommen en als laatste een 📐 som over omtrek en oppervlakte, met een tekening.'
      },
      tip: 'Schrijf tussenstappen op een kladblaadje, net als bij de echte toets. Lees aan het eind de vraag nog een keer: wat moest je ook alweer uitrekenen?'
    },
    {
      id: 'kort', titel: 'Korte teksten', emoji: '📰', toets: 'Begrijpend lezen (2012)', uitslag: 'C', minuten: 5,
      uitleg: 'Twee korte teksten met elk twee vragen.',
      tip: 'Lees eerst de vraag, en dan pas de tekst. Dan weet je waar je op moet letten. Bij een moeilijk woord: lees de zinnen eromheen.'
    },
    {
      id: 'woorden', titel: 'Woorden spellen', emoji: '🔤', toets: 'Spelling woorden', uitslag: 'B', minuten: 5,
      uitleg: 'Tien woorden: kies hoe je het goed schrijft. Eerst vijf gewone, dan vijf moeilijke.',
      pittig: {
        minuten: 6,
        uitleg: 'Twaalf woorden: twee 🧱 basiswoorden, acht van vandaag en twee 🔥 extra pittige.'
      },
      tip: 'Zeg het woord in je hoofd, en denk aan de regel: verdubbelen, ei of ij, een leenwoord? Lijken twee antwoorden goed, kijk dan heel precies.'
    }
  ],

  // Wat Mochi zegt. {naam} wordt Mochi, {dag} het nummer van de dag.
  welkom: [
    'Hoi! Ik ben {naam}. Elke dag een stukje oefenen, en in januari ben je helemaal klaar voor de toets.',
    'Hé, daar ben je! Zullen we het plan van vandaag doen? Een beetje bamboe erbij en we gaan.',
    'Elke dag een klein stukje, dat werkt het beste. Kies je dag maar!'
  ],
  voorBegin: 'Het plan begint op dinsdag 20 oktober. Je mag alvast rondkijken!',
  naEinde: 'Het plan is af: je bent klaar voor de toets. Wat heb je hard gewerkt! Je mag alle dagen nog een keer doen.',
  dagIntro: [
    'Dit is het plan voor dag {dag}. Begin maar bovenaan, dan doe je ze in een handige volgorde.',
    'Dag {dag}! {aantal} korte stukjes. Neem gerust een pauze tussendoor.',
    'Klaar voor dag {dag}? Doe ze in je eigen tempo, en neem af en toe een slokje water.'
  ],
  dagKlaar: [
    'Dag {dag} is af! Alle {aantal} onderdelen gedaan. Ik ben trots op je!',
    'Helemaal klaar voor vandaag. Tijd voor bamboe! Morgen gaan we verder.'
  ],
  goed: ['Goed zo!', 'Helemaal goed!', 'Ja, precies!', 'Knap gedaan!', 'Top!'],
  fout: 'Bijna! Kijk maar even mee.',
  // Na een fout: van fouten leer je het meest.
  leerFout: [
    'Fout? Prima, hier leer je van. Kijk even mee.',
    'Bijna! Lees de regel hieronder, dan snap je hem.',
    'Geeft niks. Juist van fouten leer je het meest.',
    'Goed geprobeerd. Kijk wat er anders moest, en doe er nog één.'
  ],
  // Goede antwoorden op rij binnen één onderdeel.
  opRij: {
    3: ['Drie op rij! 🔥', 'Drie goed achter elkaar. Lekker bezig!'],
    5: ['Vijf op rij! Je bent on fire! 🔥🔥', 'Vijf achter elkaar goed. Ik word er helemaal blij van!'],
    8: ['Acht op rij! Niemand houdt je tegen! 🚀', 'Acht goed achter elkaar. Ik moet even gaan zitten, zo knap!'],
    10: ['Tien op rij! Jij bent een kampioen! 🏆', 'Tien op rij! Ik ga een dansje doen. 🐼💃']
  },
  // Eerst fout, de volgende vraag weer goed.
  terugGoed: ['Zie je wel, je kunt het!', 'En hup, weer goed!', 'Zo! Die fout heb je meteen goedgemaakt.'],
  // Twee fouten achter elkaar.
  tweeFout: [
    'Even diep ademhalen. Lees de volgende vraag rustig twee keer.',
    'Lastig stukje, hè? Geeft niks. Neem de tijd, we hebben geen haast.',
    'Weet je wat helpt? Eerst de vraag goed lezen, dan pas de antwoorden.'
  ],
  halverwege: ['Je bent al halverwege! 💪', 'De helft zit erop. Ga zo door!', 'Halverwege! Nog even volhouden.'],
  perfect: ['ALLES GOED! Ik ben zo trots op je! 🎉', 'Foutloos! Daar krijg ik een bamboedansje van. 🐼🎉', 'Alles goed! Dat is precies hoe het op de toets moet.'],
  // Na elk onderdeel: een weetje of een mop (vraag + antwoord: het kind tikt
  // om het antwoord te zien).
  weetjes: [
    'Een reuzenpanda eet elke dag zo\'n 12 tot 38 kilo bamboe. Soms is dat net zo zwaar als een kind van 8!',
    'Panda\'s zijn wel 10 tot 16 uur per dag aan het eten. Ik snap dat wel.',
    'Een pasgeboren panda weegt maar 100 tot 200 gram: ongeveer zo zwaar als een appel.',
    'Panda\'s hebben een soort extra duim: een verlengd botje in hun pols, waarmee ze bamboe vasthouden.',
    'Bamboe is eigenlijk een gras. Sommige soorten groeien bijna een meter per dag!',
    'Panda\'s houden geen winterslaap. Ze lopen gewoon door de sneeuw, op zoek naar bamboe.',
    'Panda\'s zijn echte beren, en ze kunnen goed klimmen en zwemmen.',
    'In het wild leven panda\'s alleen in de bergen van China.',
    'Een panda poept wel 40 keer per dag. Dat komt door al die bamboe. 💩',
    'Je hersenen onthouden iets beter als je er een nachtje over slaapt. Daarom werkt elke dag een stukje oefenen zo goed.',
    'Een fout maken en dan de uitleg lezen: daar leren je hersenen het meest van. Echt waar!',
    { vraag: 'Wat zegt een nul tegen een acht?', antwoord: 'Mooie riem!' },
    { vraag: 'Waarom nemen panda\'s nooit kleurenfoto\'s?', antwoord: 'Ze zien er in zwart-wit al perfect uit.' },
    { vraag: 'Wat is groen en gaat op en neer?', antwoord: 'Een erwt in een lift.' },
    { vraag: 'Waarom gaat een werkwoord nooit alleen naar een feestje?', antwoord: 'Het neemt altijd zijn onderwerp mee.' },
    { vraag: 'Wat doet een komma op vakantie?', antwoord: 'Even pauze nemen.' },
    { vraag: 'Waarom was het rekenboek zo verdrietig?', antwoord: 'Het zat vol met problemen.' },
    { vraag: 'Wat zegt de ene muur tegen de andere muur?', antwoord: 'Zie je op de hoek!' },
    { vraag: 'Wat is het lievelingsvak van een panda?', antwoord: 'Rekenen. Dan mag hij bamboe tellen.' },
    { vraag: 'Waarom zit een uitroepteken nooit stil?', antwoord: 'Het is altijd zo opgewonden!' },
    { vraag: 'Wat is zwart-wit en heel lawaaierig?', antwoord: 'Een panda met een trommel.' }
  ],
  klaar: {
    hoog: 'Wauw, bijna alles goed! Dit gaat echt de goede kant op.',
    midden: 'Netjes gedaan! Kijk nog even naar de uitleg bij wat fout ging.',
    laag: 'Dit was pittig, en juist daarom oefenen we het. Morgen weer een stapje verder!'
  }
};

// De onderdelen van één dag: woordrij en hardop lezen tot 7 december, Zinnen
// vanaf 7 december.
MOCHI.onderdelenVan = (nr) => MOCHI.onderdelen.filter((o) => (o.vanaf || 0) <= nr && nr < (o.tot === undefined ? Infinity : o.tot));

if (typeof module !== 'undefined') { module.exports = { MOCHI }; }
