import type { LocaleCode } from "@/i18n/locales";

export interface EventLocalizedCopy {
  title: string;
  subtitle: string;
  description: string;
}

export const EVENT_TRANSLATIONS: Record<
  LocaleCode,
  Record<string, EventLocalizedCopy>
> = {
  it: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Cinque calici, cinque pizze d'autore e cinque storie da raccontare",
      description:
        "Lo Champagne incontra la pizza d'autore in un viaggio sensoriale che unisce tradizione, creatività e alta gastronomia. Cinque calici, cinque pizze e cinque storie da raccontare. Degustazione guidata da Alessandro Federzoni, con approfondimenti su terroir, vitigni e filosofia produttiva della Maison e dei Vigneron protagonisti della serata.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Selezione jazz & balearic su vinile al Cocktail Bar",
      description:
        "Dalle 18:30 il Cocktail Bar si accende con signature drink botanici, focacce calde appena sfornate e un set esclusivo in vinile dedicato alla costa tirrenica.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Edizione d'Estate",
      subtitle: "Vigneron della Côte des Blancs & impasti contemporanei",
      description:
        "Serata sold-out dedicata agli abbinamenti tra pizze contemporanee ad alta idratazione e Champagne Blanc de Blancs di piccoli produttori indipendenti.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Cent'Anni in Versilia",
      subtitle: "Cena conviviale e brindisi celebrativo a Marina di Pietrasanta",
      description:
        "Un secolo di storia condivisa tra generazioni: un percorso gastronomico che rilegge i sapori storici della Versilia insieme ai nostri cocktail d'archivio.",
    },
  },
  en: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Five glasses, five signature pizzas, and five stories to tell",
      description:
        "Champagne meets artisanal signature pizza in a sensory journey uniting tradition, creativity, and fine gastronomy. Five pours, five pizzas, and five stories. Guided tasting led by Alessandro Federzoni exploring terroir, grape varieties, and the philosophy of the featured Maison and grower Vigneron.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz & Balearic vinyl selection at the Cocktail Bar",
      description:
        "From 18:30 the Cocktail Bar comes alive with botanical signature drinks, freshly baked warm focaccia, and an exclusive vinyl set dedicated to the Tyrrhenian coast.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Summer Edition",
      subtitle: "Côte des Blancs Vignerons & contemporary doughs",
      description:
        "Sold-out evening dedicated to pairing high-hydration contemporary Neapolitan pizzas with Blanc de Blancs Champagnes from independent growers.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · A Century in Versilia",
      subtitle: "Convivial dinner and celebratory toast in Marina di Pietrasanta",
      description:
        "A century of shared history across generations: a tasting menu reinterpreting historic Versilia flavors alongside our archival signature cocktails.",
    },
  },
  de: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Fünf Gläser, fünf Signature-Pizzen und fünf Geschichten",
      description:
        "Champagner trifft auf handwerkliche Pizza in einer kulinarischen Reise voller Tradition und Kreativität. Geführte Verkostung mit Alessandro Federzoni über Terroir, Rebsorten und die Philosophie ausgewählter Winzer.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz- & Balearic-Vinyl-Auswahl in der Cocktailbar",
      description:
        "Ab 18:30 Uhr erwarten Sie botanische Signature-Drinks, ofenwarme Focaccia und ein exklusives Vinyl-Set an der Küste der Versilia.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Sommerausgabe",
      subtitle: "Winzer der Côte des Blancs & moderne Teige",
      description:
        "Ausverkaufter Abend rund um hochhydrierte neapolitanische Pizza und Blanc de Blancs Champagner unabhängiger Winzer.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · 100 Jahre in der Versilia",
      subtitle: "Geselliges Jubiläumsdinner in Marina di Pietrasanta",
      description:
        "Ein Jahrhundert gelebte Geschichte: ein Menü mit historischen Aromen der Versilia und unseren Archiv-Cocktails.",
    },
  },
  fr: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Cinq verres, cinq pizzas d'auteur et cinq histoires à raconter",
      description:
        "Le Champagne rencontre la pizza d'auteur dans un voyage sensoriel mêlant tradition et haute gastronomie. Dégustation guidée par Alessandro Federzoni autour des terroirs, cépages et vignerons de la soirée.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Sélection jazz & balearic sur vinyle au Cocktail Bar",
      description:
        "Dès 18h30, le Cocktail Bar s'anime avec nos cocktails botaniques, focaccias chaudes et un set vinyle dédié à la côte tyrrhénienne.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Édition d'Été",
      subtitle: "Vignerons de la Côte des Blancs & pâtes contemporaines",
      description:
        "Soirée complète dédiée aux accords entre pizzas napolitaines contemporaines et Champagnes Blanc de Blancs de vignerons indépendants.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Cent Ans en Versilia",
      subtitle: "Dîner convivial et toast célébratif à Marina di Pietrasanta",
      description:
        "Un siècle d'histoire partagée entre générations : un parcours gastronomique revisitant les saveurs de la Versilia.",
    },
  },
  es: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Cinco copas, cinco pizzas de autor y cinco historias",
      description:
        "El Champagne se encuentra con la pizza de autor en un viaje sensorial que une tradición y alta gastronomía. Cata guiada por Alessandro Federzoni sobre terroir, varietales y filosofía de los vignerons.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Selección jazz y balearic en vinilo en el Cocktail Bar",
      description:
        "Desde las 18:30 el Cocktail Bar cobra vida con cócteles botánicos, focaccia recién horneada y una sesión exclusiva en vinilo.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Edición de Verano",
      subtitle: "Vignerons de la Côte des Blancs y masas contemporáneas",
      description:
        "Velada con entradas agotadas dedicada al maridaje de pizzas napolitanas y Champagnes Blanc de Blancs de pequeños productores.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Cien Años en Versilia",
      subtitle: "Cena convivial y brindis en Marina di Pietrasanta",
      description:
        "Un siglo de historia compartida entre generaciones reinterpretando los sabores clásicos de Versilia.",
    },
  },
  pt: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Cinco taças, cinco pizzas de autor e cinco histórias",
      description:
        "O Champagne encontra a pizza de autor numa viagem sensorial de tradição e criatividade. Prova guiada por Alessandro Federzoni sobre terroir, castas e a filosofia dos produtores.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Seleção jazz & balearic em vinil no Cocktail Bar",
      description:
        "A partir das 18:30 o Cocktail Bar ganha vida com cocktails botânicos, focaccia quente e um set exclusivo em vinil.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Edição de Verão",
      subtitle: "Vignerons da Côte des Blancs & massas contemporâneas",
      description:
        "Noite esgotada dedicada à harmonização de pizzas contemporâneas e Champagnes Blanc de Blancs de pequenos produtores.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Cem Anos na Versilia",
      subtitle: "Jantar convivial e brinde em Marina di Pietrasanta",
      description:
        "Um século de história partilhada entre gerações com sabores históricos da Versilia e cocktails de arquivo.",
    },
  },
  nl: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Vijf glazen, vijf signatuurpizza's en vijf verhalen",
      description:
        "Champagne ontmoet ambachtelijke pizza in een culinaire reis vol traditie en gastronomie. Proeverij onder leiding van Alessandro Federzoni over terroir, druivenrassen en wijnmakers.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz- & balearic-vinylselectie in de Cocktailbar",
      description:
        "Vanaf 18:30 uur botanische cocktails, versgebakken warme focaccia en een exclusieve vinylset aan de kust.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Zomereditie",
      subtitle: "Côte des Blancs wijnmakers & modern deeg",
      description:
        "Uitverkochte avond gewijd aan combinaties van Napolitaanse pizza's en Blanc de Blancs Champagnes.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Honderd Jaar in Versilia",
      subtitle: "Feestelijk diner in Marina di Pietrasanta",
      description:
        "Een eeuw gedeelde geschiedenis met historische smaken van Versilia en onze archiefcocktails.",
    },
  },
  el: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Πέντε ποτήρια, πέντε πίτσες υπογραφής και πέντε ιστορίες",
      description:
        "Η Σαμπάνια συναντά την αυθεντική πίτσα σε ένα γαστρονομικό ταξίδι παράδοσης και δημιουργικότητας. Καθοδηγούμενη γευσιγνωσία από τον Alessandro Federzoni.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Επιλογές jazz & balearic σε βινύλιο στο Cocktail Bar",
      description:
        "Από τις 18:30 βοτανικά κοκτέιλ, ζεστή φρεσκοψημένη φοκάτσια και αποκλειστικό σετ βινυλίου.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Καλοκαιρινή Έκδοση",
      subtitle: "Παραγωγοί της Côte des Blancs & σύγχρονες ζύμες",
      description:
        "Sold-out βραδιά αφιερωμένη στον συνδυασμό ναπολιτάνικης πίτσας και σαμπάνιας Blanc de Blancs.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Εκατό Χρόνια στη Βερσίλια",
      subtitle: "Εορταστικό δείπνο στη Marina di Pietrasanta",
      description:
        "Ένας αιώνας κοινής ιστορίας με κλασικές γεύσεις της Βερσίλια και αρχειακά κοκτέιλ.",
    },
  },
  sv: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Fem glas, fem signaturpizzor och fem berättelser",
      description:
        "Champagne möter hantverkspizza i en smakresa mellan tradition och gastronomi. Guidad provning med Alessandro Federzoni om terroir, druvor och producenter.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz & balearic på vinyl i Cocktailbaren",
      description:
        "Från 18:30 serveras botaniska signaturdrinkar, nybakad focaccia och ett exklusivt vinylset.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Sommarutgåva",
      subtitle: "Côte des Blancs-odlare & modern deg",
      description:
        "Slutsåld kväll med neapolitanska pizzor och Blanc de Blancs-champagne från små producenter.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Hundra År i Versilia",
      subtitle: "Jubileumsmiddag i Marina di Pietrasanta",
      description:
        "Ett sekel av gemensam historia med Versilias klassiska smaker och våra arkivcocktails.",
    },
  },
  fi: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Viisi lasia, viisi nimikkopizzaa ja viisi tarinaa",
      description:
        "Samppanja ja artesaanipizza kohtaavat perinteen ja huippugastronomian makumatkalla. Alessandro Federzonin ohjaama tasting terroirista ja tuottajista.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz- & balearic-vinyylivalikoima Cocktailbaarissa",
      description:
        "Klo 18:30 alkaen botaanisia cocktaileja, uunituoretta focacciaa ja vinyylimusiikkia.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Kesäversio",
      subtitle: "Côte des Blancs -tuottajat & modernit taikinat",
      description:
        "Loppuunmyyty ilta napolilaisen pizzan ja itsenäisten tuottajien Blanc de Blancs -samppanjoiden parissa.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Sata Vuotta Versiliassa",
      subtitle: "Juhlaillallinen Marina di Pietrasantassa",
      description:
        "Vuosisata yhteistä historiaa Versilian perinnemakujen ja arkistococktailien äärellä.",
    },
  },
  da: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Fem glas, fem signaturpizzaer og fem historier",
      description:
        "Champagne møder håndværkspizza i en sanselig rejse mellem tradition og gastronomi. Guidet smagning med Alessandro Federzoni om terroir og producenter.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz & balearic på vinyl i Cocktailbaren",
      description:
        "Fra kl. 18:30 byder Cocktailbaren på botaniske cocktails, friskbagt focaccia og eksklusiv vinylmusik.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Sommerudgave",
      subtitle: "Côte des Blancs-producenter & moderne deje",
      description:
        "Udsolgt aften med napolitanske pizzaer og Blanc de Blancs-champagne fra uafhængige producenter.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Hundrede År i Versilia",
      subtitle: "Jubilæumsmiddag i Marina di Pietrasanta",
      description:
        "Et århundrede med fælles historie, Versilias smage og vores arkivcocktails.",
    },
  },
  no: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Fem glass, fem signaturpizzaer og fem historier",
      description:
        "Champagne møter håndverkspizza i en smaksreise mellom tradisjon og gastronomi. Guidet smaking med Alessandro Federzoni om terroir og produsenter.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz & balearic på vinyl i Cocktailbaren",
      description:
        "Fra 18:30 serveres botaniske signaturdrinker, nystekt focaccia og et eksklusivt vinylsett.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Sommerutgave",
      subtitle: "Côte des Blancs-produsenter & moderne deiger",
      description:
        "Utsolgt kveld med napolitanske pizzaer og Blanc de Blancs-champagne fra uavhengige produsenter.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Hundre År i Versilia",
      subtitle: "Jubileumsmiddag i Marina di Pietrasanta",
      description:
        "Et århundre med felles historie, klassiske smaker fra Versilia og arkivcocktails.",
    },
  },
  is: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Fimm glös, fimm sérréttapizzur og fimm sögur",
      description:
        "Kampavín mætir handverkspizzu í skynferðalagi hefðar og matargerðar. Smökkun undir leiðsögn Alessandro Federzoni.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Djass og balearic á vínyl á kokteilbarnum",
      description:
        "Frá 18:30 bjóðum við upp á grasafræðilega kokteila, nýbakað focaccia og vínyltónlist.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Sumarútgáfa",
      subtitle: "Côte des Blancs framleiðendur og nútímadeig",
      description:
        "Uppselt kvöld með napólí pizzum og Blanc de Blancs kampavíni.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Öld í Versilia",
      subtitle: "Hátíðarkvöldverður í Marina di Pietrasanta",
      description:
        "Hundrað ár af sameiginlegri sögu með bragði Versilia og klassískum kokteilum.",
    },
  },
  pl: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Pięć kieliszków, pięć autorskich pizz i pięć historii",
      description:
        "Szampan spotyka autorską pizzę w zmysłowej podróży łączącej tradycję i wysoką gastronomię. Degustacja prowadzona przez Alessandro Federzoniego.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Selekcja jazz & balearic z winyli w Cocktail Barze",
      description:
        "Od 18:30 botaniczne koktajle autorskie, ciepła focaccia prosto z pieca i wyjątkowy set winylowy.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Edycja Letnia",
      subtitle: "Producenci z Côte des Blancs i współczesne ciasto",
      description:
        "Wyprzedany wieczór poświęcony połączeniom pizzy neapolitańskiej i szampanów Blanc de Blancs.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Sto Lat w Versilii",
      subtitle: "Uroczysta kolacja w Marina di Pietrasanta",
      description:
        "Wiek wspólnej historii pokoleń z historycznymi smakami Versilii i archiwalnymi koktajlami.",
    },
  },
  cs: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Pět skleniček, pět autorských pizz a pět příběhů",
      description:
        "Šampaňské se potkává s řemeslnou pizzou na cestě plné tradice a gastronomie. Řízená degustace pod vedením Alessandra Federzoniho.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Výběr jazz & balearic na vinylu v Cocktail Baru",
      description:
        "Od 18:30 botanické signature koktejly, čerstvá teplá focaccia a exkluzivní vinylový set.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Letní edice",
      subtitle: "Vinaři z Côte des Blancs & moderní těsta",
      description:
        "Vyprodaný večer zaměřený na párování neapolské pizzy a šampaňského Blanc de Blancs.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Sto let ve Versilii",
      subtitle: "Slavnostní večeře v Marina di Pietrasanta",
      description:
        "Století sdílené historie s tradičními chutěmi Versilie a archivními koktejly.",
    },
  },
  sk: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Päť pohárov, päť autorských pízz a päť príbehov",
      description:
        "Šampanské sa stretáva s remeselnou pizzou v gastronomickom zážitku tradície a kreativity. Riadená degustácia pod vedením Alessandra Federzoniho.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Výber jazz & balearic na vinyle v Cocktail Bare",
      description:
        "Od 18:30 botanické koktaily, čerstvá teplá focaccia a exkluzívny vinylový set.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Letná edícia",
      subtitle: "Vinári z Côte des Blancs & moderné cestá",
      description:
        "Vypredaný večer venovaný párovaniu neapolskej pizze a šampanského Blanc de Blancs.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Sto rokov vo Versilii",
      subtitle: "Slávnostná večera v Marina di Pietrasanta",
      description:
        "Storočie spoločnej histórie s chuťami Versilie a archívnymi koktailmi.",
    },
  },
  hu: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Öt pohár, öt különleges pizza és öt történet",
      description:
        "A pezsgő és a kézműves pizza találkozása hagyomány és gasztronómia jegyében. Alessandro Federzoni által vezetett kóstoló.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz & balearic bakelit válogatás a Koktélbárban",
      description:
        "18:30-tól botanikus koktélok, frissen sült meleg focaccia és exkluzív bakelit szett.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Nyári kiadás",
      subtitle: "Côte des Blancs termelők & modern tészták",
      description:
        "Teltházas est nápolyi pizzák és Blanc de Blancs pezsgők párosításával.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Száz év Versiliában",
      subtitle: "Ünnepi vacsora Marina di Pietrasantában",
      description:
        "Egy évszázad közös története Versilia ízeivel és archív koktéljainkkal.",
    },
  },
  ro: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Cinci pahare, cinci pizza de autor și cinci povești",
      description:
        "Șampania întâlnește pizza de autor într-o călătorie senzorială între tradiție și gastronomie. Degustare ghidată de Alessandro Federzoni.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Selecție jazz & balearic pe vinil la Cocktail Bar",
      description:
        "De la 18:30 cocktailuri botanice, focaccia caldă proaspăt coaptă și un set exclusiv pe vinil.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Ediția de Vară",
      subtitle: "Producători din Côte des Blancs & aluaturi moderne",
      description:
        "Seară sold-out dedicată asocierii dintre pizza napoletană și șampanii Blanc de Blancs.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Un Secol în Versilia",
      subtitle: "Cină festivă în Marina di Pietrasanta",
      description:
        "Un secol de istorie împărtășită între generații, cu aromele Versiliei și cocktailuri de arhivă.",
    },
  },
  hr: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Pet čaša, pet autorskih pizza i pet priča",
      description:
        "Šampanjac susreće autorsku pizzu u gastronomskom putovanju tradicije i kreativnosti. Vođena degustacija s Alessandrom Federzonijem.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz & balearic vinil selekcija u Cocktail Baru",
      description:
        "Od 18:30 botanički kokteli, topla svježe pečena focaccia i ekskluzivni vinil set.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Ljetno izdanje",
      subtitle: "Vinari Côte des Blancs & suvremena tijesta",
      description:
        "Rasprodana večer posvećena sljubljivanju napuljske pizze i Blanc de Blancs šampanjaca.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Sto Godina u Versiliji",
      subtitle: "Svečana večera u Marina di Pietrasanti",
      description:
        "Stoljeće zajedničke povijesti uz okuse Versilije i arhivske koktele.",
    },
  },
  sl: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Pet kozarcev, pet avtorskih pic in pet zgodb",
      description:
        "Šampanjec sreča avtorsko pico na kulinaričnem popotovanju tradicije in ustvarjalnosti. Vodena degustacija z Alessandrom Federzonijem.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Izbor jazz & balearic na vinilu v Koktajl Baru",
      description:
        "Od 18:30 botanični koktajli, topla sveže pečena fokača in ekskluziven vinil set.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Poletna izdaja",
      subtitle: "Vinarji Côte des Blancs & sodobna testa",
      description:
        "Razprodan večer spajanja neapeljskih pic in šampanjcev Blanc de Blancs.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Sto Let v Versiliji",
      subtitle: "Slavnostna večerja v Marina di Pietrasanti",
      description:
        "Stoletje skupne zgodovine z okusi Versilije in arhivskimi koktajli.",
    },
  },
  bg: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Пет чаши, пет авторски пици и пет истории",
      description:
        "Шампанското среща авторската пица в сетивно пътешествие между традиция и висша гастрономия. Водена дегустация от Алесандро Федерцони.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Джаз и балеарик винил селекция в Коктейл Бара",
      description:
        "От 18:30 ботанически коктейли, топла прясно изпечена фокача и ексклузивен винил сет.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Лятно издание",
      subtitle: "Винари от Côte des Blancs & съвременни теста",
      description:
        "Разпродадена вечер, посветена на съчетанието между неаполитанска пица и шампанско Blanc de Blancs.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Сто Години във Версилия",
      subtitle: "Празнична вечеря в Marina di Pietrasanta",
      description:
        "Един век споделена история с класически вкусове от Версилия и архивни коктейли.",
    },
  },
  et: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Viis klaasi, viis autoripitsat ja viis lugu",
      description:
        "Šampanja kohtub autoripitsaga maitserännakul, mis ühendab traditsiooni ja kõrgköögi. Alessandro Federzoni juhitud degustatsioon.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Jazz & balearic vinüülivalik Kokteilibaaris",
      description:
        "Alates 18:30 botaanilised kokteilid, soe värske focaccia ja eksklusiivne vinüülisett.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Suveväljaanne",
      subtitle: "Côte des Blancs tootjad & kaasaegsed taignad",
      description:
        "Väljamüüdud õhtu Napoli pitsade ja Blanc de Blancs šampanjade sobitamisest.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Sada Aastat Versilias",
      subtitle: "Pidulik õhtusöök Marina di Pietrasantas",
      description:
        "Sajand jagatud ajalugu Versilia klassikaliste maitsete ja arhiivikokteilidega.",
    },
  },
  lv: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Piecas glāzes, piecas autorpicas un pieci stāsti",
      description:
        "Šampanietis satiek autorpicu garšu ceļojumā starp tradīciju un augsto gastronomiju. Degustāciju vada Alesandro Federzoni.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Džeza un balearic vinila izlase Kokteiļu Bārā",
      description:
        "No 18:30 botāniskie kokteiļi, silta tikko cepta fokača un ekskluzīvs vinila sets.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Vasaras izdevums",
      subtitle: "Côte des Blancs ražotāji & mūsdienīgas mīklas",
      description:
        "Izpārdots vakars ar Neapoles picām un Blanc de Blancs šampaniešiem.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Simts Gadi Versilijā",
      subtitle: "Svētku vakariņas Marina di Pietrasanta",
      description:
        "Gadsimts kopīgas vēstures ar Versilijas garšām un arhīva kokteiļiem.",
    },
  },
  lt: {
    "pizza-champagne-2026-winter": {
      title: "Pizza & Champagne",
      subtitle: "Penkios taurės, penkios autorinės picos ir penkios istorijos",
      description:
        "Šampanas susitinka su autorine pica skonių kelionėje tarp tradicijos ir aukštosios gastronomijos. Degustaciją veda Alessandro Federzoni.",
    },
    "aperitivo-vinile-versilia-2026": {
      title: "Versilia Vinyl Aperitivo",
      subtitle: "Džiazo ir balearic vinilo programa Kokteilių Bare",
      description:
        "Nuo 18:30 botaniniai kokteiliai, šilta šviežiai iškepta fokačija ir išskirtinis vinilo setas.",
    },
    "pizza-champagne-archive-summer": {
      title: "Pizza & Champagne · Vasaros leidimas",
      subtitle: "Côte des Blancs gamintojai & šiuolaikinės tešlos",
      description:
        "Išparduotas vakaras, skirtas Neapolio picų ir Blanc de Blancs šampano deriniams.",
    },
    "centenario-grimaldi-1925-2025": {
      title: "1925–2025 · Šimtas Metų Versilijoje",
      subtitle: "Šventinė vakarienė Marina di Pietrasanta",
      description:
        "Šimtmetis bendros istorijos su tradiciniais Versilijos skoniais ir archyviniais kokteiliais.",
    },
  },
};
