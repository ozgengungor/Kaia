/*
 * Mochi — begrijpend lezen, drie extra vragen per tekst (dag 69 t/m 95,
 * vanaf 27 december 2026).
 *
 * Achter de zes vragen bij de tekst van de dag komen er drie bij, voor de
 * vaardigheden die de IEP-toets veel vraagt en die in de laatste weken weinig
 * voorkwamen:
 *   7. de hoofdgedachte (of de beste titel, samenvatting, het thema)
 *   8. de opbouw: wat doet een alinea, hoe is de tekst opgebouwd
 *   9. feit of mening (zakelijke teksten), of bij een verhaal: een mening van
 *      een personage, of tussen de regels lezen
 * De vragen staan achter de bestaande, zodat de vraagnummers van de gewone
 * stof gelijk blijven. erbij() zet ze in MOCHI_LEZEN, en hun
 * referentieniveaus in MOCHI_NIVEAUS (allebei als die geladen zijn; het mag
 * vaker aangeroepen worden).
 */
const MOCHI_LEZEN_EXTRA = {
  vanaf: 68,   // dag-index 68 = dag 69 = 27 december 2026
  vragen: [
    [
      {
        "vaardigheid": "Thema",
        "vraag": "Wat is de boodschap van dit verhaal?",
        "opties": [
          "Een brief aan jezelf schrijven is een leuke traditie op oudejaarsavond.",
          "Als je durft te zeggen wat je echt wilt, valt dat vaak mee.",
          "Toneelspelen is eigenlijk veel leuker dan voetballen.",
          "Ouders worden snel boos als hun kind met een sport stopt."
        ],
        "goed": 1,
        "uitleg": "Lars was bang om te zeggen dat hij wilde stoppen, maar zijn vader was niet boos (alinea 3). Lars schrijft zelf op: zeggen wat je echt wilt, is minder eng dan je denkt (alinea 4). De brief is maar een detail, en dat toneel leuker is dan voetbal geldt alleen voor Lars."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 3 in dit verhaal?",
        "opties": [
          "Het laat zien wat Lars in zijn nieuwe brief schrijft.",
          "Het beschrijft de rommelige sfeer op oudejaarsavond.",
          "Het blikt terug op wat Lars het afgelopen jaar heeft meegemaakt.",
          "Het vertelt hoe het verhaal op oudejaarsavond afloopt."
        ],
        "goed": 2,
        "uitleg": "In alinea 3 denkt Lars terug aan vorig jaar: de buikpijn, het gesprek in maart en de toneelclub. Dat is een terugblik. De nieuwe brief en de afloop staan pas in alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin is een mening van Lars, en geen feit uit het verhaal?",
        "opties": [
          "„Zeggen wat je echt wilt, is minder eng dan je denkt.”",
          "„Sinds september zat Lars bij de jeugdtoneelclub.”",
          "„In maart had hij het eindelijk gezegd, aan de keukentafel.”",
          "„In februari zou hij zijn eerste hoofdrol spelen.”"
        ],
        "goed": 0,
        "uitleg": "Dat iets „minder eng is dan je denkt”, is wat Lars vindt; een ander kan dat heel anders voelen. De andere zinnen vertellen wat er in het verhaal gebeurt of gaat gebeuren, en dat kun je in het verhaal nagaan."
      }
    ],
    [
      {
        "vaardigheid": "Titel",
        "vraag": "Welke titel past ook goed bij deze tekst?",
        "opties": [
          "Het beste recept voor oliebollen",
          "De legende van de Germaanse deegballen",
          "Waarom oliebollen zo ongezond zijn",
          "Eeuwenoud gebak: de geschiedenis van de oliebol"
        ],
        "goed": 3,
        "uitleg": "De hele tekst gaat over waar de oliebol vandaan komt: van een oude legende, via de zeventiende eeuw, tot nu. De legende van de Germanen staat alleen in alinea 2 en is dus te smal. Een recept of iets over gezondheid staat er niet in."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is deze tekst vooral opgebouwd?",
        "opties": [
          "In tijdsvolgorde: van een oude legende, via de zeventiende eeuw, naar nu",
          "Als probleem en oplossing: waarom oliebollen mislukken en hoe het beter kan",
          "Met voor- en nadelen: wat goed en wat slecht is aan oliebollen",
          "Als stappenplan: hoe je stap voor stap oliebollen bakt"
        ],
        "goed": 0,
        "uitleg": "Na de inleiding gaat alinea 2 over vroeger (de Germanen), alinea 3 over de zeventiende eeuw en alinea 4 over hoe het daarna ging en hoe het nu is. Dat is een tijdsvolgorde. Er wordt geen probleem opgelost en er staat geen recept in."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "In welke zin geeft de schrijver een oordeel, dus een mening?",
        "opties": [
          "„In 1667 verscheen een kookboek, De verstandige kock.”",
          "„Op een schilderij zit een vrouw naast een pan met heet vet.”",
          "„Het is dus waarschijnlijk vooral een mooie legende.”",
          "„In december staan er overal oliebollenkramen.”"
        ],
        "goed": 2,
        "uitleg": "Het woord „mooie” is een oordeel van de schrijver: niet iedereen hoeft de legende mooi te vinden (alinea 2). De andere zinnen kun je controleren, bijvoorbeeld door het kookboek of het schilderij op te zoeken. Dat zijn feiten. Ook „waarschijnlijk” laat zien dat de schrijver het niet zeker weet; het is dus geen feit dat je kunt controleren."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van alinea 3?",
        "opties": [
          "Je kiest je voornemen op een moment dat je moe bent van de feestdagen.",
          "Een mislukt voornemen geeft je een rotgevoel, waardoor je het later minder snel opnieuw probeert.",
          "De meeste mensen zijn hun voornemen binnen een paar weken alweer vergeten.",
          "Je kunt elke maandag of zelfs elke ochtend opnieuw beginnen."
        ],
        "goed": 1,
        "uitleg": "In alinea 3 legt de schrijver uit dat je je een mislukkeling voelt als je voornemen niet lukt, en dat je het daardoor later minder snel opnieuw probeert. De vermoeidheid en het snel vergeten staan in alinea 2, en het opnieuw beginnen op een gewoon moment staat in alinea 4."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is deze tekst opgebouwd?",
        "opties": [
          "Eerst de voordelen, daarna de nadelen van goede voornemens",
          "In tijdsvolgorde: van 1 januari tot het einde van het jaar",
          "Een vraag, en daarna verschillende antwoorden van lezers",
          "Standpunt, argumenten, een tegenargument en dan een advies"
        ],
        "goed": 3,
        "uitleg": "In alinea 1 geeft de schrijver zijn standpunt, in alinea 2 en 3 zijn argumenten, en in alinea 4 noemt hij een tegenargument en geeft hij een advies: begin klein. De schrijver noemt geen voordelen van voornemens en er komen geen lezers aan het woord."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een feit en geen mening?",
        "opties": [
          "„Uit enquêtes blijkt dat veel mensen hun voornemen binnen een paar weken vergeten.”",
          "„Ik vind dat zonde van de moeite.”",
          "„Dat is geen goed moment om over je leven na te denken.”",
          "„Een voornemen kan je dus juist tegenhouden.”"
        ],
        "goed": 0,
        "uitleg": "Wat er uit enquêtes blijkt, kun je controleren door die enquêtes na te lezen (alinea 2). Dat is een feit. „Zonde”, „geen goed moment” en „kan je tegenhouden” zijn oordelen of conclusies van de schrijver: daar kun je het mee oneens zijn."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van de tekst?",
        "opties": [
          "Buskruit is ruim duizend jaar geleden in China uitgevonden.",
          "Blauw is de lastigste kleur om in vuurwerk te maken.",
          "Vuurwerk krijgt zijn kleuren en vormen door scheikunde en een precieze opbouw.",
          "Vuurwerk is gevaarlijk, dus je moet er voorzichtig mee omgaan."
        ],
        "goed": 2,
        "uitleg": "De tekst legt uit hoe metalen voor kleuren zorgen (alinea 1 en 2), wanneer de kleuren erbij kwamen (alinea 3) en hoe de vorm ontstaat (alinea 4). Buskruit uit China en de lastige kleur blauw zijn maar details. Over gevaar gaat de tekst niet."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 4 in deze tekst?",
        "opties": [
          "Het geeft een tegenargument tegen wat in alinea 2 staat.",
          "Het legt uit hoe vuurwerk zijn vorm krijgt en sluit de tekst af.",
          "Het vertelt verder over de geschiedenis van het buskruit.",
          "Het geeft nog meer voorbeelden van metalen die kleur geven."
        ],
        "goed": 1,
        "uitleg": "Alinea 4 begint met „Ook de vorm van het vuurwerk is geen toeval” en legt uit hoe de sterren een cirkel of hart vormen. De laatste zin rondt de tekst af. Over metalen en kleuren gaat alinea 2, over de geschiedenis alinea 3."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een mening?",
        "opties": [
          "„Strontium kleurt de lucht rood.”",
          "„Buskruit bestaat uit salpeter, zwavel en houtskool.”",
          "„Kleuren kwamen er pas in de negentiende eeuw bij.”",
          "„Zo is elke vuurpijl eigenlijk een klein kunstwerk.”"
        ],
        "goed": 3,
        "uitleg": "Of een vuurpijl een kunstwerk is, vindt de schrijver: dat is een oordeel (alinea 4). De andere zinnen kun je controleren, bijvoorbeeld in een scheikundeboek of geschiedenisboek. Dat zijn feiten."
      }
    ],
    [
      {
        "vaardigheid": "Thema",
        "vraag": "Waar gaat dit verhaal vooral over?",
        "opties": [
          "Een meisje dat het vuurwerk met woorden deelt met een buurman die bijna niets ziet",
          "Een oude buurman die eigenlijk liever thuis was gebleven op oudejaarsavond",
          "Het vuurwerk boven het dorp, dat dit jaar mooier was dan ooit tevoren",
          "Een familie die elk jaar op oudejaarsavond samen de dijk op loopt"
        ],
        "goed": 0,
        "uitleg": "Het verhaal draait om Tess, die leert het vuurwerk zo goed te beschrijven dat meneer Visser het kan beleven. Dat de familie elk jaar de dijk op loopt, is alleen het begin (alinea 1). Meneer Visser wilde juist graag mee."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 1 in dit verhaal?",
        "opties": [
          "Het laat zien hoe het verhaal afloopt.",
          "Het beschrijft het vuurwerk zo precies mogelijk.",
          "Het stelt de personages voor en vertelt waar en wanneer het verhaal speelt.",
          "Het legt uit waarom Tess eerst niet weet wat ze moet zeggen."
        ],
        "goed": 2,
        "uitleg": "In alinea 1 lees je wie er meedoen (Tess, haar ouders en meneer Visser), waar het is (op de dijk) en wanneer (oudejaarsavond). Dat is de inleiding. Het precieze beschrijven komt pas in alinea 3, en de afloop in alinea 4."
      },
      {
        "vaardigheid": "Tussen de regels",
        "vraag": "In alinea 4 worden de wangen van Tess koud en haar stem schor, maar ze wil niet stoppen. Waarom niet, denk je?",
        "opties": [
          "Ze wil per se tot de allerlaatste vuurpijl blijven kijken.",
          "Ze merkt dat meneer Visser echt geniet van haar beschrijvingen.",
          "Ze is bang dat haar ouders boos worden als ze stopt.",
          "Ze wil laten zien dat zij beter kan vertellen dan haar ouders."
        ],
        "goed": 1,
        "uitleg": "In alinea 3 zag Tess een glimlach op het gezicht van meneer Visser toen ze goed ging beschrijven. Daardoor wil ze doorgaan. Het staat er niet letterlijk, maar je kunt het afleiden. Over haar ouders staat niets in alinea 4."
      }
    ],
    [
      {
        "vaardigheid": "Titel",
        "vraag": "Welke titel past ook goed bij dit nieuwsbericht?",
        "opties": [
          "Reddingsbrigade waarschuwt: koud water is gevaarlijk",
          "Drieduizend mensen beginnen het jaar met een ijskoude duik",
          "Priya (12) springt voor het eerst in de Noordzee",
          "Steeds meer Nederlanders sporten in de winter"
        ],
        "goed": 1,
        "uitleg": "Het bericht gaat over de nieuwjaarsduik met ruim drieduizend deelnemers (alinea 1). De waarschuwing van de reddingsbrigade staat alleen in alinea 3 en Priya alleen in alinea 4: die titels zijn te smal. Over sporten in de winter in het algemeen gaat het bericht niet."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 2 in dit nieuwsbericht?",
        "opties": [
          "Het geeft achtergrond: hoe de duik ooit begon en hoe die nu is.",
          "Het vertelt het belangrijkste nieuws: wat, waar en wanneer.",
          "Het laat een deelnemer vertellen hoe de duik voelde.",
          "Het legt uit waarom koud water gevaarlijk kan zijn."
        ],
        "goed": 0,
        "uitleg": "Alinea 2 vertelt dat de duik dertig jaar bestaat, dat het met zeven vrienden begon en hoe het er nu uitziet. Dat is achtergrondinformatie. Het belangrijkste nieuws staat in alinea 1, het gevaar in alinea 3 en de deelnemer in alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "In een nieuwsbericht staan vooral feiten. In welke alinea staan juist vooral ervaringen en meningen van deelnemers?",
        "opties": [
          "Alinea 1",
          "Alinea 2",
          "Alinea 3",
          "Alinea 4"
        ],
        "goed": 3,
        "uitleg": "In alinea 4 vertellen Priya en haar moeder hoe zij de duik vonden, zoals „Iedereen zou dit één keer in zijn leven moeten doen.” In alinea 3 komt ook iemand aan het woord, maar Joost Hermans geeft vooral informatie en advies over veiligheid."
      }
    ],
    [
      {
        "vaardigheid": "Samenvatten",
        "vraag": "Welke zin vat de tekst het best samen?",
        "opties": [
          "Ruimteschroot is gevaarlijk, dus wetenschappers willen de ruimte opruimen.",
          "Navigatiesatellieten sturen signalen naar je telefoon, zodat die weet waar je bent.",
          "Satellieten blijven in de lucht doordat raketten ze steeds opnieuw omhoog duwen, en ze zijn heel nuttig.",
          "Satellieten blijven door hun snelheid in hun baan en zijn nuttig, maar geven ook ruimteschroot."
        ],
        "goed": 3,
        "uitleg": "Deze zin noemt alle belangrijke delen: waarom satellieten niet vallen (alinea 2), waarvoor ze nuttig zijn (alinea 3) en het probleem van ruimteschroot (alinea 4). De zin over raketten klopt niet: een satelliet blijft in zijn baan door zijn eigen snelheid. De andere zinnen gaan maar over één alinea of één detail."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 3 in deze tekst?",
        "opties": [
          "Het noemt een nadeel van satellieten.",
          "Het legt uit hoe een satelliet in zijn baan blijft.",
          "Het geeft voorbeelden van waarvoor we satellieten gebruiken.",
          "Het vertelt hoe de eerste satelliet werd gelanceerd."
        ],
        "goed": 2,
        "uitleg": "Na de zin „Satellieten zijn onmisbaar geworden” volgen voorbeelden: weersatellieten, navigatiesatellieten en satellieten voor tv-beelden. Het nadeel staat in alinea 4 en hoe een satelliet in zijn baan blijft in alinea 2."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een mening?",
        "opties": [
          "„Weersatellieten fotograferen wolken en stormen.”",
          "„Satellieten zijn onmisbaar geworden.”",
          "„De maan is een natuurlijke satelliet van de aarde.”",
          "„Een raket geeft een satelliet vaak een snelheid van bijna achtduizend meter per seconde.”"
        ],
        "goed": 1,
        "uitleg": "„Onmisbaar” is een oordeel van de schrijver: hij vindt dat we niet meer zonder satellieten kunnen (alinea 3). De andere zinnen kun je controleren met metingen of foto's. Dat zijn feiten."
      }
    ],
    [
      {
        "vaardigheid": "Thema",
        "vraag": "Wat is het thema van dit verhaal?",
        "opties": [
          "Eerlijk zijn en iets teruggeven levert soms meer op dan je verwacht.",
          "Wat je vindt, mag je houden als niemand heeft gezien dat je het opraapte.",
          "Houtsnijden is een mooie hobby die je van oude mensen kunt leren.",
          "Als je te laat bent voor de bus, kun je beter een volgende nemen."
        ],
        "goed": 0,
        "uitleg": "Ruben brengt de sleutel terug, ook al had niemand het gezien. Hij krijgt er een bijzondere middag en een uiltje voor terug (alinea 4). Dat hij in alinea 2 de sleutelhanger wil houden, verandert juist in de loop van het verhaal. Het houtsnijden is een detail."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Welke rol speelt alinea 3 in de opbouw van het verhaal?",
        "opties": [
          "Het is de afloop: Ruben brengt de sleutel terug.",
          "Het is een terugblik op het leven van meneer Brands.",
          "Het is de inleiding: Ruben vindt de sleutelbos.",
          "Het is het keerpunt: door het briefje moet Ruben kiezen."
        ],
        "goed": 3,
        "uitleg": "In alinea 3 ziet Ruben het briefje en kijkt hij van de bus naar de Lindelaan: hier moet hij kiezen, en daarna loopt het verhaal anders. Dat heet een keerpunt. Het vinden staat in alinea 1, het terugbrengen in alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin is een mening van Ruben, en geen feit uit het verhaal?",
        "opties": [
          "„Het papiertje hing aan de lantaarnpaal bij de bushalte.”",
          "„Aan de sleutelbos zat één koperen sleutel.”",
          "„Zo'n mooie sleutelhanger had hij nog nooit gezien.”",
          "„Meneer Brands had het vosje veertig jaar geleden gesneden.”"
        ],
        "goed": 2,
        "uitleg": "Of iets „mooi” is, vindt Ruben zelf; een ander kan er anders over denken (alinea 1). De andere zinnen vertellen wat er in het verhaal is of gebeurd is. Dat zijn feiten uit het verhaal."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van de tekst?",
        "opties": [
          "Een huiler is een jong zeehondje dat zijn moeder kwijt is.",
          "In de Waddenzee leven twee soorten zeehonden.",
          "Zeehonden zijn goed aangepast aan de Waddenzee, en na een moeilijke tijd gaat het weer goed met ze.",
          "Alle dieren in de Waddenzee worden bedreigd door vervuild water."
        ],
        "goed": 2,
        "uitleg": "De tekst vertelt hoe zeehonden leven en zijn aangepast (alinea 1 tot en met 3) en hoe hun aantal na 1975 weer groeide (alinea 4). De huiler en de twee soorten zijn details. De tekst gaat niet over alle dieren, en de zeehonden worden juist niet meer bedreigd."
      },
      {
        "vaardigheid": "Opbouw",
        "vraag": "Welk rijtje past bij de onderwerpen van alinea 1 tot en met 4?",
        "opties": [
          "Soorten en uiterlijk – aanpassing aan water – leven op land – aantal door de jaren heen",
          "Soorten en uiterlijk – voedsel – aantal door de jaren heen – leven op land",
          "Leven op land – soorten en uiterlijk – aanpassing aan water – gevaar voor mensen",
          "Aanpassing aan water – jacht – huilers – soorten en uiterlijk"
        ],
        "goed": 0,
        "uitleg": "Alinea 1 gaat over de twee soorten en hoe ze eruitzien, alinea 2 over spek en duiken, alinea 3 over rusten en jongen op de zandplaat, en alinea 4 over hoe het aantal zeehonden veranderde. Het tweede rijtje noemt alinea 2 ‘voedsel’, maar die gaat over aanpassing aan koud water, en zet alinea 3 en 4 in de verkeerde volgorde."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Na het lezen schrijft een leerling vier zinnen op. Welke zin is een mening?",
        "opties": [
          "„Rond 1975 waren er nog maar een paar honderd zeehonden.”",
          "„Zeehonden zijn de schattigste dieren van de Wadden.”",
          "„Een huiler is een jong dat zijn moeder kwijt is.”",
          "„De grijze zeehond is groter dan de gewone zeehond.”"
        ],
        "goed": 1,
        "uitleg": "„Schattig” is een oordeel: dat vindt de leerling, maar een ander kan er anders over denken. De andere zinnen komen uit de tekst (alinea 1, 3 en 4) en kun je controleren. Dat zijn feiten."
      }
    ],
    [
      {
        "vaardigheid": "Thema",
        "vraag": "Wat is de boodschap van dit verhaal?",
        "opties": [
          "Een museumbezoek duurt voor kinderen vaak veel te lang.",
          "In een museum moet je altijd goed naar de juf luisteren.",
          "Als je rustig en goed kijkt, kun je veel moois ontdekken.",
          "Schilderijen met veel mensen erop zijn het leukst om te bekijken."
        ],
        "goed": 2,
        "uitleg": "Lotte verveelt zich eerst, maar als ze goed kijkt, ontdekt ze allemaal grapjes op het schilderij. In alinea 4 vraagt ze zich af langs hoeveel schilderijen ze te snel is gelopen. Dat het bezoek lang duurt, staat er wel, maar dat is niet de boodschap."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 2 in dit verhaal?",
        "opties": [
          "Hier gaat het verhaal een andere kant op: Lotte ontdekt iets wat haar verveling wegneemt.",
          "Hier wordt uitgelegd waarom de klas naar het museum is gegaan.",
          "Hier kijkt Lotte in de bus terug op het hele museumbezoek.",
          "Hier wordt de spanning opgebouwd voor een ruzie met de suppoost."
        ],
        "goed": 0,
        "uitleg": "In alinea 2 wil Lotte eerst doorlopen, maar dan valt haar oog op de jongen op het ijs. Vanaf dat moment verandert haar stemming. Terugkijken in de bus gebeurt pas in alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin is een mening van Lotte, en geen feit uit het verhaal?",
        "opties": [
          "Ze liepen al drie kwartier door het museum.",
          "In de laatste zaal hing een schilderij vol mensen op het ijs.",
          "De bus vertrok om half vier.",
          "Op het eerste gezicht was het schilderij een rommeltje."
        ],
        "goed": 3,
        "uitleg": "„Een rommeltje” is een oordeel: zo vindt Lotte het schilderij eruitzien. De andere zinnen kun je controleren, bijvoorbeeld met een klok of door in de zaal te kijken."
      }
    ],
    [
      {
        "vaardigheid": "Titel",
        "vraag": "Welke titel past ook goed bij deze tekst?",
        "opties": [
          "Open dagen in januari en februari",
          "Stap voor stap naar de school die bij je past",
          "Alles over vmbo, havo en vwo",
          "Het leven op de middelbare school"
        ],
        "goed": 1,
        "uitleg": "De tekst legt uit hoe je een school kiest: eerst het advies, dan de verschillen tussen scholen, dan gaan kijken. Open dagen komen alleen in alinea 4 voor, dus die titel is te smal. Over het leven op de middelbare school zelf gaat de tekst niet."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 3 in deze tekst?",
        "opties": [
          "Hij legt uit hoe de leerkracht het schooladvies bepaalt.",
          "Hij noemt een tegenargument tegen naar open dagen gaan.",
          "Hij geeft de conclusie van de hele tekst.",
          "Hij laat met voorbeelden zien hoe scholen van elkaar verschillen."
        ],
        "goed": 3,
        "uitleg": "In alinea 3 staan voorbeelden: laptop of boeken, een sportklas of technasium, een grote of kleine school. Het schooladvies wordt in alinea 2 uitgelegd, niet in alinea 3."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een feit en geen mening?",
        "opties": [
          "Bijna alle scholen houden in januari en februari open dagen.",
          "De beste manier om te ontdekken wat bij je past, is gaan kijken.",
          "Een uur fietsen in de regen is na een paar weken geen pretje meer.",
          "Het belangrijkste is het schooladvies."
        ],
        "goed": 0,
        "uitleg": "Of scholen in januari en februari open dagen houden, kun je controleren. Woorden als „de beste”, „geen pretje” en „het belangrijkste” geven een oordeel van de schrijver, dus die zinnen zijn meningen."
      }
    ],
    [
      {
        "vaardigheid": "Samenvatten",
        "vraag": "Welke zin vat de tekst het best samen?",
        "opties": [
          "Leg je telefoon een uur voor het slapengaan weg, dan val je sneller in slaap.",
          "Kinderen kijken tegenwoordig veel te veel naar schermen.",
          "Scholen moeten schermen helemaal verbieden, omdat kinderen er slecht van slapen en minder praten.",
          "Een schermvrije week per jaar is goed: je slaapt beter, doet andere dingen en praat meer."
        ],
        "goed": 3,
        "uitleg": "De schrijver wil één week per jaar zonder scherm en geeft daar argumenten voor (alinea 2 en 3). Het slapen is maar één argument, dus de eerste zin is te smal. Een verbod op school staat er niet: het gaat om één week per jaar."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is deze tekst opgebouwd?",
        "opties": [
          "Probleem – oorzaken – gevolgen – oplossing",
          "Standpunt – argumenten – tegenargument dat wordt weerlegd",
          "In tijdsvolgorde: wat je op elke dag van de schermvrije week doet",
          "Voordelen – nadelen – conclusie dat het toch geen goed idee is"
        ],
        "goed": 1,
        "uitleg": "In alinea 1 staat het standpunt, in alinea 2 en 3 de argumenten, en in alinea 4 noemt de schrijver wat anderen ertegen zeggen en laat hij zien waarom dat niet opgaat (weerleggen). Hij vindt het aan het eind wél een goed idee, dus de laatste optie klopt niet."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is GEEN mening?",
        "opties": [
          "Daarom vind ik dat elke basisschool een week zonder scherm zou moeten organiseren.",
          "Dat klopt, maar een week is kort.",
          "Uit onderzoek blijkt dat kinderen die hun telefoon een uur voor het slapengaan wegleggen, sneller in slaap vallen.",
          "Wie het een week heeft volgehouden, weet daarna beter wanneer hij een scherm echt nodig heeft."
        ],
        "goed": 2,
        "uitleg": "Een onderzoeksuitkomst kun je controleren, dus dat is een feit (alinea 2). „Ik vind”, „een week is kort” en wat je na de week „beter weet” zijn oordelen of verwachtingen van de schrijver."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van alinea 3?",
        "opties": [
          "Een molenaar moet goed op het weer letten en zijn molen daaraan aanpassen.",
          "Kruien betekent dat je de kap met de wieken in de wind draait.",
          "Bij harde wind kan een molen te snel draaien en kapotgaan.",
          "Een goede molenaar leest elke dag de krant om het weer te weten."
        ],
        "goed": 0,
        "uitleg": "Alles in alinea 3 gaat over het weer: bijdraaien als de wind draait en zeilen weghalen als het hard waait. Kruien en kapotgaan zijn details uit die alinea. Over de krant is het beeldspraak: de molenaar „leest” de lucht."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is deze tekst opgebouwd?",
        "opties": [
          "Probleem – oorzaak – oplossing – conclusie",
          "Voordelen – nadelen – mening van de schrijver – conclusie",
          "Geschiedenis – hoe een molen werkt – het werk van de molenaar – de moderne windturbine",
          "De windturbine – de korenmolen – de molenaar – de middeleeuwen"
        ],
        "goed": 2,
        "uitleg": "Alinea 1 vertelt over vroeger, alinea 2 hoe een molen werkt, alinea 3 wat een molenaar doet en alinea 4 over windturbines nu. De laatste optie noemt dezelfde onderwerpen, maar in de verkeerde volgorde."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Een leerling schrijft na het lezen vier zinnen op. Welke zin is een mening?",
        "opties": [
          "Rond 1850 draaiden er in Nederland zo'n tienduizend molens.",
          "Windturbines zijn veel mooier dan ouderwetse molens.",
          "Een windturbine drijft een generator aan die stroom maakt.",
          "Een korenmolen maalt graan tussen twee stenen tot meel."
        ],
        "goed": 1,
        "uitleg": "„Mooier” is een oordeel: de een vindt dat, de ander niet. De andere drie zinnen staan in de tekst (alinea 1, 4 en 2) en kun je controleren."
      }
    ],
    [
      {
        "vaardigheid": "Thema",
        "vraag": "Waar gaat dit verhaal vooral over?",
        "opties": [
          "Over een nieuw meisje dat mooie verhalen over Spanje vertelt.",
          "Over een vriendschap die onder druk komt te staan, maar toch blijft.",
          "Over hoe je zelf een vriendschapsbandje kunt knopen.",
          "Over kinderen die op school ruzie met elkaar maken."
        ],
        "goed": 1,
        "uitleg": "Nora is bang Fatima kwijt te raken aan Jade, maar aan het eind laat Fatima zien dat hun vriendschap „altijd” blijft (alinea 4). Jade en Spanje zijn een detail, en ruzie maken is te algemeen: het gaat om deze vriendschap."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 1 in dit verhaal?",
        "opties": [
          "Hier ontstaat de ruzie tussen Nora en Fatima.",
          "Hier wordt Jade aan de lezer voorgesteld.",
          "Hier lees je hoe het verhaal afloopt.",
          "Het is een terugblik: je leest hoe de bandjes ooit gemaakt werden."
        ],
        "goed": 3,
        "uitleg": "In alinea 1 kijkt het verhaal terug naar groep 5, toen de meisjes op zolder de bandjes knoopten. Jade komt pas in alinea 2, en de woorden bij het fietsenhok staan in alinea 3."
      },
      {
        "vaardigheid": "Tussen de regels",
        "vraag": "Fatima zegt over Jade: „Ze wil gewoon ergens bij horen, ze kent hier nog niemand.” Waarom zegt Fatima dit?",
        "opties": [
          "Ze wil Nora laten begrijpen waarom ze zoveel met Jade optrekt.",
          "Ze wil Nora vertellen dat Jade eigenlijk niet zo aardig is.",
          "Ze wil dat Nora bij Jade ook zo'n bandje laat maken.",
          "Ze wil laten merken dat Nora niet meer haar vriendin is."
        ],
        "goed": 0,
        "uitleg": "Fatima legt uit dat Jade nieuw is en niemand kent: daarom doet ze aardig tegen haar. Ze zegt niet dat Nora geen vriendin meer is; dat blijkt in alinea 4 ook niet zo te zijn."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van alinea 3?",
        "opties": [
          "Een reis naar Azië duurde vaak maanden.",
          "Veel scheepsjongens van de VOC kwamen niet terug.",
          "Arme kinderen gingen weinig naar school en moesten al jong werken.",
          "Alle kinderen in de Gouden Eeuw moesten hard werken."
        ],
        "goed": 2,
        "uitleg": "Alinea 3 gaat over arme kinderen: weinig school en al jong werken. De reis naar Azië en de scheepsjongens zijn voorbeelden daarbij. „Alle kinderen” klopt niet, want rijke kinderen gingen naar school (alinea 2)."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 1 in deze tekst?",
        "opties": [
          "Hij vertelt wat de Gouden Eeuw was en stelt de vraag waar de tekst over gaat.",
          "Hij geeft de conclusie over het leven van kinderen in de Gouden Eeuw.",
          "Hij geeft een voorbeeld van een rijk gezin in een grachtenpand.",
          "Hij noemt een tegenargument tegen wat de rest van de tekst zegt."
        ],
        "goed": 0,
        "uitleg": "Alinea 1 geeft eerst achtergrond (rijk land, schepen naar Azië) en stelt dan de vraag: hoe was het om toen kind te zijn? De rest van de tekst geeft het antwoord. Het grachtenpand komt pas in alinea 2."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Een leerling schrijft na het lezen vier zinnen op. Welke zin is een mening?",
        "opties": [
          "Ook kleine jongens droegen nog een jurk.",
          "Een reis naar Azië duurde maanden.",
          "Op het schilderij „Kinderspelen” zijn meer dan tachtig spelletjes te zien.",
          "Scheepsjongen op een VOC-schip lijkt me het spannendste beroep van toen."
        ],
        "goed": 3,
        "uitleg": "„Het spannendste” is een oordeel: een ander kan daar anders over denken. De andere zinnen staan in de tekst (alinea 2, 3 en 4) en kun je controleren."
      }
    ],
    [
      {
        "vaardigheid": "Titel",
        "vraag": "Welke titel past ook goed bij deze tekst?",
        "opties": [
          "De geschiedenis van ganzenbord",
          "Waarom testen zo belangrijk is",
          "Spelletjes spelen met je familie",
          "Zo maak je een spel dat helemaal van jou is"
        ],
        "goed": 3,
        "uitleg": "De hele tekst legt uit hoe je zelf een bordspel bedenkt, van thema tot testen. Testen is maar één stap (alinea 4), dus die titel is te smal. Ganzenbord wordt alleen even genoemd in alinea 1."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is deze tekst opgebouwd?",
        "opties": [
          "Als probleem en oplossing: bordspellen zijn saai, dus maak je er zelf een",
          "Als stappenplan: thema en doel, spelregels, en dan testen",
          "Als voor- en nadelen van zelfgemaakte bordspellen",
          "Als vraag en antwoord: elke alinea beantwoordt een vraag van een lezer"
        ],
        "goed": 1,
        "uitleg": "Na de inleiding in alinea 1 volgen de stappen: thema en doel (alinea 2), spelregels (alinea 3) en testen (alinea 4). De schrijver zegt nergens dat bordspellen saai zijn."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een feit en geen mening?",
        "opties": [
          "Een goed thema maakt een spel meteen spannender.",
          "Het belangrijkste is misschien wel het testen.",
          "De makers van beroemde spellen testen hun ontwerp tientallen keren voordat het in de winkel ligt.",
          "Een bordspel bedenken is minder moeilijk dan je denkt."
        ],
        "goed": 2,
        "uitleg": "Hoe vaak spelmakers hun spel testen, kun je navragen of opzoeken (alinea 4). „Spannender”, „het belangrijkste” en „minder moeilijk” zijn oordelen van de schrijver."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van de tekst?",
        "opties": [
          "Robots kunnen in de zorg veel werk overnemen, maar ze kunnen mensen niet vervangen.",
          "Robots kunnen operaties beter uitvoeren dan chirurgen.",
          "Er zijn in Nederland te weinig verpleegkundigen.",
          "Robots worden overal ter wereld steeds belangrijker."
        ],
        "goed": 0,
        "uitleg": "De tekst laat zien wat robots in de zorg allemaal doen (alinea 2 en 3) en eindigt met: een handige hulp, geen vervanging (alinea 4). Het tekort aan verpleegkundigen is een detail uit alinea 1. De chirurg bestuurt de robot zelf, dus de robot doet het niet beter dan hij."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 1 in deze tekst?",
        "opties": [
          "Hij noemt de nadelen van robots in de zorg.",
          "Hij geeft een voorbeeld van een operatierobot.",
          "Hij legt uit waarom er steeds meer robots in de zorg komen.",
          "Hij geeft de conclusie van de deskundigen."
        ],
        "goed": 2,
        "uitleg": "In alinea 1 staat de oorzaak: mensen worden ouder en er zijn te weinig verpleegkundigen, dus robots nemen werk over. De nadelen en de conclusie staan in alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een mening en geen feit?",
        "opties": [
          "Een operatierobot heeft armen met piepkleine instrumenten.",
          "Opvallend zijn de robots die gezelschap houden.",
          "Andere robots herinneren mensen eraan dat ze hun pillen moeten innemen.",
          "Een knuffelrobot reageert met geluidjes en bewegingen als je hem aait."
        ],
        "goed": 1,
        "uitleg": "Wat „opvallend” is, vindt de schrijver: dat is een oordeel (alinea 3). Wat een robot heeft, of doet, kun je controleren."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Waar gaat dit verhaal vooral over?",
        "opties": [
          "Over hoe je met een bijl test of het ijs dik genoeg is.",
          "Over de laatste schaatsdag, waarop de verteller ervoor zorgt dat Siem veilig blijft.",
          "Over een opa die zijn kleinkinderen leert schaatsen.",
          "Over het weer in Nederland, dat elk jaar warmer wordt."
        ],
        "goed": 1,
        "uitleg": "Het verhaal gaat over de laatste dag op het ijs, en het belangrijkste moment is als de verteller Siem tegenhoudt bij het donkere ijs (alinea 3). Het testen met de bijl is een detail. Opa leert de kinderen niet schaatsen: ze kunnen het al."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 3 in dit verhaal?",
        "opties": [
          "Het is een terugblik op een schaatsdag van vorig jaar.",
          "Het is het slot, waarin de verteller iets voor volgend jaar besluit.",
          "Hier zit het spannendste moment: Siem wil over gevaarlijk ijs.",
          "Hier begint het verhaal en leer je de personages kennen."
        ],
        "goed": 2,
        "uitleg": "In alinea 3 is het ijs bij de brug donker en nat, en Siem wil er toch overheen. Dat is het spannendste moment. Het besluit voor volgend jaar staat in alinea 4, het slot."
      },
      {
        "vaardigheid": "Tussen de regels",
        "vraag": "„Siem keek me aan, keek naar het donkere ijs en draaide toen mopperend om.” Wat kun je hieruit afleiden?",
        "opties": [
          "Siem is boos, omdat hij het veel te koud heeft.",
          "Siem denkt dat het donkere ijs juist heel veilig is.",
          "Siem wil naar huis, omdat hij moe is van het schaatsen.",
          "Siem wil eigenlijk nog door, maar luistert toch naar de waarschuwing."
        ],
        "goed": 3,
        "uitleg": "Siem moppert, dus hij had graag over het rechte stuk geschaatst. Toch draait hij om: hij luistert naar de verteller. Er staat nergens dat hij moe is of het koud heeft; hij wilde juist nog hard schaatsen."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van alinea 3?",
        "opties": [
          "Onderzoekers hielden mensen een nacht wakker voor een test.",
          "Goed slapen helpt je om te onthouden wat je hebt geleerd.",
          "Je hersenen zijn altijd bezig, ook als je niets doet.",
          "Je kunt de avond voor een toets beter niet meer leren."
        ],
        "goed": 1,
        "uitleg": "Alinea 3 gaat over slaap: tijdens het slapen slaan je hersenen op wat je hebt geleerd. Het onderzoek met mensen die wakker werden gehouden is maar een detail dat dit laat zien."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 1 in deze tekst?",
        "opties": [
          "Het geeft een eerste tip om beter en sneller te leren.",
          "Het noemt een nadeel van te veel leren op één dag.",
          "Het vat samen wat er in de andere alinea's staat.",
          "Het legt uit wat leren is, zodat je de rest snapt."
        ],
        "goed": 3,
        "uitleg": "Alinea 1 legt uit wat er in je hersenen gebeurt als je leert: er ontstaan nieuwe paadjes. Pas vanaf alinea 2 komen de dingen die helpen, zoals herhalen, slaap en ontspanning."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een mening?",
        "opties": [
          "Je hersenen bestaan uit ongeveer zesentachtig miljard zenuwcellen.",
          "Die cellen sturen elkaar voortdurend piepkleine elektrische signaaltjes.",
          "Een nacht doorhalen voor een toets is dus geen goed idee.",
          "Ben je erg gestrest, dan maakt je lichaam stoffen aan die het leren moeilijker maken."
        ],
        "goed": 2,
        "uitleg": "\"Geen goed idee\" is een oordeel van de schrijver: dat is een mening. De andere zinnen kun je met onderzoek controleren, dus dat zijn feiten."
      }
    ],
    [
      {
        "vaardigheid": "Titel",
        "vraag": "Welke titel past ook goed bij dit verhaal?",
        "opties": [
          "Ondanks de zenuwen",
          "Vijf hapjes pap",
          "Joep en het voetbal",
          "Alles over de eindtoets"
        ],
        "goed": 0,
        "uitleg": "Het verhaal gaat over Yasmin, die heel zenuwachtig is, maar de toets toch rustig maakt. De pap en het voetbal zijn maar details, en over de toets zelf lees je maar een paar details."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is dit verhaal opgebouwd?",
        "opties": [
          "Het begint na de toets en kijkt dan terug naar de ochtend.",
          "Het vertelt om de beurt wat Yasmin en wat Joep meemaken.",
          "Het volgt Yasmin in tijdsvolgorde, van de vroege ochtend tot na de toets.",
          "Het springt steeds heen en weer tussen nu en de maanden van oefenen."
        ],
        "goed": 2,
        "uitleg": "Het verhaal begint als Yasmin wakker wordt (alinea 1), gaat via het ontbijt en de fietstocht naar de toets, en eindigt na afloop bij de fietsen (alinea 4). Het oefenen wordt in alinea 1 maar één keer kort genoemd."
      },
      {
        "vaardigheid": "Tussen de regels",
        "vraag": "Moeder zegt: \"Je hersenen draaien niet op lucht.\" Wat bedoelt ze?",
        "opties": [
          "Yasmin moet niet zo veel piekeren over de toets.",
          "Zonder eten kan Yasmin straks minder goed nadenken.",
          "Yasmin moet eerst even naar buiten voor frisse lucht.",
          "Als Yasmin geen trek heeft, hoeft ze niet te eten."
        ],
        "goed": 1,
        "uitleg": "Moeder zegt dit als Yasmin geen trek heeft (alinea 2). Ze bedoelt: je hersenen hebben eten nodig om goed te werken, dus eet toch wat."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van alinea 5?",
        "opties": [
          "Tellers geven hun aantallen door via een website.",
          "We kijken tegenwoordig bijna nooit meer een halfuur lang.",
          "Vogels tellen is het leukste wat je in januari kunt doen.",
          "Door het tellen ontdek je hoeveel er in je eigen tuin te zien is."
        ],
        "goed": 3,
        "uitleg": "Alinea 5 zegt dat het tellen ook iets met jezelf doet: je merkt hoeveel er in je eigen tuin te beleven is. Dat we bijna nooit een halfuur kijken, is maar een deel van die gedachte."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 3 in deze tekst?",
        "opties": [
          "Het legt de oorzaak uit van het probleem met de mus uit alinea 2.",
          "Het geeft tips voor wie zelf wil meedoen aan de telling.",
          "Het noemt een tegenargument tegen het tellen van vogels.",
          "Het vertelt hoe de vogeltelling vroeger is begonnen."
        ],
        "goed": 0,
        "uitleg": "In alinea 2 lees je dat er steeds minder huismussen werden geteld. Alinea 3 legt uit hoe dat komt: nette, betegelde tuinen hebben te weinig voedsel en schuilplekken. De tips staan pas in alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een mening?",
        "opties": [
          "Daarna geef je de aantallen door via een website.",
          "De huismus werd bijvoorbeeld jarenlang steeds minder geteld.",
          "Het mooiste is misschien wel wat het tellen met jezelf doet.",
          "Mussen vinden in nette, betegelde tuinen te weinig voedsel en schuilplekken."
        ],
        "goed": 2,
        "uitleg": "\"Het mooiste\" is een oordeel van de schrijver; een ander kan iets anders het mooiste vinden. De andere zinnen kun je controleren, bijvoorbeeld met de cijfers van de telling."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van alinea 2?",
        "opties": [
          "Leerlingen in rode truien delen plattegronden uit.",
          "Lieke uit de tweede klas leidt Noah en papa rond.",
          "Noah loopt met tegenzin mee en wil alles saai vinden.",
          "Het Vlietlyceum is een drukke en rommelige school."
        ],
        "goed": 2,
        "uitleg": "In alinea 2 sjokt Noah met zijn handen in zijn zakken achteraan: hij is vast van plan alles saai te vinden. De rode truien en Lieke zijn details. Dat de school rommelig is, staat nergens."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 3 in dit verhaal?",
        "opties": [
          "Het stelt de personages van het verhaal aan je voor.",
          "Het is het moment waarop het omslaat: Noah vindt de school toch leuk.",
          "Het is een terugblik op hoe Noah eerder zijn keuze maakte.",
          "Het vertelt hoe het afloopt en welke school Noah kiest."
        ],
        "goed": 1,
        "uitleg": "In alinea 3 verandert alles: Noah mengt vloeistoffen, ziet de robotarm en stelt de ene vraag na de andere. Welke school hij kiest, kom je juist niet te weten."
      },
      {
        "vaardigheid": "Tussen de regels",
        "vraag": "Noah zegt: \"Sem gaat naar het Stedelijk. Maar die robotarm...\" Wat kun je hieruit afleiden?",
        "opties": [
          "Noah wil Sem overhalen om ook naar het Vlietlyceum te gaan.",
          "Noah vindt robots eigenlijk helemaal niet zo leuk.",
          "Noah is boos op papa omdat die hem mee heeft genomen.",
          "Noah twijfelt tussen de school van Sem en de school die hij leuk vond."
        ],
        "goed": 3,
        "uitleg": "Noah wilde naar het Stedelijk omdat zijn vriend Sem daarheen gaat (alinea 1). Met \"Maar die robotarm...\" laat hij merken dat het Vlietlyceum hem ook trekt. Dat hij Sem wil overhalen, staat nergens."
      }
    ],
    [
      {
        "vaardigheid": "Titel",
        "vraag": "Welke titel past ook goed bij deze tekst?",
        "opties": [
          "Leer elk kind schaatsen op school",
          "Nederland wint veel medailles",
          "Waarom ijsbanen te duur zijn",
          "Alles over wintersport"
        ],
        "goed": 0,
        "uitleg": "De schrijver vindt dat elk kind op school schaatsles moet krijgen; dat is de kern van de tekst. De medailles zijn een detail uit alinea 1, en de kosten zijn een tegenargument dat hij juist weerlegt."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is deze tekst opgebouwd?",
        "opties": [
          "Probleem, oorzaken en tot slot de gevolgen voor Nederland.",
          "Tijdsvolgorde: hoe het schaatsen vroeger begon en nu is.",
          "Voordelen en nadelen, zonder dat de schrijver een keuze maakt.",
          "Standpunt, argumenten, een tegenargument en tot slot een oproep."
        ],
        "goed": 3,
        "uitleg": "In alinea 1 staat het standpunt, in alinea 2 en 3 de argumenten, in alinea 4 een tegenargument en in alinea 5 de oproep: \"Geef elk kind de kans om te leren schaatsen.\" De schrijver kiest dus wel duidelijk een kant."
      },
      {
        "vaardigheid": "Standpunt en argument",
        "vraag": "Welke zin is een argument voor het standpunt van de schrijver?",
        "opties": [
          "Sommige mensen zeggen dat schaatsles te duur is.",
          "Schaatsen is een gezonde sport die je je hele leven kunt blijven doen.",
          "Schaatsles zou op elke basisschool bij de gymles moeten horen.",
          "Geef elk kind de kans om te leren schaatsen."
        ],
        "goed": 1,
        "uitleg": "Een argument is een reden die het standpunt steunt; dat doet de zin uit alinea 3. De zin over gymles is het standpunt zelf, \"te duur\" is een tegenargument en de laatste zin is een oproep."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Wat is de hoofdgedachte van alinea 4?",
        "opties": [
          "Bilals vraag zorgde in de klas voor veel gelach.",
          "Visser mist in de ruimte gewone dingen als patat en regen.",
          "Astronauten krijgen in de ruimte nooit lekker eten.",
          "Bilal wil later net als Visser astronaut worden."
        ],
        "goed": 1,
        "uitleg": "Alinea 4 gaat over wat de astronaut het meest mist: patat en regen. Het gelach is een detail, en niet Bilal maar Fenna wil later astronaut worden (alinea 5)."
      },
      {
        "vaardigheid": "Tekststructuur",
        "vraag": "Hoe is dit nieuwsbericht opgebouwd?",
        "opties": [
          "Eerst een probleem, daarna verschillende oplossingen.",
          "Eerst de mening van de schrijver, daarna zijn argumenten.",
          "Eerst wat er gebeurde, daarna uitleg en details, en tot slot de afloop.",
          "Eerst de afloop, daarna terug in de tijd naar de voorbereiding."
        ],
        "goed": 2,
        "uitleg": "Alinea 1 vertelt wat er gebeurde, alinea 2 legt uit waarom het zo kort was, alinea 3 en 4 geven details over de vragen en alinea 5 vertelt hoe het afliep. Een nieuwsbericht geeft geen mening van de schrijver."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin over dit nieuws is een feit?",
        "opties": [
          "Zestien van de twintig vragen kregen een antwoord.",
          "Bilal stelde de grappigste vraag van de hele klas.",
          "Tien minuten is veel te kort voor zo'n bijzonder gesprek.",
          "Astronaut is het mooiste beroep dat er bestaat."
        ],
        "goed": 0,
        "uitleg": "Dat zestien vragen beantwoord werden, staat in alinea 5 en kun je controleren. \"De grappigste\", \"veel te kort\" en \"het mooiste\" zijn oordelen, dus meningen."
      }
    ],
    [
      {
        "vaardigheid": "Samenvatten",
        "vraag": "Welke zin vat de tekst het best samen?",
        "opties": [
          "Poedersneeuw valt uit elkaar en is niet geschikt om mee te bouwen.",
          "Een iglo bouwen is veel stoerder dan een sneeuwpop maken.",
          "Met poedersneeuw bouw je stap voor stap een iglo, waarin je veilig kunt overnachten.",
          "Met plakkerige sneeuw bouw je stap voor stap een iglo, maar let op de veiligheid."
        ],
        "goed": 3,
        "uitleg": "De tekst legt uit welke sneeuw je nodig hebt, hoe je de iglo stap voor stap bouwt en waar je op moet letten (alinea 5). De poedersneeuw is maar een detail uit alinea 1. Let op: met poedersneeuw lukt het juist niet."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 5 in deze tekst?",
        "opties": [
          "Het geeft de laatste stap van het bouwen van de iglo.",
          "Het waarschuwt voor gevaren en geeft veiligheidsregels.",
          "Het legt uit welke sneeuw en spullen je nodig hebt.",
          "Het vat alle stappen van de tekst nog eens samen."
        ],
        "goed": 1,
        "uitleg": "Alinea 5 begint met \"Let op\" en zegt dat je nooit alleen moet bouwen en er nooit in moet slapen. De laatste bouwstap, de ingang en het luchtgat, staat in alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin uit de tekst is een mening?",
        "opties": [
          "Poedersneeuw valt uit elkaar en is dus niet geschikt.",
          "Voor een kleine iglo heb je er al gauw veertig nodig.",
          "Dan kun je iets bouwen wat nog veel stoerder is dan een sneeuwpop.",
          "Een iglo kan instorten, vooral als het gaat dooien."
        ],
        "goed": 2,
        "uitleg": "\"Stoerder\" is een oordeel: niet iedereen vindt een iglo stoerder dan een sneeuwpop. De andere zinnen kun je controleren door het te proberen of na te kijken."
      }
    ],
    [
      {
        "vaardigheid": "Titel",
        "vraag": "Welke titel past ook goed bij deze tekst?",
        "opties": [
          "Wilson Bentley en zijn camera",
          "Alles over het winterweer",
          "Van stofje tot sterretje",
          "Waarom sneeuw wit is"
        ],
        "goed": 2,
        "uitleg": "De tekst vertelt hoe een sneeuwvlok begint rond een stofje en uitgroeit tot een vlok met zes armen. Bentley en de witte kleur zijn maar onderdelen, en over ander winterweer gaat het niet."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 4 in deze tekst?",
        "opties": [
          "Het geeft een voorbeeld dat ondersteunt wat alinea 3 zegt.",
          "Het legt uit hoe een sneeuwvlok in een wolk ontstaat.",
          "Het noemt een tegenargument: soms zijn vlokken wél gelijk.",
          "Het legt uit waarom sneeuw er voor ons wit uitziet."
        ],
        "goed": 0,
        "uitleg": "Alinea 3 zegt dat er geen twee vlokken hetzelfde zijn. In alinea 4 lees je dat Bentley meer dan vijfduizend vlokken fotografeerde en nooit twee gelijke vond. Dat ondersteunt alinea 3 dus juist."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin is GEEN feit, maar een mening?",
        "opties": [
          "Wilson Bentley fotografeerde meer dan vijfduizend sneeuwvlokken.",
          "Een losse sneeuwvlok is doorzichtig, net als ijs.",
          "Bij ongeveer vijftien graden onder nul ontstaan sterretjes.",
          "De foto's van Bentley zijn de mooiste sneeuwfoto's ooit."
        ],
        "goed": 3,
        "uitleg": "\"De mooiste\" is een oordeel, dus een mening. De andere zinnen staan in de tekst (alinea 3, 4 en 5) en kun je controleren."
      }
    ],
    [
      {
        "vaardigheid": "Hoofdgedachte",
        "vraag": "Waar gaat dit verhaal vooral over?",
        "opties": [
          "Over een meisje dat bij een auditie vastloopt, maar doorzet en de rol krijgt.",
          "Over een meisje dat met haar opa gaat vissen en daar veel van leert.",
          "Over een klas die met de juf een musical over piraten instudeert.",
          "Over twee meisjes die ruzie krijgen over wie de hoofdrol mag spelen."
        ],
        "goed": 0,
        "uitleg": "Ilse piept eerst op het podium, maar probeert het opnieuw en krijgt de rol van Roodbaard. Opa wordt alleen genoemd, en Ilse en Daphne hebben geen ruzie."
      },
      {
        "vaardigheid": "Functie van een alinea",
        "vraag": "Wat doet alinea 5 in dit verhaal?",
        "opties": [
          "Het bouwt de spanning op voor de auditie van Ilse.",
          "Het is een terugblik op wat er vorig jaar gebeurde.",
          "Het is het moment waarop Ilse besluit om door te zetten.",
          "Het vertelt de afloop: je hoort of Ilse de rol krijgt."
        ],
        "goed": 3,
        "uitleg": "In alinea 5 hangt een week later de rolverdeling op: Ilse wordt Roodbaard. Het moment waarop ze besluit door te zetten, is alinea 4."
      },
      {
        "vaardigheid": "Feit of mening",
        "vraag": "Welke zin laat een mening van Ilse zien, en is geen feit uit het verhaal?",
        "opties": [
          "Daphne zat op zangles en had vorig jaar al in een echte voorstelling gestaan.",
          "Wat had zij eigenlijk te zoeken naast iemand als Daphne?",
          "Een week later hing de rolverdeling op het prikbord.",
          "De lampen waren zo fel dat ze de stoelen nauwelijks zag."
        ],
        "goed": 1,
        "uitleg": "Met die vraag laat Ilse merken dat ze vindt dat ze niet goed genoeg is naast Daphne. Dat is haar eigen oordeel, en aan het eind blijkt het niet te kloppen. De andere zinnen vertellen wat er echt gebeurt."
      }
    ]
  ]
};

(() => {
  const X = MOCHI_LEZEN_EXTRA;
  const L = (sub, niveau, descriptor, pagina) => ({ domein: 'lezen', sub, niveau, descriptor, pagina });
  function niveauVan(v, soort) {
    const fictie = /verhal/i.test(soort);
    if (/hoofdgedachte|samenvat|titel|thema/i.test(v.vaardigheid)) {
      return fictie ? L('fictie', '2F', 'Kan het onderwerp van de tekst benoemen.', 17) : L('zakelijk', '2F', 'Kan de hoofdgedachte van de tekst weergeven.', 15);
    }
    if (/alinea|opbouw|structuur/i.test(v.vaardigheid)) {
      return L(fictie ? 'fictie' : 'zakelijk', '2F', 'Legt relaties tussen tekstdelen (inleiding, kern, slot) en teksten', 15);
    }
    if (/standpunt|argument/i.test(v.vaardigheid)) return L('zakelijk', '2F', 'Maakt onderscheid tussen standpunt en argument.', 15);
    if (/feit|mening/i.test(v.vaardigheid)) {
      return fictie ? L('fictie', '2F', 'Kan het denken, voelen en handelen van personages beschrijven.', 17) : L('zakelijk', '2F', 'Maakt onderscheid tussen hoofden bijzaken, meningen en feiten.', 15);
    }
    return L('fictie', '2F', 'Kan het denken, voelen en handelen van personages beschrijven.', 17);
  }
  X.erbij = () => {
    if (typeof MOCHI_LEZEN === 'undefined') return;
    X.vragen.forEach((extra, i) => {
      const dag = MOCHI_LEZEN[X.vanaf + i];
      if (!dag || dag.hardop.extraErbij) return;
      dag.hardop.vragen.push(...extra);
      dag.hardop.extraErbij = true;
    });
    if (typeof MOCHI_NIVEAUS === 'undefined' || MOCHI_NIVEAUS.lezenExtraErbij) return;
    X.vragen.forEach((extra, i) => {
      const d = X.vanaf + i;
      // Dag 89–95 kwamen later en hebben (nog) geen niveaus bij de gewone vragen.
      if (!MOCHI_NIVEAUS.tekst[d]) MOCHI_NIVEAUS.tekst[d] = [];
      const labels = MOCHI_NIVEAUS.tekst[d];
      const soort = MOCHI_LEZEN[d] ? MOCHI_LEZEN[d].hardop.soort : '';
      // Achter de zes gewone vragen, op plek 6, 7 en 8.
      extra.forEach((v, k) => { labels[6 + k] = niveauVan(v, soort); });
    });
    MOCHI_NIVEAUS.lezenExtraErbij = true;
  };
  X.erbij();
})();

if (typeof module !== 'undefined') { module.exports = { MOCHI_LEZEN_EXTRA }; }
