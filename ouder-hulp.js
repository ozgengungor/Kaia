/*
 * Mochi — "Zo help je": tips voor ouders bij elke regelkaart (mochi-uitleg.js).
 *
 * Op de ouderpagina staat bij elke fout van Mochi de uitleg van die vraag en
 * de regelkaart. Deze tips gaan over het helpen zelf: wat je kunt vragen,
 * waar het vaak misgaat en een kort oefeningetje voor thuis. Dezelfde
 * sleutels als MOCHI_REGELS.
 */

const MOCHI_OUDERHULP = {
  werkwoorden: {
    tt: 'Laat je kind niet raden, maar hardop de stappen zeggen: "Wie doet het? Hij. Dus stam + t." De vervangtruc met "lopen" werkt bijna altijd: hoor je loopt, dan komt er een t. Oefen thuis met zinnen over het gezin: "Papa (worden) moe", "(worden) jij ook moe?"',
    vt: "Vraag eerst naar de stam, en pas daarna naar 't kofschip. De meeste fouten ontstaan doordat een kind luistert in plaats van de stam opschrijft. Laat bij twijfel de stam echt opschrijven en de laatste letter omcirkelen.",
    dd: 'Kinderen schrijven hier vaak één d of t, omdat ze er maar één horen. Laat de stam opschrijven en zeg: "Er gaat niets af, alleen -de of -te erbij." Een rijtje voor thuis: antwoorden, praten, branden, zetten.',
    'vt-sterk': 'Vraag: "Verandert de klank?" (vinden → vond). Zo ja, dan komt er niets achter. De klassieker is "werdt": een sterk werkwoord in de verleden tijd krijgt nooit een t. Noem samen tien sterke werkwoorden op in de verleden tijd.',
    vd: 'Laat je kind eerst zoeken of er heeft, hebben, is of zijn in de zin staat. Dan is het een voltooid deelwoord. Verlengen helpt: "de gefietste route" laat de t horen. Oefen met "ik heb gisteren …" en een werkwoord naar keuze.',
    bijv: 'Vraag: "Zegt dit woord iets over een ding?" (de verbrande taart). Dan is het geen verleden tijd en komt er geen extra d of t bij. Leg samen het verschil uit tussen "zij verbrandde de taart" en "de verbrande taart".',
    engels: 'Het helpt om te zeggen: "Doe net of het een Nederlands woord is." Laat de stam opschrijven (download, update) en kijk dan naar de laatste klank. Engelse werkwoorden komen vaak terug in de toets, dus noem samen wat voorbeelden uit games en apps.',
    val: 'Dit zijn de zinnen waarbij ook volwassenen twijfelen. Laat je kind de zin hardop lezen en vragen: "Wie is het onderwerp precies?" Bij "je" vragen: "Betekent het jij of jouw?" Rustig en zonder tijdsdruk gaat hier al veel beter.'
  },
  woorden: {
    klankgroepen: 'Klap het woord samen in stukjes (bo-men, bom-men) en vraag: "Hoor je aan het eind van het stukje een lange of een korte klank?" Een korte klank krijgt een dubbele medeklinker. Laat je kind bij twijfel zelf klappen voordat het schrijft.',
    'ei-ij': 'Hier is geen regel: het is onthouden. Wat helpt is een familiewoord zoeken dat je kind zeker weet. Maak eventueel samen een lijstje met de woorden die steeds fout gaan en lees het een paar dagen hardop.',
    'au-ou': 'Ook dit is onthouden. Familiewoorden helpen (koud → kou). Leg de woorden die fout gaan op een briefje op de koelkast; zien werkt beter dan horen.',
    'g-ch': 'Laat je kind het woord langer maken (dag → dagen). Voor een t is het bijna altijd ch (nacht, licht). Dat is een makkelijk ezelsbruggetje om samen te herhalen.',
    '-tie': 'Begin met -tie; dat is bijna altijd goed. Er zijn maar een paar uitzonderingen (televisie, provincie). Die kun je samen opschrijven en een paar keer lezen.',
    '-ig-lijk-isch': 'Je hoort "ug" of "luk", maar je schrijft -ig en -lijk. Hoor je "ies" aan het eind, dan is het -isch. Zeg samen een paar woorden en laat je kind het einde opschrijven.',
    'c-k-s': 'Leenwoorden houden vaak hun c. Vraag: "Komt dit woord uit het Engels of Frans?" Woordbeeld helpt: lees samen een paar woorden met c (camping, concert, centrum).',
    leenwoord: 'Bij leenwoorden is er geen regel. Vraag of je kind het woord ergens heeft gezien (op een verpakking, in een game). Opschrijven en een paar keer lezen werkt beter dan alleen spellen.',
    dubbel: 'Laat het woord in klankgroepen klappen en kijk naar elk stukje apart. Lange woorden zijn vaak samenstellingen: splits ze in de losse woorden.',
    'tussen-n': 'Vraag: "Wat is het meervoud van het eerste woord? Alleen op -en?" Dan komt de n ook in de samenstelling (pannen → pannenkoek). Noem samen een paar samenstellingen en kijk naar het eerste deel.',
    'tussen-s': 'Hoor je een s tussen de twee woorden? Dan schrijf je hem (stadsplattegrond). Laat je kind de samenstelling langzaam uitspreken en de delen benoemen.',
    meervoud: "Vraag: \"Hoe klinkt het meervoud?\" Op -en of -s. Een 's komt na a, i, o, u of y aan het eind, anders lees je het verkeerd (auto's, menu's, baby's). Laat je kind het meervoud eerst zeggen en dan schrijven.",
    verkleinwoord: 'Laat je kind het verkleinwoord hardop zeggen: -tje, -je, -pje, -etje of -kje? Hoor je het, dan kun je het schrijven. Let op de klinker die verandert of verdubbelt: balletje, raampje.',
    hoofdletter: 'Hoofdletters komen aan het begin van een zin, bij namen (personen, plaatsen, landen, talen, feestdagen) en aan het begin van wat iemand zegt. Dagen, maanden en seizoenen krijgen géén hoofdletter. Zoek samen de hoofdletters in een stukje uit de krant.',
    apostrof: "De apostrof staat op de plek van weggelaten letters (des avonds → 's avonds), altijd vóór de s. Begint een zin ermee, dan blijft 's klein en krijgt het woord erna de hoofdletter: 's Avonds lees ik. Oefen met 's morgens, 's middags, 's nachts.",
    bijvoeglijk: 'Vraag: "Zegt dit woord iets over een ding?" Dan krijgt het vaak een -e (de grote hond). Let op de klinker en medeklinker die daarbij kunnen veranderen (groot → grote, wit → witte).',
    weetwoord: 'Weetwoorden moet je onthouden; er is geen regel. Schrijf de woorden die fout gingen op en laat je kind ze een paar dagen achter elkaar overschrijven of in een zin gebruiken.',
    trema: 'Het trema laat zien dat er een nieuwe klankgroep begint (ruïne, egoïst). Klap het woord in stukjes: begint een stukje met een klinker die anders aan de vorige zou plakken? Dan een trema.',
    koppelteken: 'Een koppelteken komt tussen twee klinkers die anders verkeerd gelezen worden (zee-egel) en bij aardrijkskunde-samenstellingen (Noord-Holland). Lees het woord zonder streepje voor en hoor hoe raar het klinkt.'
  },
  rekenen: {
    getallen: 'Schrijf het getal samen in een tabel met D, H, T, E (duizendtallen, honderdtallen …). Vraag: "Wat is dit cijfer waard op deze plek?" Grote getallen hardop voorlezen helpt ook.',
    afronden: 'Vraag eerst: "Op wat moet je afronden: tientallen, honderdtallen?" Laat je kind het cijfer erachter omcirkelen: 5 of meer = omhoog. Bij schatten: "Klopt mijn antwoord ongeveer?"',
    bewerkingen: 'Laat je kind de tussenstappen opschrijven in plaats van alles uit het hoofd. Vraag: "Kan het handiger?" (bijvoorbeeld 25 × 4 eerst). Bij de volgorde: eerst keer en delen, dan plus en min.',
    kommagetallen: 'Laat de komma\'s onder elkaar zetten bij optellen en aftrekken. Gebruik geld als hulp: 2,5 is twee euro vijftig. Vraag bij elk antwoord: "Kan dit ongeveer kloppen?"',
    breuken: 'Teken de breuk (een pizza of een strook). Vraag: "In hoeveel stukken is het verdeeld, en hoeveel heb je?" Bij een breuk van een getal: eerst delen door de noemer, dan keer de teller.',
    procenten: 'Begin altijd bij 10% (delen door 10) en 1%. Daar kun je alles mee bouwen: 25% = de helft van de helft. Rekenen met kortingen in de winkel is een goede oefening.',
    verhoudingen: 'Zet de getallen samen in een verhoudingstabel. Vraag: "Waarmee doe je keer of gedeeld, en doe je dat in beide rijen?" Recepten omrekenen (voor 2 of 6 personen) is perfect om te oefenen.',
    schaal: 'Vraag: "1 cm op de kaart is hoeveel in het echt?" Zet het in een verhoudingstabel en reken daarna pas om naar meters of kilometers. Een echte kaart of een plattegrond erbij maakt het concreet.',
    snelheid: 'Gebruik een tabel met afstand en tijd. Vraag: "Hoeveel km in één uur?" Reken samen een autoritje of fietstocht uit.',
    tijd: 'Laat je kind tijd uitrekenen in stappen (eerst tot het hele uur, dan verder) in plaats van aftrekken als gewone getallen: een uur heeft 60 minuten, niet 100. Een klok of dienstregeling erbij helpt.',
    eenheden: 'Teken samen de "trap" van km, hm, dam, m, dm, cm, mm. Elke stap is × 10 of : 10. Vraag: "Wordt het getal groter of kleiner als de maat kleiner wordt?"',
    meetkunde: 'Vraag: "Moet je om de vorm heen (omtrek), de vloer bedekken (oppervlakte) of de doos vullen (inhoud)?" Laat het meten met echte dingen in huis: de tafel, een doos.',
    gemiddelde: 'Gemiddelde = alles bij elkaar optellen en dan delen door het aantal. Laat je kind eerst tellen hoeveel getallen er zijn. Controle: het antwoord ligt altijd tussen het kleinste en het grootste getal.',
    verbanden: 'Laat je kind eerst hardop zeggen wat er in de tabel of grafiek staat (wat staat er in de kolommen, welke eenheid?). Pas daarna de vraag lezen. Bij patronen: "Wat verandert er steeds?"',
    waarom: 'Bij deze vragen gaat het om redeneren, niet om rekenen. Vraag: "Waarom klopt dit?" en laat je kind het uitleggen. Een voorbeeld met kleine getallen maakt het vaak duidelijk.'
  },
  lezen: {
    informatie: 'Vraag: "Waar in de tekst staat het?" en laat je kind het met de vinger aanwijzen. Het antwoord staat in de tekst; gokken op wat je zelf weet gaat vaak mis.',
    woord: 'Laat je kind de zin ervoor en erna lezen en vragen: "Welk ander woord past hier?" Vul de antwoordmogelijkheden in de zin in en lees hem hardop.',
    bedoeling: 'Vraag: "Wil de schrijver je iets leren, overtuigen, vermaken of iets laten doen?" Bespreek dat aan de hand van echte teksten in huis: een reclame, een recept, een nieuwsbericht.',
    conclusie: 'Vraag: "Waaraan zie je dat in de tekst?" Een conclusie moet je kunnen onderbouwen met een zin uit de tekst. Laat je kind die zin zoeken.',
    beeldspraak: 'Vraag: "Is dit echt zo, of is het een vergelijking?" Bedenk samen wat er werkelijk bedoeld wordt. Spreekwoorden en uitdrukkingen aan tafel zijn een leuke oefening.',
    verband: 'Laat je kind de signaalwoorden omcirkelen (maar, omdat, daarom, toen). Vraag: "Wat is de oorzaak en wat het gevolg?" of "Wat gebeurde eerst?"',
    verwijswoord: 'Vraag: "Naar wie of wat verwijst dit woord?" en laat het in de zin ervoor zoeken. Vervang het verwijswoord door je antwoord: klopt de zin dan nog?',
    schema: 'Laat je kind eerst de kopjes van de tabel lezen voordat het de vraag leest. Vraag: "In welke rij en welke kolom moet je kijken?" Een echte dienstregeling of tv-gids helpt.',
    personage: 'Vraag: "Hoe voelt deze persoon zich, en waaraan zie je dat?" Laat je kind de zin aanwijzen. Gevoelens staan vaak niet letterlijk in de tekst.',
    hoofdgedachte: 'Vraag: "Waar gaat de hele tekst over, in één zin?" Titel, eerste en laatste alinea geven vaak het antwoord. Een detail uit één alinea is meestal niet de hoofdgedachte.',
    opbouw: 'Laat je kind per alinea in een paar woorden zeggen waar die over gaat. Dan zie je de opbouw (inleiding, kern, slot) vanzelf.',
    mening: 'Vraag: "Kun je dit controleren (feit) of vindt iemand dit (mening)?" Woorden als vind, denk, mooi, beter wijzen vaak op een mening.',
    vergelijken: 'Laat je kind per tekst eerst in één zin zeggen waar het over gaat. Daarna: "Wat is hetzelfde en wat is anders?" Een tabelletje met twee kolommen helpt.'
  },
  zinnen: {
    komma: 'Laat je kind de zin hardop lezen. Waar je een kleine pauze hoort, staat vaak een komma, maar controleer met de regel: tussen opsommingen, tussen twee persoonsvormen, na een bijzin vooraan.',
    aanhalingstekens: 'Vraag: "Wat zegt iemand precies?" Dat staat tussen de aanhalingstekens. Let op de dubbele punt of komma ervoor en de hoofdletter aan het begin van het gezegde.',
    leestekens: 'Laat je kind de zin hardop voorlezen met de juiste toon: vraag, uitroep of gewone mededeling. De dubbele punt komt vóór een opsomming of uitleg.',
    persoonsvorm: 'De truc: zet de zin in een andere tijd (nu ↔ vroeger) of maak er een vraag van. Het woord dat verandert of vooraan komt, is de persoonsvorm. Oefen met zinnen uit een leesboek.',
    onderwerp: 'Zoek eerst de persoonsvorm en vraag dan: "Wie of wat + persoonsvorm?" Laat je kind controleren: verandert de persoonsvorm als het onderwerp meervoud wordt?',
    voornaamwoord: '"Hun" komt nooit vooraan als onderwerp: zíj hebben, niet hun hebben. "Die" of "dat" hangt af van de/het: de fiets die, het huis dat. Laat je kind de/het eerst bepalen.',
    vergelijken: 'Bij een verschil gebruik je "dan" (groter dan), bij gelijk "als" (even groot als). Vraag: "Is het hetzelfde of anders?"',
    congruentie: 'Zoek samen het onderwerp en vraag: "Eén of meer?" Bij lange zinnen staat het onderwerp soms ver van de persoonsvorm; laat je kind de tussenzin even wegdenken.',
    zinsbouw: 'Laat je kind de zin hardop lezen: klinkt hij goed en loopt hij lekker? Kijk of er een woord dubbel staat of mist. Vraag: "Hoe zou je het zeggen?"'
  }
};

if (typeof module !== 'undefined') { module.exports = { MOCHI_OUDERHULP }; }
