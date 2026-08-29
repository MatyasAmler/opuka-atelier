import type { IconName } from '@/components/brand/Icon';

export type Service = {
  id: string;
  code: string;
  icon: IconName;
  title: string;
  /** Jedna věta: co to je. */
  claim: string;
  /** Kdy tuhle službu klient potřebuje — psáno jeho jazykem, ne naším. */
  when: string[];
  /** Co fyzicky dostane. */
  deliverables: string[];
  priceFrom: string;
  duration: string;
  note?: string;
};

export const services: Service[] = [
  {
    id: 'pruzkum',
    code: '01',
    icon: 'sonda',
    title: 'Restaurátorský průzkum a záměr',
    claim:
      'Zjistíme, z čeho památka je, co se s ní za staletí stalo a co se s ní smí dělat — dřív, než někdo objedná lešení.',
    when: [
      'Chystáte projekt obnovy a potřebujete podklad pro projektanta.',
      'Památkáři po vás chtějí restaurátorský záměr k závaznému stanovisku.',
      'Nevíte, jestli je poškození povrchové, nebo konstrukční.',
      'Máte dvě nabídky, které se liší o milion, a nevíte proč.',
    ],
    deliverables: [
      'Sondážní průzkum s fotodokumentací každé sondy',
      'Stratigrafie nátěrových a omítkových vrstev',
      'Laboratorní rozbory: pojiva, plniva, soli, pigmenty',
      'Návrh technologického postupu s variantami a odůvodněním',
      'Restaurátorský záměr ve formě, kterou přijme památkový orgán',
    ],
    priceFrom: 'od 45 000 Kč',
    duration: '3–8 týdnů podle rozsahu',
    note: 'U akcí, které následně realizujeme, odečítáme polovinu ceny průzkumu z ceny zásahu.',
  },
  {
    id: 'kamen',
    code: '02',
    icon: 'socha',
    title: 'Restaurování kamene a sochařské výzdoby',
    claim:
      'Portály, sochy, ostění, sokly, náhrobky. Od odsolení po plastickou retuš — s licencí a s doloženým postupem.',
    when: [
      'Kámen se odlupuje, drolí nebo mění barvu.',
      'Někdo ho v minulosti natřel, zacementoval nebo osadil ocelovým trnem.',
      'Chybí části modelace a je otázka, zda je doplňovat.',
      'Objekt je chráněný a zásah musí provést držitel licence MK ČR.',
    ],
    deliverables: [
      'Čištění volené podle typu znečištění, ne podle rychlosti',
      'Odsolení zábalem s měřením vodivosti výluhu',
      'Zpevnění degradovaných partií',
      'Vysprávky a plastická retuš z odpovídající horniny',
      'Restaurátorská zpráva podle § 10 vyhlášky k památkovému zákonu',
    ],
    priceFrom: 'od 3 200 Kč / m²',
    duration: 'podle rozsahu, sezónně 4–10 měsíců',
  },
  {
    id: 'omitky',
    code: '03',
    icon: 'vrstva',
    title: 'Historické omítky a štuk',
    claim:
      'Vápno se chová jinak než cement. Když se to nerespektuje, drží nová omítka pět let. Když ano, sto.',
    when: [
      'Omítka se sype, boulí nebo odpadává v plochách.',
      'Na fasádě je břízolit nebo silikátový nátěr přes původní vápno.',
      'Chybí štuková profilace nebo dekor.',
      'V interiéru se objevují výkvěty solí.',
    ],
    deliverables: [
      'Receptura malty odvozená z rozboru dochovaného originálu',
      'Zkušební plochy a jejich vyhodnocení po zrání',
      'Tažení profilů šablonou na místě',
      'Modelace a odlévání volných prvků v dílně',
      'Vápenné nátěry v barevnosti podle nálezu',
    ],
    priceFrom: 'od 2 400 Kč / m²',
    duration: 'sezónně, duben–říjen',
    note: 'Vápennou omítku neděláme pod 5 °C. Není to opatrnost, je to chemie — pod touto teplotou vápno nekarbonatuje.',
  },
  {
    id: 'kamenictvi',
    code: '04',
    icon: 'kladivo',
    title: 'Kamenické práce a repliky',
    claim:
      'Když už originál zachránit nejde, vyrobíme kopii. Ručně, ze stejné horniny, se stejnou úpravou povrchu.',
    when: [
      'Prvek je natolik degradovaný, že jeho konzervace nemá smysl.',
      'Originál je třeba přenést do depozitáře a nahradit kopií.',
      'Potřebujete doplnit chybějící články — schody, ostění, konzoly.',
      'Hledáte kamene z historického lomu, který se běžně neprodává.',
    ],
    deliverables: [
      'Zaměření originálu, včetně 3D skenu u složité modelace',
      'Výběr horniny podle petrografické shody, ne podle katalogu',
      'Ruční opracování s dobovou úpravou povrchu',
      'Osazení včetně nerezového kotvení a dilatace',
      'Značení a zaměření kopie pro budoucí generace',
    ],
    priceFrom: 'individuálně podle prvku',
    duration: '6–20 týdnů na prvek',
  },
  {
    id: 'zdivo',
    code: '05',
    icon: 'zdivo',
    title: 'Konzervace zdiva a spárování',
    claim:
      'Osmdesát procent poruch historického zdiva má původ ve špatné spáře. Bývá to nejlevnější místo, kde se dá udělat největší škoda.',
    when: [
      'Zdivo bylo v minulosti přespárováno cementem.',
      'Z líce zdiva odpadává povrchová vrstva kamene.',
      'Ze spár vypadává malta a do zdiva zatéká.',
      'Řešíte hrad, ohradní zeď, opevnění nebo režné zdivo.',
    ],
    deliverables: [
      'Zkušební pole s několika recepturami a jejich přezimování',
      'Ruční vysekání starých spár bez poškození hran',
      'Dvouvrstvé spárování vápennou maltou s hydraulickou přísadou',
      'Konzervace a vysprávky líce',
      'Mapa poruch jako podklad pro následnou péči',
    ],
    priceFrom: 'od 1 900 Kč / m²',
    duration: 'sezónně, 15. 4. – 15. 10.',
  },
  {
    id: 'dokumentace',
    code: '06',
    icon: 'dokument',
    title: 'Restaurátorská dokumentace a dohled',
    claim:
      'Zpráva, kterou přečte i restaurátor za padesát let. A dohled nad tím, aby stavební firma neudělala na památce to, co běžně dělá.',
    when: [
      'Zásah provádí jiná firma a vy chcete odborný dohled.',
      'Potřebujete zprávu k vyúčtování dotace.',
      'Chcete mít zdokumentovaný stav před zahájením stavby.',
      'Hledáte někoho, kdo napíše pasportizaci před prodejem nebo pojištěním.',
    ],
    deliverables: [
      'Restaurátorská zpráva se stavem před, v průběhu a po zásahu',
      'Fotodokumentace v archivní kvalitě, včetně tiskové verze',
      'Fotogrammetrie a digitální model prvku',
      'Plán následné péče s intervaly kontrol',
      'Odborný dohled na stavbě s protokoly z kontrolních dnů',
    ],
    priceFrom: 'od 28 000 Kč',
    duration: 'průběžně po dobu stavby',
  },
];

/**
 * Sebevyřazující obsah. Buduje důvěru tím, že klientovi řekne,
 * kdy nás nemá volat — a je to jeden z nejčtenějších bloků na webu.
 */
export const whenNotUs = {
  title: 'Kdy volat nás a kdy stavební firmu',
  intro:
    'Restaurátorský ateliér není dražší verze stavební firmy. Je to jiný obor a na spoustu práce se nehodí. Tady je hranice, jak ji vidíme my.',
  us: {
    label: 'Volejte nás',
    items: [
      'Objekt je kulturní památka nebo stojí v památkové rezervaci či zóně.',
      'Zásah se dotýká kamene, štuku, historické omítky nebo malby.',
      'Památkový orgán ve stanovisku požaduje práci držitele licence MK ČR.',
      'Nevíte, co s objektem je — potřebujete diagnózu, ne rovnou léčbu.',
      'Předchozí oprava selhala a chcete vědět proč.',
    ],
  },
  them: {
    label: 'Volejte stavební firmu',
    items: [
      'Objekt není chráněný a jde o běžnou údržbu fasády.',
      'Řešíte střechu, klempířinu, okna, rozvody nebo statiku.',
      'Potřebujete nový obklad, dlažbu nebo kuchyňskou desku z kamene.',
      'Chcete pomník na hrob — to dělá kamenictví, ne restaurátor.',
      'Hlavním kritériem je nejnižší cena a nejkratší termín.',
    ],
  },
  outro:
    'U velkých akcí je nejčastější správnou odpovědí obojí: generální dodavatel na stavební část a my na restaurátorskou. V tom případě se rádi domluvíme přímo s ním.',
};
