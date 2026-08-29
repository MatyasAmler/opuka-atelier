export type Person = {
  slug: string;
  name: string;
  role: string;
  group: 'vedeni' | 'restauratori' | 'dilna' | 'provoz';
  licence?: string;
  since: number;
  /** Odbornost v holých faktech — bez přídavných jmen. */
  focus: string;
  /** Jedna osobní věta. Nikdy ne o „vášni pro řemeslo". */
  personal: string;
  projects: string[];
  email?: string;
  phone?: string;
};

export const PERSON_GROUPS = {
  vedeni: 'Vedení a garanti',
  restauratori: 'Restaurátoři s licencí',
  dilna: 'Dílny',
  provoz: 'Projekce a provoz',
} as const;

export const people: Person[] = [
  {
    slug: 'vojtech-sirotek',
    name: 'Vojtěch Sirotek',
    role: 'Zakladatel, restaurátor, jednatel',
    group: 'vedeni',
    licence: 'lic. MK ČR 5411/2003 — kamenné sochařské památky',
    since: 2006,
    focus:
      'Sochařská výzdoba, barokní sousoší, gotické portály. Odpovědný restaurátor u 87 akcí, z toho 24 na národních kulturních památkách.',
    personal:
      'Vyučil se kameníkem v Hořicích, teprve pak šel na AVU. Tvrdí, že v opačném pořadí to nefunguje.',
    projects: [
      'morovy-sloup-policka',
      'kostel-svateho-jakuba-kutna-hora',
      'zamek-zleby-balustrada',
    ],
    email: 'sirotek@opuka.example',
    phone: '+420 123 456 701',
  },
  {
    slug: 'hana-pilatova',
    name: 'Hana Pilátová',
    role: 'Vedoucí průzkumů a laboratoře, restaurátorka',
    group: 'vedeni',
    licence: 'lic. MK ČR 7728/2011 — omítky, štuk, nástěnná malba',
    since: 2009,
    focus:
      'Stratigrafické průzkumy, analýzy pojiv a solí, nástěnná malba. Vede laboratoř ateliéru od jejího založení v roce 2012.',
    personal:
      'Vystudovaná chemička, která přešla k restaurování přes analýzu pigmentů. Do zprávy nepustí větu bez čísla.',
    projects: ['zamek-kacina-jizni-kridlo', 'klaster-broumov-ambit', 'olsanske-hrbitovy-nahrobky'],
    email: 'pilatova@opuka.example',
    phone: '+420 123 456 711',
  },
  {
    slug: 'marek-dohnal',
    name: 'Marek Dohnal',
    role: 'Vedoucí kamenické dílny, restaurátor',
    group: 'restauratori',
    licence: 'lic. MK ČR 9104/2015 — kamenné a kamenosochařské památky',
    since: 2011,
    focus:
      'Architektonické články, repliky, kamenické úpravy povrchu. Vede dílnu v Kutné Hoře a devět kameníků.',
    personal:
      'Sbírá historická kamenická dláta. Nejstarší kus v jeho sbírce je z první poloviny 19. století a pořád se s ním dá pracovat.',
    projects: ['vlassky-dvur-arkyr', 'vodarenska-vez-kolin', 'dum-u-zlateho-jelena-praha'],
    email: 'dohnal@opuka.example',
  },
  {
    slug: 'tomas-rehak',
    name: 'Tomáš Řehák',
    role: 'Vedoucí štukatérské dílny, restaurátor',
    group: 'restauratori',
    licence: 'lic. MK ČR 8830/2013 — štuková výzdoba',
    since: 2013,
    focus:
      'Štuková modelace, tažení profilů, formy a odlitky. Pražská dílna v Holešovicích, čtyři štukatéři.',
    personal:
      'Před ateliérem dělal deset let jevištní výpravu. Říká, že rozdíl je hlavně v tom, že štuk musí vydržet.',
    projects: ['kaple-svate-anny-sedlec', 'klaster-broumov-ambit'],
    email: 'rehak@opuka.example',
  },
  {
    slug: 'eva-koudelkova',
    name: 'Eva Koudelková',
    role: 'Restaurátorka — polychromie a povrchové úpravy',
    group: 'restauratori',
    licence: 'lic. MK ČR 9877/2018 — polychromovaná díla',
    since: 2016,
    focus:
      'Polychromie na kameni a dřevě, zlacení, konzervace nálezových situací. Odkryv v Kutné Hoře vedla od první sondy.',
    personal:
      'Devět měsíců pracovala na jednom metru čtverečním portálu. Považuje to za dobře strávený rok.',
    projects: ['kostel-svateho-jakuba-kutna-hora', 'klaster-broumov-ambit'],
  },
  {
    slug: 'jiri-vanek',
    name: 'Jiří Vaněk',
    role: 'Restaurátor — kámen',
    group: 'restauratori',
    licence: 'lic. MK ČR 10241/2020 — kamenné památky',
    since: 2014,
    focus: 'Konzervace zdiva, spárování, hradní architektura. Vede sezónní práce na Lipnici.',
    personal:
      'Během sezóny bydlí v maringotce pod hradem. Tvrdí, že jinak by nepoznal, jak zeď reaguje na počasí.',
    projects: ['hrad-lipnice-obvodove-zdivo', 'vodarenska-vez-kolin'],
  },
  {
    slug: 'pavel-strnad',
    name: 'Pavel Strnad',
    role: 'Mistr kameník',
    group: 'dilna',
    since: 2008,
    focus: 'Ruční opracování, repliky architektonických článků, historické úpravy povrchu.',
    personal:
      'V ateliéru nejdéle ze všech kromě zakladatele. Zaučil jedenáct učňů, sedm z nich v oboru zůstalo.',
    projects: ['zamek-zleby-balustrada', 'vlassky-dvur-arkyr'],
  },
  {
    slug: 'klara-bendova',
    name: 'Klára Bendová',
    role: 'Projekce, rozpočty, zadávací řízení',
    group: 'provoz',
    since: 2017,
    focus:
      'Restaurátorské záměry, výkazy výměr, jednání s orgány památkové péče, administrace dotačních titulů.',
    personal: 'Bývalá referentka odboru památkové péče. Ví, jak vypadá spis z druhé strany.',
    projects: ['klaster-broumov-ambit', 'zamek-kacina-jizni-kridlo'],
    email: 'bendova@opuka.example',
    phone: '+420 123 456 721',
  },
  {
    slug: 'daniel-hruby',
    name: 'Daniel Hrubý',
    role: 'Přípravář staveb, BOZP',
    group: 'provoz',
    since: 2019,
    focus: 'Lešení, logistika, koordinace s generálními dodavateli, bezpečnost práce ve výškách.',
    personal: 'Za sedm let na stavbách ateliéru žádný pracovní úraz s pracovní neschopností.',
    projects: ['morovy-sloup-policka', 'hrad-lipnice-obvodove-zdivo'],
    email: 'hruby@opuka.example',
  },
];

export function peopleByGroup(group: Person['group']): Person[] {
  return people.filter((p) => p.group === group);
}

/** Kontaktní osoby podle agendy — pro stránku Kontakt. */
export const contactRoutes = [
  {
    agenda: 'Poptávka a nabídky',
    person: 'klara-bendova',
    note: 'Zadávací řízení, výkazy výměr, cenové nabídky, dotační tituly.',
  },
  {
    agenda: 'Odborné konzultace',
    person: 'vojtech-sirotek',
    note: 'Metodika, sporné technologie, druhý názor na cizí projekt.',
  },
  {
    agenda: 'Průzkumy a laboratoř',
    person: 'hana-pilatova',
    note: 'Objednávka rozborů, stratigrafie, analýzy solí a pojiv.',
  },
  {
    agenda: 'Práce v dílně',
    person: 'marek-dohnal',
    note: 'Nábor, praxe studentů, exkurze, spolupráce se školami.',
  },
] as const;
