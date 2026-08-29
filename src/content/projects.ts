import type { StaticImageData } from 'next/image';

import jakub from '@/assets/img/r-jakub-kutna-hora.jpg';
import kacina from '@/assets/img/r-kacina.jpg';
import policka from '@/assets/img/r-policka-sloup.jpg';
import vlasskyDvur from '@/assets/img/r-vlassky-dvur.jpg';
import sedlec from '@/assets/img/r-sedlec-kaple.jpg';
import zlatyJelen from '@/assets/img/r-zlaty-jelen.jpg';
import olsany from '@/assets/img/r-olsany.jpg';
import lipnice from '@/assets/img/r-lipnice.jpg';
import broumov from '@/assets/img/r-broumov.jpg';
import chrudim from '@/assets/img/r-chrudim.jpg';
import kolin from '@/assets/img/r-kolin-vez.jpg';
import zleby from '@/assets/img/r-zleby.jpg';

export const MONUMENT_TYPES = {
  sakralni: 'Sakrální stavby',
  svetska: 'Světské stavby',
  drobna: 'Drobná architektura',
  'verejny-prostor': 'Veřejný prostor',
} as const;

export const TECHNOLOGIES = {
  kamen: 'Restaurování kamene',
  stuk: 'Štuk a modelace',
  omitka: 'Historické omítky',
  zdivo: 'Konzervace zdiva',
  kov: 'Kovové prvky',
} as const;

export type MonumentType = keyof typeof MONUMENT_TYPES;
export type Technology = keyof typeof TECHNOLOGIES;

export type ProjectSection = {
  /** Krátký monospace nadpis v popisovém sloupci. */
  kicker: string;
  title: string;
  body: string[];
};

export type Project = {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  location: string;
  year: number;
  client: string;
  protection: string;
  monumentType: MonumentType;
  technologies: Technology[];
  image: StaticImageData;
  imageAlt: string;
  /** Perex do karty i do meta description. Max ~180 znaků. */
  summary: string;
  facts: { label: string; value: string }[];
  sections: ProjectSection[];
  outcome: string[];
  quote?: { text: string; author: string; role: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'kostel-svateho-jakuba-kutna-hora',
    code: 'AK-198',
    title: 'Kostel svatého Jakuba, Kutná Hora',
    subtitle: 'Obnova severního portálu a kamenných článků presbytáře',
    location: 'Kutná Hora',
    year: 2024,
    client: 'Římskokatolická farnost — arciděkanství Kutná Hora',
    protection: 'Národní kulturní památka, UNESCO',
    monumentType: 'sakralni',
    technologies: ['kamen', 'zdivo'],
    image: jakub,
    imageAlt: 'Detail kamenného reliéfu ve stěně kostela s patrnou strukturou zvětralého pískovce',
    summary:
      'Pod třemi vrstvami přemaleb z 19. a 20. století se na portálu z roku 1497 dochovala původní polychromie. Zásah jsme kvůli tomu přepsali za pochodu.',
    facts: [
      { label: 'Investor', value: 'Farnost Kutná Hora' },
      { label: 'Rozsah', value: '86 m² kamenných ploch, 1 portál' },
      { label: 'Doba realizace', value: '14 měsíců (03/2023 – 05/2024)' },
      { label: 'Rozpočtová kategorie', value: '5–10 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Vojtěch Sirotek, lic. MK ČR 5411/2003' },
      { label: 'Materiál', value: 'Kutnohorský vápnitý pískovec, opuka' },
      { label: 'Dotační titul', value: 'Program záchrany architektonického dědictví' },
    ],
    sections: [
      {
        kicker: 'Stav 2022',
        title: 'Portál držel na injektáži z osmdesátých let',
        body: [
          'Severní portál byl naposledy opravován v roce 1984 cementovou injektáží a plombami z umělého kamene na bázi bílého cementu. Cement je tvrdší a méně propustný než okolní pískovec — vlhkost, která jím nemohla projít, se čtyřicet let hromadila v původním materiálu za plombou a rozrušovala ho zevnitř.',
          'Při vstupním ohledání jsme napočítali 41 uvolněných článků, z toho 6 v havarijním stavu nad hlavním vstupem. Kamenná kružba v tympanonu ztratila přibližně třetinu profilace.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Sonda ukázala polychromii z roku 1497',
        body: [
          'Stratigrafický průzkum na 14 místech odhalil pod novodobými nátěry souvislou vrstvu původní polychromie — okrová podmalba, azurit v záhybech drapérie, zlacení na plátkovém podkladu. Laboratoř potvrdila vaječnou temperu a pigmenty odpovídající konci 15. století.',
          'To zásadně změnilo zadání. Původní projekt počítal s očištěním a hydrofobizací. Ve spolupráci s Národním památkovým ústavem jsme záměr přepsali na konzervaci nálezu a prezentaci ve dvou zkušebních polích.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Odsolení, plomby z lomového kamene, vápenné spárování',
        body: [
          'Cementové plomby jsme mechanicky odstranili bez rázových nástrojů. Následovalo šestitýdenní odsolení zábalem z buničiny a demineralizované vody, se čtyřmi výměnami a průběžným měřením vodivosti výluhu.',
          'Chybějící profilaci jsme doplnili vysprávkami z kutnohorského pískovce z historického lomu v Bílém Podolí — stejná hornina, stejná zrnitost, jen o 130 let mladší lom. Spárování vápennou maltou s hydraulickou přísadou v poměru 1:2,5, bez cementu. Polychromii jsme zpevnili roztokem esteru kyseliny křemičité a ponechali v nálezovém stavu.',
        ],
      },
    ],
    outcome: [
      'Odkryta a konzervována původní polychromie z roku 1497 na ploše 6,4 m²',
      'Nahrazeno 41 cementových plomb vysprávkami z původní horniny',
      'Vlhkost v konstrukci snížena z 8,2 % na 3,1 % hmotnostních',
      'Restaurátorská zpráva o 214 stranách předána NPÚ a farnosti',
    ],
    quote: {
      text: 'Přišli s tím, že to, co jsme si objednali, se dělat nemá. A doložili proč. To se v této branži nestává často.',
      author: 'Mgr. Jan Uhlíř',
      role: 'arciděkan, Římskokatolická farnost Kutná Hora',
    },
    featured: true,
  },
  {
    slug: 'zamek-kacina-jizni-kridlo',
    code: 'AK-186',
    title: 'Zámek Kačina',
    subtitle: 'Restaurování empírové fasády jižního křídla',
    location: 'Svatý Mikuláš u Kutné Hory',
    year: 2023,
    client: 'Národní zemědělské muzeum, s.p.o.',
    protection: 'Národní kulturní památka',
    monumentType: 'svetska',
    technologies: ['omitka', 'stuk', 'kamen'],
    image: kacina,
    imageAlt: 'Klasicistní zámecká fasáda s pilastry a římsami v denním světle',
    summary:
      'Empírová fasáda z let 1802–1822 přišla v 70. letech o původní vápennou omítku. Vrátili jsme jí ji — včetně recepturní shody s dochovaným fragmentem.',
    facts: [
      { label: 'Investor', value: 'Národní zemědělské muzeum' },
      { label: 'Rozsah', value: '1 240 m² fasády, 34 bm kordonové římsy' },
      { label: 'Doba realizace', value: '11 měsíců (02/2022 – 12/2023)' },
      { label: 'Rozpočtová kategorie', value: 'nad 10 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Hana Pilátová, lic. MK ČR 7728/2011' },
      { label: 'Materiál', value: 'Vápenná omítka, umělý mramor, hořický pískovec' },
      {
        label: 'Zadávací řízení',
        value: 'Otevřené nadlimitní, hodnoceno 60 % cena / 40 % kvalita',
      },
    ],
    sections: [
      {
        kicker: 'Stav 2021',
        title: 'Břízolit místo vápna',
        body: [
          'Fasádu jižního křídla pokrývala celoplošná břízolitová omítka z roku 1976, nanesená přímo na původní podklad bez odstranění. Pod ní zůstala uzavřená vápenná omítka Schmidtovy dílny, která bez odvětrání zvlhla a v pásu do výšky 1,8 m zcela ztratila soudržnost.',
          'Profilace kordonové římsy byla při aplikaci břízolitu setřena — z původního čtyřdílného profilu zbyl v roce 2021 dvoudílný náznak.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Fragment za svodem dal recepturu',
        body: [
          'Za dešťovým svodem u východního nároží se dochoval fragment původní omítky o velikosti zhruba 40 × 60 cm, chráněný před povětrností. Rozbor určil pojivo, plnivo i frakci: vzdušné vápno, křemičitý písek z Labe, poměr 1:3, maximální zrno 2 mm.',
          'Podle nálezu jsme namíchali 11 zkušebních vzorků a nechali je půl roku zrát na zkušební ploše na severní straně. Vybraný vzorek se od originálu liší barevností o hodnotu ΔE 1,8 — pod prahem, který lidské oko rozliší.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Šablonování na místě, ne odlitky',
        body: [
          'Kordonovou římsu jsme táhli šablonou přímo na fasádě, tak jak vznikla. Odlitky by byly rychlejší, ale ztratily by drobné nepravidelnosti, které dělají rozdíl mezi obnovenou a nově vyrobenou fasádou.',
          'Kamenné články portálu a soklu z hořického pískovce jsme restaurovali na místě, s výjimkou čtyř vázových nástavců, které bylo nutné snést do dílny. Jeden z nich byl doplněn kopií — originál je uložen v depozitáři muzea.',
        ],
      },
    ],
    outcome: [
      '1 240 m² fasády v původní vápenné technologii, bez cementu',
      'Obnovena čtyřdílná profilace kordonové římsy podle nálezu',
      'Barevná odchylka od dochovaného fragmentu ΔE 1,8',
      'Předáno v termínu, cena o 4 % pod smluvní částkou',
    ],
    quote: {
      text: 'Cenili jsme si, že si vzali půl roku na zrání vzorků, i když je to zdrželo. Výsledek je na tom vidět.',
      author: 'Ing. Petra Holanová',
      role: 'vedoucí správy objektu, Národní zemědělské muzeum',
    },
    featured: true,
  },
  {
    slug: 'morovy-sloup-policka',
    code: 'AK-171',
    title: 'Mariánský sloup, Polička',
    subtitle: 'Komplexní restaurování barokního sousoší',
    location: 'Polička',
    year: 2022,
    client: 'Město Polička',
    protection: 'Národní kulturní památka',
    monumentType: 'drobna',
    technologies: ['kamen'],
    image: policka,
    imageAlt: 'Barokní pískovcová socha na vrcholu sloupu proti obloze',
    summary:
      'Sousoší z let 1727–1731 se dvaceti figurami. Nejnáročnější byla socha svatého Šebestiána — ta se rozpadala pod rukama.',
    facts: [
      { label: 'Investor', value: 'Město Polička' },
      { label: 'Rozsah', value: '20 figur, sloup výšky 22 m, balustráda 48 bm' },
      { label: 'Doba realizace', value: '26 měsíců (09/2020 – 11/2022)' },
      { label: 'Rozpočtová kategorie', value: 'nad 10 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Vojtěch Sirotek, lic. MK ČR 5411/2003' },
      { label: 'Materiál', value: 'Jemnozrnný pískovec, typ Božanov' },
      { label: 'Dotační titul', value: 'Program záchrany architektonického dědictví, 78 %' },
    ],
    sections: [
      {
        kicker: 'Stav 2019',
        title: 'Sádrování ze 30. let se chovalo jako klín',
        body: [
          'Poslední velká oprava proběhla v roce 1936 a použila sádrové doplňky. Sádra při vlhnutí zvětšuje objem — za osmdesát let vytvořila v původním kameni síť trhlin, které vedly vodu přesně tam, kam neměla.',
          'Socha svatého Šebestiána měla degradovanou povrchovou vrstvu do hloubky 12 mm. Při zkušebním dotyku se odlupovaly šupiny o velikosti dlaně.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Sírany, ne mechanika',
        body: [
          'Analýza výluhů prokázala síranovou korozi — spalování uhlí v 20. století proměnilo povrchový uhličitan vápenatý na sádrovec, který má jiný objem a jinou pevnost. Poškození tedy nebylo mechanické, ale chemické, a čištění tlakem by ho jen urychlilo.',
          'Georadarem jsme prověřili jádro sloupu. Ukázalo se, že vnitřní kamenné jádro je duté ve dvou úrovních — pravděpodobně původní stavební úprava pro odlehčení, ne porucha.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Zpevnění před čištěním, ne naopak',
        body: [
          'U Šebestiána jsme obrátili obvyklé pořadí: nejdřív jsme povrch zpevnili esterem kyseliny křemičité ve třech aplikacích, teprve po vyzrání jsme čistili. Kdybychom čistili dřív, sundali bychom sochu spolu s krustou.',
          'Chybějící části — prsty levé ruky u tří figur, atributy u dvou — jsme doplnili z božanovského pískovce z aktivního lomu. Doplňky jsou v kameni datované a v dokumentaci zaměřené, aby budoucí restaurátor věděl, co je z roku 1731 a co z roku 2022.',
        ],
      },
    ],
    outcome: [
      'Zachráněna socha sv. Šebestiána, u které byla zvažována náhrada kopií',
      'Odstraněno 34 sádrových doplňků z roku 1936',
      'Všechny nové doplňky signované a zaměřené pro budoucí zásah',
      'Sloup převzat bez výhrad, památkový dohled NPÚ ÚOP Pardubice',
    ],
    quote: {
      text: 'Šebestián byl odepsaný. Měli jsme v rozpočtu položku na kopii. Nakonec jsme ji nepotřebovali.',
      author: 'Ing. Martin Kozáček',
      role: 'vedoucí odboru investic, Město Polička',
    },
    featured: true,
  },
  {
    slug: 'vlassky-dvur-arkyr',
    code: 'AK-207',
    title: 'Vlašský dvůr, Kutná Hora',
    subtitle: 'Konzervace gotického arkýře kaple',
    location: 'Kutná Hora',
    year: 2025,
    client: 'Město Kutná Hora',
    protection: 'Národní kulturní památka, UNESCO',
    monumentType: 'svetska',
    technologies: ['kamen', 'zdivo'],
    image: vlasskyDvur,
    imageAlt: 'Kamenný arkýř gotické stavby s prořezávanou kružbou',
    summary:
      'Arkýř kaple Panny Marie je z velké části novogotická rekonstrukce z roku 1898. Rozhodovali jsme, co je originál a co už je památka na opravu.',
    facts: [
      { label: 'Investor', value: 'Město Kutná Hora' },
      { label: 'Rozsah', value: '1 arkýř, 62 kamenných článků' },
      { label: 'Doba realizace', value: '8 měsíců (04/2024 – 01/2025)' },
      { label: 'Rozpočtová kategorie', value: '1–5 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Marek Dohnal, lic. MK ČR 9104/2015' },
      { label: 'Materiál', value: 'Kutnohorský pískovec, opuka' },
      { label: 'Zadávací řízení', value: 'Zjednodušené podlimitní' },
    ],
    sections: [
      {
        kicker: 'Stav 2023',
        title: 'Dvě vrstvy historie ve stejné konstrukci',
        body: [
          'Arkýř prošel v roce 1898 rozsáhlou novogotickou obnovou pod vedením Ludvíka Láblera. Zhruba 60 % viditelných článků pochází z ní, ne ze 14. století. Obě vrstvy jsou přitom už dnes samy o sobě památkou.',
          'Nejhůř na tom byly Láblerovy články — jeho dílna použila měkčí kámen z jiného lomu, který za 125 let zvětral víc než gotický originál za 500 let.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Petrografie oddělila obě etapy',
        body: [
          'Petrografický rozbor 18 vzorků jednoznačně rozdělil články do dvou skupin podle původu horniny. Výsledek jsme promítli do výkresu, který se stal podkladem pro rozhodování s památkáři: co konzervovat v nálezovém stavu a co lze doplnit.',
          'Zvlášť jsme řešili osm článků, u kterých se obě etapy prolínají — gotický blok s Láblerovým doplňkem. Ty jsme ponechali beze změny.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Konzervace, ne rekonstrukce',
        body: [
          'Volili jsme minimální zásah. Vyčištění vodní mlhou, odsolení tam, kde vodivost výluhu překročila 400 µS/cm, zpevnění degradovaných partií a plastická retuš jen v místech, kde chybějící hmota ohrožovala odtok vody.',
          'Nedoplňovali jsme chybějící kraby ani fiály. Arkýř dnes vypadá starší než po roce 1898 — a to je správně.',
        ],
      },
    ],
    outcome: [
      'Rozlišeny a zdokumentovány dvě stavební etapy (1360–1380 a 1898)',
      'Zásah omezen na konzervaci, žádná tvarová rekonstrukce',
      'Vytvořen digitální model arkýře pro následnou péči (fotogrammetrie, 480 snímků)',
      'Nastaven plán kontrol po 2, 5 a 10 letech',
    ],
  },
  {
    slug: 'kaple-svate-anny-sedlec',
    code: 'AK-194',
    title: 'Kaple svaté Anny, Sedlec',
    subtitle: 'Obnova štukové výzdoby klenby',
    location: 'Kutná Hora – Sedlec',
    year: 2024,
    client: 'Římskokatolická farnost Kutná Hora – Sedlec',
    protection: 'Kulturní památka',
    monumentType: 'sakralni',
    technologies: ['stuk', 'omitka'],
    image: sedlec,
    imageAlt: 'Bílá klenba s bohatou štukovou výzdobou a profilovanými žebry',
    summary:
      'Zatékání střechou zničilo třetinu štukového dekoru. Chybějící části jsme modelovali podle fotografie z roku 1963 a podle otisků v maltě.',
    facts: [
      { label: 'Investor', value: 'Farnost Kutná Hora – Sedlec' },
      { label: 'Rozsah', value: '178 m² klenby, 96 bm profilovaných pásů' },
      { label: 'Doba realizace', value: '9 měsíců (05/2023 – 02/2024)' },
      { label: 'Rozpočtová kategorie', value: '1–5 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Tomáš Řehák, lic. MK ČR 8830/2013' },
      { label: 'Materiál', value: 'Vápenný štuk, sádrová modelace na formy' },
      { label: 'Dotační titul', value: 'Havarijní program MK ČR' },
    ],
    sections: [
      {
        kicker: 'Stav 2022',
        title: 'Třicet let zatékání',
        body: [
          'Poškozená krytina nad jižním polem klenby zatékala prokazatelně od roku 1991. Voda rozpustila vápenné pojivo štuku, dekor v ploše asi 34 m² se ztratil úplně, další desítky metrů profilace byly bez soudržnosti.',
          'Klenba přitom staticky držela — problém byl výhradně v povrchové vrstvě.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Fotografie z roku 1963 a otisky v maltě',
        body: [
          'V archivu NPÚ jsme dohledali fotodokumentaci z roku 1963, na které je dekor kompletní. Snímky jsme fotogrammetricky rektifikovali a vynesli do výkresu v měřítku 1:1.',
          'Druhým zdrojem byla samotná klenba: v podkladní maltě zůstaly negativní otisky odpadlých prvků. Kombinace obou zdrojů umožnila rekonstrukci bez dohadování.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Modelace na místě podle šablon',
        body: [
          'Profilované pásy jsme táhli šablonou přímo na klenbě. Volné prvky — rozety, akantové listy, festony — jsme modelovali v pražské dílně, odlévali do silikonových forem a osazovali na místě.',
          'Materiálově jsme zůstali u vápenného štuku s příměsí mramorové moučky podle rozboru originálu. Sádra se použila jen na formy, ne do konstrukce.',
        ],
      },
    ],
    outcome: [
      'Rekonstruováno 34 m² zcela ztraceného štukového dekoru',
      'Zpevněno 96 bm profilovaných pásů bez výměny',
      'Zdrojová dokumentace (výkres 1:1) předána farnosti pro budoucí zásahy',
      'Souběžně opravena krytina — bez toho by práce neměla smysl',
    ],
    quote: {
      text: 'Řekli nám rovnou, že bez opravy střechy do toho nepůjdou. Bylo to nepříjemné a bylo to správně.',
      author: 'P. Marek Sedláček',
      role: 'farář, Kutná Hora – Sedlec',
    },
  },
  {
    slug: 'dum-u-zlateho-jelena-praha',
    code: 'AK-183',
    title: 'Dům U Zlatého jelena, Praha 1',
    subtitle: 'Obnova opukového soklu a renesančního portálu',
    location: 'Praha 1 – Malá Strana',
    year: 2023,
    client: 'Soukromý vlastník',
    protection: 'Kulturní památka, Pražská památková rezervace',
    monumentType: 'svetska',
    technologies: ['kamen', 'omitka'],
    image: zlatyJelen,
    imageAlt: 'Kamenné ostění okna měšťanského domu s profilovaným rámem',
    summary:
      'Nejmenší zakázka, kterou v přehledu uvádíme. Ukazuje, jak vypadá práce pro soukromého vlastníka, který ji platí ze svého.',
    facts: [
      { label: 'Investor', value: 'Soukromý vlastník' },
      { label: 'Rozsah', value: '1 portál, 22 bm opukového soklu' },
      { label: 'Doba realizace', value: '4 měsíce (06/2023 – 09/2023)' },
      { label: 'Rozpočtová kategorie', value: '500 tis. – 1 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Marek Dohnal, lic. MK ČR 9104/2015' },
      { label: 'Materiál', value: 'Bílá opuka, vápenná omítka' },
      { label: 'Poznámka', value: 'Bez dotace, plně z prostředků vlastníka' },
    ],
    sections: [
      {
        kicker: 'Stav 2023',
        title: 'Sokl vzlínal a omítka se sypala',
        body: [
          'Opukový sokl v úrovni chodníku byl trvale zavlhčený vzlínající vodou a zasolený posypovou solí. Opuka je na sůl mimořádně citlivá — rozpadá se po vrstvách jako listové těsto.',
          'Renesanční portál z roku 1583 byl ve výrazně lepším stavu, ale nesl čtyři vrstvy olejových nátěrů z 20. století, které bránily odparu.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Vlastníkovi jsme doporučili méně, než chtěl',
        body: [
          'Vlastník původně poptával kompletní obnovu celé uliční fasády. Po ohledání jsme doporučili udělat letos jen sokl a portál, fasádu odložit o dva roky a nejdřív vyřešit odvodnění chodníku, na které mělo dojít při rekonstrukci ulice.',
          'Bez toho by nová omítka do tří let dopadla stejně jako ta stará.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Odsolení, výměna nejhorších kvádrů, sanační omítka',
        body: [
          'Sokl jsme odsolili zábalem, sedm nejvíce degradovaných kvádrů vyměnili za opuku z lomu Přední Kopanina. Zbytek zůstal původní.',
          'Olejové nátěry z portálu jsme snímali obklady, ne rozpouštědly nanášenými plošně. Pod nimi se objevila původní kamenická úprava povrchu — jemné zubákování, které bylo posledních sto let neviditelné.',
        ],
      },
    ],
    outcome: [
      'Zakázka záměrně zúžena z fasády na sokl a portál — úspora vlastníkovi 1,4 mil. Kč',
      'Odkryta původní kamenická úprava povrchu portálu (zubákování)',
      'Vyměněno 7 kvádrů z 34 — zbytek zachován',
      'Vlastník má písemné doporučení, kdy a v jakém pořadí pokračovat',
    ],
    quote: {
      text: 'Odmítli mi vzít práci za milion a půl s odůvodněním, že by byla k ničemu. Od té doby je volám na všechno.',
      author: 'Ing. arch. Tomáš Weiss',
      role: 'vlastník objektu',
    },
  },
  {
    slug: 'olsanske-hrbitovy-nahrobky',
    code: 'AK-152',
    title: 'Olšanské hřbitovy, Praha',
    subtitle: 'Restaurování souboru náhrobků II. oddělení',
    location: 'Praha 3 – Žižkov',
    year: 2021,
    client: 'Správa pražských hřbitovů',
    protection: 'Kulturní památka',
    monumentType: 'drobna',
    technologies: ['kamen', 'kov'],
    image: olsany,
    imageAlt: 'Kamenná náhrobní socha truchlícího anděla na hřbitově',
    summary:
      'Jedenáct náhrobků z let 1861–1904, každý z jiné kombinace materiálů. Zakázka, u které bylo nejtěžší určit pořadí.',
    facts: [
      { label: 'Investor', value: 'Správa pražských hřbitovů' },
      { label: 'Rozsah', value: '11 náhrobků, 4 litinové mříže' },
      { label: 'Doba realizace', value: '13 měsíců (10/2020 – 11/2021)' },
      { label: 'Rozpočtová kategorie', value: '1–5 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Hana Pilátová, lic. MK ČR 7728/2011' },
      { label: 'Materiál', value: 'Mramor, žula, pískovec, litina, bronz' },
      { label: 'Zadávací řízení', value: 'Zjednodušené podlimitní' },
    ],
    sections: [
      {
        kicker: 'Stav 2020',
        title: 'Pět materiálů, pět různých poruch',
        body: [
          'Soubor obsahoval carrarský mramor s biologickým napadením, žulu s uvolněnými spoji, pískovec s krustou, litinu s korozí a bronzové plastiky s nestabilní patinou. Každý materiál vyžadoval jiné čištění — a některá čištění by sousednímu materiálu uškodila.',
          'Tři náhrobky byly staticky nestabilní a hrozilo jejich převrácení.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Nejdřív statika, pak estetika',
        body: [
          'Vytvořili jsme matici materiálů a metod, která jednoznačně určila, co se smí dělat na kterém prvku a v jakém pořadí, aby se nekřížily rizikové kroky.',
          'U bronzů rozbor ukázal, že tmavá vrstva není koroze, ale záměrná patina z doby vzniku. Zůstala.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Stabilizace, čištění po materiálech, vosková ochrana kovů',
        body: [
          'Nestabilní náhrobky jsme rozebrali, obnovili základovou spáru a znovu osadili na olověné podložky. Mramor jsme čistili biocidním obkladem, žulu jen párou, pískovec vodní mlhou.',
          'Litinu jsme mechanicky odrezili, ošetřili tříslovinovým konvertorem a opatřili mikrokrystalickým voskem. Bronzy dostaly pouze vosk — bez čištění.',
        ],
      },
    ],
    outcome: [
      'Stabilizovány 3 náhrobky v havarijním stavu',
      'Zachována původní patina bronzových plastik',
      'Vytvořena matice materiálů a postupů, kterou správa používá i pro další oddělení',
      'Kompletní fotodokumentace před / v průběhu / po (1 340 snímků)',
    ],
  },
  {
    slug: 'hrad-lipnice-obvodove-zdivo',
    code: 'AK-211',
    title: 'Hrad Lipnice',
    subtitle: 'Konzervace a spárování obvodového zdiva jižního paláce',
    location: 'Lipnice nad Sázavou',
    year: 2025,
    client: 'Národní památkový ústav, ÚPS v Českých Budějovicích',
    protection: 'Národní kulturní památka',
    monumentType: 'svetska',
    technologies: ['zdivo', 'kamen'],
    image: lipnice,
    imageAlt: 'Kvádrové zdivo hradní stěny s viditelnými spárami',
    summary:
      'Osm set metrů čtverečních zdiva na větrné straně. Práce, kde o výsledku rozhoduje receptura malty a počasí, ne kreativita.',
    facts: [
      { label: 'Investor', value: 'NPÚ, ÚPS České Budějovice' },
      { label: 'Rozsah', value: '812 m² zdiva, 1 940 bm spár' },
      { label: 'Doba realizace', value: '16 měsíců (05/2023 – 09/2025)' },
      { label: 'Rozpočtová kategorie', value: '5–10 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Vojtěch Sirotek, lic. MK ČR 5411/2003' },
      { label: 'Materiál', value: 'Vápenná malta s hydraulickou přísadou, místní rula' },
      { label: 'Zadávací řízení', value: 'Otevřené podlimitní' },
    ],
    sections: [
      {
        kicker: 'Stav 2022',
        title: 'Cementové spárování z roku 1968',
        body: [
          'Zdivo bylo v roce 1968 přespárováno cementovou maltou. Ta je pevnější než okolní rula a nepropustná — vlhkost proto unikala jedinou volnou cestou, tedy skrz kámen. Výsledkem bylo odlupování povrchu kvádrů v pásech.',
          'Na jižní a západní straně, vystavené povětrnosti, byla ztráta hmoty místy až 30 mm.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Zkušební pole a dvě zimy',
        body: [
          'Založili jsme čtyři zkušební pole s různými recepturami malty a nechali je přezimovat dvakrát. Sledovali jsme přilnavost, smrštění, barevnost a odolnost proti mrazu.',
          'Vítězná receptura obsahuje vzdušné vápno, přírodní hydraulické vápno NHL 3,5 a drcenou místní rulu jako plnivo — kámen tedy pochází ze stejné hory jako zdivo.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Ruční vysekání, dvouvrstvé spárování, sezónní režim',
        body: [
          'Cementové spáry jsme vysekávali ručně. Strojní frézování by porušilo hrany kvádrů, které jsou na Lipnici v mimořádně dobrém stavu.',
          'Spárování probíhalo jen mezi 15. dubnem a 15. říjnem a jen při teplotách nad 5 °C — vápenná malta pod touto hranicí nekarbonatuje a v mrazu se rozpadne. Kvůli tomu se zakázka protáhla přes tři sezóny.',
        ],
      },
    ],
    outcome: [
      'Odstraněno 1 940 bm cementových spár bez poškození hran kvádrů',
      'Receptura malty ověřená dvěma zimami v místních podmínkách',
      'Vlhkostní režim zdiva vrácen k paropropustnému stavu',
      'Termín prodloužen o jednu sezónu — po dohodě s investorem, kvalita před rychlostí',
    ],
  },
  {
    slug: 'klaster-broumov-ambit',
    code: 'AK-168',
    title: 'Benediktinský klášter Broumov',
    subtitle: 'Restaurátorský průzkum a obnova ambitu',
    location: 'Broumov',
    year: 2022,
    client: 'Benediktinské opatství sv. Václava',
    protection: 'Národní kulturní památka',
    monumentType: 'sakralni',
    technologies: ['stuk', 'omitka', 'kamen'],
    image: broumov,
    imageAlt: 'Barokní klenba ambitu s freskovou a štukovou výzdobou',
    summary:
      'Průzkum, který změnil projekt. Pod barokní omítkou se našly zbytky starší renesanční výmalby, se kterou nikdo nepočítal.',
    facts: [
      { label: 'Investor', value: 'Benediktinské opatství sv. Václava' },
      { label: 'Rozsah', value: '640 m² ambitu, 24 klenebních polí' },
      { label: 'Doba realizace', value: '19 měsíců (01/2021 – 08/2022)' },
      { label: 'Rozpočtová kategorie', value: '5–10 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Hana Pilátová, lic. MK ČR 7728/2011' },
      { label: 'Materiál', value: 'Vápenný štuk, vápenná omítka, secco' },
      { label: 'Dotační titul', value: 'IROP, 85 %' },
    ],
    sections: [
      {
        kicker: 'Zadání 2020',
        title: 'Mělo jít o běžnou obnovu omítek',
        body: [
          'Projekt počítal s opravou omítek, doplněním štukových článků a novým vápenným nátěrem. Rozpočet a harmonogram tomu odpovídaly.',
          'Vypsali jsme, jak je u nás standardem, sondážní průzkum jako první etapu — a to zadání změnilo.',
        ],
      },
      {
        kicker: 'Nález',
        title: 'Renesanční secco pod barokní vrstvou',
        body: [
          'Ve třech klenebních polích severního křídla jsme pod barokní omítkou z roku 1728 našli fragmenty renesanční malby na suché omítce, datovatelné do poslední čtvrtiny 16. století. Celková dochovaná plocha 11 m².',
          'Nález jsme okamžitě ohlásili a práce v dotčených polích zastavili do rozhodnutí památkového orgánu. Trvalo to sedm týdnů.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Prezentace nálezu ve dvou polích',
        body: [
          'Po dohodě s NPÚ a opatstvím byla malba ve dvou polích odkryta, konzervována a prezentována; ve třetím poli byla zdokumentována a znovu překryta oddělovací vrstvou, aby zůstala zachována pro budoucí generace s lepšími metodami.',
          'Zbytek ambitu proběhl podle původního projektu: doplnění štuku, vápenné omítky a nátěr v barevnosti podle nálezu z roku 1728.',
        ],
      },
    ],
    outcome: [
      'Objeveno 11 m² renesanční malby, o které se nevědělo',
      'Dvě pole prezentována návštěvníkům, třetí zakonzervováno pro budoucnost',
      'Vícepráce a časový skluz projednány a schváleny bez sporu',
      'Nález publikován ve Zprávách památkové péče, ročník 82',
    ],
    quote: {
      text: 'Mohli to zamlčet a dodržet termín. Ohlásili to sami a stálo je to sedm týdnů prostoje.',
      author: 'P. Prokop Siostrzonek OSB',
      role: 'za Benediktinské opatství',
    },
  },
  {
    slug: 'kostel-chrudim-portal',
    code: 'AK-149',
    title: 'Kostel Nanebevzetí Panny Marie, Chrudim',
    subtitle: 'Restaurování západního portálu',
    location: 'Chrudim',
    year: 2021,
    client: 'Římskokatolická farnost — arciděkanství Chrudim',
    protection: 'Kulturní památka',
    monumentType: 'sakralni',
    technologies: ['kamen'],
    image: chrudim,
    imageAlt: 'Kamenný sloup portálu s vytesaným ornamentem',
    summary:
      'Portál po neodborné opravě z roku 2004, kdy byl kámen natřen fasádní barvou. Odstranění nátěru trvalo déle než všechno ostatní.',
    facts: [
      { label: 'Investor', value: 'Farnost Chrudim' },
      { label: 'Rozsah', value: '1 portál, 18 m² kamenných ploch' },
      { label: 'Doba realizace', value: '6 měsíců (03/2021 – 09/2021)' },
      { label: 'Rozpočtová kategorie', value: '500 tis. – 1 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Marek Dohnal, lic. MK ČR 9104/2015' },
      { label: 'Materiál', value: 'Jemnozrnný pískovec' },
      { label: 'Dotační titul', value: 'Program regenerace MPR a MPZ' },
    ],
    sections: [
      {
        kicker: 'Stav 2020',
        title: 'Akrylátová fasádní barva na pískovci',
        body: [
          'V roce 2004 byl portál v rámci údržby natřen běžnou akrylátovou fasádní barvou. Nátěr uzavřel povrch, vlhkost se hromadila pod ním a odtrhávala barvu i s tenkou vrstvou kamene.',
          'Na 40 % plochy byl nátěr odloupaný, na zbytku pevně držel — a právě to byl problém.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Šest zkoušek snímání, žádná ideální',
        body: [
          'Vyzkoušeli jsme šest metod: parní čištění, tři typy gelových odstraňovačů, mikropískování a laser. Laser byl technicky nejšetrnější, ale u tohoto typu barvy nedostatečně účinný.',
          'Zvolili jsme kombinaci gelového odstraňovače na bázi benzylalkoholu s následným parním doplněním. Pomalé, ale bez ztráty kamenné hmoty.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Sto dvacet hodin snímání nátěru',
        body: [
          'Odstranění nátěru zabralo 120 hodin práce dvou restaurátorů — tedy víc než polovinu celkové kapacity zakázky.',
          'Po odkrytí následovalo zpevnění, plastická retuš ve třech místech a závěrečná paropropustná úprava. Žádná hydrofobizace — u pískovce s tímto typem vlhkostní zátěže by problém jen odložila.',
        ],
      },
    ],
    outcome: [
      'Odstraněn akrylátový nátěr bez ztráty modelace',
      'Vlhkostní režim portálu vrácen k paropropustnému stavu',
      'Farnosti předán manuál údržby — co na kámen nikdy nedávat',
      'Kontrola po 3 letech (2024) bez zjištěných vad',
    ],
  },
  {
    slug: 'vodarenska-vez-kolin',
    code: 'AK-201',
    title: 'Vodárenská věž, Kolín',
    subtitle: 'Obnova cihelného a kamenného pláště',
    location: 'Kolín',
    year: 2024,
    client: 'Město Kolín',
    protection: 'Kulturní památka',
    monumentType: 'verejny-prostor',
    technologies: ['zdivo', 'kamen'],
    image: kolin,
    imageAlt: 'Kamenná věž obestavěná lešením v průběhu obnovy',
    summary:
      'Renesanční věž z roku 1495 s cihelnými nástavbami. Technická památka, u které se rozhodovalo, kolik z devatenáctého století zachovat.',
    facts: [
      { label: 'Investor', value: 'Město Kolín' },
      { label: 'Rozsah', value: '540 m² pláště, výška 42 m' },
      { label: 'Doba realizace', value: '12 měsíců (03/2023 – 03/2024)' },
      { label: 'Rozpočtová kategorie', value: '5–10 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Marek Dohnal, lic. MK ČR 9104/2015' },
      { label: 'Materiál', value: 'Režné zdivo, opuka, pískovec' },
      { label: 'Zadávací řízení', value: 'Otevřené podlimitní' },
    ],
    sections: [
      {
        kicker: 'Stav 2022',
        title: 'Tři stavební etapy, jeden zvětralý plášť',
        body: [
          'Věž spojuje renesanční kamennou spodní část, cihelnou nástavbu z roku 1880 a betonové doplňky z roku 1954. Každá etapa reaguje na vlhkost jinak a mezi nimi vznikaly poruchy na styku materiálů.',
          'Nejhůř dopadly cihly na severní straně — mrazovým cyklem ztratily lícní vrstvu na ploše asi 60 m².',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Zaměření dronem a mapa poruch',
        body: [
          'Plášť jsme nasnímali dronem, vytvořili ortofotoplán a do něj zakreslili každou porušenou cihlu. Vznikla mapa 2 340 prvků s klasifikací poškození ve čtyřech stupních.',
          'Mapa se stala podkladem pro výkaz výměr — investor tak přesně věděl, za co platí, ještě než se postavilo lešení.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Výměna 380 cihel, betonové doplňky ponechány',
        body: [
          'Vyměnili jsme 380 cihel za ručně tvarované repliky z české cihelny, vypálené na odpovídající teplotu. Zbylých 1 960 poškozených prvků jsme konzervovali na místě.',
          'Betonové doplňky z roku 1954 jsme po diskuzi s památkáři ponechali. Jsou dokladem dobové technologie a jejich odstranění by znamenalo větší zásah než jejich ponechání.',
        ],
      },
    ],
    outcome: [
      'Mapa poruch 2 340 prvků předána městu jako podklad pro následnou péči',
      'Vyměněno 380 cihel, 1 960 konzervováno na místě',
      'Zachovány betonové doplňky z roku 1954 jako doklad etapy',
      'Věž zpřístupněna veřejnosti v červnu 2024',
    ],
  },
  {
    slug: 'zamek-zleby-balustrada',
    code: 'AK-179',
    title: 'Zámek Žleby',
    subtitle: 'Restaurování kamenné balustrády horní terasy',
    location: 'Žleby',
    year: 2023,
    client: 'Národní památkový ústav, ÚPS na Sychrově',
    protection: 'Národní kulturní památka',
    monumentType: 'svetska',
    technologies: ['kamen'],
    image: zleby,
    imageAlt: 'Kamenná balustráda s profilovanými sloupky a krycí deskou',
    summary:
      'Sto osmdesát balustrů, z toho 23 rozlomených. Zakázka, kde se ukázalo, že levnější je opravit než kopírovat.',
    facts: [
      { label: 'Investor', value: 'NPÚ, ÚPS na Sychrově' },
      { label: 'Rozsah', value: '180 balustrů, 74 bm krycí desky' },
      { label: 'Doba realizace', value: '10 měsíců (04/2022 – 02/2023)' },
      { label: 'Rozpočtová kategorie', value: '1–5 mil. Kč' },
      { label: 'Odpovědný restaurátor', value: 'Vojtěch Sirotek, lic. MK ČR 5411/2003' },
      { label: 'Materiál', value: 'Hořický pískovec' },
      { label: 'Zadávací řízení', value: 'Zjednodušené podlimitní' },
    ],
    sections: [
      {
        kicker: 'Stav 2021',
        title: 'Dvacet tři rozlomených balustrů',
        body: [
          'Balustráda z roku 1849 trpěla korozí ocelových trnů, kterými byly balustry kotveny. Ocel při korozi zvětšuje objem až šestinásobně a kámen kolem sebe roztrhne.',
          'Dvacet tři balustrů bylo rozlomeno, dalších 46 mělo trhliny v ose.',
        ],
      },
      {
        kicker: 'Průzkum',
        title: 'Lepení vyšlo levněji než kopie',
        body: [
          'Investor předpokládal výrobu 23 kopií. Zkušební lepení dvou nejhůře poškozených balustrů epoxidovou pryskyřicí s vloženým nerezovým trnem ukázalo, že spoj je pevnější než okolní kámen.',
          'Přepočet ukázal úsporu 640 tis. Kč oproti variantě s kopiemi — a hlavně zachování originálního materiálu.',
        ],
      },
      {
        kicker: 'Zásah',
        title: 'Výměna trnů, lepení, hydrofobní vrchní deska',
        body: [
          'Všech 180 balustrů jsme sejmuli, odstranili zkorodované ocelové trny a nahradili nerezovými. Rozlomené kusy slepili, trhliny injektovali.',
          'Krycí desku jsme osadili s dilatací a olověnými podložkami. Horní plochu jsme jako jediné místo na stavbě opatřili hydrofobní úpravou — je vodorovná a nemá kam odvést vodu jinam.',
        ],
      },
    ],
    outcome: [
      'Zachováno 180 originálních balustrů, žádná kopie',
      'Úspora 640 tis. Kč oproti projektovanému řešení',
      'Vyměněno 180 korodujících ocelových trnů za nerezové',
      'Životnost zásahu odhadována na 60–80 let',
    ],
  },
];

export const PROJECTS_PER_PAGE = 6;

/** Roky, ve kterých ateliér realizoval alespoň jednu akci — pro filtr. */
export const projectYears: number[] = [...new Set(projects.map((p) => p.year))].sort(
  (a, b) => b - a,
);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

/**
 * Související akce: stejný typ památky nebo sdílená technologie,
 * seřazené od nejnovější. Vlastní akci vynechá.
 */
export function relatedProjects(project: Project, limit = 3): Project[] {
  return projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      p,
      score:
        (p.monumentType === project.monumentType ? 2 : 0) +
        p.technologies.filter((t) => project.technologies.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.year - a.p.year)
    .slice(0, limit)
    .map((x) => x.p);
}
