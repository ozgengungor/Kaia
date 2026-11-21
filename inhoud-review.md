# Content review: Dutch spelling and dictation exercises (primary school)

## Instructions for the reviewer

You are reviewing practice material for a Dutch primary-school web app. Two children use it:

- **Groep 8** (age 11–12): spelling rules with questions, and dictation ("dictee").
- **Groep 5** (age 8–9): spelling games built on word packages, plus dictation.

All content is in Dutch (Netherlands, current official spelling: Woordenlijst / Groene Boekje). Items marked 🆕 are new and have not been reviewed by a human yet; the rest was already in use but may be checked too.

Please check, in this order of importance:

1. **Spelling errors in anything presented as correct**: answers, example words, dictation words and sentences, rule text. This is the most serious kind of error, since children learn from it.
2. **Wrong or misleading rules and explanations**: a rule stated too absolutely, an explanation that does not match the answer, a hint that gives a wrong method.
3. **Wrong answer keys**: the marked option or sorting is not the (only) correct one; a wrong option that is actually also correct; a fill-in answer with a valid alternative spelling that is not accepted.
4. **Ambiguity**:
   - Dictation sentences must be writable in exactly one way from hearing them: no numbers that could be digits, no personal names, no homophones the sentence does not disambiguate, no optional accents (één/een).
   - Groep 5 words are written like `tr[ei]n`: the bracketed part is a gap, filled by choosing from the package's options. Flag a gap where another option also produces a real word that sounds the same (e.g. `l[ei]den` / `l[ij]den`).
5. **Level and tone**: words or sentences too hard or too easy for the group, unnatural Dutch, anything unsuitable for children.

Not in scope: code, layout, emoji choice.

Report findings as a list. For each: the **reference** (e.g. `sp-meervoud #3`, `d8 leenwoorden: niveau`, `g5 chtgt: ze[g]t`), **severity** (error / doubtful / suggestion), what is wrong, and the corrected text. Only report real problems; if a section is fine, say so in one line. If you are not sure about a spelling, say so rather than guessing.

How the app checks answers, for context: fill-in answers ignore capitals and a trailing full stop; a missing diacritic gives half credit. In sentence dictation, commas are ignored; capitals and the final punctuation mark are checked.

---

# Part 1 — Groep 8: spelling rules and questions

## `sp-klankgroepen` — Verdubbelen of verenkelen

*Klanken, niveau 1 van 3*

**Intro:** Bal wordt ballen, maar boom wordt bomen. Ik laat je zien hoe dat zit.

**Regel (stappen):**

1. Hak het woord in klankgroepen: stukjes met één klinkerklank. Klap maar mee: *bal-len*, *bo-men*.
2. Hoor je een *korte* klank in de eerste klankgroep? Dan verdubbel je de medeklinker: bal → *ballen*.
3. Hoor je een *lange* klank aan het eind van een klankgroep? Dan schrijf je maar één klinker: boom → *bomen*.

**Voorbeelden:**

- kat → katten — kat-ten, korte a, dus twee keer de t
- raam → ramen — ra-men, lange aa aan het eind, dus één a
- bus → bussen — bus-sen, korte u, dus twee keer de s
- boot → boten — bo-ten, lange oo aan het eind, dus één o

**Let op:** Zeg het woord hardop en luister naar de klank. Je oren weten het vaak al: *bommen* en *bomen* klinken echt anders.

### sp-klankgroepen #1 (invul, Verdubbelen) 🆕

- **Vraag:** Vul het goede woord in.
- **Zin:** Er liggen drie ___ in de gang.
- **Aanwijzing:** meer dan één bal
- **Goed antwoord:** ballen
- **Hint:** Hak het in stukjes: bal-len. Wat hoor je in het eerste stukje: een korte of een lange a?
- **Uitleg:** Je hakt het woord in bal-len. In de eerste klankgroep hoor je een korte a, dus verdubbel je de l: ballen.

### sp-klankgroepen #2 (invul, Verenkelen)

- **Vraag:** Vul het goede woord in.
- **Zin:** In dat bos staan hele hoge ___.
- **Aanwijzing:** meer dan één boom
- **Goed antwoord:** bomen
- **Hint:** Hak het in stukjes: bo-men. Hoor je aan het eind van het eerste stukje een lange oo?
- **Uitleg:** Je hakt het woord in bo-men. Aan het eind van de eerste klankgroep hoor je een lange oo, en dan schrijf je maar één o: bomen. Met twee o's zou je "boo-men" schrijven, en dat hoeft niet.

### sp-klankgroepen #3 (mc, Verenkelen)

- **Vraag:** Welke zin is goed geschreven?
- ❌ De poes ligt lekker te slaapen.
- ❌ De poes ligt lekker te slappen.
- ✅ De poes ligt lekker te slapen.
- **Hint:** Hak het werkwoord in klankgroepen en luister: sla-pen of slap-pen?
- **Uitleg:** Je hoort sla-pen, met een lange aa aan het eind van de eerste klankgroep. Dan schrijf je één a: slapen. "Slappen" zou je uitspreken met een korte a, zoals in "slap".

### sp-klankgroepen #4 (sorteer, Meervoud)

- **Vraag:** Wat gebeurt er met dit woord in het meervoud?
- **Medeklinker verdubbelen:** kat, pot, bus
- **Eén klinker minder:** raam, muur, boot
- **Hint:** Zeg het meervoud hardop en hak het in klankgroepen. Hoor je een korte klank, dan verdubbel je.
- **Uitleg:** katten, potten en bussen hebben een korte klank, dus verdubbel je de medeklinker. ramen, muren en boten hebben een lange klank aan het eind van de klankgroep, dus houd je één klinker over.

### sp-klankgroepen #5 (invul, Verdubbelen)

- **Vraag:** Vul het goede woord in.
- **Zin:** In groep 8 krijg je best veel ___.
- **Aanwijzing:** meer dan één les
- **Goed antwoord:** lessen
- **Hint:** les-sen: hoor je in het eerste stukje een korte e?
- **Uitleg:** Je hakt het in les-sen. De e is kort, dus de s wordt verdubbeld: lessen.

### sp-klankgroepen #6 (mc, Verdubbelen)

- **Vraag:** Welke zin is goed geschreven?
- ❌ Oma gaat een verhaal vertelen.
- ✅ Oma gaat een verhaal vertellen.
- ❌ Oma gaat een verhaal verteelen.
- **Hint:** Hak het woord in drieën: ver-tel-len of ver-te-len?
- **Uitleg:** Je hoort ver-tel-len, met een korte e in het middelste stukje. Daarom komen er twee l'en: vertellen.

### sp-klankgroepen #7 (invul, Verenkelen) 🆕

- **Vraag:** Vul het goede woord in.
- **Zin:** Op het schip zaten drie ___.
- **Aanwijzing:** meer dan één piraat
- **Goed antwoord:** piraten
- **Hint:** Hak het in stukjes: pi-ra-ten. Hoor je aan het eind van het tweede stukje een lange aa?
- **Uitleg:** Je hakt het in pi-ra-ten. De klankgroep ra eindigt op een lange aa, en dan schrijf je maar één a: piraten.

### sp-klankgroepen #8 (mc, Verdubbelen) 🆕

- **Vraag:** Welke zin is goed geschreven?
- ❌ Ik kan me die dag nog goed herineren.
- ✅ Ik kan me die dag nog goed herinneren.
- ❌ Ik kan me die dag nog goed herrinneren.
- **Hint:** Hak het woord in stukjes: her-in-ne-ren. Welke klank hoor je in het tweede stukje?
- **Uitleg:** Je hoort her-in-ne-ren. De i is kort, dus de n wordt verdubbeld. Her- is een voorvoegsel, net als in herkennen en herhalen. Daar komt nooit een extra r achter: herinneren.

## `sp-tegenwoordige-tijd` — Werkwoorden in de tegenwoordige tijd

*Werkwoorden, niveau 2 van 3*

**Intro:** Ik word, hij wordt, word jij? Het klinkt steeds hetzelfde, maar je schrijft het niet altijd hetzelfde. Kijk mee!

**Regel (stappen):**

1. Zoek eerst de *stam*: dat is de ik-vorm. worden → ik *word*, eten → ik *eet*.
2. Ik → alleen de stam: *ik word*.
3. Jij, hij, zij, het, de juf → stam *+ t*: *hij wordt*.
4. Staat *jij achter* de persoonsvorm? Dan valt de t weg: *word jij?*
5. Eindigt de stam zelf al op een t? Dan komt er geen tweede bij: *hij eet*.

**Voorbeelden:**

- ik word — alleen de stam
- hij wordt — stam word + t
- word jij? — jij staat erachter, dus zonder t
- hij eet — de stam eet eindigt al op een t

**Let op:** De t hoor je vaak niet. Kijk daarom altijd *wie* er iets doet, en of jij vóór of achter het werkwoord staat.

### sp-tegenwoordige-tijd #1 (invul, Ik-vorm)

- **Vraag:** Zet het werkwoord in de goede vorm.
- **Zin:** Ik ___ volgende week twaalf jaar.
- **Aanwijzing:** werkwoord: worden
- **Goed antwoord:** word
- **Hint:** Bij "ik" schrijf je alleen de stam. Komt daar nog een letter achter?
- **Uitleg:** De stam van worden is word. Bij "ik" komt er nooit een t bij: ik word.

### sp-tegenwoordige-tijd #2 (invul, Stam + t) 🆕

- **Vraag:** Zet het werkwoord in de goede vorm.
- **Zin:** Mijn zusje ___ volgende week acht.
- **Aanwijzing:** werkwoord: worden
- **Goed antwoord:** wordt
- **Hint:** "Mijn zusje" kun je vervangen door "zij". En bij zij, hij of het geldt: stam + t.
- **Uitleg:** Mijn zusje = zij, dus stam + t: word + t = wordt. Je hoort alleen een t, maar je schrijft dt: de d van de stam en de t erachter.

### sp-tegenwoordige-tijd #3 (mc, Jij erachter)

- **Vraag:** Welke zin is goed geschreven?
- ❌ Jij word morgen opgehaald.
- ✅ Word jij morgen opgehaald?
- ❌ Wordt jij morgen opgehaald?
- **Hint:** Kijk goed waar "jij" staat: vóór of achter het werkwoord?
- **Uitleg:** Staat jij áchter de persoonsvorm, dan valt de t weg: "Word jij ...?" Staat jij ervóór, dan hoort de t er juist wel bij: "Jij wordt morgen opgehaald."

### sp-tegenwoordige-tijd #4 (invul, Jij erachter) 🆕

- **Vraag:** Zet het werkwoord in de goede vorm.
- **Zin:** ___ jij deze film ook zo spannend?
- **Aanwijzing:** werkwoord: vinden
- **Goed antwoord:** vind
- **Hint:** Jij staat achter het werkwoord. Wat gebeurt er dan met de t?
- **Uitleg:** De stam is vind. Omdat jij erachter staat, valt de t weg: "Vind jij deze film ook zo spannend?" Vergelijk: "Jij vindt deze film spannend."

### sp-tegenwoordige-tijd #5 (invul, Stam + t) 🆕

- **Vraag:** Zet het werkwoord in de goede vorm.
- **Zin:** De meester ___ altijd meteen op mijn mail.
- **Aanwijzing:** werkwoord: antwoorden
- **Goed antwoord:** antwoordt
- **Hint:** Wat is de stam van antwoorden? Denk aan de ik-vorm. En de meester = hij, dus ...
- **Uitleg:** De stam is antwoord (ik antwoord). De meester = hij, dus stam + t: antwoordt. Vreemd om te zien, maar helemaal goed.

### sp-tegenwoordige-tijd #6 (invul, Stam op een t)

- **Vraag:** Zet het werkwoord in de goede vorm.
- **Zin:** Hij ___ elke ochtend een boterham met pindakaas.
- **Aanwijzing:** werkwoord: eten
- **Goed antwoord:** eet
- **Hint:** De stam van eten is eet. Eindigt die al op een t?
- **Uitleg:** De stam eet eindigt al op een t, en dan komt er geen tweede t bij: hij eet. Hetzelfde gebeurt bij "hij zit" en "hij wacht".

### sp-tegenwoordige-tijd #7 (invul, Je of je moeder?) 🆕

- **Vraag:** Zet het werkwoord in de goede vorm.
- **Zin:** ___ je moeder het goed dat je blijft eten?
- **Aanwijzing:** werkwoord: vinden
- **Goed antwoord:** vindt
- **Hint:** Wie vindt hier iets: jij, of je moeder? Vervang "je moeder" eens door "zij".
- **Uitleg:** Het onderwerp is "je moeder", en dat kun je vervangen door zij. Dus stam + t: vindt. De t valt alleen weg als jij of je zelf het onderwerp is én achter het werkwoord staat: "Vind je het goed?"

### sp-tegenwoordige-tijd #8 (invul, Stam + t) 🆕

- **Vraag:** Zet het werkwoord in de goede vorm.
- **Zin:** Mijn opa ___ heel veel van zijn tuin.
- **Aanwijzing:** werkwoord: houden
- **Goed antwoord:** houdt
- **Hint:** De stam van houden is houd. Mijn opa = hij, dus ...
- **Uitleg:** De stam is houd. Mijn opa = hij, dus stam + t: houdt. Je hoort alleen een t, maar de d van de stam blijft staan.

## `sp-kofschip` — 't Kofschip: -te of -de

*Werkwoorden, niveau 2 van 3*

**Intro:** Werkte of werkde? Er is een schip dat je dat altijd vertelt. Stap maar aan boord!

**Regel (stappen):**

1. De verleden tijd maak je van de *stam* + te(n) of de(n).
2. Eindigt de stam op een letter uit *'t kofschip* (t, k, f, s, ch, p)? Dan schrijf je *-te(n)*: werk → werkte.
3. Staat die letter er niet in? Dan schrijf je *-de(n)*: bel → belde.
4. Meer dan één persoon? Dan komt er -n achter: wij werk*ten*, wij bel*den*.

**Voorbeelden:**

- werken → werkte — de k zit in 't kofschip
- fietsen → fietste — de s zit in 't kofschip
- bellen → belde — de l zit er niet in
- tekenen → tekende — de n zit er niet in

**Let op:** Eindigt de stam op een f of een s, en staat daar in het hele werkwoord een *v* of een *z*? Dan hoort hij *niet* bij 't kofschip: leven → *leefde*, verhuizen → *verhuisde*.

### sp-kofschip #1 (invul, 't Kofschip)

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** Gisteren ___ mijn vader gewoon thuis.
- **Aanwijzing:** werkwoord: werken
- **Goed antwoord:** werkte
- **Hint:** De stam is werk. Zit de laatste letter in 't kofschip?
- **Uitleg:** De stam werk eindigt op een k, en de k zit in 't kofschip. Dus: werk + te = werkte.

### sp-kofschip #2 (invul, Meervoud)

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** Vorige week ___ wij elke dag op het plein.
- **Aanwijzing:** werkwoord: voetballen
- **Goed antwoord:** voetbalden
- **Hint:** De stam is voetbal. Zit de l in 't kofschip? En let op: het gaat over "wij".
- **Uitleg:** De stam voetbal eindigt op een l, en die zit niet in 't kofschip. Dus -de. Omdat het over "wij" gaat, komt er nog een n achter: voetbalden.

### sp-kofschip #3 (mc, 't Kofschip) 🆕

- **Vraag:** Welke zin is goed geschreven?
- ❌ Wij fietsden rustig naar school.
- ✅ Wij fietsten rustig naar school.
- ❌ Wij fietstten rustig naar school.
- **Hint:** De stam van fietsen is fiets. Op welke letter eindigt die?
- **Uitleg:** De stam fiets eindigt op een s, en de s zit in 't kofschip. Dus fiets + ten = fietsten.

### sp-kofschip #4 (sorteer, 't Kofschip)

- **Vraag:** Krijgt dit werkwoord in de verleden tijd -te of -de?
- **-te / -ten:** hopen, blaffen, lachen
- **-de / -den:** bellen, roeien, tekenen
- **Hint:** Maak eerst de stam (de ik-vorm) en kijk dan naar de laatste klank: zit hij in t-k-f-s-ch-p?
- **Uitleg:** hoopte (p), blafte (f) en lachte (ch) eindigen op een kofschip-letter, dus -te. belde (l), roeide (i) en tekende (n) niet, dus -de.

### sp-kofschip #5 (invul, Werkwoord met een z)

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** Toen ik klein was, ___ wij bijna elk jaar.
- **Aanwijzing:** werkwoord: verhuizen
- **Goed antwoord:** verhuisden
- **Hint:** De stam is verhuis, maar in het hele werkwoord staat een z. Wat zei ik ook alweer over de v en de z?
- **Uitleg:** De stam is verhuis, maar je kijkt naar de z van verhuizen. Die zit niet in 't kofschip, dus -de. Over "wij" gaat het ook nog, dus: verhuisden.

### sp-kofschip #6 (mc, Werkwoord met een v)

- **Vraag:** Hoe schrijf je de verleden tijd van "leven"?
- ❌ hij leefte
- ✅ hij leefde
- ❌ hij levde
- **Hint:** De stam wordt leef, maar in leven hoor je een v. En de v hoort niet bij 't kofschip.
- **Uitleg:** De stam schrijf je met een f (leef), maar voor de uitgang kijk je naar de v van leven. Die zit niet in 't kofschip, dus: leefde. Zo gaat het ook bij verhuizen → verhuisde.

### sp-kofschip #7 (invul, 't Kofschip) 🆕

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** Het publiek ___ heel hard na het optreden.
- **Aanwijzing:** werkwoord: juichen
- **Goed antwoord:** juichte
- **Hint:** De stam is juich. Die eindigt op ch, en de ch zit in 't kofschip.
- **Uitleg:** De stam juich eindigt op ch, en de ch zit in 't kofschip. Dus: juich + te = juichte. "Het publiek" is één groep, dus er komt geen n achter.

### sp-kofschip #8 (mc, Werkwoord met een z) 🆕

- **Vraag:** Hoe schrijf je de verleden tijd van "reizen"?
- ❌ wij reisten
- ❌ wij reizden
- ✅ wij reisden
- **Hint:** De stam is reis, maar in reizen hoor je een z. Zit de z in 't kofschip?
- **Uitleg:** Je kijkt naar de z van reizen, en die zit niet in 't kofschip. Dus -den. De stam schrijf je wel met een s: wij reisden.

## `sp-voltooid-deelwoord` — Voltooid deelwoord: -d of -t

*Werkwoorden, niveau 3 van 3*

**Intro:** Is het nou "er is iets gebeurd" of "gebeurt"? Deze regel maakt er voorgoed een eind aan.

**Regel (stappen):**

1. Een voltooid deelwoord hoort bij *hebben*, *zijn* of *worden*: ik heb ..., het is ....
2. Je maakt het meestal zo: *ge + stam + d of t*.
3. Begint het werkwoord met be-, ge-, her-, ont- of ver-? Dan komt er geen ge- voor: *verhuisd*, *beloofd*, *ontdekt*.
4. Gebruik weer 't kofschip: eindigt de stam op t, k, f, s, ch of p, dan *-t* (gewerkt). Anders *-d* (gehoord).
5. Eindigt de stam zelf al op een d of een t? Dan komt er geen tweede bij: antwoord → *geantwoord*.

**Voorbeelden:**

- ik heb gewerkt — stam werk, de k zit in 't kofschip
- ik heb gehoord — stam hoor, geen kofschip-letter
- het is gebeurd — stam gebeur, dus met een d
- er gebeurt iets — geen hebben of zijn: gewoon stam + t

**Let op:** Twijfel je tussen d en t? Zet het woord dan vóór een naamwoord en luister: de *verhuisde* buurman, de *gefietste* kilometers. Wat je dan hoort, schrijf je op.

### sp-voltooid-deelwoord #1 (invul, Voltooid deelwoord)

- **Vraag:** Vul het voltooid deelwoord in.
- **Zin:** Wat is er gisteren op het schoolplein ___?
- **Aanwijzing:** werkwoord: gebeuren
- **Goed antwoord:** gebeurd
- **Hint:** Er staat "is" in de zin, dus het is een voltooid deelwoord. De stam is gebeur — zit de r in 't kofschip?
- **Uitleg:** Door het woordje "is" weet je dat het een voltooid deelwoord is. De stam gebeur eindigt op een r en die zit niet in 't kofschip, dus komt er een d: gebeurd.

### sp-voltooid-deelwoord #2 (mc, Deelwoord of niet?)

- **Vraag:** Welke zin is goed geschreven?
- ❌ Er gebeurd nooit iets in dit dorp.
- ✅ Er gebeurt nooit iets in dit dorp.
- ❌ Er gebeurdt nooit iets in dit dorp.
- **Hint:** Zoek naar hebben, zijn of worden in de zin. Staat dat er niet, dan is het geen voltooid deelwoord.
- **Uitleg:** Er staat geen hebben of zijn bij, dus dit is gewoon de tegenwoordige tijd: stam gebeur + t = gebeurt. Vergelijk: "Er is iets gebeurd" — daar hoort wél een d.

### sp-voltooid-deelwoord #3 (invul, 't Kofschip)

- **Vraag:** Vul het voltooid deelwoord in.
- **Zin:** Ik heb de hele middag aan mijn werkstuk ___.
- **Aanwijzing:** werkwoord: werken
- **Goed antwoord:** gewerkt
- **Hint:** ge + stam + ? De stam is werk en de k zit in 't kofschip.
- **Uitleg:** ge + werk + t = gewerkt, want de k zit in 't kofschip. Je kunt het ook horen: de gewerkte uren.

### sp-voltooid-deelwoord #4 (invul, Stam op een d)

- **Vraag:** Vul het voltooid deelwoord in.
- **Zin:** De meester heeft netjes ___ op mijn mail.
- **Aanwijzing:** werkwoord: antwoorden
- **Goed antwoord:** geantwoord
- **Hint:** De stam is antwoord. Die eindigt al op een d — komt er dan nog een tweede bij?
- **Uitleg:** De stam antwoord eindigt al op een d, en dan komt er geen tweede bij: geantwoord. Let op het verschil met de tegenwoordige tijd: "hij antwoordt".

### sp-voltooid-deelwoord #5 (sorteer, Voltooid deelwoord)

- **Vraag:** Eindigt het voltooid deelwoord op een d of op een t?
- **... op een d:** horen, leren, bouwen
- **... op een t:** fietsen, maken, stoppen
- **Hint:** Maak de stam en kijk of de laatste letter in 't kofschip zit (t, k, f, s, ch, p).
- **Uitleg:** gehoord, geleerd en gebouwd krijgen een d, want r, r en w zitten niet in 't kofschip. gefietst, gemaakt en gestopt krijgen een t, want s, k en p wel.

### sp-voltooid-deelwoord #6 (mc, Voltooid deelwoord)

- **Vraag:** Welke zin is goed geschreven?
- ❌ De brief is gisteren verstuurt.
- ✅ De brief is gisteren verstuurd.
- ❌ De brief is gisteren versturd.
- **Hint:** De stam is verstuur. Zit de r in 't kofschip? En luister eens naar "de verstuurde brief".
- **Uitleg:** De stam verstuur eindigt op een r, dus krijgt het deelwoord een d: verstuurd. In "de verstuurde brief" hoor je die d ook.

### sp-voltooid-deelwoord #7 (invul, Werkwoord met een z) 🆕

- **Vraag:** Vul het voltooid deelwoord in.
- **Zin:** Wij zijn vorig jaar naar een ander dorp ___.
- **Aanwijzing:** werkwoord: verhuizen
- **Goed antwoord:** verhuisd
- **Hint:** De stam is verhuis, maar kijk naar de z van verhuizen. Zit die in 't kofschip?
- **Uitleg:** Bij verhuizen kijk je naar de z, en die zit niet in 't kofschip. Dus een d: verhuisd. Je hoort het ook in "de verhuisde buren". En let op: een werkwoord dat met ver- begint, krijgt geen ge- ervoor.

### sp-voltooid-deelwoord #8 (mc, Werkwoord met een v) 🆕

- **Vraag:** Welke zin is goed geschreven?
- ❌ Mijn oma heeft dat vroeger zelf beleeft.
- ✅ Mijn oma heeft dat vroeger zelf beleefd.
- ❌ Mijn oma heeft dat vroeger zelf beleevd.
- **Hint:** Het hele werkwoord is beleven. Welke letter hoor je daar vóór -en?
- **Uitleg:** In beleven hoor je een v, en die zit niet in 't kofschip. Dus een d: beleefd. De v zelf wordt een f, net als bij leefde.

## `sp-woordstukjes` — Woorden die je anders schrijft dan je hoort

*Woorden, niveau 2 van 3*

**Intro:** Je hoort "va-kan-sie" en toch schrijf je vakantie. Bij deze woorden moet je je oren niet geloven.

**Regel (stappen):**

1. Hoor je aan het eind *sie*? Dan schrijf je meestal *-tie*: politie, vakantie, informatie.
2. Hoor je *ies*? Dan schrijf je vaak *-isch*: logisch, typisch, fantastisch.
3. Hoor je aan het eind een zachte *luk*, zonder klemtoon? Dan schrijf je *-lijk*: moeilijk, natuurlijk, eindelijk.
4. Hoor je aan het eind een zachte *ug*, zonder klemtoon? Dan schrijf je *-ig*: rustig, grappig, geweldig.
5. Een *c* kan klinken als een k (contact) of als een s (cent).

**Voorbeelden:**

- vakantie — je hoort va-kan-sie
- logisch — je hoort lo-gies
- moeilijk — je hoort moei-luk
- rustig — je hoort rus-tug

**Let op:** Deze woorden leer je vooral door ze *vaak te zien*. Kom je zo'n woord tegen in een boek, kijk dan even goed naar het staartje.

### sp-woordstukjes #1 (invul, Woorden op -tie)

- **Vraag:** Schrijf het woord goed op.
- **Zin:** In de zomer hebben we zes weken ___.
- **Aanwijzing:** je hoort: va-kan-sie
- **Goed antwoord:** vakantie
- **Hint:** Je hoort "sie" aan het eind, maar zo schrijf je het niet.
- **Uitleg:** Je hoort "sie", maar je schrijft -tie: vakantie. Net als politie en informatie.

### sp-woordstukjes #2 (invul, Woorden op -ig)

- **Vraag:** Schrijf het woord goed op.
- **Zin:** Wat een ___ idee van jou!
- **Aanwijzing:** je hoort: ge-wel-dug
- **Goed antwoord:** geweldig
- **Hint:** Je hoort "ug" aan het eind. Met welke twee letters schrijf je dat?
- **Uitleg:** Je hoort "ug", maar je schrijft -ig: geweldig. Zo gaat het ook bij rustig en grappig.

### sp-woordstukjes #3 (mc, Woorden op -lijk) 🆕

- **Vraag:** Welk woord is goed geschreven?
- ❌ moeilik
- ❌ moeiluk
- ✅ moeilijk
- **Hint:** Je hoort "luk", maar in dit staartje zit een lange ij.
- **Uitleg:** Je hoort "moei-luk", maar je schrijft -lijk: moeilijk. Net als natuurlijk en eindelijk.

### sp-woordstukjes #4 (invul, Woorden op -isch)

- **Vraag:** Schrijf het woord goed op.
- **Zin:** Dat klinkt heel ___.
- **Aanwijzing:** je hoort: lo-gies
- **Goed antwoord:** logisch
- **Hint:** Je hoort "ies", maar er staat een stille ch in.
- **Uitleg:** Je hoort "ies", maar je schrijft -isch: logisch. De ch hoor je niet, maar hij hoort er wel bij. Net als bij typisch en fantastisch.

### sp-woordstukjes #5 (sorteer, De letter c) 🆕

- **Vraag:** Klinkt de c in dit woord als een s of als een k?
- **Je hoort een s:** cent, december, centrum
- **Je hoort een k:** cadeau, contact, camera
- **Hint:** Zeg de woorden hardop. Voor een e of een i klinkt de c meestal als een s.
- **Uitleg:** Voor een e of een i klinkt de c als een s: cent, december, centrum. Voor een a, o of u klinkt hij als een k: cadeau, contact, camera.

### sp-woordstukjes #6 (mc, Woorden op -isch)

- **Vraag:** Welk woord is goed geschreven?
- ❌ fantasties
- ❌ fantastiesch
- ✅ fantastisch
- **Hint:** Denk aan logisch en typisch: hoe eindigen die?
- **Uitleg:** Je hoort "fan-tas-ties", maar het staartje is -isch: fantastisch. De i van "ies" wordt gewoon een i, en daarachter komt sch.

### sp-woordstukjes #7 (invul, Woorden op -tie) 🆕

- **Vraag:** Schrijf het woord goed op.
- **Zin:** In deze folder staat alle ___ over het schoolkamp.
- **Aanwijzing:** je hoort: in-for-ma-sie
- **Goed antwoord:** informatie
- **Hint:** Je hoort "sie" aan het eind. Hoe schrijf je dat staartje?
- **Uitleg:** Je hoort "sie", maar je schrijft -tie: informatie. Net als vakantie, politie en traditie.

### sp-woordstukjes #8 (mc, Woorden op -lijk) 🆕

- **Vraag:** Welk woord is goed geschreven?
- ❌ eigelijk
- ❌ eigenluk
- ✅ eigenlijk
- **Hint:** Het woord komt van "eigen". En het staartje dat klinkt als "luk" ken je al.
- **Uitleg:** Eigenlijk is eigen + lijk. De n van eigen hoor je bijna niet, maar hij hoort er wel bij. En "luk" schrijf je als -lijk.

## `sp-samenstellingen` — Samenstellingen, trema en koppelteken

*Woorden, niveau 3 van 3*

**Intro:** Pannenkoek, stationsplein, zee-egel: bij plakwoorden komt er soms iets tussen. Ik leg uit wanneer.

**Regel (stappen):**

1. Een samenstelling is één woord: voetbal, boekenkast, tandenborstel.
2. Hoor je tussen de twee delen een *uh*? Kijk dan naar het meervoud van het eerste woord. Kan dat *alleen* op -en, dan schrijf je *-en*: pan → pannen → *pannenkoek*. Kan het ook op -s, dan alleen *-e*: *groentesoep*.
3. Hoor je duidelijk een *s* tussen de twee delen? Dan schrijf je die: *stationsplein*, *verjaardagsfeest*.
4. Botsen er twee klinkers in één woord, zodat je het verkeerd zou lezen (zeeen)? Dan komt er een *trema*: zeeën, tweeëntwintig.
5. Botsen ze zo in een *samenstelling* van twee losse woorden (zeeegel)? Dan komt er een *koppelteken*: zee-egel, na-apen.

**Voorbeelden:**

- pannenkoek — pan heeft alleen het meervoud pannen
- groentesoep — groente kan ook groentes zijn, dus geen n
- stationsplein — je hoort de tussen-s
- zee-egel — zee + egel: twee woorden, dus een streepje

**Let op:** De zon en de maan zijn er maar één keer, en daarom zijn ze een uitzondering: je schrijft *zonnebloem* en *maneschijn*, zonder tussen-n.

### sp-samenstellingen #1 (invul, Tussen-n)

- **Vraag:** Plak de twee woorden aan elkaar.
- **Zin:** Op zaterdag bak ik een grote ___.
- **Aanwijzing:** pan + koek
- **Goed antwoord:** pannenkoek
- **Hint:** Wat is het meervoud van pan? Kan het ook op -s?
- **Uitleg:** Het meervoud van pan is alleen pannen (niet "pans"), en dan komt er een tussen-n: pannenkoek.

### sp-samenstellingen #2 (mc, Tussen-n)

- **Vraag:** Welk woord is goed geschreven?
- ❌ boekekast
- ✅ boekenkast
- ❌ boekskast
- **Hint:** Meer dan één boek zijn ... ?
- **Uitleg:** Het meervoud van boek is alleen boeken, dus komt er een tussen-n: boekenkast.

### sp-samenstellingen #3 (invul, Tussen-s) 🆕

- **Vraag:** Plak de twee woorden aan elkaar.
- **Zin:** We spreken af op het ___.
- **Aanwijzing:** station + plein
- **Goed antwoord:** stationsplein
- **Hint:** Zeg het hardop. Hoor je iets tussen station en plein?
- **Uitleg:** Je hoort duidelijk een s tussen de twee delen, en die schrijf je dan ook op: stationsplein. Net als bij verjaardagsfeest en dorpsplein.

### sp-samenstellingen #4 (mc, Trema)

- **Vraag:** Hoe schrijf je het getal 22 voluit?
- ❌ tweeentwintig
- ✅ tweeëntwintig
- ❌ twee-en-twintig
- **Hint:** Er botsen drie e's. Dit is één woord, geen samenstelling van losse woorden.
- **Uitleg:** Getallen schrijf je aan elkaar, en bij botsende klinkers in één woord komt er een trema op de tweede: tweeëntwintig.

### sp-samenstellingen #5 (mc, Koppelteken)

- **Vraag:** Welk woord is goed geschreven?
- ❌ zeeegel
- ❌ zeeëgel
- ✅ zee-egel
- **Hint:** Dit zijn twee losse woorden die je aan elkaar plakt: zee en egel.
- **Uitleg:** Bij een samenstelling van twee woorden gebruik je een koppelteken en géén trema: zee-egel. Net als na-apen en auto-ongeluk.

### sp-samenstellingen #6 (sorteer, Tussen-n) 🆕

- **Vraag:** Komt er een tussen-n als je deze woorden aan elkaar plakt?
- **Met tussen-n:** hond + hok, krant + wijk, pan + koek
- **Zonder tussen-n:** groente + soep, sneeuw + bal, zon + bloem
- **Hint:** Hoor je een "uh" tussen de twee delen? Maak dan van het eerste woord het meervoud. Kan dat alleen op -en, dan komt er een n.
- **Uitleg:** hondenhok, krantenwijk en pannenkoek krijgen een n, want honden, kranten en pannen kunnen alleen zo. groentesoep niet (het kan ook groentes zijn), sneeuwbal niet (je hoort tussen sneeuw en bal geen "uh", dus er komt niets tussen) en zonnebloem is de bekende uitzondering: er is maar één zon.

### sp-samenstellingen #7 (invul, Tussen-n) 🆕

- **Vraag:** Plak de twee woorden aan elkaar.
- **Zin:** Mijn nieuwe ___ staat in de badkamer.
- **Aanwijzing:** tand + borstel
- **Goed antwoord:** tandenborstel
- **Hint:** Wat is het meervoud van tand? Kan het ook op -s?
- **Uitleg:** Het meervoud van tand is alleen tanden, dus komt er een tussen-n: tandenborstel.

### sp-samenstellingen #8 (mc, Trema) 🆕

- **Vraag:** Welk woord is goed geschreven?
- ❌ ideeen
- ✅ ideeën
- ❌ idee-en
- **Hint:** Dit is één woord: het meervoud van idee. Wat doe je als klinkers botsen in één woord?
- **Uitleg:** Ideeën is het meervoud van idee: één woord, geen samenstelling. Botsende klinkers in één woord krijgen een trema: ideeën. Net als zeeën.

## `sp-verleden-tijd-dubbel` — Verleden tijd met tt of dd 🆕

*Werkwoorden, niveau 3 van 3*

**Intro:** Hij antwoordde, zij praatte, wij wachtten. Dat ziet er gek uit, maar het klopt precies. Kijk maar.

**Regel (stappen):**

1. Bij gewone (regelmatige) werkwoorden is de verleden tijd altijd *stam + te(n)* of *stam + de(n)*. Dat blijft zo, ook als de stam zelf al op een t of een d eindigt.
2. Eindigt de stam op een *t*? Dan krijg je *tt*: praat + te = *praatte*.
3. Eindigt de stam op een *d*? Dan krijg je *dd*: antwoord + de = *antwoordde*.
4. Meer dan één persoon? Dan komt er nog een n achter: wij *praatten*, wij *antwoordden*.

**Voorbeelden:**

- praten → praatte — stam praat + te
- wachten → wachtten — stam wacht + ten, want het gaat over wij
- antwoorden → antwoordde — stam antwoord + de
- landen → landde — stam land + de

**Let op:** Je hoort geen verschil tussen "wij wachten" (nu) en "wij wachtten" (toen). Zoek daarom naar woorden als *gisteren*, *vorige week* of *toen*: die vertellen je dat het verleden tijd is.

### sp-verleden-tijd-dubbel #1 (invul, Stam op een t) 🆕

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** Gisteren ___ de juf heel lang met mijn moeder.
- **Aanwijzing:** werkwoord: praten
- **Goed antwoord:** praatte
- **Hint:** De stam is praat. Daar komt -te achter. Hoeveel t's zie je dan?
- **Uitleg:** De stam is praat, en de t zit in 't kofschip. Dus praat + te = praatte, met twee t's. Je hoort er maar één, maar ze horen er allebei bij.

### sp-verleden-tijd-dubbel #2 (invul, Stam op een d) 🆕

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** De meester ___ gisteren pas na een uur op mijn vraag.
- **Aanwijzing:** werkwoord: antwoorden
- **Goed antwoord:** antwoordde
- **Hint:** De stam is antwoord. De d zit niet in 't kofschip, dus er komt -de achter.
- **Uitleg:** antwoord + de = antwoordde, met twee d's. De eerste d hoort bij de stam, de tweede bij de uitgang -de.

### sp-verleden-tijd-dubbel #3 (mc, Nu of toen?) 🆕

- **Vraag:** Welke zin is goed geschreven?
- ❌ Vorige week wachten wij een uur op de bus.
- ✅ Vorige week wachtten wij een uur op de bus.
- ❌ Vorige week wachtden wij een uur op de bus.
- **Hint:** "Vorige week" vertelt je dat het al gebeurd is. De stam is wacht, en het gaat over wij.
- **Uitleg:** wacht + ten = wachtten. "Wij wachten" is de tegenwoordige tijd. Door "vorige week" weet je dat het verleden tijd moet zijn, en dan komt er een extra t bij.

### sp-verleden-tijd-dubbel #4 (invul, Stam op een d) 🆕

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** Het vliegtuig ___ gisteravond veilig op het vliegveld.
- **Aanwijzing:** werkwoord: landen
- **Goed antwoord:** landde
- **Hint:** De stam is land. Stam + de: wat krijg je dan?
- **Uitleg:** land + de = landde. De eerste d is van de stam land, de tweede van de uitgang -de.

### sp-verleden-tijd-dubbel #5 (sorteer, Enkel of dubbel) 🆕

- **Vraag:** Krijgt de verleden tijd van dit werkwoord één of twee keer een t of d?
- **Eén keer:** werken, bellen, spelen
- **Dubbel: tt of dd:** praten, wachten, antwoorden
- **Hint:** Maak de stam. Eindigt die zelf al op een t of een d? Dan komt er een tweede bij.
- **Uitleg:** werkte, belde en speelde hebben een stam die niet op een t of d eindigt: één keer dus. praatte, wachtte en antwoordde hebben een stam op een t of d, en daar komt -te of -de nog achter: dubbel.

### sp-verleden-tijd-dubbel #6 (mc, Stam op een t) 🆕

- **Vraag:** Hoe schrijf je de verleden tijd van "zetten"?
- ❌ Hij zete de tas neer.
- ✅ Hij zette de tas neer.
- ❌ Hij zettte de tas neer.
- **Hint:** De stam van zetten is zet, met één t. Daar komt -te achter.
- **Uitleg:** De stam is zet: een stam eindigt nooit op twee dezelfde medeklinkers. zet + te = zette. Drie t's achter elkaar komt dus nooit voor.

### sp-verleden-tijd-dubbel #7 (invul, Meer dan één persoon) 🆕

- **Vraag:** Zet het werkwoord in de verleden tijd.
- **Zin:** De kinderen ___ zich gisteren netjes bij de directeur.
- **Aanwijzing:** werkwoord: melden
- **Goed antwoord:** meldden
- **Hint:** De stam is meld. En het gaat over "de kinderen", dus meer dan één.
- **Uitleg:** meld + den = meldden. De eerste d is van de stam, en daarna komt -den omdat het over meer kinderen gaat.

### sp-verleden-tijd-dubbel #8 (mc, Stam op een t) 🆕

- **Vraag:** Welke zin is goed geschreven?
- ❌ Mijn zus feeste het hele weekend.
- ✅ Mijn zus feestte het hele weekend.
- ❌ Mijn zus feestde het hele weekend.
- **Hint:** De stam is feest. Op welke letter eindigt die, en zit die in 't kofschip?
- **Uitleg:** De stam feest eindigt op een t, en die zit in 't kofschip. Dus feest + te = feestte.

## `sp-meervoud` — Meervoud: -s of -'s 🆕

*Woorden, niveau 2 van 3*

**Intro:** Twee tafels, twee auto's, twee cafés. Wanneer komt er nou zo'n komma in de lucht bij? Ik laat het zien.

**Regel (stappen):**

1. Veel woorden krijgen in het meervoud gewoon een *s* erachter: tafel → *tafels*, meisje → *meisjes*.
2. Eindigt het woord op één klinker die *lang klinkt*: a, i, o, u of y? Dan schrijf je *'s*: auto → *auto's*, baby → *baby's*.
3. Die apostrof houdt de klank lang. Zonder apostrof zou je de o van auto kort lezen, zoals in "bos".
4. Eindigt het woord op een *e* die klinkt als "uh" (tante, meisje), of op een *é*? Dan plak je de s er gewoon aan: tante → *tantes*, café → *cafés*.
5. Staan er aan het eind *meer klinkers samen*, zoals eau of oe? Dan ook gewoon een s: *cadeaus*, *kangoeroes*.

**Voorbeelden:**

- auto → auto's — de o klinkt lang, dus 's
- baby → baby's — de y klinkt als ie, dus 's
- tante → tantes — na een e komt de s er gewoon aan
- café → cafés — het streepje op de é zegt al hoe het klinkt

**Let op:** De apostrof is er alleen voor de *uitspraak*. Zet hem dus niet waar hij niet nodig is: het is *tafels* en *meisjes*, zonder apostrof.

### sp-meervoud #1 (invul, Meervoud met 's) 🆕

- **Vraag:** Schrijf het meervoud op.
- **Zin:** Op de parkeerplaats staan wel honderd ___.
- **Aanwijzing:** meer dan één auto
- **Goed antwoord:** auto's
- **Hint:** Auto eindigt op een o die lang klinkt. Wat heb je nodig om die klank lang te houden?
- **Uitleg:** Auto eindigt op een lange o. Met alleen een s zou je die o kort lezen, dus komt er een apostrof voor de s: auto's.

### sp-meervoud #2 (mc, Gewoon een s) 🆕

- **Vraag:** Welk meervoud is goed geschreven?
- ❌ tafel's
- ✅ tafels
- ❌ tafelen
- **Hint:** Is hier een apostrof nodig om een klank lang te houden?
- **Uitleg:** Tafel eindigt op een l. Er is geen klinker aan het eind die lang moet blijven, dus de s komt er gewoon aan: tafels.

### sp-meervoud #3 (invul, Meervoud met 's) 🆕

- **Vraag:** Schrijf het meervoud op.
- **Zin:** In de kinderkamer liggen twee ___ te slapen.
- **Aanwijzing:** meer dan één baby
- **Goed antwoord:** baby's
- **Hint:** De y aan het eind klinkt als een lange ie.
- **Uitleg:** De y van baby klinkt als ie. Na zo'n lange klinker aan het eind schrijf je een apostrof en een s: baby's.

### sp-meervoud #4 (mc, Woorden op é) 🆕

- **Vraag:** Welke zin is goed geschreven?
- ❌ In onze straat zijn drie café's.
- ✅ In onze straat zijn drie cafés.
- ❌ In onze straat zijn drie cafees.
- **Hint:** Het streepje op de é vertelt al hoe je de klank uitspreekt.
- **Uitleg:** Door het streepje op de é weet je al hoe het klinkt. Een apostrof is dan niet meer nodig: cafés.

### sp-meervoud #5 (sorteer, s of 's) 🆕

- **Vraag:** Hoe schrijf je het meervoud van dit woord?
- **Met 's:** foto, opa, taxi
- **Gewoon s:** tante, lepel, cadeau
- **Hint:** Kijk naar het eind van het woord. Staat daar één losse a, i, o, u of y? Dan komt er een apostrof.
- **Uitleg:** foto's, opa's en taxi's eindigen op één lange klinker, dus met een apostrof. tantes eindigt op een e, lepels op een medeklinker en cadeaus op eau: daar komt de s gewoon aan vast.

### sp-meervoud #6 (invul, Meervoud met 's) 🆕

- **Vraag:** Schrijf het meervoud op.
- **Zin:** Mijn zus heeft veel ___: turnen, tekenen en gitaar spelen.
- **Aanwijzing:** meer dan één hobby
- **Goed antwoord:** hobby's
- **Hint:** Hobby eindigt net als baby op een y.
- **Uitleg:** Hobby eindigt op een y die als ie klinkt. Dus net als bij baby's: hobby's.

### sp-meervoud #7 (mc, Meer klinkers samen) 🆕

- **Vraag:** Welk meervoud is goed geschreven?
- ❌ cadeau's
- ✅ cadeaus
- ❌ cadeauen
- **Hint:** Aan het eind staan drie klinkers samen: eau. Verandert die klank als er een s achter komt?
- **Uitleg:** De klank eau blijft hetzelfde als er een s achter komt, dus er is geen apostrof nodig: cadeaus. Zo ook: bureaus en niveaus.

### sp-meervoud #8 (invul, Meer klinkers samen) 🆕

- **Vraag:** Schrijf het meervoud op.
- **Zin:** In de dierentuin zagen we drie ___ met een jong in hun buidel.
- **Aanwijzing:** meer dan één kangoeroe
- **Goed antwoord:** kangoeroes
- **Hint:** Kangoeroe eindigt op oe: twee klinkers samen.
- **Uitleg:** De oe blijft gewoon oe als er een s achter komt, dus zonder apostrof: kangoeroes.

## `sp-verkleinwoorden` — Verkleinwoorden: -je, -tje, -pje of -etje 🆕

*Woorden, niveau 2 van 3*

**Intro:** Boom wordt boompje, bal wordt balletje en koning wordt koninkje. Iets klein maken is nog best een hele klus!

**Regel (stappen):**

1. Meestal plak je er gewoon *-je* achter: huis → *huisje*, boek → *boekje*.
2. Na een *lange klank*, ook als daar nog een l, n, r of w achter staat, komt *-tje*: ei → *eitje*, stoel → *stoeltje*, deur → *deurtje*. Dat geldt ook na -el, -en en -er zonder klemtoon: tafel → *tafeltje*.
3. Na een *m* komt *-pje*: boom → *boompje*, film → *filmpje*, bezem → *bezempje*. Behalve na een korte klank met klemtoon: kam → *kammetje*.
4. Na een *korte klank met klemtoon* en dan een l, m, n, r of ng komt *-etje*. De medeklinker wordt dan dubbel: bal → *balletje*, zon → *zonnetje*. Alleen de ng blijft zoals hij is: ring → *ringetje*.
5. Eindigt het woord op *-ing* zonder klemtoon? Dan wordt het *-inkje*: koning → *koninkje*.

**Voorbeelden:**

- boek → boekje — gewoon -je
- stoel → stoeltje — lange oe en dan een l
- boom → boompje — na de m komt -pje
- bal → balletje — korte a en dan een l: -etje en een dubbele l

**Let op:** Eindigt het woord op een a, o of u? Dan wordt die klinker *dubbel*, anders zou je hem kort lezen: auto → *autootje*, oma → *omaatje*, paraplu → *parapluutje*.

### sp-verkleinwoorden #1 (invul, Na een m: -pje) 🆕

- **Vraag:** Maak het woord klein.
- **Zin:** In de tuin staat een ___ met roze bloesem.
- **Aanwijzing:** een kleine boom
- **Goed antwoord:** boompje
- **Hint:** Boom eindigt op een m. Welk staartje hoort daarbij?
- **Uitleg:** Na een m komt -pje: boompje. Probeer maar eens "boomtje" te zeggen. Dat bekt niet lekker, en daarom is de t een p geworden.

### sp-verkleinwoorden #2 (invul, Korte klank: -etje) 🆕

- **Vraag:** Maak het woord klein.
- **Zin:** De goochelaar verstopt een ___ onder de beker.
- **Aanwijzing:** een kleine bal
- **Goed antwoord:** balletje
- **Hint:** Bal heeft een korte a met een l erachter.
- **Uitleg:** Na een korte klank met een l komt -etje, en de l wordt verdubbeld om de a kort te houden: balletje.

### sp-verkleinwoorden #3 (mc, Woorden op -ing) 🆕

- **Vraag:** Welk woord is goed geschreven?
- ❌ koningje
- ✅ koninkje
- ❌ koningetje
- **Hint:** Koning eindigt op -ing, en de klemtoon ligt op ko-.
- **Uitleg:** Eindigt een woord op -ing zonder klemtoon, dan wordt dat -inkje: koninkje. Bij ring ligt de klemtoon wél op -ing, en dan is het ringetje.

### sp-verkleinwoorden #4 (invul, Klinker aan het eind) 🆕

- **Vraag:** Maak het woord klein.
- **Zin:** Mijn broertje speelt met een rood ___.
- **Aanwijzing:** een kleine auto
- **Goed antwoord:** autootje
- **Hint:** Auto eindigt op een o. Hoe zorg je dat die lang blijft klinken vóór -tje?
- **Uitleg:** Na een klinker komt -tje. Maar "autotje" zou je met een korte o lezen, dus wordt de o verdubbeld: autootje.

### sp-verkleinwoorden #5 (sorteer, -tje of -pje) 🆕

- **Vraag:** Welk staartje krijgt dit woord als je het klein maakt?
- **-tje:** stoel, deur, schoen
- **-pje:** raam, bezem, film
- **Hint:** Kijk naar de laatste letter. Is het een m?
- **Uitleg:** stoeltje, deurtje en schoentje: een lange klank met een l, r of n erachter, dus -tje. raampje, bezempje en filmpje eindigen op een m, dus -pje.

### sp-verkleinwoorden #6 (mc, Lange klank) 🆕

- **Vraag:** Welk woord is goed geschreven?
- ❌ bloemmetje
- ❌ bloemtje
- ✅ bloemetje
- **Hint:** De oe in bloem is een lange klank. Hoeft de m dan verdubbeld te worden?
- **Uitleg:** Een medeklinker verdubbel je alleen na een korte klank. De oe van bloem is lang, dus één m: bloemetje. Bloem is wel een uitzondering: na een lange klank met een m komt normaal -pje, zoals in boompje. Daarom mag bloempje ook.

### sp-verkleinwoorden #7 (invul, Woorden op -ing) 🆕

- **Vraag:** Maak het woord klein.
- **Zin:** Om haar hals draagt ze een zilveren ___.
- **Aanwijzing:** een kleine ketting
- **Goed antwoord:** kettinkje
- **Hint:** Ketting eindigt op -ing zonder klemtoon, net als koning.
- **Uitleg:** De klemtoon ligt op ket-, dus -ing wordt -inkje: kettinkje.

### sp-verkleinwoorden #8 (invul, Klinker aan het eind) 🆕

- **Vraag:** Maak het woord klein.
- **Zin:** Het regent zacht, dus ik neem alleen mijn ___ mee.
- **Aanwijzing:** een kleine paraplu
- **Goed antwoord:** parapluutje
- **Hint:** Paraplu eindigt op een u. Wat gebeurt er met een klinker aan het eind?
- **Uitleg:** Na een klinker komt -tje, en de u wordt verdubbeld om lang te blijven: parapluutje. Net als autootje en omaatje.

## `sp-leenwoorden` — Leenwoorden uit het Frans en het Engels 🆕

*Woorden, niveau 3 van 3*

**Intro:** Cadeau, douche, computer: deze woorden hebben we geleend uit een andere taal, en hun spelling hebben ze gewoon meegenomen.

**Regel (stappen):**

1. Hoor je *oo* aan het eind van een Frans woord? Dan schrijf je vaak *eau*: cadeau, bureau, niveau.
2. Hoor je *sj*? In een Frans woord is dat vaak *ch*: chauffeur, douche, machine.
3. Hoor je *zj* aan het eind van een Frans woord (-age, -oge)? Dan schrijf je een *g*: garage, horloge, etage. Aan het begin is het vaak een *j*: journaal.
4. Hoor je *oe*? In een Frans woord is dat vaak *ou*: douche, route, journaal.
5. Engelse woorden schrijf je op zijn Engels: *computer*, *team*, *weekend*.

**Voorbeelden:**

- cadeau — je hoort ka-doo
- chauffeur — je hoort sjo-feur
- garage — je hoort ga-ra-zje
- team — je hoort tiem

**Let op:** Voor deze woorden bestaat geen trucje: het zijn *weetwoorden*. Schrijf een lastig woord drie keer op, dan onthoudt je hand het vanzelf.

### sp-leenwoorden #1 (invul, Frans: eau) 🆕

- **Vraag:** Schrijf het woord goed op.
- **Zin:** Voor mijn verjaardag kreeg ik een groot ___.
- **Aanwijzing:** je hoort: ka-doo
- **Goed antwoord:** cadeau
- **Hint:** De oo aan het eind schrijf je met drie letters.
- **Uitleg:** Cadeau komt uit het Frans. De k-klank is een c en de oo aan het eind schrijf je als eau: cadeau.

### sp-leenwoorden #2 (mc, Frans: ch) 🆕

- **Vraag:** Welk woord is goed geschreven?
- ❌ sjauffeur
- ✅ chauffeur
- ❌ chaufeur
- **Hint:** De sj-klank is in het Frans een ch. En tel de f'en goed.
- **Uitleg:** Chauffeur: de sj-klank schrijf je als ch, de oo als au en daarna komen er twee f'en.

### sp-leenwoorden #3 (invul, Frans: ou en ch) 🆕

- **Vraag:** Schrijf het woord goed op.
- **Zin:** Na het sporten neem ik altijd een warme ___.
- **Aanwijzing:** je hoort: doesj
- **Goed antwoord:** douche
- **Hint:** De oe is hier ou, en de sj is ch.
- **Uitleg:** Douche is Frans: de oe schrijf je als ou, de sj als ch, en er staat nog een e achter die je nauwelijks hoort: douche.

### sp-leenwoorden #4 (sorteer, Frans of Engels) 🆕

- **Vraag:** Uit welke taal is dit woord geleend?
- **Uit het Frans:** bureau, garage, restaurant
- **Uit het Engels:** computer, weekend, team
- **Hint:** Franse woorden herken je vaak aan eau, au, ou, ch of -age. Engelse woorden spreek je op zijn Engels uit.
- **Uitleg:** Bureau (eau), garage (-age) en restaurant (au) komen uit het Frans. Computer, weekend en team zijn Engels.

### sp-leenwoorden #5 (invul, Frans: g) 🆕

- **Vraag:** Schrijf het woord goed op.
- **Zin:** De auto staat veilig in de ___.
- **Aanwijzing:** je hoort: ga-ra-zje
- **Goed antwoord:** garage
- **Hint:** De zj-klank schrijf je met één letter, net als in horloge.
- **Uitleg:** De zj-klank aan het eind van een Frans woord schrijf je met een g: garage. Zo ook: etage, horloge en bagage. Aan het begin is het vaak een j, zoals in journaal.

### sp-leenwoorden #6 (mc, Frans: eau) 🆕

- **Vraag:** Welk woord is goed geschreven?
- ❌ nivo
- ✅ niveau
- ❌ nivau
- **Hint:** Denk aan cadeau en bureau.
- **Uitleg:** De oo aan het eind van een Frans woord is vaak eau: niveau, net als cadeau en bureau.

### sp-leenwoorden #7 (invul, Frans: au) 🆕

- **Vraag:** Schrijf het woord goed op.
- **Zin:** Wij eten vanavond met de hele familie in een ___.
- **Aanwijzing:** je hoort: res-to-rant
- **Goed antwoord:** restaurant
- **Hint:** In het midden hoor je een o, maar je schrijft twee letters.
- **Uitleg:** Restaurant: de o-klank in het midden schrijf je als au, net als in chauffeur.

### sp-leenwoorden #8 (mc, Engels) 🆕

- **Vraag:** Welke zin is goed geschreven?
- ❌ Ons tiem heeft de wedstrijd gewonnen.
- ✅ Ons team heeft de wedstrijd gewonnen.
- ❌ Ons teem heeft de wedstrijd gewonnen.
- **Hint:** Dit woord komt uit het Engels, en daar schrijf je de ie-klank vaak als ea.
- **Uitleg:** Team is Engels. De ie-klank schrijf je daar als ea, net als in jeans en speaker.

---

# Part 2 — Groep 8: dictation 🆕

Everything in this part is new. For each word the voice says the word, then the sentence; the child types only the word. In sentence dictation the child types the whole sentence. The "tip" is shown after a mistake.

## d8 `klankgroepen` — Verdubbelen en verenkelen

*Klanken, niveau 1 van 3*

**Tip:** Hak het woord in klankgroepen. Korte klank in een klankgroep: de medeklinker erachter dubbel. Lange klank aan het eind van een klankgroep: één klinker.

| Woord | Zin |
| --- | --- |
| vertellen | Opa kan prachtig over vroeger vertellen. |
| verschillende | In de winkel liggen verschillende soorten appels. |
| beginnen | De les gaat bijna beginnen. |
| getallen | Schrijf de getallen netjes onder elkaar. |
| kapotte | De kapotte fiets staat al weken in de schuur. |
| struikelen | Pas op dat je niet over die tak gaat struikelen. |
| vergeten | Ik ben mijn gymschoenen vergeten. |
| leraren | De leraren vergaderen vanmiddag na schooltijd. |
| verhalen | In dat boek staan korte verhalen. |
| eigenaren | De eigenaren van de bakkerij zijn heel aardig. |
| gevaarlijke | Bij de brug is een gevaarlijke bocht. |
| druppels | Er vallen dikke druppels op het raam. |

## d8 `tegenwoordige-tijd` — Werkwoorden: tegenwoordige tijd

*Werkwoorden, niveau 2 van 3*

**Tip:** Ik: alleen de stam. Hij, zij of het: stam + t. Staat jij achter het werkwoord? Dan valt de t weg. Eindigt de stam al op een t? Dan komt er geen t bij: hij verwacht.

| Woord | Zin |
| --- | --- |
| wordt | Mijn zusje wordt later dierenarts. |
| word | Ik word vanmiddag door oma opgehaald. |
| vindt | De juf vindt mijn werkstuk erg mooi. |
| vind | Vind jij rekenen ook zo leuk? |
| antwoordt | De meester antwoordt meteen op elke vraag. |
| houdt | Mijn opa houdt veel van zijn tuin. |
| rijdt | De bus rijdt elke ochtend langs onze school. |
| verwacht | De trainer verwacht dat iedereen op tijd komt. |
| bedoelt | Ik snap niet wat hij daarmee bedoelt. |
| gebeurt | Er gebeurt nooit iets in dit dorp. |
| verhuist | Mijn beste vriendin verhuist naar een andere stad. |
| belooft | Papa belooft dat hij komt kijken. |

## d8 `verleden-tijd` — Werkwoorden: verleden tijd

*Werkwoorden, niveau 3 van 3*

**Tip:** Stam + te(n) of de(n). Eindigt de stam op een letter uit 't kofschip, dan -te. Eindigt de stam zelf al op een t of d, dan krijg je tt of dd. Let op: leven en verhuizen hebben een v en een z, dus leefde en verhuisde.

| Woord | Zin |
| --- | --- |
| werkte | Gisteren werkte mijn moeder de hele dag thuis. |
| fietsten | Vorige week fietsten wij samen naar het strand. |
| verhuisden | Toen ik klein was, verhuisden wij naar het noorden. |
| leefde | Lang geleden leefde hier een machtige koning. |
| antwoordde | De juf antwoordde gisteren heel vriendelijk. |
| wachtten | Gisteren wachtten wij lang op de trein. |
| praatte | Mijn tante praatte gisteren urenlang met de buurvrouw. |
| beloofde | Hij beloofde dat hij zou helpen. |
| landde | Het vliegtuig landde gisteravond precies op tijd. |
| luisterden | De kinderen luisterden stil naar het verhaal. |
| verbaasde | Het verbaasde mij dat niemand iets zei. |
| stopten | De bussen stopten gisteren voor het rode licht. |

## d8 `voltooid-deelwoord` — Voltooid deelwoord

*Werkwoorden, niveau 3 van 3*

**Tip:** Hoort het woord bij hebben, zijn of worden? Gebruik dan 't kofschip voor de laatste letter. Je hoort het in een langere vorm: de verhuisde buren.

| Woord | Zin |
| --- | --- |
| gebeurd | Wat is er gisteren op het plein gebeurd? |
| gewerkt | Ik heb de hele middag aan mijn werkstuk gewerkt. |
| geantwoord | De meester heeft nog niet geantwoord. |
| verhuisd | Onze buren zijn vorige maand verhuisd. |
| gefietst | Wij zijn helemaal naar het bos gefietst. |
| beloofd | Je hebt beloofd dat je zou komen. |
| verteld | Oma heeft een spannend verhaal verteld. |
| betaald | Mama heeft de boodschappen al betaald. |
| ontdekt | De jongen heeft een geheime gang ontdekt. |
| verrast | Wij hebben de juf verrast met een taart. |
| verbrand | Ik heb mijn vinger verbrand aan de oven. |
| gepraat | Wij hebben lang over het schoolkamp gepraat. |

## d8 `woordstukjes` — Anders dan je hoort: -tie, -isch, -lijk, -ig

*Woorden, niveau 2 van 3*

**Tip:** Je hoort sie, ies, luk of ug, maar je schrijft -tie, -isch, -lijk en -ig.

| Woord | Zin |
| --- | --- |
| vakantie | In de zomer gaan wij op vakantie. |
| politie | De politie regelt het verkeer. |
| informatie | In deze folder staat alle informatie. |
| traditie | Wij hebben thuis een leuke traditie. |
| logisch | Dat klinkt heel logisch. |
| fantastisch | Het optreden was fantastisch. |
| elektrisch | De nieuwe bus rijdt helemaal elektrisch. |
| moeilijk | Deze som is niet moeilijk. |
| eindelijk | Eindelijk is het weekend. |
| natuurlijk | Natuurlijk mag je meedoen. |
| gezellig | Het was erg gezellig op het feest. |
| voorzichtig | Wees voorzichtig met dat glas. |

## d8 `samenstellingen` — Samenstellingen, trema en koppelteken

*Woorden, niveau 3 van 3*

**Tip:** Een samenstelling is één woord. Hoor je een "uh" tussen de delen en heeft het eerste deel alleen een meervoud op -en? Dan komt er een tussen-n. Botsende klinkers: een trema in één woord, een koppelteken in een samenstelling.

| Woord | Zin |
| --- | --- |
| pannenkoek | Op zaterdag bak ik een grote pannenkoek. |
| boekenkast | De boekenkast staat vol met strips. |
| stationsplein | Wij spreken af op het stationsplein. |
| tandenborstel | Mijn tandenborstel staat in de badkamer. |
| zonnebloem | In de tuin groeit een hoge zonnebloem. |
| verjaardagsfeest | Kom je zaterdag op mijn verjaardagsfeest? |
| krantenwijk | Mijn broer heeft een krantenwijk. |
| groentesoep | Vanavond eten wij verse groentesoep. |
| zee-egel | Tussen de rotsen zit een zee-egel. |
| zeeën | Grote schepen varen over alle zeeën. |
| ideeën | Onze groep heeft veel goede ideeën. |
| auto-ongeluk | Bij het auto-ongeluk raakte gelukkig niemand gewond. |

## d8 `dubbel-verleden` — Verleden tijd met tt of dd

*Werkwoorden, niveau 3 van 3*

**Tip:** Stam + te of de, ook als de stam al op een t of d eindigt: praat + te = praatte, antwoord + de = antwoordde.

| Woord | Zin |
| --- | --- |
| wachtte | Gisteren wachtte ik lang op de bus. |
| zette | Zij zette gisteren haar tas in de gang. |
| feestten | Vorige week feestten wij tot laat in de avond. |
| rustte | Na de wandeling rustte opa even uit. |
| kostte | Dat kaartje kostte vorig jaar veel minder. |
| praatten | Vorige week praatten wij lang over het schoolkamp. |
| meldden | De kinderen meldden zich gisteren bij de directeur. |
| brandde | Gisteravond brandde er een kaars op tafel. |
| raadde | Zij raadde gisteren het goede antwoord. |
| verwachtte | Niemand verwachtte gisteren zulke harde regen. |
| bloedde | Na de val bloedde mijn knie een beetje. |
| startten | De lopers startten gisteren precies op tijd. |

## d8 `meervoud` — Meervoud: -s of -'s

*Woorden, niveau 2 van 3*

**Tip:** Eindigt het woord op één lange a, i, o, u of y? Dan schrijf je 's: auto's. Na een e die klinkt als uh, een é of meer klinkers samen komt de s er gewoon aan vast: tantes, cafés, cadeaus.

| Woord | Zin |
| --- | --- |
| auto's | Op het plein staan veel auto's. |
| foto's | Wij bekijken de foto's van de vakantie. |
| baby's | De baby's liggen lekker te slapen. |
| hobby's | Lezen en tekenen zijn mijn hobby's. |
| opa's | Mijn opa's wonen allebei ver weg. |
| taxi's | De taxi's wachten voor het station. |
| menu's | De ober legt de menu's op tafel. |
| cafés | In de stad zijn veel cafés. |
| cadeaus | Onder de boom liggen de cadeaus. |
| bureaus | In het lokaal staan nieuwe bureaus. |
| tantes | Mijn tantes komen zondag op bezoek. |
| kangoeroes | In de dierentuin springen de kangoeroes rond. |

## d8 `verkleinwoorden` — Verkleinwoorden

*Woorden, niveau 2 van 3*

**Tip:** Meestal -je. Na een lange klank -tje, na een m -pje. Na een korte klank met klemtoon en dan l, m, n, r of ng komt -etje. Een woord op -ing zonder klemtoon krijgt -inkje.

| Woord | Zin |
| --- | --- |
| boompje | In de tuin staat een klein boompje. |
| balletje | De hond rent achter het balletje aan. |
| koninkje | Het koninkje woont in een heel klein kasteel. |
| kettinkje | Zij draagt een zilveren kettinkje. |
| autootje | Mijn broertje speelt met een rood autootje. |
| parapluutje | Mijn parapluutje past precies in mijn tas. |
| stoeltje | De peuter zit op een laag stoeltje. |
| sterretje | Ik teken een sterretje in mijn schrift. |
| ringetje | Aan haar vinger zit een gouden ringetje. |
| filmpje | Wij maken een grappig filmpje. |
| omaatje | Het omaatje steekt langzaam de straat over. |
| zonnetje | Het zonnetje schijnt weer. |

## d8 `leenwoorden` — Leenwoorden

*Woorden, niveau 3 van 3*

**Tip:** Leenwoorden zijn weetwoorden. In Franse woorden: eau voor oo, ch voor sj en ou voor oe. De zj is aan het eind een g (garage, horloge) en aan het begin vaak een j (journaal).

| Woord | Zin |
| --- | --- |
| cadeau | Ik kreeg een prachtig cadeau. |
| bureau | Mijn boeken liggen op het bureau. |
| niveau | Zij voetbalt op een hoog niveau. |
| chauffeur | De chauffeur wacht bij de bus. |
| restaurant | Wij eten vanavond in een restaurant. |
| douche | Na het sporten neem ik een douche. |
| garage | De auto staat in de garage. |
| horloge | Opa kijkt op zijn horloge. |
| journaal | Mijn ouders kijken elke avond naar het journaal. |
| toilet | Het toilet is aan het eind van de gang. |
| portemonnee | Ik ben mijn portemonnee kwijt. |
| pyjama | Ik heb mijn pyjama al aan. |

## d8 `instinkers` — Instinkers

*Weetwoorden, niveau 3 van 3*

**Tip:** Dit is een weetwoord: er is geen regel voor. Kijk goed naar het woord, dek het af en schrijf het nog een keer op.

| Woord | Zin |
| --- | --- |
| onmiddellijk | Kom onmiddellijk naar beneden. |
| interessant | Ik vond de film erg interessant. |
| enthousiast | De hele klas was enthousiast. |
| apparaat | Dit apparaat maakt veel lawaai. |
| burgemeester | De burgemeester opent het nieuwe zwembad. |
| abonnement | Ik heb een abonnement op een stripblad. |
| sowieso | Ik kom morgen sowieso naar je toe. |
| misschien | Misschien gaat het morgen sneeuwen. |
| ontzettend | Het was ontzettend druk in de stad. |
| tegenwoordig | Tegenwoordig heeft bijna iedereen een telefoon. |
| thuis | Ik blijf vanavond lekker thuis. |
| precies | De trein vertrekt precies op tijd. |
| herinneren | Kun jij je onze eerste schooldag nog herinneren? |

**Uitleg van Kaia:**

- Woorden: Ik zeg steeds een woord en daarna een zin waar het in zit. Jij schrijft alleen het woord op. Nakijken doen we aan het eind.
- Zinnen: Ik lees steeds een hele zin voor. Schrijf hem precies op, met hoofdletters en een leesteken aan het eind. Nakijken doen we aan het eind.

---

# Part 3 — Groep 5: word packages

The bracketed part is the gap. "Opties" are the choices offered for the gap; a package without options is single-or-double consonant (`k` or `kk`). The sentence is spoken with the word, and is also used for sentence dictation unless marked. For d/t words, "langer" is the lengthened form used to explain the answer.

## g5 `eij` — ei of ij

*Weetwoorden*  ·  **Opties:** ei, ij

**Tip:** De korte ei en de lange ij klinken precies hetzelfde. Dit zijn weetwoorden: kijk goed en onthoud hoe het woord eruitziet.

| Woord | Zin | Langer |
| --- | --- | --- |
| tr[ei]n | De trein rijdt naar Utrecht. *(niet in zinnendictee)* |  |
| g[ei]t | De geit eet gras in de wei. |  |
| kl[ei]n | Een muis is een klein dier. |  |
| r[ei]s | Wij gaan op reis naar Spanje. *(niet in zinnendictee)* |  |
| pl[ei]n | Op het plein spelen de kinderen. |  |
| z[ei]l | De boot heeft een wit zeil. |  |
| d[ij]k 🆕 | Achter de dijk ligt de zee. |  |
| t[ij]d | Het is tijd om naar bed te gaan. |  |
| pr[ij]s | Zij wint een mooie prijs. |  |
| v[ij]f | Een hand heeft vijf vingers. *(niet in zinnendictee)* |  |
| b[ij] | De bij zoekt een bloem. |  |
| l[ij]n 🆕 | Trek een rechte lijn. |  |
| [ei] 🆕 | De kip legt een ei. |  |
| kl[ei] 🆕 | Wij maken een pot van klei. |  |
| gord[ij]n 🆕 | Doe het gordijn maar dicht. |  |
| k[ij]ken 🆕 | Wij kijken naar een film. |  |

## g5 `auou` — au of ou

*Weetwoorden*  ·  **Opties:** au, ou

**Tip:** De au en de ou klinken hetzelfde. Ook dit zijn weetwoorden. Trucje: de meeste woorden hebben ou, dus de woorden met au kun je het best onthouden.

| Woord | Zin | Langer |
| --- | --- | --- |
| [au]to | De auto staat voor het huis. |  |
| bl[au]w | De lucht is vandaag mooi blauw. |  |
| p[au]w | De pauw heeft prachtige veren. *(niet in zinnendictee)* |  |
| s[au]s | Ik wil graag saus op mijn pasta. *(niet in zinnendictee)* |  |
| g[au]w | Kom gauw naar binnen, het regent! |  |
| h[ou]t | De tafel is gemaakt van hout. |  |
| g[ou]d | De ring is van echt goud. |  |
| k[ou]d | In de winter is het koud buiten. |  |
| z[ou]t | Er zit te veel zout in de soep. |  |
| t[ou]w | Wij springen met een lang touw. |  |
| k[ou]s | Er zit een gat in mijn kous. |  |
| vr[ou]w | De vrouw fietst naar haar werk. |  |
| kl[au]w 🆕 | De kat heeft een scherpe klauw. |  |
| p[au]ze 🆕 | In de pauze spelen wij buiten. |  |
| m[ou]w 🆕 | Er zit een vlek op mijn mouw. |  |
| b[ou]wen 🆕 | Wij bouwen een hut in het bos. |  |

## g5 `dt` — d of t aan het eind

*Langer maken*  ·  **Opties:** d, t

**Tip:** Hoor je aan het eind een t? Maak het woord dan langer. Hond wordt honden: je hoort een d, dus je schrijft een d.

| Woord | Zin | Langer |
| --- | --- | --- |
| hon[d] | De hond rent achter de bal aan. | honden |
| paar[d] | Het paard staat in de wei. | paarden |
| broo[d] | Ik eet brood met kaas. | broden |
| han[d] | Geef mij maar een hand. | handen |
| stran[d] | Wij bouwen een kasteel op het strand. *(niet in zinnendictee)* | stranden |
| tan[d] | Mijn tand zit los. | tanden |
| be[d] | Ik lig lekker in mijn bed. | bedden |
| boo[t] | De boot vaart over het meer. | boten |
| voe[t] | Ik stoot mijn voet tegen de stoel. | voeten |
| kran[t] | Opa leest elke dag de krant. | kranten |
| taar[t] | Op mijn feest eten wij taart. | taarten |
| ten[t] | Wij slapen in een tent. | tenten |
| vrien[d] 🆕 | Mijn beste vriend woont naast mij. | vrienden |
| lan[d] 🆕 | De boer werkt op het land. | landen |
| hoe[d] 🆕 | De tovenaar draagt een hoge hoed. | hoeden |
| kaar[t] 🆕 | Ik stuur oma een kaart. | kaarten |

## g5 `ngnk` — ng of nk

*Luisterwoorden*  ·  **Opties:** ng, nk

**Tip:** Luister goed naar het eind van de klank. Hoor je een k? Dan schrijf je nk, zoals in bank. Hoor je geen k? Dan schrijf je ng, zoals in ring.

| Woord | Zin | Langer |
| --- | --- | --- |
| ri[ng] | Mama draagt een gouden ring. |  |
| sla[ng] | De slang kruipt door het gras. |  |
| koni[ng] | De koning woont in een paleis. *(niet in zinnendictee)* |  |
| to[ng] | Ik brand mijn tong aan de thee. |  |
| vi[ng]er | Ik heb een pleister om mijn vinger. *(niet in zinnendictee)* |  |
| la[ng] | Dat touw is heel lang. |  |
| ba[nk] | Wij zitten samen op de bank. |  |
| pla[nk] | De timmerman zaagt een plank. *(niet in zinnendictee)* |  |
| i[nk]t | Er zit blauwe inkt in de pen. |  |
| dri[nk]en | Ik wil graag water drinken. |  |
| da[nk] | Dank je wel voor het cadeau. *(niet in zinnendictee)* |  |
| sti[nk]en | Die oude sokken stinken! |  |
| wa[ng] 🆕 | Ik geef oma een kus op haar wang. |  |
| ha[ng]en 🆕 | De jassen hangen aan de kapstok. |  |
| do[nk]er 🆕 | In de nacht is het donker. |  |
| pi[nk] 🆕 | Mijn pink is mijn kleinste vinger. |  |

## g5 `dubbel` — Eén of twee medeklinkers

*Klankgroepen*  ·  **Opties:** één of twee keer de medeklinker

**Tip:** Verdeel het woord in klankgroepen. Hoor je in de eerste klankgroep een korte klank, zoals in bak-ker? Dan komen er twee medeklinkers. Is het een lange klank, zoals in bo-men? Dan maar één.

| Woord | Zin | Langer |
| --- | --- | --- |
| ba[kk]er | De bakker bakt vers brood. |  |
| ka[tt]en | Onze katten slapen op de bank. |  |
| pe[nn]en | De pennen liggen in de la. |  |
| vi[ss]en | In de vijver zwemmen vissen. |  |
| bu[ss]en | De bussen rijden naar de stad. |  |
| be[ll]en | Ik ga oma even bellen. |  |
| ko[pp]en | De koppen staan in de kast. |  |
| bo[m]en | In het bos staan hoge bomen. |  |
| ra[m]en | Papa wast de ramen. |  |
| a[p]en | De apen klimmen in de boom. |  |
| po[t]en | De hond heeft natte poten. |  |
| sla[p]en | De baby moet nu slapen. |  |
| pa[nn]en 🆕 | De pannen staan op het vuur. |  |
| ju[ff]en 🆕 | De juffen drinken samen thee. |  |
| le[p]el 🆕 | Ik eet mijn soep met een lepel. |  |
| vo[g]el 🆕 | De vogel bouwt een nest. |  |

## g5 `schr` — sch of schr

*Luisterwoorden*  ·  **Opties:** sch, schr

**Tip:** Zeg het woord langzaam. Hoor je na de sch nog een r? Dan schrijf je schr, zoals in schrijven.

| Woord | Zin | Langer |
| --- | --- | --- |
| [sch]ool | Morgen begint de school weer. |  |
| [sch]aap | Het schaap heeft een dikke vacht. |  |
| [sch]oen | Mijn schoen zit te strak. |  |
| [sch]ip | Het schip vaart over de zee. |  |
| [sch]aar | Knip het papier met de schaar. |  |
| [sch]at | De piraat zoekt een schat. |  |
| [schr]ift | Ik schrijf de som in mijn schrift. |  |
| [schr]ijven | Wij leren netjes schrijven. |  |
| [schr]ik | Van schrik liet ik mijn beker vallen. |  |
| [schr]oef | Er zit een schroef los in de stoel. *(niet in zinnendictee)* |  |
| [schr]am | Ik heb een schram op mijn knie. |  |
| [sch]ouder 🆕 | Mijn schouder doet pijn. |  |
| [sch]uur 🆕 | De fiets staat in de schuur. |  |
| [schr]ijver 🆕 | De schrijver maakt een nieuw boek. |  |
| [schr]obben 🆕 | Wij schrobben de vloer. |  |

## g5 `eeuw` — eeuw, ieuw of uw

*Regelwoorden*  ·  **Opties:** eeuw, ieuw, uw

**Tip:** Aan het eind van eeuw, ieuw en uw schrijf je altijd een w, ook al hoor je die bijna niet. En bij uw schrijf je maar één u.

| Woord | Zin | Langer |
| --- | --- | --- |
| l[eeuw] | De leeuw brult heel hard. |  |
| sn[eeuw] | Er ligt sneeuw op het dak. |  |
| m[eeuw] | De meeuw pikt een frietje. |  |
| schr[eeuw] | Ik hoorde een harde schreeuw. |  |
| n[ieuw] | Ik heb een nieuw boek gekregen. |  |
| k[ieuw]en 🆕 | Een vis ademt met zijn kieuwen. *(niet in zinnendictee)* |  |
| d[uw] | Geef de schommel een duw. |  |
| r[uw] | De steen voelt ruw aan. |  |
| sch[uw] | Het hertje is erg schuw. |  |
| g[eeuw] 🆕 | Ik ben zo moe dat ik steeds geeuw. |  |
| n[ieuw]s 🆕 | Opa kijkt elke avond naar het nieuws. |  |
| sl[uw] 🆕 | De vos is een sluw dier. |  |

## g5 `aaiooi` — aai, ooi of oei

*Regelwoorden*  ·  **Opties:** aai, ooi, oei

**Tip:** Je hoort aan het eind een j, maar je schrijft een i: haai, mooi, groei.

| Woord | Zin | Langer |
| --- | --- | --- |
| h[aai] | De haai zwemt in de zee. |  |
| kr[aai] | Op het dak zit een zwarte kraai. |  |
| s[aai] | Ik vind deze film saai. |  |
| zw[aai] | Geef opa een zwaai. |  |
| m[ooi] | Wat een mooi schilderij! *(niet in zinnendictee)* |  |
| k[ooi] | De vogel zit in zijn kooi. |  |
| n[ooi]t | Ik ben nog nooit in Parijs geweest. *(niet in zinnendictee)* |  |
| g[ooi] | Ik gooi de bal naar jou. |  |
| gr[oei] | Ik groei elk jaar een stukje. |  |
| bl[oei] | De boom staat in bloei. |  |
| b[oei] | In het water drijft een rode boei. |  |
| f[oei] | Foei, dat mag niet! |  |
| dr[aai] 🆕 | Geef het wiel een flinke draai. |  |
| z[aai]en 🆕 | In de lente zaaien wij bloemen. |  |
| str[ooi] 🆕 | Ik strooi zout op mijn ei. |  |
| r[oei]en 🆕 | Wij roeien naar de overkant. |  |

## g5 `chtgt` — ch of g voor de t 🆕

*Regelwoorden*  ·  **Opties:** ch, g

**Tip:** De g en de ch klinken hetzelfde. Is het iets wat je doet? Kijk dan naar het hele werkwoord: zeggen schrijf je met een g, dus ook hij zegt. En vliegen, dus hij vliegt. Anders schrijf je na een korte klank bijna altijd cht, zoals in nacht en lucht.

| Woord | Zin | Langer |
| --- | --- | --- |
| na[ch]t 🆕 | In de nacht slapen de meeste dieren. |  |
| lu[ch]t 🆕 | Er hangen wolken in de lucht. |  |
| bo[ch]t 🆕 | De fietser gaat door de bocht. |  |
| za[ch]t 🆕 | Mijn knuffel is lekker zacht. |  |
| gezi[ch]t 🆕 | Ik was mijn gezicht. |  |
| vru[ch]t 🆕 | Een appel is een vrucht. |  |
| e[ch]t 🆕 | Dit is een echt zwaard. |  |
| to[ch]t 🆕 | Wij maken een lange tocht. |  |
| ze[g]t 🆕 | De juf zegt dat het pauze is. |  |
| vlie[g]t 🆕 | De vogel vliegt naar zijn nest. |  |
| draa[g]t 🆕 | Papa draagt de zware tas. |  |
| vraa[g]t 🆕 | Het meisje vraagt de weg. |  |

## g5 `iglijk` — ig of lijk 🆕

*Regelwoorden*  ·  **Opties:** ig, ug, lijk, luk

**Tip:** Je hoort ug, maar je schrijft ig, zoals in aardig. Je hoort luk, maar je schrijft lijk, zoals in vrolijk. Zo gaat het bij al deze woorden!

| Woord | Zin | Langer |
| --- | --- | --- |
| aard[ig] 🆕 | De buurvrouw is erg aardig. |  |
| gezell[ig] 🆕 | Het is gezellig bij oma thuis. |  |
| grapp[ig] 🆕 | De clown is heel grappig. |  |
| zonn[ig] 🆕 | Vandaag is het warm en zonnig. |  |
| nod[ig] 🆕 | Ik heb een nieuwe pen nodig. |  |
| rust[ig] 🆕 | Wij werken rustig door. |  |
| vro[lijk] 🆕 | Het meisje zingt een vrolijk lied. |  |
| moei[lijk] 🆕 | Deze som is erg moeilijk. |  |
| eer[lijk] 🆕 | Wij verdelen de koekjes eerlijk. |  |
| heer[lijk] 🆕 | De soep smaakt heerlijk. |  |
| duide[lijk] 🆕 | De juf legt het duidelijk uit. |  |
| gevaar[lijk] 🆕 | Spelen bij het spoor is gevaarlijk. |  |

## g5 `verklein` — Klein maken: je, tje of pje 🆕

*Regelwoorden*  ·  **Opties:** je, tje, pje

**Tip:** Meestal maak je een woord klein met je, zoals huisje. Na een lange klank met een l, n of r komt er tje, zoals stoeltje. En na een m komt er pje, zoals boompje.

| Woord | Zin | Langer |
| --- | --- | --- |
| huis[je] 🆕 | In het bos staat een klein huisje. |  |
| boek[je] 🆕 | Ik lees een dun boekje. |  |
| vis[je] 🆕 | In de kom zwemt een visje. |  |
| hond[je] 🆕 | Het hondje rent door de tuin. |  |
| stoel[tje] 🆕 | De baby zit in een stoeltje. |  |
| deur[tje] 🆕 | Het deurtje van de kooi staat open. |  |
| schoen[tje] 🆕 | Er ligt een schoentje op de trap. |  |
| steen[tje] 🆕 | Ik vind een mooi steentje. |  |
| boom[pje] 🆕 | Wij planten een boompje in de tuin. |  |
| raam[pje] 🆕 | Doe het raampje even open. |  |
| arm[pje] 🆕 | De baby zwaait met haar armpje. |  |
| film[pje] 🆕 | Wij kijken een grappig filmpje. |  |

