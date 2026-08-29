export type Phase = {
  n: string;
  title: string;
  duration: string;
  lead: string;
  body: string[];
  /** Co se v této fázi nejčastěji pokazí. Nejcennější část stránky. */
  risk: { title: string; text: string };
  who: string;
};

export const phases: Phase[] = [
  {
    n: '01',
    title: 'Ohledání a první odhad',
    duration: '1 den, zpravidla do dvou týdnů od poptávky',
    lead: 'Přijedeme se podívat. Zdarma, i když z toho nakonec nic nebude.',
    body: [
      'Objekt si prohlédneme, vyfotíme a zaznamenáme viditelné poruchy. Zeptáme se na historii oprav — kdo, kdy a čím. Většinu příčin dnešního stavu způsobila některá z předchozích oprav.',
      'Odcházíme s rámcovým odhadem rozsahu, orientační cenou v rozpětí a hlavně s odpovědí na otázku, jestli je průzkum nutný, nebo jestli se dá jít rovnou do práce.',
    ],
    risk: {
      title: 'Cenový odhad bez sondy',
      text: 'Kdo vám po prvním pohledu řekne přesnou cenu, buď má rezervu na trojnásobek, nebo počítá s vícepracemi. U památky se bez sondy nedá odhadnout, co je pod povrchem.',
    },
    who: 'Vojtěch Sirotek nebo Marek Dohnal',
  },
  {
    n: '02',
    title: 'Restaurátorský průzkum',
    duration: '3–8 týdnů',
    lead: 'Sondy, odběry, laboratoř. Tohle je fáze, která nejvíc rozhoduje o výsledku, a přitom se nejčastěji vynechává.',
    body: [
      'Provedeme sondáž do všech vrstev až na původní materiál. Odebereme vzorky omítek, malt, nátěrů a solí. V laboratoři určíme pojivo, plnivo, poměr, pigmenty a míru zasolení.',
      'Výstupem je restaurátorský průzkum s návrhem postupu — obvykle ve dvou nebo třech variantách s rozdílnou mírou zásahu a rozdílnou cenou. Rozhodnutí patří investorovi a památkovému orgánu, ne nám.',
    ],
    risk: {
      title: 'Projekt napsaný před průzkumem',
      text: 'Nejdražší chyba v oboru. Projektant navrhne technologii naslepo, památkáři ji schválí, vysoutěží se cena — a při prvním odkrytí se ukáže, že to tak nejde. Následují vícepráce, změnová řízení a spory.',
    },
    who: 'Hana Pilátová, laboratoř ateliéru',
  },
  {
    n: '03',
    title: 'Záměr a projednání s památkáři',
    duration: '4–10 týdnů včetně lhůt úřadu',
    lead: 'Sepíšeme restaurátorský záměr a projednáme ho. Je to papírování, ale je to papírování, které chrání investora.',
    body: [
      'Restaurátorský záměr popisuje, co se bude dělat, čím, v jakém pořadí a proč. Na jeho základě vydává orgán státní památkové péče závazné stanovisko.',
      'Se zástupci NPÚ a příslušného úřadu jednáme sami — investor u toho být může a nemusí. Máme s nimi dvacet let vztahu a víme, co budou chtít vědět.',
    ],
    risk: {
      title: 'Zahájení prací bez závazného stanoviska',
      text: 'Zásah na kulturní památce bez stanoviska je správní delikt s pokutou až 4 miliony korun pro právnickou osobu. A dotaci nedostanete.',
    },
    who: 'Klára Bendová, projekce',
  },
  {
    n: '04',
    title: 'Zkušební plochy',
    duration: '2 týdny až dvě zimy',
    lead: 'Než uděláme tisíc metrů, uděláme metr. A necháme ho být.',
    body: [
      'Na nenápadném místě založíme zkušební plochy s různými variantami receptury, čištění nebo retuše. Necháme je vyzrát — u malt to znamená minimálně jednu, u exponovaných poloh dvě zimy.',
      'Vyhodnocujeme přilnavost, smrštění, barevnou shodu, paropropustnost a mrazuvzdornost. Teprve pak se rozhoduje o technologii pro celou plochu.',
    ],
    risk: {
      title: 'Hodnocení vzorku za mokra',
      text: 'Čerstvá vápenná malta má úplně jinou barvu než po vyzrání. Kdo schvaluje odstín druhý den po nanesení, schvaluje něco jiného, než co za rok uvidí.',
    },
    who: 'odpovědný restaurátor akce',
  },
  {
    n: '05',
    title: 'Vlastní zásah',
    duration: 'podle rozsahu, sezónně duben–říjen',
    lead: 'Práce na lešení. Postupujeme po polích, dokumentujeme průběžně a každý týden posíláme fotoreport.',
    body: [
      'Zásah probíhá v pořadí: stabilizace → čištění → odsolení → zpevnění → doplnění → povrchová úprava. U silně degradovaného materiálu se pořadí obrací a zpevňuje se před čištěním.',
      'Na stavbě je vždy přítomen držitel licence, ne jen dělníci s pokyny. Kontrolní dny svoláváme jednou za dva týdny, zápis dostává investor i památkový dohled.',
    ],
    risk: {
      title: 'Tlaková voda a pískování „pro urychlení"',
      text: 'Nejrychlejší způsob, jak z historického kamene odstranit nejen špínu, ale i modelaci a původní kamenickou úpravu povrchu. Nevratné během několika minut.',
    },
    who: 'dílenský tým, 3–8 lidí',
  },
  {
    n: '06',
    title: 'Dokumentace a předání',
    duration: '4–6 týdnů po dokončení',
    lead: 'Restaurátorská zpráva. Dokument, který přežije nás všechny.',
    body: [
      'Zpráva obsahuje stav před zásahem, průběh, použité materiály s technickými listy, fotodokumentaci každé fáze, zaměření všech doplňků a doporučení pro následnou péči.',
      'Vyhotovujeme ji ve třech tištěných exemplářích a digitálně. Jeden zůstává investorovi, jeden jde na NPÚ, jeden do našeho archivu. Bez ní není zásah dokončený.',
    ],
    risk: {
      title: 'Zpráva jako formalita',
      text: 'Zpráva, která neuvádí přesné složení použitých malt a polohu doplňků, je bezcenná. Za třicet let bude další restaurátor řešit, co je originál — a bude hádat.',
    },
    who: 'odpovědný restaurátor akce',
  },
  {
    n: '07',
    title: 'Následná péče',
    duration: 'kontroly po 2, 5 a 10 letech',
    lead: 'Přijedeme se podívat, jak zásah stárne. Zdarma, protože to potřebujeme vědět i my.',
    body: [
      'Kontrola trvá půl dne, zdokumentujeme stav a porovnáme s předávacím protokolem. Drobné vady v záruce opravíme, na ostatní upozorníme.',
      'Záruku dáváme 60 měsíců. Kontroly děláme deset let, tedy i po jejím uplynutí — protože technologie, kterou používáme, se ověřuje až v desetiletích.',
    ],
    risk: {
      title: 'Žádná následná péče',
      text: 'Restaurovaný kámen není hotová věc, ale ošetřený pacient. Ucpaný okap nebo nový asfaltový chodník u soklu dokáže zmařit několikamilionový zásah za tři roky.',
    },
    who: 'odpovědný restaurátor akce',
  },
];

export type GlossaryTerm = { term: string; definition: string };

export const glossary: GlossaryTerm[] = [
  {
    term: 'Karbonatace',
    definition:
      'Proces, při kterém vápno v maltě reaguje se vzdušným oxidem uhličitým a mění se zpět na uhličitan vápenatý — tedy na vápenec. Probíhá pomalu, řádově měsíce až roky, a pod 5 °C prakticky ustává.',
  },
  {
    term: 'Stratigrafie',
    definition:
      'Sled vrstev nátěrů, omítek a úprav na povrchu od nejstarší po nejmladší. Zjišťuje se sondou a je základním podkladem pro rozhodnutí, na kterou vrstvu se má obnova vrátit.',
  },
  {
    term: 'Hydraulické vápno',
    definition:
      'Vápno, které tvrdne i bez přístupu vzduchu, protože obsahuje jílové příměsi. Značí se NHL 2, NHL 3,5 nebo NHL 5 podle pevnosti. Kompromis mezi vzdušným vápnem a cementem — s cementem si ho ale nelze plést.',
  },
  {
    term: 'Odsolení',
    definition:
      'Vytažení vodorozpustných solí z pórů kamene či omítky pomocí zábalu z buničiny a demineralizované vody. Sledovaným parametrem je vodivost výluhu; opakuje se, dokud neklesne pod stanovenou mez.',
  },
  {
    term: 'Plastická retuš',
    definition:
      'Doplnění chybějící hmoty modelovanou hmotou, která se materiálově i barevně blíží originálu. Provádí se tak, aby byla při bližším pohledu rozeznatelná — doplněk se nemá vydávat za originál.',
  },
  {
    term: 'Hydrofobizace',
    definition:
      'Povrchová úprava, která odpuzuje vodu. U historických materiálů kontroverzní: uzavírá povrch a vlhkost, která se dostane dovnitř jinudy, pak nemá kudy ven. Používáme ji výjimečně a jen na vodorovné plochy.',
  },
  {
    term: 'Zubákování',
    definition:
      'Historická kamenická úprava povrchu zubatým dlátem, která zanechává charakteristickou strukturu drobných rýh. Podle jejího rytmu se dá určit doba vzniku i dílna.',
  },
  {
    term: 'Závazné stanovisko',
    definition:
      'Rozhodnutí orgánu státní památkové péče, bez kterého nelze na kulturní památce zahájit práce. Vydává se na základě žádosti vlastníka, obvykle s restaurátorským záměrem jako přílohou.',
  },
];
