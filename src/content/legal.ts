import type { Block } from '@/content/journal';
import { site } from '@/content/site';

export type LegalDoc = {
  slug: string;
  title: string;
  perex: string;
  updated: string;
  body: Block[];
};

const address = `${site.workshops[0].street}, ${site.workshops[0].zip} ${site.workshops[0].city}`;

export const privacy: LegalDoc = {
  slug: 'ochrana-osobnich-udaju',
  title: 'Ochrana osobních údajů',
  perex:
    'Jaké údaje o vás zpracováváme, proč, jak dlouho a co s tím můžete dělat. Psáno tak, aby se to dalo přečíst.',
  updated: '2026-08-01',
  body: [
    { kind: 'h2', text: 'Kdo údaje zpracovává' },
    {
      kind: 'p',
      text: `Správcem osobních údajů je ${site.legalName}, IČO ${site.ico}, se sídlem ${address}. Kontaktní adresa pro záležitosti ochrany údajů je ${site.contact.email}.`,
    },
    {
      kind: 'p',
      text: 'Nemáme jmenovaného pověřence pro ochranu osobních údajů — nesplňujeme podmínky, za kterých je povinný. Dotazy vyřizuje jednatel.',
    },

    { kind: 'h2', text: 'Jaké údaje zpracováváme' },
    {
      kind: 'p',
      text: 'Zpracováváme pouze údaje, které nám sami dáte prostřednictvím poptávkového formuláře, e-mailem nebo telefonicky. Nekupujeme databáze, nesledujeme vás napříč weby a nespojujeme si vaši návštěvu s profilem na sociální síti.',
    },
    {
      kind: 'ul',
      items: [
        'Identifikační a kontaktní údaje: jméno, e-mail, telefon, organizace.',
        'Údaje o objektu: typ objektu, lokalita, stupeň památkové ochrany, fáze přípravy, rozpočtová představa.',
        'Obsah vaší zprávy a následné komunikace.',
        'Technický údaj o odeslání: čas a IP adresa, výhradně pro ochranu formuláře před zneužitím.',
      ],
    },

    { kind: 'h2', text: 'Proč je zpracováváme a na jakém právním základě' },
    {
      kind: 'ul',
      items: [
        'Vyřízení poptávky a příprava nabídky — právní základ: provedení opatření před uzavřením smlouvy podle čl. 6 odst. 1 písm. b) GDPR.',
        'Plnění smlouvy a související komunikace — právní základ: plnění smlouvy.',
        'Vedení účetnictví a plnění daňových povinností — právní základ: plnění právní povinnosti.',
        'Ochrana formuláře před spamem a zneužitím — právní základ: oprávněný zájem na funkčním provozu webu.',
      ],
    },

    { kind: 'h2', text: 'Jak dlouho je uchováváme' },
    {
      kind: 'ul',
      items: [
        'Poptávka, ze které nevznikne zakázka: 24 měsíců od poslední komunikace. Pak ji mažeme.',
        'Poptávka, ze které vznikne zakázka: po dobu trvání smlouvy a 10 let po jejím ukončení — restaurátorská dokumentace je archivní dokument a záruční doba je 60 měsíců.',
        'Účetní doklady: 10 let podle zákona o účetnictví a zákona o DPH.',
        'Technický záznam o odeslání formuláře: 30 dnů.',
      ],
    },

    { kind: 'h2', text: 'Komu je předáváme' },
    {
      kind: 'p',
      text: 'Nikomu je neprodáváme a nepředáváme je pro marketingové účely. Přístup k nim mají naši zaměstnanci v rozsahu nezbytném pro jejich práci a dále tito zpracovatelé:',
    },
    {
      kind: 'ul',
      items: [
        'Poskytovatel hostingu a provozu webu (server v Evropské unii).',
        'Poskytovatel e-mailové služby.',
        'Účetní kancelář, u dokladů souvisejících s uzavřenou zakázkou.',
      ],
    },
    {
      kind: 'p',
      text: 'V odůvodněných případech předáváme údaje orgánu státní památkové péče nebo poskytovateli dotace — vždy jen v rozsahu, který vyžaduje právní předpis nebo podmínky dotačního titulu, a vždy vás o tom informujeme.',
    },
    {
      kind: 'note',
      title: 'Mimo EU nic neposíláme',
      text: 'Web neběží na žádné službě, která by údaje přenášela mimo Evropský hospodářský prostor. Nepoužíváme Google Analytics, Meta Pixel ani jiné nástroje třetích stran se sledováním.',
    },

    { kind: 'h2', text: 'Jaká máte práva' },
    {
      kind: 'ul',
      items: [
        'Právo na přístup — můžete se zeptat, jaké údaje o vás máme, a dostat jejich kopii.',
        'Právo na opravu — když je něco špatně, opravíme to.',
        'Právo na výmaz — smažeme vše, co nemusíme ze zákona uchovávat.',
        'Právo na omezení zpracování a právo vznést námitku proti zpracování z oprávněného zájmu.',
        'Právo na přenositelnost údajů, které jste nám poskytli.',
        'Právo podat stížnost u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, Praha 7.',
      ],
    },
    {
      kind: 'p',
      text: `Uplatnit je můžete e-mailem na ${site.contact.email} nebo písemně na adresu sídla. Odpovídáme do 30 dnů; pokud je požadavek složitý, lhůtu můžeme prodloužit a dáme vám o tom vědět.`,
    },

    { kind: 'h2', text: 'Zabezpečení' },
    {
      kind: 'p',
      text: 'Web běží výhradně přes HTTPS. Přístup k poptávkám má omezený okruh osob s vlastními přihlašovacími údaji a dvoufaktorovým ověřením. Papírové kopie dokumentace uchováváme v uzamčeném archivu v sídle společnosti.',
    },
  ],
};

export const cookies: LegalDoc = {
  slug: 'cookies',
  title: 'Cookies',
  perex:
    'Krátká stránka, protože není co vysvětlovat: tenhle web žádné cookies neukládá a nemá proto ani cookie lištu.',
  updated: '2026-08-01',
  body: [
    { kind: 'h2', text: 'Web neukládá žádné cookies' },
    {
      kind: 'p',
      text: 'Nepoužíváme analytické, marketingové ani preferenční cookies. Proto na webu nenajdete lištu se souhlasem — nemá co odsouhlasit.',
    },
    {
      kind: 'p',
      text: 'Jediné, co si prohlížeč ukládá, je vaše volba světlého nebo tmavého motivu. Ukládá se do local storage přímo ve vašem prohlížeči, neodesílá se nikam a nelze podle ní nikoho identifikovat. Podle § 89 odst. 3 zákona o elektronických komunikacích nevyžaduje souhlas, protože jde o technické uložení nezbytné pro poskytnutí služby, kterou jste si vyžádali.',
    },
    { kind: 'h2', text: 'Návštěvnost měříme bez osobních údajů' },
    {
      kind: 'p',
      text: 'Statistiku návštěvnosti sledujeme nástrojem, který neukládá cookies, nevytváří identifikátor návštěvníka a nesbírá IP adresy. Vidíme počty zobrazení stránek, odkud návštěva přišla a jaký typ zařízení použila — v agregované podobě, ze které nelze zpětně určit konkrétní osobu.',
    },
    {
      kind: 'note',
      title: 'Proč to takhle děláme',
      text: 'Většina zdejších návštěvníků jsou úředníci a správci památek. Chceme, aby web mohli otevřít z pracovního počítače bez otázek od svého IT oddělení — a bez toho, aby museli něco odklikávat.',
    },
    { kind: 'h2', text: 'Jak si to ověřit' },
    {
      kind: 'p',
      text: 'Otevřete v prohlížeči vývojářské nástroje, záložku Application nebo Úložiště, a podívejte se na sekci Cookies pro tuto doménu. Bude prázdná.',
    },
  ],
};

export const terms: LegalDoc = {
  slug: 'podminky-uziti',
  title: 'Podmínky užití',
  perex: 'Co na tomhle webu je, komu to patří a za co neručíme.',
  updated: '2026-08-01',
  body: [
    { kind: 'h2', text: 'Provozovatel' },
    {
      kind: 'p',
      text: `Web provozuje ${site.legalName}, IČO ${site.ico}, se sídlem ${address}. Poznámka: OPUKA je autorská studie, nikoli existující obchodní společnost — firemní údaje na tomto webu jsou ilustrační.`,
    },

    { kind: 'h2', text: 'Obsah a autorská práva' },
    {
      kind: 'p',
      text: 'Texty, fotografie, výkresy a grafické prvky na tomto webu jsou chráněny autorským právem. Můžete je volně citovat a odkazovat na ně s uvedením zdroje. Přebírat celé texty, používat je pro komerční účely nebo z nich vytvářet odvozená díla lze jen s naším písemným souhlasem — o ten stačí napsat.',
    },
    {
      kind: 'p',
      text: 'Fotodokumentace realizací zachycuje kulturní památky ve správě třetích osob. Jejich vlastnická a jiná práva zůstávají nedotčena.',
    },

    { kind: 'h2', text: 'Informace na webu nejsou nabídka' },
    {
      kind: 'p',
      text: 'Uvedené ceny jsou orientační a slouží k představě o řádu nákladů. Nejde o nabídku ve smyslu § 1732 občanského zákoníku. Závaznou nabídku zpracováváme vždy individuálně na základě ohledání objektu nebo restaurátorského průzkumu.',
    },
    {
      kind: 'p',
      text: 'Odborné texty v Žurnálu jsou obecným výkladem, ne konkrétním doporučením pro váš objekt. Restaurátorský zásah bez průzkumu konkrétní památky nelze na dálku doporučit a my to ani neděláme.',
    },

    { kind: 'h2', text: 'Odkazy na jiné weby' },
    {
      kind: 'p',
      text: 'Na některých místech odkazujeme na weby třetích stran, například na mapové služby. Za jejich obsah ani dostupnost neodpovídáme.',
    },

    { kind: 'h2', text: 'Dostupnost' },
    {
      kind: 'p',
      text: 'Web se snažíme provozovat nepřetržitě, ale negarantujeme dostupnost. Krátkodobé výpadky kvůli údržbě nebo poruše na straně poskytovatele hostingu jsou možné.',
    },

    { kind: 'h2', text: 'Rozhodné právo' },
    {
      kind: 'p',
      text: 'Vztahy vzniklé v souvislosti s užíváním tohoto webu se řídí právním řádem České republiky.',
    },
  ],
};

export const accessibility: LegalDoc = {
  slug: 'pristupnost',
  title: 'Prohlášení o přístupnosti',
  perex:
    'Web je navržen podle WCAG 2.2 na úrovni AA. Tady je, co to konkrétně znamená a kde víme o rezervách.',
  updated: '2026-08-01',
  body: [
    { kind: 'h2', text: 'Stav souladu' },
    {
      kind: 'p',
      text: 'Web je v souladu s Web Content Accessibility Guidelines 2.2 na úrovni AA. Soulad byl ověřen kombinací automatizovaného testování a ruční kontroly při vývoji.',
    },

    { kind: 'h2', text: 'Co je konkrétně zajištěno' },
    {
      kind: 'ul',
      items: [
        'Sémantické HTML: nadpisy tvoří souvislou strukturu, orientační body (header, nav, main, footer) jsou pojmenované.',
        'Klávesová navigace: celý web se dá ovládat klávesnicí, pořadí fokusu odpovídá vizuálnímu pořadí a fokus je vždy viditelný.',
        'Přeskočení na obsah: první prvek v pořadí fokusu je odkaz na hlavní obsah.',
        'Kontrasty: běžný text má kontrast nejméně 4,5:1, velké nadpisy nejméně 3:1, a to ve světlém i tmavém motivu.',
        'Obrázky mají popisný alternativní text; dekorativní grafika je před čtečkami skrytá.',
        'Formulář má popisky svázané s poli, chyby jsou textové, oznamované čtečce a nevyjádřené jen barvou.',
        'Animace: veškerý pohyb respektuje systémové nastavení „omezit pohyb" a při něm se vypíná.',
        'Zvětšení: obsah zůstává čitelný a použitelný při přiblížení na 200 % i při šířce 320 px.',
        'Text lze přeformátovat bez ztráty obsahu; nepoužíváme obrázky textu.',
      ],
    },

    { kind: 'h2', text: 'Kde víme o rezervách' },
    {
      kind: 'ul',
      items: [
        'Odkaz na externí mapovou službu vede na web třetí strany, jehož přístupnost neovlivníme. V rozhraní na to upozorňujeme.',
        'Tiskový výstup referenčního listu je optimalizovaný pro papír formátu A4 na výšku; jiné formáty mohou vyžadovat úpravu v dialogu tisku.',
      ],
    },

    { kind: 'h2', text: 'Zpětná vazba' },
    {
      kind: 'p',
      text: `Narazili jste na něco, co vám brání web používat? Napište nám na ${site.contact.email} a popište, co se stalo a s jakým zařízením nebo pomůckou. Odpovíme do 10 pracovních dnů a řekneme, kdy to opravíme.`,
    },
    {
      kind: 'p',
      text: 'Pokud vám naše odpověď nebude stačit, můžete se obrátit na Ministerstvo vnitra ČR, odbor eGovernmentu, náměstí Hrdinů 1634/3, 140 21 Praha 4.',
    },

    { kind: 'h2', text: 'Vypracování prohlášení' },
    {
      kind: 'p',
      text: 'Prohlášení bylo vypracováno 1. srpna 2026 na základě vlastního posouzení provedeného dodavatelem webu. Revidujeme ho při každé větší změně webu, nejméně jednou ročně.',
    },
  ],
};

export const legalDocs = [privacy, cookies, terms, accessibility];
