export type Milestone = { year: string; title: string; text: string };

export const timeline: Milestone[] = [
  {
    year: '2006',
    title: 'Tři lidé a pronajatá kůlna',
    text: 'Vojtěch Sirotek zakládá ateliér rok po získání licence. První zakázka: čtyři náhrobky na hřbitově v Malíně za 84 tisíc korun.',
  },
  {
    year: '2009',
    title: 'První národní kulturní památka',
    text: 'Zakázka na sochařskou výzdobu chrámu sv. Barbory. Poprvé pracujeme na objektu zapsaném v UNESCO a poprvé si najímáme externí laboratoř.',
  },
  {
    year: '2012',
    title: 'Vlastní laboratoř',
    text: 'Nastupuje Hana Pilátová a zakládá laboratoř. Do té doby jsme na každý rozbor čekali tři týdny a platili za něj externě. Od té doby máme výsledek do pěti dnů.',
  },
  {
    year: '2015',
    title: 'Kamenická dílna v Sedlci',
    text: 'Kupujeme a rekonstruujeme halu bývalého zemědělského družstva. 620 m², mostový jeřáb, deponie kamene. Poprvé můžeme opracovávat články pod střechou.',
  },
  {
    year: '2018',
    title: 'Štukatérská dílna v Holešovicích',
    text: 'Otevíráme pražskou modelárnu a formovnu. Přestáváme štuk zadávat externě a stáváme se ateliérem, který zvládne kámen i štuk pod jednou smlouvou.',
  },
  {
    year: '2021',
    title: 'Nadlimitní zakázky',
    text: 'Poprvé uspěje ateliér v otevřeném nadlimitním řízení. Zámek Kačina, 12,4 mil. Kč. Přijímáme přípraváře a začínáme dělat vlastní výkazy výměr.',
  },
  {
    year: '2026',
    title: 'Dvacet let, 214 akcí',
    text: 'Dvacet šest lidí, dvě dílny, laboratoř. Devět licencí Ministerstva kultury. A stále stejný problém: kameníků je v republice míň každý rok.',
  },
];

export type LabMethod = { name: string; what: string; time: string };

export const labMethods: LabMethod[] = [
  {
    name: 'Stratigrafie nátěrových vrstev',
    what: 'Sled vrstev od nejstarší po nejmladší, ve výbrusu pod mikroskopem.',
    time: 'do 5 pracovních dnů',
  },
  {
    name: 'Analýza pojiva a plniva malt',
    what: 'Typ pojiva, poměr, zrnitost a mineralogické složení plniva.',
    time: 'do 7 pracovních dnů',
  },
  {
    name: 'Stanovení vodorozpustných solí',
    what: 'Obsah dusičnanů, síranů a chloridů v profilu zdiva po vrstvách.',
    time: 'do 5 pracovních dnů',
  },
  {
    name: 'Gravimetrické měření vlhkosti',
    what: 'Skutečná hmotnostní vlhkost z odvrtu, ne odhad kapacitním přístrojem.',
    time: 'do 3 pracovních dnů',
  },
  {
    name: 'Optická mikroskopie povrchů',
    what: 'Identifikace pigmentů, pojiv a struktury krust ve zvětšení až 400×.',
    time: 'do 5 pracovních dnů',
  },
  {
    name: 'Petrografické určení horniny',
    what: 'Určení typu kamene a nejbližšího dostupného lomu pro vysprávky.',
    time: 'do 10 pracovních dnů',
  },
];

export const equipment = [
  {
    group: 'Kamenická dílna Sedlec',
    items: [
      '620 m² haly',
      'Mostový jeřáb 5 t',
      'Pila na kámen 1 600 mm',
      'Mikropískovací kabina',
      'Deponie 180 t kamene',
      'Sušárna',
    ],
  },
  {
    group: 'Štukatérská dílna Praha',
    items: [
      'Modelárna 140 m²',
      'Formovna se silikonovou linkou',
      'Vakuová odvzdušňovací komora',
      'Archiv 340 historických forem',
    ],
  },
  {
    group: 'Laboratoř',
    items: [
      'Optický mikroskop 400×',
      'Analytické váhy 0,1 mg',
      'Sušárna a muflová pec',
      'Konduktometr',
      'Sada sít pro zrnitostní rozbor',
    ],
  },
  {
    group: 'Terén',
    items: [
      'Fotogrammetrická sestava',
      'Dron pro plášťové snímkování',
      'Termokamera',
      'Odvrtávací souprava pro vlhkostní profily',
      '2× montážní plošina do 22 m',
    ],
  },
];

export const values = [
  {
    title: 'Minimální nutný zásah',
    text: 'Každé odstranění původní hmoty je nevratné. Když se dá volit mezi konzervací a rekonstrukcí, volíme konzervaci — a rozdíl vysvětlíme investorovi, i když je to méně efektní.',
  },
  {
    title: 'Rozeznatelnost doplňku',
    text: 'Nový materiál se nemá vydávat za starý. Z pěti metrů má celek působit jednotně, ze dvou metrů má být poznat, co je z které doby. Doplňky zaměřujeme do dokumentace.',
  },
  {
    title: 'Reverzibilita, kde to jde',
    text: 'Preferujeme postupy, které jde v budoucnu odstranit bez poškození originálu. Ireverzibilní zásah děláme, jen když neexistuje jiná cesta — a zapíšeme proč.',
  },
  {
    title: 'Materiálová shoda',
    text: 'Vysprávky děláme ze stejné horniny, malty podle rozboru originálu, plnivo z co nejbližšího zdroje. Nejde o dogma — jde o to, aby doplněk stárnul stejnou rychlostí jako okolí.',
  },
  {
    title: 'Doložitelnost',
    text: 'Co není v dokumentaci, jako by se nestalo. Každá receptura, každý doplněk, každá odchylka od záměru se zapisuje. Zpráva se píše pro restaurátora, který přijde za padesát let.',
  },
  {
    title: 'Řekneme ne',
    text: 'Zakázku odmítneme, když je zadání technologicky špatné a investor na něm trvá. Za dvacet let se to stalo jedenáctkrát. Devětkrát nás pak zavolali zpátky.',
  },
];

export const certifications = [
  { label: 'Licence MK ČR', value: '9 licencí — kámen, štuk, polychromie, nástěnná malba' },
  { label: 'ISO 9001:2016', value: 'certifikováno od 2019, poslední audit 03/2026' },
  { label: 'Pojištění odpovědnosti', value: '30 mil. Kč, Kooperativa pojišťovna, a.s.' },
  { label: 'Členství', value: 'Asociace restaurátorů, Cech kamenosochařů ČR' },
  { label: 'Záruka', value: '60 měsíců na provedený zásah, kontroly po 2, 5 a 10 letech' },
  { label: 'Bezpečnost', value: '0 pracovních úrazů s pracovní neschopností od roku 2019' },
];
