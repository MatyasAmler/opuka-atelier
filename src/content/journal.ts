import type { StaticImageData } from 'next/image';

import matVrstvy from '@/assets/img/mat-vrstvy.jpg';
import matOmitka from '@/assets/img/mat-omitka.jpg';
import matZed from '@/assets/img/mat-zed.jpg';
import matPatina from '@/assets/img/mat-patina.jpg';
import matKamen from '@/assets/img/mat-kamen.jpg';
import procesLeseni from '@/assets/img/proces-leseni.jpg';

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h2'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'quote'; text: string; cite?: string }
  | { kind: 'note'; title: string; text: string };

export type Article = {
  slug: string;
  title: string;
  perex: string;
  category: 'Technologie' | 'Proces' | 'Mýty' | 'Z dílny';
  published: string;
  readingMinutes: number;
  author: string;
  image: StaticImageData;
  imageAlt: string;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: 'proc-se-vapenna-malta-neda-nahradit-cementem',
    title: 'Proč se vápenná malta nedá nahradit cementem',
    perex:
      'Nejčastější a nejdražší chyba na historických stavbách. Vysvětlení, které se vejde na dvě stránky a ušetří milion korun.',
    category: 'Technologie',
    published: '2026-06-18',
    readingMinutes: 6,
    author: 'Hana Pilátová',
    image: matVrstvy,
    imageAlt: 'Odpadající vrstvy nátěru odkrývající starší vápennou omítku',
    body: [
      {
        kind: 'p',
        text: 'Když se v šedesátých letech objevil cement jako univerzální pojivo, vypadalo to jako pokrok. Byl pevnější, rychleji tvrdl a nebylo třeba čekat na karbonataci. Na historických stavbách po něm zbyla generace poruch, které dnes opravujeme.',
      },
      { kind: 'h2', text: 'Rozdíl není v pevnosti, ale v propustnosti' },
      {
        kind: 'p',
        text: 'Historické zdivo nemá izolaci proti zemní vlhkosti. Voda do něj vzlíná a musí někudy odejít — a v původní konstrukci k tomu slouží právě spára. Vápenná malta je měkčí a výrazně propustnější než okolní kámen, takže vlhkost odchází přednostně skrz ni. Spára se sice postupně opotřebovává, ale spára se dá bez velkých nákladů obnovit.',
      },
      {
        kind: 'p',
        text: 'Cementová malta má difuzní odpor několikanásobně vyšší. Vlhkost jí neprojde a hledá si jinou cestu — a jediná zbývající vede skrz kámen. Sůl, kterou voda nese, pak krystalizuje těsně pod povrchem kamene a odtrhává ho po vrstvách.',
      },
      {
        kind: 'note',
        title: 'Jak to vypadá v praxi',
        text: 'Na hradě Lipnice jsme v roce 2023 přebírali zdivo přespárované cementem v roce 1968. Spáry byly po 55 letech v pořádku. Kámen mezi nimi měl místy ubráno 30 mm.',
      },
      { kind: 'h2', text: 'Druhý problém: tvrdost' },
      {
        kind: 'p',
        text: 'V konstrukci, která se celý rok roztahuje a smršťuje, musí být spára měkčí než kámen. Pak pohyb absorbuje ona. Když je spára tvrdší, absorbuje pohyb kámen — a kámen praská.',
      },
      {
        kind: 'p',
        text: 'Je to stejná logika jako u pojistky v elektrickém obvodu. Chcete, aby se v případě přetížení zničil ten nejlevnější a nejsnáz vyměnitelný prvek. U zdiva je to spára.',
      },
      { kind: 'h2', text: 'Co tedy použít' },
      {
        kind: 'p',
        text: 'Odpověď dává rozbor původní malty, ne katalog. Obvykle vycházíme z těchto možností:',
      },
      {
        kind: 'ul',
        items: [
          'Vzdušné vápno — pro interiéry a chráněné exteriérové polohy. Nejpropustnější, nejměkčí, nejpomalejší.',
          'Vzdušné vápno s hydraulickou přísadou — kompromis pro běžné exteriérové zdivo.',
          'Přírodní hydraulické vápno NHL 2 až NHL 5 — pro exponované polohy, sokly, korunní zdivo.',
          'Cement — na historické konstrukci prakticky nikdy. Výjimkou jsou skryté statické konstrukce bez kontaktu s původním materiálem.',
        ],
      },
      {
        kind: 'p',
        text: 'Plnivo bereme co nejblíž místu stavby. Na Lipnici drtíme rulu z téže hory, na Kutnohorsku používáme písek z labských teras. Není to romantika — jde o to, aby malta stárla a měnila barvu stejně jako okolí.',
      },
      { kind: 'h2', text: 'A co když už je cement na stavbě?' },
      {
        kind: 'p',
        text: 'Odstraňuje se ručně. Strojní frézování ušetří polovinu času a poškodí hrany kvádrů, které jsou často jediné, co se z původní kamenické práce dochovalo. Na Lipnici jsme vysekali 1 940 běžných metrů spár ručně. Trvalo to tři sezóny.',
      },
      {
        kind: 'quote',
        text: 'Kdo šetří na spáře, platí za kámen.',
        cite: 'kamenická poučka, kterou v ateliéru opakujeme každému novému člověku',
      },
    ],
  },
  {
    slug: 'co-je-restauratorsky-pruzkum',
    title: 'Co je restaurátorský průzkum a proč se vyplatí dřív než projekt',
    perex:
      'Průzkum stojí desítky tisíc. Jeho vynechání stojí statisíce ve vícepracích. Přesto se vynechává pořád.',
    category: 'Proces',
    published: '2026-04-22',
    readingMinutes: 7,
    author: 'Hana Pilátová',
    image: matOmitka,
    imageAlt: 'Bílá vápenná omítka se stopami po hladítku',
    body: [
      {
        kind: 'p',
        text: 'Restaurátorský průzkum je zjištění, z čeho je památka udělaná, co se s ní za staletí dělo a co unese. Není to prohlídka. Je to série sond, odběrů a laboratorních rozborů, jejichž výsledkem je návrh technologie s odůvodněním.',
      },
      { kind: 'h2', text: 'Co průzkum obsahuje' },
      {
        kind: 'ol',
        items: [
          'Vizuální prohlídka a mapa poruch — každá trhlina, dutina a odlupující se plocha zakreslená do výkresu.',
          'Sondáž — mechanické odkrytí vrstev až na původní materiál, obvykle na 10 až 20 místech.',
          'Stratigrafie — určení sledu nátěrů a omítek od nejstarší po nejmladší.',
          'Odběry a laboratorní rozbory — pojivo, plnivo, poměr, zrnitost, soli, pigmenty.',
          'Vlhkostní měření — gravimetricky, ne kapacitním přístrojem, který měří hlavně sůl.',
          'Návrh technologie ve variantách s odlišnou mírou zásahu a cenou.',
        ],
      },
      { kind: 'h2', text: 'Proč před projektem, a ne po něm' },
      {
        kind: 'p',
        text: 'Obvyklý postup zní: vlastník objedná projekt, projektant navrhne řešení, památkáři ho schválí, vysoutěží se dodavatel a ten při odkrytí zjistí, že navržená technologie nejde použít. Následují změnová řízení, vícepráce a spor o to, kdo to má zaplatit.',
      },
      {
        kind: 'p',
        text: 'Průzkum před projektem tenhle řetězec rozetne. Projektant dostane podklad, se kterým může počítat, rozpočet odpovídá realitě a soutěží se na zadání, které nikdo nemusí měnit.',
      },
      {
        kind: 'note',
        title: 'Konkrétní čísla',
        text: 'Průzkum ambitu v Broumově stál 340 tisíc. Odhalil renesanční malbu, o které nikdo nevěděl. Kdyby se našla až při realizaci, znamenala by zastavení prací na neurčito a přepracování celého projektu — odhadovaný dopad přes 2 miliony.',
      },
      { kind: 'h2', text: 'Co průzkum nezjistí' },
      {
        kind: 'p',
        text: 'Buďme přesní: sonda ukáže, co je v jejím okolí. U rozsáhlé plochy vždycky zůstává riziko, že se za třetím oknem najde něco jiného. Průzkum riziko výrazně zmenšuje, ale neodstraňuje ho.',
      },
      {
        kind: 'p',
        text: 'Proto v rozpočtech vždy navrhujeme rezervu 8 až 12 procent na nálezovou situaci. Investor, který ji odmítne, ji stejně nakonec zaplatí — jen pozdě a s vyšším rozčilením.',
      },
      { kind: 'h2', text: 'Kdo ho smí dělat' },
      {
        kind: 'p',
        text: 'Na kulturní památce průzkum i zásah provádí držitel licence Ministerstva kultury podle § 14a památkového zákona. Licence je vázaná na fyzickou osobu a na konkrétní specializaci — licence na kámen neopravňuje k zásahu do nástěnné malby.',
      },
      {
        kind: 'p',
        text: 'V nabídce si proto vždy ověřte jméno a číslo licence odpovědného restaurátora, ne jen razítko firmy. Ptejte se, kolik dní bude na stavbě fyzicky přítomen.',
      },
    ],
  },
  {
    slug: 'sanace-zasolenych-omitek-co-funguje',
    title: 'Sanace zasolených omítek: co funguje a co je mýtus',
    perex:
      'Podřezání, injektáž, sanační omítka, elektroosmóza. Čtyři metody, ze kterých dvě fungují vždy, jedna někdy a jedna nikdy.',
    category: 'Mýty',
    published: '2026-02-11',
    readingMinutes: 8,
    author: 'Hana Pilátová',
    image: matZed,
    imageAlt: 'Zeď se stopami zatékání a bílými výkvěty solí',
    body: [
      {
        kind: 'p',
        text: 'Bílé výkvěty na omítce nejsou plíseň ani vlhkost. Jsou to soli, které voda přinesla ze zeminy nebo z posypu a které při odparu vykrystalizovaly. Krystal má větší objem než roztok, a proto omítku rozrušuje zevnitř.',
      },
      {
        kind: 'p',
        text: 'Z toho plyne první důsledek: dokud se neřeší přísun vody, jakákoli nová omítka je jen odklad. Průměrná životnost nové omítky na neřešeném zasoleném zdivu jsou tři až pět let.',
      },
      { kind: 'h2', text: 'Co funguje' },
      {
        kind: 'p',
        text: 'Odstranění zdroje vlhkosti. Nudné, levné a nejúčinnější. V devíti z deseti případů, které vidíme, je příčinou ucpaný okap, chybějící okapový chodník, terén navýšený nad úroveň soklu nebo asfalt položený těsně ke zdi. Náklad v řádu desetitisíců.',
      },
      {
        kind: 'p',
        text: 'Odsolení zábalem. Buničinový zábal nasycený demineralizovanou vodou vytáhne soli z pórů do sebe. Opakuje se, dokud vodivost výluhu neklesne pod stanovenou mez. U portálu v Kutné Hoře to znamenalo šest týdnů a čtyři výměny.',
      },
      { kind: 'h2', text: 'Co funguje někdy' },
      {
        kind: 'p',
        text: 'Sanační omítka. Je to porézní omítka, která nechá sůl krystalizovat uvnitř své vlastní struktury, místo aby ji pouštěla na povrch. Funguje, ale má omezenou životnost — obvykle 15 až 25 let, než se její póry solí zaplní. Na chráněné památce je navíc problematická, protože nejde o historickou technologii.',
      },
      {
        kind: 'p',
        text: 'Používáme ji tam, kde zdroj vlhkosti nelze odstranit a kde je omítka novodobá. Na dochované historické omítce nikdy.',
      },
      { kind: 'h2', text: 'Co nefunguje' },
      {
        kind: 'p',
        text: 'Elektroosmóza bez elektrod v konstrukci, prodávaná jako krabička na zdi. Nezávislá měření opakovaně neprokázala účinek. Cena bývá v desítkách tisíc a nabídka obvykle přichází s dvacetiletou zárukou od firmy, která na trhu není pět let.',
      },
      {
        kind: 'note',
        title: 'Jak to poznat',
        text: 'Zeptejte se na měření gravimetrickou metodou před instalací a po roce provozu, provedené akreditovanou laboratoří. Kdo ho nedodá, prodává krabičku.',
      },
      { kind: 'h2', text: 'Injektáž a podřezání' },
      {
        kind: 'p',
        text: 'Obojí funguje, obojí je zásah do konstrukce a obojí je na památce třeba projednat. Chemická injektáž je šetrnější, ale u smíšeného zdiva s dutinami bývá nespolehlivá — infuzní clona se nespojí. Podřezání je spolehlivější, ale u nepravidelného kamenného zdiva prakticky neproveditelné.',
      },
      {
        kind: 'p',
        text: 'U historických staveb obvykle doporučujeme nejdřív vyčerpat všechny možnosti odvodnění a odvětrání. Teprve když nestačí, přichází na řadu clona.',
      },
    ],
  },
  {
    slug: 'jak-cist-restauratorskou-zpravu',
    title: 'Jak číst restaurátorskou zprávu',
    perex:
      'Dostali jste dvousetstránkový dokument a nevíte, kde začít. Šest míst, podle kterých poznáte, jestli je zásah odvedený dobře.',
    category: 'Proces',
    published: '2025-11-27',
    readingMinutes: 5,
    author: 'Klára Bendová',
    image: matPatina,
    imageAlt: 'Zvětralý kamenný povrch se zbytky původní barevnosti',
    body: [
      {
        kind: 'p',
        text: 'Restaurátorská zpráva je povinná příloha dokončeného zásahu na kulturní památce. Pro většinu investorů je to ale hlavně tlustý svazek, který někam založí. Škoda — je to jediný dokument, podle kterého se dá zpětně posoudit kvalita práce.',
      },
      { kind: 'h2', text: 'Šest míst, na která se dívat' },
      {
        kind: 'ol',
        items: [
          'Jméno a číslo licence odpovědného restaurátora. Musí být uvedeno a musí souhlasit se smlouvou. Pokud se liší, ptejte se proč.',
          'Konkrétní receptury. „Vápenná malta" nestačí. Musí být uvedeno pojivo, plnivo, poměr a maximální zrno. Bez toho nelze zásah v budoucnu navázat.',
          'Zaměření doplňků. Kde přesně je nový materiál. Bez toho bude příští restaurátor za třicet let hádat, co je originál.',
          'Fotodokumentace všech tří fází. Před, v průběhu, po. Průběžné snímky jsou nejdůležitější — na hotové práci už není vidět, co se dělo pod ní.',
          'Odchylky od záměru. Každý zásah se v něčem odchýlí. Zpráva, ve které není žádná odchylka, buď zamlčuje, nebo se neprovedl žádný průzkum.',
          'Plán následné péče. Konkrétní intervaly a konkrétní úkony, ne věta „doporučujeme pravidelnou údržbu".',
        ],
      },
      { kind: 'h2', text: 'Červené vlajky' },
      {
        kind: 'ul',
        items: [
          'Technické listy výrobců místo popisu vlastní receptury.',
          'Fotografie pouze celkových pohledů, žádné detaily.',
          'Formulace „bylo použito osvědčených technologií" bez uvedení jakých.',
          'Chybějící mapa poruch a zaměření zásahů.',
          'Zpráva odevzdaná dřív než měsíc po dokončení. Na fotodokumentaci a vyhodnocení to nestačí.',
        ],
      },
      {
        kind: 'note',
        title: 'Kolik má zpráva mít stran',
        text: 'Neexistuje norma. Orientačně: u drobné akce do 500 tisíc bývá 30 až 60 stran, u vícemilionové 150 a více. Naše zpráva ke kutnohorskému portálu má 214 stran, z toho 96 stran fotodokumentace.',
      },
    ],
  },
  {
    slug: 'kdy-staci-konzervace-a-kdy-je-nutna-rekonstrukce',
    title: 'Kdy stačí konzervace a kdy je nutná rekonstrukce',
    perex:
      'Nejtěžší rozhodnutí v oboru. Kolik chybějící hmoty se má doplnit — a kdo o tom vlastně rozhoduje.',
    category: 'Proces',
    published: '2025-09-09',
    readingMinutes: 6,
    author: 'Vojtěch Sirotek',
    image: matKamen,
    imageAlt: 'Plocha ručně opracovaného kamene v šikmém světle',
    body: [
      {
        kind: 'p',
        text: 'Konzervace znamená zastavit degradaci a zachovat stav takový, jaký je. Rekonstrukce znamená vrátit tvar, který někdy existoval. Mezi tím leží celá škála možností a rozhodnutí o tom, kam na ní sáhnout, je nejtěžší část naší práce.',
      },
      { kind: 'h2', text: 'Výchozí pravidlo: minimální nutný zásah' },
      {
        kind: 'p',
        text: 'Základní princip památkové péče zní, že se má zasahovat jen tolik, kolik je nezbytné. Důvod je prostý — každý zásah odstraňuje část původní hmoty a část informace. Čím méně zasáhneme, tím víc zůstane pro ty, kdo přijdou po nás s lepšími metodami.',
      },
      {
        kind: 'p',
        text: 'V praxi to znamená, že chybějící prst na barokní soše obvykle nedoplňujeme. Prázdné místo je pravdivější než náš odhad toho, jak vypadal.',
      },
      { kind: 'h2', text: 'Kdy se doplňuje' },
      {
        kind: 'ul',
        items: [
          'Když chybějící hmota ohrožuje zbytek. Chybí-li horní část římsy, voda teče dovnitř a zničí zdivo pod ní. Tam doplňujeme vždy.',
          'Když je dochovaná předloha. Existuje-li druhá polovina symetrického prvku nebo přesná historická fotografie, doplnění není odhad, ale odečet.',
          'Když je narušená čitelnost celku. U sousoší, kde chybí dvě figury z dvaceti, se doplňuje. U torza, ze kterého zbyla třetina, ne.',
          'Když si to vyžádá provoz. Schodišťový stupeň, po kterém se chodí, musí být celý. Bezpečnost má přednost.',
        ],
      },
      { kind: 'h2', text: 'Doplněk se nemá vydávat za originál' },
      {
        kind: 'p',
        text: 'Když už doplňujeme, děláme to tak, aby to při bližším pohledu bylo poznat. Ne rušivě — z pěti metrů má být celek jednotný. Ale ze dvou metrů má být zřejmé, co je z roku 1731 a co z roku 2022.',
      },
      {
        kind: 'p',
        text: 'Doplňky navíc zaměřujeme a v dokumentaci vynášíme do výkresu. Někdy je i datujeme přímo do kamene, na skrytém místě.',
      },
      {
        kind: 'quote',
        text: 'Restaurátor není autor. Když se v jeho práci pozná rukopis, něco udělal špatně.',
        cite: 'Vojtěch Sirotek',
      },
      { kind: 'h2', text: 'Kdo o tom rozhoduje' },
      {
        kind: 'p',
        text: 'Formálně orgán státní památkové péče na základě našeho záměru. Fakticky je to výsledek jednání mezi restaurátorem, památkářem a investorem — a nejlepší výsledky vznikají tam, kde všichni tři mluví spolu už při průzkumu, ne až u kolaudace.',
      },
    ],
  },
  {
    slug: 'zima-na-stavbe-proc-vapno-nesnasi-mraz',
    title: 'Zima na stavbě: proč se vápno nedá dělat pod 5 °C',
    perex:
      'Každý podzim tentýž rozhovor s investorem, který by rád stihl termín. Vysvětlení, proč to nejde, i když by se moc chtělo.',
    category: 'Z dílny',
    published: '2025-10-14',
    readingMinutes: 4,
    author: 'Marek Dohnal',
    image: procesLeseni,
    imageAlt: 'Interiér kostela s lešením postaveným kolem klenby',
    body: [
      {
        kind: 'p',
        text: 'Vápenná malta netvrdne vysycháním. Tvrdne chemickou reakcí — hydroxid vápenatý přijímá ze vzduchu oxid uhličitý a mění se zpět na uhličitan vápenatý, tedy na vápenec. Této reakci se říká karbonatace a je pomalá: u běžné spáry trvá měsíce, v hloubce i roky.',
      },
      { kind: 'h2', text: 'Dvě věci, které mráz udělá' },
      {
        kind: 'p',
        text: 'Za prvé reakci zastaví. Pod přibližně 5 °C karbonatace prakticky ustává. Malta zůstane měkká a v tomto stavu bude čekat na jaro — pokud přežije.',
      },
      {
        kind: 'p',
        text: 'Za druhé ji zmrazí. Voda v pórech nezatvrdlé malty při zamrznutí zvětší objem o 9 procent a strukturu roztrhá. Na jaře to vypadá jako hotová práce a při prvním dotyku se to sype.',
      },
      {
        kind: 'note',
        title: 'Proč nestačí zaplachtovat a přitopit',
        text: 'Temperovaný prostor problém částečně řeší, ale topení zároveň vysušuje vzduch — a malta bez vlhkosti nekarbonatuje. Museli bychom současně topit a zvlhčovat, sledovat rosný bod a hlídat kondenzaci na chladném kameni. U velkých ploch to bývá dražší než počkat.',
      },
      { kind: 'h2', text: 'Co v zimě děláme místo toho' },
      {
        kind: 'ul',
        items: [
          'Dílenské práce — repliky, modelace, formy, odlitky. Kamenická dílna jede celý rok.',
          'Průzkumy v interiérech a laboratorní rozbory.',
          'Restaurátorské zprávy z letní sezóny. Na ty v létě není čas.',
          'Zaměřování, fotogrammetrie, příprava výkresů na další sezónu.',
          'Školení a kurzy. V zimě 2025 jsme s celou dílnou strávili týden v lomu v Hořicích.',
        ],
      },
      { kind: 'h2', text: 'Praktický důsledek pro termíny' },
      {
        kind: 'p',
        text: 'Sezóna pro vnější vápenné práce trvá od 15. dubna do 15. října. Pokud vám dodavatel slíbí spárování v listopadu, buď použije cement, nebo počítá s tím, že reklamace přijde až po záruce.',
      },
      {
        kind: 'p',
        text: 'Na Lipnici jsme kvůli tomu prodloužili zakázku o celou sezónu. Investor s tím souhlasil, protože alternativou bylo dělat to znovu.',
      },
    ],
  },
];

export const ARTICLES_PER_PAGE = 4;

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function sortedArticles(): Article[] {
  return [...articles].sort((a, b) => b.published.localeCompare(a.published));
}
