/*
 * Mochi — Zinnen: leestekens en zinsbouw, vanaf dag 49 (7 december 2026).
 *
 * In plaats van de woordrij en hardop lezen (die niet op de IEP-toets komen)
 * elke dag zes vragen over taalverzorging: om en om leestekens en grammatica,
 * de laatste twee extra pittig. Vier vormen:
 *   komma   { zin (zonder komma's), komma: [na welk woord] }   tik de gaten aan
 *   tik     { vraag, zin, goed: [woordnummers] }                tik de woorden aan
 *   welke   { goed: 'zin', fout: ['zin', 'zin'] }               welke zin is goed?
 *   kies    { zin: '... ___ ...', goed, fout: [..] }            welk woord past?
 * Woordnummers tellen vanaf 0 in zin.split(' ').
 * Soorten (met een regelkaart in mochi-uitleg.js): komma, aanhalingstekens,
 * leestekens, persoonsvorm, onderwerp, voornaamwoord, vergelijken,
 * congruentie, zinsbouw.
 */
const MOCHI_ZINNEN = {
  vanaf: 48,   // dag-index 48 = maandag 7 december 2026
  dagen: [
    // Dag 49
    [
      {"soort":"komma","vorm":"komma","zin":"Toen ik thuiskwam stond de kerstboom al in de kamer.","komma":[2],"uitleg":"Twee persoonsvormen: thuiskwam en stond. Waar ze elkaar raken, komt een komma: na thuiskwam."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Mijn opa zet elk jaar een kerststal op de kast.","goed":[2],"uitleg":"De persoonsvorm is \"zet\": Zet mijn opa elk jaar een kerststal op de kast? In de verleden tijd wordt het \"zette\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Mama riep: “Wie helpt me met de kerstversiering?”","fout":["Mama riep: “wie helpt me met de kerstversiering?”","Mama riep: “Wie helpt me met de kerstversiering”?"],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt en begint wat mama roept met een hoofdletter. Het vraagteken hoort bij de vraag, dus binnen de aanhalingstekens."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn nichtjes komen met kerst, en ___ blijven twee nachtjes slapen.","goed":"zij","fout":["hun"],"uitleg":"Wie blijven er slapen? Zij: dat is het onderwerp. Als onderwerp gebruik je \"zij\" of \"ze\", nooit \"hun\"."},
      {"soort":"komma","vorm":"komma","zin":"Meester Rob onze gymleraar heeft een sneeuwballengevecht georganiseerd.","komma":[1,3],"uitleg":"Onze gymleraar is een bijstelling: het vertelt wie meester Rob is. Zo’n extra stukje zet je tussen twee komma’s.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Vanavond hangen mijn broer en ik de kerstballen in de boom.","goed":[2,3,4,5],"uitleg":"De persoonsvorm is \"hangen\". Wie hangen de kerstballen in de boom? Mijn broer en ik. \"Vanavond\" zegt wanneer; het onderwerp staat hier na de persoonsvorm.","pittig":true}
    ],
    // Dag 50
    [
      {"soort":"komma","vorm":"komma","zin":"Als het vanavond vriest kunnen we morgen misschien schaatsen.","komma":[3],"uitleg":"De zin heeft twee persoonsvormen: vriest en kunnen. Staat de bijzin vooraan, dan komt er een komma waar ze elkaar raken: na vriest."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Mijn oudere zus zet vanavond de kerstboom in de woonkamer.","goed":[0,1,2],"uitleg":"De persoonsvorm is \"zet\". Wie zet de kerstboom neer? Mijn oudere zus. Alle drie de woorden horen bij het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Juf Anouk zei: “Morgen beginnen we met de kerstversiering.”","fout":["Juf Anouk zei: “morgen beginnen we met de kerstversiering.”","Juf Anouk zei “Morgen beginnen we met de kerstversiering.”"],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt. Wat juf zegt is een eigen zin, dus die begint met een hoofdletter: “Morgen”."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn neven komen logeren, dus ik maak een bed voor ___ klaar.","goed":"hen","fout":["hun"],"uitleg":"Na een voorzetsel zoals \"voor\" gebruik je \"hen\": voor hen. \"Hun\" past hier niet."},
      {"soort":"komma","vorm":"komma","zin":"Onze buurman een echte kerstfan heeft al lampjes in zijn tuin.","komma":[1,4],"uitleg":"Een echte kerstfan is een bijstelling: het vertelt nog eens wie de buurman is. Zo’n extra stukje zet je tussen twee komma’s.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Gisteravond hing de nieuwe buurvrouw van nummer acht lichtjes in haar voortuin.","goed":[2,3,4,5,6,7],"uitleg":"De persoonsvorm is \"hing\". Wie hing er lichtjes op? De nieuwe buurvrouw van nummer acht. \"Van nummer acht\" hoort erbij: het zegt welke buurvrouw.","pittig":true}
    ],
    // Dag 51
    [
      {"soort":"komma","vorm":"komma","zin":"Ik heb sjaals mutsen en wanten uit de kast gehaald.","komma":[2],"uitleg":"Bij een opsomming komt er een komma tussen de dingen, maar niet vóór en. Dus alleen een komma na sjaals."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"De kinderen van groep 8 oefenen elke dag voor de kerstmusical.","goed":[5],"uitleg":"De persoonsvorm is \"oefenen\". Maak er een vraag van: Oefenen de kinderen elke dag? In de verleden tijd wordt het \"oefenden\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Mijn broertje vraagt of het vanavond gaat sneeuwen.","fout":["Mijn broertje vraagt of het vanavond gaat sneeuwen?","Mijn broertje vraagt, of het vanavond gaat sneeuwen?"],"uitleg":"Er zit een vraag in, maar de zin vertelt alleen dát hij iets vraagt. Zo’n verstopte vraag eindigt met een punt, en vóór of komt geen komma."},
      {"soort":"vergelijken","vorm":"kies","zin":"De kerstboom op het plein is veel hoger ___ die van vorig jaar.","goed":"dan","fout":["als"],"uitleg":"De bomen zijn niet even hoog: er is een verschil. Bij een verschil gebruik je \"dan\": hoger dan."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Als het blijft vriezen,” zei opa, “kunnen we zaterdag op de vaart schaatsen.”","fout":["“Als het blijft vriezen,” zei opa, “Kunnen we zaterdag op de vaart schaatsen.”","“Als het blijft vriezen,” zei opa. “kunnen we zaterdag op de vaart schaatsen.”"],"uitleg":"Opa zegt één zin, die in tweeën is geknipt. Na zei opa komt een komma en gaat zijn zin verder met een kleine letter: “kunnen”.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Het meisje ___ naast mij zit, heet Noor.","goed":"dat","fout":["die"],"uitleg":"Je kijkt naar het woord, niet naar de persoon. Het is \"het meisje\", een het-woord, dus \"dat\".","pittig":true}
    ],
    // Dag 52
    [
      {"soort":"komma","vorm":"komma","zin":"Noor help jij me met de kerstkaarten?","komma":[0],"uitleg":"Noor wordt aangesproken. Na de naam van wie je aanspreekt komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Morgen bakken mijn vader en ik kerstkoekjes voor de klas.","goed":[2,3,4,5],"uitleg":"De persoonsvorm is \"bakken\". Wie bakken er koekjes? Mijn vader en ik. Samen zijn ze het onderwerp, daarom staat \"bakken\" in het meervoud."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Wie wil er warme chocolademelk?” vroeg papa.","fout":["“Wie wil er warme chocolademelk?”, vroeg papa.","“Wie wil er warme chocolademelk?” Vroeg papa."],"uitleg":"Na een vraagteken komt geen komma meer. De zin gaat daarna gewoon door, dus vroeg krijgt een kleine letter."},
      {"soort":"congruentie","vorm":"kies","zin":"Het pakket met kerstkaarten ___ al bij de voordeur.","goed":"ligt","fout":["liggen"],"uitleg":"Wat ligt er bij de voordeur? Het pakket. Dat is één ding, dus enkelvoud: ligt. De kaarten zitten erin, maar zijn niet het onderwerp."},
      {"soort":"komma","vorm":"komma","zin":"“Daan doe je jas dicht” zei mama.","komma":[0,4],"uitleg":"Daan wordt aangesproken, dus na Daan een komma. Staat wie het zegt achter de aanhaling, dan komt er ook een komma na het laatste woord dat mama zegt: dicht.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Morgen gaan wij met de klas schaatsen.","fout":["Morgen wij gaan met de klas schaatsen.","Morgen wij met de klas gaan schaatsen."],"uitleg":"Begint de zin met \"morgen\", dan komt de persoonsvorm meteen daarna, nog vóór het onderwerp: Morgen gaan wij.","pittig":true}
    ],
    // Dag 53
    [
      {"soort":"komma","vorm":"komma","zin":"Toen we uit school kwamen lag er een dun laagje sneeuw.","komma":[4],"uitleg":"Twee persoonsvormen: kwamen en lag. Waar ze elkaar raken, komt een komma: na kwamen."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Mijn opa heeft een sneeuwpop van een meter hoog gemaakt.","goed":[2],"uitleg":"De persoonsvorm is \"heeft\": Heeft mijn opa een sneeuwpop gemaakt? In de verleden tijd wordt het \"had\". \"Gemaakt\" blijft hetzelfde."},
      {"soort":"leestekens","vorm":"welke","goed":"Voor de kerstmarkt hebben we drie dingen nodig: slingers, lampjes en een tafel.","fout":["Voor de kerstmarkt hebben we drie dingen nodig; slingers, lampjes en een tafel.","Voor de kerstmarkt hebben we drie dingen nodig: slingers, lampjes, en een tafel."],"uitleg":"Kondig je een opsomming aan (drie dingen), dan zet je een dubbele punt, geen puntkomma. In de opsomming zelf komt geen komma vóór en."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn zusje en ___ mogen de kerstballen ophangen.","goed":"ik","fout":["mij"],"uitleg":"Wie mogen de ballen ophangen? Mijn zusje en ik: dat is het onderwerp. Laat \"mijn zusje\" weg: ik mag ophangen, niet mij mag ophangen."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Sem vroeg: “Mag ik ook een kaars aansteken?”","fout":["Sem vroeg: “Mag ik ook een kaars aansteken”?","Sem vroeg, “mag ik ook een kaars aansteken?”"],"uitleg":"Het vraagteken hoort bij wat Sem vraagt, dus het staat binnen de aanhalingstekens. Staat wie het zegt vooraan, dan komt er een dubbele punt en een hoofdletter.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Na de kerstviering bracht de moeder van Sanne iedereen met de auto naar huis.","goed":[4,5,6,7],"uitleg":"De persoonsvorm is \"bracht\". Wie bracht iedereen naar huis? De moeder van Sanne. \"Iedereen\" wordt gebracht, dus dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 54
    [
      {"soort":"komma","vorm":"komma","zin":"Ja ik wil graag meedoen aan de kerstmusical.","komma":[0],"uitleg":"Ja is een tussenwerpsel aan het begin van de zin. Daarna komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"De lichtjes in de kerstboom knipperen in allerlei kleuren.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"knipperen\". Wat knipperen er? De lichtjes in de kerstboom. \"In de kerstboom\" zegt welke lichtjes, dus het hoort bij het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“We oefenen vandaag het kerstlied,” zei meester Bram.","fout":["“We oefenen vandaag het kerstlied,” Zei meester Bram.","“We oefenen vandaag het kerstlied.” zei meester Bram."],"uitleg":"Staat wie het zegt erachter, dan komt er een komma (geen punt) en gaat de zin verder met een kleine letter: zei."},
      {"soort":"vergelijken","vorm":"kies","zin":"Mijn tante kan net zo goed schaatsen ___ mijn oom.","goed":"als","fout":["dan"],"uitleg":"Ze schaatsen allebei even goed: geen verschil. Bij \"net zo\" of \"even\" gebruik je \"als\"."},
      {"soort":"komma","vorm":"komma","zin":"Als je klaar bent met je werk mag je knippen plakken of tekenen.","komma":[6,9],"uitleg":"Eerst de bijzin: na werk een komma, want daar raken bent en mag elkaar. Dan een opsomming: een komma na knippen, maar niet vóór of.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"De doos met oude kerstballen van mijn oma ___ al jaren op zolder.","goed":"staat","fout":["staan"],"uitleg":"Wat staat er op zolder? De doos. Dat is er één, dus enkelvoud: staat. De kerstballen en oma horen bij de doos, maar zijn niet het onderwerp.","pittig":true}
    ],
    // Dag 55
    [
      {"soort":"komma","vorm":"komma","zin":"We bakken koekjes cakejes en kerstkransjes.","komma":[2],"uitleg":"Een opsomming: een komma tussen de dingen, maar niet vóór en. Dus alleen na koekjes."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Vanmiddag maken wij een kerststukje met dennentakken.","goed":[1],"uitleg":"De persoonsvorm is \"maken\": Maken wij vanmiddag een kerststukje? In de verleden tijd wordt het \"maakten\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Het sneeuwt al de hele ochtend. De speelplaats is helemaal wit.","fout":["Het sneeuwt al de hele ochtend. de speelplaats is helemaal wit.","Het sneeuwt al de hele ochtend, De speelplaats is helemaal wit."],"uitleg":"Na een punt begint een nieuwe zin, en die begint met een hoofdletter. Na een komma komt nooit zomaar een hoofdletter."},
      {"soort":"congruentie","vorm":"kies","zin":"Iedereen in onze klas ___ zin in de kerstvakantie.","goed":"heeft","fout":["hebben"],"uitleg":"\"Iedereen\" klinkt als veel mensen, maar het is enkelvoud, net als \"hij\": iedereen heeft."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Weet jij,” vroeg Lotte, “waar de kerstballen liggen?”","fout":["“Weet jij,” vroeg Lotte, “Waar de kerstballen liggen?”","“Weet jij?” vroeg Lotte, “waar de kerstballen liggen?”"],"uitleg":"Lotte stelt één vraag, in twee stukken geknipt. Het vraagteken komt pas aan het eind, en na vroeg Lotte gaat de vraag verder met een kleine letter.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Ik heb niemand iets over het cadeau verteld.","fout":["Ik heb niemand niets over het cadeau verteld.","Ik heb niet niemand iets over het cadeau verteld."],"uitleg":"Gebruik maar één ontkenning in een zin. \"Niemand\" is al een ontkenning, dus daarna komt \"iets\", niet \"niets\" of \"niet\".","pittig":true}
    ],
    // Dag 56
    [
      {"soort":"komma","vorm":"komma","zin":"Mama mogen we vanavond de kerstboom optuigen?","komma":[0],"uitleg":"Mama wordt aangesproken. Na de aanspreking komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Een grote kerstster van papier hangt boven het podium.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"hangt\". Wat hangt er boven het podium? Een grote kerstster van papier. Alle vijf de woorden horen bij het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Opa zei: “Vroeger schaatsten we elke winter naar school.”","fout":["Opa zei: “Vroeger schaatsten we elke winter naar school”.","Opa zei, “Vroeger schaatsten we elke winter naar school.”"],"uitleg":"Eindigt de zin met wat iemand zegt, dan staat de punt binnen de aanhalingstekens. Staat wie het zegt vooraan, dan komt er een dubbele punt, geen komma."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Waar is het boek ___ je van Lotte hebt geleend?","goed":"dat","fout":["die"],"uitleg":"Het gaat over het boek, een het-woord. Bij een het-woord hoort \"dat\"."},
      {"soort":"komma","vorm":"komma","zin":"Lisa mijn beste vriendin komt op tweede kerstdag bij ons eten.","komma":[0,3],"uitleg":"Mijn beste vriendin is een bijstelling: het zegt nog eens wie Lisa is. Daar komen komma’s omheen. Lisa wordt hier niet aangesproken; ze is wie er komt.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Elke ochtend fietsen mijn broer en zijn beste vriend samen door de kou naar school.","goed":[3,4,5,6,7,8],"uitleg":"De persoonsvorm is \"fietsen\". Wie fietsen er naar school? Mijn broer en zijn beste vriend. Dat zijn twee mensen, daarom staat \"fietsen\" in het meervoud.","pittig":true}
    ],
    // Dag 57
    [
      {"soort":"komma","vorm":"komma","zin":"Omdat het ijs nog te dun is mogen we niet op de vijver.","komma":[6],"uitleg":"Twee persoonsvormen: is en mogen. De bijzin staat vooraan, dus na is een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"De juf las gisteren een spannend kerstverhaal voor.","goed":[2],"uitleg":"De persoonsvorm is \"las\": Las de juf gisteren een verhaal voor? In de tegenwoordige tijd wordt het \"leest\". \"Voor\" hoort bij voorlezen, maar verandert niet."},
      {"soort":"leestekens","vorm":"welke","goed":"Wat een prachtige kerstboom!","fout":["Wat een prachtige kerstboom?","wat een prachtige kerstboom!"],"uitleg":"Dit is een uitroep, geen vraag: dus een uitroepteken. En elke zin begint met een hoofdletter."},
      {"soort":"vergelijken","vorm":"kies","zin":"Jesse is beter in rekenen dan ___.","goed":"ik","fout":["mij"],"uitleg":"Na \"dan\" bij een vergelijking gebruik je \"ik\". Maak de zin maar af: beter dan ik ben. \"Dan mij\" is fout."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Kijk eens!” riep Emma. “Het sneeuwt weer!”","fout":["“Kijk eens!”, riep Emma. “Het sneeuwt weer!”","“Kijk eens!” Riep Emma. “Het sneeuwt weer!”"],"uitleg":"Na een uitroepteken komt geen komma meer, en riep gaat verder met een kleine letter. Het sneeuwt weer is een nieuwe zin, dus die begint wel met een hoofdletter.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Toen mijn neefjes bleven slapen, vertelde opa ___ een verhaal over de winter van vroeger.","goed":"hun","fout":["zij"],"uitleg":"Opa vertelde aan hen een verhaal. Er staat geen \"aan\" in de zin: dan gebruik je \"hun\". Met \"aan\" erbij zou het \"aan hen\" zijn.","pittig":true}
    ],
    // Dag 58
    [
      {"soort":"komma","vorm":"komma","zin":"Kom je ook naar de kerstmarkt Sanne?","komma":[5],"uitleg":"Sanne wordt aangesproken, aan het eind van de zin. Dan komt de komma vóór de naam."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Alle kinderen van de school zingen vrijdag kerstliedjes in de kerk.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"zingen\". Wie zingen er kerstliedjes? Alle kinderen van de school. \"Van de school\" hoort erbij: het zegt welke kinderen."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Ik heb een kerstkaart voor je gemaakt,” zei Fenna tegen de juf.","fout":["“ik heb een kerstkaart voor je gemaakt,” zei Fenna tegen de juf.","“Ik heb een kerstkaart voor je gemaakt,” zei Fenna tegen de juf"],"uitleg":"Wat Fenna zegt begint met een hoofdletter. En aan het eind van de hele zin hoort gewoon een punt."},
      {"soort":"congruentie","vorm":"kies","zin":"De vriendinnen van mijn zus ___ vanavond bij ons.","goed":"eten","fout":["eet"],"uitleg":"Wie eten er bij ons? De vriendinnen van mijn zus. Dat zijn er meer, dus meervoud: eten. \"Mijn zus\" staat er vlak voor, maar is niet het onderwerp."},
      {"soort":"komma","vorm":"komma","zin":"Als het kerstdiner klaar is dekken Ties Mila en ik de tafel.","komma":[4,6],"uitleg":"Na is een komma, want daar raken de persoonsvormen is en dekken elkaar. Dan een opsomming: een komma na Ties, maar niet vóór en.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Ik blijf vandaag binnen, omdat ik verkouden ben.","fout":["Ik blijf vandaag binnen, omdat ik ben verkouden.","Ik blijf vandaag binnen, omdat ben ik verkouden."],"uitleg":"Na \"omdat\" begint een bijzin. In een bijzin komt de persoonsvorm achteraan: omdat ik verkouden ben.","pittig":true}
    ],
    // Dag 59
    [
      {"soort":"komma","vorm":"komma","zin":"Ik neem mijn schaatsen mijn muts en warme sokken mee.","komma":[3],"uitleg":"Een opsomming van drie dingen: een komma na schaatsen, maar niet vóór en."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Morgen krijgt iedere leerling een kerstkaart van de juf.","goed":[1],"uitleg":"De persoonsvorm is \"krijgt\": Krijgt iedere leerling morgen een kerstkaart? In de verleden tijd wordt het \"kreeg\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Ik weet niet wanneer de kerstvakantie begint.","fout":["Ik weet niet wanneer de kerstvakantie begint?","Ik weet niet, wanneer de kerstvakantie begint."],"uitleg":"Je vertelt dat je iets niet weet; je stelt zelf geen vraag. Daarom een punt. Vóór wanneer komt hier geen komma."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"De jongen ___ de kerstboom heeft versierd, zit bij mij in de klas.","goed":"die","fout":["wie"],"uitleg":"Je wijst terug naar \"de jongen\", een de-woord. Dan gebruik je \"die\". \"Wie\" gebruik je bij een vraag of na een voorzetsel: de jongen met wie ik speel."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Zullen we,” vroeg Thijs, “een sneeuwpop bouwen?”","fout":["“Zullen we,” vroeg Thijs, “een sneeuwpop bouwen”?","“Zullen we,” vroeg Thijs. “Een sneeuwpop bouwen?”"],"uitleg":"Thijs stelt één vraag, in tweeën geknipt. Na vroeg Thijs komt een komma en gaat het verder met een kleine letter. Het vraagteken staat binnen de aanhalingstekens.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Gisteravond lag de oude hond van mijn tante de hele avond voor de kachel.","goed":[2,3,4,5,6,7],"uitleg":"De persoonsvorm is \"lag\". Wie lag er voor de kachel? De oude hond van mijn tante. \"De hele avond\" zegt wanneer, dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 60
    [
      {"soort":"komma","vorm":"komma","zin":"Hoera de kerstvakantie begint vandaag!","komma":[0],"uitleg":"Hoera is een tussenwerpsel: een uitroep aan het begin. Daarna komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"De laatste schooldag voor de vakantie duurt maar tot twaalf uur.","goed":[0,1,2,3,4,5],"uitleg":"De persoonsvorm is \"duurt\". Wat duurt er tot twaalf uur? De laatste schooldag voor de vakantie. \"Voor de vakantie\" zegt welke schooldag, dus het hoort erbij."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"De directeur zei: “Ik wens jullie fijne feestdagen.”","fout":["De directeur zei: “Ik wens jullie fijne feestdagen”.","De directeur zei: “ik wens jullie fijne feestdagen.”"],"uitleg":"De punt aan het eind staat binnen de aanhalingstekens. Na de dubbele punt begint wat hij zegt met een hoofdletter."},
      {"soort":"vergelijken","vorm":"kies","zin":"Vandaag is het nog kouder ___ gisteren.","goed":"dan","fout":["als"],"uitleg":"Het is vandaag kouder: er is een verschil. Bij een verschil gebruik je \"dan\"."},
      {"soort":"komma","vorm":"komma","zin":"“Fijne vakantie juf Anouk” riepen we bij de deur.","komma":[1,3],"uitleg":"Juf Anouk wordt aangesproken, dus vóór haar naam een komma. Daarna nog een komma, want daar houdt de aanhaling op en komt wie het zegt: riepen we.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Het publiek ___ naar de kerstmusical kwam kijken, klapte heel hard.","goed":"dat","fout":["die"],"uitleg":"Het publiek zijn wel veel mensen, maar het woord is \"het publiek\": een het-woord. Daarom \"dat\".","pittig":true}
    ],
    // Dag 61
    [
      {"soort":"komma","vorm":"komma","zin":"Als we klaar zijn met inpakken rijden we naar oma.","komma":[5],"uitleg":"Twee persoonsvormen: zijn en rijden. De bijzin staat vooraan, dus na inpakken een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Vandaag begint eindelijk de kerstvakantie!","goed":[1],"uitleg":"De persoonsvorm is \"begint\": Begint vandaag eindelijk de kerstvakantie? In de verleden tijd wordt het \"begon\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Hoe laat vertrekken we morgen naar oma?","fout":["Hoe laat vertrekken we morgen naar oma.","hoe laat vertrekken we morgen naar oma?"],"uitleg":"Dit is een echte vraag, dus een vraagteken. En een zin begint altijd met een hoofdletter."},
      {"soort":"congruentie","vorm":"kies","zin":"Mijn ouders en mijn oudste broer ___ in de vakantie allemaal vrij.","goed":"zijn","fout":["is"],"uitleg":"Wie zijn er vrij? Mijn ouders en mijn oudste broer. Dat zijn meer mensen, dus meervoud: zijn."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Hoe lang is het nog rijden?” vroeg mijn broertje voor de tiende keer.","fout":["“Hoe lang is het nog rijden?,” vroeg mijn broertje voor de tiende keer.","“Hoe lang is het nog rijden”? vroeg mijn broertje voor de tiende keer."],"uitleg":"Het vraagteken hoort bij de vraag, dus binnen de aanhalingstekens. Na een vraagteken komt geen komma meer.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Deze vakantie duurt langer dan de herfstvakantie.","fout":["Deze vakantie duurt langer als de herfstvakantie.","Deze vakantie duurt even lang dan de herfstvakantie."],"uitleg":"Bij een verschil (langer) hoort \"dan\". Bij hetzelfde (even lang) hoort \"als\". Alleen \"langer dan\" klopt.","pittig":true}
    ],
    // Dag 62
    [
      {"soort":"komma","vorm":"komma","zin":"Oma wat ruikt het hier lekker!","komma":[0],"uitleg":"Oma wordt aangesproken. Na de aanspreking komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Het ijs op de vijver is nog veel te dun om op te schaatsen.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"is\". Wat is er te dun? Het ijs op de vijver. \"Op de vijver\" zegt welk ijs, dus het hoort bij het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Er staat warme soep op het fornuis,” zei oma.","fout":["“Er staat warme soep op het fornuis,” Zei oma.","Er staat warme soep op het fornuis,” zei oma."],"uitleg":"Aanhalingstekens komen altijd in paren: één aan het begin en één aan het eind van wat oma zegt. Daarna gaat de zin verder met een kleine letter: zei."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn nichtjes hebben ___ schaatsen in de auto laten liggen.","goed":"hun","fout":["hen","zij"],"uitleg":"De schaatsen zijn van de nichtjes: van hen. Bij \"van hen\" gebruik je \"hun\", net als bij \"mijn\" of \"jouw\"."},
      {"soort":"komma","vorm":"komma","zin":"Opa Jan de vader van mama kan schaatsen skiën en sleeën.","komma":[1,5,7],"uitleg":"De vader van mama is een bijstelling, dus die staat tussen komma’s. Daarna een opsomming: een komma na schaatsen, maar niet vóór en.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Vlak voor het avondeten belde een vriendin van mijn moeder bij ons aan.","goed":[5,6,7,8,9],"uitleg":"De persoonsvorm is \"belde\". Wie belde er aan? Een vriendin van mijn moeder. Alle vijf de woorden horen bij het onderwerp.","pittig":true}
    ],
    // Dag 63
    [
      {"soort":"komma","vorm":"komma","zin":"Ik heb rode gouden en zilveren kerstballen in de boom gehangen.","komma":[2],"uitleg":"Rode, gouden en zilveren is een opsomming van kleuren. Een komma na rode, maar niet vóór en."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Mijn broertje wil een sneeuwpop bouwen in de tuin.","goed":[2],"uitleg":"De persoonsvorm is \"wil\": Wil mijn broertje een sneeuwpop bouwen? In de verleden tijd wordt het \"wilde\". \"Bouwen\" blijft hetzelfde."},
      {"soort":"leestekens","vorm":"welke","goed":"Weet jij hoe laat de film begint?","fout":["Weet jij hoe laat de film begint.","Weet jij, hoe laat de film begint?"],"uitleg":"Hier stel je zelf een vraag aan iemand (Weet jij...?), dus een vraagteken. Vóór hoe komt geen komma."},
      {"soort":"vergelijken","vorm":"kies","zin":"Onze sneeuwpop is even groot ___ die van de buren.","goed":"als","fout":["dan"],"uitleg":"Even groot betekent: geen verschil. Bij \"even\" hoort \"als\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Waar is de kat?” vroeg Ruben. “Ze lag net nog onder de kerstboom.”","fout":["“Waar is de kat”? vroeg Ruben. “Ze lag net nog onder de kerstboom.”","“Waar is de kat?” vroeg Ruben, “Ze lag net nog onder de kerstboom.”"],"uitleg":"Het vraagteken staat binnen de aanhalingstekens. Ruben zegt daarna een nieuwe zin, met een hoofdletter; dan komt er na vroeg Ruben een punt.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"De lijst met cadeautjes voor al mijn neven en nichten ___ op de koelkast.","goed":"hangt","fout":["hangen"],"uitleg":"Wat hangt er op de koelkast? De lijst. Dat is er één, dus enkelvoud: hangt. Er staan veel meervouden tussen, maar die zijn niet het onderwerp.","pittig":true}
    ],
    // Dag 64
    [
      {"soort":"komma","vorm":"komma","zin":"Nee de cadeautjes mag je nog niet openmaken.","komma":[0],"uitleg":"Nee is een tussenwerpsel aan het begin. Daarna komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Oma en opa komen met kerst bij ons logeren.","goed":[0,1,2],"uitleg":"De persoonsvorm is \"komen\". Wie komen er logeren? Oma en opa. Samen zijn ze het onderwerp, dus \"komen\" staat in het meervoud."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Papa vroeg: “Wie helpt er met de boodschappen?”","fout":["Papa vroeg: “wie helpt er met de boodschappen?”","Papa vroeg: “Wie helpt er met de boodschappen.”"],"uitleg":"Na de dubbele punt begint de vraag met een hoofdletter. Papa stelt een vraag, dus een vraagteken binnen de aanhalingstekens."},
      {"soort":"congruentie","vorm":"kies","zin":"Elk kind in de straat ___ een lichtje voor het raam gezet.","goed":"heeft","fout":["hebben"],"uitleg":"\"Elk kind\" is steeds één kind, dus enkelvoud: heeft. Net als: hij heeft."},
      {"soort":"komma","vorm":"komma","zin":"“Als je klaar bent mag je de piek in de boom zetten” zei papa.","komma":[3,11],"uitleg":"Twee komma’s: na bent, want daar raken bent en mag elkaar. En na zetten, want daar eindigt wat papa zegt en komt zei papa.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Mijn neven komen morgen, want ze hebben ook vakantie.","fout":["Mijn neven komen morgen, want hun hebben ook vakantie.","Mijn neven komen morgen, want hen hebben ook vakantie."],"uitleg":"\"Ze\" is hier het onderwerp: wie hebben vakantie? Als onderwerp gebruik je \"ze\" of \"zij\", nooit \"hun\" of \"hen\".","pittig":true}
    ],
    // Dag 65
    [
      {"soort":"komma","vorm":"komma","zin":"Morgen komen tante Ilse oom Wim en de neefjes.","komma":[3],"uitleg":"Een opsomming van wie er komt: een komma na tante Ilse, maar niet vóór en."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"In de keuken ruikt het naar kaneel en sinaasappel.","goed":[3],"uitleg":"De persoonsvorm is \"ruikt\": Ruikt het in de keuken naar kaneel? In de verleden tijd wordt het \"rook\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Mijn nichtje vroeg wat ik voor kerst wilde hebben.","fout":["Mijn nichtje vroeg wat ik voor kerst wilde hebben?","Mijn nichtje vroeg: wat ik voor kerst wilde hebben?"],"uitleg":"De zin vertelt na wat het nichtje vroeg. Dat is geen echte vraag, dus een punt en geen dubbele punt."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Wil je dat cadeau samen met ___ inpakken?","goed":"mij","fout":["ik"],"uitleg":"Na een voorzetsel zoals \"met\" gebruik je \"mij\" of \"me\": met mij. \"Met ik\" kan niet."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Morgen,” zei tante Ilse, “neem ik mijn beroemde appeltaart mee.”","fout":["“Morgen,” zei tante Ilse, “Neem ik mijn beroemde appeltaart mee.”","“Morgen,” zei tante Ilse. “neem ik mijn beroemde appeltaart mee.”"],"uitleg":"Tante Ilse zegt één zin, die in tweeën is geknipt. Na zei tante Ilse komt een komma en gaat haar zin verder met een kleine letter.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Op kerstavond zingen de buren van de overkant altijd kerstliedjes bij de voordeur.","goed":[3,4,5,6,7],"uitleg":"De persoonsvorm is \"zingen\". Wie zingen er kerstliedjes? De buren van de overkant. \"Op kerstavond\" zegt wanneer, dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 66
    [
      {"soort":"komma","vorm":"komma","zin":"Wanneer het donker wordt steken we de kaarsjes aan.","komma":[3],"uitleg":"Twee persoonsvormen: wordt en steken. De bijzin staat vooraan, dus na wordt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Mijn moeder steekt vanavond alle kaarsjes aan.","goed":[0,1],"uitleg":"De persoonsvorm is \"steekt\". Wie steekt de kaarsjes aan? Mijn moeder. \"Alle kaarsjes\" worden aangestoken, dus die zijn niet het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Dit is de mooiste kerstboom ooit!” riep Fleur.","fout":["“Dit is de mooiste kerstboom ooit!”, riep Fleur.","“Dit is de mooiste kerstboom ooit”! riep Fleur."],"uitleg":"Het uitroepteken hoort bij wat Fleur roept, dus binnen de aanhalingstekens. Na een uitroepteken komt geen komma meer."},
      {"soort":"vergelijken","vorm":"kies","zin":"Mijn nicht Lieke is net zo oud als ___.","goed":"ik","fout":["mij"],"uitleg":"Maak de zin in je hoofd af: net zo oud als ik ben. Daarom \"als ik\", niet \"als mij\"."},
      {"soort":"komma","vorm":"komma","zin":"Mijn neef Bas de jongste van de familie mag als eerste een cadeautje uitzoeken.","komma":[2,7],"uitleg":"De jongste van de familie is een bijstelling: daar komen komma’s omheen. Tussen neef en Bas hoort geen komma, want Bas is gewoon de naam van die neef.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn grootouders kwamen binnen en ik gaf het eerste cadeautje aan ___.","goed":"hen","fout":["hun"],"uitleg":"Na het voorzetsel \"aan\" gebruik je \"hen\": aan hen. Zonder \"aan\" zou het \"hun\" zijn: ik gaf hun het cadeautje.","pittig":true}
    ],
    // Dag 67
    [
      {"soort":"komma","vorm":"komma","zin":"Op eerste kerstdag eten we soep stoofvlees en een ijstaart.","komma":[5],"uitleg":"Een opsomming: een komma na soep, maar niet vóór en."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Wij eten vandaag een gourmetschotel met de hele familie.","goed":[1],"uitleg":"De persoonsvorm is \"eten\": Eten wij vandaag een gourmetschotel? In de verleden tijd wordt het \"aten\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Wat een lekker kerstdiner! Ik zit helemaal vol.","fout":["Wat een lekker kerstdiner? Ik zit helemaal vol.","Wat een lekker kerstdiner! ik zit helemaal vol."],"uitleg":"Wat een lekker kerstdiner is een uitroep, dus een uitroepteken. Daarna begint een nieuwe zin, met een hoofdletter."},
      {"soort":"congruentie","vorm":"kies","zin":"De cadeautjes onder de kerstboom ___ in rood papier ingepakt.","goed":"zijn","fout":["is"],"uitleg":"Wat is er ingepakt? De cadeautjes. Dat zijn er meer, dus meervoud: zijn. \"De kerstboom\" is niet het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Wie heeft dit cadeau ingepakt?” vroeg opa lachend. “Het zit vol plakband!”","fout":["“Wie heeft dit cadeau ingepakt?” Vroeg opa lachend. “Het zit vol plakband!”","“Wie heeft dit cadeau ingepakt?” vroeg opa lachend. “het zit vol plakband!”"],"uitleg":"Na de vraag gaat de zin door met vroeg opa: kleine letter. Na de punt begint opa een nieuwe zin, en die krijgt wel een hoofdletter.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Het kerstdiner dat oma had gekookt, was heerlijk.","fout":["Het kerstdiner die oma had gekookt, was heerlijk.","Het kerstdiner wat oma had gekookt, was heerlijk."],"uitleg":"Je wijst terug naar \"het kerstdiner\", een het-woord. Dan gebruik je \"dat\", niet \"die\" en ook niet \"wat\".","pittig":true}
    ],
    // Dag 68
    [
      {"soort":"komma","vorm":"komma","zin":"Hé daar ligt nog een cadeautje onder de boom!","komma":[0],"uitleg":"Hé is een tussenwerpsel aan het begin van de zin. Daarna komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Vandaag gaat mijn hele familie naar de dierentuin.","goed":[2,3,4],"uitleg":"De persoonsvorm is \"gaat\". Wie gaat er naar de dierentuin? Mijn hele familie. Het onderwerp staat hier na de persoonsvorm."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Mijn zusje fluisterde: “Ik heb stiekem al een kerstkransje gepakt.”","fout":["Mijn zusje fluisterde “Ik heb stiekem al een kerstkransje gepakt.”","Mijn zusje fluisterde: “Ik heb stiekem al een kerstkransje gepakt”."],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt. De punt aan het eind staat binnen de aanhalingstekens."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Ik draag de trui ___ ik van mijn tante heb gekregen.","goed":"die","fout":["dat"],"uitleg":"Je wijst terug naar \"de trui\", een de-woord. Bij een de-woord hoort \"die\"."},
      {"soort":"komma","vorm":"komma","zin":"Toen de afwas klaar was speelden opa oma en ik een bordspel.","komma":[4,6],"uitleg":"Na was een komma, want daar raken was en speelden elkaar. Dan een opsomming: een komma na opa, maar niet vóór en.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Tijdens de wandeling in het bos zagen mijn broertje en ik een ree tussen de bomen.","goed":[7,8,9,10],"uitleg":"De persoonsvorm is \"zagen\". Wie zagen er een ree? Mijn broertje en ik. \"Een ree\" wordt gezien, dus dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 69
    [
      {"soort":"komma","vorm":"komma","zin":"Sinds het zo hard vriest ligt er ijs op de sloot.","komma":[4],"uitleg":"Twee persoonsvormen: vriest en ligt. De bijzin staat vooraan, dus na vriest een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Mijn zus speelt de hele dag met haar nieuwe spelletje.","goed":[2],"uitleg":"De persoonsvorm is \"speelt\": Speelt mijn zus de hele dag? In de verleden tijd wordt het \"speelde\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Op mijn verlanglijst stonden twee dingen: een boek en een puzzel.","fout":["Op mijn verlanglijst stonden twee dingen; een boek en een puzzel.","Op mijn verlanglijst stonden twee dingen: een boek, en een puzzel."],"uitleg":"Je kondigt aan welke twee dingen het zijn, dus een dubbele punt, geen puntkomma. Tussen twee dingen met en komt geen komma."},
      {"soort":"vergelijken","vorm":"kies","zin":"Het nieuwe spel is veel moeilijker ___ het oude.","goed":"dan","fout":["als"],"uitleg":"Het nieuwe spel is moeilijker: er is een verschil. Dan gebruik je \"dan\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Ga je mee schaatsen,” vroeg Mees, “of blijf je liever thuis?”","fout":["“Ga je mee schaatsen?” vroeg Mees, “of blijf je liever thuis?”","“Ga je mee schaatsen,” vroeg Mees, “Of blijf je liever thuis?”"],"uitleg":"Mees stelt één vraag in twee stukken. Het vraagteken komt pas helemaal aan het eind, en na vroeg Mees gaat het verder met een kleine letter.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"Op de tafel in de gang ___ de sleutels van de schuur.","goed":"liggen","fout":["ligt"],"uitleg":"Wat ligt daar? De sleutels van de schuur. Dat zijn er meer, dus meervoud: liggen. Het onderwerp staat hier achter de persoonsvorm.","pittig":true}
    ],
    // Dag 70
    [
      {"soort":"komma","vorm":"komma","zin":"We gingen schaatsen met papa Mees en zijn zus.","komma":[4],"uitleg":"Een opsomming van wie er meeging: een komma na papa, maar niet vóór en."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Het meertje achter onze school is helemaal bevroren.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"is\". Wat is er bevroren? Het meertje achter onze school. \"Achter onze school\" zegt welk meertje, dus het hoort erbij."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Mijn tenen zijn bevroren,” klaagde Mees.","fout":["“Mijn tenen zijn bevroren.” klaagde Mees.","Mijn tenen zijn bevroren, “klaagde Mees.”"],"uitleg":"Alleen wat Mees zegt staat tussen aanhalingstekens, niet klaagde Mees. Gaat de zin daarna verder, dan komt er een komma en geen punt."},
      {"soort":"congruentie","vorm":"kies","zin":"Mijn tas met alle schoolboeken ___ nog in de gang.","goed":"staat","fout":["staan"],"uitleg":"Wat staat er in de gang? Mijn tas. Dat is er één, dus enkelvoud: staat. De schoolboeken zitten in de tas."},
      {"soort":"komma","vorm":"komma","zin":"Mees mijn vriend uit de klas schaatst al jaren op de ijsbaan.","komma":[0,5],"uitleg":"Mijn vriend uit de klas is een bijstelling: het vertelt wie Mees is. Daar komen komma’s omheen.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Als het blijft vriezen, gaan we morgen schaatsen.","fout":["Als het blijft vriezen, we gaan morgen schaatsen.","Als het blijft vriezen, we morgen gaan schaatsen."],"uitleg":"De zin begint met een bijzin (\"Als het blijft vriezen\"). Daarna komt eerst de persoonsvorm en dan pas het onderwerp: gaan we.","pittig":true}
    ],
    // Dag 71
    [
      {"soort":"komma","vorm":"komma","zin":"Ja je mag vanavond een film uitkiezen.","komma":[0],"uitleg":"Ja is een tussenwerpsel aan het begin. Daarna komt een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"De sneeuwvlokken dwarrelen langzaam naar beneden.","goed":[2],"uitleg":"De persoonsvorm is \"dwarrelen\": Dwarrelen de sneeuwvlokken naar beneden? In de verleden tijd wordt het \"dwarrelden\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Blijf van het ijs af! Het is nog veel te dun.","fout":["Blijf van het ijs af? Het is nog veel te dun.","Blijf van het ijs af! het is nog veel te dun."],"uitleg":"Een waarschuwing roep je: een uitroepteken. Daarna begint een nieuwe zin, met een hoofdletter."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn neefjes zijn jarig, dus ik bel ___ vanmiddag op.","goed":"hen","fout":["zij"],"uitleg":"Wie bel ik op? Hen. Ze zijn het lijdend voorwerp, en dan gebruik je \"hen\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Wie wil er,” vroeg opa, “mij helpen met de oliebollen?”","fout":["“Wie wil er,” vroeg opa, “Mij helpen met de oliebollen?”","“Wie wil er,” vroeg opa “mij helpen met de oliebollen?”"],"uitleg":"Opa stelt één vraag in twee stukken. Om vroeg opa staan twee komma’s, en daarna gaat de vraag verder met een kleine letter.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Op de laatste dag van het jaar bakt de vader van mijn vriendin wel honderd oliebollen.","goed":[8,9,10,11,12],"uitleg":"De persoonsvorm is \"bakt\". Wie bakt de oliebollen? De vader van mijn vriendin. \"Op de laatste dag van het jaar\" zegt wanneer, dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 72
    [
      {"soort":"komma","vorm":"komma","zin":"Voor oudejaarsavond kopen we oliebollen appelflappen en kinderchampagne.","komma":[4],"uitleg":"Een opsomming: een komma na oliebollen, maar niet vóór en."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"De oliebollen van mijn oma zijn de lekkerste van de hele wereld.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"zijn\". Wat zijn het lekkerst? De oliebollen van mijn oma. \"Van mijn oma\" zegt welke oliebollen, dus het hoort erbij."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Oma zei: “Het recept voor oliebollen is al honderd jaar oud.”","fout":["Oma zei, “Het recept voor oliebollen is al honderd jaar oud.”","Oma zei: “Het recept voor oliebollen is al honderd jaar oud”."],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt. De punt aan het eind staat binnen de aanhalingstekens."},
      {"soort":"vergelijken","vorm":"kies","zin":"Ik eet liever appelflappen ___ oliebollen.","goed":"dan","fout":["als"],"uitleg":"\"Liever\" betekent dat er een verschil is. Bij een verschil hoort \"dan\"."},
      {"soort":"komma","vorm":"komma","zin":"“Als de oliebollen klaar zijn mag je er eentje proeven” beloofde oma.","komma":[4,9],"uitleg":"Na zijn een komma, want daar raken zijn en mag elkaar. Na proeven nog een komma, want daar eindigt wat oma zegt en komt beloofde oma.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Het kleine jongetje ___ bij ons op bezoek was, wilde steeds met de kat spelen.","goed":"dat","fout":["die"],"uitleg":"Een verkleinwoord is altijd een het-woord: het jongetje. Daarom \"dat\", ook al gaat het over een jongen.","pittig":true}
    ],
    // Dag 73
    [
      {"soort":"komma","vorm":"komma","zin":"Als de klok twaalf slaat wensen we iedereen een gelukkig nieuwjaar.","komma":[4],"uitleg":"Twee persoonsvormen: slaat en wensen. De bijzin staat vooraan, dus na slaat een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Vanavond blijven wij op tot twaalf uur.","goed":[1],"uitleg":"De persoonsvorm is \"blijven\": Blijven wij vanavond op? In de verleden tijd wordt het \"bleven\". \"Op\" hoort bij opblijven, maar verandert niet."},
      {"soort":"leestekens","vorm":"welke","goed":"Hoe laat is het nu? Nog tien minuten tot middernacht!","fout":["Hoe laat is het nu. Nog tien minuten tot middernacht!","Hoe laat is het nu? nog tien minuten tot middernacht!"],"uitleg":"De eerste zin is een vraag, dus een vraagteken. Na een vraagteken begint een nieuwe zin met een hoofdletter."},
      {"soort":"congruentie","vorm":"kies","zin":"Het spel met al die kaartjes en dobbelstenen ___ ons de hele avond bezig.","goed":"hield","fout":["hielden"],"uitleg":"Wat hield ons bezig? Het spel. Dat is er één, dus enkelvoud: hield. De kaartjes en dobbelstenen horen bij het spel."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Nog één minuut!” riep Lotte. “Pak allemaal je glas!”","fout":["“Nog één minuut!” riep Lotte, “Pak allemaal je glas!”","“Nog één minuut”! riep Lotte. “Pak allemaal je glas!”"],"uitleg":"Het uitroepteken staat binnen de aanhalingstekens. Lotte roept daarna een nieuwe zin met een hoofdletter, dus na riep Lotte komt een punt.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Mijn broer bleef langer op dan ik.","fout":["Mijn broer bleef langer op dan mij.","Mijn broer bleef langer op als ik."],"uitleg":"Bij een verschil (langer) gebruik je \"dan\", en daarna \"ik\": langer dan ik (deed).","pittig":true}
    ],
    // Dag 74
    [
      {"soort":"komma","vorm":"komma","zin":"Gelukkig nieuwjaar oma!","komma":[1],"uitleg":"Oma wordt aangesproken, aan het eind van de zin. De komma komt vóór de aanspreking."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Het nieuwe jaar begint met een zonnige, koude dag.","goed":[0,1,2],"uitleg":"De persoonsvorm is \"begint\". Wat begint er? Het nieuwe jaar. Alle drie de woorden horen bij het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Wat zijn jouw goede voornemens?” vroeg mama aan het ontbijt.","fout":["“Wat zijn jouw goede voornemens”? vroeg mama aan het ontbijt.","“Wat zijn jouw goede voornemens.” vroeg mama aan het ontbijt."],"uitleg":"Mama stelt een vraag, dus een vraagteken, en dat staat binnen de aanhalingstekens."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Weet jij ___ er vannacht het langst is opgebleven?","goed":"wie","fout":["die"],"uitleg":"Je vraagt naar een persoon die je nog niet kent: wie is het langst opgebleven? Dan gebruik je \"wie\"."},
      {"soort":"komma","vorm":"komma","zin":"“Dit jaar ga ik elke dag lezen sporten en tekenen” zei Lotte.","komma":[6,9],"uitleg":"Lezen, sporten en tekenen is een opsomming: een komma na lezen, niet vóór en. Na tekenen eindigt wat Lotte zegt, dus daar komt ook een komma.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Om precies twaalf uur gaven alle mensen uit onze straat elkaar een hand.","goed":[5,6,7,8,9],"uitleg":"De persoonsvorm is \"gaven\". Wie gaven elkaar een hand? Alle mensen uit onze straat. \"Om precies twaalf uur\" zegt wanneer, dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 75
    [
      {"soort":"komma","vorm":"komma","zin":"Hoewel het koud is gaan we toch wandelen in het bos.","komma":[3],"uitleg":"Twee persoonsvormen: is en gaan. De bijzin staat vooraan, dus na is een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Wij schrijven onze goede voornemens op een groot vel papier.","goed":[1],"uitleg":"De persoonsvorm is \"schrijven\": Schrijven wij onze voornemens op? In de verleden tijd wordt het \"schreven\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Ik ben benieuwd hoeveel sneeuw er vannacht valt.","fout":["Ik ben benieuwd hoeveel sneeuw er vannacht valt?","Ik ben benieuwd, hoeveel sneeuw er vannacht valt."],"uitleg":"Je vertelt dat je benieuwd bent; je stelt geen echte vraag. Dus een punt, en vóór hoeveel geen komma."},
      {"soort":"vergelijken","vorm":"kies","zin":"Dit jaar wil ik net zo hard oefenen ___ mijn vriendin Noor.","goed":"als","fout":["dan"],"uitleg":"Net zo hard betekent: geen verschil. Bij \"net zo\" hoort \"als\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Als het morgen nog vriest,” zei de weervrouw, “blijven de wegen glad.”","fout":["“Als het morgen nog vriest,” zei de weervrouw. “Blijven de wegen glad.”","“Als het morgen nog vriest,” Zei de weervrouw, “blijven de wegen glad.”"],"uitleg":"De weervrouw zegt één zin, in tweeën geknipt. Na zei de weervrouw komt een komma en gaat het verder met een kleine letter. Ook zei begint klein.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"Ook de broer van de twee meisjes uit mijn klas ___ mee naar het zwembad.","goed":"gaat","fout":["gaan"],"uitleg":"Wie gaat er mee? De broer. Dat is er één, dus enkelvoud: gaat. De twee meisjes horen bij de broer, maar zijn niet het onderwerp.","pittig":true}
    ],
    // Dag 76
    [
      {"soort":"komma","vorm":"komma","zin":"Romy heb jij je gymtas al ingepakt?","komma":[0],"uitleg":"Romy wordt aangesproken. Na de aanspreking komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Mijn nieuwe etui ligt al klaar voor morgen.","goed":[0,1,2],"uitleg":"De persoonsvorm is \"ligt\". Wat ligt er klaar? Mijn nieuwe etui. Alle drie de woorden horen bij het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Papa zei: “Morgen gaat de wekker weer om zeven uur.”","fout":["Papa zei: “morgen gaat de wekker weer om zeven uur.”","Papa zei: “Morgen gaat de wekker weer om zeven uur”."],"uitleg":"Na de dubbele punt begint wat papa zegt met een hoofdletter. De punt staat binnen de aanhalingstekens."},
      {"soort":"congruentie","vorm":"kies","zin":"Niemand van mijn vrienden ___ zin om morgen weer naar school te gaan.","goed":"heeft","fout":["hebben"],"uitleg":"Het onderwerp is \"niemand van mijn vrienden\". \"Niemand\" is enkelvoud, net als \"hij\": niemand heeft."},
      {"soort":"komma","vorm":"komma","zin":"Voordat ik ga slapen leg ik mijn tas mijn jas en mijn sjaal klaar.","komma":[3,7],"uitleg":"Na slapen een komma, want daar raken ga en leg elkaar. Dan een opsomming: een komma na tas, maar niet vóór en.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Ik weet niet of de school morgen om half negen begint.","fout":["Ik weet niet of de school begint morgen om half negen.","Ik weet niet of begint de school morgen om half negen."],"uitleg":"Na \"of\" begint een bijzin. In een bijzin staat de persoonsvorm achteraan: of de school morgen om half negen begint.","pittig":true}
    ],
    // Dag 77
    [
      {"soort":"komma","vorm":"komma","zin":"Goedemorgen juf Anouk!","komma":[0],"uitleg":"Juf Anouk wordt aangesproken. Tussen de groet en de aanspreking komt een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Na de vakantie vertellen alle kinderen over hun kerst.","goed":[3],"uitleg":"De persoonsvorm is \"vertellen\": Vertellen alle kinderen over hun kerst? In de verleden tijd wordt het \"vertelden\"."},
      {"soort":"leestekens","vorm":"welke","goed":"In de vakantie heb ik drie dingen gedaan: schaatsen, lezen en logeren.","fout":["In de vakantie heb ik drie dingen gedaan. schaatsen, lezen en logeren.","In de vakantie heb ik drie dingen gedaan: schaatsen, lezen, en logeren."],"uitleg":"Je kondigt een opsomming aan, dus een dubbele punt. In de opsomming komt geen komma vóór en."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn klasgenoten zijn blij, want ___ hebben elkaar twee weken niet gezien.","goed":"zij","fout":["hun"],"uitleg":"Wie hebben elkaar niet gezien? Zij: dat is het onderwerp. Als onderwerp gebruik je \"zij\" of \"ze\", nooit \"hun\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Juf Anouk vroeg: “Wie heeft er in de vakantie iets bijzonders beleefd?”","fout":["Juf Anouk vroeg, “Wie heeft er in de vakantie iets bijzonders beleefd?”","Juf Anouk vroeg: “Wie heeft er in de vakantie iets bijzonders beleefd”?"],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt. Het vraagteken hoort bij de vraag van juf, dus binnen de aanhalingstekens.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Vanochtend stond de nieuwe juf van groep 5 al vroeg bij het hek.","goed":[2,3,4,5,6,7],"uitleg":"De persoonsvorm is \"stond\". Wie stond er bij het hek? De nieuwe juf van groep 5. \"Van groep 5\" zegt welke juf, dus het hoort erbij.","pittig":true}
    ],
    // Dag 78
    [
      {"soort":"komma","vorm":"komma","zin":"In de klas hangen nu sneeuwvlokken sterren en ijspegels van papier.","komma":[5],"uitleg":"Een opsomming: een komma na sneeuwvlokken, maar niet vóór en."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"De grote toets van groep 8 komt steeds dichterbij.","goed":[0,1,2,3,4,5],"uitleg":"De persoonsvorm is \"komt\". Wat komt er dichterbij? De grote toets van groep 8. \"Van groep 8\" zegt welke toets, dus het hoort erbij."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Ik ben naar Oostenrijk geweest,” vertelde Mila.","fout":["“ik ben naar Oostenrijk geweest,” vertelde Mila.","“Ik ben naar Oostenrijk geweest,” Vertelde Mila."],"uitleg":"Wat Mila zegt begint met een hoofdletter. Na de komma gaat de zin verder met een kleine letter: vertelde."},
      {"soort":"vergelijken","vorm":"kies","zin":"Taal vind ik leuker ___ rekenen.","goed":"dan","fout":["als"],"uitleg":"Leuker betekent: er is een verschil. Bij een verschil gebruik je \"dan\"."},
      {"soort":"komma","vorm":"komma","zin":"Yara het nieuwe meisje in onze klas komt uit Utrecht.","komma":[0,6],"uitleg":"Het nieuwe meisje in onze klas is een bijstelling: het vertelt wie Yara is. Daar komen komma’s omheen.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"De nieuwe leerlingen kenden de school nog niet, dus de juf wees ___ de weg naar het lokaal.","goed":"hun","fout":["zij"],"uitleg":"De juf wees de weg aan hen. Er staat geen \"aan\" in de zin, en dan gebruik je \"hun\". Met \"aan\" zou het \"aan hen\" zijn.","pittig":true}
    ],
    // Dag 79
    [
      {"soort":"komma","vorm":"komma","zin":"Omdat het zo glad is fietst papa vandaag niet naar zijn werk.","komma":[4],"uitleg":"Twee persoonsvormen: is en fietst. De bijzin staat vooraan, dus na is een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Op het plein liggen nog hoopjes sneeuw van gisteren.","goed":[3],"uitleg":"De persoonsvorm is \"liggen\": Liggen er nog hoopjes sneeuw op het plein? In de verleden tijd wordt het \"lagen\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Heb jij gezien hoe glad het buiten is?","fout":["Heb jij gezien hoe glad het buiten is.","Heb jij gezien, hoe glad het buiten is?"],"uitleg":"Je stelt zelf een vraag (Heb jij...?), dus een vraagteken. Vóór hoe komt geen komma."},
      {"soort":"congruentie","vorm":"kies","zin":"Een van mijn vriendinnen ___ op schaatsles.","goed":"zit","fout":["zitten"],"uitleg":"Het onderwerp is \"een van mijn vriendinnen\". Het gaat om één vriendin, dus enkelvoud: zit."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Pas op!” riep de conciërge. “Het is hier spiegelglad.”","fout":["“Pas op!” Riep de conciërge. “Het is hier spiegelglad.”","“Pas op!” riep de conciërge. “het is hier spiegelglad.”"],"uitleg":"Na het uitroepteken gaat de zin door met riep: kleine letter. Na de punt begint een nieuwe zin, die wel een hoofdletter krijgt.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Het boek dat ik met kerst kreeg, heb ik al uit.","fout":["Het boek die ik met kerst kreeg, heb ik al uit.","Het boek dat ik met kerst kreeg, ik heb al uit."],"uitleg":"\"Het boek\" is een het-woord, dus \"dat\". Na het eerste deel van de zin komt eerst de persoonsvorm: heb ik al uit.","pittig":true}
    ],
    // Dag 80
    [
      {"soort":"komma","vorm":"komma","zin":"Als je de toets goed wilt maken moet je rustig lezen.","komma":[6],"uitleg":"Twee persoonsvormen: wilt en moet. De bijzin staat vooraan, dus na maken een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Alle sloten in de polder zijn bevroren.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"zijn\". Wat is er bevroren? Alle sloten in de polder. \"In de polder\" zegt welke sloten, dus het hoort erbij."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"De juf zei: “Volgende week oefenen we met een proeftoets.”","fout":["De juf zei “Volgende week oefenen we met een proeftoets.”","De juf zei: “volgende week oefenen we met een proeftoets.”"],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt, en wat de juf zegt begint met een hoofdletter."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Het ijs ___ op de sloot ligt, is nog niet sterk genoeg.","goed":"dat","fout":["die"],"uitleg":"Je wijst terug naar \"het ijs\", een het-woord. Dan gebruik je \"dat\"."},
      {"soort":"komma","vorm":"komma","zin":"“Lees eerst de vraag dan de tekst en dan de antwoorden” zei meester Rob.","komma":[3,10],"uitleg":"Meester Rob noemt drie stappen op: een komma na vraag, niet vóór en. Na antwoorden eindigt wat hij zegt, dus daar komt ook een komma.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Gisteren schaatste mijn opa van zeventig nog drie rondjes over de vijver.","goed":[2,3,4,5],"uitleg":"De persoonsvorm is \"schaatste\". Wie schaatste er rondjes? Mijn opa van zeventig. \"Van zeventig\" zegt welke opa, dus het hoort erbij.","pittig":true}
    ],
    // Dag 81
    [
      {"soort":"komma","vorm":"komma","zin":"Fien wil je de gordijnen opendoen?","komma":[0],"uitleg":"Fien wordt aangesproken. Na de aanspreking komt een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Tijdens de pauze gooien we sneeuwballen op het plein.","goed":[3],"uitleg":"De persoonsvorm is \"gooien\": Gooien we sneeuwballen in de pauze? In de verleden tijd wordt het \"gooiden\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Voor de toets heb je drie dingen nodig: een potlood, een gum en een liniaal.","fout":["Voor de toets heb je drie dingen nodig: een potlood een gum en een liniaal.","Voor de toets heb je drie dingen nodig: Een potlood, een gum en een liniaal."],"uitleg":"Vóór een aangekondigde opsomming komt een dubbele punt, en tussen de dingen een komma (niet vóór en). Na de dubbele punt gaat het verder met een kleine letter, want er begint geen nieuwe zin."},
      {"soort":"vergelijken","vorm":"kies","zin":"Mijn vriendin kan veel harder schaatsen dan ___.","goed":"ik","fout":["mij"],"uitleg":"Maak de zin in je hoofd af: harder dan ik kan. Daarom \"dan ik\", niet \"dan mij\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Hoeveel vragen heeft de toets?” vroeg Jayden aan de juf.","fout":["“Hoeveel vragen heeft de toets,” vroeg Jayden aan de juf.","“Hoeveel vragen heeft de toets”? vroeg Jayden aan de juf."],"uitleg":"Jayden stelt een vraag, dus geen komma maar een vraagteken. Dat staat binnen de aanhalingstekens, want het hoort bij zijn woorden.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Het team ___ de schaatswedstrijd won, kreeg een beker.","goed":"dat","fout":["die"],"uitleg":"In een team zitten veel mensen, maar het woord is \"het team\": een het-woord. Daarom \"dat\".","pittig":true}
    ],
    // Dag 82
    [
      {"soort":"komma","vorm":"komma","zin":"Zodra de sneeuw valt rennen we naar buiten.","komma":[3],"uitleg":"Twee persoonsvormen: valt en rennen. De bijzin staat vooraan, dus na valt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Een dik pak sneeuw ligt op het dak van de schuur.","goed":[0,1,2,3],"uitleg":"De persoonsvorm is \"ligt\". Wat ligt er op het dak? Een dik pak sneeuw. Alle vier de woorden horen bij het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Er is een sneeuwballengevecht in het park,” zei mijn buurjongen.","fout":["“Er is een sneeuwballengevecht in het park,” zei mijn buurjongen","“Er is een sneeuwballengevecht in het park.”, zei mijn buurjongen."],"uitleg":"Gaat de zin na de aanhaling verder, dan staat er alleen een komma, geen punt. Aan het eind van de hele zin hoort wel een punt."},
      {"soort":"congruentie","vorm":"kies","zin":"De sleutels van het hek ___ in de schuur.","goed":"hangen","fout":["hangt"],"uitleg":"Wat hangt er in de schuur? De sleutels. Dat zijn er meer, dus meervoud: hangen. \"Het hek\" is niet het onderwerp."},
      {"soort":"komma","vorm":"komma","zin":"Onze hond een grote labrador rent door de sneeuw het gras en de modder.","komma":[1,4,8],"uitleg":"Een grote labrador is een bijstelling, dus die staat tussen komma’s. Daarna een opsomming: een komma na sneeuw, maar niet vóór en.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Zij zijn met hun ouders gaan sleeën.","fout":["Hun zijn met hun ouders gaan sleeën.","Zij zijn met hen ouders gaan sleeën."],"uitleg":"Als onderwerp gebruik je \"zij\": zij zijn. Voor \"van hen\" gebruik je \"hun\": hun ouders.","pittig":true}
    ],
    // Dag 83
    [
      {"soort":"komma","vorm":"komma","zin":"We bouwden een sneeuwpop met een wortel knopen en een oude sjaal.","komma":[6],"uitleg":"Een opsomming: een komma na wortel, maar niet vóór en."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Lotte en haar broertje bouwen een iglo in de achtertuin.","goed":[4],"uitleg":"De persoonsvorm is \"bouwen\": Bouwen Lotte en haar broertje een iglo? In de verleden tijd wordt het \"bouwden\"."},
      {"soort":"leestekens","vorm":"welke","goed":"De sneeuwpop is gesmolten. Er ligt alleen nog een wortel.","fout":["De sneeuwpop is gesmolten, Er ligt alleen nog een wortel.","De sneeuwpop is gesmolten. er ligt alleen nog een wortel."],"uitleg":"Na een punt begint een nieuwe zin met een hoofdletter. Na een komma komt geen hoofdletter."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"De juf gaf Noor en ___ een compliment.","goed":"mij","fout":["ik"],"uitleg":"Wie gaf het compliment? De juf: zij is het onderwerp. Dus hier geen \"ik\". Laat \"Noor en\" maar weg: de juf gaf mij een compliment."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Waar is mijn sjaal gebleven?” vroeg Sam verbaasd. “Die had de sneeuwpop toch om?”","fout":["“Waar is mijn sjaal gebleven?” vroeg Sam verbaasd, “Die had de sneeuwpop toch om?”","“Waar is mijn sjaal gebleven?” vroeg Sam verbaasd. “Die had de sneeuwpop toch om.”"],"uitleg":"Sam stelt twee vragen, dus twee vraagtekens. De tweede vraag is een nieuwe zin met een hoofdletter, dus na verbaasd komt een punt.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"In de pauze bouwden de kinderen uit groep 7 en 8 een enorme sneeuwpop.","goed":[4,5,6,7,8,9,10],"uitleg":"De persoonsvorm is \"bouwden\". Wie bouwden er een sneeuwpop? De kinderen uit groep 7 en 8. \"Uit groep 7 en 8\" zegt welke kinderen, dus het hoort erbij.","pittig":true}
    ],
    // Dag 84
    [
      {"soort":"komma","vorm":"komma","zin":"Oei ik ben mijn potlood vergeten!","komma":[0],"uitleg":"Oei is een tussenwerpsel aan het begin. Daarna komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Vandaag oefent onze klas met een proeftoets.","goed":[2,3],"uitleg":"De persoonsvorm is \"oefent\". Wie oefent er? Onze klas. Het onderwerp staat hier na de persoonsvorm."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Meester Rob zei: “Neem de tijd voor elke vraag.”","fout":["Meester Rob zei: “Neem de tijd voor elke vraag”.","Meester Rob zei, “neem de tijd voor elke vraag.”"],"uitleg":"De punt staat binnen de aanhalingstekens. Staat wie het zegt vooraan, dan komt er een dubbele punt en een hoofdletter."},
      {"soort":"vergelijken","vorm":"kies","zin":"Deze oefentoets was minder moeilijk ___ ik dacht.","goed":"dan","fout":["als"],"uitleg":"Minder moeilijk betekent: er is een verschil. Bij een verschil hoort \"dan\"."},
      {"soort":"komma","vorm":"komma","zin":"Toen de bel ging pakten Sara Yusuf en ik snel onze jassen.","komma":[3,5],"uitleg":"Na ging een komma, want daar raken ging en pakten elkaar. Dan een opsomming: een komma na Sara, maar niet vóór en.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"Volgens de juf ___ de vragen over taalverzorging niet moeilijker dan vorig jaar.","goed":"zijn","fout":["is"],"uitleg":"Wat is niet moeilijker? De vragen over taalverzorging. Dat zijn er meer, dus meervoud: zijn. \"De juf\" is niet het onderwerp.","pittig":true}
    ],
    // Dag 85
    [
      {"soort":"komma","vorm":"komma","zin":"Als ik een woord niet ken lees ik de zin nog een keer.","komma":[5],"uitleg":"Twee persoonsvormen: ken en lees. De bijzin staat vooraan, dus na ken een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Ik lees elke avond een kwartier voor het slapengaan.","goed":[1],"uitleg":"De persoonsvorm is \"lees\": Lees ik elke avond een kwartier? In de verleden tijd wordt het \"las\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Joep vroeg hoeveel tijd we nog hadden.","fout":["Joep vroeg hoeveel tijd we nog hadden?","Joep vroeg: hoeveel tijd we nog hadden?"],"uitleg":"De zin vertelt na wat Joep vroeg; het is geen echte vraag. Dus een punt, zonder dubbele punt."},
      {"soort":"congruentie","vorm":"kies","zin":"De vragen in dit oefenboek ___ best lastig.","goed":"zijn","fout":["is"],"uitleg":"Wat is lastig? De vragen in dit oefenboek. Dat zijn er meer, dus meervoud: zijn. \"Dit oefenboek\" is niet het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Ben je,” vroeg oma door de telefoon, “een beetje zenuwachtig voor de toets?”","fout":["“Ben je?” vroeg oma door de telefoon, “een beetje zenuwachtig voor de toets?”","“Ben je,” vroeg oma door de telefoon. “Een beetje zenuwachtig voor de toets?”"],"uitleg":"Oma stelt één vraag in twee stukken. Er komt dus maar één vraagteken, aan het eind, en na door de telefoon een komma met een kleine letter erna.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Ik heb nog nooit zo veel sneeuw gezien.","fout":["Ik heb nog nooit niet zo veel sneeuw gezien.","Ik heb niet nog nooit zo veel sneeuw gezien."],"uitleg":"\"Nooit\" is al een ontkenning. Zet er geen \"niet\" bij, want twee ontkenningen in één zin is fout.","pittig":true}
    ],
    // Dag 86
    [
      {"soort":"komma","vorm":"komma","zin":"Wanneer je twijfelt kies je het antwoord dat het best past.","komma":[2],"uitleg":"Twee persoonsvormen: twijfelt en kies. De bijzin staat vooraan, dus na twijfelt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"De vijver in het park is weer aan het smelten.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"is\". Wat is er aan het smelten? De vijver in het park. \"In het park\" zegt welke vijver, dus het hoort erbij."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Ik heb alle oefentoetsen gemaakt,” vertelde Isa trots.","fout":["“Ik heb alle oefentoetsen gemaakt,” vertelde Isa trots","“Ik heb alle oefentoetsen gemaakt.” vertelde Isa trots."],"uitleg":"Gaat de zin na de aanhaling verder, dan komt er een komma, geen punt. Aan het eind van de hele zin hoort een punt."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"De vriendin met ___ ik altijd oefen, is ziek.","goed":"wie","fout":["die"],"uitleg":"Na een voorzetsel zoals \"met\" gebruik je voor een persoon \"wie\": de vriendin met wie ik oefen."},
      {"soort":"komma","vorm":"komma","zin":"“Als je moe wordt mag je even naar buiten kijken” zei de juf.","komma":[3,9],"uitleg":"Na wordt een komma, want daar raken wordt en mag elkaar. Na kijken eindigt wat de juf zegt, dus daar komt ook een komma.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Na de oefentoets vergeleken de leerlingen van groep 8 hun antwoorden met elkaar.","goed":[4,5,6,7,8],"uitleg":"De persoonsvorm is \"vergeleken\". Wie vergeleken hun antwoorden? De leerlingen van groep 8. \"Hun antwoorden\" worden vergeleken, dus dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 87
    [
      {"soort":"komma","vorm":"komma","zin":"Lisa Ravi en ik oefenen samen in de pauze.","komma":[0],"uitleg":"Een opsomming van wie er oefent: een komma na Lisa, maar niet vóór en."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Mijn moeder helpt mij elke avond met oefenen.","goed":[2],"uitleg":"De persoonsvorm is \"helpt\": Helpt mijn moeder mij elke avond? In de verleden tijd wordt het \"hielp\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Vergeet morgen je etui niet! Zonder potlood kun je niets.","fout":["Vergeet morgen je etui niet? Zonder potlood kun je niets.","Vergeet morgen je etui niet! zonder potlood kun je niets."],"uitleg":"Vergeet je etui niet is een waarschuwing, geen vraag: een uitroepteken. De volgende zin begint met een hoofdletter."},
      {"soort":"vergelijken","vorm":"kies","zin":"Ik ben nu veel sneller met ontleden ___ in december.","goed":"dan","fout":["als"],"uitleg":"Sneller betekent: er is een verschil. Bij een verschil hoort \"dan\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Morgen is de laatste oefendag,” zei de juf, “en daarna gaan we het echt doen.”","fout":["“Morgen is de laatste oefendag,” zei de juf, “En daarna gaan we het echt doen.”","“Morgen is de laatste oefendag,” zei de juf. “en daarna gaan we het echt doen.”"],"uitleg":"De juf zegt één zin, in tweeën geknipt. Na zei de juf komt een komma en gaat haar zin verder met een kleine letter: en.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"De sneeuwpop die de kinderen van groep 3 hebben gemaakt, ___ al half gesmolten.","goed":"is","fout":["zijn"],"uitleg":"Wat is er gesmolten? De sneeuwpop. Dat is er één, dus enkelvoud: is. De kinderen van groep 3 staan in het stukje met \"die\" ertussen en zijn niet het onderwerp.","pittig":true}
    ],
    // Dag 88
    [
      {"soort":"komma","vorm":"komma","zin":"Fijn weekend Tim!","komma":[1],"uitleg":"Tim wordt aangesproken, aan het eind van de zin. De komma komt vóór de aanspreking."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"De kinderen van groep 8 hebben de hele week hard geoefend.","goed":[0,1,2,3,4],"uitleg":"De persoonsvorm is \"hebben\". Wie hebben er geoefend? De kinderen van groep 8. \"Van groep 8\" zegt welke kinderen, dus het hoort erbij."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Papa vroeg: “Hoe ging de oefentoets vandaag?”","fout":["Papa vroeg “Hoe ging de oefentoets vandaag?”","Papa vroeg: “Hoe ging de oefentoets vandaag”?"],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt. Het vraagteken hoort bij papa’s vraag, dus binnen de aanhalingstekens."},
      {"soort":"congruentie","vorm":"kies","zin":"Elke vraag in de oefentoetsen ___ een uitleg achter in het boekje.","goed":"heeft","fout":["hebben"],"uitleg":"Wat heeft een uitleg? Elke vraag. Dat is steeds één vraag, dus enkelvoud: heeft. \"De oefentoetsen\" is niet het onderwerp."},
      {"soort":"komma","vorm":"komma","zin":"“Als ik zo blijf oefenen lukt het vast” zei ik tegen papa.","komma":[4,7],"uitleg":"Na oefenen een komma, want daar raken blijf en lukt elkaar. Na vast eindigt wat ik zeg, dus daar komt ook een komma.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Omdat ik zo goed heb geoefend, ben ik helemaal niet zenuwachtig.","fout":["Omdat ik zo goed heb geoefend, ik ben helemaal niet zenuwachtig.","Omdat ik heb zo goed geoefend, ben ik helemaal niet zenuwachtig."],"uitleg":"In de bijzin met \"omdat\" staan de werkwoorden achteraan: omdat ik zo goed heb geoefend. Daarna komt eerst de persoonsvorm: ben ik.","pittig":true}
    ]
  ]
};

// Voor de app staan ze bij de rest van de taalstof, op hun eigen dag.
if (typeof MOCHI_SPELLING !== 'undefined' && !MOCHI_SPELLING.zinnen) {
  MOCHI_SPELLING.zinnen = Array.from({ length: MOCHI_SPELLING.werkwoorden.length }, (_, d) => MOCHI_ZINNEN.dagen[d - MOCHI_ZINNEN.vanaf] || []);
}

if (typeof module !== 'undefined') { module.exports = { MOCHI_ZINNEN }; }
