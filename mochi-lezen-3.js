/*
 * Mochi — lezen, deel 3: dag 89 t/m 95 (16 – 22 januari 2027), de laatste
 * week voor de IEP-doorstroomtoets. Zelfde vorm als mochi-lezen.js en
 * mochi-lezen-2.js; de dagen worden achter de eerste 88 gezet.
 */
const MOCHI_LEZEN_DEEL3 = [
  // Dag 89: Een halfuur vogels tellen
  {
    hardop: {
      titel: 'Een halfuur vogels tellen', soort: 'Informatief', emoji: '🐦',
      alineas: [
        'In het laatste weekend van januari zitten in Nederland tienduizenden mensen achter het raam, met een kop thee en een pen. Ze doen mee aan de Nationale Tuinvogeltelling. De opdracht is eenvoudig: tel een halfuur lang alle vogels die in je tuin, op je balkon of op het schoolplein neerstrijken. Daarna geef je de aantallen door via een website.',
        'Waarom is dat tellen zo belangrijk? Onderzoekers kunnen onmogelijk zelf in alle tuinen van het land gaan kijken. Door de hulp van zoveel mensen krijgen ze toch een goed beeld. Omdat de telling elk jaar in hetzelfde weekend plaatsvindt, kunnen ze de jaren met elkaar vergelijken. Zo merken ze snel als het met een soort slechter gaat. De huismus werd bijvoorbeeld jarenlang steeds minder geteld. Dat was een waarschuwing: er was iets mis.',
        'Inmiddels weten we meer. Mussen vinden in nette, betegelde tuinen te weinig voedsel en schuilplekken. Ze hebben dichte struiken nodig en een rommelig hoekje waar insecten leven, want hun jongen eten vooral rupsen en kevertjes. Tuinen worden steeds vaker "opgeruimd", en dat is slecht nieuws voor de mus.',
        'Wie wil meedoen, kan zich het best een beetje voorbereiden. Hang een paar dagen van tevoren voer op, dan weten de vogels je tuin te vinden. Tel tijdens het halfuur van elke soort alleen het grootste aantal dat je tegelijk ziet. Zie je eerst drie koolmezen en later nog eens twee, dan kunnen dat dezelfde vogels zijn. Je noteert dan dus drie, niet vijf. Zo voorkom je dat vogels dubbel worden geteld.',
        'Het mooiste is misschien wel wat het tellen met jezelf doet. Een halfuur lang alleen maar kijken: dat doen we bijna nooit meer. Veel tellers zeggen dat ze daarna pas merken hoeveel er in hun eigen tuin te beleven is.'
      ],
      vragen: [
        { vaardigheid: 'Informatie zoeken', vraag: 'Waarom vindt de telling elk jaar in hetzelfde weekend plaats?', opties: ['Omdat er dan de meeste vogels in de tuinen zijn', 'Omdat de meeste mensen dan vrij zijn', 'Zodat onderzoekers de jaren goed met elkaar kunnen vergelijken', 'Omdat de vogels dan extra voer nodig hebben'], goed: 2, uitleg: 'Zoek in de tekst naar "elk jaar in hetzelfde weekend". Dat staat in alinea 2, en direct erachter staat de reden: "kunnen ze de jaren met elkaar vergelijken." De andere antwoorden klinken logisch, maar staan nergens in de tekst.' },
        { vaardigheid: 'Woordbetekenis', vraag: '"... alle vogels die in je tuin, op je balkon of op het schoolplein neerstrijken." Wat betekent "neerstrijken"?', opties: ['komen aanvliegen en gaan zitten', 'wegvliegen', 'hard zingen', 'een nest bouwen'], goed: 0, uitleg: 'Kijk naar de delen van het woord: "neer" betekent naar beneden. Je telt de vogels die in je tuin komen, dus die daar landen en gaan zitten. Vogels die wegvliegen kun je juist niet meer tellen.' },
        { vaardigheid: 'Toepassen', vraag: 'Mila telt merels. Om 10.00 uur ziet ze er vier, om 10.10 uur twee en om 10.20 uur vijf. Welk aantal schrijft ze op?', opties: ['11', '5', '4', '2'], goed: 1, uitleg: 'Pas de regel uit alinea 4 toe: je noteert alleen het grootste aantal dat je tegelijk ziet. Dat is vijf. Wie alles optelt (11), telt dezelfde merels misschien drie keer. Daar waarschuwt de tekst juist voor.' },
        { vaardigheid: 'Signaalwoord', vraag: 'In alinea 3 staat: "... want hun jongen eten vooral rupsen en kevertjes." Wat geeft het signaalwoord "want" hier aan?', opties: ['Een tegenstelling', 'Een voorbeeld', 'Een reden: het legt uit waarom mussen een rommelig hoekje met insecten nodig hebben', 'Een volgorde in de tijd'], goed: 2, uitleg: '"Want" is een signaalwoord van reden. Vraag je af: waarom hebben mussen een hoekje met insecten nodig? Omdat hun jongen rupsen en kevertjes eten. Bij een tegenstelling verwacht je "maar", bij een voorbeeld "bijvoorbeeld".' },
        { vaardigheid: 'Bedoeling schrijver', vraag: 'Waarom zet de schrijver het woord "opgeruimd" tussen aanhalingstekens?', opties: ['Omdat het een uitspraak van een onderzoeker is', 'Omdat het een moeilijk woord is', 'Omdat de tuinen echt heel schoon en gezellig worden', 'Omdat hij wil laten merken dat zo\'n nette tuin voor vogels juist niet goed is'], goed: 3, uitleg: 'Aanhalingstekens rond één woord betekenen vaak: dit woord moet je met een korreltje zout nemen. Opruimen klinkt goed, maar in dezelfde zin staat dat het "slecht nieuws voor de mus" is. Er wordt niemand geciteerd, dus het eerste antwoord klopt niet.' },
        { vaardigheid: 'Hoofdgedachte', vraag: 'Welke zin past het best als hoofdgedachte van de hele tekst?', opties: ['De huismus wordt steeds minder geteld.', 'Door samen vogels te tellen, helpen gewone mensen onderzoekers te zien hoe het met tuinvogels gaat.', 'Een tuin vol tegels is slecht voor mussen.', 'Je moet in de winter altijd vogels voeren.'], goed: 1, uitleg: 'De hoofdgedachte past bij alle alinea\'s. De huismus en de tegeltuin zijn voorbeelden uit alinea 2 en 3: dat zijn details. Dat je altijd vogels moet voeren, staat er niet. De tekst gaat steeds over het tellen en waarom dat helpt.' }
      ]
    },
    kort: [
      {
        titel: 'Telformulier familie Bos', soort: 'Tabel',
        tekst: [
          'Nationale Tuinvogeltelling – familie Bos, zaterdag 10.00–10.30 uur',
          'Soort | Hoogste aantal tegelijk',
          'huismus | 7',
          'koolmees | 3',
          'pimpelmees | 2',
          'merel | 2',
          'roodborst | 1',
          'Totaal aantal vogels: 15'
        ],
        vragen: [
          { vaardigheid: 'Schema lezen', vraag: 'Van welke soort zag de familie Bos de meeste vogels tegelijk?', opties: ['De koolmees', 'De merel', 'De huismus', 'De roodborst'], goed: 2, uitleg: 'Kijk in de tweede kolom en zoek het hoogste getal: 7. Dat staat in de rij van de huismus.' },
          { vaardigheid: 'Informatie zoeken', vraag: 'Hoeveel verschillende soorten mezen telde de familie Bos?', opties: ['Eén', 'Twee', 'Drie', 'Vijf'], goed: 1, uitleg: 'Zoek in de eerste kolom naar namen met "mees": koolmees en pimpelmees. Dat zijn twee soorten. Vijf is het aantal mezen samen (3 + 2), maar de vraag gaat over soorten, niet over vogels. Lees de vraag dus precies.' }
        ]
      },
      {
        titel: 'Vogelvoer bij De Zaadkorrel', soort: 'Prijslijst',
        tekst: [
          'Vogelvoer – Dierenwinkel De Zaadkorrel',
          'Product | Geschikt voor | Prijs',
          'Vetbollen (6 stuks, zonder netje) | mezen, mussen | € 3,00',
          'Zonnepitten (1 kilo) | mezen, vinken, mussen | € 4,50',
          'Gedroogde meelwormen (200 gram) | merels, roodborsten | € 5,00',
          'Strooivoer (2 kilo) | merels, mussen, duiven | € 3,50',
          'Actie: koop je twee producten, dan krijg je € 1,00 korting.',
          'Let op: hang nooit vetbollen in een netje op. Vogels kunnen daarin vast komen te zitten.'
        ],
        vragen: [
          { vaardigheid: 'Prijslijst lezen', vraag: 'Je koopt zonnepitten en strooivoer. Hoeveel betaal je?', opties: ['€ 7,00', '€ 8,00', '€ 9,00', '€ 6,00'], goed: 0, uitleg: 'Tel eerst de prijzen op: € 4,50 + € 3,50 = € 8,00. Vergeet dan de actie onder de lijst niet: bij twee producten krijg je € 1,00 korting. Je betaalt dus € 7,00. Zulke regels onder een tabel worden vaak overgeslagen, dus lees altijd tot het eind.' },
          { vaardigheid: 'Teksten vergelijken', vraag: 'Welke vogel uit het telformulier van de familie Bos wordt in de prijslijst bij maar één product genoemd?', opties: ['De huismus', 'De roodborst', 'De merel', 'De koolmees'], goed: 1, uitleg: 'Hier heb je beide teksten nodig. Neem de vogels van het telformulier en zoek ze op in de kolom "Geschikt voor". De huismus staat bij drie producten, de merel bij twee en de koolmees (een mees) bij twee. De roodborst staat alleen bij de gedroogde meelwormen.' }
        ]
      }
    ]
  },
  // Dag 90: De open dag
  {
    hardop: {
      titel: 'De open dag', soort: 'Verhalend', emoji: '🏫',
      alineas: [
        'Noah wist het al maanden zeker: hij ging naar het Stedelijk College, net als Sem. Daar hoefde hij niet eens over na te denken. Toch had papa erop gestaan dat ze ook naar de open dag van het Vlietlyceum gingen. "Kijken kost niks," zei hij. Noah zuchtte zo diep dat zijn adem een wolkje vormde in de koude januarilucht.',
        'In de hal van het Vlietlyceum was het een drukte van belang. Leerlingen in rode truien deelden plattegronden uit, en uit een lokaal klonk muziek. Een meisje met een lange vlecht stelde zich voor als Lieke uit de tweede klas. Zij zou hen rondleiden. Noah sjokte er met zijn handen in zijn zakken achteraan. Hij was vast van plan om alles saai te vinden.',
        'Dat plan hield het precies tien minuten vol. In het scheikundelokaal mocht hij zelf twee vloeistoffen mengen, die opeens felblauw werden. Bij techniek bouwden leerlingen een robotarm van karton en injectiespuiten. "Dat doen wij in de brugklas al," zei Lieke trots. Noah stelde de ene vraag na de andere. Hij merkte niet eens dat papa een paar passen achter hem bleef lopen en zijn lachen moest inhouden.',
        'Op de terugweg in de auto was Noah stil. "En?" vroeg papa ten slotte. "Ik weet het niet meer," zei Noah. "Sem gaat naar het Stedelijk. Maar die robotarm..." Hij keek naar buiten, naar de kale bomen langs de weg. Papa zei niets en zette de radio zachtjes aan. Hij wist dat sommige beslissingen even tijd nodig hebben.'
      ],
      vragen: [
        { vaardigheid: 'Personage', vraag: 'Waarom zucht Noah zo diep in alinea 1?', opties: ['Omdat hij het erg koud heeft', 'Omdat hij geen zin heeft in de open dag: hij heeft zijn keuze al gemaakt', 'Omdat hij moe is van de lange autorit', 'Omdat Sem niet mee mag naar de open dag'], goed: 1, uitleg: 'Lees wat er vlak voor het zuchten staat. Noah weet "al maanden zeker" waar hij heen gaat, maar papa staat erop dat ze toch naar een andere school gaan kijken. Het zuchten laat zien dat hij daar geen zin in heeft. Het wolkje komt door de kou, maar de kou is niet de reden van het zuchten.' },
        { vaardigheid: 'Woordbetekenis', vraag: '"Toch had papa erop gestaan dat ze ook naar de open dag van het Vlietlyceum gingen." Wat betekent "erop staan" hier?', opties: ['ergens bovenop gaan staan', 'iets voorstellen, maar het niet zo belangrijk vinden', 'iets echt willen en niet toegeven', 'iets helemaal vergeten'], goed: 2, uitleg: 'Dit is een uitdrukking, dus de letterlijke betekenis (bovenop staan) klopt niet. Het woordje "Toch" helpt: Noah wil niet, maar ze gaan toch. Papa wilde het dus echt en gaf niet toe.' },
        { vaardigheid: 'Beeldspraak', vraag: '"Dat plan hield het precies tien minuten vol." Wat bedoelt de schrijver?', opties: ['Na tien minuten vond Noah het al helemaal niet meer saai', 'De rondleiding duurde maar tien minuten', 'Noah ging na tien minuten weer naar huis', 'Noah keek de hele tijd op zijn horloge'], goed: 0, uitleg: 'Een plan kan niet echt iets volhouden: de schrijver doet alsof het plan een persoon is. Het plan was "alles saai vinden". Dat lukte maar tien minuten. Daarna mengt Noah vloeistoffen en stelt hij de ene vraag na de andere: hij vindt het dus juist leuk.' },
        { vaardigheid: 'Tussen de regels', vraag: 'Waarom moet papa zijn lachen inhouden?', opties: ['Omdat Lieke een grapje maakt', 'Omdat de robotarm kapotgaat', 'Omdat Noah over een snoer struikelt', 'Omdat hij ziet dat Noah, die alles saai wilde vinden, juist enthousiast is geworden'], goed: 3, uitleg: 'Dit staat er niet letterlijk; je moet het afleiden. Papa weet dat Noah van plan was alles saai te vinden. Nu ziet hij zijn zoon vraag na vraag stellen. Dat vindt hij grappig, maar hij lacht niet hardop, zodat Noah het niet merkt.' },
        { vaardigheid: 'Ontwikkeling', vraag: 'Hoe verandert Noah in de loop van het verhaal?', opties: ['Van twijfelend naar heel zeker over zijn keuze', 'Van blij naar boos op zijn vader', 'Van heel zeker over zijn keuze naar twijfelend', 'Hij verandert niet: hij blijft voor het Stedelijk College kiezen'], goed: 2, uitleg: 'Vergelijk het begin met het eind. In alinea 1 weet Noah het "al maanden zeker". In alinea 4 zegt hij: "Ik weet het niet meer." Hij is dus gaan twijfelen. Het eerste antwoord is precies andersom.' },
        { vaardigheid: 'Slot', vraag: 'Dit verhaal heeft een open einde. Wat betekent dat hier?', opties: ['Je komt niet te weten welke school Noah uiteindelijk kiest', 'Noah en papa zijn nog niet thuis', 'Noah gaat zeker naar het Vlietlyceum', 'De schrijver is vergeten het verhaal af te maken'], goed: 0, uitleg: 'Bij een open einde vertelt de schrijver niet hoe het afloopt; de lezer mag er zelf over nadenken. Noah twijfelt en papa geeft hem tijd. Welke school hij kiest, staat er niet. Daarom is "zeker naar het Vlietlyceum" fout.' }
      ]
    },
    kort: [
      {
        titel: 'Open dag Vlietlyceum', soort: 'Programma',
        tekst: [
          'Open dag Vlietlyceum – zaterdag 23 januari, 10.00–14.00 uur',
          'Tijd | Activiteit | Waar',
          '10.00, 11.00 en 12.00 uur | informatie voor ouders door de directeur | aula',
          'doorlopend | proefles scheikunde | lokaal 1.04',
          'doorlopend | techniek: bouw een robotarm | techniekhal',
          '10.30 en 12.30 uur | proefles Spaans (alleen voor groep 8) | lokaal 2.11',
          '13.00 uur | optreden schoolband | aula',
          'Rondleidingen starten elk kwartier bij de ingang en duren ongeveer 45 minuten.'
        ],
        vragen: [
          { vaardigheid: 'Programma lezen', vraag: 'Hoe vaak kun je op deze dag een proefles Spaans volgen?', opties: ['Eén keer', 'Drie keer', 'Twee keer', 'De hele dag door'], goed: 2, uitleg: 'Zoek de rij met Spaans en kijk in de kolom "Tijd": 10.30 en 12.30 uur. Dat zijn twee momenten. Drie keer geldt voor de informatie voor ouders, en "doorlopend" voor scheikunde en techniek.' },
          { vaardigheid: 'Schema lezen', vraag: 'Een rondleiding begint om 11.15 uur. Hoe laat is die ongeveer afgelopen?', opties: ['11.45 uur', '12.00 uur', '12.15 uur', '11.30 uur'], goed: 1, uitleg: 'Onder het programma staat dat een rondleiding ongeveer 45 minuten duurt. Reken: 11.15 uur + 45 minuten = 12.00 uur. Tip: 45 minuten is drie kwartier.' }
        ]
      },
      {
        titel: 'Kom kijken op het Stedelijk College!', soort: 'Poster',
        tekst: [
          'Kom kijken op het Stedelijk College!',
          'Open avond: vrijdag 22 januari, 18.30–21.00 uur',
          '– Doe mee met proeflessen Frans, drama en sport.',
          '– Praat met brugklassers over hun eerste jaar.',
          '– Om 19.00 en 20.00 uur: informatie voor ouders in de kantine.',
          'Je hoeft je niet aan te melden. De fietsenstalling is achter de school.'
        ],
        vragen: [
          { vaardigheid: 'Informatie zoeken', vraag: 'Waar krijgen ouders informatie op het Stedelijk College?', opties: ['In de aula', 'In de kantine', 'In de fietsenstalling', 'In lokaal 2.11'], goed: 1, uitleg: 'Let op dat je in de goede tekst zoekt. Op de poster van het Stedelijk College staat: "informatie voor ouders in de kantine". De aula en lokaal 2.11 horen bij het Vlietlyceum.' },
          { vaardigheid: 'Teksten vergelijken', vraag: 'Fatima wil bij allebei de scholen gaan kijken. Kan dat?', opties: ['Nee, want de open dagen zijn op dezelfde dag', 'Nee, want je moet je voor allebei de scholen aanmelden', 'Ja, maar alleen als ze bij het Vlietlyceum de rondleiding overslaat', 'Ja, want de open avond van het Stedelijk is op vrijdagavond en de open dag van het Vlietlyceum op zaterdag'], goed: 3, uitleg: 'Leg de data naast elkaar. Het Stedelijk College: vrijdag 22 januari, \'s avonds. Het Vlietlyceum: zaterdag 23 januari. Dat zijn twee verschillende dagen, dus Fatima kan naar allebei. Aanmelden hoeft bij het Stedelijk juist niet.' }
        ]
      }
    ]
  },
  // Dag 91: Schaatsles hoort bij gym
  {
    hardop: {
      titel: 'Schaatsles hoort bij gym', soort: 'Betoog', emoji: '⛸️',
      alineas: [
        'Nederland is een schaatsland. Bij bijna elke Olympische Winterspelen winnen onze schaatsers medailles, en als er natuurijs ligt, trekt half Nederland naar de sloten en plassen. Toch kunnen lang niet alle kinderen schaatsen. Ik vind dat daar iets aan moet gebeuren: schaatsles zou op elke basisschool bij de gymles moeten horen.',
        'Mijn eerste argument is dat je schaatsen veilig moet leren. Een kind dat nooit op ijs heeft gestaan, valt al snel en raakt dan in paniek. Op een kunstijsbaan, met een leraar erbij, leer je hoe je valt, hoe je weer opstaat en hoe je remt. Dat komt goed van pas als je later op natuurijs staat.',
        'Daarnaast is schaatsen een gezonde sport die je je hele leven kunt blijven doen. Je traint je benen, je evenwicht en je uithoudingsvermogen. Bovendien is het gewoon ontzettend leuk. Wie eenmaal de wind langs zijn oren heeft voelen suizen, wil nooit meer anders.',
        'Sommige mensen zeggen dat schaatsles te duur is, omdat de klas met een bus naar de ijsbaan moet. Dat klopt voor een deel. Maar veel ijsbanen geven scholen korting, en je hoeft niet het hele jaar te gaan. Vijf lessen in de winter zijn al genoeg om de basis te leren. Dat kost minder dan veel scholen aan een schoolreisje uitgeven.',
        'Natuurijs komt door de zachtere winters steeds minder vaak voor. Juist daarom moeten we ervoor zorgen dat kinderen klaarstaan als het wél een keer flink vriest. Geef elk kind de kans om te leren schaatsen. Dan blijft Nederland echt een schaatsland.'
      ],
      vragen: [
        { vaardigheid: 'Standpunt', vraag: 'Wat is het standpunt van de schrijver?', opties: ['Nederlandse schaatsers winnen veel medailles.', 'Schaatsles zou op elke basisschool bij de gymles moeten horen.', 'Natuurijs komt steeds minder vaak voor.', 'Schoolreisjes zijn te duur.'], goed: 1, uitleg: 'Het standpunt is wat de schrijver vindt en wil. Let op de woorden "Ik vind dat" aan het eind van alinea 1. De andere zinnen zijn feiten of argumenten die de schrijver gebruikt om zijn standpunt te steunen.' },
        { vaardigheid: 'Feit of mening', vraag: 'Welke zin uit de tekst is een mening?', opties: ['Natuurijs komt door de zachtere winters steeds minder vaak voor.', 'Veel ijsbanen geven scholen korting.', 'Bovendien is het gewoon ontzettend leuk.', 'Je traint je benen, je evenwicht en je uithoudingsvermogen.'], goed: 2, uitleg: 'Een feit kun je controleren, een mening niet. Of ijsbanen korting geven of natuurijs minder vaak voorkomt, kun je nazoeken. Of schaatsen "ontzettend leuk" is, verschilt per persoon. Woorden als "leuk" en "ontzettend" verraden vaak een mening.' },
        { vaardigheid: 'Signaalwoord', vraag: 'Alinea 3 begint met "Daarnaast". Wat laat dat woord zien?', opties: ['Dat er een tegenargument volgt', 'Dat er een conclusie volgt', 'Dat er een voorbeeld volgt', 'Dat er nog een argument bij komt'], goed: 3, uitleg: '"Daarnaast" is een signaalwoord van opsomming, net als "ook" en "bovendien". Alinea 2 gaf het eerste argument (veiligheid), alinea 3 geeft het volgende (gezond en leuk).' },
        { vaardigheid: 'Standpunt en argument', vraag: 'In alinea 4 noemt de schrijver een tegenargument. Hoe gaat hij daarmee om?', opties: ['Hij geeft het tegenargument deels gelijk, maar laat zien dat de kosten kunnen meevallen', 'Hij zegt dat het tegenargument helemaal onzin is', 'Hij verandert van mening en vindt schaatsles toch te duur', 'Hij vindt dat schoolreisjes moeten worden afgeschaft'], goed: 0, uitleg: 'Lees precies: "Dat klopt voor een deel." De schrijver geeft de tegenstanders dus een beetje gelijk. Daarna volgt "Maar" met korting en maar vijf lessen. Zo laat hij zien dat het minder duur is dan het lijkt. Over het afschaffen van schoolreisjes zegt hij niets.' },
        { vaardigheid: 'Bedoeling schrijver', vraag: '"Wie eenmaal de wind langs zijn oren heeft voelen suizen, wil nooit meer anders." Wat wil de schrijver met deze zin vooral bereiken?', opties: ['Hij wil uitleggen dat het op het ijs vaak hard waait', 'Hij wil waarschuwen dat je een muts moet dragen', 'Hij wil de lezer laten voelen hoe heerlijk schaatsen is, zodat die het met hem eens wordt', 'Hij wil laten zien dat schaatsen gevaarlijk is'], goed: 2, uitleg: 'In een betoog wil de schrijver je overtuigen. Deze zin geeft geen informatie over het weer, maar roept een gevoel op: vaart, vrijheid, plezier. Zo hoopt de schrijver dat jij ook vindt dat elk kind moet leren schaatsen.' },
        { vaardigheid: 'Verband', vraag: 'Waarom noemt de schrijver in alinea 5 dat natuurijs steeds minder vaak voorkomt?', opties: ['Om te laten zien dat schaatsles eigenlijk niet meer nodig is', 'Om te zeggen dat kinderen juist les moeten krijgen, zodat ze kunnen schaatsen als het wél een keer vriest', 'Om te klagen over het weer in Nederland', 'Om uit te leggen waarom ijsbanen zo duur zijn'], goed: 1, uitleg: 'Je zou denken dat minder natuurijs een argument tegen schaatsles is. Maar de volgende zin begint met "Juist daarom": omdat je weinig kans krijgt om te oefenen, moet je het op school leren. Dan ben je er klaar voor als het vriest.' }
      ]
    },
    kort: [
      {
        titel: 'Schoolschaatsen op IJsbaan De Schaats', soort: 'Prijslijst',
        tekst: [
          'Schoolschaatsen op IJsbaan De Schaats',
          'Wat | Prijs per leerling',
          'losse les (1 uur, met leraar) | € 6,00',
          'lessenreeks van 5 lessen | € 25,00',
          'huurschaatsen per keer | € 2,50',
          'helm (verplicht voor kinderen tot en met 12 jaar) | gratis',
          'Scholen die met meer dan 25 leerlingen komen, krijgen 10% korting op de lessenreeks.'
        ],
        vragen: [
          { vaardigheid: 'Prijslijst lezen', vraag: 'Hoeveel geld bespaar je per leerling met een lessenreeks, vergeleken met vijf losse lessen?', opties: ['€ 2,50', '€ 5,00', '€ 6,00', '€ 10,00'], goed: 1, uitleg: 'Reken in twee stappen. Vijf losse lessen kosten 5 × € 6,00 = € 30,00. De lessenreeks kost € 25,00. Het verschil is € 30,00 − € 25,00 = € 5,00.' },
          { vaardigheid: 'Informatie zoeken', vraag: 'Tom is 11 jaar. Wat moet hij op de ijsbaan verplicht dragen?', opties: ['Een helm', 'Huurschaatsen', 'Handschoenen', 'Niets bijzonders'], goed: 0, uitleg: 'Zoek het woord "verplicht" in de lijst. Dat staat bij de helm: verplicht voor kinderen tot en met 12 jaar. Tom is 11, dus hij moet een helm dragen. Huurschaatsen kun je huren, maar dat hoeft niet.' }
        ]
      },
      {
        titel: 'Reactie op "Schaatsles hoort bij gym"', soort: 'Mail',
        tekst: [
          'Van: Karin de Wit',
          'Aan: redactie van de schoolkrant',
          'Onderwerp: reactie op "Schaatsles hoort bij gym"',
          'Beste redactie,',
          'Ik heb het stuk over schaatsles met plezier gelezen. Mijn dochter heeft vorig jaar via school vijf lessen gehad en kan nu prima schaatsen. Toch vergeet de schrijver iets: niet elk gezin kan schaatsen kopen. Na de lessen staan veel kinderen dus alsnog langs de kant. Misschien kan de school oude schaatsen inzamelen en uitlenen?',
          'Met vriendelijke groet,',
          'Karin de Wit'
        ],
        vragen: [
          { vaardigheid: 'Standpunt', vraag: 'Wat vindt Karin de Wit van het stuk over schaatsles?', opties: ['Ze is het er helemaal mee oneens', 'Ze vindt schaatsen te gevaarlijk voor kinderen', 'Ze vindt dat de schrijver niet de waarheid vertelt', 'Ze is het ermee eens, maar vindt dat er iets ontbreekt'], goed: 3, uitleg: 'Karin heeft het stuk "met plezier gelezen" en haar dochter heeft er veel aan gehad: ze is het dus eens. Maar dan komt "Toch vergeet de schrijver iets". Het signaalwoord "Toch" laat zien dat er een aanvulling of bezwaar volgt.' },
          { vaardigheid: 'Bedoeling', vraag: 'Wat stelt Karin voor?', opties: ['Dat de schaatslessen gratis worden', 'Dat er meer dan vijf lessen komen', 'Dat de school oude schaatsen inzamelt en uitleent', 'Dat haar dochter les gaat geven'], goed: 2, uitleg: 'Een voorstel herken je vaak aan woorden als "misschien kan". Kijk naar de laatste zin van de mail: "Misschien kan de school oude schaatsen inzamelen en uitlenen?" Zo kunnen ook kinderen zonder eigen schaatsen blijven schaatsen.' }
        ]
      }
    ]
  },
  // Dag 92: Groep 8 praat met astronaut in de ruimte
  {
    hardop: {
      titel: 'Groep 8 praat met astronaut in de ruimte', soort: 'Nieuws', emoji: '🚀',
      alineas: [
        'DIJKVELDEN – Tien minuten. Zo lang hadden de leerlingen van groep 8 van basisschool De Kompasroos dinsdag om met astronaut Marco Visser te praten. Visser zit al vier maanden in het internationale ruimtestation ISS, zo\'n 400 kilometer boven de aarde. Het gesprek liep via een radioverbinding.',
        'Waarom maar tien minuten? Het ruimtestation vliegt met een snelheid van bijna 28.000 kilometer per uur om de aarde. In ongeveer anderhalf uur gaat het één keer helemaal rond. Daardoor is het maar kort boven Nederland en kan de radio het signaal maar even opvangen. Daarna verdwijnt het station achter de horizon.',
        'De leerlingen hadden zich weken voorbereid. Ze bedachten twintig vragen en oefenden precies wie wanneer aan de beurt was. "Elke seconde telt," legde meester Johan uit. Fenna (11) wilde weten hoe je in de ruimte slaapt. "In een soort slaapzak die aan de muur vastzit," antwoordde Visser. "Anders zweef je \'s nachts door het station en bots je tegen de apparatuur."',
        'Ook de vraag van Bilal (12) zorgde voor gelach. Hij vroeg wat Visser het meest mist. "Patat," zei de astronaut zonder te aarzelen. "En regen. Dat klinkt gek, maar hierboven verlang je naar het gevoel van regen op je gezicht."',
        'Na negen minuten en veertig seconden viel de verbinding weg. Op dat moment waren zestien van de twintig vragen beantwoord. In de klas bleef het even stil, daarna barstte er een luid applaus los. "Ik wil later ook astronaut worden," zei Fenna. "Maar dan neem ik wel zelf patat mee."'
      ],
      vragen: [
        { vaardigheid: 'Informatie zoeken', vraag: 'Hoeveel vragen van de leerlingen bleven er onbeantwoord?', opties: ['Twee', 'Vier', 'Zestien', 'Twintig'], goed: 1, uitleg: 'Hier moet je twee gegevens combineren. In alinea 3 staat dat de leerlingen twintig vragen bedachten. In alinea 5 staat dat er zestien waren beantwoord. 20 − 16 = 4 vragen bleven over. Zestien en twintig staan letterlijk in de tekst, maar zijn niet het antwoord op deze vraag.' },
        { vaardigheid: 'Oorzaak en gevolg', vraag: 'Waarom duurde het gesprek maar zo kort?', opties: ['Omdat de astronaut weinig tijd had', 'Omdat de batterij van de radio leeg raakte', 'Omdat het ruimtestation heel snel om de aarde vliegt en maar kort boven Nederland is', 'Omdat de school maar tien minuten mocht bellen'], goed: 2, uitleg: 'De schrijver stelt deze vraag zelf, aan het begin van alinea 2: "Waarom maar tien minuten?" Het antwoord volgt direct: door de enorme snelheid is het station maar kort boven Nederland, en daarna verdwijnt het achter de horizon.' },
        { vaardigheid: 'Woordbetekenis', vraag: '"Patat," zei de astronaut zonder te aarzelen. Wat betekent "zonder te aarzelen"?', opties: ['meteen, zonder erover na te hoeven denken', 'heel zachtjes', 'met een lach', 'na lang nadenken'], goed: 0, uitleg: 'Aarzelen betekent twijfelen of wachten voordat je iets doet. "Zonder te aarzelen" is dus het tegenovergestelde: meteen. Visser hoefde niet na te denken over wat hij mist; hij wist het direct.' },
        { vaardigheid: 'Inleiding', vraag: 'Het bericht begint met de woorden "Tien minuten." Waarom kiest de schrijver voor dit begin?', opties: ['Om te laten zien dat het bericht kort is', 'Om de lezer nieuwsgierig te maken: waarom maar tien minuten?', 'Om te vertellen hoe laat het gesprek begon', 'Omdat het lezen van het bericht tien minuten duurt'], goed: 1, uitleg: 'Een korte, losse zin aan het begin trekt de aandacht. Je vraagt je meteen af: wat is er met die tien minuten? De schrijver speelt daar handig op in, want alinea 2 begint precies met die vraag.' },
        { vaardigheid: 'Verband', vraag: 'Meester Johan zegt: "Elke seconde telt." Waarom zegt hij dat?', opties: ['Omdat het ruimtestation zo snel vliegt', 'Omdat de raket zo meteen gelanceerd wordt', 'Omdat de astronaut maar weinig slaapt', 'Omdat er maar heel weinig tijd voor het gesprek is, dus alles moet goed voorbereid zijn'], goed: 3, uitleg: 'Kijk naar de zinnen eromheen. De leerlingen oefenden "precies wie wanneer aan de beurt was". Met maar tien minuten mag er geen tijd verloren gaan. De snelheid van het station is wel de oorzaak van de korte tijd, maar de meester heeft het hier over de voorbereiding.' },
        { vaardigheid: 'Samenvatten', vraag: 'Welke samenvatting past het best bij dit nieuwsbericht?', opties: ['Astronaut Marco Visser mist patat en regen.', 'Het ISS vliegt in anderhalf uur rond de aarde.', 'Leerlingen van De Kompasroos spraken tien minuten via de radio met een astronaut in het ISS en kregen antwoord op zestien vragen.', 'Fenna uit Dijkvelden wil later astronaut worden.'], goed: 2, uitleg: 'Een samenvatting van een nieuwsbericht vertelt wie, wat, waar en hoe. De andere drie antwoorden zijn losse details uit één alinea. Alleen het goede antwoord vat het hele bericht samen.' }
      ]
    },
    kort: [
      {
        titel: 'Publiekssterrenwacht Orion', soort: 'Folder',
        tekst: [
          'Publiekssterrenwacht Orion – januari',
          'Elke vrijdag en zaterdag: kijkavond van 19.30 tot 22.00 uur.',
          'Bij bewolkt weer: presentatie in het planetarium (zelfde tijden).',
          'Woensdagmiddag 13.30–16.00 uur: zonnekijken door een speciale telescoop (alleen bij helder weer).',
          'Entree: volwassenen € 8, kinderen tot en met 12 jaar € 5.',
          'Kijk nooit zelf met een verrekijker of telescoop naar de zon!'
        ],
        vragen: [
          { vaardigheid: 'Informatie zoeken', vraag: 'Wat gebeurt er op een kijkavond als het bewolkt is?', opties: ['De avond gaat niet door', 'Je krijgt je geld terug', 'Er is een presentatie in het planetarium', 'Je mag op woensdag terugkomen'], goed: 2, uitleg: 'Zoek in de folder het woord "bewolkt". De regel zegt: "Bij bewolkt weer: presentatie in het planetarium". De avond gaat dus wel door, alleen op een andere manier.' },
          { vaardigheid: 'Prijslijst lezen', vraag: 'Een moeder gaat met haar kinderen van 8 en 11 jaar naar een kijkavond. Hoeveel betalen ze samen?', opties: ['€ 13', '€ 18', '€ 21', '€ 24'], goed: 1, uitleg: 'Beide kinderen zijn jonger dan 13, dus ze betalen elk € 5. De moeder betaalt € 8. Samen: € 8 + € 5 + € 5 = € 18. Bij € 13 ben je één kind vergeten; bij € 24 heb je iedereen als volwassene geteld.' }
        ]
      },
      {
        titel: 'Ruimtekamp in de voorjaarsvakantie', soort: 'Advertentie',
        tekst: [
          'Ruimtekamp in de voorjaarsvakantie!',
          'Voor kinderen van 9 tot en met 12 jaar',
          'Maandag 22 t/m woensdag 24 februari 2027, elke dag van 9.30 tot 15.30 uur',
          'Bouw en lanceer je eigen waterraket, train als astronaut en proef echt ruimtevoedsel.',
          'Prijs: € 85 voor drie dagen, lunch inbegrepen',
          'Aanmelden vóór 1 februari via de website. Vol = vol!'
        ],
        vragen: [
          { vaardigheid: 'Informatie zoeken', vraag: 'Wat zit er bij de prijs van € 85 inbegrepen?', opties: ['De lunch', 'Een overnachting', 'Een eigen telescoop', 'Een vlucht in een echte raket'], goed: 0, uitleg: 'Zoek de regel met de prijs: "€ 85 voor drie dagen, lunch inbegrepen". Overnachten kan niet: het kamp duurt elke dag van 9.30 tot 15.30 uur.' },
          { vaardigheid: 'Bedoeling', vraag: 'Wat bedoelt de schrijver met "Vol = vol!"?', opties: ['Dat je na de lunch vol zit', 'Dat de waterraket helemaal vol water moet', 'Dat er elke dag een vol programma is', 'Dat er maar een beperkt aantal plaatsen is: als het kamp vol is, kun je niet meer mee'], goed: 3, uitleg: 'Deze korte zin staat direct na de regel over aanmelden. Hij betekent: als alle plekken bezet zijn, word je niet meer toegelaten, ook niet als je je vóór 1 februari aanmeldt. De schrijver wil dat je je snel aanmeldt.' }
        ]
      }
    ]
  },
  // Dag 93: Zo bouw je een iglo
  {
    hardop: {
      titel: 'Zo bouw je een iglo', soort: 'Instructief', emoji: '⛄',
      alineas: [
        'Ligt er eindelijk een flink pak sneeuw? Dan kun je iets bouwen wat nog veel stoerder is dan een sneeuwpop: een iglo. Met een paar vrienden en een middag de tijd lukt dat best. Je hebt wel de juiste sneeuw nodig: natte, plakkerige sneeuw, waar je makkelijk een sneeuwbal van kneedt. Poedersneeuw valt uit elkaar en is dus niet geschikt.',
        'Begin met het maken van blokken. Neem een stevige plastic bak, bijvoorbeeld een opbergbox, en stamp die helemaal vol met sneeuw. Draai de bak om op de grond en tik op de bodem, zodat het blok eruit glijdt. Maak er meteen een flink aantal; voor een kleine iglo heb je er al gauw veertig nodig.',
        'Teken daarna met een stok een cirkel van ongeveer twee meter breed in de sneeuw. Zet de eerste rij blokken op die lijn. Leg elke volgende rij een stukje meer naar binnen, zodat de muur langzaam schuin naar het midden loopt. Duw sneeuw in de kieren: die werkt als cement. Hoe hoger je komt, hoe kleiner de cirkel wordt, tot er bovenaan nog maar een klein gat over is. Dat sluit je af met één groot blok.',
        'Graaf ten slotte een lage ingang, aan de kant waar de wind niet vandaan komt. Die moet zo laag zijn dat je naar binnen moet kruipen; zo blijft de warmte beter binnen. Prik met een stok een klein luchtgat in het dak, zodat er frisse lucht in kan.',
        'Let op: bouw nooit alleen en zorg dat er altijd een volwassene in de buurt is. Een iglo kan instorten, vooral als het gaat dooien. Ga er dus ook nooit in slapen. Spelen mag, bivakkeren niet!'
      ],
      vragen: [
        { vaardigheid: 'Informatie zoeken', vraag: 'Welke sneeuw heb je nodig om een iglo te bouwen?', opties: ['Poedersneeuw', 'Natte, plakkerige sneeuw', 'Sneeuw die al aan het smelten is', 'Sneeuw met een laagje ijs erop'], goed: 1, uitleg: 'Dit staat in alinea 1: "natte, plakkerige sneeuw, waar je makkelijk een sneeuwbal van kneedt." Poedersneeuw wordt ook genoemd, maar juist als sneeuw die níet geschikt is. Lees dus goed wat er over elke soort sneeuw wordt gezegd.' },
        { vaardigheid: 'Volgorde', vraag: 'Wat doe je direct nadat je de cirkel in de sneeuw hebt getekend?', opties: ['De ingang graven', 'Een luchtgat in het dak prikken', 'De eerste rij blokken op de lijn zetten', 'Blokken maken met een plastic bak'], goed: 2, uitleg: 'Bij een instructie is de volgorde belangrijk. Zoek de zin over de cirkel (alinea 3). De zin direct daarna is: "Zet de eerste rij blokken op die lijn." De blokken maak je al eerder (alinea 2), de ingang en het luchtgat komen pas aan het eind.' },
        { vaardigheid: 'Beeldspraak', vraag: '"Duw sneeuw in de kieren: die werkt als cement." Wat bedoelt de schrijver?', opties: ['De losse sneeuw plakt de blokken aan elkaar vast, zoals cement bakstenen vasthoudt', 'Je moet echt cement door de sneeuw mengen', 'De sneeuw wordt grijs, net als cement', 'De kieren worden daardoor groter'], goed: 0, uitleg: 'Dit is een vergelijking. Bij het metselen houdt cement de stenen bij elkaar. De sneeuw in de kieren doet hetzelfde met de sneeuwblokken. Echt cement gebruik je natuurlijk niet.' },
        { vaardigheid: 'Verband', vraag: 'Waarom moet de ingang zo laag zijn?', opties: ['Zodat volwassenen er niet in kunnen', 'Zodat er geen sneeuw naar binnen waait', 'Omdat je anders te weinig blokken hebt', 'Zodat de warmte beter binnen blijft'], goed: 3, uitleg: 'De reden staat in dezelfde zin, na de puntkomma: "zo blijft de warmte beter binnen." Het woordje "zo" verbindt de lage ingang met het gevolg. Over sneeuw die naar binnen waait, gaat de zin over de windkant, niet over de hoogte.' },
        { vaardigheid: 'Woordbetekenis', vraag: '"Spelen mag, bivakkeren niet!" Wat betekent "bivakkeren" hier?', opties: ['er met veel kinderen tegelijk in spelen', 'er een nacht in slapen', 'er sneeuwballen naar gooien', 'er een vuurtje in stoken'], goed: 1, uitleg: 'Ken je het woord niet? Kijk dan naar de zin ervoor: "Ga er dus ook nooit in slapen." De laatste zin herhaalt die waarschuwing in het kort. Bivakkeren betekent: buiten of in een tijdelijk onderkomen overnachten.' },
        { vaardigheid: 'Tekstdoel', vraag: 'Wat is het belangrijkste doel van deze tekst?', opties: ['De lezer overtuigen dat iglo\'s gevaarlijk zijn', 'De lezer informeren over hoe mensen in het poolgebied leven', 'De lezer stap voor stap uitleggen hoe je een iglo bouwt', 'De lezer vermaken met een spannend verhaal'], goed: 2, uitleg: 'De tekst geeft stappen in een vaste volgorde: blokken maken, cirkel tekenen, muur bouwen, ingang graven. Dat is een instructie: de schrijver wil dat je het zelf kunt doen. De waarschuwing aan het eind is maar een klein deel van de tekst.' }
      ]
    },
    kort: [
      {
        titel: 'Het weer voor de komende dagen', soort: 'Weerbericht',
        tekst: [
          'Het weer voor de komende dagen',
          'In de nacht van dinsdag op woensdag valt er in het hele land sneeuw, op sommige plaatsen tot 15 centimeter. Woensdag blijft het de hele dag rond het vriespunt. De sneeuw is dan nat en plakkerig.',
          'Donderdag wordt het kouder: overdag -4 graden en in de nacht van donderdag op vrijdag tot -10 graden. De sneeuw wordt droog en poederig.',
          'Vrijdag zet de dooi in. Het wordt 6 graden, met regen.'
        ],
        vragen: [
          { vaardigheid: 'Informatie zoeken', vraag: 'Hoe koud wordt het in de nacht van donderdag op vrijdag?', opties: ['-4 graden', '0 graden', '-10 graden', '6 graden'], goed: 2, uitleg: 'Zoek precies "de nacht van donderdag op vrijdag": daar staat -10 graden. -4 graden is de temperatuur overdag op donderdag, en 6 graden geldt voor vrijdag.' },
          { vaardigheid: 'Conclusie', vraag: 'Wat gebeurt er vrijdag waarschijnlijk met sneeuwpoppen en iglo\'s?', opties: ['Ze gaan smelten', 'Ze worden nog groter', 'Ze bevriezen extra hard', 'Er verandert niets aan'], goed: 0, uitleg: 'Dooi betekent dat het boven nul wordt en dat sneeuw en ijs gaan smelten. Bij 6 graden en regen smelten sneeuwpoppen en iglo\'s dus. Dat staat er niet letterlijk; je trekt de conclusie zelf.' }
        ]
      },
      {
        titel: 'Sneeuwpret in Speelbos De Wilg', soort: 'Poster',
        tekst: [
          'Sneeuwpret in Speelbos De Wilg!',
          'Groot iglo-bouwfeest – alleen als er genoeg sneeuw ligt',
          'Kies je dag: woensdag, donderdag of vrijdag, 13.00–16.00 uur.',
          'Wij zorgen voor bakken, scheppen en warme chocolademelk.',
          'Neem zelf mee: waterdichte handschoenen en droge sokken.',
          'Tip: de stevigste iglo\'s bouw je met natte, plakkerige sneeuw.',
          'Kinderen onder de 8 jaar alleen onder begeleiding van een volwassene.'
        ],
        vragen: [
          { vaardigheid: 'Informatie zoeken', vraag: 'Wat moet je zelf meenemen naar het iglo-bouwfeest?', opties: ['Een schep', 'Waterdichte handschoenen en droge sokken', 'Een bak voor de blokken', 'Warme chocolademelk'], goed: 1, uitleg: 'Let op het verschil tussen "Wij zorgen voor" en "Neem zelf mee". Bakken, scheppen en chocolademelk regelt het speelbos. Zelf meenemen: waterdichte handschoenen en droge sokken.' },
          { vaardigheid: 'Teksten vergelijken', vraag: 'Op welke dag kun je volgens de poster én het weerbericht het best naar het iglo-bouwfeest?', opties: ['Woensdag', 'Donderdag', 'Vrijdag', 'Alle drie de dagen zijn even goed'], goed: 0, uitleg: 'Combineer de tip van de poster met het weerbericht. De poster zegt: de stevigste iglo\'s bouw je met natte, plakkerige sneeuw. Volgens het weerbericht is de sneeuw alleen woensdag nat en plakkerig. Donderdag is hij poederig en vrijdag gaat hij smelten.' }
        ]
      }
    ]
  },
  // Dag 94: Hoe een sneeuwvlok ontstaat
  {
    hardop: {
      titel: 'Hoe een sneeuwvlok ontstaat', soort: 'Informatief', emoji: '❄️',
      alineas: [
        'Een sneeuwvlok begint haar leven hoog in een wolk, waar het ver onder nul is. Daar zweven ontelbare piepkleine stofjes rond, bijvoorbeeld zand, roet of stuifmeel. Waterdamp, dat is water in de vorm van gas, bevriest rond zo\'n stofje tot een minuscuul ijskristalletje. Dat is het begin van een sneeuwvlok.',
        'Terwijl het kristalletje door de wolk dwarrelt, bevriest er steeds meer waterdamp aan vast. Zo groeit het. Opvallend is dat bijna elke sneeuwvlok zes armen heeft. Dat komt door de manier waarop de deeltjes in ijs aan elkaar vastzitten: ze vormen altijd een zeshoekig patroon. De armen groeien vanuit dat zeshoekje naar buiten.',
        'Hoe een vlok er precies uitziet, hangt af van de temperatuur en van de hoeveelheid vocht in de lucht. Bij ongeveer vijftien graden onder nul ontstaan de bekende sterretjes met veel vertakkingen. Bij een paar graden onder nul worden het eerder platte plaatjes of dunne naaldjes. Elke vlok legt onderweg een net andere route af, door steeds iets andere omstandigheden. Daardoor groeit elke vlok op haar eigen manier, en zijn er geen twee precies hetzelfde.',
        'De eerste die een sneeuwvlok op de foto zette, was de Amerikaanse boer Wilson Bentley, in 1885. Hij maakte een camera vast aan een microscoop en ving vlokken op met een zwart fluwelen plankje. Hij moest razendsnel werken, want zijn adem kon een vlok al laten smelten. In zijn leven fotografeerde hij meer dan vijfduizend sneeuwvlokken. Nooit vond hij er twee die gelijk waren.',
        'Overigens is sneeuw eigenlijk niet wit. Een losse vlok is doorzichtig, net als ijs. Maar een laag sneeuw bestaat uit miljoenen vlokjes die het licht alle kanten op terugkaatsen. Daardoor zien wij een witte deken.'
      ],
      vragen: [
        { vaardigheid: 'Informatie zoeken', vraag: 'Waarmee begint een sneeuwvlok?', opties: ['Met een regendruppel die bevriest', 'Met waterdamp die bevriest rond een piepklein stofje', 'Met een hagelsteen die uit elkaar valt', 'Met een stukje ijs van de grond dat opwaait'], goed: 1, uitleg: 'Het begin staat in alinea 1: waterdamp bevriest "rond zo\'n stofje tot een minuscuul ijskristalletje. Dat is het begin van een sneeuwvlok." Regendruppels en hagel worden in de tekst niet genoemd.' },
        { vaardigheid: 'Woordbetekenis', vraag: '"... tot een minuscuul ijskristalletje." Wat betekent "minuscuul"?', opties: ['heel erg klein', 'heel erg koud', 'doorzichtig', 'zeshoekig'], goed: 0, uitleg: 'Gebruik de woorden eromheen. Het gaat om "piepkleine stofjes", en het woord "kristalletje" heeft al een verkleinwoord. Minuscuul betekent dus: heel erg klein.' },
        { vaardigheid: 'Oorzaak en gevolg', vraag: 'Waarom heeft bijna elke sneeuwvlok zes armen?', opties: ['Omdat de wind de vlok in zes stukken blaast', 'Omdat er zes stofjes in een vlok zitten', 'Omdat het in de wolk zes graden onder nul is', 'Omdat de deeltjes in ijs altijd in een zeshoekig patroon aan elkaar vastzitten'], goed: 3, uitleg: 'Zoek het signaal "Dat komt door" in alinea 2. Daarna volgt de oorzaak: de deeltjes in ijs vormen altijd een zeshoekig patroon, en daaruit groeien de armen. De andere antwoorden gebruiken het getal zes, maar staan niet in de tekst.' },
        { vaardigheid: 'Verband', vraag: 'Waarom zijn er geen twee sneeuwvlokken precies hetzelfde?', opties: ['Omdat elke vlok onderweg door net andere omstandigheden gaat en daardoor anders groeit', 'Omdat Wilson Bentley ze allemaal anders fotografeerde', 'Omdat sneeuw eigenlijk doorzichtig is', 'Omdat sommige vlokken onderweg smelten'], goed: 0, uitleg: 'Lees het eind van alinea 3. Elke vlok legt "een net andere route af, door steeds iets andere omstandigheden". Het woord "Daardoor" geeft het gevolg: elke vlok groeit op haar eigen manier. Bentley ontdekte dat verschil, maar hij veroorzaakte het niet.' },
        { vaardigheid: 'Signaalwoord', vraag: 'Alinea 5 begint met "Overigens". Wat laat dat woord zien?', opties: ['Dat er een conclusie van de hele tekst volgt', 'Dat er een tegenstelling met alinea 4 volgt', 'Dat er een extra weetje volgt dat er nog bij komt', 'Dat er een oorzaak volgt'], goed: 2, uitleg: '"Overigens" gebruik je als je er nog iets bij vertelt dat niet direct bij het vorige hoort: een extra weetje. Alinea 5 gaat over de kleur van sneeuw, een nieuw puntje naast het ontstaan van vlokken. Het is geen samenvatting van de tekst.' },
        { vaardigheid: 'Hoofdgedachte', vraag: 'Welke zin geeft het best weer waar de hele tekst over gaat?', opties: ['Wilson Bentley was de eerste die een sneeuwvlok fotografeerde.', 'Sneeuwvlokken ontstaan in wolken uit bevroren waterdamp en groeien elk op hun eigen manier, meestal met zes armen.', 'Sneeuw is eigenlijk doorzichtig.', 'Bij vijftien graden onder nul ontstaan sterretjes.'], goed: 1, uitleg: 'De hoofdgedachte past bij de hele tekst, niet bij één alinea. Bentley (alinea 4), de kleur (alinea 5) en de sterretjes (alinea 3) zijn onderdelen. Het goede antwoord vat het ontstaan, de zes armen en het verschil tussen vlokken samen.' }
      ]
    },
    kort: [
      {
        titel: 'Indoor skibaan SneeuwPlaza', soort: 'Rooster',
        tekst: [
          'Indoor skibaan SneeuwPlaza – openingstijden en prijzen',
          'Dag | Open | Vrij skiën (per uur)',
          'maandag t/m donderdag | 14.00–22.00 uur | € 19',
          'vrijdag | 14.00–23.00 uur | € 19',
          'zaterdag en zondag | 9.00–22.00 uur | € 24',
          'Kinderen tot en met 11 jaar krijgen € 5 korting per uur.',
          'Huur van ski\'s, schoenen en helm: € 8 per keer.'
        ],
        vragen: [
          { vaardigheid: 'Schema lezen', vraag: 'Op welke dag kun je het laatst op de avond nog skiën?', opties: ['Zaterdag', 'Maandag', 'Vrijdag', 'Zondag'], goed: 2, uitleg: 'Vergelijk de sluitingstijden in de kolom "Open". Bijna elke dag sluit de baan om 22.00 uur, maar op vrijdag pas om 23.00 uur.' },
          { vaardigheid: 'Prijslijst lezen', vraag: 'Lotte (10) gaat op zondag twee uur skiën en huurt alles. Hoeveel betaalt ze?', opties: ['€ 56', '€ 38', '€ 51', '€ 46'], goed: 3, uitleg: 'Werk in stappen. Op zondag kost een uur € 24. Lotte is 10, dus ze krijgt € 5 korting per uur: € 19 per uur. Twee uur: 2 × € 19 = € 38. Daar komt de huur bij: € 38 + € 8 = € 46. Bij € 38 ben je de huur vergeten; bij € 56 de korting.' }
        ]
      },
      {
        titel: 'Bericht in de klassenapp', soort: 'Bericht',
        tekst: [
          'Juf Anouk: Goedemorgen allemaal! Vanochtend zag ik de mooiste sneeuwvlokjes op mijn jas.',
          'Wie neemt morgen een vergrootglas mee? Dan gaan we in de pauze sneeuwvlokken bekijken.',
          'Neem ook zwarte handschoenen mee: daarop zie je de vlokjes het best.',
          'Let op: dit doen we alleen als het morgen nog sneeuwt!'
        ],
        vragen: [
          { vaardigheid: 'Informatie zoeken', vraag: 'Waarom moeten de kinderen zwarte handschoenen meenemen?', opties: ['Omdat zwarte handschoenen warmer zijn', 'Omdat je de sneeuwvlokjes daarop het best ziet', 'Omdat dat bij de schoolkleding hoort', 'Omdat witte handschoenen snel vies worden'], goed: 1, uitleg: 'De reden staat in dezelfde zin, na de dubbele punt: "daarop zie je de vlokjes het best." Een dubbele punt kondigt vaak een uitleg aan.' },
          { vaardigheid: 'Conclusie', vraag: 'Wanneer gaat het bekijken van sneeuwvlokken niet door?', opties: ['Als het morgen niet meer sneeuwt', 'Als niet iedereen een vergrootglas meeneemt', 'Als de juf haar jas vergeet', 'Als het in de pauze te koud is'], goed: 0, uitleg: 'Kijk naar de laatste regel: "dit doen we alleen als het morgen nog sneeuwt!" Sneeuwt het niet, dan zijn er geen vlokken om te bekijken. Over de andere dingen zegt de juf niets.' }
        ]
      }
    ]
  },
  // Dag 95: De auditie
  {
    hardop: {
      titel: 'De auditie', soort: 'Verhalend', emoji: '🎭',
      alineas: [
        'Achter het toneelgordijn rook het naar stof en oude verf. Ilse stond met het tekstblaadje in haar hand en las de zinnen voor de honderdste keer. Ze kende ze allang uit haar hoofd. Toch bleef ze lezen, alsof de woorden anders zouden wegvliegen. Over vijf minuten was het haar beurt. Ze wilde dolgraag de hoofdrol in de eindmusical van groep 8: de stoere piratenkapitein Roodbaard.',
        'Voor haar was Daphne aan de beurt. Daphne zat op zangles en had vorig jaar al in een echte voorstelling gestaan. Haar stem vulde moeiteloos de hele aula. Ilse voelde haar moed als een ballon leeglopen. Wat had zij eigenlijk te zoeken naast iemand als Daphne?',
        '"Ilse?" riep juf Sandra. Ilse stapte het podium op. De lampen waren zo fel dat ze de stoelen nauwelijks zag. Ze opende haar mond en er kwam een piepend geluidje uit. Iemand achterin giechelde. Ilse kreeg het gloeiend heet. Even dacht ze erover om gewoon weg te lopen.',
        'Toen dacht ze aan wat opa altijd zei als ze samen gingen vissen: "Bijt er niks? Dan gooi je gewoon opnieuw uit." Ze haalde diep adem, zette haar handen in haar zij en brulde: "Wie durft er aan boord van mijn schip te komen?" Het bleef doodstil in de aula. Toen begon juf Sandra te klappen, en de rest van de klas klapte mee.',
        'Een week later hing de rolverdeling op het prikbord. Daphne werd de zingende zeemeermin. Achter de naam Roodbaard stond, in dikke letters: Ilse.'
      ],
      vragen: [
        { vaardigheid: 'Personage', vraag: 'Waarom blijft Ilse haar tekst lezen, terwijl ze die al uit haar hoofd kent?', opties: ['Omdat ze de tekst eigenlijk nog niet goed kent', 'Omdat ze zenuwachtig is en bang is dat ze de woorden vergeet', 'Omdat juf Sandra heeft gezegd dat dat moet', 'Omdat ze het tekstblaadje mooi vindt'], goed: 1, uitleg: 'De tekst zegt dat ze de zinnen "allang uit haar hoofd" kent, dus het eerste antwoord klopt niet. Ze leest door "alsof de woorden anders zouden wegvliegen": ze is bang ze kwijt te raken. Dat doe je als je zenuwachtig bent.' },
        { vaardigheid: 'Beeldspraak', vraag: '"Ilse voelde haar moed als een ballon leeglopen." Wat bedoelt de schrijver?', opties: ['Ilse wordt steeds bozer op Daphne', 'Ilse krijgt het benauwd in de aula', 'Ilse verliest steeds meer zelfvertrouwen', 'Ilse moet lachen om de stem van Daphne'], goed: 2, uitleg: 'Een ballon die leegloopt, wordt steeds kleiner en slapper. Zo gaat het met Ilses moed als ze Daphne zo mooi hoort zingen. De zin erna bevestigt dat: "Wat had zij eigenlijk te zoeken naast iemand als Daphne?"' },
        { vaardigheid: 'Woordbetekenis', vraag: '"Haar stem vulde moeiteloos de hele aula." Wat betekent "moeiteloos"?', opties: ['zonder dat het haar moeite kostte', 'heel zachtjes', 'met heel veel moeite', 'een beetje vals'], goed: 0, uitleg: 'Kijk naar de delen van het woord: moeite + loos. "Loos" betekent zonder, zoals in "werkloos" of "draadloos". Moeiteloos is dus: zonder moeite. Dat past bij Daphne, die al op zangles zit.' },
        { vaardigheid: 'Verband', vraag: 'Waarom denkt Ilse op het podium aan de woorden van opa?', opties: ['Omdat ze na de auditie met opa gaat vissen', 'Omdat opa in de zaal zit te kijken', 'Omdat de musical over vissers gaat', 'Omdat zijn woorden betekenen dat je het opnieuw probeert als het eerst mislukt, en dat is precies wat zij moet doen'], goed: 3, uitleg: 'Opa\'s woorden gaan over vissen, maar Ilse past ze toe op haar eigen situatie. Haar eerste poging mislukt (een piepend geluidje), en daarom "gooit ze opnieuw uit": ze haalt adem en probeert het nog een keer, nu met een brul.' },
        { vaardigheid: 'Tussen de regels', vraag: 'Waarom bleef het eerst "doodstil" in de aula na Ilses brul?', opties: ['Omdat niemand Ilse kon verstaan', 'Omdat iedereen verbaasd was dat Ilse ineens zo krachtig speelde', 'Omdat de lampen uitgingen', 'Omdat juf Sandra boos was over het lawaai'], goed: 1, uitleg: 'Dit moet je afleiden. Net daarvoor piepte Ilse nog en giechelde er iemand. Nu brult ze ineens als een echte piratenkapitein. Even weet niemand wat te zeggen van verbazing, en direct daarna begint iedereen te klappen. Boos was de juf dus zeker niet.' },
        { vaardigheid: 'Boodschap', vraag: 'Welke boodschap past het best bij dit verhaal?', opties: ['Als iets eerst mislukt, kun je het opnieuw proberen en het toch laten lukken.', 'Wie op zangles zit, krijgt altijd de hoofdrol.', 'Je moet nooit meedoen aan een auditie als je zenuwachtig bent.', 'Opa\'s weten alles van toneelspelen.'], goed: 0, uitleg: 'De boodschap is de les die je uit het hele verhaal haalt. Ilse begint slecht, maar probeert het opnieuw en krijgt de hoofdrol. Daphne zit wel op zangles, maar krijgt een andere rol, dus het tweede antwoord klopt niet.' }
      ]
    },
    kort: [
      {
        titel: 'Rolverdeling eindmusical', soort: 'Tabel',
        tekst: [
          'Eindmusical groep 8: "De schat van Roodbaard"',
          'Rol | Speler | Zingt een lied?',
          'Kapitein Roodbaard | Ilse | ja, 2 liedjes',
          'Zeemeermin Marina | Daphne | ja, 3 liedjes',
          'Stuurman Bram | Youssef | nee',
          'Papegaai Kakel | Tess | ja, 1 liedje',
          'Verteller | Jayden | nee',
          'Eerste repetitie: maandag 25 januari. Neem je tekstboekje mee!'
        ],
        vragen: [
          { vaardigheid: 'Schema lezen', vraag: 'Wie zingt de meeste liedjes?', opties: ['Ilse', 'Tess', 'Daphne', 'Youssef'], goed: 2, uitleg: 'Kijk in de laatste kolom en zoek het hoogste aantal: 3 liedjes. Dat staat in de rij van zeemeermin Marina, en die rol speelt Daphne. Ilse heeft de hoofdrol, maar zingt er twee.' },
          { vaardigheid: 'Informatie zoeken', vraag: 'Hoeveel spelers in deze lijst zingen geen lied?', opties: ['Eén', 'Twee', 'Drie', 'Vier'], goed: 1, uitleg: 'Tel in de laatste kolom hoe vaak er "nee" staat: bij Youssef (stuurman Bram) en bij Jayden (verteller). Dat zijn er twee.' }
        ]
      },
      {
        titel: 'Repetitierooster', soort: 'Rooster',
        tekst: [
          'Repetities eindmusical – wie moet wanneer komen?',
          'Dag | Tijd | Wie',
          'maandag | 15.15–16.15 uur | alle spelers',
          'dinsdag | 15.15–16.00 uur | alleen spelers die zingen',
          'donderdag | 15.15–16.15 uur | alleen spelers zonder liedje',
          'Kun je niet komen? Meld het vóór 12.00 uur bij juf Sandra.'
        ],
        vragen: [
          { vaardigheid: 'Rooster lezen', vraag: 'Hoe lang duurt de repetitie op dinsdag?', opties: ['30 minuten', 'Een uur', 'Een kwartier', '45 minuten'], goed: 3, uitleg: 'Op dinsdag is de repetitie van 15.15 tot 16.00 uur. Van 15.15 tot 16.00 uur is drie kwartier, dus 45 minuten. Pas op: maandag en donderdag duren wel een uur.' },
          { vaardigheid: 'Teksten vergelijken', vraag: 'Op welke dagen moet Youssef naar de repetitie?', opties: ['Maandag en dinsdag', 'Alleen maandag', 'Maandag en donderdag', 'Alle drie de dagen'], goed: 2, uitleg: 'Hier heb je beide teksten nodig. In de rolverdeling zie je dat Youssef geen lied zingt. In het rooster staat: maandag komen alle spelers, donderdag de spelers zonder liedje. Youssef moet dus op maandag en donderdag komen. Dinsdag is alleen voor spelers die zingen.' }
        ]
      }
    ]
  }
];
MOCHI_LEZEN.push(...MOCHI_LEZEN_DEEL3);
