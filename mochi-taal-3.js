/*
 * Mochi — taal voor de laatste week: dag 89 t/m 95 (16 – 22 januari 2027).
 *
 * De week vlak voor de IEP-toets: een herhaling van alle soorten, met de
 * bekende instinkers (d/t/dt, 't kofschip, voltooid deelwoord, hun/zij,
 * dan/als, die/dat, komma's, aanhalingstekens, hoofdletters, tussen-s en -n,
 * meervoud, leenwoorden). Per dag precies zoals de dagen ervoor:
 *   werkwoorden  10 gewone + 2 extra pittige (pittig: true, achteraan)
 *   woorden       8 gewone + 2 extra pittige (pittig: true, achteraan)
 *   zinnen        6 vragen, om en om leestekens en grammatica; de laatste
 *                 twee extra pittig
 * Zelfde vormen als mochi-spelling.js en mochi-zinnen.js. Dit bestand moet na
 * mochi-zinnen.js geladen worden: dan hebben de drie lijsten 88 dagen, en
 * komen deze zeven dagen erachter (dag-index 88–94).
 *
 * Hun of hen als lijdend of meewerkend voorwerp keurt de Taalunie allebei
 * goed; daarom staat die twee nergens als goed tegen fout.
 */
const MOCHI_TAAL_3 = {
  vanaf: 88,   // dag-index 88 = zaterdag 16 januari 2027
  werkwoorden: [
    // Dag 89 — za 16 januari
    [
      {"soort":"tt","zin":"Mijn zus ___ elke zaterdag een paar rondjes op de ijsbaan.","cue":"rijden","goed":"rijdt","uitleg":"Elke zaterdag: tegenwoordige tijd. Mijn zus is een zij: stam + t. Rijd + t = rijdt."},
      {"soort":"tt","zin":"Ik ___ mijn schaatsen na het schaatsen altijd goed af.","cue":"afdrogen","goed":"droog","uitleg":"Het gaat over nu: tegenwoordige tijd. Bij ik schrijf je alleen de stam, zonder t. De stam van drogen is droog (lange oo): ik droog (af)."},
      {"soort":"dd","zin":"Gisteren ___ wij op de drukke ijsbaan wel een halfuur op een vrij plekje.","cue":"wachten","goed":"wachtten","uitleg":"Gisteren: verleden tijd. Wij is meervoud. De stam wacht eindigt op een t, die zit in 't kofschip: wacht + ten = wachtten."},
      {"soort":"vt-sterk","zin":"Gisteren ___ de vijver in het park eindelijk helemaal dicht.","cue":"dichtvriezen","goed":"vroor","uitleg":"Gisteren: verleden tijd. Vriezen is een sterk werkwoord: de klank verandert en er komt geen -de of -te achter. Vriezen wordt vroor (vroor dicht)."},
      {"soort":"tt","zin":"Wie op natuurijs ___, moet weten hoe dik het ijs is.","cue":"schaatsen","goed":"schaatst","uitleg":"\"Moet\": tegenwoordige tijd. Het onderwerp is wie: één persoon. Stam schaats + t = schaatst."},
      {"soort":"bijv","zin":"Op de ___ vijver lag een dun laagje sneeuw.","cue":"bevriezen","goed":"bevroren","uitleg":"Het voltooid deelwoord van bevriezen is bevroren. Het eindigt al op -en, dus er komt geen e achter: de bevroren vijver."},
      {"soort":"val","zin":"___ jij straks ook mee naar de ijsbaan in het park?","cue":"meegaan","goed":"ga","uitleg":"Straks: tegenwoordige tijd. Jij staat achter het werkwoord, dus geen t: alleen de stam, ga jij (mee)."},
      {"soort":"val","zin":"Mijn opa ___ dat het ijs morgen sterk genoeg is.","cue":"verwachten","goed":"verwacht","uitleg":"Het gaat over nu: tegenwoordige tijd. Mijn opa is een hij: stam + t. Maar de stam verwacht eindigt al op een t, dus er komt geen t bij: verwacht."},
      {"soort":"tt","zin":"Mijn vader ___ mijn schaatsen elk jaar bij de schaatsmaker slijpen.","cue":"laten","goed":"laat","uitleg":"Elk jaar: tegenwoordige tijd. Mijn vader is een hij: stam + t. Maar de stam laat eindigt al op een t: laat."},
      {"soort":"dd","zin":"Vorige winter ___ wij elke dag of het ijs al sterk genoeg was.","cue":"testen","goed":"testten","uitleg":"Vorige winter: verleden tijd. Wij is meervoud. De stam test eindigt op een t, die zit in 't kofschip: test + ten = testten."},
      {"soort":"val","zin":"___ je broer ook lid van de ijsclub?","cue":"worden","goed":"wordt","uitleg":"Je broer betekent jouw broer: een hij, niet jij. Het gaat over nu: stam + t. Word + t = wordt.","pittig":true},
      {"soort":"vd","zin":"Mijn vader heeft me ___ dat we morgen op de plas gaan schaatsen.","cue":"beloven","goed":"beloofd","uitleg":"Heeft + voltooid deelwoord. Beloven begint met be-, dus geen ge-. Kijk naar het hele werkwoord: beloven heeft een v, en die zit niet in 't kofschip. Dus een d: beloofd.","pittig":true}
    ],
    // Dag 90 — zo 17 januari
    [
      {"soort":"tt","zin":"Mijn moeder ___ dit jaar elke dag naar haar werk.","cue":"fietsen","goed":"fietst","uitleg":"Dit jaar, elke dag: tegenwoordige tijd. Mijn moeder is een zij: stam + t. Fiets + t = fietst."},
      {"soort":"tt","zin":"Als goed voornemen ___ ik elke avond een kwartier in een boek.","cue":"lezen","goed":"lees","uitleg":"Elke avond: tegenwoordige tijd. Bij ik schrijf je alleen de stam. De stam van lezen is lees (lange ee, en de z wordt een s): ik lees."},
      {"soort":"dd","zin":"Op nieuwjaarsdag ___ mijn oom en tante hun nieuwe huis in.","cue":"inwijden","goed":"wijdden","uitleg":"Nieuwjaarsdag is al geweest: verleden tijd. Mijn oom en tante is meervoud. De stam wijd eindigt op een d, niet in 't kofschip: wijd + den = wijdden (in)."},
      {"soort":"vt-sterk","zin":"Op oudejaarsavond ___ we tot na middernacht op.","cue":"opblijven","goed":"bleven","uitleg":"Oudejaarsavond is al geweest: verleden tijd. Opblijven gaat als blijven, een sterk werkwoord: bleven (op). Er komt geen -de achter."},
      {"soort":"tt","zin":"Het nieuwe jaar ___ voor mij meteen spannend, met de IEP-toets.","cue":"beginnen","goed":"begint","uitleg":"Het gaat over nu: tegenwoordige tijd. Het nieuwe jaar is een het, en dat werkt als hij: stam + t. Begin + t = begint."},
      {"soort":"vd","zin":"Ik heb al mijn goede voornemens op een briefje ___.","cue":"opschrijven","goed":"opgeschreven","uitleg":"Heb + voltooid deelwoord. Schrijven is een sterk werkwoord: geschreven. Ge- komt tussen op en schreven: opgeschreven."},
      {"soort":"tt","zin":"Mijn broer ___ dit jaar nergens meer over, heeft hij beloofd.","cue":"klagen","goed":"klaagt","uitleg":"Dit jaar: tegenwoordige tijd. Mijn broer is een hij: stam + t. De stam van klagen is klaag (lange aa): klaag + t = klaagt."},
      {"soort":"val","zin":"Volgend jaar ___ ik twaalf.","cue":"worden","goed":"word","uitleg":"Het staat in de tegenwoordige tijd. Bij ik alleen de stam, zonder t: ik word. Je hoort een t, maar je schrijft de d van worden."},
      {"soort":"val","zin":"Wat er op de open dag allemaal ___, lees je in de folder.","cue":"gebeuren","goed":"gebeurt","uitleg":"\"Lees\": tegenwoordige tijd, en er staat geen is of heeft bij. Het onderwerp is wat, een hij: stam gebeur + t = gebeurt. Gebeurd met een d is het voltooid deelwoord (het is gebeurd)."},
      {"soort":"dd","zin":"In de oudejaarsnacht ___ om twaalf uur alle kerkklokken het nieuwe jaar in.","cue":"inluiden","goed":"luidden","uitleg":"De oudejaarsnacht is al geweest: verleden tijd. Alle kerkklokken is meervoud. De stam luid eindigt op een d: luid + den = luidden (in)."},
      {"soort":"vt","zin":"Op oudejaarsavond ___ mijn broertje voor het eerst een sterretje vast te houden.","cue":"durven","goed":"durfde","uitleg":"Op oudejaarsavond: verleden tijd. Je hoort durf, maar kijk naar het hele werkwoord: durven heeft een v, en die zit niet in 't kofschip. Dus -de: durfde.","pittig":true},
      {"soort":"tt","zin":"Het lijstje met voornemens dat mijn ouders samen hebben gemaakt, ___ op de koelkast.","cue":"hangen","goed":"hangt","uitleg":"Het gaat over nu: tegenwoordige tijd. Het onderwerp staat ver weg: het lijstje (met voornemens), een het, dus stam + t. Hang + t = hangt. Mijn ouders horen bij het stukje met \"dat\".","pittig":true}
    ],
    // Dag 91 — ma 18 januari
    [
      {"soort":"tt","zin":"Mijn vader ___ morgen vrij om mee te gaan naar de open dag.","cue":"nemen","goed":"neemt","uitleg":"Morgen: tegenwoordige tijd. Mijn vader is een hij: stam + t. De stam van nemen is neem: neem + t = neemt."},
      {"soort":"tt","zin":"Welke school ___ jou het meest aan?","cue":"aanspreken","goed":"spreekt","uitleg":"Het gaat over nu: tegenwoordige tijd. Het onderwerp is welke school, niet jou: stam + t. Spreek + t = spreekt (aan)."},
      {"soort":"dd","zin":"Afgelopen zaterdag ___ twee brugklassers ons door de hele school.","cue":"rondleiden","goed":"leidden","uitleg":"Afgelopen zaterdag: verleden tijd. Twee brugklassers is meervoud. De stam leid eindigt op een d: leid + den = leidden (rond)."},
      {"soort":"vt-sterk","zin":"Op de open dag ___ ik meteen dat ik naar deze school wilde.","cue":"weten","goed":"wist","uitleg":"\"Wilde\": verleden tijd. Weten is een sterk werkwoord: de verleden tijd is wist (meervoud wisten)."},
      {"soort":"tt","zin":"Wie op deze school in de brugklas ___, krijgt een eigen laptop.","cue":"zitten","goed":"zit","uitleg":"\"Krijgt\": tegenwoordige tijd. Het onderwerp is wie: één persoon. Stam + t, maar de stam zit eindigt al op een t: zit."},
      {"soort":"vt","zin":"Vorige week ___ een leraar in het scheikundelokaal ons een proefje met een vlam.","cue":"tonen","goed":"toonde","uitleg":"Vorige week: verleden tijd. De stam toon eindigt op een n, die zit niet in 't kofschip: toon + de = toonde."},
      {"soort":"engels","zin":"Gisteren ___ mijn broer een filmpje van de open dag op zijn kanaal.","cue":"uploaden","goed":"uploadde","uitleg":"Gisteren: verleden tijd. De stam is upload en eindigt op een d. Die zit niet in 't kofschip: upload + de = uploadde."},
      {"soort":"val","zin":"Wat ___ je het leukst aan deze school?","cue":"vinden","goed":"vind","uitleg":"Het gaat over nu: tegenwoordige tijd. Je (jij) staat achter het werkwoord, dus geen t: vind je."},
      {"soort":"tt","zin":"Mijn moeder ___ alle informatie over de scholen in een map.","cue":"bewaren","goed":"bewaart","uitleg":"Het gaat over nu: tegenwoordige tijd. Mijn moeder is een zij: stam + t. Bewaar + t = bewaart."},
      {"soort":"dd","zin":"Na de open dag ___ mijn ouders en ik lang over de keuze.","cue":"praten","goed":"praatten","uitleg":"Na de open dag: dat is al gebeurd, verleden tijd. Mijn ouders en ik is meervoud. De stam praat eindigt op een t: praat + ten = praatten."},
      {"soort":"dd","zin":"Afgelopen zaterdag ___ de mentoren al onze vragen over het rooster.","cue":"beantwoorden","goed":"beantwoordden","uitleg":"Afgelopen zaterdag: verleden tijd. De mentoren is meervoud. De stam is beantwoord en eindigt op een d (niet in 't kofschip): beantwoord + den = beantwoordden.","pittig":true},
      {"soort":"val","zin":"Het lokaal van de brugklassen is vorig jaar naar de nieuwe vleugel ___.","cue":"verhuizen","goed":"verhuisd","uitleg":"Is + voltooid deelwoord. Verhuizen begint met ver-, dus geen ge-. Kijk naar het hele werkwoord: verhuizen heeft een z, en die zit niet in 't kofschip. Dus een d: verhuisd.","pittig":true}
    ],
    // Dag 92 — di 19 januari
    [
      {"soort":"tt","zin":"Mijn oma ___ elke ochtend vers water voor de vogels neer.","cue":"neerzetten","goed":"zet","uitleg":"Elke ochtend: tegenwoordige tijd. Mijn oma is een zij: stam + t. Maar de stam zet eindigt al op een t: zet (neer)."},
      {"soort":"tt","zin":"Tijdens de vogeltelling ___ ik een halfuur lang alle vogels in de tuin.","cue":"tellen","goed":"tel","uitleg":"Het gaat over nu: tegenwoordige tijd. Bij ik schrijf je alleen de stam, zonder t: ik tel."},
      {"soort":"dd","zin":"Vorige winter ___ wij de vogels elke dag met pinda's en zaadjes.","cue":"voeden","goed":"voedden","uitleg":"Vorige winter: verleden tijd. Wij is meervoud. De stam voed eindigt op een d, niet in 't kofschip: voed + den = voedden."},
      {"soort":"vt-sterk","zin":"Gisteren ___ er een grote reiger laag over onze tuin.","cue":"vliegen","goed":"vloog","uitleg":"Gisteren: verleden tijd. Vliegen is een sterk werkwoord: de klank verandert en er komt geen -de achter. Vliegen wordt vloog."},
      {"soort":"tt","zin":"Een roodborstje ___ in de winter vaak heel dicht bij mensen.","cue":"komen","goed":"komt","uitleg":"In de winter, vaak: tegenwoordige tijd. Een roodborstje is een het, en dat werkt als hij: stam + t. Kom + t = komt."},
      {"soort":"bijv","zin":"Een met pinda's ___ slinger hing in de appelboom.","cue":"vullen","goed":"gevulde","uitleg":"Het voltooid deelwoord van vullen is gevuld: de l zit niet in 't kofschip, dus een d. Voor slinger komt er een e achter: gevulde."},
      {"soort":"val","zin":"Het ___ me dat er zoveel mezen in onze tuin zitten.","cue":"verbazen","goed":"verbaast","uitleg":"Het gaat over nu: tegenwoordige tijd. Het onderwerp is het: stam + t. De stam van verbazen is verbaas (de z wordt een s): verbaast. Verbaasd met een d is het voltooid deelwoord (ik ben verbaasd)."},
      {"soort":"val","zin":"___ je buurvrouw ook mee met de vogeltelling?","cue":"meedoen","goed":"doet","uitleg":"Je buurvrouw betekent jouw buurvrouw: een zij, niet jij. Het gaat over nu: stam + t. Doe + t = doet (mee)."},
      {"soort":"tt","zin":"De merel in onze tuin ___ elke ochtend al om zeven uur.","cue":"zingen","goed":"zingt","uitleg":"Elke ochtend: tegenwoordige tijd. Het onderwerp is de merel (in onze tuin), een hij: stam + t. Zing + t = zingt."},
      {"soort":"dd","zin":"Gisteren ___ de vogels in de dakgoot in een plasje water.","cue":"baden","goed":"baadden","uitleg":"Gisteren: verleden tijd. De vogels is meervoud. De stam baad (lange aa) eindigt op een d: baad + den = baadden."},
      {"soort":"vd","zin":"Het voederhuisje is door de storm van de paal ___.","cue":"afwaaien","goed":"afgewaaid","uitleg":"Is + voltooid deelwoord. Ge- komt tussen af en waai. De stam waai eindigt op een klinker, niet in 't kofschip, dus een d: afgewaaid.","pittig":true},
      {"soort":"tt","zin":"De groep spreeuwen die elke avond boven het weiland vliegt, ___ steeds andere vormen in de lucht.","cue":"maken","goed":"maakt","uitleg":"Elke avond: tegenwoordige tijd. Het onderwerp is de groep (spreeuwen): dat is één groep, dus stam + t. Maak + t = maakt.","pittig":true}
    ],
    // Dag 93 — wo 20 januari
    [
      {"soort":"tt","zin":"Door de kou ___ mijn neus de hele dag.","cue":"lopen","goed":"loopt","uitleg":"Het gaat over nu: tegenwoordige tijd. Het onderwerp is mijn neus, een hij: stam + t. Loop + t = loopt."},
      {"soort":"tt","zin":"Bij gladheid ___ de gemeente zout op de wegen.","cue":"strooien","goed":"strooit","uitleg":"Bij gladheid, elke keer: tegenwoordige tijd. De gemeente is een zij: stam + t. Strooi + t = strooit."},
      {"soort":"dd","zin":"Vorige week ___ het weerbericht dat er code oranje gold voor gladheid.","cue":"melden","goed":"meldde","uitleg":"Vorige week: verleden tijd. De stam meld eindigt op een d, niet in 't kofschip: meld + de = meldde."},
      {"soort":"vt-sterk","zin":"Vanochtend ___ ik op de stoep voor ons huis uit.","cue":"uitglijden","goed":"gleed","uitleg":"Vanochtend: dat is al gebeurd, verleden tijd. Glijden is een sterk werkwoord: gleed (uit). Er komt geen -de achter."},
      {"soort":"tt","zin":"Mijn opa ___ met dit weer liever binnen bij de kachel.","cue":"blijven","goed":"blijft","uitleg":"Met dit weer, nu: tegenwoordige tijd. Mijn opa is een hij: stam + t. De stam van blijven is blijf (v wordt f): blijft."},
      {"soort":"vt","zin":"Gisteren ___ het zo hard dat de school pas om tien uur begon.","cue":"sneeuwen","goed":"sneeuwde","uitleg":"Gisteren: verleden tijd. De stam sneeuw eindigt op een w, die zit niet in 't kofschip: sneeuw + de = sneeuwde."},
      {"soort":"engels","zin":"Gisteren ___ mijn moeder op haar telefoon of de school wel open was.","cue":"checken","goed":"checkte","uitleg":"Gisteren: verleden tijd. De stam is check en eindigt op een k-klank. Die zit in 't kofschip: check + te = checkte."},
      {"soort":"val","zin":"___ je niet ziek als je zonder jas naar buiten gaat?","cue":"worden","goed":"word","uitleg":"Het gaat over nu: tegenwoordige tijd. Je staat achter het werkwoord (word je), dus geen t: alleen de stam, word."},
      {"soort":"val","zin":"Het pad naar school is vanochtend ___ met zout.","cue":"bestrooien","goed":"bestrooid","uitleg":"Is + voltooid deelwoord. Bestrooien begint met be-, dus geen ge-. De stam bestrooi eindigt op een klinker, niet in 't kofschip: bestrooid, met een d."},
      {"soort":"dd","zin":"Vorige winter ___ twee jongens een hond die door het ijs was gezakt.","cue":"redden","goed":"redden","uitleg":"Vorige winter: verleden tijd. Twee jongens is meervoud. De stam red eindigt op een d: red + den = redden. Dat lijkt op het hele werkwoord, maar hier is het de verleden tijd."},
      {"soort":"bijv","zin":"Mijn ___ wanten lagen te drogen op de verwarming.","cue":"doorweken","goed":"doorweekte","uitleg":"Het voltooid deelwoord van doorweken is doorweekt: er komt geen ge- bij, en de stam doorweek eindigt op een k ('t kofschip), dus een t. Voor wanten komt er een e achter: doorweekte.","pittig":true},
      {"soort":"dd","zin":"Gisteren ___ de scheidsrechter de voetbalwedstrijd van zaterdag af vanwege de sneeuw.","cue":"afgelasten","goed":"gelastte","uitleg":"Gisteren: verleden tijd. Het werkwoord is afgelasten: de stam is gelast (gelast af). Die eindigt op een t, en die zit in 't kofschip: gelast + te = gelastte.","pittig":true}
    ],
    // Dag 94 — do 21 januari
    [
      {"soort":"tt","zin":"De ijsmeester ___ elke ochtend hoe dik het ijs is.","cue":"meten","goed":"meet","uitleg":"Elke ochtend: tegenwoordige tijd. De ijsmeester is een hij: stam + t. Maar de stam meet eindigt al op een t: meet."},
      {"soort":"tt","zin":"Ik ___ me een beetje zenuwachtig voor de toets.","cue":"voelen","goed":"voel","uitleg":"Het gaat over nu: tegenwoordige tijd. Bij ik schrijf je alleen de stam, zonder t: ik voel (me)."},
      {"soort":"dd","zin":"Gisteravond ___ mijn moeder en ik alvast mijn etui en een flesje water klaar.","cue":"klaarzetten","goed":"zetten","uitleg":"Gisteravond: verleden tijd. Mijn moeder en ik is meervoud. De stam zet eindigt op een t: zet + ten = zetten (klaar). Dat lijkt op het hele werkwoord, maar hier is het de verleden tijd."},
      {"soort":"vt-sterk","zin":"Vorige winter ___ het ijs onder de voeten van mijn oom.","cue":"breken","goed":"brak","uitleg":"Vorige winter: verleden tijd. Breken is een sterk werkwoord: de verleden tijd is brak. Er komt geen -te achter."},
      {"soort":"tt","zin":"Wie bij de toets een vraag niet ___, gaat gewoon door naar de volgende.","cue":"weten","goed":"weet","uitleg":"\"Gaat\": tegenwoordige tijd. Het onderwerp is wie: één persoon. Stam + t, maar de stam weet eindigt al op een t: weet."},
      {"soort":"vd","zin":"Ik heb de hele week elke dag een kwartier ___.","cue":"oefenen","goed":"geoefend","uitleg":"Heb + voltooid deelwoord: ge + stam oefen + d. De n zit niet in 't kofschip, dus een d: geoefend."},
      {"soort":"val","zin":"___ jouw moeder morgen mee naar school?","cue":"meelopen","goed":"loopt","uitleg":"Jouw moeder is een zij, niet jij. Het gaat over nu: stam + t. Loop + t = loopt (mee)."},
      {"soort":"val","zin":"Wat ___ je morgen mee naar de toets?","cue":"meenemen","goed":"neem","uitleg":"Morgen: tegenwoordige tijd. Je (jij) staat achter het werkwoord, dus geen t: neem je (mee)."},
      {"soort":"tt","zin":"Mijn opa ___ elke winter dat het weer net zo koud wordt als vroeger.","cue":"hopen","goed":"hoopt","uitleg":"Elke winter: tegenwoordige tijd. Mijn opa is een hij: stam + t. De stam van hopen is hoop (lange oo): hoopt."},
      {"soort":"dd","zin":"Vorige winter ___ er bij ons in de straat elke avond kaarsjes voor de ramen.","cue":"branden","goed":"brandden","uitleg":"Vorige winter: verleden tijd. Het onderwerp is kaarsjes, meer dan één. De stam brand eindigt op een d: brand + den = brandden."},
      {"soort":"vt-sterk","zin":"Gisteren ___ door de strenge vorst bij ons in de straat een uur lang de stroom uit.","cue":"uitvallen","goed":"viel","uitleg":"Gisteren: verleden tijd. Uitvallen gaat als vallen, een sterk werkwoord: viel (uit). Het onderwerp staat achteraan: de stroom, één ding, dus viel en niet vielen.","pittig":true},
      {"soort":"val","zin":"De vragen die jij lastig ___, kun je later nog een keer bekijken.","cue":"vinden","goed":"vindt","uitleg":"Het gaat over nu: tegenwoordige tijd. In het stukje \"die jij lastig ___\" is jij het onderwerp, en jij staat vóór het werkwoord. Dan stam + t: jij vindt. Alleen als jij áchter het werkwoord staat, valt de t weg (vind jij).","pittig":true}
    ],
    // Dag 95 — vr 22 januari
    [
      {"soort":"tt","zin":"Mijn vader ___ morgen een extra lekkere boterham voor me.","cue":"smeren","goed":"smeert","uitleg":"Morgen: tegenwoordige tijd. Mijn vader is een hij: stam + t. Smeer + t = smeert."},
      {"soort":"tt","zin":"Ik ___ mijn rugzak vanavond al in.","cue":"inpakken","goed":"pak","uitleg":"Vanavond: tegenwoordige tijd. Bij ik schrijf je alleen de stam, zonder t: ik pak (in)."},
      {"soort":"dd","zin":"Vorige zomer ___ de gemeente het fietspad naar onze school.","cue":"verbreden","goed":"verbreedde","uitleg":"Vorige zomer: verleden tijd. De stam verbreed eindigt op een d, niet in 't kofschip: verbreed + de = verbreedde."},
      {"soort":"vt-sterk","zin":"Gisteren ___ de juf tegen ons dat we vooral rustig moeten blijven.","cue":"zeggen","goed":"zei","uitleg":"Gisteren: verleden tijd. Zeggen is een onregelmatig werkwoord: de verleden tijd is zei (meervoud zeiden)."},
      {"soort":"tt","zin":"Wie morgen op tijd ___, hoeft zich niet te haasten.","cue":"vertrekken","goed":"vertrekt","uitleg":"\"Hoeft\": tegenwoordige tijd. Het onderwerp is wie: één persoon. Stam vertrek + t = vertrekt."},
      {"soort":"bijv","zin":"Met een goed ___ hoofd ga je de toets beter in.","cue":"uitrusten","goed":"uitgerust","uitleg":"Het voltooid deelwoord van uitrusten is uitgerust: ge- komt tussen uit en rust, en de stam eindigt al op een t. Hoofd is een het-woord met een ervoor, dus er komt geen e achter: een uitgerust hoofd."},
      {"soort":"engels","zin":"Vanavond ___ ik niet, want ik wil op tijd slapen.","cue":"gamen","goed":"game","uitleg":"Vanavond: tegenwoordige tijd. Bij ik schrijf je alleen de stam. De stam van gamen is game (je zegt geem): ik game."},
      {"soort":"val","zin":"Heb je je wekker voor morgen al ___?","cue":"zetten","goed":"gezet","uitleg":"Heb + voltooid deelwoord: ge + zet. De stam eindigt al op een t, dus er komt geen t bij: gezet."},
      {"soort":"tt","zin":"Mijn zusje ___ me morgen uit bij de voordeur.","cue":"uitzwaaien","goed":"zwaait","uitleg":"Morgen: tegenwoordige tijd. Mijn zusje is een zij: stam + t. Zwaai + t = zwaait (uit)."},
      {"soort":"dd","zin":"Gisteren ___ mijn vriendinnen en ik bij de oefentoets geen enkele keer zomaar een antwoord.","cue":"raden","goed":"raadden","uitleg":"Gisteren: verleden tijd. Het onderwerp is mijn vriendinnen en ik, meer dan één. De stam raad eindigt op een d: raad + den = raadden."},
      {"soort":"dd","zin":"De zinnen die we gisteren in de klas ___, stonden allemaal in de oefentoets.","cue":"ontleden","goed":"ontleedden","uitleg":"Gisteren: verleden tijd. In het stukje \"die we gisteren ___\" is we het onderwerp, meer dan één. De stam ontleed eindigt op een d: ontleed + den = ontleedden.","pittig":true},
      {"soort":"vd","zin":"Ik heb me de afgelopen maanden goed op de toets ___.","cue":"voorbereiden","goed":"voorbereid","uitleg":"Heb + voltooid deelwoord. Voorbereiden is voor + bereiden, en bereiden krijgt geen ge- (het begint met be-). De stam bereid eindigt al op een d: voorbereid.","pittig":true}
    ]
  ],

  woorden: [
    // Dag 89
    [
      {"soort":"hoofdletter","zin":"Op wintersport in ___ leerde mijn neef skiën.","goed":"Zwitserland","fout":["zwitserland","Zwietserland"],"uitleg":"Zwitserland is de naam van een land, dus met een hoofdletter. Je schrijft een gewone i: Zwit-ser-land."},
      {"soort":"meervoud","zin":"De ___ van de ijsbaan zijn vandaag allebei open.","goed":"kassa's","fout":["kassas","kassaas"],"uitleg":"Kassa eindigt op een a. Met alleen een s zou je kassas lezen, met een korte a. Daarom komt er een apostrof: kassa's."},
      {"soort":"tussen-s","zin":"Op de ___ van de ijsclub kreeg iedereen een oliebol.","goed":"nieuwjaarsreceptie","fout":["nieuwjaarreceptie","nieuwjaarsresseptie"],"uitleg":"Je hoort een s tussen nieuwjaar en receptie, dus die schrijf je: nieuwjaarsreceptie."},
      {"soort":"tussen-n","zin":"In de winter hangen we een ___ in de tuin.","goed":"mezenbol","fout":["mezebol","meezenbol"],"uitleg":"Het meervoud van mees is mezen. Dan schrijf je de n ook in de samenstelling: mezenbol. Me-zen: één e, want die staat aan het eind van de klankgroep."},
      {"soort":"-ig-lijk-isch","zin":"Met deze dooi is schaatsen morgen ___.","goed":"onmogelijk","fout":["onmogelek","onmogelijck"],"uitleg":"Je hoort -luk aan het eind, maar je schrijft -lijk: onmogelijk."},
      {"soort":"klankgroepen","zin":"Mijn ___ zijn helemaal koud van het schaatsen.","goed":"tenen","fout":["teenen","tennen"],"uitleg":"Te-nen: de lange ee staat aan het eind van de klankgroep, dus schrijf je één e. Teen, maar tenen."},
      {"soort":"c-k-s","zin":"De ___ van de nieuwe school liet ons de fietsenstalling zien.","goed":"conciërge","fout":["konsiërge","conciërsje"],"uitleg":"Conciërge komt uit het Frans. Je hoort een k en een s, maar je schrijft twee keer een c: con-ci-ër-ge. Het trema laat zien dat de e los van de i klinkt."},
      {"soort":"apostrof","zin":"Ik leen ___ oude Friese doorlopers.","goed":"opa's","fout":["opas","opaas"],"uitleg":"Opa eindigt op een a. Met alleen een s zou je opas lezen, met een korte a. Daarom zet je een apostrof vóór de s: opa's."},
      {"soort":"tussen-s","zin":"Op het plein voor het ___ ligt een kleine ijsbaan.","goed":"stadhuis","fout":["stadshuis","stathuis"],"uitleg":"Een tussen-s schrijf je alleen als je hem hoort. Bij stadhuis hoor je geen s: stad-huis. Bij stadspark hoor je hem wel.","pittig":true},
      {"soort":"leenwoord","zin":"De kunstrijdster draaide een snelle ___ op het ijs.","goed":"pirouette","fout":["piroeëtte","pirouwette"],"uitleg":"Pirouette komt uit het Frans. De oe-klank schrijf je als ou, en het eindigt op -ette: pi-rou-et-te.","pittig":true}
    ],
    // Dag 90
    [
      {"soort":"ei-ij","zin":"Ik heb een foto als ___ dat er een specht in onze tuin zat.","goed":"bewijs","fout":["beweis","bewijz"],"uitleg":"Bewijs schrijf je met de lange ij, net als bewijzen. Aan het eind hoor en schrijf je een s."},
      {"soort":"hoofdletter","zin":"Op de middelbare school krijgt mijn nichtje ook ___.","goed":"Spaans","fout":["spaans","Spaanz"],"uitleg":"Talen schrijf je met een hoofdletter, net als landen: Spaans."},
      {"soort":"leenwoord","zin":"Op de open dag kregen we een ___ met informatie over alle vakken.","goed":"brochure","fout":["brosjure","brochuure"],"uitleg":"Brochure komt uit het Frans. De sj-klank schrijf je als ch: bro-chu-re. De uu aan het eind van de klankgroep schrijf je met één u."},
      {"soort":"au-ou","zin":"Kom ___ binnen, het is koud buiten!","goed":"gauw","fout":["gouw","gaauw"],"uitleg":"Gauw (snel) schrijf je met au, net als blauw. Het eindigt op -auw."},
      {"soort":"g-ch","zin":"Ik begin het nieuwe jaar met een nieuw ___.","goed":"dagboek","fout":["dachboek","dagbook"],"uitleg":"Dagboek komt van dag, en dag schrijf je met een g (dagen). Dus ook dagboek met een g."},
      {"soort":"trema","zin":"De kerstvakantie is ___, morgen gaan we weer naar school.","goed":"geëindigd","fout":["geeindigd","geëindigt"],"uitleg":"Ge + eindigd: zonder trema zou je gee lezen. Het trema laat zien dat er een nieuwe klankgroep begint. Het is een voltooid deelwoord: de g zit niet in 't kofschip, dus een d."},
      {"soort":"weetwoord","zin":"Mijn neef wordt dit jaar ___.","goed":"achttien","fout":["achtien","agttien"],"uitleg":"Acht + tien: je hoort één t, maar je schrijft er twee, want het is acht en tien aan elkaar."},
      {"soort":"-tie","zin":"Met genoeg ___ kun je alles leren.","goed":"motivatie","fout":["motivasie","motivatsie"],"uitleg":"Je hoort sie of tsie, maar je schrijft -tie: motivatie."},
      {"soort":"koppelteken","zin":"Bij de vogeltelling zagen we een ___ boven het meer.","goed":"zeearend","fout":["zee-arend","zeearrend"],"uitleg":"Zee + arend. Een e en een a lees je niet samen als één klank, dus je hoeft ze niet uit elkaar te halen: geen koppelteken. Net als bij fotoalbum.","pittig":true},
      {"soort":"meervoud","zin":"In het lokaal aardrijkskunde stond een kast vol ___.","goed":"atlassen","fout":["atlasen","atlases"],"uitleg":"Atlas heeft een korte a aan het eind. In het meervoud komt -en erachter, en dan wordt de s dubbel: at-las-sen.","pittig":true}
    ],
    // Dag 91
    [
      {"soort":"hoofdletter","zin":"Op de open dag hoorde ik een proefles over de ___.","goed":"Romeinen","fout":["romeinen","Romijnen"],"uitleg":"De Romeinen waren een volk, de inwoners van het oude Rome. Namen van volken krijgen een hoofdletter. Je schrijft de korte ei."},
      {"soort":"meervoud","zin":"Op de nieuwe school zijn twee ___ vol computers.","goed":"lokalen","fout":["lokaalen","lokallen"],"uitleg":"Lo-ka-len: de lange aa staat aan het eind van de klankgroep, dus één a. Lokaal, maar lokalen."},
      {"soort":"tussen-s","zin":"Op de middelbare school krijg je ook het vak ___.","goed":"levensbeschouwing","fout":["levenbeschouwing","levensbeschauwing"],"uitleg":"Je hoort een s tussen leven en beschouwing, dus die schrijf je: levensbeschouwing."},
      {"soort":"tussen-n","zin":"Achter de school stond een ___ met echte kippen.","goed":"kippenhok","fout":["kippehok","kipenhok"],"uitleg":"Het meervoud van kip is kippen. Dan schrijf je de n ook in de samenstelling: kippenhok."},
      {"soort":"verkleinwoord","zin":"Iedere bezoeker kreeg een ___ met de plattegrond.","goed":"foldertje","fout":["folderje","folderetje"],"uitleg":"Folder eindigt op -er met een zachte e (uh). Dan komt er -tje achter: foldertje."},
      {"soort":"klankgroepen","zin":"In de gangen hingen ___ van leerlingen.","goed":"tekeningen","fout":["teekeningen","tekenningen"],"uitleg":"Te-ke-nin-gen: de lange ee aan het eind van de eerste klankgroep schrijf je met één e. Na de zachte e (uh) verdubbel je de n niet."},
      {"soort":"koppelteken","zin":"De school heeft een eigen ___ waar je filmpjes kunt maken.","goed":"tv-studio","fout":["tvstudio","tv studio"],"uitleg":"Tv is een afkorting die je letter voor letter uitspreekt. Daarna zet je een koppelteken: tv-studio, net als tv-programma."},
      {"soort":"bijvoeglijk","zin":"Ik kreeg een ___ tas met het logo van de school.","goed":"linnen","fout":["linne","linen"],"uitleg":"Een tas van linnen is een linnen tas: gemaakt van een stof, dus -en. Na de korte i komt een dubbele n."},
      {"soort":"dubbel","zin":"De school heeft een prachtige ___ met drie gymzalen.","goed":"accommodatie","fout":["accomodatie","acommodatie"],"uitleg":"Accommodatie heeft twee keer een dubbele medeklinker: ac-com-mo-da-tie, dus dubbel c en dubbel m.","pittig":true},
      {"soort":"c-k-s","zin":"Op de open dag deden we een ___ in het scheikundelokaal.","goed":"practicum","fout":["praktikum","practikum"],"uitleg":"Practicum schrijf je met twee keer een c die als k klinkt: prac-ti-cum. Net als bij cactus.","pittig":true}
    ],
    // Dag 92
    [
      {"soort":"ei-ij","zin":"Bij de vogeltelling zag ik een ___ langs de sloot flitsen.","goed":"ijsvogel","fout":["eisvogel","ijsfogel"],"uitleg":"IJsvogel schrijf je met de lange ij, net als ijs. Vogel schrijf je met een v."},
      {"soort":"hoofdletter","zin":"Veel wilde ganzen overwinteren in ___.","goed":"Friesland","fout":["friesland","Vriesland"],"uitleg":"Friesland is de naam van een provincie, dus met een hoofdletter. Het begint met een F."},
      {"soort":"leenwoord","zin":"Bij het voederhuisje hangt een kleine ___ om de vogels te filmen.","goed":"webcam","fout":["webkam","webcem"],"uitleg":"Webcam komt uit het Engels: web en cam(era). Je schrijft het zoals in het Engels, met een c en een a."},
      {"soort":"au-ou","zin":"Een ___ is een zwarte vogel met een grijze nek.","goed":"kauw","fout":["kouw","kau"],"uitleg":"Kauw (de vogel) schrijf je met -auw, net als blauw."},
      {"soort":"-ig-lijk-isch","zin":"De koekoek maakt een heel ___ geluid: steeds hetzelfde.","goed":"eentonig","fout":["eentonich","eentoonig"],"uitleg":"Je hoort -ech of -ug aan het eind, maar je schrijft -ig. Een-to-nig: de lange o aan het eind van de klankgroep schrijf je met één o."},
      {"soort":"trema","zin":"Op de lijst stonden de vogels in verschillende ___.","goed":"categorieën","fout":["categorieen","catagorieën"],"uitleg":"Categorie + en: zonder trema zou je ee lezen. Het trema laat zien dat de e bij een nieuwe klankgroep hoort: ca-te-go-rie-ën."},
      {"soort":"weetwoord","zin":"Er zaten wel tien mussen ___ op het voederhuisje.","goed":"tegelijkertijd","fout":["tegelijkertijt","tegelijkerteid"],"uitleg":"Tegelijkertijd moet je weten: tegelijk + er + tijd. Tijd schrijf je met ij en een d (tijden)."},
      {"soort":"dubbel","zin":"Onder elke vogelfoto stond een kort ___.","goed":"commentaar","fout":["comentaar","commentar"],"uitleg":"Commentaar schrijf je met dubbel m: com-men-taar. Aan het eind staat een lange aa voor de r, dus twee a's."},
      {"soort":"tussen-n","zin":"Na de vogeltelling aten we een kom warme ___.","goed":"erwtensoep","fout":["erwtesoep","ertensoep"],"uitleg":"Erwt heeft als meervoud erwten. Dan schrijf je de n in de samenstelling: erwtensoep. Ook al hoor je de w en de n bijna niet.","pittig":true},
      {"soort":"-tie","zin":"De ___ van vogels naar het zuiden is een lange reis.","goed":"migratie","fout":["migrasie","miegratie"],"uitleg":"Je hoort sie of tsie, maar je schrijft -tie: migratie. Mi-gra-tie: de i aan het begin schrijf je met één letter.","pittig":true}
    ],
    // Dag 93
    [
      {"soort":"hoofdletter","zin":"Volgens het weerbericht gaat het vooral in ___ sneeuwen.","goed":"Drenthe","fout":["drenthe","Drente"],"uitleg":"Drenthe is de naam van een provincie, dus met een hoofdletter. Aan het eind schrijf je -the."},
      {"soort":"meervoud","zin":"Bij de gemeentewerf staan twee ___ vol strooizout.","goed":"silo's","fout":["silos","siloos"],"uitleg":"Silo eindigt op een o. Met alleen een s zou je silos lezen, met een korte o. Daarom komt er een apostrof: silo's."},
      {"soort":"tussen-s","zin":"Door de gladheid gebeurden er veel ___.","goed":"verkeersongelukken","fout":["verkeerongelukken","verkeers-ongelukken"],"uitleg":"Je hoort een s tussen verkeer en ongelukken, dus die schrijf je: verkeersongelukken. Het is één woord, zonder koppelteken."},
      {"soort":"tussen-n","zin":"Op de stoep lag een ___, en mijn broer gleed er bijna over uit.","goed":"bananenschil","fout":["bananeschil","bannanenschil"],"uitleg":"Het meervoud van banaan is bananen. Dan schrijf je de n ook in de samenstelling: bananenschil."},
      {"soort":"g-ch","zin":"Op de stoep lag een dun ___ ijs.","goed":"laagje","fout":["laachje","laagie"],"uitleg":"Laagje komt van laag, en dat schrijf je met een g (lagen). Het verkleinwoord houdt de g: laagje."},
      {"soort":"verkleinwoord","zin":"Er zat een raar ___ in mijn sneeuwbal.","goed":"dingetje","fout":["dingje","dingentje"],"uitleg":"Ding eindigt op -ng na een korte klank. Dan krijg je -etje: dingetje, net als ringetje."},
      {"soort":"c-k-s","zin":"Mijn oma kreeg een ___ tegen de griep.","goed":"vaccin","fout":["vaksin","vacsin"],"uitleg":"Vaccin komt uit het Latijn. Je hoort ks, maar je schrijft cc: de eerste c klinkt als k, de tweede als s (voor de i)."},
      {"soort":"apostrof","zin":"Ik heb ___ wanten per ongeluk mee naar huis genomen.","goed":"Thomas'","fout":["Thomas's","Thomases"],"uitleg":"Thomas eindigt op een s. Bij een naam die op een s eindigt, zet je alleen een apostrof erachter: Thomas' wanten."},
      {"soort":"trema","zin":"Het grijze weer kan je humeur flink ___.","goed":"beïnvloeden","fout":["beinvloeden","beïnfloeden"],"uitleg":"Be + invloeden: zonder trema zou je bei lezen, zoals in beitel. Het trema op de i laat zien dat er een nieuwe klankgroep begint: be-in-vloe-den.","pittig":true},
      {"soort":"leenwoord","zin":"Mijn moeder dronk een ___ in het restaurant bij de ijsbaan.","goed":"cappuccino","fout":["cappucino","capuccino"],"uitleg":"Cappuccino komt uit het Italiaans: dubbel p en dubbel c, cap-puc-ci-no.","pittig":true}
    ],
    // Dag 94
    [
      {"soort":"ei-ij","zin":"Na tien rondjes schaatsen waren mijn benen helemaal ___.","goed":"stijf","fout":["steif","stijv"],"uitleg":"Stijf schrijf je met de lange ij. Aan het eind schrijf je een f, ook al wordt het stijve."},
      {"soort":"hoofdletter","zin":"Veel ___ schaatsen in januari op een meer in Oostenrijk.","goed":"Nederlanders","fout":["nederlanders","Nederlandders"],"uitleg":"Nederlanders zijn de inwoners van Nederland. Inwoners van een land schrijf je met een hoofdletter."},
      {"soort":"leenwoord","zin":"Na de wedstrijd mochten de drie snelste schaatsers op het ___.","goed":"podium","fout":["poodium","podiom"],"uitleg":"Podium komt uit het Latijn. Po-di-um: de o aan het eind van de klankgroep schrijf je met één o, en het woord eindigt op -um."},
      {"soort":"au-ou","zin":"Het ijs was nog niet ___, dus we mochten er niet op.","goed":"betrouwbaar","fout":["betraubaar","betrouwbar"],"uitleg":"Betrouwbaar komt van trouw, met ou. Trouw + baar: betrouwbaar."},
      {"soort":"-ig-lijk-isch","zin":"Na een uur op het ijs was ik ___ moe.","goed":"behoorlijk","fout":["behoorlek","behoorluk"],"uitleg":"Je hoort -luk aan het eind, maar je schrijft -lijk: behoorlijk."},
      {"soort":"klankgroepen","zin":"De kinderen gooiden ___ naar elkaar.","goed":"sneeuwballen","fout":["sneeuwbalen","sneeuwbaalen"],"uitleg":"Bal-len: je hoort een korte a, dus verdubbel je de l."},
      {"soort":"koppelteken","zin":"In de bus naar de ijsbaan las ik een ___ op mijn telefoon.","goed":"e-book","fout":["ebook","e book"],"uitleg":"Bij e-book staat de e voor elektronisch. Dan zet je een koppelteken na de e, net als bij e-mail."},
      {"soort":"bijvoeglijk","zin":"In het museum stond een ___ beeld van een schaatskampioen.","goed":"wassen","fout":["wasen","wassend"],"uitleg":"Een beeld van was is een wassen beeld: gemaakt van iets, dus -en. Na de korte a komt een dubbele s."},
      {"soort":"weetwoord","zin":"Ik zocht ___ naar mijn verloren want; hij was echt weg.","goed":"tevergeefs","fout":["tevergeefts","te vergeefs"],"uitleg":"Tevergeefs (voor niets) schrijf je als één woord, met ee in het midden en een s aan het eind.","pittig":true},
      {"soort":"hoofdletter","zin":"Op tv zwaaide ___ Amalia naar de schaatsers.","goed":"prinses","fout":["Prinses","princes"],"uitleg":"Een titel zoals koning of prinses schrijf je met een kleine letter, ook vlak voor een naam: prinses Amalia. Alleen de naam krijgt een hoofdletter.","pittig":true}
    ],
    // Dag 95
    [
      {"soort":"ei-ij","zin":"Vanavond ga ik ___ naar bed, want morgen is de toets.","goed":"bijtijds","fout":["beitijds","bijtijts"],"uitleg":"Bijtijds (op tijd) schrijf je twee keer met de lange ij: bij + tijd + s. Tijd eindigt op een d (tijden)."},
      {"soort":"meervoud","zin":"In mijn etui zitten twee scherpe ___.","goed":"potloden","fout":["potlooden","potlodden"],"uitleg":"Pot-lo-den: de lange oo staat aan het eind van de klankgroep, dus één o. Potlood, maar potloden."},
      {"soort":"tussen-s","zin":"Mijn knuffel is mijn ___: hij gaat mee naar school.","goed":"geluksbrenger","fout":["gelukbrenger","geluksprenger"],"uitleg":"Je hoort een s tussen geluk en brenger, dus die schrijf je: geluksbrenger."},
      {"soort":"tussen-n","zin":"Bij het ontbijt drink ik morgenvroeg een glas ___.","goed":"druivensap","fout":["druivesap","druifensap"],"uitleg":"Het meervoud van druif is druiven. Dan schrijf je de n ook in de samenstelling: druivensap."},
      {"soort":"g-ch","zin":"De toets duurt twee ___.","goed":"ochtenden","fout":["ogtenden","ochtende"],"uitleg":"Ochtend schrijf je met ch, dat moet je onthouden. Het meervoud is ochtenden."},
      {"soort":"trema","zin":"Bij de toets mag je niets van je buurman ___.","goed":"kopiëren","fout":["kopieren","kopieëren"],"uitleg":"Kopie + eren: het trema komt op de e waar een nieuwe klankgroep begint: ko-pi-ë-ren. Na de i schrijf je maar één e."},
      {"soort":"-tie","zin":"Voor de toets begint, krijg je een korte ___.","goed":"introductie","fout":["introduksie","introducsie"],"uitleg":"Je hoort ksie, maar je schrijft -ctie: introductie, net als instructie."},
      {"soort":"dubbel","zin":"Morgen begint ___ de IEP-toets.","goed":"officieel","fout":["offisieel","oficieel"],"uitleg":"Officieel schrijf je met dubbel f: of-fi-ci-eel. De s-klank schrijf je met een c."},
      {"soort":"verkleinwoord","zin":"Mijn tante kreeg vorige week een ___.","goed":"baby'tje","fout":["babytje","baby'etje"],"uitleg":"Baby eindigt op een y die klinkt als ie. Dan zet je een apostrof vóór -tje: baby'tje, net als hobby'tje.","pittig":true},
      {"soort":"ei-ij","zin":"Na de toets is er een ___ voor alle ouders.","goed":"bijeenkomst","fout":["beieenkomst","bij-eenkomst"],"uitleg":"Bijeenkomst komt van bij + een + komen: daarom de lange ij. Een ij en een e lees je niet samen, dus geen koppelteken.","pittig":true}
    ]
  ],

  zinnen: [
    // Dag 89
    [
      {"soort":"komma","vorm":"komma","zin":"Omdat het hard had gevroren mochten we op de sloot schaatsen.","komma":[4],"uitleg":"Twee persoonsvormen: had en mochten. De bijzin met omdat staat vooraan; waar de twee delen elkaar raken, na gevroren, komt een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Op zaterdag schaatst mijn hele familie op de plas achter het dorp.","goed":[2],"uitleg":"De persoonsvorm is \"schaatst\": Schaatst mijn hele familie op de plas? In de verleden tijd wordt het \"schaatste\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Hoe laat gaat de ijsbaan open? Ik wil er vroeg bij zijn.","fout":["Hoe laat gaat de ijsbaan open. Ik wil er vroeg bij zijn.","Hoe laat gaat de ijsbaan open? ik wil er vroeg bij zijn."],"uitleg":"De eerste zin is een vraag, dus een vraagteken. Na een vraagteken begint een nieuwe zin met een hoofdletter."},
      {"soort":"vergelijken","vorm":"kies","zin":"Het ijs is vandaag even dik ___ gisteren.","goed":"als","fout":["dan"],"uitleg":"Even dik betekent: er is geen verschil. Bij gelijk (even ... als, net zo ... als) gebruik je \"als\"."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Kijk uit,” riep de ijsmeester, “daar is het ijs nog te dun!”","fout":["“Kijk uit,” riep de ijsmeester, “Daar is het ijs nog te dun!”","“Kijk uit” riep de ijsmeester, “daar is het ijs nog te dun!”"],"uitleg":"De ijsmeester roept één zin, die in tweeën is geknipt. Na kijk uit komt een komma, en na riep de ijsmeester gaat zijn zin verder met een kleine letter: “daar”.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Toen we bij de plas aankwamen, bleek het ijs al gesmolten te zijn.","fout":["Toen we bij de plas aankwamen, het ijs bleek al gesmolten te zijn.","Toen we kwamen bij de plas aan, bleek het ijs al gesmolten te zijn."],"uitleg":"In de bijzin met toen staat het werkwoord achteraan: toen we bij de plas aankwamen. Daarna komt meteen de persoonsvorm, nog vóór het onderwerp: bleek het ijs.","pittig":true}
    ],
    // Dag 90
    [
      {"soort":"komma","vorm":"komma","zin":"Oma gelukkig nieuwjaar!","komma":[0],"uitleg":"Oma wordt aangesproken. Na de naam van wie je aanspreekt komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Op nieuwjaarsdag kwamen mijn oom en zijn twee zoontjes op bezoek.","goed":[3,4,5,6,7,8],"uitleg":"De persoonsvorm is \"kwamen\". Wie kwamen er op bezoek? Mijn oom en zijn twee zoontjes. Samen zijn ze het onderwerp, daarom staat \"kwamen\" in het meervoud."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Gelukkig nieuwjaar!” riepen de buren over de schutting.","fout":["“Gelukkig nieuwjaar!”, riepen de buren over de schutting.","“Gelukkig nieuwjaar!” Riepen de buren over de schutting."],"uitleg":"Na een uitroepteken komt geen komma meer. De zin gaat daarna gewoon door, dus riepen krijgt een kleine letter."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn ouders hebben een voornemen: ___ willen minder op hun telefoon kijken.","goed":"ze","fout":["hun"],"uitleg":"Wie willen minder kijken? Ze (zij): dat is het onderwerp. Als onderwerp gebruik je \"zij\" of \"ze\", nooit \"hun\"."},
      {"soort":"komma","vorm":"komma","zin":"Meneer Bakker de mentor van de brugklas gaf ons een rondleiding.","komma":[1,6],"uitleg":"De mentor van de brugklas is een bijstelling: het vertelt wie meneer Bakker is. Zo’n extra stukje zet je tussen twee komma’s.","pittig":true},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Het boek ___ ik met kerst kreeg, heb ik al uit.","goed":"dat","fout":["wat"],"uitleg":"Na een het-woord (het boek) gebruik je \"dat\", niet \"wat\". \"Wat\" gebruik je na woorden als alles, iets en niets.","pittig":true}
    ],
    // Dag 91
    [
      {"soort":"komma","vorm":"komma","zin":"Op de open dag bezochten we het lab de sporthal en de aula.","komma":[7],"uitleg":"Bij een opsomming komt er een komma tussen de dingen, maar niet vóór en. Dus alleen een komma na lab."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Op welke school wil jij volgend jaar graag zitten?","goed":[3],"uitleg":"De persoonsvorm is \"wil\": in deze vraag staat hij vlak voor het onderwerp, jij. In de verleden tijd wordt het \"wilde\". \"Zitten\" is een heel werkwoord, geen persoonsvorm."},
      {"soort":"leestekens","vorm":"welke","goed":"Weet jij al naar welke school je gaat?","fout":["Weet jij al naar welke school je gaat.","Weet jij al, naar welke school je gaat?"],"uitleg":"Dit is een echte vraag aan iemand: de zin begint met de persoonsvorm (weet). Dus een vraagteken. Vóór naar welke komt geen komma."},
      {"soort":"congruentie","vorm":"kies","zin":"Een van mijn vriendinnen ___ volgend jaar ook naar die school.","goed":"gaat","fout":["gaan"],"uitleg":"Wie gaat er naar die school? Een van mijn vriendinnen: dat is er maar één, dus enkelvoud: gaat."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"De mentor zei: “Op deze school krijg je in de brugklas ook Frans.”","fout":["De mentor zei: “Op deze school krijg je in de brugklas ook frans.”","De mentor zei: “op deze school krijg je in de brugklas ook Frans.”"],"uitleg":"Na de dubbele punt begint wat de mentor zegt met een hoofdletter: “Op”. Frans is een taal, en talen krijgen ook een hoofdletter.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Morgen gaan mijn ouders en ik naar de open dag van het atheneum.","fout":["Morgen mijn ouders en ik gaan naar de open dag van het atheneum.","Morgen gaat mijn ouders en ik naar de open dag van het atheneum."],"uitleg":"Begint de zin met \"morgen\", dan komt de persoonsvorm meteen daarna: Morgen gaan. Het onderwerp is mijn ouders en ik, meer dan één, dus gaan en niet gaat.","pittig":true}
    ],
    // Dag 92
    [
      {"soort":"komma","vorm":"komma","zin":"Als je een ijsvogel ziet moet je heel stil blijven staan.","komma":[4],"uitleg":"Twee persoonsvormen: ziet en moet. De bijzin staat vooraan, dus waar ze elkaar raken, na ziet, komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"In de appelboom zaten drie kleine koolmezen.","goed":[4,5,6],"uitleg":"De persoonsvorm is \"zaten\". Wie zaten er in de appelboom? Drie kleine koolmezen. \"In de appelboom\" zegt waar: dat is niet het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"Opa fluisterde: “Kijk, daar zit een specht.”","fout":["Opa fluisterde: “kijk, daar zit een specht.”","Opa fluisterde “Kijk, daar zit een specht.”"],"uitleg":"Staat wie het zegt vooraan, dan komt er een dubbele punt. Wat opa fluistert is een eigen zin, dus die begint met een hoofdletter: “Kijk”."},
      {"soort":"vergelijken","vorm":"kies","zin":"Dit jaar zagen we in onze tuin meer vogels ___ vorig jaar.","goed":"dan","fout":["als"],"uitleg":"Meer betekent: er is een verschil. Bij een verschil gebruik je \"dan\": meer dan."},
      {"soort":"komma","vorm":"komma","zin":"Weet jij Sem hoeveel vogels we hebben geteld?","komma":[1,2],"uitleg":"Sem wordt aangesproken, midden in de zin. Dan komt er een komma vóór én na de naam.","pittig":true},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Vorig jaar telde de hele familie van mijn moeder samen meer dan honderd vogels.","goed":[3,4,5,6,7,8],"uitleg":"De persoonsvorm is \"telde\". Wie telde er vogels? De hele familie van mijn moeder. \"Van mijn moeder\" zegt welke familie, dus het hoort erbij. \"Meer dan honderd vogels\" worden geteld: dat is niet het onderwerp.","pittig":true}
    ],
    // Dag 93
    [
      {"soort":"komma","vorm":"komma","zin":"Nadat we de sneeuwpop hadden gebouwd dronken we warme chocolademelk.","komma":[5],"uitleg":"Twee persoonsvormen: hadden en dronken. De bijzin met nadat staat vooraan; na gebouwd raken de twee delen elkaar, dus daar komt een komma."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Gisteren hebben de kinderen van groep 6 een enorme sneeuwpop gebouwd.","goed":[1],"uitleg":"De persoonsvorm is \"hebben\": Hebben de kinderen van groep 6 een sneeuwpop gebouwd? In de verleden tijd wordt het \"hadden\". \"Gebouwd\" blijft hetzelfde: dat is geen persoonsvorm."},
      {"soort":"leestekens","vorm":"welke","goed":"We hebben drie sneeuwpoppen gemaakt: een grote, een kleine en een heel kleine.","fout":["We hebben drie sneeuwpoppen gemaakt; een grote, een kleine en een heel kleine.","We hebben drie sneeuwpoppen gemaakt: een grote, een kleine, en een heel kleine."],"uitleg":"Kondig je een opsomming aan (drie sneeuwpoppen), dan zet je een dubbele punt, geen puntkomma. In de opsomming zelf komt geen komma vóór en."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Het sneeuwballengevecht ___ we in de pauze hielden, was geweldig.","goed":"dat","fout":["die"],"uitleg":"Het sneeuwballengevecht is een het-woord, dus \"dat\". \"Die\" gebruik je bij een de-woord."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Mogen we na school sleeën?” vroeg mijn zusje aan mama.","fout":["“Mogen we na school sleeën”? vroeg mijn zusje aan mama.","“Mogen we na school sleeën?”, vroeg mijn zusje aan mama."],"uitleg":"Het vraagteken hoort bij de vraag, dus binnen de aanhalingstekens. Na een vraagteken komt geen komma meer, en vroeg krijgt een kleine letter.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"Het aantal kinderen dat met de slee naar school kwam, ___ dit jaar groter dan ooit.","goed":"was","fout":["waren"],"uitleg":"Wat was groter dan ooit? Het aantal (kinderen). Dat is één aantal, dus enkelvoud: was. Ook \"dat\" en \"kwam\" laten zien dat het om het aantal gaat.","pittig":true}
    ],
    // Dag 94
    [
      {"soort":"komma","vorm":"komma","zin":"Juf wanneer begint de toets precies?","komma":[0],"uitleg":"De juf wordt aangesproken. Na wie je aanspreekt komt een komma."},
      {"soort":"onderwerp","vorm":"tik","vraag":"Tik alle woorden van het onderwerp aan.","zin":"Volgende week maken alle leerlingen van groep 8 de IEP-toets.","goed":[3,4,5,6,7],"uitleg":"De persoonsvorm is \"maken\". Wie maken de toets? Alle leerlingen van groep 8. \"De IEP-toets\" wordt gemaakt: dat is niet het onderwerp."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Succes morgen!” zei oma door de telefoon.","fout":["“Succes morgen!”, zei oma door de telefoon.","“succes morgen!” zei oma door de telefoon."],"uitleg":"Wat oma zegt, begint met een hoofdletter: “Succes”. Na een uitroepteken komt geen komma meer."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Mijn neven hebben de IEP-toets vorig jaar gemaakt, dus ik heb ___ om tips gevraagd.","goed":"hen","fout":["zij"],"uitleg":"Wie heeft er gevraagd? Ik: dat is het onderwerp. Mijn neven zijn hier niet het onderwerp, dus gebruik je \"hen\" (of \"hun\" of \"ze\"), maar nooit \"zij\"."},
      {"soort":"komma","vorm":"komma","zin":"“Kom Sem we gaan schaatsen” riep mijn zus.","komma":[0,1,4],"uitleg":"Sem wordt aangesproken, midden in wat mijn zus roept: een komma vóór en na Sem. Na schaatsen eindigt wat ze roept, en dan komt riep: ook daar een komma.","pittig":true},
      {"soort":"zinsbouw","vorm":"welke","goed":"Ik ga vroeg naar bed, want morgen is de toets.","fout":["Ik ga vroeg naar bed, want morgen de toets is.","Ik ga vroeg naar bed, omdat morgen is de toets."],"uitleg":"Na \"want\" komt een gewone zin, met de persoonsvorm vooraan: want morgen is de toets. Na \"omdat\" staat de persoonsvorm juist achteraan: omdat morgen de toets is.","pittig":true}
    ],
    // Dag 95
    [
      {"soort":"komma","vorm":"komma","zin":"Ik heb mijn etui een flesje water en een appel ingepakt.","komma":[3],"uitleg":"Bij een opsomming komt er een komma tussen de dingen, maar niet vóór en. Dus alleen een komma na etui."},
      {"soort":"persoonsvorm","vorm":"tik","vraag":"Tik de persoonsvorm aan.","zin":"Morgen begint om half negen de IEP-toets in ons eigen lokaal.","goed":[1],"uitleg":"De persoonsvorm is \"begint\": Begint de IEP-toets morgen om half negen? In de verleden tijd wordt het \"begon\"."},
      {"soort":"leestekens","vorm":"welke","goed":"Ik vraag me af hoe moeilijk de toets wordt.","fout":["Ik vraag me af hoe moeilijk de toets wordt?","Ik vraag me af, hoe moeilijk de toets wordt."],"uitleg":"Er zit een vraag in, maar de zin vertelt alleen dát je je iets afvraagt. Zo’n verstopte vraag eindigt met een punt, en vóór hoe komt geen komma."},
      {"soort":"voornaamwoord","vorm":"kies","zin":"Alles ___ ik geleerd heb, neem ik morgen mee in mijn hoofd.","goed":"wat","fout":["dat"],"uitleg":"Na alles, iets, niets en veel gebruik je \"wat\": alles wat ik geleerd heb."},
      {"soort":"aanhalingstekens","vorm":"welke","goed":"“Weet je wat het belangrijkste is?” vroeg de juf. “Dat je rustig blijft.”","fout":["“Weet je wat het belangrijkste is?” vroeg de juf, “Dat je rustig blijft.”","“Weet je wat het belangrijkste is”? vroeg de juf. “Dat je rustig blijft.”"],"uitleg":"De juf zegt twee zinnen. Na vroeg de juf komt dus een punt, en de tweede zin begint met een hoofdletter. Het vraagteken hoort bij de vraag, binnen de aanhalingstekens.","pittig":true},
      {"soort":"congruentie","vorm":"kies","zin":"De tips die mijn juf en mijn ouders me hebben gegeven, ___ ik allemaal in mijn hoofd.","goed":"heb","fout":["hebben"],"uitleg":"Wie heeft de tips in zijn hoofd? Ik: dat is het onderwerp, en het staat achter de persoonsvorm. Bij ik hoort heb. Mijn juf en mijn ouders horen bij het stukje met \"die\".","pittig":true}
    ]
  ]
};

// Achter de 88 dagen van mochi-spelling(-2).js, mochi-pittig.js en mochi-zinnen.js.
(() => {
  if (typeof MOCHI_SPELLING === 'undefined' || MOCHI_SPELLING.taal3Erbij) return;
  const T = MOCHI_TAAL_3;
  ['werkwoorden', 'woorden', 'zinnen'].forEach((id) => {
    const lijst = MOCHI_SPELLING[id];
    if (!Array.isArray(lijst) || lijst.length !== T.vanaf) {
      throw new Error(`mochi-taal-3.js: MOCHI_SPELLING.${id} moet precies ${T.vanaf} dagen hebben vóór dit bestand (nu ${Array.isArray(lijst) ? lijst.length : 'geen lijst'}). Laad het na mochi-spelling.js, mochi-spelling-2.js, mochi-pittig.js en mochi-zinnen.js.`);
    }
  });
  ['werkwoorden', 'woorden', 'zinnen'].forEach((id) => MOCHI_SPELLING[id].push(...T[id]));
  MOCHI_SPELLING.taal3Erbij = true;
})();

if (typeof module !== 'undefined') { module.exports = { MOCHI_TAAL_3 }; }
