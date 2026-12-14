/*
 * Mochi's Stripverhaal — de verhaaltjes.
 * Elk verhaal heeft precies 4 panelen, in de goede volgorde (het spel husselt ze).
 * Twee panelen per verhaal hebben een gat (___) waar een signaalwoord hoort.
 * gat.goed is het juiste woord, gat.fout zijn twee foute keuzes en gat.uitleg
 * vertelt in kindertaal welk verband het is en waarom het past.
 */
const MOCHI_STRIPS = [
  {
    titel: 'Mochi bakt een taart',
    panelen: [
      { beeld: '🐼📖', tekst: 'Mochi zocht in een oud kookboek een recept voor bamboetaart.' },
      { beeld: '🥚🥣', tekst: 'Eerst klopte hij de eieren met de suiker tot een luchtig mengsel.' },
      { beeld: '🔥⏰', tekst: 'Hij vergat de wekker te zetten, ___ werd de taart aan de randen zwart.',
        gat: { goed: 'daardoor', fout: ['maar', 'bovendien'], uitleg: 'Het zwart worden is het gevolg van het vergeten. Daardoor geeft een gevolg aan.' } },
      { beeld: '😋🍰', tekst: 'Hij sneed de zwarte randjes eraf. ___ smaakte de taart heerlijk.',
        gat: { goed: 'Toch', fout: ['Daarom', 'Bijvoorbeeld'], uitleg: 'Je verwacht dat een zwarte taart niet lekker is, maar het is wél lekker: een tegenstelling, dus toch.' } }
    ]
  },
  {
    titel: 'De sneeuwdag',
    panelen: [
      { beeld: '🐼❄️', tekst: 'Op maandagochtend keek Mochi uit het raam en zag dat het de hele nacht hard had gesneeuwd.' },
      { beeld: '🚌🚫', tekst: 'De schoolbus kon die dag niet rijden, ___ de wegen spiegelglad en vol sneeuw lagen.',
        gat: { goed: 'omdat', fout: ['zodat', 'tenzij'], uitleg: 'De gladde wegen zijn de reden dat de bus niet rijdt. Omdat geeft een reden of oorzaak aan.' } },
      { beeld: '⛄🧣', tekst: 'Daarom bleef Mochi thuis en bouwde hij met zijn buurmeisje Noor een enorme sneeuwpop in de tuin.' },
      { beeld: '☕🔥', tekst: '___ de sneeuwpop eindelijk klaar was, warmden ze hun koude handen op met warme chocolademelk.',
        gat: { goed: 'Nadat', fout: ['Hoewel', 'Tenzij'], uitleg: 'Eerst is de sneeuwpop klaar en pas daarna drinken ze chocolademelk. Nadat geeft de volgorde in de tijd aan.' } }
    ]
  },
  {
    titel: 'Waar is de gymtas?',
    panelen: [
      { beeld: '🐼🎒', tekst: 'Op woensdagochtend merkte Mochi bij de gymzaal dat zijn gymtas niet in zijn rugzak zat.' },
      { beeld: '🔍🏫', tekst: 'Eerst zocht hij overal in de klas, ___ daar lag de tas ook niet.',
        gat: { goed: 'maar', fout: ['want', 'dus'], uitleg: 'Hij hoopt de tas te vinden, maar hij vindt hem niet. Dat is een tegenstelling, dus maar.' } },
      { beeld: '📞🧥', tekst: 'Daarna belde hij zijn moeder, en zij vond de tas meteen naast de kapstok in de gang.' },
      { beeld: '🚲😅', tekst: 'Ze bracht de tas snel op de fiets naar school, ___ Mochi nog op tijd mee kon gymmen.',
        gat: { goed: 'zodat', fout: ['hoewel', 'voordat'], uitleg: 'Omdat moeder de tas brengt, kan Mochi meedoen. Dat is het gevolg, en zodat geeft een gevolg aan.' } }
    ]
  },
  {
    titel: 'De rijdende robot',
    panelen: [
      { beeld: '🐼🤖', tekst: 'Voor de techniekweek besloot Mochi samen met Ravi een robot te bouwen die zelf kon rijden.' },
      { beeld: '📦🔧', tekst: 'Ze verzamelden eerst allerlei spullen, ___ oude wieltjes, een kapotte ventilator en een doos vol draadjes.',
        gat: { goed: 'zoals', fout: ['omdat', 'tenzij'], uitleg: 'Na zoals komen voorbeelden van de spullen die ze verzamelden. Zoals geeft een voorbeeld aan.' } },
      { beeld: '🔋🌀', tekst: 'Toen ze de robot voor het eerst aanzetten, reed hij niet vooruit maar alleen in rondjes.' },
      { beeld: '🏆🎉', tekst: 'Ravi draaide twee draadjes om. ___ reed de robot bij de presentatie keurig rechtdoor.',
        gat: { goed: 'Daardoor', fout: ['Hoewel', 'Bijvoorbeeld'], uitleg: 'Het omdraaien van de draadjes zorgt ervoor dat de robot goed rijdt. Daardoor geeft dat gevolg aan.' } }
    ]
  },
  {
    titel: 'Kapitein Mochi',
    panelen: [
      { beeld: '🐼🎭', tekst: 'De juf vertelde dat groep 8 aan het eind van het jaar een toneelstuk over piraten ging opvoeren.' },
      { beeld: '📜😰', tekst: 'Mochi kreeg de rol van de kapitein, ___ hij moest wel drie bladzijden tekst uit zijn hoofd leren.',
        gat: { goed: 'maar', fout: ['omdat', 'zodat'], uitleg: 'De hoofdrol is leuk, maar al die tekst leren is lastig. Dat is een tegenstelling, dus maar.' } },
      { beeld: '🏠🗣️', tekst: 'Elke avond oefende hij zijn tekst hardop, ___ zijn zusje deed alsof ze de bemanning was.',
        gat: { goed: 'terwijl', fout: ['tenzij', 'zodat'], uitleg: 'Het oefenen en het meespelen van zijn zusje gebeuren op hetzelfde moment. Terwijl is een tijdwoord.' } },
      { beeld: '👏🏴‍☠️', tekst: 'Op de avond van de voorstelling wist Mochi elk woord, en na afloop klapte de hele zaal.' }
    ]
  },
  {
    titel: 'Naar het natuurmuseum',
    panelen: [
      { beeld: '🐼🚌', tekst: 'Op vrijdag stapte de hele klas in de bus voor een uitje naar het natuurmuseum in de stad.' },
      { beeld: '🦖🦴', tekst: 'In de eerste zaal stond een enorm dinosaurusskelet, en ___ lagen er tanden zo groot als bananen.',
        gat: { goed: 'bovendien', fout: ['daarom', 'tenzij'], uitleg: 'Er komt nog iets bij wat ze zagen. Bovendien is een opsomming: het voegt iets toe.' } },
      { beeld: '🔬🦋', tekst: 'Daarna mochten ze in het museumlab zelf een vlinder onder een microscoop bekijken.' },
      { beeld: '🛍️💌', tekst: '___ ze weer in de bus naar huis stapten, kocht Mochi in de museumwinkel nog een kaart met een dino.',
        gat: { goed: 'Voordat', fout: ['Omdat', 'Tenzij'], uitleg: 'Eerst koopt Mochi de kaart, en pas later stappen ze in de bus. Voordat geeft de volgorde in de tijd aan.' } }
    ]
  },
  {
    titel: 'Een nat kampeerweekend',
    panelen: [
      { beeld: '🐼⛺', tekst: 'In de zomervakantie ging Mochi met Bo en haar ouders een weekend kamperen in het bos.' },
      { beeld: '🔨🌲', tekst: 'Eerst zetten ze samen de tent op, ___ dat met al die stokken en touwtjes best lastig was.',
        gat: { goed: 'hoewel', fout: ['zodat', 'want'], uitleg: 'Het lukt ze, terwijl het lastig was. Dat is een tegenstelling, dus hoewel.' } },
      { beeld: '🌧️⛈️', tekst: 'Die nacht begon het ineens hard te regenen, en er druppelde water door een gat in het tentdoek.' },
      { beeld: '☀️🧦', tekst: 'De volgende ochtend scheen de zon weer. Ze hingen hun natte sokken aan een touw ___ ze te laten drogen.',
        gat: { goed: 'om', fout: ['want', 'als'], uitleg: 'Ze hangen de sokken op met een doel: ze moeten droog worden. Om ... te geeft een doel aan.' } }
    ]
  },
  {
    titel: 'De zware wedstrijd',
    panelen: [
      { beeld: '🐼⚽', tekst: 'Op zaterdag moest het voetbalteam van Mochi spelen tegen de sterkste ploeg van de competitie.' },
      { beeld: '🥅😬', tekst: 'In de eerste helft kregen ze al snel twee doelpunten tegen. ___ bleef de trainer rustig en vrolijk.',
        gat: { goed: 'Toch', fout: ['Daardoor', 'Bijvoorbeeld'], uitleg: 'Je verwacht dat de trainer boos wordt, maar hij blijft rustig. Dat is een tegenstelling, dus toch.' } },
      { beeld: '🗣️💡', tekst: 'In de rust gaf de trainer de tip om de bal vaker naar elkaar over te spelen.' },
      { beeld: '🎉🤝', tekst: 'In de tweede helft scoorde Yara twee keer, ___ eindigde de wedstrijd nog in een gelijkspel.',
        gat: { goed: 'dus', fout: ['want', 'hoewel'], uitleg: 'Door de twee doelpunten van Yara wordt het gelijk. Dat is het gevolg, en dus geeft een gevolg aan.' } }
    ]
  },
  {
    titel: 'De bruisende vulkaan',
    panelen: [
      { beeld: '🐼🧪', tekst: 'Voor de wetenschapsles wilde Mochi laten zien hoe een vulkaan uitbarst, met spullen uit de keuken.' },
      { beeld: '🍶🏔️', tekst: 'Eerst bouwde hij van klei een hoge berg om een leeg flesje heen.' },
      { beeld: '🥄🫧', tekst: 'Daarna deed hij bakpoeder in het flesje. ___ hij er azijn bij goot, begon het meteen te bruisen.',
        gat: { goed: 'Toen', fout: ['Tenzij', 'Hoewel'], uitleg: 'Op het moment dat hij de azijn erbij doet, begint het te bruisen. Toen is een tijdwoord.' } },
      { beeld: '🌋🧽', tekst: 'Het schuim stroomde over de berg op het tafelkleed. ___ moest Mochi na afloop alles schoonmaken.',
        gat: { goed: 'Daarom', fout: ['Toch', 'Bijvoorbeeld'], uitleg: 'Het tafelkleed is vies, en dat heeft als gevolg dat Mochi moet schoonmaken. Daarom geeft een gevolg aan.' } }
    ]
  },
  {
    titel: 'Het katje onder de auto',
    panelen: [
      { beeld: '🐼🐱', tekst: 'Op een koude avond hoorde Mochi zacht gemiauw onder de auto van de buren.' },
      { beeld: '🐟🥣', tekst: 'Hij zette een schoteltje met wat vis neer, ___ het katje durfde eerst niet dichterbij te komen.',
        gat: { goed: 'maar', fout: ['omdat', 'zodat'], uitleg: 'Mochi lokt het katje, maar het katje komt niet. Dat is een tegenstelling, dus maar.' } },
      { beeld: '🏷️🔍', tekst: '___ het katje eindelijk van de vis at, zag Mochi een penning met een telefoonnummer aan de halsband.',
        gat: { goed: 'Terwijl', fout: ['Tenzij', 'Zodat'], uitleg: 'Het eten en het zien van de penning gebeuren tegelijk. Terwijl is een tijdwoord.' } },
      { beeld: '📞❤️', tekst: 'Hij belde het nummer, en een uur later haalde een blij meisje haar kat weer op.' }
    ]
  },
  {
    titel: 'Schaatsen op de sloot',
    panelen: [
      { beeld: '🐼❄️', tekst: 'Na een week strenge vorst hoorde Mochi dat de sloot achter school helemaal bevroren was.' },
      { beeld: '⛸️🧊', tekst: 'Zijn vader zei dat hij alleen mocht schaatsen ___ het ijs minstens tien centimeter dik was.',
        gat: { goed: 'als', fout: ['want', 'zodat'], uitleg: 'Mochi mag alleen schaatsen onder één voorwaarde: het ijs moet dik genoeg zijn. Als geeft een voorwaarde aan.' } },
      { beeld: '📏✅', tekst: 'De volgende ochtend mat zijn vader het ijs met een duimstok, en het was gelukkig dik genoeg.' },
      { beeld: '🤸💥', tekst: 'Mochi viel die middag wel tien keer, ___ hij nog nooit eerder op schaatsen had gestaan.',
        gat: { goed: 'omdat', fout: ['zodat', 'tenzij'], uitleg: 'Hij valt vaak, en de reden is dat hij nog nooit geschaatst had. Omdat geeft een reden aan.' } }
    ]
  },
  {
    titel: 'De spreekbeurt over de octopus',
    panelen: [
      { beeld: '🐼📚', tekst: 'De meester vertelde dat iedereen over een maand een spreekbeurt moest houden over een dier.' },
      { beeld: '🐙📖', tekst: 'Mochi koos de octopus en leende boeken in de bibliotheek ___ zoveel mogelijk over dit dier te weten te komen.',
        gat: { goed: 'om', fout: ['als', 'dus'], uitleg: 'Hij leent boeken met een doel: hij wil veel te weten komen. Om ... te geeft een doel aan.' } },
      { beeld: '🧠✨', tekst: 'Hij ontdekte allerlei bijzondere dingen, ___ dat een octopus drie harten en blauw bloed heeft.',
        gat: { goed: 'bijvoorbeeld', fout: ['tenzij', 'daardoor'], uitleg: 'De drie harten en het blauwe bloed zijn voorbeelden van bijzondere dingen. Bijvoorbeeld geeft een voorbeeld aan.' } },
      { beeld: '🎤👏', tekst: 'Toen hij eindelijk voor de klas stond, was hij eerst zenuwachtig, maar aan het eind kreeg hij een 9.' }
    ]
  },
  {
    titel: 'Pannenkoeken op zondag',
    panelen: [
      { beeld: '🐼🥞', tekst: 'Op zondagochtend wilde Mochi zijn ouders verrassen met een stapel zelfgebakken pannenkoeken.' },
      { beeld: '🥚🥛', tekst: 'Eerst mengde hij bloem, melk en eieren tot een glad beslag zonder klontjes.' },
      { beeld: '🍳💧', tekst: 'Daarna warmde hij de pan op. Volgens oma is die pas heet genoeg ___ een druppel water erin gaat sissen.',
        gat: { goed: 'als', fout: ['want', 'hoewel'], uitleg: 'De pan is pas klaar onder één voorwaarde: het water moet sissen. Als geeft hier een voorwaarde aan.' } },
      { beeld: '🛏️😋', tekst: '___ de hele stapel klaar was, bracht hij alles op een dienblad naar de slaapkamer van zijn ouders.',
        gat: { goed: 'Toen', fout: ['Want', 'Tenzij'], uitleg: 'Op het moment dat de stapel af is, brengt hij hem weg. Toen is een tijdwoord.' } }
    ]
  },
  {
    titel: 'Een lekke band',
    panelen: [
      { beeld: '🐼🚲', tekst: 'Op weg naar school reed Mochi over een stuk glas, en meteen voelde hij zijn achterband leeglopen.' },
      { beeld: '🚶⏰', tekst: 'Hij kwam te laat in de klas, ___ hij het laatste stuk met de fiets aan de hand moest lopen.',
        gat: { goed: 'doordat', fout: ['zodat', 'hoewel'], uitleg: 'Het lopen is de oorzaak van het te laat komen. Doordat geeft een oorzaak aan.' } },
      { beeld: '🔧🪣', tekst: 'Na school liet Sem hem zien hoe je een band plakt: eerst zoek je het gaatje in een emmer water.' },
      { beeld: '🩹😎', tekst: 'Ze plakten het gaatje en pompten de band op. Nu kan Mochi het zelf, en ___ weet hij hoe je een ketting omlegt.',
        gat: { goed: 'bovendien', fout: ['tenzij', 'toch'], uitleg: 'Mochi kan nu twee dingen: een band plakken en een ketting omleggen. Bovendien is een opsomming: het voegt iets toe.' } }
    ]
  },
  {
    titel: 'Een cadeau voor Lieke',
    panelen: [
      { beeld: '🐼🎂', tekst: 'Volgende week werd Lieke elf jaar, en Mochi wilde haar een cadeau geven dat hij zelf had gemaakt.' },
      { beeld: '📸🗂️', tekst: 'Hij verzamelde foto\'s van hun leukste momenten samen, ___ het schoolreisje en de logeerpartij bij oma.',
        gat: { goed: 'zoals', fout: ['zodat', 'want'], uitleg: 'Het schoolreisje en de logeerpartij zijn voorbeelden van leuke momenten. Zoals geeft een voorbeeld aan.' } },
      { beeld: '✂️📒', tekst: 'Daarna plakte hij alle foto\'s in een schrift ___ er een echt fotoboek van te maken.',
        gat: { goed: 'om', fout: ['als', 'omdat'], uitleg: 'Hij plakt de foto\'s in met een doel: er moet een fotoboek van komen. Om ... te geeft een doel aan.' } },
      { beeld: '🎁😂', tekst: 'Op haar verjaardag pakte Lieke het fotoboek uit, en ze moest zo lachen dat ze er tranen van in haar ogen kreeg.' }
    ]
  },
  {
    titel: 'Yara en het zwemdiploma',
    panelen: [
      { beeld: '🏊😟', tekst: 'Yara wilde graag haar zwemdiploma C halen, maar ze vond onder water zwemmen nog heel eng.' },
      { beeld: '🐼🥽', tekst: 'Mochi zei dat ze vanzelf minder bang zou worden, ___ ze elke week een beetje zou oefenen.',
        gat: { goed: 'mits', fout: ['want', 'zodat'], uitleg: 'Ze wordt minder bang, maar alleen onder één voorwaarde: ze moet oefenen. Mits geeft een voorwaarde aan.' } },
      { beeld: '🗓️🤿', tekst: 'Vanaf toen gingen ze elke zaterdag samen zwemmen, en Yara durfde steeds langer onder water te blijven.' },
      { beeld: '🏅🎉', tekst: 'Na zes weken deed ze examen. Ze zwom door het gat onder water en kreeg ___ nog een compliment van de badmeester.',
        gat: { goed: 'ook', fout: ['want', 'tenzij'], uitleg: 'Ze haalt haar diploma en krijgt er nog een compliment bij. Ook is een opsomming: het voegt iets toe.' } }
    ]
  },
  {
    titel: 'De schoolmoestuin',
    panelen: [
      { beeld: '🐼🌱', tekst: 'In het voorjaar kreeg elke leerling van groep 8 een klein vakje in de schoolmoestuin.' },
      { beeld: '🥕💦', tekst: 'Mochi zaaide wortels en gaf ze elke dag water, ___ de zaadjes snel zouden opkomen.',
        gat: { goed: 'zodat', fout: ['hoewel', 'tenzij'], uitleg: 'Hij geeft water met een doel: de zaadjes moeten snel groeien. Zodat geeft hier een doel aan.' } },
      { beeld: '🐌🕳️', tekst: 'Na een paar weken zaten er ineens gaten in de blaadjes, ___ er \'s nachts slakken van smulden.',
        gat: { goed: 'omdat', fout: ['zodat', 'mits'], uitleg: 'De slakken zijn de reden voor de gaten in de blaadjes. Omdat geeft een reden of oorzaak aan.' } },
      { beeld: '🥚🧺', tekst: 'Mochi legde eierschalen rond de plantjes tegen de slakken, en aan het eind van de zomer oogstte hij toch nog tien wortels.' }
    ]
  },
  {
    titel: 'Het interview',
    panelen: [
      { beeld: '🐼📰', tekst: 'Noor en Mochi mochten voor de schoolkrant een interview houden met de nieuwe conciërge.' },
      { beeld: '📝❓', tekst: 'Eerst bedachten ze samen vragen, ___ hoe lang hij al op scholen werkte en wat zijn hobby\'s waren.',
        gat: { goed: 'bijvoorbeeld', fout: ['tenzij', 'toch'], uitleg: 'Na bijvoorbeeld komen twee van de vragen die ze bedachten. Bijvoorbeeld geeft een voorbeeld aan.' } },
      { beeld: '🎙️🚢', tekst: 'Tijdens het gesprek vertelde de conciërge dat hij vroeger kok op een schip was. ___ bleek hij drie talen te spreken.',
        gat: { goed: 'Bovendien', fout: ['Toch', 'Tenzij'], uitleg: 'Er komt nog een verrassend feit bij. Bovendien is een opsomming: het voegt iets toe.' } },
      { beeld: '🗞️😃', tekst: 'Een week later stond het interview op de voorpagina, en de conciërge hing het trots op in zijn kamertje.' }
    ]
  },
  {
    titel: 'Vallende sterren',
    panelen: [
      { beeld: '🐼🔭', tekst: 'Mochi had gelezen dat er op donderdagnacht heel veel vallende sterren te zien zouden zijn.' },
      { beeld: '☁️🤞', tekst: 'Zijn moeder zei dat ze naar het veld achter het dorp zouden gaan, ___ het die avond bewolkt zou zijn.',
        gat: { goed: 'tenzij', fout: ['omdat', 'zodat'], uitleg: 'Ze gaan, behalve als het bewolkt is. Tenzij geeft een voorwaarde aan: alleen als dat niet gebeurt.' } },
      { beeld: '🌌🛏️', tekst: 'Gelukkig bleef de lucht helder, dus om elf uur lagen ze met dekens in het gras naar boven te kijken.' },
      { beeld: '🌠😴', tekst: 'Mochi telde zeventien vallende sterren ___ hij uiteindelijk onder zijn warme deken in slaap viel.',
        gat: { goed: 'voordat', fout: ['omdat', 'tenzij'], uitleg: 'Eerst telt hij de sterren, en daarna valt hij in slaap. Voordat geeft de volgorde in de tijd aan.' } }
    ]
  },
  {
    titel: 'Een huisje voor de vogels',
    panelen: [
      { beeld: '🐼🪵', tekst: 'Op een regenachtige zaterdag besloot Mochi samen met zijn opa een vogelhuisje te timmeren.' },
      { beeld: '🪚🕳️', tekst: 'Eerst boorden ze een rond gat in de voorkant van het huisje, ___ de vogels naar binnen konden.',
        gat: { goed: 'zodat', fout: ['hoewel', 'nadat'], uitleg: 'Het gat wordt gemaakt met een doel: de vogels moeten erin kunnen. Zodat geeft hier een doel aan.' } },
      { beeld: '🔨🎨', tekst: 'Daarna timmerden ze alles in elkaar, verfde Mochi het dak groen en hingen ze het huisje hoog in de boom.' },
      { beeld: '🐦🏠', tekst: 'Twee weken later woonde er een koolmeesje in, ___ het huisje hing veilig buiten het bereik van katten.',
        gat: { goed: 'want', fout: ['tenzij', 'dus'], uitleg: 'Het koolmeesje kiest het huisje, en de reden is dat het veilig hangt. Want geeft een reden aan.' } }
    ]
  },
  {
    titel: 'Een surprise voor Daan',
    panelen: [
      { beeld: '🐼📝', tekst: 'Bij het lootjes trekken op school kreeg Mochi het briefje met de naam van Daan erop.' },
      { beeld: '🚀📦', tekst: 'Daan is gek op ruimtevaart, dus Mochi besloot een raket te maken van karton en lege rolletjes.' },
      { beeld: '✍️📜', tekst: 'Daarna schreef hij er een gedicht bij: Daan mocht de raket pas openen ___ hij het gedicht had voorgelezen.',
        gat: { goed: 'als', fout: ['want', 'hoewel'], uitleg: 'Daan mag de raket openen onder één voorwaarde: eerst het gedicht voorlezen. Als geeft een voorwaarde aan.' } },
      { beeld: '🎉🪐', tekst: 'Op het feest opende Daan de raket. Er zat een boekje over planeten in, en ___ een zakje snoep.',
        gat: { goed: 'ook', fout: ['want', 'toch'], uitleg: 'Er zat niet alleen een boekje in, er komt nog iets bij. Ook is een opsomming.' } }
    ]
  },
  {
    titel: 'De escaperoom in het kasteel',
    panelen: [
      { beeld: '🐼🏰', tekst: 'Voor het eindfeest van groep 8 ging de klas naar een escaperoom in een oud kasteel.' },
      { beeld: '🗝️🚪', tekst: 'In de eerste kamer moesten ze een geheime code vinden ___ de zware houten deur open te krijgen.',
        gat: { goed: 'om', fout: ['want', 'tenzij'], uitleg: 'Ze zoeken de code met een doel: de deur moet open. Om ... te geeft een doel aan.' } },
      { beeld: '🖼️🔢', tekst: 'Bo ontdekte dat op elk schilderij in de kamer een cijfer verstopt zat, ___ een 3 op de mantel van de koning.',
        gat: { goed: 'zoals', fout: ['omdat', 'toch'], uitleg: 'De 3 op de mantel is een voorbeeld van zo\'n verstopt cijfer. Zoals geeft een voorbeeld aan.' } },
      { beeld: '🔓🏆', tekst: 'Na een uur puzzelen ging eindelijk de laatste deur open, en ze bleken de snelste klas van het jaar.' }
    ]
  },
  {
    titel: 'Een week met Pip',
    panelen: [
      { beeld: '🐼🐶', tekst: 'De buren gingen een week op vakantie, en Mochi mocht zolang op hun hond Pip passen.' },
      { beeld: '🦮🌳', tekst: 'Elke ochtend liet hij Pip lang uit in het park, ___ een hond heeft veel beweging nodig.',
        gat: { goed: 'want', fout: ['tenzij', 'zodat'], uitleg: 'De lange wandeling heeft een reden: een hond moet veel bewegen. Want geeft een reden aan.' } },
      { beeld: '🐿️🏃', tekst: 'Op woensdag zag Pip een eekhoorn en rukte zich los, ___ Mochi een halfuur door het park moest rennen.',
        gat: { goed: 'zodat', fout: ['hoewel', 'tenzij'], uitleg: 'Omdat Pip wegrent, moet Mochi hem achterna. Dat is het gevolg, en zodat geeft een gevolg aan.' } },
      { beeld: '🏡🦴', tekst: 'Toen de buren terugkwamen, kreeg Mochi een groot bedankje en Pip een nieuw kauwbot.' }
    ]
  },
  {
    titel: 'De sponsorloop',
    panelen: [
      { beeld: '🐼👟', tekst: 'De school organiseerde een sponsorloop om geld op te halen voor een nieuw klimrek op het plein.' },
      { beeld: '📋💶', tekst: 'Mochi vroeg zijn familie om sponsorgeld. Oma beloofde twee euro per rondje, ___ hij minstens tien rondjes zou lopen.',
        gat: { goed: 'mits', fout: ['want', 'hoewel'], uitleg: 'Oma geeft het geld onder één voorwaarde: hij moet tien rondjes halen. Mits geeft een voorwaarde aan.' } },
      { beeld: '🏃💨', tekst: 'Op de dag van de loop rende Mochi vijftien rondjes. Hij was erg moe, ___ hij had ook veel plezier.',
        gat: { goed: 'maar', fout: ['omdat', 'dus'], uitleg: 'Moe zijn is niet fijn, plezier hebben wel. Dat is een tegenstelling, dus maar.' } },
      { beeld: '💰🛝', tekst: 'Na afloop telden de juffen al het geld, en het nieuwe klimrek kon eindelijk besteld worden.' }
    ]
  },
  {
    titel: 'De kaart op zolder',
    panelen: [
      { beeld: '🐼📦', tekst: 'Tijdens de kerstvakantie ruimde Mochi samen met zijn opa de stoffige zolder op.' },
      { beeld: '🗺️🔑', tekst: 'In een oude kist vonden ze een kaart van het dorp, en ___ lag er een roestig sleuteltje bij.',
        gat: { goed: 'bovendien', fout: ['daarom', 'tenzij'], uitleg: 'Naast de kaart vinden ze nog iets. Bovendien is een opsomming: het voegt iets toe.' } },
      { beeld: '❌🌳', tekst: 'Op de kaart stond een kruisje bij de oude eik. ___ trokken ze de volgende dag hun laarzen aan om te gaan kijken.',
        gat: { goed: 'Daarom', fout: ['Hoewel', 'Bijvoorbeeld'], uitleg: 'Het kruisje op de kaart zorgt ervoor dat ze gaan kijken. Daarom geeft een gevolg aan.' } },
      { beeld: '⛏️🪙', tekst: 'Onder de eik groeven ze een blikken doosje op. Het sleuteltje paste precies, en erin zaten oude munten.' }
    ]
  },
  {
    titel: 'De tekenwedstrijd',
    panelen: [
      { beeld: '🐼📌', tekst: 'In de bibliotheek hing een poster: wie de mooiste wintertekening maakt, wint een boekenbon.' },
      { beeld: '🖌️❄️', tekst: 'Mochi wilde iets bijzonders tekenen, ___ een ijsbeer op een ijsschots of een slee onder het noorderlicht.',
        gat: { goed: 'bijvoorbeeld', fout: ['omdat', 'daarom'], uitleg: 'De ijsbeer en de slee zijn voorbeelden van iets bijzonders. Bijvoorbeeld geeft een voorbeeld aan.' } },
      { beeld: '🗓️✏️', tekst: 'Hij werkte er een hele week aan. De tekening mocht alleen meedoen ___ hij hem vóór vrijdag inleverde.',
        gat: { goed: 'als', fout: ['hoewel', 'want'], uitleg: 'De tekening doet mee onder één voorwaarde: op tijd inleveren. Als geeft een voorwaarde aan.' } },
      { beeld: '🏆📚', tekst: 'Bij de prijsuitreiking werd zijn naam genoemd, en Mochi kocht met de bon drie nieuwe boeken.' }
    ]
  },
  {
    titel: 'Alleen met de trein',
    panelen: [
      { beeld: '🐼🚆', tekst: 'In de kerstvakantie mocht Mochi voor het eerst helemaal alleen met de trein naar zijn oma.' },
      { beeld: '📝📱', tekst: '___ hij vertrok, schreef zijn vader het adres van oma en een telefoonnummer op een briefje.',
        gat: { goed: 'Voordat', fout: ['Hoewel', 'Zodat'], uitleg: 'Eerst schrijft vader het briefje, daarna vertrekt Mochi. Voordat geeft de volgorde in de tijd aan.' } },
      { beeld: '🌳🚧', tekst: 'Halverwege stopte de trein. ___ er een boom op het spoor lag, moest iedereen overstappen op een bus.',
        gat: { goed: 'Doordat', fout: ['Zodat', 'Tenzij'], uitleg: 'De boom op het spoor is de oorzaak van het overstappen. Doordat geeft een oorzaak aan.' } },
      { beeld: '🚌👵', tekst: 'Met een uur vertraging kwam hij eindelijk aan, en oma stond hem al op te wachten met warme chocolademelk.' }
    ]
  },
  {
    titel: 'Een zelfbedacht bordspel',
    panelen: [
      { beeld: '🐼🎲', tekst: 'Op een regenachtige woensdagmiddag verveelden Mochi en Lieke zich, dus besloten ze zelf een bordspel te bedenken.' },
      { beeld: '🗺️✏️', tekst: 'Eerst tekenden ze een speelbord met een pad door het oerwoud, en ___ maakten ze kaartjes met opdrachten.',
        gat: { goed: 'daarnaast', fout: ['tenzij', 'want'], uitleg: 'Ze maken het bord en nog iets erbij: kaartjes. Daarnaast is een opsomming: het voegt iets toe.' } },
      { beeld: '🤔😵', tekst: 'Het eerste proefpotje met het nieuwe bord ging helemaal mis, ___ de spelregels waren nog veel te ingewikkeld.',
        gat: { goed: 'want', fout: ['zodat', 'dus'], uitleg: 'Het ging mis, en de reden is dat de regels te moeilijk waren. Want geeft een reden aan.' } },
      { beeld: '😂🏆', tekst: 'Toen maakten ze de regels eenvoudiger. Daarna speelden ze de hele middag, en Lieke won vier keer.' }
    ]
  },
  {
    titel: 'De nieuwe jongen',
    panelen: [
      { beeld: '🐼👋', tekst: 'Op maandag kwam er een nieuwe jongen in de klas. Hij heette Timo en kwam uit een andere stad.' },
      { beeld: '🪑😶', tekst: 'Timo zat in de pauze alleen, want alles was nieuw voor hem, ___ de regels en de namen van de juffen.',
        gat: { goed: 'zoals', fout: ['tenzij', 'daarom'], uitleg: 'De regels en de namen zijn voorbeelden van wat nieuw is. Zoals geeft een voorbeeld aan.' } },
      { beeld: '⚽🤝', tekst: 'Daarom vroeg Mochi hem de volgende pauze mee te voetballen, ___ hij zich minder alleen zou voelen.',
        gat: { goed: 'zodat', fout: ['hoewel', 'want'], uitleg: 'Mochi vraagt Timo mee met een doel: Timo moet zich minder alleen voelen. Zodat geeft hier een doel aan.' } },
      { beeld: '😄🎒', tekst: 'Een week later liep Timo na school lachend met Mochi en de andere jongens naar huis.' }
    ]
  },
  {
    titel: 'Noor oefent voor de toets',
    panelen: [
      { beeld: '😟📅', tekst: 'In december hoorde Noor dat de grote toets in januari zou zijn, en ze werd er een beetje zenuwachtig van.' },
      { beeld: '🐼📖', tekst: 'Mochi zei dat ze elke dag een kwartiertje kon oefenen. Ze moest ___ op tijd naar bed, want een uitgerust hoofd denkt beter.',
        gat: { goed: 'ook', fout: ['tenzij', 'omdat'], uitleg: 'Mochi geeft twee tips: oefenen en op tijd slapen. Ook is een opsomming: het voegt een tip toe.' } },
      { beeld: '📈😊', tekst: 'Na een paar weken oefenen merkte Noor dat ze de vragen steeds sneller begreep.' },
      { beeld: '✏️🌟', tekst: 'Op de dag van de toets bleef ze rustig. ___ ze een vraag niet wist, ging ze gewoon door naar de volgende.',
        gat: { goed: 'Als', fout: ['Want', 'Zodat'], uitleg: 'Ze slaat een vraag alleen over onder één voorwaarde: als ze het antwoord niet weet. Als geeft een voorwaarde aan.' } }
    ]
  }
];

if (typeof module !== 'undefined') module.exports = MOCHI_STRIPS;
