# Oefenen met Kaia 🦫, Pluis 🐰, Wolkje 🐑 en Mochi 🐼

Een kleine webapp voor twee groepen van de Nederlandse basisschool, en om te
leren knutselen. Het startscherm vraagt eerst **wie** er gaat oefenen:

- **Groep 8** oefent **begrijpend lezen**, **spelling**, **taalverzorging** en
  **dictee** met Kaia de capybara. Ze introduceert de tekst of de regel, geeft
  hints, legt fouten uit, leest het dictee voor en juicht mee.
- **Groep 5** speelt **spellingspelletjes** met Pluis het konijn. Pluis
  beweegt (oren, neus, knipperen), huppelt bij een goed antwoord en krijgt voor
  elk goed woord een wortel.
- **Knutselen** is voor iedereen: stap voor stap **leren haken** met Wolkje
  het schaap.
- **Toetstraining** is een dagplan van twee weken met Mochi de panda: elke dag
  een halfuur oefenen voor alle Boom-toetsen van groep 8.

## Draaien

De app is puur HTML/CSS/JS zonder build-stap en zonder dependencies. Er hoeft
niets geïnstalleerd te worden:

```bash
npm start                      # http://localhost:3000
# of met wat je maar bij de hand hebt:
python3 -m http.server 8000    # http://localhost:8000
```

`server.js` is een statische server van 40 regels op alleen Node-standaard­modules,
zodat de app ook zo naar Railway (of iets anders met `npm start`) kan.

## Groep 5: de spelletjes met Pluis

Het kind kiest eerst een **spel**, daarna een **woordpakket**, en speelt dan een
ronde van acht woorden. Alle vier de spellen werken met alle pakketten.

| Spel | Wat het kind doet |
| --- | --- |
| 🥕 Wortelkeuze | Pluis zegt het woord; kies de wortel met het stukje dat in het gat hoort (`tr__n`: ei of ij). |
| 🧱 Woordbouwer | Pluis zegt het woord; bouw het met blokjes. Er ligt één blokje te veel (de `ij` naast de `ei`). Twee pogingen. |
| ⚡ Flitswoord | Het woord is heel even te zien en moet daarna uit het hoofd getypt worden. Eén keer extra kijken mag. |
| 🎧 Luisterwoord | Dictee: Pluis zegt het woord met een zin erbij, het kind typt het woord. |

| Woordpakket | Soort | Woorden |
| --- | --- | --- |
| ei of ij | weetwoorden | 16 |
| au of ou | weetwoorden | 16 |
| d of t aan het eind | langer maken | 16 |
| ng of nk | luisterwoorden | 16 |
| Eén of twee medeklinkers | klankgroepen | 16 |
| sch of schr | luisterwoorden | 15 |
| eeuw, ieuw of uw | regelwoorden | 12 |
| aai, ooi of oei | regelwoorden | 16 |
| ch of g voor de t | regelwoorden | 12 |
| ig of lijk | regelwoorden | 12 |
| Klein maken: je, tje of pje | regelwoorden | 12 |

Een ronde is acht woorden uit het pakket, elke keer andere. Bij "ig of lijk"
staan ook de foute schrijfwijzen `ug` en `luk` tussen de keuzes, want daar zit
de moeilijkheid.

Onder de spellen staan twee **dictees**, zoals op school: de woorden komen
door elkaar uit alle pakketten en er wordt pas aan het eind nagekeken.

| Dictee | Hoe het gaat |
| --- | --- |
| 📝 Woorddictee | Tien woorden, eerlijk verdeeld over de pakketten. Na afloop staat erbij uit welk pakket een fout woord kwam, met het advies dat pakket nog eens te oefenen. |
| ✏️ Zinnendictee | Vijf hele zinnen. Alle woorden goed én een punt is 1 punt; woorden goed maar de punt vergeten is een half punt. Een vergeten hoofdletter kost geen punten, maar Pluis zegt het er wel bij. Foute woorden worden onderstreept. |

Voor het zinnendictee worden de dicteezinnen van de woorden hergebruikt. Een
zin met een naam of een te lastig woord erin krijgt `zinDictee: false` en doet
dan niet mee.

Een woord is 1 punt, een half punt als het pas in de tweede poging (of na extra
kijken) goed gaat, en anders 0. Bij een fout legt Pluis de regel van het pakket
uit; bij d/t maakt Pluis het woord langer (hond → honden). De sterren gaan per
spel + pakket en de wortels tellen door. De voortgang van groep 5 staat los van
die van groep 8, zodat de een nooit de sterren van de ander wist.

Elk woord heeft een eigen dictee-opname ("Trein. De trein rijdt naar Utrecht.").
Die wordt in de spellen altijd afgespeeld, ook als de voorleesknop uit staat:
het gesproken woord hoort bij het spel. De voorleesknop bepaalt alleen of Pluis
ook de uitleg en de tips voorleest.

Een woord schrijf je in `groep5.js` als `'tr[ei]n'`: het stuk tussen de haken is
het lastige stukje. Let er bij een nieuw woord op dat het gat maar op één manier
een woord oplevert (`h[aai]` en `h[ooi]` samen in één pakket is dubbelzinnig).
De naam van het konijn staat bovenaan dat bestand (`konijn: 'Pluis'`).

## Groep 8: hoe het werkt voor het kind

Bovenaan het startscherm kiest het kind eerst **📖 Lezen**, **✍️ Spelling**,
**📝 Taal** (taalverzorging) of **🎧 Dictee**. Die keuze wordt onthouden. De
eerste drie vormen zijn bijna hetzelfde; spelling en taal werken precies gelijk.
Het dictee gaat anders en staat [hieronder](#groep-8-dictee).

| | Lezen | Spelling / Taal |
| --- | --- | --- |
| 1. Kiezen | een tekst | een regel |
| 2. Voorbereiden | de tekst lezen, moeilijke woorden aanklikken | de regelkaart van Kaia lezen (stappen, voorbeelden, "let op") |
| 3. Vragen | met de tekst terug te kijken in een lade | met de regel terug te kijken in een lade |
| 4. Resultaat | 0 tot 3 sterren + overzicht per vraag | idem |

Per vraag is er een hint van Kaia en na het nakijken altijd uitleg, ook als het
antwoord goed was. De beste score per oefening wordt bewaard in `localStorage`;
de sterrenteller op het startscherm telt per oefenvorm.

Extra's in de bovenbalk: lettergrootte in drie stappen en een voorleesknop.
De leesteksten, regelkaarten en hints worden voorgelezen met een opgenomen stem
(zie [Voorleesaudio](#voorleesaudio-elevenlabs)); vragen en uitleg gebruiken de
Nederlandse stem van de browser, als die er is. Bij spelling leest Kaia de
meerkeuze-antwoorden expres *niet* voor — "word" en "wordt" klinken immers
precies hetzelfde. Bij taalverzorging geldt hetzelfde: een komma meer of
minder hoor je niet.

## Wat er nu in zit

**Lezen** — zes teksten met in totaal 39 vragen:

| Tekst | Soort | Vragen |
| --- | --- | --- |
| De wolf is terug in Nederland | informatief | 7 |
| Waarom gapen aanstekelijk is | informatief | 6 |
| Moet de smartphone de klas uit? | meningtekst | 7 |
| De sleutel van de vuurtoren | verhalend | 6 |
| Hoe bijen elkaar de weg wijzen | informatief | 7 |
| De sponsorloop | verhalend | 6 |

Geoefende vaardigheden: hoofdgedachte, verwijswoorden, woordbetekenis uit de
context, signaalwoorden, feit of mening, tekstdoel, argumenten herkennen,
tussen de regels lezen, conclusies trekken, volgorde in een tekst, personages
begrijpen en de boodschap van een verhaal.

**Spelling** — dertien regels met in totaal 104 vragen:

| Regel | Soort | Vragen |
| --- | --- | --- |
| Verdubbelen of verenkelen | klanken | 8 |
| Werkwoorden in de tegenwoordige tijd | werkwoorden | 8 |
| 't Kofschip: -te of -de | werkwoorden | 8 |
| Voltooid deelwoord: -d of -t | werkwoorden | 8 |
| Woorden die je anders schrijft dan je hoort | woorden | 8 |
| Samenstellingen, trema en koppelteken | woorden | 8 |
| Verleden tijd met tt of dd | werkwoorden | 8 |
| Meervoud: -s of -'s | woorden | 8 |
| Verkleinwoorden: -je, -tje, -pje of -etje | woorden | 8 |
| Leenwoorden uit het Frans en het Engels | woorden | 8 |
| Ei of ij, au of ou | klanken | 8 |
| Het verbrande ei: deelwoord vóór een naamwoord | werkwoorden | 8 |
| Engelse werkwoorden: gemaild en geskatet | werkwoorden | 8 |

**Taalverzorging** — negen regels met in totaal 54 vragen:

| Regel | Soort | Vragen |
| --- | --- | --- |
| Hoofdletters: wanneer wel en wanneer niet | hoofdletters | 6 |
| Punt, vraagteken, uitroepteken en komma | leestekens | 6 |
| Aanhalingstekens: wie zegt wat? | leestekens | 6 |
| Woordsoorten: wat voor woord is het? | grammatica | 6 |
| Zinsdelen: persoonsvorm, onderwerp en meer | grammatica | 6 |
| Lastige woordparen: als of dan, hun of zij | woordkeuze | 6 |
| Trappen van vergelijking: groot, groter, grootst | grammatica | 6 |
| Signaalwoorden: maar, want en dus | woordkeuze | 6 |
| Spreekwoorden en uitdrukkingen | woordenschat | 6 |

Omdat de app een invulantwoord nakijkt zonder op hoofdletters en leestekens
aan het eind te letten, zijn de vragen over hoofdletters en leestekens
meerkeuze- of sorteervragen.

## Groep 8: dictee

Kaia leest voor, het kind schrijft op, en er wordt pas aan het eind nagekeken.
Het woord of de zin wordt altijd uitgesproken, ook als de voorleesknop uit
staat; "Luister nog een keer" mag zo vaak als nodig.

| Dictee | Hoe het gaat |
| --- | --- |
| 📝 Groot woorddictee | Vijftien woorden, eerlijk verdeeld over alle pakketten. Kaia zegt het woord en een zin waar het in zit ("Wordt. Mijn zusje wordt later dierenarts."); het kind typt alleen het woord. |
| ✏️ Zinnendictee | Acht hele zinnen. |
| Eén dictee per pakket | Tien woorden van één soort, om gericht te oefenen. |

De veertien pakketten, elk met twaalf of dertien woorden (dus elke keer een
ander dictee): verdubbelen en verenkelen, tegenwoordige tijd, verleden tijd,
voltooid deelwoord, -tie/-isch/-lijk/-ig, samenstellingen met trema en
koppelteken, verleden tijd met tt of dd, meervoud op -s of -'s,
verkleinwoorden, leenwoorden, ei/ij en au/ou, het deelwoord vóór een naamwoord
(de verbrande pizza), Engelse werkwoorden (geskatet, gemaild) en instinkers
(onmiddellijk, sowieso).

Nakijken:

- **Woord**: goed is 1 punt; alleen een trema of accent vergeten (`cafes`) is
  een half punt. Hoofdletters tellen niet, en een krullende apostrof van de
  tablet (`auto’s`) is gewoon goed.
- **Zin**: alle woorden goed én het leesteken aan het eind is 1 punt. Een half
  punt als alleen het leesteken niet klopt, of als er precies één woord fout
  is. Komma's tellen niet mee. Een vraag moet op een vraagteken eindigen.
  Hoofdletters kosten geen punten; Kaia zegt er na afloop wel iets over.

Na afloop staat bij elk fout woord de regel in het kort, en Kaia noemt de
spellingregels die het kind nog eens kan oefenen: een pakket verwijst met
`regel` naar de bijbehorende regel in `spelling.js`.

Een pakket toevoegen = een object aan `pakketten` in `dictee.js` plakken. Let
bij een zin op dat je hem maar op één manier kunt opschrijven: geen getallen
(acht of 8?), geen namen van mensen en geen `één` met accenten. Zo'n zin kan
met `zinDictee: false` buiten het zinnendictee blijven.

## Knutselen: leren haken met Wolkje

Het eerste plan is **Leren haken**: dertien lessen op volgorde, van de spullen
die je nodig hebt tot een ronde onderzetter.

| # | Les | Soort |
| --- | --- | --- |
| 1 | Wat heb je nodig? | Basis |
| 2 | Naald en draad vasthouden | Basis |
| 3 | De beginlus | Basis |
| 4 | Lossen | Steek |
| 5 | Project: een armbandje | Project |
| 6 | Halve vasten | Steek |
| 7 | Vasten | Steek |
| 8 | Keren: een lapje van vasten | Steek |
| 9 | Afhechten en draadjes wegwerken | Basis |
| 10 | Stokjes | Steek |
| 11 | Een haakpatroon lezen | Basis |
| 12 | In de rondte: de magische ring | Steek |
| 13 | Project: een ronde onderzetter | Project |

Daarna volgt **Leuke haakprojecten**: zes projecten die steeds iets moeilijker
worden, met onderweg één nieuwe steek (minderen).

| # | Project | Wat je oefent |
| --- | --- | --- |
| 1 | Een sjaaltje voor je knuffel | vasten, kleur wisselen, franjes |
| 2 | Een gehaakt bloemetje | magische ring, een toer sluiten, stokjes |
| 3 | Een boekenlegger met een kwastje | stokjes heen en weer, een kwastje maken |
| 4 | Nieuwe steek: minderen | 2 vasten samen haken |
| 5 | Een slinger met vlaggetjes | minderen aan twee kanten |
| 6 | Een knuffelbal met een gezichtje | meerderen, minderen, vullen, borduren |

Zo gaat een les:

- **Stap voor stap**, één stap tegelijk in grote letters, zodat je kunt
  meedoen met je handen vol wol. Bij een stap staat soms een tip of het
  **haakteken** van de steek (ovaaltje, bolletje, kruisje, T).
- Bij sommige lessen staat een **haakschema**, dat de app zelf tekent: heen en
  weer (het lapje) of in de rondte (de onderzetter).
- Bij het lapje en de onderzetter staat een **teller** voor toeren en steken.
  Die onthoudt de stand per les; bij een nieuwe toer gaan de steken terug naar 0.
- **Lukt het niet?** staat onder elke les, met de bekende beginnersproblemen.
- Na de stappen komen een paar vragen (**Weet je het nog?**), en daarna zeg
  je zelf of de les gelukt is. Er zijn geen sterren: je haakwerk is het bewijs.
  Op het startscherm staat een vinkje bij elke gelukte les en een pijltje bij
  de volgende.

De haaktermen zijn de Nederlandse: losse, halve vaste, vaste, half stokje,
stokje. De les over patronen legt uit dat Engelse patronen andere namen
gebruiken. Een nieuw plan (breien, naaien) is een object in `plannen` in
`knutselen.js`; de structuur staat bovenaan dat bestand.

## Toetstraining met Mochi: van 20 oktober tot de IEP-toets

Een dagplan van **dinsdag 20 oktober 2026 tot en met vrijdag 22 januari 2027**
(95 dagen, ook in het weekend en de vakanties; dag 89–95 zijn er later bij
gekomen, in `mochi-lezen-3.js` en `mochi-taal-3.js`). De eerste 14 dagen waren voor
de Boom-toetsen van begin groep 8; dag 15 tot en met 95 werken toe naar de
IEP-doorstroomtoets in januari. Op het startscherm staan de dagen per week; de
week van vandaag staat open. Elke dag komen alle zeven toetsen aan bod, samen ongeveer 48 minuten.
De tijd is verdeeld naar de vorige uitslag: de meeste tijd gaat naar de C's,
minder naar de B's, en de A krijgt alleen een korte opwarmer.

Sinds 25 oktober is het einddoel de **IEP-doorstroomtoets in januari**. Daarom
zijn vragen bij de tekst, werkwoorden, rekenen en woorden verdubbeld: na de
gewone vragen van de dag komt een even groot blok moeilijkere vragen in
IEP-stijl. Woordrij, hardop lezen en de korte teksten zijn gelijk gebleven.

**Dag 15–88** (`mochi-lezen-2.js`, `mochi-spelling-2.js`): elke dag een nieuwe
hardop-tekst met zes vragen, twee nieuwe korte teksten met elk twee vragen,
tien werkwoordzinnen en acht woorden; rekenen en de woordrij maakt de app zelf.
De onderwerpen volgen de seizoenen (Sint-Maarten, Sinterklaas, kerst, oud en
nieuw) en de tekstsoorten wisselen (informatief, verhalend, betoog, nieuws,
instructie, gedicht; korte teksten met tabellen, roosters en dienstregelingen).
Alle vragen zijn ingedeeld op referentieniveau, net als die van dag 1–14.

**Leren van fouten.** Gaat een vraag fout, dan geeft Mochi meer dan het goede
antwoord: wat er misging in het antwoord van het kind (bijvoorbeeld "je vergat
de t", "je antwoord is 10 keer te groot", met de verschillende letters
gekleurd), de uitleg bij de vraag en een **regelkaart** met de regel,
voorbeelden en een ezelsbruggetje (`mochi-uitleg.js`). Bij werkwoorden, woorden
en rekenen kan het kind meteen **een vergelijkbare oefenvraag** doen; die telt
niet mee voor de score. Na elk onderdeel staan de regels van de fouten nog eens
onder "Dit neem je mee van vandaag".

**Herhaling.** Wat fout ging bij werkwoorden, woorden of rekenen komt terug op
een dag die minstens twee plandagen later is: maximaal twee per onderdeel,
gemarkeerd met 🔁. Goed bij de herhaling: klaar. Weer fout: dan komt hij later
nog eens. Lezen herhaalt niet, want die vragen horen bij de tekst van die dag.
De ouderpagina laat herhalingen in de foutenlijst zien, en het rooster per week.

**🩹 Foutjes van gisteren.** Bovenaan elke dag staan de vragen die op de vorige
oefendag fout gingen, bij alle onderdelen met vragen (ook lezen, met de tekst
erbij), hooguit tien. Is er die dag nog niets gedaan, dan begint de grote knop
hiermee. Het is een extra stap: hij telt niet mee voor "dag klaar", de
herhalingen of de speeltuin, maar levert wel bamboe op. Wat er weer fout gaat,
komt de dag erna opnieuw terug. Wat fout ging staat per plandag in
`voortgang.mis`; voor dagen van vóór deze stap gebruikt Mochi de lijst met
herhalingen.

| # | Onderdeel | Boom-toets | Vorige uitslag | Tijd | Wat het kind doet |
| --- | --- | --- | --- | --- | --- |
| 1 | ⚡ Woordrij | Technisch lezen woorden | B | 2 min | Eén minuut zo veel mogelijk woorden hardop lezen (80 woorden, van kort naar lang). Daarna tikt het kind het laatste woord aan. |
| 2 | 🗣️ Hardop lezen | Technisch lezen tekst | A | 2 min | De tekst van de dag hardop voorlezen met een stopwatch, en zeggen hoe het ging. |
| 3 | 🔍 Vragen bij de tekst | Begrijpend lezen | B | 7 min | Zes vragen over diezelfde tekst; de laatste drie op IEP-niveau (verbanden over alinea's heen, tekststructuur, standpunt, "klopt NIET"). |
| 4 | ✍️ Werkwoorden | Spelling werkwoorden | C | 11 min | Twaalf zinnen met het werkwoord in de goede vorm; de laatste zes vol instinkers. |
| 5 | 🧮 Rekenen | Rekenen-wiskunde | C | 13 min | Tot en met 15 november zestien sommen (per domein een gewone en een IEP-som); vanaf 16 november twaalf: alle acht IEP-sommen en om de dag de helft van de gewone. Met herhalingen hooguit 14. |
| 6 | 📰 Korte teksten | Begrijpend lezen (2012) | C | 5 min | Twee korte teksten (advertentie, recept, bericht, ...) met elk twee vragen. |
| 7 | 🔤 Woorden spellen | Spelling woorden | B | 5 min | Tien woorden: kies de goede schrijfwijze; de laatste vijf moeilijker. |

Elke vraag wordt meteen nagekeken, met een uitleg die de aanpak laat zien.
Bij de werkwoorden telt een hoofdletter niet. Op het startscherm staan de 14
dagen ("Vandaag" is gemarkeerd) en een paar cijfers: hoeveel dagen af zijn,
het beste aantal woorden per minuut en het percentage goed per onderdeel. De
uitslagletters staan alleen hier en in `mochi.js`, niet in beeld.

De werkwoorden volgen een opbouw: tegenwoordige tijd, verleden tijd met
't kofschip, de dubbele d of t, het voltooid deelwoord, de bekende valkuilen
(gebeurt/gebeurd, verbrande/verbrandde), het deelwoord als bijvoeglijk
naamwoord, Engelse werkwoorden, en de laatste dagen alles door elkaar.

De rekensommen staan niet uitgeschreven: `rekensommen.js` maakt ze per dag
met een vaste toevalsgenerator. Een dag heeft dus altijd dezelfde sommen, en
het antwoord en de uitleg zijn uitgerekend in plaats van overgetypt. De acht
domeinen zijn getallen, bewerkingen, kommagetallen, breuken, procenten,
verhoudingen (schaal, recepten, snelheid), meten (lengte, inhoud, gewicht,
tijd) en meetkunde en verbanden (oppervlakte, omtrek, inhoud, gemiddelde,
een tabel lezen). Vanaf dag 6 en dag 11 worden de getallen groter. Na elke
gewone som komt een IEP-som uit hetzelfde domein: meer stappen en terugrekenen
(prijs vóór korting, hele groep uit een breuk, taxirit terugrekenen),
volgorde van bewerkingen, schatten, ongelijknamige breuken, m² naar cm²,
snelheid, prijs per stuk vergelijken en tijd over middernacht. Die hebben een
eigen toevalsgenerator, zodat de gewone sommen van een dag niet veranderd zijn. Een
antwoord mag met een komma of een punt (`2,5`, `2.5`, `€ 12,50`).

**Referentieniveaus.** Elke vraag van Mochi is ingedeeld volgens het
Referentiekader taal en rekenen (taal 1F/2F, rekenen 1F/1S) en de
SLO-concretisering rekenen 1F/1S: domein, niveau, bij rekenen de laag
(paraat, functioneel, weten waarom) en de descriptor letterlijk uit het
referentiekader, met paginanummer. Dat staat in `mochi-niveaus.js`;
`niveaus.js` zoekt het label op. De app stuurt het niveau mee met elk
antwoord, en de ouderpagina laat per onderdeel zien hoe het gaat op 1F en op
het streefniveau eind groep 8 (2F/1S, met de paar 3F/2F-vragen erbij). Onder de
tien antwoorden staat een percentage grijs: dan zegt het nog weinig. Het kind
ziet hier niets van.

Mochi leest niets voor: bij lezen hoort het kind zelf te lezen.

### Vanaf 7 december: een tandje moeilijker, met de basis erbij

Vanaf dag 49 (maandag 7 december) tot het eind van het plan is Mochi wat
pittiger, en komt de basis uit de eerste twee weken elke dag terug. Dagen die
al geweest zijn, blijven precies hetzelfde.

| Onderdeel | Wat er anders is |
| --- | --- |
| ✍️ Werkwoorden | Eerst twee 🧱 **basiszinnen** uit dag 1–14, dan de tien van vandaag, dan twee 🔥 **extra pittige** (onderwerp ver weg of achter de persoonsvorm, *wordt u*, *gebeurt/gebeurd* in één zin, *verwachtten*, sterke werkwoorden op d/t). 14 zinnen, ± 13 min. |
| 🔤 Woorden | Twee 🧱 basiswoorden, de acht van vandaag en twee 🔥 extra pittige (lange leenwoorden, trema en koppelteken, tussen-n in lange samenstellingen). 12 woorden, ± 6 min. |
| 🧮 Rekenen | Nog steeds 12 sommen: alle acht IEP-sommen, twee 🧱 gewone sommen als basis en twee 🔥 **plus-sommen** (een breuk van wat over is, procenten én een breuk, terugrekenen, onder nul, prijs per liter vergelijken). Per domein draait het mee: om de vier dagen krijgt elk domein beide. |
| ⚡ Woordrij | Nog steeds 80 woorden, maar 8 korte in plaats van 20; meer lange en moeilijke. |

De basisvragen lopen in een vaste volgorde door alle werkwoordzinnen en
woorden van dag 1–14, met de soorten om en om (tegenwoordige tijd, verleden
tijd, dubbele d, voltooid deelwoord, ...), zodat elke regel regelmatig
terugkomt. Gaat een basisvraag fout, dan komt hij terug als 🔁 herhaling. Op de
ouderpagina staat er "🧱 basis" bij.

De extra pittige zinnen en woorden staan in `mochi-pittig.js`; dat bestand zet
ze achter de stof van elke dag (zodat de vraagnummers van de gewone stof gelijk
blijven) en voegt hun referentieniveaus toe. De plus-sommen staan in
`rekensommen.js` (`PLUS`). Na hun dag doen de pittige werkwoordzinnen ook mee in
de Werkwoordenjacht.

### Vanaf 26 december: werkwoorden gericht oefenen

Vanaf dag 68 (`MOCHI.gerichtVanaf`) zijn de twee 🧱 basiszinnen bij
werkwoorden vervangen door vier 🎯 **gerichte zinnen** (16 zinnen, ± 15 min).
Die komen uit de werkwoordzinnen van dag 1–67 (al gebruikt en nagekeken),
maar alleen uit wat in de laatste weken weinig voorkomt en waar het om d, t
of dt gaat: -de/-te, het voltooid deelwoord en het deelwoord met -e (alleen
zwakke werkwoorden), stammen op v of z (*leefde*, *verhuisd*), de instinkers
en de dubbele d of t. De groepen komen om en om, in een vaste volgorde, zonder
dat een zin twee keer komt. Ook komen er bij werkwoorden nu drie 🔁
herhalingen per dag terug in plaats van twee, zodat wat fout ging vóór de
toets nog een keer langskomt. In het logboek staat `gericht: 1`; de
ouderpagina zet er "🎯 gericht" bij.

### Vanaf 27 december: drie extra leesvragen per dag

Bij 🔍 Vragen bij de tekst komen vanaf dag 69 drie vragen achter de zes
gewone (negen vragen, ± 13 min), voor wat de IEP-toets veel vraagt en wat in
de laatste weken weinig voorkwam: **7.** de hoofdgedachte (van de tekst of een
alinea, de beste titel of samenvatting, het thema), **8.** de opbouw (wat doet
een alinea, hoe is de tekst opgebouwd) en **9.** feit of mening; bij een
verhaal een mening van een personage of tussen de regels lezen. De vragen
staan in `mochi-lezen-extra.js`, dat ze achter de stof van die dag zet (de
vraagnummers van de gewone vragen blijven gelijk) en hun referentieniveaus
toevoegt. Ze zijn nagelezen op het antwoord, feit/mening en de
alineaverwijzingen.

### Vanaf 27 december: verhaalsommen

Vanaf dag 69 (`VERHAAL_VANAF` in `rekensommen.js`) is de IEP-som bij
getallen, bewerkingen, kommagetallen en breuken een **verhaalsom**, zoals op
de doorstroomtoets: een situatie, vaak een gegeven dat je niet nodig hebt, en
een vraag die niet meteen zegt welke som het is. Soorten: hoeveel busjes,
tafels of dozen heb je minstens nodig (rest naar boven); hoeveel kun je kopen
of houd je over (rest naar beneden); afronden in een krantenbericht; rekenen
met jaartallen; een bedrag in woorden verdelen; een patroon (2 zwarte en 4
rode tegels, 90 tegels: hoeveel zwarte?); terugrekenen naar het bedrag per
week; het gemiddelde; per stuk en dan in gram of ml; tanken; twee delen
weggeven; de eindtijd bij 2 3/4 uur; welke groep het grootste deel heeft; en
hoeveel er nog moet als 3/5 klaar is. Elke maker heeft een paar verhalen. De
uitleg zegt ook welk gegeven je niet nodig had. De kale sommen blijven als
🧱 basis; procenten, verhoudingen, meten en meetkunde waren al verhaalsommen.
De referentieniveaus van de verhaalsommen staan in `rekensommen.js`
(`Rekensommen.niveaus.verhaal`). Dagen vóór 27 december zijn niet veranderd.

### Vanaf 29 december: elke dag een 📐 som over omtrek en oppervlakte

Vanaf dag 71 (`MEETKUNDE_VANAF` in `rekensommen.js`) komt er bij rekenen
elke dag een dertiende som bij: **📐 Omtrek en oppervlakte**, op IEP-niveau en
met een tekening met maten (`figuur`, getekend als SVG in `toetstraining.js`).
Tien soorten, om en om: terugrekenen vanuit de oppervlakte of de omtrek, de
omtrek van een L-vorm, een driehoek (de helft van de rechthoek), een huisvorm
(rechthoek plus driehoek, soms met een deur eruit), een pad om een zwembad of
gras om een vijver, tegels (eerst cm en m gelijk maken), kosten per m² of per
meter plint, omtrek of oppervlakte kiezen (meerkeuze met het goede getal én de
goede maat), en twee rennen met dezelfde omtrek maar een andere oppervlakte.
De som staat altijd achteraan, zodat oude antwoorden hun nummer houden. De
niveaus staan in `Rekensommen.niveaus.meetkunde`; bij een fout verschijnt de
rekenkaart over omtrek en oppervlakte.

### Vanaf 7 december: alleen nog IEP-onderdelen, met Zinnen erbij

De woordrij en hardop lezen (technisch lezen) komen niet op de
IEP-doorstroomtoets. Vanaf dag 49 vallen ze weg, en komt er een onderdeel
**📝 Zinnen** bij: elke dag zes vragen over taalverzorging, om en om
leestekens en grammatica, de laatste twee 🔥 extra pittig.

| Vorm | Wat het kind doet | Soorten |
| --- | --- | --- |
| Komma | Tikt de gaten tussen de woorden aan waar een komma hoort (soms meer dan één). | opsomming, twee persoonsvormen naast elkaar, aanspreking, bijstelling, directe rede |
| Tikken | Tikt de persoonsvorm of alle woorden van het onderwerp aan. | persoonsvorm, onderwerp |
| Welke zin is goed? | Kiest uit drie versies van dezelfde zin. | aanhalingstekens, leestekens, zinsbouw |
| Welk woord? | Kiest het woord voor het gat. | hun/zij/hen, die/dat, dan/als, enkelvoud of meervoud |

Net als bij de andere onderdelen: bij een fout de uitleg en een regelkaart
(`MOCHI_REGELS.zinnen` in `mochi-uitleg.js`), een oefenvraag van dezelfde
soort, en later een 🔁 herhaling. De stof staat in `mochi-zinnen.js`.
Vragen bij de tekst opent nu zelf de tekst om eerst te lezen, omdat hardop
lezen er niet meer voor zit. Een dag heeft zo zes onderdelen
(`MOCHI.onderdelenVan`), samen ± 54 minuten; de ouderpagina zet een streepje
in het rooster bij onderdelen die op een dag niet horen. De Zinnen-vragen
hebben nog geen referentieniveau.

### Werkwoordenjacht: extra oefenen met werkwoorden

Op het startscherm van Mochi staat een knop naar de **🎯 Werkwoordenjacht**
(`werkwoordspel.js`), een spel om los van het dagplan zo vaak te oefenen als
het kind wil. Een ronde is twaalf zinnen; bij elke zin kiest het kind uit drie
vormen die (bijna) hetzelfde klinken, zoals op de IEP-toets: *wordt / word /
wort*, *meldde / melde / meldte*, *afgebrande / afgebrand / afgebrante*.

- **Punten en reeks.** Goed is 10 punten; na drie goed op rij ×2, na zes ×3.
  Het record wordt bewaard. Met het 💡 stappenplan erbij krijg je de helft van
  de punten, maar blijft je reeks staan.
- **Leren van een fout.** Mochi laat zien wat er anders is, met de uitleg bij
  de zin en de regelkaart (dezelfde als in de toetstraining). De zin komt drie
  zinnen later terug; de ronde is pas klaar als alles een keer goed is
  gegaan. Alleen de eerste poging telt.
- **Slimme mix of één soort.** Er zijn acht soorten (tegenwoordige tijd,
  instinkers, -de/-te, dubbele d of t, sterke werkwoorden, voltooid
  deelwoord, deelwoord met -e, Engelse werkwoorden), elk met een balkje van
  de laatste 20 antwoorden. De slimme mix kiest vaker uit wat het minst goed
  gaat, neemt de zinnen mee die hier eerder fout gingen, en vrijwel altijd
  de werkwoordzinnen die bij Mochi fout gingen en nog niet hersteld zijn.

De zinnen zijn de werkwoordzinnen van Mochi, alleen van dagen die al geweest
zijn, dus er wordt niets van later weggegeven. De twee foute keuzes maakt het
spel zelf (`WerkwoordVarianten` bovenin `werkwoordspel.js`). Zinnen waar het
niet om d, t of dt gaat (*gestreken*, *zij liepen*, *ik bijt*) doen niet mee:
dat zijn er ongeveer 100 van de 908. De antwoorden gaan naar het logboek; op
de ouderpagina staan ze bij Mochi als "🎯 Werkwoordenjacht (spel)", los van
het onderdeel Werkwoorden.

### Mochi's reis: het spelletje eromheen

Bovenaan het startscherm van Mochi staat een kaart: een slingerpad van het
Bamboebos (14 december, `MOCHI.reisVanaf`) naar de **Toetstop** (22 januari),
met een stip voor elke dag. Elke dag vanaf 14 december die helemaal klaar is,
is een stap van Mochi (in welke volgorde maakt niet uit, dus een gemiste dag
inhalen telt ook). De weken van vóór deze week staan dichtgeklapt onder
"Eerdere weken". Verder:

- **Bamboe** 🎋: 1 per goed antwoord, 5 per onderdeel, 20 per hele dag, +3
  voor een herhaling die nu goed gaat en +2 voor een oefenvraag na een fout.
  Bamboe gaat er nooit af; een onderdeel opnieuw doen levert alleen het
  verschil op als het beter ging.
- **Reeks** 🔥: dagen op rij met een hele dag klaar. Eén rustdag per week
  (ma–zo) mag, dan blijft de reeks staan.
- **Badges** 🏅: 17 stuks, voor vaardigheden (Komma-kampioen, Werkwoordwonder:
  werkwoorden die eerst fout gingen en nu goed, Rekenridder…) en voor
  doorzetten. Een nieuwe badge verschijnt op het scorescherm na een onderdeel.
- **Een cadeautje na elke dag** 🎁: iets wat Mochi kan dragen (muts, sjaal,
  kroon, zonnebril…; getekend in `panda.js`). In "Badges en Mochi's kast" doe
  je het Mochi aan; per plek (hoofd, oren, gezicht, nek) één tegelijk. Is de
  kast vol, dan is het een kist bamboe. Wie de top haalt, krijgt de medaille.
- **Tijdens het oefenen**: bij een goed antwoord springt Mochi en vliegt er
  bamboe rond (+1 🎋 zweeft omhoog); vanaf drie goed op rij staat er een
  🔥-teller bij de vraag, met een extra feestje en een zinnetje bij 3, 5, 8 en
  10 op rij. Na twee fouten achter elkaar zegt Mochi iets geruststellends,
  halverwege moedigt ze aan, en na elk onderdeel is er een weetje of een mop
  (tik op "Vertel!"). Alles goed: confetti. De zinnetjes staan in `mochi.js`.

Alles staat in `mochi-reis.js`, per kind in localStorage. Wat er al gedaan
was voordat het spelletje er was, telt mee: bamboe, stappen en badges worden
de eerste keer uit de bestaande voortgang berekend, met twee cadeautjes als
welkom. "Voortgang wissen" wist ook de reis.

### Mochi's Speeltuin: spelletjes na het oefenen

Als alle onderdelen van vandaag klaar zijn, gaat de speeltuin open (knop onder
de kaart; na het cadeautje van de dag ga je er meteen heen). Per dag zijn er
5 spelletjes, zodat het oefenen het belangrijkste blijft. Elk spelletje levert
1 bamboe per goed antwoord op (hoogstens 10), er is een record per spel, en
na afloop staat wat er misging onder "Onthoud deze even".

- 🏃 **Mochi's Bamboebaan** (werkwoorden): Mochi rent naar poorten met twee
  vormen (wordt / word). Tik links of rechts, veeg of gebruik de pijltjes.
  De poorten komen steeds sneller; drie keer fout en de ronde is voorbij.
  Zinnen uit de werkwoorden van Mochi, wat fout ging eerst.
- 🔦 **Spellingspelonk** (woorden spellen): woorden lichten op in een grot.
  Tik de fout gespelde kapot, laat de goede staan (die worden edelstenen). Een
  goed woord kapottikken kost een hartje. Rustig tempo: 20 woorden, de eerste
  zes één voor één, daarna hoogstens twee tegelijk; elk woord licht 8 tot 6
  seconden op, en na een fout komt er even geen nieuw woord.
- 💬 **Mochi's Stripverhaal** (begrijpend lezen): vier plaatjes in de goede
  volgorde leggen, dan twee signaalwoorden kiezen (maar, daarom, omdat …).
  Drie verhaaltjes per ronde, uit `spel-strips.js` (30 stuks).
- 🐸 **Sommensprong** (rekenen): tik op de steen met het goede antwoord
  voordat je eigen steen zinkt. Van tafels tot procenten, breuken van een
  getal en kommagetallen.
- 🛷 **Getallenlijn-glijbaan** (getallen, breuken, procenten): stop Mochi op
  de getallenlijn bij 3,75, ¾, 60% of 2750. Eerst ruim 2 seconden om de lijn
  te bekijken, dan glijdt Mochi rustig (6,5 tot 5 seconden per keer over de
  lijn). Na het stoppen kun je nog bijschuiven met ◀ ▶ en bevestig je met
  "✓ Hier!": het gaat om schatten, niet om snel tikken. Hoe dichterbij, hoe
  meer punten.

De speeltuin staat in `speeltuin.js` (open/dicht, beurten, het spelscherm en
de uitslag), elk spel in een eigen `spel-*.js`. De stand (beurten van vandaag,
records) staat per kind in localStorage.

Uitproberen als ouder: log in op de ouderpagina en tik op "🎡 Speeltuin
uitproberen". Dan opent de speeltuin in proefmodus: alle spelletjes staan open,
ook als de dag nog niet klaar is, en er gaan geen beurten, bamboe of records
af of bij. Dat werkt alleen in de browser waarin je bent ingelogd (de app
controleert het inlogtoken via `GET /api/ouder`).

## Voor ouders: wat is er geoefend?

Elk antwoord dat een kind geeft (bij Kaia, Pluis en Mochi) gaat naar de server:
welke vraag, wat het kind antwoordde, wat het goede antwoord was en of het goed
was. Op **`/ouders`** ziet een ouder dat terug, maar alleen van de eigen kinderen:

- per kind en per figuur: percentage goed, aantal goed/niet goed, geschatte
  oefentijd en dagen;
- bij Mochi het rooster van twee weken met de uitslag per onderdeel per dag;
- per onderdeel en per dag hoe het ging; bij **Per dag** klap je met de knop
  "▸ 3 fouten" het rapport van die dag open: per onderdeel de score en elke
  fout met de vraag, het antwoord van het kind en het goede antwoord;
- **Wat ging er mis?**: elke fout met het antwoord van het kind en het goede antwoord.
- **💡 Uitleg en hulp** (bij Mochi): onder elke fout klap je uit hoe je die vraag
  oplost (de uitleg van de vraag), de regel erachter met voorbeelden en een
  ezelsbruggetje (dezelfde regelkaart die het kind ziet), en **🤝 Zo help je**:
  een tip voor ouders, met wat je kunt vragen en een oefeningetje voor thuis.
  Bij lezen staan de keuzes en de tekst erbij. De stof is groot en laadt pas
  bij de eerste keer uitklappen. De vraag wordt gezocht op dag en nummer, en
  anders op de tekst van de vraag (ook voor de Werkwoordenjacht).

### Foutenanalyse (`/analyse`)

Met de knop **🔎 Foutenanalyse** op de ouderpagina (of via `/analyse`) zoek je
patronen in alle antwoorden bij Mochi. Alles wordt in de browser uitgerekend
(`foutenanalyse.js`); er gaat niets naar buiten. De pagina laat zien:

- **Wat valt op**: de belangrijkste patronen (hooguit acht), met voorbeelden en
  de regelkaart plus de tip voor ouders. Een onderwerp valt op bij minstens 6
  vragen, minstens 30% fout en duidelijk meer dan gemiddeld.
- **Per onderwerp**: het foutpercentage per regelkaart of leesvaardigheid, met
  ↓/↑ als de laatste 7 dagen beter of slechter gaan dan daarvoor.
- **Soorten fouten**: het foute antwoord naast het goede. Werkwoorden: t vergeten,
  t te veel, d/t verwisseld, dd/tt, -de/-te, sterk werkwoord als zwak. Spelling:
  ei/ij, au/ou, g/ch, dubbele letters, klinkers, -tie, -ig/-lijk/-isch,
  tussen-n/-s, hoofdletters en tekens. Rekenen: komma of eenheid verschoven,
  net ernaast, plus/min.
- **Wanneer gaat er meer mis?**: snel geantwoord tegenover rustig, begin of eind
  van een onderdeel, tijdstip, niveau van de vraag (1F of 2F/1S), herhalingen.
- **Vragen die vaker fout gingen**.
- **Sinds de vorige analyse**: elke analyse wordt per kind en per dag onthouden
  (in deze browser). Druk na een paar dagen op **🔄 Opnieuw analyseren**: dan zie
  je per onderwerp het foutpercentage van vóór en ná de vorige analyse.

Het terugvinden van een vraag in de stof gebeurt in `mochi-zoek.js`; dat
gebruikt de ouderpagina ook voor 💡 Uitleg en hulp.

### Gezinnen, kinderen en koppelen

1. **De beheerder** logt op `/ouders` in met gebruikersnaam `beheer` en de
   waarde van `OUDER_CODE` als wachtwoord. Onder **Beheer** maak je een gezin
   aan: gezinsnaam, gebruikersnaam voor de ouder en de namen van de kinderen.
   Je krijgt één keer het wachtwoord van de ouder te zien, en een
   **koppelcode** voor de tablet.
2. **Op de tablet van het kind** vul je die koppelcode één keer in (de app
   vraagt erom bij de eerste start, of via 👤 rechtsboven). Daarna kiest het
   kind zijn naam, zoals een profiel bij Netflix. Broertjes en zusjes kunnen
   zo één tablet delen: elk kind heeft op dat apparaat zijn eigen voortgang.
   Het eerste kind dat op een tablet gekozen wordt, krijgt de voortgang die
   er al stond.
3. **De ouder** logt in met de eigen gebruikersnaam en het wachtwoord en ziet
   alleen de eigen kinderen. Op de ouderpagina staat ook de koppelcode, voor
   een volgende tablet.

De beheerder kan per gezin een kind toevoegen of weghalen, een nieuw
wachtwoord maken (het oude en alle inlogsessies vervallen) en een nieuwe
koppelcode maken (tablets met de oude code moeten opnieuw koppelen).
Antwoorden zonder kind (van vóór het koppelen, of van een tablet die niet
gekoppeld is) ziet alleen de beheerder; onder **Antwoorden zonder kind** wijs
je ze per tablet en figuur toe aan een kind.

### Hoe het werkt

- De antwoorden staan eerst in een wachtrij in de browser (`logboek.js`) en
  gaan daarna naar `POST /api/log`, met het kind en de koppelcode erbij. De
  server bewaart een kind alleen als het bij die koppelcode hoort.
- Alles staat in de datamap: `logboek.jsonl`, `gezinnen.json` (wachtwoorden
  alleen als scrypt-hash) en `geheim.txt` (ondertekent de inlogtokens, die
  30 dagen geldig zijn). Die map is nooit via de website op te vragen.
- Na tien foute pogingen (inloggen of koppelen) blokkeert de server dat
  IP-adres een kwartier.

Instellen op Railway:

1. **Volume**: voeg bij de service een volume toe (bijvoorbeeld op `/data`).
   De server gebruikt dan vanzelf `RAILWAY_VOLUME_MOUNT_PATH`. Zonder volume
   zijn de gezinnen en het logboek na elke deploy weer weg.
2. **Variabele `OUDER_CODE`**: het wachtwoord van de beheerder.

Lokaal komt alles in `data/` (staat in `.gitignore`); met
`OUDER_CODE=… npm start` kun je ook lokaal als beheerder inloggen.

## Voorleesaudio (ElevenLabs)

In `audio/` staat per leestekst, per regelkaart, per hint, per dicteewoord (van
groep 5 en groep 8) en per speluitleg en pakkettip een mp3, gemaakt met
ElevenLabs (stem `YUdpWWny7k5yb4QCeweX`, model `eleven_multilingual_v2`, Nederlands). De app
haalt `audio/manifest.json` op en speelt de opname af zodra de tekst of de
regelkaart opent of het kind op de hintknop drukt; ontbreekt een opname, dan valt ze terug op de browserstem.
De mp3's staan gewoon in git, zodat een deploy ze meeneemt.

Opnieuw opnemen na het wijzigen of toevoegen van een tekst:

```bash
echo 'ELEVENLABS_API_KEY=sk_...' > .env    # staat in .gitignore
npm run audio                              # alleen wat veranderd is
node genereer-audio.js --alles             # alles opnieuw
node genereer-audio.js lees:wolf           # één opname (lees:<id>, regel:<id>, hint:<id>:<vraagnr>,
                                           #   woord:<woord>, zin:<woord>, g5:spel:<id>, g5:pakket:<id>,
                                           #   d8:woord:<woord>, d8:zin:<woord>)
```

Alles wat de app uitspreekt heeft een eigen opname: teksten, regelkaarten,
vragen, hints, uitleg, voorbeeldantwoorden, woordkaarten, de korte reacties van
Kaia ("Helemaal goed!"), de eindschermen en alles van groep 5. Knutselen heeft geen opnames: daar
leest de browserstem voor. De browserstem
is alleen nog een vangnet voor als een opname ontbreekt. Vaste zinnen van Kaia
staan daarom in `zinnen.js` en die van Pluis in `groep5.js`: zonder getallen,
zodat ze op te nemen zijn. De score staat los onder de tekst.

```bash
node genereer-audio.js --droog             # wat moet er nog, en hoeveel tekens kost dat?
```

Is het tegoed bij ElevenLabs op, dan stopt het script met een duidelijke
melding. Wat al is opgenomen wordt na elke opname bewaard, dus opnieuw draaien
gaat verder waar het bleef. Twee keer precies dezelfde tekst wordt maar één keer
opgenomen en daarna gekopieerd.

Het script vergelijkt een vingerafdruk van tekst + stem + model met het
manifest en slaat ongewijzigde opnames over, dus herhaald draaien kost geen
tegoed. Andere stem of model: `ELEVENLABS_VOICE_ID` en `ELEVENLABS_MODEL_ID`
in `.env`. De API-sleutel heeft alleen de permissie *text-to-speech* nodig.

## Bestanden

| Bestand | Wat het doet |
| --- | --- |
| `index.html` | Alle schermen: groep kiezen, de zes van groep 8, de vier van groep 5, de twee van Knutselen, de drie van de toetstraining en de twee van de Werkwoordenjacht. |
| `styles.css` | Alle opmaak. |
| `exercises.js` | **Alle leesteksten**, hardcoded in één array. |
| `spelling.js` | **Alle spellingregels**, in dezelfde stijl. |
| `taal.js` | **Alle taalverzorgingsregels**, zelfde structuur als spelling. |
| `dictee.js` | **Het dictee van groep 8**: de dictees en alle woordpakketten met hun zinnen. |
| `groep5.js` | **Groep 5**: de vier spellen, de dictees en alle woordpakketten. |
| `knutselen.js` | **Knutselen**: de plannen en alle lessen, met hun stappen, schema's, hulp en vragen. |
| `mochi.js` | **Toetstraining**: het dagplan, de zeven onderdelen met hun tijd, en wat Mochi zegt. |
| `mochi-lezen.js` | De teksten en vragen voor hardop lezen en begrijpend lezen, per dag. |
| `mochi-spelling.js` | De werkwoordzinnen en spellingwoorden per dag, en de woorden voor de woordrij. |
| `mochi-lezen-2.js`, `mochi-spelling-2.js` | De oefenstof voor dag 15–88 (3 november – 15 januari), achter de eerste 14 dagen gezet. |
| `mochi-lezen-3.js`, `mochi-taal-3.js` | De oefenstof voor dag 89–95 (16–22 januari): lezen, en werkwoorden, woorden en zinnen. |
| `mochi-lezen-extra.js` | Drie extra leesvragen per tekst voor dag 69–95: hoofdgedachte, opbouw en feit of mening. |
| `mochi-pittig.js` | De extra pittige werkwoordzinnen en woorden vanaf 7 december, en de niveaus daarvan en van de plus-sommen. |
| `mochi-zinnen.js` | Zinnen: leestekens en zinsbouw per dag vanaf 7 december (komma's plaatsen, woorden aantikken, welke zin of welk woord). |
| `rekensommen.js` | Maakt de rekensommen van elke dag, met antwoord en uitleg. |
| `zinnen.js` | De vaste, opneembare zinnen van Kaia: reacties na een vraag en de eindschermen. |
| `capybara.js` | Kaia als SVG, met zes stemmingen. |
| `konijn.js` | Pluis als SVG, met zeven stemmingen; het bewegen zit in `styles.css`. |
| `schaap.js` | Wolkje als SVG, met vijf stemmingen. |
| `panda.js` | Mochi als SVG, met vijf stemmingen. |
| `app.js` | Groep kiezen en alle logica van groep 8: schermen, nakijken, dictee, score, voortgang. |
| `spellen.js` | De logica van de spelletjes van groep 5. |
| `werkplaats.js` | De logica van Knutselen: lessen, haakschema's, de teller en de voortgang. |
| `mochi-niveaus.js` | Het referentieniveau van elke vraag van Mochi, met de descriptor uit het referentiekader. |
| `mochi-uitleg.js` | De regelkaarten: uitleg, voorbeelden en ezelsbruggetjes die Mochi bij een fout laat zien. |
| `analyse.html` | De foutenanalyse voor ouders (`/analyse`). |
| `foutenanalyse.js` | Het rekenwerk van de foutenanalyse: onderwerpen, soorten fouten, omstandigheden, vergelijking met eerder. |
| `mochi-zoek.js` | Een antwoord uit het logboek terugvinden in de stof (vraag, uitleg, regelkaart). |
| `ouder-hulp.js` | "Zo help je": per regelkaart een tip voor ouders (ouderpagina, bij 💡 Uitleg en hulp). |
| `niveaus.js` | Zoekt het niveau van een vraag op (voor de app en de ouderpagina). |
| `toetstraining.js` | De logica van de toetstraining: dagen, woordrij, stopwatch, vragen en voortgang. |
| `mochi-reis.js` | Mochi's reis: de kaart naar de Toetstop, bamboe, de reeks, badges en de cadeautjes na elke dag. |
| `speeltuin.js` | Mochi's Speeltuin: gaat open als de dag klaar is, 5 spelletjes per dag, het spelscherm en de uitslag. |
| `spel-bamboebaan.js`, `spel-spelonk.js`, `spel-strip.js`, `spel-sommensprong.js`, `spel-glijbaan.js` | De vijf spelletjes van de speeltuin. |
| `spel-strips.js` | De 30 verhaaltjes voor Mochi's Stripverhaal (volgorde en signaalwoorden). |
| `werkwoordspel.js` | De Werkwoordenjacht: een spel met de werkwoordzinnen van Mochi, met zelfgemaakte foute keuzes. |
| `server.js` | Server voor lokaal draaien en deployen, met het API voor logboek, inloggen, koppelen en beheer. |
| `profiel.js` | Wie oefent er: de tablet koppelen aan een gezin en het kind kiezen; voortgang per kind. |
| `logboek.js` | Stuurt elk antwoord (met wachtrij) naar de server. |
| `ouders.html` | De ouderpagina op `/ouders`: inloggen, overzicht per kind, rooster, fouten en beheer. |
| `genereer-audio.js` | Neemt de teksten, regelkaarten, hints en dicteewoorden op met ElevenLabs, naar `audio/`. |
| `audio/` | De opnames (mp3) en `manifest.json`. |

## Later: oefeningen bewerken

`app.js` kent geen enkele oefening bij naam; het leest alleen de arrays
`OEFENINGEN` (exercises.js), `SPELLINGOEFENINGEN` (spelling.js),
`TAALOEFENINGEN` (taal.js) en het object `DICTEE8` (dictee.js). Een editor
hoeft dus alleen die datastructuren te produceren (en later bijvoorbeeld op te
halen bij de server in plaats van uit het script). Wat per oefenvorm verschilt,
staat in `app.js` bij elkaar in de constante `MODI`.

Vraagtypes die de app nu ondersteunt:

```js
{ type: 'mc',       vraag, opties: [...], goed: <index>, hint, uitleg, vaardigheid }
{ type: 'open',     vraag, voorbeeldantwoord, hint, uitleg, vaardigheid }   // kind kijkt zichzelf na
{ type: 'volgorde', vraag, items: [...], goedeVolgorde: [...indexen...], hint, uitleg, vaardigheid }
{ type: 'invul',    vraag, zin: 'Ik ___ twaalf.', cue, goed: 'word' | ['word', ...], hint, uitleg, vaardigheid }
{ type: 'sorteer',  vraag, categorieen: ['-te', '-de'], items: [...],
                    goed: [...categorie-index per item...], hint, uitleg, vaardigheid }
```

`invul` kijkt de app zélf na (hoofdletters, spaties en een punt aan het eind
maken niet uit, en een krullende apostrof is gewoon een apostrof; alleen een
trema of accent vergeten telt als half goed).
`sorteer` geeft een heel punt als alles klopt en een half punt bij meer dan de
helft goed.

Een leesoefening:

```js
{ id, titel, soort, emoji, niveau: 1|2|3, intro,
  alineas: ['...'], woorden: [{ woord, uitleg }], vragen: [...] }
```

Een spelling- of taaloefening:

```js
{ id, titel, soort, emoji, niveau: 1|2|3, intro,
  regel: { stappen: ['...'], voorbeelden: [{ woord, uitleg }], letop: '...' },
  vragen: [...] }
```

In `stappen`, `letop` en de uitleg bij een voorbeeld wordt *een stukje tussen
sterretjes* vetgedrukt.

Nieuwe tekst of regel toevoegen = een object aan de array plakken; de kaartjes,
stippen, score en voortgang passen zich vanzelf aan.
