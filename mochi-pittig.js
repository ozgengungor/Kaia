/*
 * Mochi — een tandje moeilijker, vanaf dag 49 (7 december 2026).
 *
 * Per dag twee extra pittige werkwoordzinnen en twee extra pittige
 * spellingwoorden (rond de bovenkant van 2F, IEP-niveau). Ze komen achter de
 * stof van die dag in MOCHI_SPELLING te staan, met pittig: true, zodat de
 * vraagnummers van de gewone stof gelijk blijven. De app zet er "🔥 Extra
 * pittig" bij.
 *
 * Ook de referentieniveaus van deze vragen en van de plus-sommen van
 * rekensommen.js staan hier; ze worden aan MOCHI_NIVEAUS toegevoegd. De
 * ouderpagina laadt dit bestand daarom ook (zonder MOCHI_SPELLING).
 *
 * Gemaakt met een script uit twee lijsten; de niveaus van de taalvragen zijn
 * per soort gelijk aan het meest voorkomende niveau van die soort in de
 * gewone stof.
 */
const MOCHI_PITTIG = {
  vanaf: 48,   // dag-index 48 = maandag 7 december 2026
  werkwoorden: [
    [
      {
        "soort": "tt",
        "zin": "De slinger met lichtjes die papa gisteren in de gang heeft opgehangen, ___ nu al niet meer.",
        "cue": "branden",
        "goed": "brandt",
        "uitleg": "\"Nu\" laat zien dat het om vandaag gaat: tegenwoordige tijd. Het onderwerp staat ver weg: de slinger (met lichtjes), dat is een hij. Stam brand + t = brandt."
      },
      {
        "soort": "dd",
        "zin": "Gisteravond ___ de buren hun hele voortuin met honderden lampjes.",
        "cue": "verlichten",
        "goed": "verlichtten",
        "uitleg": "Gisteravond: verleden tijd. De buren is meervoud. De stam verlicht eindigt op een t, die zit in 't kofschip: verlicht + ten = verlichtten."
      }
    ],
    [
      {
        "soort": "tt",
        "zin": "De doos met kerstballen die al jaren op zolder staat, ___ ook nog de oude piek van opa.",
        "cue": "bevatten",
        "goed": "bevat",
        "uitleg": "\"Staat\": tegenwoordige tijd. Het onderwerp staat ver weg: de doos (met kerstballen), dat is een hij. Stam + t, maar de stam bevat eindigt al op een t: bevat."
      },
      {
        "soort": "val",
        "zin": "Wat er op het kerstdiner van volgende week ___, houdt de juf nog geheim.",
        "cue": "gebeuren",
        "goed": "gebeurt",
        "uitleg": "\"Houdt\" en volgende week: tegenwoordige tijd, en er staat geen is of heeft bij. Het onderwerp is wat, een hij: stam gebeur + t = gebeurt. Gebeurd met een d is het voltooid deelwoord (het is gebeurd)."
      }
    ],
    [
      {
        "soort": "dd",
        "zin": "Vorige week ___ mijn oma een lang kerstgedicht voor de hele familie.",
        "cue": "dichten",
        "goed": "dichtte",
        "uitleg": "Vorige week: verleden tijd. De stam dicht eindigt op een t, die zit in 't kofschip, dus -te: dicht + te = dichtte."
      },
      {
        "soort": "bijv",
        "zin": "Op de vensterbank stond een feestelijk ___ kerststukje met een rood lint.",
        "cue": "versieren",
        "goed": "versierd",
        "uitleg": "Het voltooid deelwoord is versierd (r zit niet in 't kofschip). Kerststukje is een het-woord met een ervoor, dus geen e: een versierd kerststukje."
      }
    ],
    [
      {
        "soort": "vt-sterk",
        "zin": "Gistermiddag ___ mijn vader de ladder vast, terwijl ik de lichtjes in de boom hing.",
        "cue": "vasthouden",
        "goed": "hield",
        "uitleg": "Gistermiddag en \"hing\": verleden tijd. Houden is een sterk werkwoord: hield. Er komt geen t of -de achter, de d hoort er gewoon bij."
      },
      {
        "soort": "val",
        "zin": "Waarom ___ je zus dit jaar de kerstkaarten voor de hele familie?",
        "cue": "ontwerpen",
        "goed": "ontwerpt",
        "uitleg": "Dit jaar: tegenwoordige tijd. Let op: je zus is jouw zus, dus een zij (ontwerpt zij?). Dan is het stam + t: ontwerp + t = ontwerpt."
      }
    ],
    [
      {
        "soort": "vd",
        "zin": "Juf Esra heeft de kerstmusical dit jaar helemaal zelf ___.",
        "cue": "regisseren",
        "goed": "geregisseerd",
        "uitleg": "Heeft + voltooid deelwoord. De stam regisseer eindigt op een r, niet in 't kofschip, dus een d: geregisseerd. Check: de geregisseerde musical."
      },
      {
        "soort": "tt",
        "zin": "Meneer, ___ u morgen bij de kerstviering weer kaarsjes in de klas?",
        "cue": "branden",
        "goed": "brandt",
        "uitleg": "Morgen: tegenwoordige tijd. Bij u komt er altijd een t, ook als u achter het werkwoord staat: brand + t = brandt u."
      }
    ],
    [
      {
        "soort": "engels",
        "zin": "Mijn broer heeft gisteravond alle apps op zijn tablet ___.",
        "cue": "updaten",
        "goed": "geüpdatet",
        "uitleg": "Heeft + voltooid deelwoord. De stam is update; je hoort aan het eind een t, die zit in 't kofschip, dus ge- + update + t. Om ge en u uit elkaar te houden krijgt de u een trema: geüpdatet."
      },
      {
        "soort": "dd",
        "zin": "Gisteravond ___ mijn broer en ik vol spanning op de uitslag van de kerstloterij.",
        "cue": "wachten",
        "goed": "wachtten",
        "uitleg": "Gisteravond: verleden tijd. Het onderwerp staat achter het werkwoord: mijn broer en ik, dat zijn er twee, dus meervoud. Stam wacht eindigt op een t ('t kofschip): wacht + ten = wachtten."
      }
    ],
    [
      {
        "soort": "vt-sterk",
        "zin": "Gisteren ___ onze kat zich de hele middag onder de kerstboom.",
        "cue": "verschuilen",
        "goed": "verschool",
        "uitleg": "Gisteren: verleden tijd. Verschuilen is een sterk werkwoord: de klank verandert (ui wordt oo) en er komt geen -de achter: verschool (meervoud verscholen)."
      },
      {
        "soort": "bijv",
        "zin": "Het vers ___ kerstbrood van opa lag nog warm op het aanrecht.",
        "cue": "bakken",
        "goed": "gebakken",
        "uitleg": "Het voltooid deelwoord van bakken is gebakken. Het eindigt al op -en, dus er komt nooit nog een e achter: het vers gebakken kerstbrood."
      }
    ],
    [
      {
        "soort": "val",
        "zin": "In de kerstvakantie ___ mijn beste vriendin naar Groningen, dus daarna zien we elkaar niet meer elke dag.",
        "cue": "verhuizen",
        "goed": "verhuist",
        "uitleg": "\"Zien\" en straks in de vakantie: tegenwoordige tijd, en er staat geen is of heeft bij. Mijn vriendin is een zij: stam verhuis + t = verhuist. Verhuisd met een d is het voltooid deelwoord."
      },
      {
        "soort": "vd",
        "zin": "Mijn ouders hebben de kerstcadeaus dit jaar zo goed ___ dat ik ze nergens kan vinden.",
        "cue": "verbergen",
        "goed": "verborgen",
        "uitleg": "Hebben + voltooid deelwoord. Verbergen is een sterk werkwoord: het voltooid deelwoord is verborgen, met -en en zonder ge- (want het begint met ver-)."
      }
    ],
    [
      {
        "soort": "dd",
        "zin": "Toen de juf gisteren vroeg wie er wilde helpen met de kerstversiering, ___ wij allemaal tegelijk 'ik!'.",
        "cue": "antwoorden",
        "goed": "antwoordden",
        "uitleg": "Gisteren en \"vroeg\": verleden tijd. De stam antwoord eindigt op een d, niet in 't kofschip, dus -den (wij is meervoud): antwoord + den = antwoordden."
      },
      {
        "soort": "tt",
        "zin": "Het vliegtuig van tante Ria, die sinds de zomer in Spanje woont, ___ morgen om drie uur op Schiphol.",
        "cue": "landen",
        "goed": "landt",
        "uitleg": "Morgen: tegenwoordige tijd. Het onderwerp is het vliegtuig (niet tante Ria of de zomer), dat is een hij: stam land + t = landt."
      }
    ],
    [
      {
        "soort": "bijv",
        "zin": "De pas ___ dennenappels moesten een nacht op de krant drogen.",
        "cue": "verven",
        "goed": "geverfde",
        "uitleg": "Je hoort een f, maar het hele werkwoord heeft een v, en die zit niet in 't kofschip: geverfd. Voor de dennenappels komt er een e achter: geverfde."
      },
      {
        "soort": "val",
        "zin": "Hoe laat ___ je moeder je vanavond op na de kerstrepetitie?",
        "cue": "ophalen",
        "goed": "haalt",
        "uitleg": "Vanavond: tegenwoordige tijd. Je moeder is jouw moeder, dus een zij (haalt zij?). Dan is het stam + t: haal + t = haalt."
      }
    ],
    [
      {
        "soort": "vt",
        "zin": "Gisteren ___ mijn broertje voor het eerst in zijn eentje naar de bakker te fietsen.",
        "cue": "durven",
        "goed": "durfde",
        "uitleg": "Gisteren: verleden tijd. Je hoort een f (stam durf), maar het hele werkwoord heeft een v, en die zit niet in 't kofschip. Dus -de: durfde."
      },
      {
        "soort": "val",
        "zin": "Juf, ___ u straks een stukje van mijn zelfgebakken kersttaart?",
        "cue": "proeven",
        "goed": "proeft",
        "uitleg": "Straks: tegenwoordige tijd. Bij u komt er altijd een t, ook als u achter het werkwoord staat. De stam van proeven is proef (v wordt f): proeft u."
      }
    ],
    [
      {
        "soort": "vd",
        "zin": "Na het kerstdiner van gisteravond hebben de ouders de hele aula weer ___.",
        "cue": "schoonmaken",
        "goed": "schoongemaakt",
        "uitleg": "Hebben + voltooid deelwoord. Ge- komt tussen schoon en maak. De stam maak eindigt op een k, die zit in 't kofschip, dus een t: schoongemaakt."
      },
      {
        "soort": "vt-sterk",
        "zin": "Gistermiddag ___ ik in de gang de handschoen terug die ik vorige week kwijt was geraakt.",
        "cue": "terugvinden",
        "goed": "vond",
        "uitleg": "Gistermiddag: verleden tijd. Vinden is een sterk werkwoord: vond. Er komt geen t achter, ook al eindigt het op een d."
      }
    ],
    [
      {
        "soort": "engels",
        "zin": "Gisteren ___ mijn zus meteen een foto van haar nieuwe kersttrui naar oma.",
        "cue": "appen",
        "goed": "appte",
        "uitleg": "Gisteren: verleden tijd. De stam app eindigt op een p, die zit in 't kofschip, dus -te: app + te = appte."
      },
      {
        "soort": "dd",
        "zin": "Vorig jaar ___ de kaarsen van de adventskrans zo snel op dat ze voor kerst al op waren.",
        "cue": "opbranden",
        "goed": "brandden",
        "uitleg": "Vorig jaar: verleden tijd. De kaarsen zijn meer dingen, dus meervoud. Stam brand eindigt op een d, niet in 't kofschip: brand + den = brandden."
      }
    ],
    [
      {
        "soort": "bijv",
        "zin": "Mijn moeder gooide het ___ brood weg en bakte gewoon een nieuw brood.",
        "cue": "verbranden",
        "goed": "verbrande",
        "uitleg": "Het voltooid deelwoord is verbrand. Het staat voor \"het brood\", dus er komt een e achter: het verbrande brood. Niet verbrandde, want dat is verleden tijd."
      },
      {
        "soort": "val",
        "zin": "Hoe lang ___ je oma in de kerstvakantie bij jullie logeren?",
        "cue": "blijven",
        "goed": "blijft",
        "uitleg": "Tegenwoordige tijd (de vakantie komt nog). Je oma is jouw oma, dus een zij (blijft zij?). Stam blijf + t = blijft."
      }
    ],
    [
      {
        "soort": "tt",
        "zin": "Morgen ___ de buurman van nummer twaalf eindelijk zijn kerstboom op.",
        "cue": "opzetten",
        "goed": "zet",
        "uitleg": "Morgen: tegenwoordige tijd. Het onderwerp komt na het werkwoord: de buurman, een hij. Stam + t, maar de stam zet eindigt al op een t: zet."
      },
      {
        "soort": "vd",
        "zin": "Mijn beste vriendin is gisteren met haar hele familie naar Groningen ___.",
        "cue": "verhuizen",
        "goed": "verhuisd",
        "uitleg": "Is + voltooid deelwoord. Je hoort een s, maar het hele werkwoord heeft een z, en die zit niet in 't kofschip. Dus een d: verhuisd."
      }
    ],
    [
      {
        "soort": "vt",
        "zin": "Mijn opa ___ als kind in een huis zonder verwarming, dus hij weet echt wat kou is.",
        "cue": "leven",
        "goed": "leefde",
        "uitleg": "Als kind: verleden tijd. De stam is leef, maar het hele werkwoord heeft een v, en die zit niet in 't kofschip. Dus -de: leefde."
      },
      {
        "soort": "bijv",
        "zin": "De mooi ___ cadeaus lagen al dagen onder de boom te wachten.",
        "cue": "inpakken",
        "goed": "ingepakte",
        "uitleg": "Het voltooid deelwoord is ingepakt (k zit in 't kofschip, dus een t). Voor \"de cadeaus\" komt er een e achter: ingepakte."
      }
    ],
    [
      {
        "soort": "val",
        "zin": "Weet jij wat er gisteren met de lichtjes in de kerstboom is ___?",
        "cue": "gebeuren",
        "goed": "gebeurd",
        "uitleg": "Is + voltooid deelwoord. De stam gebeur eindigt op een r, niet in 't kofschip, dus een d: gebeurd. Gebeurt met een t is de persoonsvorm (het gebeurt nu)."
      },
      {
        "soort": "vt-sterk",
        "zin": "Gisteren ___ ik zo hard in een kerstkransje dat het in stukjes op de grond viel.",
        "cue": "bijten",
        "goed": "beet",
        "uitleg": "Gisteren en \"viel\": verleden tijd. Bijten is een sterk werkwoord: beet. Er komt geen -te achter; de t hoort al bij het woord."
      }
    ],
    [
      {
        "soort": "tt",
        "zin": "Op kerstavond ___ mijn vader, die normaal nooit in de keuken staat, altijd zelf de soep.",
        "cue": "koken",
        "goed": "kookt",
        "uitleg": "\"Staat\" en altijd: tegenwoordige tijd. Het onderwerp komt na het werkwoord: mijn vader, een hij. Stam kook + t = kookt."
      },
      {
        "soort": "dd",
        "zin": "Vorig jaar op kerstavond ___ opa en oma tot middernacht met de buren.",
        "cue": "kaarten",
        "goed": "kaartten",
        "uitleg": "Vorig jaar: verleden tijd. Opa en oma zijn met z'n tweeën, dus meervoud. Stam kaart eindigt op een t ('t kofschip): kaart + ten = kaartten."
      }
    ],
    [
      {
        "soort": "bijv",
        "zin": "Opa sneed de ___ kalkoen aan tafel in dunne plakjes.",
        "cue": "braden",
        "goed": "gebraden",
        "uitleg": "Het voltooid deelwoord van braden is gebraden. Het eindigt al op -en, dus er komt geen e bij: de gebraden kalkoen."
      },
      {
        "soort": "val",
        "zin": "Mijn oma ___ elke kerstkaart die ze krijgt met een lange brief.",
        "cue": "beantwoorden",
        "goed": "beantwoordt",
        "uitleg": "\"Krijgt\": tegenwoordige tijd, en er staat geen heeft of is bij. Mijn oma is een zij: stam beantwoord + t = beantwoordt. Beantwoord zonder t is het voltooid deelwoord."
      }
    ],
    [
      {
        "soort": "vt-sterk",
        "zin": "Toen oma gisteren de kersttaart op tafel zette, ___ hij bijna van het bord.",
        "cue": "glijden",
        "goed": "gleed",
        "uitleg": "Gisteren en \"zette\": verleden tijd. Glijden is een sterk werkwoord: gleed. Er komt geen -de of t achter."
      },
      {
        "soort": "engels",
        "zin": "Gisteren ___ mijn broer alle kerstfilmpjes van de familie naar een gedeelde map.",
        "cue": "uploaden",
        "goed": "uploadde",
        "uitleg": "Gisteren: verleden tijd. De stam upload eindigt op een d, niet in 't kofschip, dus -de: upload + de = uploadde."
      }
    ],
    [
      {
        "soort": "val",
        "zin": "Als je de oliebollen te lang in het hete vet laat liggen, ___ de buitenkant.",
        "cue": "verbranden",
        "goed": "verbrandt",
        "uitleg": "\"Laat\": tegenwoordige tijd, en er staat geen is of heeft bij. Het onderwerp is de buitenkant, een hij: stam verbrand + t = verbrandt."
      },
      {
        "soort": "vd",
        "zin": "Mijn vader heeft het deeg voor de oliebollen al ___, nu moet het nog rijzen.",
        "cue": "kneden",
        "goed": "gekneed",
        "uitleg": "Heeft + voltooid deelwoord. De stam kneed eindigt al op een d (niet in 't kofschip). Er komt dus niets meer achter: gekneed."
      }
    ],
    [
      {
        "soort": "tt",
        "zin": "Het vuurwerk dat mijn oom elk jaar koopt, ___ veel te veel geld, vindt mijn moeder.",
        "cue": "kosten",
        "goed": "kost",
        "uitleg": "\"Koopt\" en \"vindt\": tegenwoordige tijd. Het onderwerp is het vuurwerk, dat werkt als hij. Stam + t, maar de stam kost eindigt al op een t: kost."
      },
      {
        "soort": "bijv",
        "zin": "Onder de bank vonden we nog een ___ cadeautje dat niemand had uitgepakt.",
        "cue": "vergeten",
        "goed": "vergeten",
        "uitleg": "Het voltooid deelwoord van vergeten is vergeten. Het eindigt al op -en, dus er komt geen e achter: een vergeten cadeautje."
      }
    ],
    [
      {
        "soort": "dd",
        "zin": "Vorige winter ___ wij elke dag de vogels in de tuin, omdat het zo hard vroor.",
        "cue": "voeden",
        "goed": "voedden",
        "uitleg": "Vorige winter en \"vroor\": verleden tijd. De stam voed eindigt op een d, niet in 't kofschip. Wij is meervoud: voed + den = voedden."
      },
      {
        "soort": "val",
        "zin": "Volgens de dierenarts ___ een egel de winter alleen als hij genoeg heeft gegeten.",
        "cue": "overleven",
        "goed": "overleeft",
        "uitleg": "Tegenwoordige tijd, en \"overleven\" heeft hier geen heeft of is bij: het is de persoonsvorm. Een egel is een hij: stam overleef + t = overleeft. Overleefd met een d is het voltooid deelwoord."
      }
    ],
    [
      {
        "soort": "vt-sterk",
        "zin": "Gisteren ___ de man van de oliebollenkraam ons een gratis oliebol aan, omdat we zo lang in de rij hadden gestaan.",
        "cue": "aanbieden",
        "goed": "bood",
        "uitleg": "Gisteren: verleden tijd. Bieden is een sterk werkwoord: bood (meervoud boden). Er komt geen t of -de achter."
      },
      {
        "soort": "bijv",
        "zin": "Het ___ meel ging in een grote kom met eieren en melk.",
        "cue": "zeven",
        "goed": "gezeefde",
        "uitleg": "Het voltooid deelwoord is gezeefd: je hoort een f, maar zeven heeft een v, en die zit niet in 't kofschip. Voor \"het meel\" komt er een e achter: gezeefde."
      }
    ],
    [
      {
        "soort": "dd",
        "zin": "Vorig jaar ___ wij met de hele straat tot één uur 's nachts.",
        "cue": "feesten",
        "goed": "feestten",
        "uitleg": "Vorig jaar: verleden tijd. De stam feest eindigt op een t ('t kofschip), en wij is meervoud: feest + ten = feestten."
      },
      {
        "soort": "val",
        "zin": "Oma, ___ u het goed als ik vanavond tot na twaalven opblijf?",
        "cue": "vinden",
        "goed": "vindt",
        "uitleg": "Vanavond: tegenwoordige tijd. Bij u komt er altijd een t, ook als u achter het werkwoord staat: vind + t = vindt u."
      }
    ],
    [
      {
        "soort": "vt",
        "zin": "Afgelopen nacht ___ de hond van de buren urenlang door al het geknal.",
        "cue": "blaffen",
        "goed": "blafte",
        "uitleg": "Afgelopen nacht (dat is al voorbij): verleden tijd. De stam blaf eindigt op een f, die zit in 't kofschip, dus -te: blafte."
      },
      {
        "soort": "bijv",
        "zin": "Bij het ontbijt aten we de ___ oliebollen van gisteravond op.",
        "cue": "overblijven",
        "goed": "overgebleven",
        "uitleg": "Het voltooid deelwoord is overgebleven. Het eindigt al op -en, dus er komt geen e achter: de overgebleven oliebollen."
      }
    ],
    [
      {
        "soort": "val",
        "zin": "Heb jij de nieuwjaarskaart van tante Mia al ___?",
        "cue": "beantwoorden",
        "goed": "beantwoord",
        "uitleg": "Heb + voltooid deelwoord. Beantwoorden begint met be-, dus geen ge-. De stam beantwoord eindigt al op een d, dus er komt niets bij: beantwoord. Beantwoordt met dt is de persoonsvorm."
      },
      {
        "soort": "tt",
        "zin": "Morgen ___ de gemeente in onze wijk alle oude kerstbomen in.",
        "cue": "inzamelen",
        "goed": "zamelt",
        "uitleg": "Morgen: tegenwoordige tijd. Het onderwerp komt na het werkwoord: de gemeente, een zij. Stam zamel + t = zamelt."
      }
    ],
    [
      {
        "soort": "vd",
        "zin": "Mijn ouders hebben gisteren online nieuwe schaatsen voor me ___.",
        "cue": "bestellen",
        "goed": "besteld",
        "uitleg": "Hebben + voltooid deelwoord. Bestellen begint met be-, dus geen ge-. De stam bestel eindigt op een l, niet in 't kofschip, dus een d: besteld."
      },
      {
        "soort": "engels",
        "zin": "Gistermiddag ___ mijn broer urenlang over het lege schoolplein.",
        "cue": "skaten",
        "goed": "skatete",
        "uitleg": "Gistermiddag: verleden tijd. De stam is skate; je hoort aan het eind een t, die zit in 't kofschip, dus -te: skate + te = skatete."
      }
    ],
    [
      {
        "soort": "dd",
        "zin": "Vanochtend ___ niemand in de klas wat de juf in de kerstvakantie had gedaan.",
        "cue": "raden",
        "goed": "raadde",
        "uitleg": "\"Had gedaan\" en vanochtend (al voorbij): verleden tijd. De stam raad eindigt op een d, niet in 't kofschip: raad + de = raadde."
      },
      {
        "soort": "tt",
        "zin": "Het nieuwe rooster, dat sinds vanochtend op de deur van het lokaal hangt, ___ vanaf vandaag voor de hele groep.",
        "cue": "gelden",
        "goed": "geldt",
        "uitleg": "\"Hangt\": tegenwoordige tijd. Het onderwerp is het rooster, ver voor het werkwoord; dat werkt als hij. Stam geld + t = geldt."
      }
    ],
    [
      {
        "soort": "vt-sterk",
        "zin": "Gisteren ___ de twee groepen 8 van onze school op de ijsbaan om de wisselbeker.",
        "cue": "strijden",
        "goed": "streden",
        "uitleg": "Gisteren: verleden tijd. Strijden is een sterk werkwoord: streed. Het onderwerp (de twee groepen) is meervoud, dus + en: streden."
      },
      {
        "soort": "val",
        "zin": "Waarom ___ je toch altijd zo zenuwachtig als het over de toets gaat?",
        "cue": "worden",
        "goed": "word",
        "uitleg": "Tegenwoordige tijd. Hier is je gewoon jij, en die staat achter het werkwoord: dan geen t. Word je? (Vergelijk: wordt je broer?)"
      }
    ],
    [
      {
        "soort": "vd",
        "zin": "Het water in de sloot is in één nacht helemaal ___.",
        "cue": "bevriezen",
        "goed": "bevroren",
        "uitleg": "Is + voltooid deelwoord. Bevriezen is een sterk werkwoord en begint met be-: bevroren, zonder ge- en met -en."
      },
      {
        "soort": "tt",
        "zin": "Wie van jullie ___ de juf morgen met het klaarzetten van de oefentoets?",
        "cue": "helpen",
        "goed": "helpt",
        "uitleg": "Morgen: tegenwoordige tijd. Het onderwerp is wie (één persoon van jullie), dus een hij of zij: stam help + t = helpt."
      }
    ],
    [
      {
        "soort": "bijv",
        "zin": "Op het ___ fietspad kon ik gelukkig gewoon naar school fietsen.",
        "cue": "strooien",
        "goed": "gestrooide",
        "uitleg": "Het voltooid deelwoord is gestrooid (de stam strooi eindigt op een i, niet in 't kofschip, dus een d). Voor \"het fietspad\" komt er een e achter: gestrooide."
      },
      {
        "soort": "dd",
        "zin": "Gistermorgen ___ ik mijn kleine broertje aan, omdat mama vroeg naar haar werk moest.",
        "cue": "aankleden",
        "goed": "kleedde",
        "uitleg": "Gistermorgen en \"moest\": verleden tijd. De stam kleed eindigt op een d, niet in 't kofschip: kleed + de = kleedde."
      }
    ],
    [
      {
        "soort": "val",
        "zin": "Hoeveel geld ___ je vader morgen voor de nieuwe schaatsen van je broer, denk je?",
        "cue": "betalen",
        "goed": "betaalt",
        "uitleg": "Morgen: tegenwoordige tijd. Je vader is jouw vader, dus een hij (betaalt hij?): stam betaal + t = betaalt. Betaald met een d is het voltooid deelwoord."
      },
      {
        "soort": "vd",
        "zin": "Mijn zusje heeft bij het schaatsen haar enkel ___, dus ze moet een week rustig aan doen.",
        "cue": "verstuiken",
        "goed": "verstuikt",
        "uitleg": "Heeft + voltooid deelwoord. Verstuiken begint met ver-, dus geen ge-. De stam verstuik eindigt op een k ('t kofschip), dus een t: verstuikt."
      }
    ],
    [
      {
        "soort": "vt",
        "zin": "Vorige week ___ mijn oom met de trein door de sneeuw naar Zwitserland.",
        "cue": "reizen",
        "goed": "reisde",
        "uitleg": "Vorige week: verleden tijd. Je hoort een s (stam reis), maar het hele werkwoord heeft een z, en die zit niet in 't kofschip. Dus -de: reisde."
      },
      {
        "soort": "tt",
        "zin": "Elk jaar ___ de vijver achter onze school, waar 's zomers eenden zwemmen, als eerste dicht.",
        "cue": "dichtvriezen",
        "goed": "vriest",
        "uitleg": "Elk jaar: tegenwoordige tijd. Het onderwerp is de vijver, een hij. De stam van vriezen is vries (z wordt s), + t = vriest."
      }
    ],
    [
      {
        "soort": "val",
        "zin": "Buurman, ___ u straks even op mijn broertje, nu ik naar de ijsbaan ga?",
        "cue": "letten",
        "goed": "let",
        "uitleg": "Straks: tegenwoordige tijd. Bij u komt er altijd een t, maar de stam let eindigt al op een t. Twee t's schrijf je niet: let u."
      },
      {
        "soort": "dd",
        "zin": "Gisteren ___ de schaatsers op de vijver ons vrolijk toen we langs fietsten.",
        "cue": "groeten",
        "goed": "groetten",
        "uitleg": "Gisteren en \"fietsten\": verleden tijd. De schaatsers is meervoud. Stam groet eindigt op een t ('t kofschip): groet + ten = groetten."
      }
    ],
    [
      {
        "soort": "val",
        "zin": "Hoeveel sommen ___ je juf jullie deze week elke dag mee naar huis?",
        "cue": "meegeven",
        "goed": "geeft",
        "uitleg": "Deze week: tegenwoordige tijd. Je juf is jouw juf, dus een zij (geeft zij?). De stam van geven is geef (v wordt f), + t = geeft."
      },
      {
        "soort": "dd",
        "zin": "Gisteren ___ ik eindelijk mijn werkstuk over de Elfstedentocht af.",
        "cue": "afronden",
        "goed": "rondde",
        "uitleg": "Gisteren: verleden tijd. De stam rond eindigt op een d, niet in 't kofschip: rond + de = rondde."
      }
    ],
    [
      {
        "soort": "vd",
        "zin": "De juf heeft de oefentoets van gisteren al ___, en morgen krijgen we hem terug.",
        "cue": "beoordelen",
        "goed": "beoordeeld",
        "uitleg": "Heeft + voltooid deelwoord. Beoordelen begint met be-, dus geen ge-. De stam beoordeel eindigt op een l, niet in 't kofschip, dus een d: beoordeeld."
      },
      {
        "soort": "tt",
        "zin": "De lijst met moeilijke woorden die naast het bord hangt, ___ elke week een beetje langer.",
        "cue": "groeien",
        "goed": "groeit",
        "uitleg": "\"Hangt\" en elke week: tegenwoordige tijd. Het onderwerp is de lijst (niet de woorden!), een hij: stam groei + t = groeit."
      }
    ],
    [
      {
        "soort": "vt-sterk",
        "zin": "Bij de oefentoets van gisteren ___ ik precies veertig minuten over het taalgedeelte.",
        "cue": "doen",
        "goed": "deed",
        "uitleg": "Gisteren: verleden tijd. Doen is een sterk werkwoord: deed (meervoud deden). Er komt geen t achter."
      },
      {
        "soort": "val",
        "zin": "Als je te snel leest, ___ je soms precies het verkeerde antwoord.",
        "cue": "omcirkelen",
        "goed": "omcirkel",
        "uitleg": "\"Leest\": tegenwoordige tijd. Let op: na \"Als je te snel leest,\" komt eerst het werkwoord en dan pas je. Je (= jij) staat dus áchter het werkwoord, en dan geen t: omcirkel je."
      }
    ],
    [
      {
        "soort": "dd",
        "zin": "Vorig jaar ___ deze schaatsen in de winkel nog bijna twee keer zo veel.",
        "cue": "kosten",
        "goed": "kostten",
        "uitleg": "Vorig jaar: verleden tijd. Deze schaatsen is meervoud. Stam kost eindigt op een t ('t kofschip): kost + ten = kostten."
      },
      {
        "soort": "vd",
        "zin": "Ik heb mijn pennen en potloden voor de toets al netjes ___.",
        "cue": "klaarleggen",
        "goed": "klaargelegd",
        "uitleg": "Heb + voltooid deelwoord. Ge- komt tussen klaar en leg. De stam leg eindigt op een g, niet in 't kofschip, dus een d: klaargelegd."
      }
    ],
    [
      {
        "soort": "tt",
        "zin": "Het lijstje met lastige werkwoorden dat op mijn kamerdeur hangt, ___ ik elke avond nog één keer.",
        "cue": "bekijken",
        "goed": "bekijk",
        "uitleg": "\"Hangt\" en elke avond: tegenwoordige tijd. Het onderwerp is niet het lijstje, maar ik, en dat staat achter het werkwoord. Bij ik alleen de stam: bekijk."
      },
      {
        "soort": "val",
        "zin": "Gisteren heb ik alle lastige zinnen nog één keer hardop ___.",
        "cue": "herhalen",
        "goed": "herhaald",
        "uitleg": "Heb + voltooid deelwoord. Herhalen begint met her-, dus geen ge-. De stam herhaal eindigt op een l, niet in 't kofschip, dus een d: herhaald. Herhaalt met een t is de persoonsvorm."
      }
    ]
  ],
  woorden: [
    [
      {
        "soort": "leenwoord",
        "zin": "Na de kerstviering staat er een groot ___ met hapjes in de aula.",
        "goed": "buffet",
        "fout": [
          "buffee",
          "bufet"
        ],
        "uitleg": "Buffet is een Frans woord. Aan het eind hoor je fee, maar je schrijft -et. Na de korte u komt een dubbele f."
      },
      {
        "soort": "tussen-n",
        "zin": "Op het plein stond een kraam met warme ___ en poffertjes.",
        "goed": "pannenkoeken",
        "fout": [
          "pannekoeken",
          "panenkoeken"
        ],
        "uitleg": "Het meervoud van pan is pannen, alleen met -en. Dan schrijf je de n ook in de samenstelling: pannenkoeken."
      }
    ],
    [
      {
        "soort": "klankgroepen",
        "zin": "Op de ___ in de keuken streept mijn moeder elke dag af tot de kerstvakantie.",
        "goed": "kalender",
        "fout": [
          "kallender",
          "kaalender"
        ],
        "uitleg": "Hak het in stukjes: ka-len-der. De a staat aan het eind van een klankgroep en klinkt lang, dus één a en geen dubbele l."
      },
      {
        "soort": "c-k-s",
        "zin": "In ___ worden de dagen steeds korter en is het om half vijf al donker.",
        "goed": "december",
        "fout": [
          "desember",
          "dessember"
        ],
        "uitleg": "December komt uit het Latijn. De s-klank schrijf je hier met een c, net als in centrum en cent. Een maand krijgt geen hoofdletter."
      }
    ],
    [
      {
        "soort": "ei-ij",
        "zin": "Door de ___ was de stoep spiegelglad, dus we liepen heel voorzichtig naar school.",
        "goed": "ijzel",
        "fout": [
          "eizel",
          "ijsel"
        ],
        "uitleg": "IJzel schrijf je met de lange ij, net als ijs. Dat moet je onthouden. In het midden hoor je een z, en die schrijf je ook."
      },
      {
        "soort": "leenwoord",
        "zin": "Voor ons werkstuk houden we een ___ over wat kinderen met kerst het liefst eten.",
        "goed": "enquête",
        "fout": [
          "enquete",
          "enkête"
        ],
        "uitleg": "Enquête is een Frans woord. De k-klank schrijf je als qu, en op de ê staat een dakje. Onthoud het woordbeeld."
      }
    ],
    [
      {
        "soort": "-tie",
        "zin": "Vanmiddag hebben we de laatste ___ voor de kerstmusical.",
        "goed": "repetitie",
        "fout": [
          "repetisie",
          "reppetitie"
        ],
        "uitleg": "Je hoort tsie of sie, maar je schrijft -tie. In re-pe-ti-tie staat de e aan het eind van een klankgroep, dus geen dubbele p."
      },
      {
        "soort": "au-ou",
        "zin": "Door de dichte mist konden we de overkant van de straat ___ zien.",
        "goed": "nauwelijks",
        "fout": [
          "nouwelijks",
          "nauwelluks"
        ],
        "uitleg": "Nauwelijks schrijf je met auw, net als nauw. Aan het eind hoor je luks, maar je schrijft -lijks."
      }
    ],
    [
      {
        "soort": "hoofdletter",
        "zin": "Op de kerstmarkt in Keulen kwamen mensen uit allemaal verschillende ___ landen.",
        "goed": "Europese",
        "fout": [
          "europese",
          "Europeese"
        ],
        "uitleg": "Europees komt van Europa, een naam. Een woord dat van een naam is afgeleid, krijgt ook een hoofdletter. Eu-ro-pe-se: de e staat aan het eind, dus één e."
      },
      {
        "soort": "tussen-n",
        "zin": "Onder de kerstboom in de klas lagen al heel wat ___.",
        "goed": "dennennaalden",
        "fout": [
          "dennenaalden",
          "denennaalden"
        ],
        "uitleg": "Den + naalden. Het meervoud van den is dennen, alleen met -en, dus je schrijft de n: dennen + naalden. Daardoor staan er twee keer nn in het woord."
      }
    ],
    [
      {
        "soort": "weetwoord",
        "zin": "Het was ___ koud op de ijsbaan, maar wel heel gezellig.",
        "goed": "hartstikke",
        "fout": [
          "hartsikke",
          "hardstikke"
        ],
        "uitleg": "Hartstikke moet je weten: hart + s + tikke. Je hoort de t na de s bijna niet, maar je schrijft hem wel."
      },
      {
        "soort": "bijvoeglijk",
        "zin": "Voor het kerstdiner koopt mijn zus een donkerrode ___ jurk.",
        "goed": "fluwelen",
        "fout": [
          "fluweelen",
          "fluwele"
        ],
        "uitleg": "Een jurk van fluweel is een fluwelen jurk: gemaakt van iets, dus -en. Flu-we-len: de e staat aan het eind van een klankgroep, dus één e."
      }
    ],
    [
      {
        "soort": "verkleinwoord",
        "zin": "Op mijn bureau zet ik een klein ___ met lichtjes.",
        "goed": "kerstboompje",
        "fout": [
          "kerstboomtje",
          "kerstboomje"
        ],
        "uitleg": "Eindigt een woord op een m na een lange klank, dan wordt het verkleinwoord -pje: boom → boompje, dus kerstboompje."
      },
      {
        "soort": "g-ch",
        "zin": "Na een nacht met ___ zaten er ijsbloemen op het raam.",
        "goed": "nachtvorst",
        "fout": [
          "nagtvorst",
          "nachtforst"
        ],
        "uitleg": "Voor een t schrijf je ch: nacht. Vorst schrijf je met een v, net als vriezen."
      }
    ],
    [
      {
        "soort": "klankgroepen",
        "zin": "Aan de dakgoot van de school hingen lange ___.",
        "goed": "ijspegels",
        "fout": [
          "ijspeggels",
          "ijspeegels"
        ],
        "uitleg": "Hak het in stukjes: ijs-pe-gels. De e van pe staat aan het eind van een klankgroep en klinkt lang, dus één e en één g."
      },
      {
        "soort": "tussen-s",
        "zin": "Bij de zaalvoetbalwedstrijd floot de ___ voor een strafschop.",
        "goed": "scheidsrechter",
        "fout": [
          "scheidrechter",
          "scheitsrechter"
        ],
        "uitleg": "Zeg het rustig: scheids-rech-ter. Je hoort een s tussen scheid en rechter, dus die schrijf je ook. Scheid blijft met een d, net als scheiden."
      }
    ],
    [
      {
        "soort": "-tie",
        "zin": "Wij maken in de klas de ___ voor het kerstdiner: sterren, slingers en lampjes.",
        "goed": "decoratie",
        "fout": [
          "decorasie",
          "dekoratie"
        ],
        "uitleg": "Je hoort sie, maar je schrijft -tie. Decoratie is een leenwoord en houdt zijn c, net als decor."
      },
      {
        "soort": "koppelteken",
        "zin": "Tijdens het knutselen draaide de juf een ___ met oude kerstliedjes.",
        "goed": "kerst-cd",
        "fout": [
          "kerstcd",
          "kerst cd"
        ],
        "uitleg": "Cd is een afkorting met kleine letters. In een samenstelling zet je dan een koppelteken, net als bij cd-speler: kerst-cd."
      }
    ],
    [
      {
        "soort": "apostrof",
        "zin": "___ kerstkaart was de mooiste van de klas, met een echte glitterster.",
        "goed": "Lucas'",
        "fout": [
          "Lucas's",
          "Lucass"
        ],
        "uitleg": "Van wie is de kaart? Van Lucas. Eindigt een naam op een s-klank, dan zet je alleen een apostrof erachter: Lucas'. Een extra s schrijf je niet."
      },
      {
        "soort": "leenwoord",
        "zin": "De ___ buiten wees vanochtend min vijf graden aan.",
        "goed": "thermometer",
        "fout": [
          "termometer",
          "thermomether"
        ],
        "uitleg": "Thermometer komt uit het Grieks. De t-klank aan het begin schrijf je als th, net als in thee. In meter staat gewoon een t."
      }
    ],
    [
      {
        "soort": "-ig-lijk-isch",
        "zin": "Het kerstdiner op school was ___ lekker.",
        "goed": "ongelooflijk",
        "fout": [
          "ongeloofelijk",
          "ongelooflek"
        ],
        "uitleg": "On-ge-loof-lijk: geloof + -lijk. Er komt geen extra e tussen. Aan het eind hoor je luk, maar je schrijft -lijk."
      },
      {
        "soort": "meervoud",
        "zin": "In de kerstvakantie wil ik elke dag tien ___ lezen.",
        "goed": "pagina's",
        "fout": [
          "paginas",
          "paginaas"
        ],
        "uitleg": "Pagina eindigt op een a. Met alleen een s zou je paginas lezen met een korte a. Daarom zet je er een apostrof tussen: pagina's."
      }
    ],
    [
      {
        "soort": "weetwoord",
        "zin": "De juf bedankte alle ouders ___ voor hun hulp bij het kerstdiner.",
        "goed": "hartelijk",
        "fout": [
          "hartlijk",
          "hartelluk"
        ],
        "uitleg": "Hartelijk moet je weten: har-te-lijk, met een e in het midden die je bijna niet hoort. Aan het eind schrijf je -lijk."
      },
      {
        "soort": "ei-ij",
        "zin": "De kerstmarkt op school werd geregeld door een ___ uit de ouderraad.",
        "goed": "vrijwilliger",
        "fout": [
          "vreiwilliger",
          "vrijwiliger"
        ],
        "uitleg": "Vrij schrijf je met de lange ij. In wil-li-ger komt na de korte i een dubbele l, net als in willen."
      }
    ],
    [
      {
        "soort": "g-ch",
        "zin": "Volgend schooljaar zit ik in de ___, maar eerst lekker kerstvakantie!",
        "goed": "brugklas",
        "fout": [
          "bruchklas",
          "bruggklas"
        ],
        "uitleg": "Maak het eerste deel langer: brug → bruggen. Dan hoor je een g, dus brugklas. Er staat maar één g."
      },
      {
        "soort": "au-ou",
        "zin": "Opa vindt een ___ spelletje sjoelen nog altijd het leukste van de vakantie.",
        "goed": "ouderwets",
        "fout": [
          "auderwets",
          "ouwderwets"
        ],
        "uitleg": "Ouderwets komt van oud: ou, net als koud en hout. Er komt geen w in."
      }
    ],
    [
      {
        "soort": "tussen-n",
        "zin": "Voor de logeerpartij met kerst legt mama schoon ___ klaar.",
        "goed": "beddengoed",
        "fout": [
          "beddegoed",
          "bedengoed"
        ],
        "uitleg": "Het meervoud van bed is bedden, alleen met -en. Dan schrijf je de n ook in de samenstelling: beddengoed."
      },
      {
        "soort": "hoofdletter",
        "zin": "Mijn broer kijkt het liefst ___ films zonder ondertiteling.",
        "goed": "Engelstalige",
        "fout": [
          "engelstalige",
          "Engelstaalige"
        ],
        "uitleg": "Engels is een taal, en talen krijgen een hoofdletter. Ook een woord dat ermee begint, krijgt er een: Engelstalig. Ta-li-ge: één a."
      }
    ],
    [
      {
        "soort": "verkleinwoord",
        "zin": "Mijn neefje van drie zat in een klein rood ___, en papa trok hem door de sneeuw.",
        "goed": "sleetje",
        "fout": [
          "slee'tje",
          "sleejtje"
        ],
        "uitleg": "Slee eindigt op een lange ee, dus het verkleinwoord is -tje: sleetje. Er komt geen apostrof in."
      },
      {
        "soort": "c-k-s",
        "zin": "Onze Franse buurvrouw spreekt Nederlands met een grappig ___.",
        "goed": "accent",
        "fout": [
          "aksent",
          "accsent"
        ],
        "uitleg": "Accent is een leenwoord. Je hoort ks, maar je schrijft cc: de eerste c klinkt als k, de tweede als s."
      }
    ],
    [
      {
        "soort": "trema",
        "zin": "Voor de kersttaart zetten we eerst alle ___ op het aanrecht.",
        "goed": "ingrediënten",
        "fout": [
          "ingredienten",
          "ingrediëntten"
        ],
        "uitleg": "In-gre-di-en-ten: na de i begint een nieuwe klankgroep met een e. Zonder trema lees je ie, dus zet je een trema op de e: ingrediënten."
      },
      {
        "soort": "bijvoeglijk",
        "zin": "Met kerst zet oma haar mooie ___ glazen op tafel.",
        "goed": "kristallen",
        "fout": [
          "kristalen",
          "kristalle"
        ],
        "uitleg": "Glazen van kristal zijn kristallen glazen: gemaakt van iets, dus -en. Kris-tal-len: na de korte a komt een dubbele l."
      }
    ],
    [
      {
        "soort": "dubbel",
        "zin": "Morgen gaat mijn zus met oma naar het ___ De Notenkraker.",
        "goed": "ballet",
        "fout": [
          "balet",
          "ballett"
        ],
        "uitleg": "Bal-let: na de korte a komt een dubbele l. Aan het eind staat maar één t."
      },
      {
        "soort": "apostrof",
        "zin": "Bij opa en oma eten we ___ altijd pannenkoeken.",
        "goed": "'s zondags",
        "fout": [
          "s'zondags",
          "'s Zondags"
        ],
        "uitleg": "De apostrof staat vóór de s, op de plek van weggelaten letters. Daarna een spatie, en zondag krijgt geen hoofdletter: 's zondags."
      }
    ],
    [
      {
        "soort": "hoofdletter",
        "zin": "Op ___ gaan we na het eten met het hele gezin naar de kerstnachtdienst.",
        "goed": "kerstavond",
        "fout": [
          "Kerstavond",
          "kerst-avond"
        ],
        "uitleg": "Alleen Kerstmis krijgt een hoofdletter. Kerstavond, kerstdag en kerstboom schrijf je met een kleine letter, aan elkaar."
      },
      {
        "soort": "leenwoord",
        "zin": "Vanavond eten we ___ met gesmolten kaas en stokbrood.",
        "goed": "fondue",
        "fout": [
          "fondu",
          "fonduu"
        ],
        "uitleg": "Fondue is een Frans woord. De uu-klank aan het eind schrijf je als ue. Onthoud het woordbeeld."
      }
    ],
    [
      {
        "soort": "tussen-n",
        "zin": "Op eerste kerstdag haalde onze kat ___ uit: de kerstballen lagen over de vloer.",
        "goed": "kattenkwaad",
        "fout": [
          "kattekwaad",
          "katenkwaad"
        ],
        "uitleg": "Het meervoud van kat is katten, alleen met -en. Dan schrijf je de n ook in de samenstelling: kattenkwaad."
      },
      {
        "soort": "-ig-lijk-isch",
        "zin": "Mijn broertje kreeg een ___ drumstel, en nu is het nergens meer stil.",
        "goed": "elektronisch",
        "fout": [
          "elektronies",
          "elektronich"
        ],
        "uitleg": "Je hoort ies aan het eind, maar je schrijft -isch, net als bij logisch. Elektronisch schrijf je met k, net als elektrisch."
      }
    ],
    [
      {
        "soort": "au-ou",
        "zin": "Toen oma haar cadeautje openmaakte, gingen haar ___ omhoog van verbazing.",
        "goed": "wenkbrauwen",
        "fout": [
          "wenkbrouwen",
          "wenkbrauwwen"
        ],
        "uitleg": "Wenkbrauw schrijf je met auw, net als blauw. Dat moet je onthouden. Er komt maar één w."
      },
      {
        "soort": "g-ch",
        "zin": "Bij de ___ aan nog een hele week vakantie werd ik meteen vrolijk.",
        "goed": "gedachte",
        "fout": [
          "gedagte",
          "gedachtte"
        ],
        "uitleg": "Voor een t schrijf je ch: gedachte, net als denken → dacht. Er staat maar één t."
      }
    ],
    [
      {
        "soort": "klankgroepen",
        "zin": "Bij het ontbijt strooit mijn broertje veel te veel ___ op zijn brood.",
        "goed": "hagelslag",
        "fout": [
          "haggelslag",
          "haagelslag"
        ],
        "uitleg": "Hak het in stukjes: ha-gel-slag. De a van ha staat aan het eind van een klankgroep en klinkt lang, dus één a en één g."
      },
      {
        "soort": "koppelteken",
        "zin": "Mijn tante woont in Leiden, in de provincie ___.",
        "goed": "Zuid-Holland",
        "fout": [
          "Zuid Holland",
          "Zuidholland"
        ],
        "uitleg": "Windrichting + naam: daar zet je een koppelteken tussen, en allebei de delen krijgen een hoofdletter."
      }
    ],
    [
      {
        "soort": "meervoud",
        "zin": "Mijn neef gaat op wintersport en huurt daar ___ en skischoenen.",
        "goed": "ski's",
        "fout": [
          "skis",
          "skies"
        ],
        "uitleg": "Ski eindigt op een i. Met alleen een s zou je skis lezen, en dat klinkt anders. Daarom zet je er een apostrof tussen: ski's."
      },
      {
        "soort": "apostrof",
        "zin": "Mijn opa stuurt nog altijd een ___ in plaats van een appje.",
        "goed": "sms'je",
        "fout": [
          "smsje",
          "sms-je"
        ],
        "uitleg": "Sms is een afkorting. Komt er een verkleining achter, dan zet je een apostrof tussen: sms'je."
      }
    ],
    [
      {
        "soort": "verkleinwoord",
        "zin": "Mag ik nog één klein ___ met poedersuiker?",
        "goed": "oliebolletje",
        "fout": [
          "olieboltje",
          "oliebolltje"
        ],
        "uitleg": "Bol heeft een korte o. Dan wordt het verkleinwoord -etje, en de l wordt dubbel: bol → bolletje, dus oliebolletje."
      },
      {
        "soort": "trema",
        "zin": "Cola is 's avonds geen goed idee, want er zit ___ in.",
        "goed": "cafeïne",
        "fout": [
          "cafeine",
          "caffeïne"
        ],
        "uitleg": "Ca-fe-ï-ne: na de e begint een nieuwe klankgroep met een i. Zonder trema lees je ei, dus zet je een trema op de i."
      }
    ],
    [
      {
        "soort": "tussen-s",
        "zin": "Papa zet een ___ op voordat hij het vuurwerk aansteekt.",
        "goed": "veiligheidsbril",
        "fout": [
          "veiligheidbril",
          "veiligheitsbril"
        ],
        "uitleg": "Zeg het rustig: vei-lig-heids-bril. Je hoort een s tussen veiligheid en bril, dus die schrijf je. Veiligheid blijft met een d."
      },
      {
        "soort": "dubbel",
        "zin": "De hond van de buren werd helemaal ___ van al het geknal.",
        "goed": "agressief",
        "fout": [
          "aggressief",
          "agresief"
        ],
        "uitleg": "Let op: a-gres-sief heeft één g maar wel een dubbele s. Na de korte e van gres komt ss. Onthoud dit woordbeeld goed."
      }
    ],
    [
      {
        "soort": "meervoud",
        "zin": "Vuurwerk afsteken heeft veel ___, dus wij kijken liever naar de show op het plein.",
        "goed": "risico's",
        "fout": [
          "risicos",
          "risiko's"
        ],
        "uitleg": "Risico eindigt op een lange o, dus het meervoud krijgt 's. Risico houdt zijn c: risico's."
      },
      {
        "soort": "ei-ij",
        "zin": "Mijn ___ broertje wilde koste wat kost tot twaalf uur opblijven.",
        "goed": "eigenwijze",
        "fout": [
          "ijgenwijze",
          "eigenweize"
        ],
        "uitleg": "Eigen schrijf je met de korte ei, wijs met de lange ij. Dat moet je onthouden: eigenwijs, eigenwijze."
      }
    ],
    [
      {
        "soort": "tussen-s",
        "zin": "Mijn ___ voor iedereen: een gezond en gelukkig jaar!",
        "goed": "nieuwjaarswens",
        "fout": [
          "nieuwjaarwens",
          "nieuwsjaarswens"
        ],
        "uitleg": "Zeg het rustig: nieuw-jaars-wens. Je hoort een s tussen nieuwjaar en wens, dus die schrijf je. Na nieuw komt geen s."
      },
      {
        "soort": "-ig-lijk-isch",
        "zin": "Mijn goede voornemens zijn dit jaar heel ___: elke dag tien minuten oefenen.",
        "goed": "realistisch",
        "fout": [
          "realisties",
          "realistiesch"
        ],
        "uitleg": "Je hoort ies aan het eind, maar je schrijft -isch: realistisch, net als logisch en praktisch."
      }
    ],
    [
      {
        "soort": "klankgroepen",
        "zin": "Wie ___ een beetje oefent, hoeft voor de toets niet in paniek te raken.",
        "goed": "regelmatig",
        "fout": [
          "reggelmatig",
          "regelmattig"
        ],
        "uitleg": "Hak het in stukjes: re-gel-ma-tig. De e van re en de a van ma staan aan het eind van een klankgroep en klinken lang, dus geen dubbele medeklinker."
      },
      {
        "soort": "koppelteken",
        "zin": "In ___ is het nu zomer, en daar vieren ze kerst op het strand.",
        "goed": "Nieuw-Zeeland",
        "fout": [
          "Nieuw Zeeland",
          "Nieuwzeeland"
        ],
        "uitleg": "Bij een aardrijkskundige naam die uit twee delen bestaat, zet je een koppelteken, net als bij Groot-Brittannië. Beide delen krijgen een hoofdletter."
      }
    ],
    [
      {
        "soort": "bijvoeglijk",
        "zin": "Ik pak mijn schooltas in en stop mijn nieuwe ___ etui erin.",
        "goed": "vilten",
        "fout": [
          "vilte",
          "viltten"
        ],
        "uitleg": "Een etui van vilt is een vilten etui: gemaakt van iets, dus -en. Je zet gewoon -en achter vilt."
      },
      {
        "soort": "leenwoord",
        "zin": "Het ___ in de sporthal was het leukste van de hele vakantie.",
        "goed": "toernooi",
        "fout": [
          "tournooi",
          "toernooij"
        ],
        "uitleg": "Toernooi komt uit het Frans, maar wordt op zijn Nederlands geschreven: oe en aan het eind ooi, net als mooi."
      }
    ],
    [
      {
        "soort": "ei-ij",
        "zin": "Vandaag begint de laatste ___ op de IEP-toets.",
        "goed": "voorbereiding",
        "fout": [
          "voorbereijding",
          "voorberijding"
        ],
        "uitleg": "Voorbereiding komt van bereiden, en dat schrijf je met de korte ei. Maak je het korter: bereid."
      },
      {
        "soort": "weetwoord",
        "zin": "Na twee weken vakantie zat ik ___ toch weer graag in de klas.",
        "goed": "uiteindelijk",
        "fout": [
          "uitteindelijk",
          "uiteindelluk"
        ],
        "uitleg": "Uiteindelijk is uiteinde + -lijk. Er komt maar één t, en aan het eind schrijf je -lijk, al hoor je luk."
      }
    ],
    [
      {
        "soort": "g-ch",
        "zin": "Door de dikke laag sneeuw waren de lijnen op het schoolplein niet meer ___.",
        "goed": "zichtbaar",
        "fout": [
          "zigtbaar",
          "zichbaar"
        ],
        "uitleg": "Voor een t schrijf je ch: zicht, net als licht. Daarna komt -baar."
      },
      {
        "soort": "-tie",
        "zin": "Bij het verdrietige einde van het boek liet de juf veel ___ zien.",
        "goed": "emotie",
        "fout": [
          "emosie",
          "emotsie"
        ],
        "uitleg": "Je hoort sie of tsie, maar je schrijft -tie: emotie, net als vakantie."
      }
    ],
    [
      {
        "soort": "hoofdletter",
        "zin": "Op ___ gaan in sommige dorpen kinderen met een ster langs de deuren.",
        "goed": "Driekoningen",
        "fout": [
          "driekoningen",
          "Drie Koningen"
        ],
        "uitleg": "Driekoningen is een feestdag, en feestdagen krijgen een hoofdletter. Het is één woord, aan elkaar geschreven."
      },
      {
        "soort": "trema",
        "zin": "De kinderen trokken hun ___ de besneeuwde heuvel op.",
        "goed": "sleeën",
        "fout": [
          "sleeen",
          "sleën"
        ],
        "uitleg": "Slee + en: slee-en. Zonder trema zie je niet waar de nieuwe klankgroep begint. Daarom zet je een trema op de e die de nieuwe klankgroep begint: sleeën."
      }
    ],
    [
      {
        "soort": "dubbel",
        "zin": "De ___ van de juf helpt ons vandaag bij de rekenopdrachten.",
        "goed": "assistent",
        "fout": [
          "asistent",
          "assisstent"
        ],
        "uitleg": "As-sis-tent: na de korte a komt een dubbele s. Daarna volgt nog één s: sis-tent."
      },
      {
        "soort": "tussen-n",
        "zin": "Op een boomstronk in het besneeuwde bos stond nog één witte ___.",
        "goed": "paddenstoel",
        "fout": [
          "paddestoel",
          "padenstoel"
        ],
        "uitleg": "Het meervoud van pad (het dier) is padden, alleen met -en. Daarom schrijf je de n: paddenstoel."
      }
    ],
    [
      {
        "soort": "tussen-s",
        "zin": "Aan zijn ___ kon ik zien dat hij de som niet begreep.",
        "goed": "gezichtsuitdrukking",
        "fout": [
          "gezichtuitdrukking",
          "gezigtsuitdrukking"
        ],
        "uitleg": "Zeg het rustig: ge-zichts-uit-druk-king. Je hoort een s tussen gezicht en uitdrukking, dus die schrijf je. Voor de t: ch."
      },
      {
        "soort": "leenwoord",
        "zin": "Mama haalde bij de ___ een drankje tegen mijn hoest.",
        "goed": "apotheek",
        "fout": [
          "apoteek",
          "apotheke"
        ],
        "uitleg": "Apotheek komt uit het Grieks en houdt zijn th, net als bibliotheek. Onthoud het woordbeeld."
      }
    ],
    [
      {
        "soort": "apostrof",
        "zin": "Mijn nicht woont in ___, maar iedereen noemt het gewoon Den Bosch.",
        "goed": "'s-Hertogenbosch",
        "fout": [
          "'s Hertogenbosch",
          "s'-Hertogenbosch"
        ],
        "uitleg": "De apostrof staat vóór de s, op de plek van weggelaten letters (des). In deze plaatsnaam komt er een koppelteken achter: 's-Hertogenbosch."
      },
      {
        "soort": "-ig-lijk-isch",
        "zin": "Lees elke vraag ___, dan maak je minder slordige fouten.",
        "goed": "zorgvuldig",
        "fout": [
          "zorgvuldich",
          "zorchvuldig"
        ],
        "uitleg": "Aan het eind hoor je ug of ich, maar je schrijft -ig. Zorg schrijf je met een g: zorgen."
      }
    ],
    [
      {
        "soort": "verkleinwoord",
        "zin": "Omdat het zo glad was, namen opa en oma een ___ naar huis.",
        "goed": "taxietje",
        "fout": [
          "taxi'tje",
          "taxitje"
        ],
        "uitleg": "Taxi eindigt op een i. Bij een verkleinwoord komt er een e bij, zodat je de i goed leest: taxietje. Geen apostrof, zoals bij taxi's."
      },
      {
        "soort": "au-ou",
        "zin": "Mijn vader zegt dat het ___ is dat je bang moet zijn voor de toets.",
        "goed": "flauwekul",
        "fout": [
          "flouwekul",
          "flauwekull"
        ],
        "uitleg": "Flauwekul begint met flauw, en dat schrijf je met auw, net als blauw. Aan het eind staat één l."
      }
    ],
    [
      {
        "soort": "trema",
        "zin": "Alle ouders zijn per brief ___ over de toets van volgende week.",
        "goed": "geïnformeerd",
        "fout": [
          "geinformeerd",
          "geïnformeert"
        ],
        "uitleg": "Ge-in-for-meerd: na ge begint een nieuwe klankgroep met een i. Zonder trema lees je ei, dus een trema op de i. Aan het eind een d: de geïnformeerde ouders."
      },
      {
        "soort": "c-k-s",
        "zin": "In het museum leerden we veel over de ___ van de oude Romeinen.",
        "goed": "cultuur",
        "fout": [
          "kultuur",
          "culltuur"
        ],
        "uitleg": "Cultuur is een leenwoord en houdt zijn c, ook al klinkt die als k. Daarna staat er maar één l."
      }
    ],
    [
      {
        "soort": "dubbel",
        "zin": "Bij het groepswerk ging de ___ niet zo goed: iedereen praatte door elkaar.",
        "goed": "communicatie",
        "fout": [
          "comunicatie",
          "communikatie"
        ],
        "uitleg": "Com-mu-ni-ca-tie: na de korte o komt een dubbele m. Het is een leenwoord, dus de k-klank blijft een c."
      },
      {
        "soort": "hoofdletter",
        "zin": "Onze nieuwe meester is een echte ___ en vertelt graag over de Erasmusbrug.",
        "goed": "Rotterdammer",
        "fout": [
          "rotterdammer",
          "Rotterdamer"
        ],
        "uitleg": "Iemand uit Rotterdam is een Rotterdammer. Een woord voor inwoners van een plaats krijgt een hoofdletter. Na de korte a komt een dubbele m."
      }
    ],
    [
      {
        "soort": "weetwoord",
        "zin": "In de toets komen ___ soorten vragen voor, dus oefen ze allemaal.",
        "goed": "allerlei",
        "fout": [
          "allerlij",
          "alderlei"
        ],
        "uitleg": "Allerlei moet je weten: aller + lei, met de korte ei aan het eind. Het is één woord."
      },
      {
        "soort": "bijvoeglijk",
        "zin": "In het museum stond een kast vol ___ soldaatjes.",
        "goed": "tinnen",
        "fout": [
          "tinne",
          "tinen"
        ],
        "uitleg": "Soldaatjes van tin zijn tinnen soldaatjes: gemaakt van iets, dus -en. Na de korte i komt een dubbele n."
      }
    ],
    [
      {
        "soort": "c-k-s",
        "zin": "Bij de ___ op de ijsbaan kregen de winnaars van de schoolschaatswedstrijd een medaille.",
        "goed": "ceremonie",
        "fout": [
          "seremonie",
          "ceremonnie"
        ],
        "uitleg": "Ceremonie is een leenwoord. De s-klank aan het begin schrijf je met een c, net als in centrum. Ce-re-mo-nie: geen dubbele n."
      },
      {
        "soort": "koppelteken",
        "zin": "Na de toets geeft mijn zus een ___ op de muziekschool.",
        "goed": "piano-uitvoering",
        "fout": [
          "pianouitvoering",
          "piano uitvoering"
        ],
        "uitleg": "Zonder koppelteken zou je ou lezen. Twee klinkers die je verkeerd samen zou lezen: dan een koppelteken, net als bij auto-ongeluk."
      }
    ],
    [
      {
        "soort": "-tie",
        "zin": "Na de toets gaan we als beloning op ___ naar het Rijksmuseum.",
        "goed": "excursie",
        "fout": [
          "excurtie",
          "exkursie"
        ],
        "uitleg": "Je hoort sie, en hier schrijf je ook -sie: excursie is een uitzondering, net als televisie en discussie. Onthoud het woordbeeld. Het begin schrijf je met ex-."
      },
      {
        "soort": "meervoud",
        "zin": "Alle ___ van groep 8 wensten ons vanochtend heel veel succes.",
        "goed": "leraressen",
        "fout": [
          "leraresen",
          "lerarissen"
        ],
        "uitleg": "Lerares heeft een korte e aan het eind. In het meervoud komt -en erachter, en dan wordt de s dubbel: le-ra-res-sen."
      }
    ]
  ],
  niveaus: {
    werkwoorden: [[{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26},{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26}],[{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26},{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24}],[{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26},{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26}],[{"domein":"taalverzorging","sub":"ww_engels","niveau":"3F","descriptor":"/ie/ geschreven als -y-., leenwoorden (team, jam, tram).","pagina":25,"twijfel":true},{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true},{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24}],[{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26},{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26},{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_zwak","niveau":"1F","descriptor":"Werkwoordspelling, waarvan een deel zuiver morfologisch is, zoals tegenwoordige tijd meervoud","pagina":26},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26},{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true}],[{"domein":"taalverzorging","sub":"ww_engels","niveau":"3F","descriptor":"/ie/ geschreven als -y-., leenwoorden (team, jam, tram).","pagina":25,"twijfel":true},{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26},{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_zwak","niveau":"1F","descriptor":"Werkwoordspelling, waarvan een deel zuiver morfologisch is, zoals tegenwoordige tijd meervoud","pagina":26},{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24}],[{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26},{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true}],[{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26},{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true},{"domein":"taalverzorging","sub":"ww_engels","niveau":"3F","descriptor":"/ie/ geschreven als -y-., leenwoorden (team, jam, tram).","pagina":25,"twijfel":true}],[{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26},{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26},{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24}],[{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true},{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24}],[{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_zwak","niveau":"1F","descriptor":"Werkwoordspelling, waarvan een deel zuiver morfologisch is, zoals tegenwoordige tijd meervoud","pagina":26},{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24}],[{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26},{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26},{"domein":"taalverzorging","sub":"ww_engels","niveau":"3F","descriptor":"/ie/ geschreven als -y-., leenwoorden (team, jam, tram).","pagina":25,"twijfel":true}],[{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26},{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26},{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd_bijv","niveau":"1F","descriptor":"16.3. op –d of –t, gebruikt als bijvoeglijk naamwoord: geparkeerde, geraakte, beschutte,","pagina":24},{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26}],[{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26},{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_zwak","niveau":"1F","descriptor":"Werkwoordspelling, waarvan een deel zuiver morfologisch is, zoals tegenwoordige tijd meervoud","pagina":26},{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26}],[{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26},{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26}],[{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26},{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26},{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_sterk","niveau":"2F","descriptor":"14.3. verleden tijd van sterke werkwoorden met stam op –d of –t","pagina":24,"twijfel":true},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_vt_dt","niveau":"2F","descriptor":"c) vt. (klankvaste of zwakke) wwoorden met stam op –d of –t","pagina":26},{"domein":"taalverzorging","sub":"ww_vd","niveau":"1F","descriptor":"werkwoord, tijd van het werkwoord, getal, persoon, persoonsvorm, voltooid deelwoord,","pagina":26}],[{"domein":"taalverzorging","sub":"ww_tt_ev","niveau":"2F","descriptor":"b) tt. (klankvaste of zwakke) wwoorden, enkelvoud","pagina":26},{"domein":"taalverzorging","sub":"ww_inversie","niveau":"3F","descriptor":"d) tt. 2e persoon of 3e persoon achter de persoonsvorm (word jij ziek, word je broer,","pagina":26}]],
    woorden: [[{"domein":"taalverzorging","sub":"leenwoorden","niveau":"2F","descriptor":"5. Logografisch: vaststaande combinaties, die als zodanig gekend moeten worden (geen regelvorming):","pagina":25,"twijfel":true},{"domein":"taalverzorging","sub":"tussenklank_n","niveau":"2F","descriptor":"f) wel/niet –n in samengestelde woorden.","pagina":26}],[{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"leenwoorden","niveau":"2F","descriptor":"5. Logografisch: vaststaande combinaties, die als zodanig gekend moeten worden (geen regelvorming):","pagina":25,"twijfel":true}],[{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"hoofdletters","niveau":"2F","descriptor":"3. Hoofdletters bij eigennaam en directe rede","pagina":26},{"domein":"taalverzorging","sub":"tussenklank_n","niveau":"2F","descriptor":"f) wel/niet –n in samengestelde woorden.","pagina":26}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"bijvoeglijk","niveau":"2F","descriptor":"d) stoffelijke bijvoeglijke naamwoorden op –en","pagina":26}],[{"domein":"taalverzorging","sub":"verkleinwoord","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23},{"domein":"taalverzorging","sub":"tussenklank_s","niveau":"3F","descriptor":"b) Schrijfwijze van tussenklanken –s en –e(n)","pagina":26}],[{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Overige regels 17. Schrijfwijze van tussenklanken –s en –e(n). 18. Gebruik van trema en koppelteken.","pagina":24}],[{"domein":"taalverzorging","sub":"apostrof","niveau":"2F","descriptor":"c) ’s in ’s ochtends","pagina":26},{"domein":"taalverzorging","sub":"leenwoorden","niveau":"2F","descriptor":"5. Logografisch: vaststaande combinaties, die als zodanig gekend moeten worden (geen regelvorming):","pagina":25,"twijfel":true}],[{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"meervoud","niveau":"2F","descriptor":"a) meervoud –s na klinker (meisjes, garages, fuchsia’s,","pagina":26}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"tussenklank_n","niveau":"2F","descriptor":"f) wel/niet –n in samengestelde woorden.","pagina":26},{"domein":"taalverzorging","sub":"hoofdletters","niveau":"2F","descriptor":"3. Hoofdletters bij eigennaam en directe rede","pagina":26}],[{"domein":"taalverzorging","sub":"verkleinwoord","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Woorden met een trema, woorden voorafgegaan door ‘s.","pagina":25},{"domein":"taalverzorging","sub":"bijvoeglijk","niveau":"2F","descriptor":"d) stoffelijke bijvoeglijke naamwoorden op –en","pagina":26}],[{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23},{"domein":"taalverzorging","sub":"apostrof","niveau":"2F","descriptor":"c) ’s in ’s ochtends","pagina":26}],[{"domein":"taalverzorging","sub":"hoofdletters","niveau":"2F","descriptor":"3. Hoofdletters bij eigennaam en directe rede","pagina":26},{"domein":"taalverzorging","sub":"leenwoorden","niveau":"2F","descriptor":"5. Logografisch: vaststaande combinaties, die als zodanig gekend moeten worden (geen regelvorming):","pagina":25,"twijfel":true}],[{"domein":"taalverzorging","sub":"tussenklank_n","niveau":"2F","descriptor":"f) wel/niet –n in samengestelde woorden.","pagina":26},{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23},{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Overige regels 17. Schrijfwijze van tussenklanken –s en –e(n). 18. Gebruik van trema en koppelteken.","pagina":24}],[{"domein":"taalverzorging","sub":"meervoud","niveau":"2F","descriptor":"a) meervoud –s na klinker (meisjes, garages, fuchsia’s,","pagina":26},{"domein":"taalverzorging","sub":"apostrof","niveau":"2F","descriptor":"c) ’s in ’s ochtends","pagina":26}],[{"domein":"taalverzorging","sub":"verkleinwoord","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Woorden met een trema, woorden voorafgegaan door ‘s.","pagina":25}],[{"domein":"taalverzorging","sub":"tussenklank_s","niveau":"3F","descriptor":"b) Schrijfwijze van tussenklanken –s en –e(n)","pagina":26},{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23}],[{"domein":"taalverzorging","sub":"meervoud","niveau":"2F","descriptor":"a) meervoud –s na klinker (meisjes, garages, fuchsia’s,","pagina":26},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"tussenklank_s","niveau":"3F","descriptor":"b) Schrijfwijze van tussenklanken –s en –e(n)","pagina":26},{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26}],[{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23},{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Overige regels 17. Schrijfwijze van tussenklanken –s en –e(n). 18. Gebruik van trema en koppelteken.","pagina":24}],[{"domein":"taalverzorging","sub":"bijvoeglijk","niveau":"2F","descriptor":"d) stoffelijke bijvoeglijke naamwoorden op –en","pagina":26},{"domein":"taalverzorging","sub":"leenwoorden","niveau":"2F","descriptor":"5. Logografisch: vaststaande combinaties, die als zodanig gekend moeten worden (geen regelvorming):","pagina":25,"twijfel":true}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26}],[{"domein":"taalverzorging","sub":"hoofdletters","niveau":"2F","descriptor":"3. Hoofdletters bij eigennaam en directe rede","pagina":26},{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Woorden met een trema, woorden voorafgegaan door ‘s.","pagina":25}],[{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23},{"domein":"taalverzorging","sub":"tussenklank_n","niveau":"2F","descriptor":"f) wel/niet –n in samengestelde woorden.","pagina":26}],[{"domein":"taalverzorging","sub":"tussenklank_s","niveau":"3F","descriptor":"b) Schrijfwijze van tussenklanken –s en –e(n)","pagina":26},{"domein":"taalverzorging","sub":"leenwoorden","niveau":"2F","descriptor":"5. Logografisch: vaststaande combinaties, die als zodanig gekend moeten worden (geen regelvorming):","pagina":25,"twijfel":true}],[{"domein":"taalverzorging","sub":"apostrof","niveau":"2F","descriptor":"c) ’s in ’s ochtends","pagina":26},{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26}],[{"domein":"taalverzorging","sub":"verkleinwoord","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Woorden met een trema, woorden voorafgegaan door ‘s.","pagina":25},{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23}],[{"domein":"taalverzorging","sub":"klankgroepen","niveau":"1F","descriptor":"4. Regels voor verdubbeling en verenkeling op lettergeepgrenzen: ontsmetting, nummer, verstoppen, liggen, lopen, oversteken, haren.","pagina":23},{"domein":"taalverzorging","sub":"hoofdletters","niveau":"2F","descriptor":"3. Hoofdletters bij eigennaam en directe rede","pagina":26}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"bijvoeglijk","niveau":"2F","descriptor":"d) stoffelijke bijvoeglijke naamwoorden op –en","pagina":26}],[{"domein":"taalverzorging","sub":"spelambigue","niveau":"2F","descriptor":"3. Spelambigue woorden zoals mouwen (mauwen), klijn (klein), dagt (dacht), antwoort (antwoord), direkt (direct).","pagina":23},{"domein":"taalverzorging","sub":"trema_koppelteken","niveau":"3F","descriptor":"Overige regels 17. Schrijfwijze van tussenklanken –s en –e(n). 18. Gebruik van trema en koppelteken.","pagina":24}],[{"domein":"taalverzorging","sub":"achtervoegsels","niveau":"1F","descriptor":"Hieronder vallen de schrijfwijze van achtervoegsels, de meervoudsvorming, de verkleinwoordsvorming","pagina":26},{"domein":"taalverzorging","sub":"meervoud","niveau":"2F","descriptor":"a) meervoud –s na klinker (meisjes, garages, fuchsia’s,","pagina":26}]],
    rekenenPlus: {
    "Getallen": [
      {
        "domein": "getallen",
        "sub": "negatieve_getallen",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "getallenlijn met gehele getallen en eenvoudige decimale getallen",
        "pagina": 28,
        "twijfel": true
      },
      {
        "domein": "getallen",
        "sub": "terugrekenen",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "standaardprocedures met inzicht gebruiken binnen situaties waarin gehele getallen, breuken en decimale getallen voorkomen",
        "pagina": 30
      }
    ],
    "Bewerkingen": [
      {
        "domein": "getallen",
        "sub": "delen",
        "niveau": "1S",
        "laag": "paraat",
        "descriptor": "getallen met maximaal drie cijfers delen door een getal met maximaal 2 cijfers, al dan niet met een rest",
        "pagina": 29
      },
      {
        "domein": "getallen",
        "sub": "volgorde_bewerkingen",
        "niveau": "1S",
        "laag": "paraat",
        "descriptor": "volgorde van bewerkingen",
        "pagina": 29
      }
    ],
    "Kommagetallen": [
      {
        "domein": "verhoudingen",
        "sub": "prijs_per_eenheid",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "problemen oplossen waarin de relatie niet direct te leggen is",
        "pagina": 37
      },
      {
        "domein": "getallen",
        "sub": "kommagetallen_ordenen",
        "niveau": "1S",
        "laag": "paraat",
        "descriptor": "de relaties groter/kleiner dan − 0,45 is vijfenveertig honderdsten",
        "pagina": 28
      }
    ],
    "Breuken": [
      {
        "domein": "verhoudingen",
        "sub": "deel_geheel",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "problemen oplossen waarin de relatie niet direct te leggen is",
        "pagina": 37
      },
      {
        "domein": "verhoudingen",
        "sub": "deel_geheel",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "problemen oplossen waarin de relatie niet direct te leggen is",
        "pagina": 37
      }
    ],
    "Procenten": [
      {
        "domein": "verhoudingen",
        "sub": "procenten",
        "niveau": "1S",
        "laag": "paraat",
        "descriptor": "rekenen met percentages ook met moeilijker getallen en minder ‘mooie’ percentages",
        "pagina": 37
      },
      {
        "domein": "verhoudingen",
        "sub": "procenten",
        "niveau": "1S",
        "laag": "paraat",
        "descriptor": "rekenen met percentages ook met moeilijker getallen en minder ‘mooie’ percentages",
        "pagina": 37,
        "twijfel": true
      }
    ],
    "Verhoudingen": [
      {
        "domein": "meten_meetkunde",
        "sub": "snelheid",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "samengestelde grootheden gebruiken en interpreteren, zoals km/u",
        "pagina": 43
      },
      {
        "domein": "verhoudingen",
        "sub": "verdelen",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "problemen oplossen waarin de relatie niet direct te leggen is",
        "pagina": 37
      }
    ],
    "Meten": [
      {
        "domein": "meten_meetkunde",
        "sub": "lengte_eenheden",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "samenhang tussen (standaard)maten ook door terugrekenen, in complexere situaties en ook met decimale getallen",
        "pagina": 43
      },
      {
        "domein": "meten_meetkunde",
        "sub": "inhoud_eenheden",
        "niveau": "1S",
        "laag": "functioneel",
        "descriptor": "samenhang tussen (standaard)maten ook door terugrekenen, in complexere situaties en ook met decimale getallen",
        "pagina": 43
      }
    ],
    "Meetkunde en verbanden": [
      {
        "domein": "meten_meetkunde",
        "sub": "oppervlakte",
        "niveau": "1S",
        "laag": "paraat",
        "descriptor": "omtrek en oppervlakte bepalen/berekenen van figuren (ook niet rechthoekige) via (globaal) rekenen",
        "pagina": 44
      },
      {
        "domein": "verbanden",
        "sub": "patronen",
        "niveau": "1S",
        "laag": "paraat",
        "descriptor": "eenvoudige patronen in rijen getallen en figuren herkennen en voortzetten",
        "pagina": 50,
        "twijfel": true
      }
    ]
  }
  }
};

(() => {
  const P = MOCHI_PITTIG;
  // Ook later aan te roepen: de ouderpagina laadt MOCHI_SPELLING pas als er
  // uitleg bij een fout gevraagd wordt (vóór mochi-zinnen.js en mochi-taal-3.js).
  P.spellingErbij = () => {
    if (typeof MOCHI_SPELLING === 'undefined' || MOCHI_SPELLING.pittigErbij) return;
    ['werkwoorden', 'woorden'].forEach((id) => P[id].forEach((items, i) => {
      MOCHI_SPELLING[id][P.vanaf + i].push(...items.map((v) => ({ ...v, pittig: true })));
    }));
    MOCHI_SPELLING.pittigErbij = true;
  };
  P.spellingErbij();
  if (typeof MOCHI_NIVEAUS !== 'undefined' && !MOCHI_NIVEAUS.pittigErbij) {
    ['werkwoorden', 'woorden'].forEach((id) => P.niveaus[id].forEach((labels, i) => {
      const dag = MOCHI_NIVEAUS[id][P.vanaf + i];
      // De pittige vragen staan achter de gewone van die dag.
      if (dag && typeof MOCHI_SPELLING !== 'undefined') {
        const gewoon = MOCHI_SPELLING[id][P.vanaf + i].filter((v) => !v.pittig).length;
        labels.forEach((l, k) => { dag[gewoon + k] = l; });
      } else if (dag) dag.push(...labels);
    }));
    Object.entries(P.niveaus.rekenenPlus).forEach(([domein, lijst]) => {
      if (MOCHI_NIVEAUS.rekenen[domein]) MOCHI_NIVEAUS.rekenen[domein].plus = lijst;
    });
    MOCHI_NIVEAUS.pittigErbij = true;
  }
})();

if (typeof module !== 'undefined') { module.exports = { MOCHI_PITTIG }; }
