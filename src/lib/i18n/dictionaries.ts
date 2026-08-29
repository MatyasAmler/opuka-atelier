import type { Locale } from './config';

const cs = {
  nav: {
    skipToContent: 'Přejít na obsah',
    primary: 'Hlavní navigace',
    footer: 'Patička',
    breadcrumb: 'Drobečková navigace',
    menu: 'Menu',
    close: 'Zavřít',
    open: 'Otevřít menu',
    home: 'Domů',
  },
  theme: {
    label: 'Motiv',
    toLight: 'Přepnout na světlý motiv',
    toDark: 'Přepnout na tmavý motiv',
  },
  actions: {
    inquiry: 'Nezávazná poptávka',
    allProjects: 'Všechny realizace',
    detail: 'Detail akce',
    readMore: 'Číst dál',
    print: 'Vytisknout referenční list',
    back: 'Zpět',
    call: 'Zavolat',
    email: 'Napsat e-mail',
  },
  filters: {
    title: 'Filtr realizací',
    type: 'Typ památky',
    technology: 'Technologie',
    year: 'Rok dokončení',
    all: 'Vše',
    reset: 'Zrušit filtr',
    resultsOne: 'realizace',
    resultsFew: 'realizace',
    resultsMany: 'realizací',
    emptyTitle: 'Pro tuhle kombinaci nemáme akci',
    emptyBody:
      'Nedělali jsme zatím nic, co by odpovídalo všem zvoleným parametrům současně. Zkuste ubrat jedno kritérium — nebo nám rovnou napište, co řešíte.',
  },
  pagination: {
    label: 'Stránkování',
    prev: 'Předchozí',
    next: 'Další',
    page: 'Stránka',
    of: 'z',
    goTo: 'Přejít na stránku',
  },
  form: {
    required: 'povinné',
    optional: 'nepovinné',
    submit: 'Odeslat poptávku',
    sending: 'Odesíláme…',
    successTitle: 'Poptávka odeslána',
    successBody:
      'Ozveme se do dvou pracovních dnů. Pokud je to naléhavé, zavolejte rovnou — číslo najdete níž.',
    errorTitle: 'Odeslání se nepovedlo',
    errorBody: 'Zkuste to prosím znovu, nebo nám napište přímo na',
    errorsSummary: 'Formulář obsahuje chyby',
    charactersLeft: 'znaků zbývá',
  },
  meta: {
    published: 'Publikováno',
    readingTime: 'Čtení',
    minutes: 'min',
    author: 'Autor',
    category: 'Rubrika',
    year: 'Rok',
    client: 'Investor',
    location: 'Lokalita',
    protection: 'Ochrana',
    code: 'Číslo akce',
  },
  misc: {
    relatedProjects: 'Související akce',
    relatedArticles: 'Další texty',
    inThisSection: 'Na této stránce',
    scrollProgress: 'Postup čtení',
    licenced: 'Držitel licence MK ČR',
    since: 'V ateliéru od',
  },
} as const;

export type Dictionary = typeof cs;

const dictionaries: Record<Locale, Dictionary> = { cs };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
