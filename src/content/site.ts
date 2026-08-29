/**
 * Základní údaje o značce a firmě. Jediný zdroj pravdy pro patičku,
 * kontakt, JSON-LD i metadata. Vše ostatní si to odsud tahá.
 */

export const site = {
  name: 'OPUKA',
  legalName: 'OPUKA s.r.o.',
  tagline: 'Ateliér pro obnovu kamene a omítek',
  claim: 'Restaurování je řemeslo s laboratoří.',
  description:
    'Restaurátorský a kamenický ateliér se sídlem v Kutné Hoře. Restaurátorské průzkumy, obnova kamene, historických omítek a štuku. 214 dokončených akcí, 9 licencí Ministerstva kultury ČR.',
  founded: 2006,
  locale: 'cs-CZ',
  lang: 'cs',
  /**
   * Firemní údaje jsou ilustrační — OPUKA je studie, ne existující firma.
   * Identifikátory jsou proto voleny tak, aby nemohly nikam vést:
   * IČO neprojde kontrolním součtem, telefon má předvolbu 1xx, která není
   * v ČR přidělena účastnickým číslům, a doména `.example` je podle RFC 2606
   * trvale vyhrazená pro dokumentaci a nelze ji registrovat.
   * Číslo účtu ani datová schránka na webu nejsou vůbec.
   */
  ico: '12345678',
  dic: 'CZ12345678',
  invoiceTerms: 'Splatnost 30 dnů od doručení',
  insurance: '30 mil. Kč, Kooperativa pojišťovna',
  warrantyMonths: 60,

  contact: {
    phone: '+420 123 456 789',
    phoneHref: '+420123456789',
    email: 'atelier@opuka.example',
    inquiryEmail: 'poptavky@opuka.example',
    careersEmail: 'dilna@opuka.example',
  },

  workshops: [
    {
      id: 'kutna-hora',
      name: 'Kamenická dílna a sídlo',
      street: 'Zámecká 214/8',
      city: 'Kutná Hora – Sedlec',
      zip: '284 03',
      note: 'Dílna 620 m², laboratoř, deponie kamene.',
      hours: 'Po–Pá 7:00–15:30, návštěvu domluvte předem',
      geo: { lat: 49.9612, lng: 15.2896 },
    },
    {
      id: 'praha',
      name: 'Štukatérská dílna',
      street: 'Jateční 1530/33',
      city: 'Praha 7 – Holešovice',
      zip: '170 00',
      note: 'Modelárna, formovna, odlitky.',
      hours: 'Po–Pá 8:00–16:00',
      geo: { lat: 50.1051, lng: 14.4463 },
    },
  ],

  stats: [
    { value: 214, label: 'dokončených akcí', note: 'od roku 2006' },
    { value: 61, label: 'národních kulturních památek', note: 'z toho 3 v UNESCO' },
    {
      value: 9,
      label: 'licencí Ministerstva kultury',
      note: 'kámen, štuk, polychromie',
    },
    { value: 26, label: 'lidí v ateliéru', note: 'z toho 16 v dílnách' },
  ],
} as const;

/** Segmenty návštěvníků — rozcestník na domovské stránce. */
export const audiences = [
  {
    id: 'investor',
    label: 'Jsem investor nebo správce památky',
    lead: 'Potřebujete doložit kvalifikaci, reference a licence do zadávacího řízení.',
    body: 'Každou akci máme popsanou tak, jak ji potřebujete do nabídky: investor, rozsah v m², technologie, doba, odpovědný restaurátor a číslo licence. Stránka realizace je připravená k tisku.',
    href: '/realizace',
    cta: 'Projít realizace',
  },
  {
    id: 'architekt',
    label: 'Jsem architekt nebo projektant',
    lead: 'Potřebujete partnera, kterého unesete v projektové dokumentaci.',
    body: 'Restaurátorský průzkum děláme před projektem, ne po něm. Ukážeme vám metodiku, vlastní laboratoř a přesně to, čím se zásah provádí — od pojiva malty po způsob spárování.',
    href: '/remeslo',
    cta: 'Metodika obnovy',
  },
  {
    id: 'vlastnik',
    label: 'Vlastním dům nebo objekt v památkové zóně',
    lead: 'Dostali jste závazné stanovisko a nevíte, co teď.',
    body: 'Provedeme vás od prvního ohledání po předání. Řekneme, co je nutné, co počká a co byste dělat neměli. Bez toho, abychom vám prodávali víc, než potřebujete.',
    href: '/sluzby',
    cta: 'Jak to probíhá',
  },
] as const;
