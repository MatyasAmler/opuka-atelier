export type Job = {
  slug: string;
  title: string;
  workshop: string;
  type: string;
  salary: string;
  start: string;
  lead: string;
  day: string[];
  need: string[];
  nice: string[];
  offer: string[];
  mentor: string;
};

export const jobs: Job[] = [
  {
    slug: 'kamenik',
    title: 'Kameník do dílny',
    workshop: 'Kutná Hora – Sedlec',
    type: 'Hlavní pracovní poměr, plný úvazek',
    salary: '42 000 – 58 000 Kč hrubého podle praxe',
    start: 'Ihned nebo dohodou',
    lead: 'Hledáme člověka, který chce dělat kámen ručně a nevadí mu, že se to učí roky.',
    day: [
      'Ráno v dílně: opracování článků, repliky, přípravy na osazení.',
      'Sezónně na stavbě: osazování, vysprávky, spárování. Zhruba třetina roku.',
      'Práce podle výkresu i podle zaměřeného originálu.',
      'Kolem oběda se v dílně mluví o tom, co komu nejde. Je to součást práce.',
    ],
    need: [
      'Vyučení v oboru kameník nebo prokazatelná praxe minimálně tři roky.',
      'Práce s ruční technikou — dláto, palice, špičák. Nejen s úhlovou bruskou.',
      'Řidičský průkaz skupiny B.',
      'Zdravotní způsobilost pro práci ve výškách.',
    ],
    nice: [
      'Zkušenost s pískovcem, opukou nebo mramorem.',
      'Znalost historických úprav povrchu.',
      'Svářečský průkaz.',
    ],
    offer: [
      'Mzda uvedená výše, ne „podle dohody". Nabídku dáváme písemně po první schůzce.',
      'Pět týdnů dovolené, stravenkový paušál 120 Kč / den.',
      'Nářadí a pracovní oděv od nás, vlastní skříňku a vlastní ponk.',
      'Placené školení a kurzy — v roce 2025 jsme na vzdělávání dali 340 tis. Kč.',
      'Práci na památkách, které znáte jménem.',
    ],
    mentor: 'Pavel Strnad, mistr kameník, v ateliéru od roku 2008',
  },
  {
    slug: 'stukater',
    title: 'Štukatér',
    workshop: 'Praha 7 – Holešovice',
    type: 'Hlavní pracovní poměr, plný úvazek',
    salary: '40 000 – 54 000 Kč hrubého podle praxe',
    start: 'Od 1. listopadu 2026',
    lead: 'Modelace, formy, odlitky a tažení profilů na místě. Práce na klenbách a fasádách.',
    day: [
      'V dílně: modelace v hlíně, výroba silikonových forem, odlévání.',
      'Na stavbě: tažení profilů šablonou, osazování prvků, retuše.',
      'Práce podle historické fotografie nebo podle otisku v maltě — často bez předlohy.',
    ],
    need: [
      'Vyučení v oboru štukatér nebo umělecký sochař, případně dva roky doložené praxe.',
      'Cit pro modelaci — u pohovoru dostanete kus hlíny a jednu hodinu.',
      'Ochota jezdit na stavby po celé republice, zhruba 8 dní v měsíci.',
    ],
    nice: [
      'Zkušenost s vápenným štukem, ne jen se sádrou.',
      'Praxe s formováním složitých podkosů.',
      'Kreslení od ruky.',
    ],
    offer: [
      'Mzda uvedená výše, po roce revize podle výkonu.',
      'Pět týdnů dovolené, MHD nebo parkování v areálu.',
      'Vlastní modelářský stůl a klid na práci.',
      'Práci na barokních klenbách, kterých v Čechách nezbylo tolik, aby se dala odmítnout.',
    ],
    mentor: 'Tomáš Řehák, vedoucí štukatérské dílny',
  },
  {
    slug: 'praxe-student',
    title: 'Praxe a stáž pro studenty',
    workshop: 'Kutná Hora i Praha',
    type: 'Dohoda o provedení práce, 2–6 měsíců',
    salary: '190 Kč / hod.',
    start: 'Průběžně, nejlépe od února nebo od září',
    lead: 'Pro studenty restaurování, kamenosochařství a příbuzných oborů. Bereme dva lidi ročně, ne dvacet.',
    day: [
      'První měsíc: dílna, příprava materiálu, dokumentace. Ano, i uklízení.',
      'Dál podle toho, co vás zajímá — laboratoř, modelárna, nebo stavba.',
      'Vlastní téma na závěrečnou práci, pokud si ho přinesete, a přístup k našemu archivu.',
    ],
    need: [
      'Studium oboru restaurování, kamenosochařství, konzervování nebo dějin umění.',
      'Ochota strávit část času prací, která není zajímavá.',
      'Zájem doložený tím, co jste už dělali — stačí fotky ze školy.',
    ],
    nice: ['Vlastní nářadí, i když jen základní.', 'Řidičský průkaz.'],
    offer: [
      'Placenou praxi, ne bezplatnou stáž.',
      'Vlastního konzultanta z řad licencovaných restaurátorů.',
      'Doporučení, které něco znamená — polovina našich kameníků prošla praxí u nás.',
      'Reálnou možnost nástupu po škole.',
    ],
    mentor: 'Marek Dohnal, vedoucí kamenické dílny',
  },
];

export function getJob(slug: string): Job | undefined {
  return jobs.find((j) => j.slug === slug);
}
