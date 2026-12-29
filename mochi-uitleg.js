/*
 * Mochi — regelkaarten: de uitleg die Mochi geeft als een vraag fout gaat.
 *
 * Elke vraag heeft al een eigen uitleg (waarom dít antwoord). Een regelkaart
 * legt de regel erachter uit, met voorbeelden en een ezelsbruggetje, zodat
 * een fout een leermoment wordt. toetstraining.js kiest de kaart:
 *   werkwoorden  op het soort van de zin (tt, vt, dd, …)
 *   woorden      op het soort van het woord (ei-ij, leenwoord, …)
 *   rekenen      op het onderwerp van de som (uit mochi-niveaus.js)
 *   lezen        op de vaardigheid van de vraag (zie MOCHI_LEESKAART_BIJ)
 *
 * Een kaart: { titel, regel, stappen?: [..], voorbeelden: [..], truc? }
 */

const MOCHI_REGELS = {
  werkwoorden: {
    tt: {
      titel: 'Tegenwoordige tijd: stam, stam + t of hele werkwoord',
      regel: 'Zoek eerst het onderwerp (wie of wat doet het?). Dan kies je de vorm.',
      stappen: [
        'ik → alleen de stam: ik word, ik vind, ik loop',
        'jij/je vóór het werkwoord, en hij, zij, het, u of één persoon of ding → stam + t: jij wordt, hij vindt, mijn opa loopt',
        'jij/je áchter het werkwoord → alleen de stam: word jij? vind je?',
        'meer personen of dingen (wij, jullie, zij, de kinderen) → het hele werkwoord: wij worden, de kinderen vinden'
      ],
      voorbeelden: ['Mijn broer wordt (word + t) morgen twaalf.', 'Word jij ook twaalf?', 'De kinderen worden stil.'],
      truc: 'Twijfel je over de t? Vervang het werkwoord door "lopen": hij loopt → dus hij wordt; loop jij? → dus word jij.'
    },
    vt: {
      titel: "Verleden tijd: 't kofschip",
      regel: "Bij een zwak werkwoord maak je de verleden tijd met de stam + -te of -de. Eindigt de stam op een letter uit 't kofschip (t, k, f, s, ch, p), dan -te; anders -de.",
      stappen: ['Zoek de stam: haal -en van het hele werkwoord (fietsen → fiets).', "Staat de laatste letter in 't kofschip? fiets → s → ja → fietste.", 'Meer personen: -ten of -den (wij fietsten, zij speelden).'],
      voorbeelden: ['werken → werk → werkte', 'spelen → speel → speelde', 'verhuizen → stam verhuis, maar het hele werkwoord heeft een z → verhuisde'],
      truc: 'Let op de z en v: leven → leef, maar de v telt: leefde. Verhuizen → verhuisde. Kijk naar het hele werkwoord, niet naar wat je hoort.'
    },
    dd: {
      titel: 'Verleden tijd met dd of tt',
      regel: 'Eindigt de stam al op een d of t, dan komt er -de of -te achter. Zo krijg je twee d\'s of twee t\'s, ook al hoor je er maar één.',
      stappen: ["Stam op d (d staat niet in 't kofschip): stam + de → antwoordde, landde.", "Stam op t (t staat in 't kofschip): stam + te → praatte, zette.", 'Meer personen: antwoordden, praatten.'],
      voorbeelden: ['antwoorden → antwoord → antwoordde', 'praten → praat → praatte', 'redden → red → redde (stam op d, dus één d van de stam + -de)'],
      truc: 'Schrijf eerst de stam op en plak er dan -de of -te achter. Niets weghalen!'
    },
    'vt-sterk': {
      titel: 'Sterke werkwoorden in de verleden tijd',
      regel: 'Een sterk werkwoord verandert van klank in de verleden tijd (vinden → vond). Er komt dan geen -de of -te achter, en ook geen extra t.',
      stappen: ['Hoor je een andere klinker? Dan is het sterk: worden → werd, laten → liet, houden → hield.', 'Enkelvoud: alleen die vorm (hij werd, zij vond).', 'Meervoud: + en (zij werden, wij vonden).'],
      voorbeelden: ['Het werd koud. (niet: werdt)', 'Ik vond een euro.', 'Zij lieten de hond los.'],
      truc: 'Sterke werkwoorden krijgen in de verleden tijd nooit een t erbij: werd, vond, hield.'
    },
    vd: {
      titel: 'Voltooid deelwoord: d of t aan het eind',
      regel: "Het voltooid deelwoord gebruik je met heeft, hebben, is of zijn. Meestal begint het met ge-. Of het op een d of t eindigt, bepaal je met 't kofschip.",
      stappen: ['Zoek de stam (fietsen → fiets).', "Laatste letter in 't kofschip? Dan ge- + stam + t (gefietst). Anders ge- + stam + d (gespeeld).", 'Twijfel? Maak het langer: de gefietste route, de gespeelde wedstrijd.'],
      voorbeelden: ['Ik heb gefietst.', 'Wij hebben gespeeld.', 'Het is gebeurd. (stam gebeur, r → d)'],
      truc: 'Verlengen helpt: hoor je in de langere vorm een t (gefietste), dan schrijf je een t.'
    },
    bijv: {
      titel: 'Een voltooid deelwoord als bijvoeglijk naamwoord',
      regel: 'Staat het deelwoord vóór een zelfstandig naamwoord, dan zegt het iets over dat woord. Vaak krijgt het dan een -e: de verbrande taart. Dat is geen verleden tijd!',
      stappen: ['Zoek het deelwoord: verbranden → verbrand.', 'Zet er -e achter als het vóór het woord staat: de verbrande taart.', 'Geen extra d of t: verbrande (niet verbrandde, dat is verleden tijd).'],
      voorbeelden: ['de geplande reis', 'een gebroken been', 'het verloren pakje'],
      truc: 'Vraag: gebeurt het nu of toen (dan is het een persoonsvorm), of zegt het iets over een ding (dan is het een bijvoeglijk naamwoord)?'
    },
    engels: {
      titel: 'Engelse werkwoorden',
      regel: "Engelse werkwoorden vervoeg je als Nederlandse. Je kijkt naar de laatste letter die je hoort, en gebruikt 't kofschip.",
      stappen: ['Stam = het hele werkwoord min -en: downloaden → download, updaten → update.', "Laatste klank in 't kofschip? Dan -te (updatete, skatete), anders -de (downloadde, gamede).", 'Voltooid deelwoord: gedownload, geüpdatet, gerecycled.'],
      voorbeelden: ['Ik download het spel. Gisteren downloadde ik het.', 'Hij heeft de app geüpdatet.', 'Wij hebben gegamed.'],
      truc: 'Doe alsof het een Nederlands woord is en luister naar de laatste klank van de stam.'
    },
    val: {
      titel: 'De bekende instinkers',
      regel: 'Bij deze zinnen zet je hoofd je op het verkeerde been. Kijk heel precies wie het onderwerp is en welke tijd het is.',
      stappen: [
        '"je" kan ook "jouw" betekenen: Vindt je moeder het goed? (je moeder = zij → stam + t)',
        'Bij u komt er altijd een t: Wordt u al geholpen?',
        'Werkwoorden met be-, ge-, ver-, ont-: hij beantwoordt (nu) of het is beantwoord (voltooid deelwoord).',
        'Gebeurt of gebeurd? Nu: het gebeurt. Met is/heeft: het is gebeurd.'
      ],
      voorbeelden: ['Word je ziek? (je = jij, achter het werkwoord)', 'Wordt je broer ook ziek? (je broer = hij)', 'Het ongeluk is gisteren gebeurd.'],
      truc: 'Vervang het werkwoord door "lopen": loopt je broer? → dus wordt je broer.'
    }
  },

  woorden: {
    klankgroepen: {
      titel: 'Klankgroepen: één of twee letters',
      regel: 'Een lange klank aan het eind van een klankgroep schrijf je met één letter (ma-nen). Een korte klank krijgt een dubbele medeklinker erachter (man-nen).',
      voorbeelden: ['bomen (bo-men), maar bommen (bom-men)', 'straten, maar katten', 'rijen, ruzie'],
      truc: 'Klap het woord in stukjes. Eindigt een stukje op een lange klank? Dan één klinker.'
    },
    'ei-ij': {
      titel: 'ei of ij',
      regel: 'Je hoort geen verschil tussen ei en ij. Je moet het woordbeeld onthouden.',
      voorbeelden: ['ei: klein, trein, eigen, meisje', 'ij: bijna, tijd, wijzer, prijs', 'Achtervoegsel -lijk en -heid: altijd zo (vrolijk, vrijheid)'],
      truc: 'Twijfel? Denk aan een familiewoord dat je zeker weet: tijd → tijden, getijde.'
    },
    'au-ou': {
      titel: 'au of ou',
      regel: 'Ook au en ou klinken hetzelfde. Onthoud het woordbeeld. Aan het eind van een woord is het vaak -ouw of -auw.',
      voorbeelden: ['au: blauw, saus, pauze, auto', 'ou: koud, oud, hout, vrouw', 'ouw/auw: touw, rauw, mouw, gauw'],
      truc: 'Kijk naar woorden uit dezelfde familie: koud → kou, vrouw → vrouwen.'
    },
    'g-ch': {
      titel: 'g of ch',
      regel: 'Je hoort geen verschil tussen g en ch. Maak het woord langer of zoek een familiewoord.',
      voorbeelden: ['dag → dagen (g)', 'lach → lachen (ch)', 'licht, nacht, acht: ch voor de t'],
      truc: 'Voor een t schrijf je bijna altijd ch: nacht, lucht, gezicht.'
    },
    '-tie': {
      titel: 'Woorden op -tie',
      regel: 'Je hoort "sie" of "tsie", maar je schrijft meestal -tie. Er zijn een paar woorden op -sie (televisie) en -cie (provincie).',
      voorbeelden: ['vakantie, politie, informatie', 'reactie, actie (-ctie)', 'uitzonderingen: televisie, discussie, provincie'],
      truc: 'Begin met -tie. Ken je het woord als uitzondering, dan pas iets anders.'
    },
    '-ig-lijk-isch': {
      titel: 'Achtervoegsels: -ig, -lijk, -isch',
      regel: 'Aan het eind hoor je vaak "ug" of "luk", maar je schrijft -ig en -lijk. Bij "ies" schrijf je -isch.',
      voorbeelden: ['gezellig, vrolijk, eerlijk', 'praktisch, logisch, typisch', 'meervoud: logische, vrolijke'],
      truc: 'Hoor je "ies" aan het eind van een bijvoeglijk naamwoord? Dan -isch.'
    },
    'c-k-s': {
      titel: 'c, k of s',
      regel: 'Klinkt de c als k, dan schrijf je vaak een k. Maar in veel leenwoorden blijft de c staan. Ook de s-klank kan een c zijn (cent, citroen).',
      voorbeelden: ['k: kaart, kamer, kassa', 'c als k: concert, camping, computer', 'c als s: centrum, citroen, cent'],
      truc: 'Leenwoorden (uit het Frans of Engels) houden vaak hun c. Ken je het woordbeeld, vertrouw erop.'
    },
    leenwoord: {
      titel: 'Leenwoorden',
      regel: 'Leenwoorden komen uit een andere taal en houden vaak hun eigen spelling. Daar is geen regel voor: je onthoudt het woordbeeld.',
      voorbeelden: ['uit het Frans: bureau, cadeau, chauffeur, horloge, niveau', 'uit het Engels: computer, team, e-mail', 'uit het Italiaans: spaghetti, pizza'],
      truc: 'Maak een eigen lijstje van leenwoorden die je moeilijk vindt, en schrijf ze een paar keer op.'
    },
    dubbel: {
      titel: 'Dubbele medeklinkers in lange woorden',
      regel: 'Ook in lange woorden geldt: na een korte klank aan het eind van een klankgroep komt een dubbele medeklinker.',
      voorbeelden: ['ver-ras-sing (ras-sen)', 'toe-val-lig (val-len)', 'com-mis-sie, in-te-res-sant'],
      truc: 'Knip het woord in klankgroepen en kijk bij elk stukje of de klank kort is.'
    },
    'tussen-n': {
      titel: 'Tussen-n in samenstellingen',
      regel: 'Heeft het eerste deel een meervoud dat alleen op -en eindigt, dan schrijf je de n ook in de samenstelling.',
      voorbeelden: ['pan → pannen → pannenkoek', 'boek → boeken → boekenkast', 'Geen meervoud op alleen -en? Geen n: rijstebrij (rijst heeft geen meervoud). Let op uitzonderingen zoals zonnebloem.'],
      truc: 'Vraag: wat is het meervoud van het eerste woord? Alleen -en? Schrijf de n.'
    },
    'tussen-s': {
      titel: 'Tussen-s in samenstellingen',
      regel: 'Hoor je een s tussen de twee delen, dan schrijf je die. Hoor je hem niet, dan schrijf je hem ook niet.',
      voorbeelden: ['verjaardag + s + feest → verjaardagsfeest', 'stad + s + park → stadspark', 'zon + s + ondergang → zonsondergang'],
      truc: 'Zeg het woord hardop en rustig: hoor je de s, schrijf hem.'
    },
    meervoud: {
      titel: 'Meervoud: -en, -s of \'s',
      regel: "Meestal -en of -s. Eindigt een woord op a, i, o, u of y, dan krijgt het meervoud 's, anders zou je de klank verkeerd lezen.",
      voorbeelden: ["auto → auto's, menu → menu's, baby → baby's", 'tafel → tafels, boek → boeken', "Maar: op -é zonder apostrof: cafés"],
      truc: "Zou je het meervoud verkeerd uitspreken zonder apostrof (autos)? Dan 's."
    },
    verkleinwoord: {
      titel: 'Verkleinwoorden',
      regel: 'Verkleinwoorden krijgen -je, -tje, -pje, -kje of -etje. Na een lange klinker aan het eind verdubbel je die klinker.',
      voorbeelden: ['huis → huisje, boom → boompje, koning → koninkje', 'paraplu → parapluutje, café → cafeetje', "auto → autootje"],
      truc: 'Zeg het verkleinwoord hardop: wat hoor je? Bij een lange klank aan het eind: verdubbel.'
    },
    hoofdletter: {
      titel: 'Hoofdletters',
      regel: 'Een hoofdletter schrijf je aan het begin van een zin, bij namen (personen, landen, plaatsen, talen, feestdagen) en bij het begin van wat iemand zegt.',
      voorbeelden: ['Wij gaan naar België en spreken Frans.', 'Met Kerstmis eten we bij oma.', 'Hij riep: "Kom je ook?"'],
      truc: 'Dagen, maanden en seizoenen krijgen géén hoofdletter: maandag, oktober, de zomer.'
    },
    apostrof: {
      titel: "De apostrof in 's",
      regel: "In 's ochtends, 's avonds en 's nachts staat de apostrof op de plek van weggelaten letters (des). Hij staat altijd vóór de s.",
      voorbeelden: ["'s ochtends, 's middags, 's zomers", "Aan het begin van een zin: 's Avonds lees ik.", "Niet: s'ochtends"],
      truc: "Het is een kort woordje: 's. Daarna een spatie en dan het woord."
    },
    bijvoeglijk: {
      titel: 'Bijvoeglijke naamwoorden',
      regel: 'Zegt een woord waarvan iets gemaakt is, dan krijgt het -en: houten, gouden, wollen. Verder krijgt een bijvoeglijk naamwoord vaak een -e.',
      voorbeelden: ['een houten bank, een gouden ring', 'een mooie dag, het grote huis', 'Bij een het-woord met een: een groot huis'],
      truc: 'Gemaakt van …? Dan -en: van wol → wollen.'
    },
    weetwoord: {
      titel: 'Weetwoorden',
      regel: 'Bij sommige woorden kun je de spelling niet horen of afleiden. Die moet je gewoon weten.',
      voorbeelden: ['plotseling, natuurlijk, alsjeblieft', 'd of t aan het eind: hond (honden), want (geen langere vorm)'],
      truc: 'Maak het woord langer als dat kan (hond → honden). Kan dat niet, onthoud het woordbeeld.'
    },
    trema: {
      titel: 'Het trema (¨)',
      regel: 'Een trema zet je op een klinker die een nieuwe klankgroep begint, als je hem anders verkeerd zou lezen.',
      voorbeelden: ['ruïne (ru-ine, niet rui-ne)', 'ideeën, België, reünie', 'Niet nodig als je het niet verkeerd kunt lezen: oase'],
      truc: 'Lees het woord zonder trema. Lees je het verkeerd? Dan heeft het een trema nodig.'
    },
    koppelteken: {
      titel: 'Het koppelteken (-)',
      regel: 'In samenstellingen zet je een koppelteken als twee klinkers verkeerd samen gelezen zouden worden, en bij windrichting + naam.',
      voorbeelden: ['zee-egel, auto-ongeluk, mini-ijsje', 'Noord-Holland, Zuid-Afrika', 'Geen koppelteken als het goed leest: fotoalbum'],
      truc: 'Lees je de klinkers samen als één klank (zeee)? Dan een koppelteken ertussen.'
    }
  },

  rekenen: {
    getallen: {
      titel: 'Grote getallen en de plaats van een cijfer',
      regel: 'Elk cijfer heeft een waarde door zijn plek: eenheden, tientallen, honderdtallen, duizendtallen, enzovoort.',
      voorbeelden: ['In 45.678 is de 5 vijfduizend waard.', 'Twee miljoen veertigduizend = 2.040.000', 'Getallen ordenen: vergelijk eerst het aantal cijfers, dan van links naar rechts.'],
      truc: 'Schrijf het getal in een plaatswaardeschema (M · HD · TD · D · H · T · E).'
    },
    afronden: {
      titel: 'Afronden en schatten',
      regel: 'Kijk naar het cijfer rechts van de plek waarop je afrondt: 5 of meer → naar boven, minder dan 5 → naar beneden.',
      voorbeelden: ['3.462 op honderdtallen: kijk naar de 6 → 3.500', '12,348 op één decimaal: kijk naar de 4 → 12,3', 'Schatten: 398 × 51 ≈ 400 × 50 = 20.000'],
      truc: 'Zet een streepje na het cijfer waarop je afrondt en kijk alleen naar het cijfer erna.'
    },
    bewerkingen: {
      titel: 'Handig rekenen: keer, delen en de volgorde',
      regel: 'Splits grote sommen in stukken die je makkelijk kunt uitrekenen. Bij een lange som: eerst keer en delen, daarna plus en min.',
      voorbeelden: ['34 × 26 = 30 × 26 + 4 × 26 = 780 + 104 = 884', '756 : 12: hoe vaak past 12? 12 × 60 = 720, rest 36 = 3 × 12 → 63', '5 + 3 × 4 = 5 + 12 = 17'],
      truc: 'Controleer een deelsom met keer: 63 × 12 = 756? Dan klopt het.'
    },
    kommagetallen: {
      titel: 'Rekenen met kommagetallen',
      regel: 'Zet de komma\'s onder elkaar bij plus en min, en vul aan met nullen. Bij × 10, 100, 1000 schuift de komma naar rechts; bij : naar links.',
      voorbeelden: ['3,45 − 2,8 = 3,45 − 2,80 = 0,65', '0,8 is groter dan 0,75 (0,80 > 0,75)', '2,5 × 10 = 25 en 2,5 : 10 = 0,25'],
      truc: 'Rekenen met geld? Reken in centen en zet aan het eind de komma terug.'
    },
    breuken: {
      titel: 'Breuken',
      regel: 'Een breuk is een deel van een geheel. 3/4 van iets: eerst delen door 4, dan keer 3. Breuken optellen kan alleen met gelijke noemers.',
      voorbeelden: ['3/4 van 20 = 20 : 4 × 3 = 15', '1/2 + 1/3 = 3/6 + 2/6 = 5/6', '6/8 = 3/4 (teller en noemer door 2)'],
      truc: 'Noemer = in hoeveel stukken, teller = hoeveel stukken je neemt.'
    },
    procenten: {
      titel: 'Procenten',
      regel: 'Procent betekent "van de honderd". Reken via 10% of 1%: 10% is delen door 10, 1% is delen door 100.',
      voorbeelden: ['15% van 80: 10% = 8, 5% = 4, samen 12', '25% = 1/4, 50% = 1/2, 75% = 3/4', 'Na 20% korting betaal je nog 80%.'],
      truc: 'Procenten van verschillende bedragen mag je niet zomaar optellen of aftrekken: reken stap voor stap.'
    },
    verhoudingen: {
      titel: 'Verhoudingen en de verhoudingstabel',
      regel: 'Bij een verhouding veranderen twee dingen samen. Zet ze in een tabel en doe met de bovenste en onderste rij hetzelfde.',
      voorbeelden: ['4 personen → 300 g, 1 persoon → 75 g, 6 personen → 450 g', 'Goedkoopste pak? Reken uit wat één stuk kost.', '1 deel siroop op 4 delen water = 5 delen samen'],
      truc: 'Ga eerst naar 1 (één persoon, één stuk), daarna naar wat je zoekt.'
    },
    schaal: {
      titel: 'Schaal en kaarten',
      regel: 'Schaal 1 : 50.000 betekent: 1 cm op de kaart is 50.000 cm in het echt. Reken daarna om naar meter of kilometer.',
      voorbeelden: ['1 : 50.000 → 1 cm = 50.000 cm = 500 m = 0,5 km', '4 cm op die kaart = 2 km', '3 km in het echt = 6 cm op de kaart'],
      truc: 'Weghalen: 2 nullen voor meter, 5 nullen voor kilometer.'
    },
    snelheid: {
      titel: 'Snelheid, afstand en tijd',
      regel: 'Snelheid is hoeveel kilometer je in één uur aflegt. Afstand = snelheid × tijd.',
      voorbeelden: ['60 km per uur = 1 km per minuut', '15 km per uur, 20 minuten = 1/3 uur → 5 km', '12 km in 2,5 uur → 12 : 2,5 = 4,8 km per uur'],
      truc: 'Maak een verhoudingstabel met km en minuten: 60 minuten ↔ de snelheid.'
    },
    tijd: {
      titel: 'Rekenen met tijd',
      regel: 'Een uur heeft 60 minuten, niet 100. Tel via het hele uur.',
      voorbeelden: ['9:45 tot 12:05: 15 min tot 10:00, 2 uur tot 12:00, plus 5 min → 140 minuten', '3/4 uur = 45 minuten', '23:00 + 4 uur 35 min = 03:35 (na middernacht weer vanaf 0)'],
      truc: 'Teken een tijdlijn met de hele uren erop en tel de sprongen.'
    },
    eenheden: {
      titel: 'Maten omrekenen',
      regel: 'Bij lengte, gewicht en inhoud is elke stap × 10 of × 1000. Bij oppervlakte (m², cm²) is elke stap × 100, omdat het lengte × breedte is.',
      voorbeelden: ['1 km = 1000 m, 1 m = 100 cm', '1 kg = 1000 g, 1 liter = 1000 ml = 10 dl', '1 m² = 100 cm × 100 cm = 10.000 cm²'],
      truc: 'Van groot naar klein: keer. Van klein naar groot: delen.'
    },
    meetkunde: {
      titel: 'Omtrek, oppervlakte en inhoud',
      regel: 'Omtrek is de rand: tel alle zijden op (in m). Oppervlakte is wat erbinnen past: lengte × breedte (in m²). Een driehoek is de helft van de rechthoek eromheen. Inhoud is lengte × breedte × hoogte (in m³ of liter).',
      voorbeelden: ['Rechthoek 8 bij 5: omtrek 8 + 5 + 8 + 5 = 26 m, oppervlakte 8 × 5 = 40 m²', 'Driehoek, onderkant 6 en hoogte 4: 6 × 4 : 2 = 12 m²', 'Terugrekenen: 48 m² en 6 m breed → 48 : 6 = 8 m lang', 'Omtrek 30 m en 9 m lang → 30 : 2 = 15, dus 15 − 9 = 6 m breed', 'L-vorm of vorm met een gat: grote rechthoek min het stuk dat eruit is', 'Aquarium 50 × 30 × 40 cm = 60.000 cm³ = 60 liter'],
      truc: 'Gaat het om de rand (hek, lint, plint) of om wat je bedekt (gras, tegels, verf)? Maak een schetsje en zet alle maten erbij, ook die je eerst moet uitrekenen.'
    },
    gemiddelde: {
      titel: 'Het gemiddelde',
      regel: 'Tel alles op en deel door het aantal.',
      voorbeelden: ['6, 7, 8, 9 → 30 : 4 = 7,5', 'Welk cijfer heb je nodig? Reken het totaal dat je wilt uit en trek af wat je al hebt.'],
      truc: 'Controleer: ligt het gemiddelde tussen het laagste en het hoogste getal?'
    },
    verbanden: {
      titel: 'Tabellen, roosters en patronen',
      regel: 'Lees eerst wat er in de kop van de tabel staat. Zoek dan de rij en de kolom die je nodig hebt. Bij een patroon: kijk wat er steeds bijkomt.',
      voorbeelden: ['Bus van 09:03 tot 09:38 = 35 minuten', 'Tafels: 4, 6, 8 stoelen → steeds 2 erbij', 'Bij 12 tafels: 4 + 11 × 2 = 26'],
      truc: 'Zet je vinger op de rij en de kolom; waar ze elkaar raken staat je antwoord.'
    },
    waarom: {
      titel: 'Weten waarom: klopt de redenering?',
      regel: 'Bij zo\'n vraag gaat het niet alleen om het antwoord, maar om de manier. Probeer de redenering zelf uit met makkelijke getallen.',
      voorbeelden: ['10% erbij en 10% eraf: 100 → 110 → 99, dus niet hetzelfde', '2× zo lang en 2× zo breed → 4× zo groot', 'Delen door 0,5 maakt een getal groter: 6 : 0,5 = 12'],
      truc: 'Twijfel je over een regel? Test hem met 10 of 100, dan zie je meteen of hij klopt.'
    }
  },

  lezen: {
    informatie: {
      titel: 'Informatie terugzoeken',
      regel: 'Het antwoord staat in de tekst. Zoek het terug in plaats van het uit je hoofd te doen.',
      stappen: ['Lees de vraag en zoek het sleutelwoord.', 'Zoek dat woord (of een woord dat erop lijkt) in de tekst.', 'Lees de zin ervoor en erna, en vergelijk elk antwoord met de tekst.'],
      voorbeelden: ['"Welke bewering klopt NIET?": streep de antwoorden af die je in de tekst terugvindt.'],
      truc: 'Een antwoord dat "een beetje waar" klinkt, is niet genoeg: het moet echt in de tekst staan.'
    },
    woord: {
      titel: 'Een woord begrijpen uit de tekst',
      regel: 'Ken je een woord niet? Dan helpt de zin eromheen. Vaak staat er een uitleg, een voorbeeld of een tegenstelling in de buurt.',
      stappen: ['Lees de hele zin en de zin erna.', 'Vul elk antwoord in op de plek van het woord.', 'Welk antwoord past het beste in de zin?'],
      voorbeelden: ['"De tent was beschut: de wind kon er niet bij." → beschut = beschermd tegen wind'],
      truc: 'Kijk ook naar het woord zelf: in "onbetaalbaar" zitten "on-" en "betaal".'
    },
    bedoeling: {
      titel: 'Wat wil de schrijver?',
      regel: 'Een schrijver wil je iets leren (informeren), overtuigen, iets laten doen (instructie) of je vermaken (verhaal).',
      stappen: ['Wat voor tekst is het? Informatief, betoog, instructie of verhaal?', 'Waarom staat dít zinnetje of deze alinea erin: om iets uit te leggen, als voorbeeld, om je nieuwsgierig te maken?'],
      voorbeelden: ['"Ik vind dat …" → overtuigen', '"Stap 1, stap 2" → iets laten doen', 'Feiten over een dier → informeren'],
      truc: 'Kijk naar het eind van de tekst: daar staat vaak wat de schrijver wil.'
    },
    conclusie: {
      titel: 'Tussen de regels lezen',
      regel: 'Soms staat het antwoord er niet letterlijk, maar kun je het afleiden: je combineert wat er staat met wat je zelf weet.',
      stappen: ['Zoek de zinnen die over de vraag gaan.', 'Wat volgt daar logisch uit?', 'Kies het antwoord dat je met de tekst kunt bewijzen, niet het antwoord dat je zelf het leukst vindt.'],
      voorbeelden: ['"Ze trok haar jas dichter om zich heen." → het was koud, ook al staat dat er niet.'],
      truc: 'Vraag bij elk antwoord: welke zin in de tekst bewijst dit?'
    },
    beeldspraak: {
      titel: 'Beeldspraak en figuurlijk taalgebruik',
      regel: 'Bij beeldspraak bedoelt de schrijver iets anders dan er letterlijk staat. Hij vergelijkt iets, of gebruikt een uitdrukking.',
      voorbeelden: ['"De handen uit de mouwen steken" = hard aan het werk gaan', '"Haar buik voelde als een wasmachine" = ze was zenuwachtig', '"De wind huilde" = het waaide hard (de wind doet alsof hij een mens is)'],
      truc: 'Vraag: kan dit echt zo? Nee? Dan is het figuurlijk. Wat wil de schrijver ermee laten voelen?'
    },
    verband: {
      titel: 'Signaalwoorden en verbanden',
      regel: 'Signaalwoorden laten zien hoe zinnen met elkaar te maken hebben.',
      stappen: ['oorzaak/reden: want, omdat, doordat', 'gevolg: daardoor, dus, daarom', 'tegenstelling: maar, toch, echter', 'volgorde/tijd: eerst, daarna, ten slotte', 'doel: om … te, zodat'],
      voorbeelden: ['"Het regende. Toch gingen we fietsen." → tegenstelling'],
      truc: 'Omcirkel het signaalwoord en lees de zin ervoor en erna samen.'
    },
    verwijswoord: {
      titel: 'Verwijswoorden',
      regel: 'Woorden als hij, zij, het, die, dat, daar, dit en zo verwijzen naar iets wat eerder in de tekst staat.',
      stappen: ['Zoek in de zinnen vóór het verwijswoord.', 'Vul elk antwoord in op de plek van het verwijswoord.', 'Klopt de zin dan nog? Dan heb je het.'],
      voorbeelden: ['"De ijsvogel duikt. Daarna vliegt hij terug." → hij = de ijsvogel'],
      truc: 'Een verwijswoord kan ook naar een hele zin wijzen: "Dat is bijzonder."'
    },
    schema: {
      titel: 'Tabellen, roosters en dienstregelingen lezen',
      regel: 'Lees eerst de kopjes van de rijen en kolommen. Zoek dan precies de rij en kolom die bij de vraag horen.',
      stappen: ['Wat staat er bovenaan en links?', 'Welke rij en kolom heb je nodig?', 'Moet je nog rekenen (verschil in tijd, prijs keer aantal)?'],
      voorbeelden: ['Vertrek 09:03, aankomst 09:38 → 35 minuten', 'Kinderkaartje € 4,50, 3 kinderen → € 13,50'],
      truc: 'Lees ook de kleine lettertjes eronder: daar staan vaak uitzonderingen (alleen op zaterdag, kinderen gratis).'
    },
    personage: {
      titel: 'Personages en het verhaal',
      regel: 'Wat een personage doet, zegt en voelt, vertelt je wat voor iemand het is. Let op wat hij doet, niet alleen op wat er over hem gezegd wordt.',
      stappen: ['Wat doet het personage?', 'Waarom zou hij dat doen?', 'Hoe verandert hij in het verhaal?'],
      voorbeelden: ['Fenna merkt dat niemand Tomasz ziet en gaat naar hem toe → ze let op anderen en durft iets te doen'],
      truc: 'Zoek twee momenten in het verhaal die je antwoord bewijzen.'
    },
    hoofdgedachte: {
      titel: 'Hoofdgedachte en samenvatten',
      regel: 'De hoofdgedachte is wat de schrijver over het onderwerp wil zeggen, over de hele tekst. Een samenvatting noemt kort het belangrijkste uit alle alinea\'s.',
      stappen: ['Wat is het onderwerp (in een paar woorden)?', 'Wat zegt elke alinea erover?', 'Welk antwoord past bij álle alinea\'s, niet bij één?'],
      voorbeelden: ['Te smal: gaat over één alinea. Te breed: gaat over meer dan de tekst. Fout: klopt niet met de tekst.'],
      truc: 'Kijk naar de titel, de eerste en de laatste alinea: daar staat vaak de hoofdgedachte.'
    },
    opbouw: {
      titel: 'De opbouw van een tekst',
      regel: 'Een tekst heeft een inleiding (waar gaat het over?), een kern (de uitleg of het verhaal) en een slot (conclusie, samenvatting of afloop).',
      stappen: ['Inleiding: maakt nieuwsgierig of noemt het onderwerp.', 'Kern: elke alinea vertelt iets nieuws.', 'Slot: rondt af.'],
      voorbeelden: ['"Waar gaat alinea 3 over?" → lees de eerste zin van die alinea: die vat hem vaak samen.'],
      truc: 'Geef elke alinea in je hoofd een kopje van een paar woorden.'
    },
    mening: {
      titel: 'Feit of mening, standpunt en argument',
      regel: 'Een feit kun je controleren. Een mening is wat iemand vindt. Het standpunt is wat de schrijver vindt; de argumenten zijn de redenen waarom.',
      stappen: ['Feit: "Het water is 12 graden."', 'Mening: "Het water is veel te koud."', 'Standpunt: "Ik vind dat …"; argument: "want …"'],
      voorbeelden: ['Woorden als vind, denk, mooi, beter, moeten wijzen vaak op een mening.'],
      truc: 'Kun je het nameten of opzoeken? Dan is het een feit.'
    },
    vergelijken: {
      titel: 'Twee teksten vergelijken',
      regel: 'Bij twee teksten zoek je de informatie in allebei en leg je ze naast elkaar.',
      stappen: ['Wat staat er in tekst 1 over de vraag?', 'Wat staat er in tekst 2?', 'Waar zijn ze het eens, waar verschillen ze, en wat heb je van allebei nodig?'],
      voorbeelden: ['Rooster + advertentie: op welke dag kan zij naar allebei?'],
      truc: 'Schrijf het antwoord uit tekst 1 even op voordat je tekst 2 leest.'
    }
  },

  // Zinnen (vanaf 7 december): leestekens en zinsbouw, per soort.
  zinnen: {
    komma: {
      titel: 'Waar hoort een komma?',
      regel: 'Een komma zet je op een paar vaste plekken. Twijfel je, kijk dan welke regel past.',
      stappen: [
        'Een opsomming: een komma tussen de dingen, maar niet vóór en of of (appels, peren en bananen).',
        'Twee persoonsvormen naast elkaar: daartussen een komma (Als het sneeuwt, gaan we sleeën).',
        'Je spreekt iemand aan, of je begint met ja, nee of hé: komma erna (Noor, kom je? Ja, dat klopt).',
        'Een stukje extra uitleg midden in de zin: komma ervoor en erna (Mijn oom, de bakker, bakt oliebollen).',
        'Iemand zegt iets en daarna staat wie het zei: de komma komt binnen de aanhalingstekens ("Kom op," riep de trainer).'
      ],
      voorbeelden: ['Als de vijver bevroren is, gaan we schaatsen.', 'We kochten slingers, kaarsjes en een piek.', 'Juf, mag ik iets vragen?'],
      truc: 'Zoek de persoonsvormen. Staan er twee vlak naast elkaar, dan zet je er een komma tussen.'
    },
    aanhalingstekens: {
      titel: 'Aanhalingstekens: wat iemand precies zegt',
      regel: 'Wat iemand letterlijk zegt, zet je tussen aanhalingstekens. Het begint met een hoofdletter, en het leesteken van wat er gezegd wordt staat binnen de aanhalingstekens.',
      stappen: [
        'Staat wie het zegt vooraan? Dan een dubbele punt: Mama zei: "We gaan eten."',
        'Staat wie het zegt erachter? Dan eindigt het gezegde met een komma, vraagteken of uitroepteken binnen de aanhalingstekens: "We gaan eten," zei mama.',
        'Is het gezegde in tweeën geknipt? Het tweede stuk begint met een kleine letter: "Kom je," vroeg ze, "of blijf je?"'
      ],
      voorbeelden: ['Opa vroeg: "Wie wil er nog een oliebol?"', '"Ik!" riep mijn broertje.', '"Kijk," zei Noor, "het sneeuwt."'],
      truc: 'Het leesteken hoort bij wat er gezegd wordt, dus het staat binnen de aanhalingstekens.'
    },
    leestekens: {
      titel: 'Punt, vraagteken, uitroepteken en dubbele punt',
      regel: 'Aan het eind van een zin staat een punt, een vraagteken (een vraag) of een uitroepteken (iets roepen). Een dubbele punt komt vóór een opsomming of een uitleg.',
      stappen: [
        'Stelt de zin echt een vraag aan iemand? Dan een vraagteken.',
        'Vertel je alleen dát je iets vraagt of je afvraagt (Ik vraag me af of het gaat sneeuwen)? Dan een punt.',
        'Na een punt, vraagteken of uitroepteken begint de volgende zin met een hoofdletter. Na een dubbele punt niet (behalve als er iemand iets zegt).'
      ],
      voorbeelden: ['Gaat het morgen sneeuwen?', 'Ik vraag me af of het morgen gaat sneeuwen.', 'Neem mee: een muts, een sjaal en handschoenen.'],
      truc: 'Kun je de zin met "ja" of "nee" beantwoorden, of stel je hem echt aan iemand? Dan is het een vraag.'
    },
    persoonsvorm: {
      titel: 'De persoonsvorm vinden',
      regel: 'De persoonsvorm is het werkwoord dat verandert als je de zin in een andere tijd zet, of als je het onderwerp meervoud maakt. In een gewone zin staat hij vooraan of op de tweede plek.',
      stappen: [
        'Maak er een vraag van: het woord dat vooraan komt, is de persoonsvorm (Hij fietst naar school → Fietst hij naar school?).',
        'Of zet de zin in een andere tijd: het woord dat verandert, is de persoonsvorm (fietst → fietste).',
        'Er is maar één persoonsvorm per zin (zonder bijzin). De andere werkwoorden zijn geen persoonsvorm (Ik heb gefietst: heb).'
      ],
      voorbeelden: ['Mijn broer heeft de boom versierd. → heeft', 'Morgen gaan we schaatsen. → gaan'],
      truc: 'Dit is ook stap 1 bij de werkwoorden: eerst de persoonsvorm, dan het onderwerp, dan pas d of t.'
    },
    onderwerp: {
      titel: 'Het onderwerp vinden',
      regel: 'Het onderwerp is wie of wat iets doet of is. Het past bij de persoonsvorm: enkelvoud bij enkelvoud, meervoud bij meervoud.',
      stappen: [
        'Zoek eerst de persoonsvorm.',
        'Vraag: wie of wat + persoonsvorm? (Gisteren vond de buurjongen een sleutel. Wie vond? → de buurjongen)',
        'Neem alle woorden mee die erbij horen: de doos met kerstballen, mijn kleine broertje.',
        'Check: maak de persoonsvorm meervoud. Het onderwerp moet dan ook meervoud worden.'
      ],
      voorbeelden: ['Morgen komen mijn opa en oma. → mijn opa en oma', 'De doos met kerstballen staat op zolder. → de doos met kerstballen'],
      truc: 'Het onderwerp staat niet altijd vooraan! Na woorden als morgen, gisteren of daarom komt het pas na de persoonsvorm.'
    },
    voornaamwoord: {
      titel: 'Hun, zij, hen, die en dat',
      regel: 'Zij doet iets (onderwerp). Hun is van hen, of: aan hen. Hen gebruik je na een voorzetsel. Die hoort bij een de-woord, dat bij een het-woord.',
      stappen: [
        'Doen ze zelf iets? Dan zij: Zij hebben gewonnen (nooit: hun hebben).',
        'Is het van hen? Dan hun: hun fietsen. Geef je iets aan hen? Ook hun: Ik geef hun een cadeau.',
        'Staat er een voorzetsel voor (met, voor, bij, aan, naar)? Dan hen: Ik ga met hen mee.',
        'De-woord → die (de jongen die …). Het-woord → dat (het meisje dat …, het boek dat …).'
      ],
      voorbeelden: ['Zij komen morgen.', 'Ik heb hun een kaart gestuurd.', 'Dat cadeau is voor hen.', 'Het huis dat op de hoek staat.'],
      truc: 'Twijfel je tussen hun en zij? Vervang het door "wij" of "ons": wij hebben → zij hebben; ons fietsen → hun fietsen.'
    },
    vergelijken: {
      titel: 'Dan of als?',
      regel: 'Is iets anders (groter, kleiner, beter, meer)? Dan gebruik je dan. Is iets hetzelfde (even groot, net zo snel, zo)? Dan gebruik je als.',
      stappen: [
        'Staat er een woord met -er (groter, sneller) of meer, minder, ander? → dan.',
        'Staat er even, net zo of zo? → als.',
        'Na dan of als komt ik, jij, hij (niet mij, jou, hem): Hij is groter dan ik (ben).'
      ],
      voorbeelden: ['Mijn zus is ouder dan ik.', 'Het is even koud als gisteren.', 'Ik schaats net zo snel als jij.'],
      truc: 'Maak de zin af in je hoofd: groter dan ik ben. "Groter dan mij ben" kan niet, dus is het ik.'
    },
    congruentie: {
      titel: 'Enkelvoud of meervoud?',
      regel: 'De persoonsvorm past bij het onderwerp. Eén ding of persoon: enkelvoud. Meer: meervoud. Kijk naar het belangrijkste woord van het onderwerp.',
      stappen: [
        'Zoek het hele onderwerp: Het pakket met boeken …',
        'Wat is het hoofdwoord? Het pakket (niet de boeken).',
        'Eén pakket → enkelvoud: Het pakket met boeken staat in de gang.',
        'Iedereen, niemand, iemand en elk zijn enkelvoud: Iedereen heeft zin in de vakantie.'
      ],
      voorbeelden: ['De kinderen van mijn buurvrouw spelen buiten.', 'De doos met kerstballen staat op zolder.', 'Niemand weet het antwoord.'],
      truc: 'Haal het stukje met "met", "van" of "uit" even weg: De doos staat op zolder. Dan hoor je het meteen.'
    },
    zinsbouw: {
      titel: 'Een goede zin bouwen',
      regel: 'In een hoofdzin staat de persoonsvorm op de tweede plek. Begint de zin met iets anders dan het onderwerp, dan komt het onderwerp ná de persoonsvorm. In een bijzin (met omdat, als, dat …) staat de persoonsvorm achteraan.',
      stappen: [
        'Hoofdzin: Ik ga morgen schaatsen. Morgen ga ik schaatsen (niet: Morgen ik ga).',
        'Bijzin: …, omdat ik ziek ben (niet: omdat ik ben ziek).',
        'Eén ontkenning is genoeg: Ik heb niemand gezien (niet: Ik heb niet niemand gezien).'
      ],
      voorbeelden: ['Na de vakantie begint de toets.', 'Ik blijf thuis, omdat het zo glad is.'],
      truc: 'Tel de stukjes: wat staat er vóór de persoonsvorm? Dat is precies één zinsdeel.'
    }
  }
};

// Welke leeskaart bij welke vaardigheid hoort (op een stukje van de naam).
const MOCHI_LEESKAART_BIJ = [
  [/vergelijk|twee teksten|combineren|verbinden|teksten beoordelen/i, 'vergelijken'],
  [/schema|tabel|programma|prijslijst|dienstregeling|rooster|menukaart|poster|rekenen met/i, 'schema'],
  [/verwijs|verwijzing/i, 'verwijswoord'],
  [/signaal|verband|oorzaak|middel|volgorde/i, 'verband'],
  [/beeldspraak|figuurlijk|symbool|rijm|dicht|strofe/i, 'beeldspraak'],
  [/woordbetekenis/i, 'woord'],
  [/hoofdgedachte|samenvat|onderwerp|titel|thema/i, 'hoofdgedachte'],
  [/alinea|opbouw|structuur|inleiding|slot/i, 'opbouw'],
  [/feit|mening|standpunt|argument|advies/i, 'mening'],
  [/personage|gevoel|ontwikkeling|realistisch|soort verhaal|vertel|tijd in|verhaal/i, 'personage'],
  [/bedoeling|tekstdoel|formulering|boodschap|nieuwsbericht/i, 'bedoeling'],
  [/conclusie|tussen de regels|eigen kennis|toepassen|instructie/i, 'conclusie'],
  [/./, 'informatie']
];

// Welke rekenkaart bij welk onderwerp (sub uit mochi-niveaus.js).
const MOCHI_REKENKAART_BIJ = {
  getallenlijn: 'getallen', positiewaarde: 'getallen', getalnotatie: 'getallen',
  afronden: 'afronden', schatten: 'afronden',
  vermenigvuldigen: 'bewerkingen', delen: 'bewerkingen', delen_met_rest: 'bewerkingen', volgorde_bewerkingen: 'bewerkingen',
  rekenstrategie: 'waarom',
  kommagetallen: 'kommagetallen', kommagetallen_geld: 'kommagetallen', kommagetallen_ordenen: 'kommagetallen', delen_decimaal: 'kommagetallen',
  breuken: 'breuken', deel_geheel: 'breuken',
  procenten: 'procenten',
  verhoudingstabel: 'verhoudingen', prijs_per_eenheid: 'verhoudingen', mengverhouding: 'verhoudingen', vergroting: 'waarom',
  schaal: 'schaal', snelheid: 'snelheid', tijd: 'tijd',
  lengte_eenheden: 'eenheden', inhoud_eenheden: 'eenheden', gewicht_eenheden: 'eenheden', inhoud_gewicht_eenheden: 'eenheden', oppervlakte_eenheden: 'eenheden',
  oppervlakte: 'meetkunde', omtrek: 'meetkunde', inhoud: 'meetkunde',
  gemiddelde: 'gemiddelde', tabel_grafiek: 'verbanden', patronen: 'verbanden'
};
