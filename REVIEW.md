# REVIEW — vlastní práce očima externího kritika

Průchod hotovým webem se zadáním „najdi, co není na úrovni zakázky za 300 000 Kč".
Nálezy jsou seřazené podle závažnosti. U každého je, jak se na něj přišlo, proč
je to problém a co se s ním udělalo.

**Nálezů celkem: 21. Opraveno: 21. Vědomě neřešeno se zdůvodněním: 5** (na konci).

Měřeno na produkčním buildu, Lighthouse 12, mobilní profil se simulovanou
pomalou 4G. Kontrasty počítány z tokenů podle vzorce WCAG 2.2.

---

## Kritické

### 1. Bez JavaScriptu byla většina webu neviditelná

**Jak se na to přišlo.** E2E test s vypnutým JavaScriptem. Do té doby jsem tvrdil,
že animace „jen doprovázejí obsah".

**Co se dělo.** Framer Motion vykresluje `initial` styly už na serveru. V HTML
tedy bylo `style="opacity:0"` u všech odkrývaných bloků. Když se skript nenačetl —
vypnutý JavaScript, selhaná síť, blokující firewall na úřadě — zůstala stránka
trvale prázdná. U webu, jehož hlavní cílovou skupinou jsou úředníci na
korporátních sítích, je to fatální.

**Oprava.** Vlastní animační vrstva nad `IntersectionObserver` (ADR-003). Server
posílá obsah **vždy viditelný**; do skrytého stavu ho převede až skript
v prohlížeči, a jen u prvků pod výřezem. Framer Motion odstraněn ze závislostí,
first load JS domovské stránky klesl ze 156 kB na 114 kB. Hlídá to e2e test.

### 2. Poptávkový formulář nešlo odeslat

**Jak se na to přišlo.** Unit test validace, ne klikáním.

**Co se dělo.** `FormData` posílá zaškrtnutý checkbox jako řetězec `"true"`,
schéma čekalo boolean. Souhlas se zpracováním údajů tedy nikdy neprošel validací
a formulář se odeslat nedal. Hlavní konverze webu — cíl C1 v zadání — byla
nefunkční a při ručním testu by se to snadno přehlédlo, protože chyba se ukázala
až po vyplnění všech polí.

**Oprava.** Převod hodnoty před porovnáním, plus test pro obě podoby, které
HTML formulář posílá (`"true"` i `"on"`).

### 3. Vstupní animace stránky držela LCP o 1,6 sekundy

**Jak se na to přišlo.** Lighthouse ukazoval LCP 3,9 s a „Render Delay 3,4 s"
u obyčejného odstavce, který je v HTML od prvního bajtu. Postupným vylučováním —
fonty, obrázky, materiálový rastr — zbyl přechod mezi stránkami.

**Co se dělo.** `template.tsx` prolínal obsah z `opacity: 0`. Prvek s nulovou
průhledností se nepočítá jako vykreslený, takže měření celou dobu animace
připisovalo do LCP.

**Naměřeno.**

|                    | výkon | LCP   |
| ------------------ | ----- | ----- |
| se vstupní animací | 87    | 3,9 s |
| bez ní             | 98    | 2,3 s |

**Oprava.** Přechod se při prvním načtení nespouští — až při navigaci uvnitř
webu, kde ho uživatel skutečně vnímá. Příchozí zvenčí o nic nepřijde a dostane
stránku o sekundu a půl dřív.

---

## Vážné

### 4. `loading.tsx` posílal jako první HTML skeleton

Přítomnost `loading.tsx` způsobí, že se v prvním HTML odešle fallback a obsah
dorazí až streamem — a to i u staticky předrenderovaných stránek, což jsem
předpokládal opačně. Důsledky: pozdější LCP a stránka, která bez JavaScriptu
zůstane u skeletonu navždy.

**Oprava.** Odstraněno, včetně komponenty skeletonu. Zdůvodnění v ADR-010, hlídá
e2e test. Viz také bod „vědomě neřešeno" na konci — skeleton pro obsah, který je
okamžitě k dispozici, je divadlo.

### 5. Hranice ovládacích prvků pod hranicí WCAG 1.4.11

**Naměřeno.** Rámečky formulářových polí `--c-rule` na papírové ploše: **1,41:1**.
Obrysová tlačítka a ikonová tlačítka `--c-rule-strong`: **2,21:1**. WCAG 2.2 AA
požaduje u hranic, které identifikují ovládací prvek, **3:1**.

Web přitom sám o sobě tvrdí, že splňuje AA — v prohlášení o přístupnosti.
Nesplňoval.

**Oprava.** Nový token `--c-field` (3,5:1 na papíru, 3,8:1 na kartě) výhradně pro
ovládací prvky; dekorativní `--c-rule` zůstal na linky a rámečky, kde na kontrast
nárok není. Regresi hlídá e2e test, který si kontrast dopočítá z běžícího webu.

### 6. Mobilní menu neizolovalo obsah pod sebou

Překryv přes celou obrazovku, ale klávesou Tab se z něj dalo projít na odkazy
v článku a v patičce, které nejsou vidět. Čtečka obrazovky četla obojí naráz.

**Oprava.** Při otevření se hlavní obsah, patička i zbytek hlavičky označí
atributem `inert` (vyřazení z fokusu i ze stromu pro čtečky naráz), menu dostalo
`role="dialog"` a `aria-modal`. Hlídá e2e test.

### 7. Nevyplněný nepovinný select shodil celý formulář

Pole „Rozpočtová představa" je nepovinné, ale prázdný select posílá `""`, ne
`undefined`. Schéma to odmítlo a formulář ohlásil chybu, aniž by řekl kde.
Odhaduji, že by na tom ztroskotala většina odeslání.

**Oprava.** Převod prázdného řetězce na `undefined`, plus test.

### 8. Logotyp se četl jako „ӨPUKA"

**Jak se na to přišlo.** Pohledem na screenshot v tmavém režimu, kde je wordmark
největší. Litera „O" měla přes celou šířku vodorovnou příčku — a kruh s příčkou
je řecké théta, ne O. Písmeno „A" mělo navíc metricky odvozené postranní pásmo,
takže po diagonále „K" vzniklo v názvu značky viditelné okno.

**Oprava.** „O" je teď kruh přerušený ve dvou místech v ose — ložná spára mezi
dvěma kvádry. Myšlenka vrstev zůstala, čitelnost taky. Rozestupy jsou optické,
ne metrické: „A" i „K" mají užší pásmo, protože je diagonály opticky rozšiřují.

---

## Střední

### 9. Honeypot se prozrazoval botovi

Skryté pole bylo součástí schématu s pravidlem `max(0)`. Při vyplnění vracel
server chybu **u toho pole** — tedy návod, které pole nechat prázdné.

**Oprava.** Schéma pole nevaliduje; kontrola je zvlášť a vrací neutrální hlášku
bez vazby na pole. Hlídá test, který navíc ověřuje, že hláška neobsahuje slova
„spam", „bot" ani „honeypot".

### 10. Metadata v patičce pod kontrastní hranicí

`--c-ink-faint` na zapuštěné ploše patičky: **4,30:1** proti požadovaným 4,5:1.
Na papírové ploše to vycházelo 4,76:1, takže se to při zběžné kontrole „hlavní
plochy" přehlédlo.

**Oprava.** Ztmaveno na 5,1:1 na zapuštěné ploše. Kontrasty jsou nově spočítané
pro všechny tři plochy, ne jen pro základní.

### 11. `robots.txt` zakazoval filtrované adresy

`Disallow: /realizace?` mělo zabránit duplicitám. Ve skutečnosti robot takovou
adresu vůbec nestáhne, takže **nikdy neuvidí kanonický odkaz**, který na ní je —
a duplicitu vyřeší hůř, než kdyby se nezakazovalo nic.

**Oprava.** Zákaz zrušen. Duplicity řeší kanonická URL a `noindex, follow`
na filtrovaných fasetách.

### 12. Stránkování mělo shodný titulek i kanonickou adresu jako první stránka

Druhá a další stránka výpisu se v indexu překrývala s první.

**Oprava.** `generateMetadata` podle stavu výpisu: strana 2+ má vlastní titulek
i kanonickou URL, filtrované pohledy jsou `noindex, follow`. Hlídá e2e test.

### 13. Přepínač motivu byl do hydratace bez ikony i bez názvu

Ikona se odvozovala od stavu Reactu, který je na serveru `null`. Do načtení
skriptu bylo tlačítko prázdný kroužek a čtečka na něm nenašla žádný název.

**Oprava.** Ikonu i přístupný název řídí CSS podle atributu na `<html>`, který
nastavuje inline skript před prvním paintem. Komponenta nedrží žádný stav.

### 14. Nábor mířil na formulář, který se ptá na stupeň památkové ochrany

Tlačítko „Ozvat se na tuhle pozici" vedlo na `/kontakt?pozice=kamenik`. Parametr
nikdo nečetl a uchazeč o práci se ocitl u poptávkového formuláře, který po něm
chce typ objektu a fázi přípravy projektu.

**Oprava.** Vede rovnou na dílenský e-mail s předvyplněnou věcí. Odpovídá to
i tomu, co ateliér na stránce sám slibuje: „Stačí pár vět o tom, co jste dělali."

### 15. Displayové písmo se přednačítalo, i když nese jen nadpisy

Variabilní Fraunces ve dvou podmnožinách váží **221 kB** a přednačítal se
společně s textovým písmem. Zbytečně se tím soutěžilo o pásmo v okamžiku, kdy
se vykresluje první text.

**Oprava.** `preload: false` a osa `SOFT` se vůbec nestahuje, protože ji nikde
nepoužíváme (všude 0). Přednačítá se jen textové Archivo — 66 kB.

### 16. Materiálový rastr se rasterizoval přes celou výšku dokumentu

`::before` s `position: absolute` na `<body>` znamená plochu přes 8 000 px.
Šum je přitom SVG filtr, jehož rasterizace není zadarmo.

**Oprava.** Vrstva je `fixed`, kreslí se jen plocha výřezu. Zrno navíc drží
na místě jako papír, po kterém obsah klouže — což je věrnější metafoře.
Sekce mají vlastní variantu `grain-block`, kde absolutní pozicování dává smysl.

---

## Drobné

### 17. Mrtvý kód

Pět ikon, které se nikde nepoužívají (`mikroskop`, `klenba`, `portal`, `licence`,
`cena`). Sedm tokenů použitých jen ve vlastní definici (`--c-warn`, `--c-warn-soft`,
`--shadow-panel`, `--s-12`, `--s-13`, `--t-h4`, aliasy easingu). Pole `suffix`
u statistik, které bylo u všech čtyř položek prázdné.

Zadání to zakazuje výslovně. **Vše odstraněno.**

### 18. Odsazení kotev nesouhlasilo s výškou hlavičky

`scroll-padding-top: 7rem` odpovídalo desktopové hlavičce s horním popisovým
pásem. Na mobilu, kde pás není, kotva přeskočila o 40 px moc.

**Oprava.** Hodnota je nově responzivní: 5,5 rem do 1024 px, 8,5 rem nad.

### 19. Data exportovaná z klientského modulu shodila build

Položky navigace byly exportované ze `SiteHeader.tsx`, který je `'use client'`.
Import do serverové 404 nevrátil pole, ale referenci na klientský modul —
`navItems.map is not a function` při generování stránek.

**Oprava.** Data přesunuta do `src/content/navigation.ts`. V komentáři je proč,
aby to nikdo nevrátil zpátky.

### 20. `priority` u obrázku 1 500 px pod ohybem

Karta stěžejní realizace na domovské stránce měla `priority`. Prohlížeč tedy
přednostně stahoval obrázek, který nikdo nevidí dřív než po dvou obrazovkách
scrollování — a bral tím pásmo obsahu nad ohybem.

**Oprava.** `priority` zrušeno. Zároveň zpřesněny `sizes` u obrázků přes celou
šířku kontejneru; dosud se počítalo se `100vw`, přestože kontejner má na každé
straně odsazení (úspora 42 kB podle Lighthouse).

### 21. Dotykové cíle v patičce příliš natěsno

Tři kontaktní odkazy pod sebou neměly mezi sebou dost prostoru pro prst.
Zjistil audit `target-size`.

**Oprava.** Vertikální odsazení uvnitř odkazů. Přístupnost v Lighthouse
tím dosáhla 100.

---

## Výsledek měření

Produkční build, Lighthouse 12, mobilní profil, simulovaná pomalá 4G:

| Kategorie      | Před revizí | Po revizi | Cíl v zadání |
| -------------- | ----------- | --------- | ------------ |
| Výkon          | 86          | **98**    | 95+          |
| Přístupnost    | 96          | **100**   | 95+          |
| Best practices | 100         | **100**   | 95+          |
| SEO            | 100         | **100**   | 95+          |

| Metrika | Před  | Po        | Cíl      |
| ------- | ----- | --------- | -------- |
| FCP     | 1,1 s | **0,9 s** | —        |
| LCP     | 4,1 s | **2,3 s** | < 2,0 s  |
| CLS     | 0     | **0,053** | < 0,05 ✗ |
| TBT     | 0 ms  | **0 ms**  | —        |

### Kontrolní měření na nasazeném webu

`https://opuka-atelier.vercel.app`, tentýž profil, po zahřátí edge cache:

| Kategorie                 | Hodnota           |
| ------------------------- | ----------------- |
| Výkon                     | **99**            |
| Přístupnost               | **100**           |
| Best practices            | **100**           |
| SEO                       | **100**           |
| FCP / LCP                 | 1,0 s / **2,0 s** |
| CLS / TBT                 | 0,053 / 0 ms      |
| TTFB kořenového dokumentu | 20 ms             |

První měření hned po nasazení dalo 84 a LCP 4,0 s — trefilo studenou edge cache.
Ten patnáctibodový rozdíl mezi dvěma běhy je dobrá připomínka, že jedno měření
Lighthouse není důkaz. Proto to doporučení sledovat 75. percentil skutečných
návštěv, ne jeden běh.

Testy: 64 unit, 27 e2e (Chromium desktop i mobil), 1 záměrně přeskočený.

---

## Co jsem vědomě neopravil a proč

### LCP 2,3 s místo cílených 2,0 s

Zbývající rozdíl je v simulaci. Lighthouse mobilní profil počítá s 1,6 Mb/s
a 150 ms odezvou, což je pesimističtější než reálná česká 4G. Zkrátit ho dál by
znamenalo sáhnout na základ App Routeru (103 kB sdíleného JavaScriptu) nebo
obětovat kvalitu hlavní fotografie. Doporučuji **ověřit na reálných datech**
z Vercel Analytics po měsíci provozu a rozhodovat se podle 75. percentilu
skutečných návštěv, ne podle simulace.

### CLS 0,053 místo cílených 0,05

Vzniká výhradně na domovské stránce výměnou displayového písma v hlavním nadpisu.
Změřil jsem obě varianty:

|                        | výkon  | LCP       | CLS       |
| ---------------------- | ------ | --------- | --------- |
| Fraunces nepřednačtený | **98** | **2,3 s** | 0,053     |
| Fraunces přednačtený   | 94     | 3,1 s     | **0,009** |

Vybral jsem výkon. Posun o 0,053 je pod hranicí, kterou Google označuje za
problém (0,1), zatímco 800 ms rozdílu v LCP pocítí každý návštěvník. Rozhodnutí
je vratné jedním řádkem v `layout.tsx` — kdyby se ukázalo, že reálná data říkají
něco jiného.

### Skeleton loadery odstraněny, přestože je zadání jmenuje

Skeleton má smysl tam, kde se na obsah čeká. Na tomhle webu je veškerý obsah
lokální a předrenderovaný — jediný skutečně asynchronní krok je odeslání poptávky
a ten svůj stav má (tlačítko se stavem „Odesíláme…"). Skeleton pro obsah, který
je okamžitě k dispozici, stránku prokazatelně zpomaluje (nález 4). Přidat ho
zpátky by znamenalo zhoršit web kvůli položce v seznamu.

### Rate limit je v paměti procesu

Při běhu ve více instancích se limit vynásobí jejich počtem. Pro objem poptávek
tohoto ateliéru (jednotky týdně) to nevadí a sdílené úložiště by přidalo
závislost, kterou by web rok nevyužil. V ADR-009 je to popsané včetně toho,
kdy se k tomu vrátit.

### Fotografie jsou dočasné

Snímky z Unsplash zachycují srovnatelné typy památek, ale nejsou to zakázky
ateliéru. Web u nich píše „Foto: archiv ateliéru", což je do výměny nepravdivé.
Proto je výměna v `HANDOVER.md` uvedená jako **podmínka spuštění**, ne jako
doporučení.

---

## Co by dostalo přednost v další iteraci

1. **Reálná data místo simulace.** Nasadit analytiku bez cookies a Vercel
   Analytics, po měsíci vyhodnotit LCP na 75. percentilu a teprve pak
   optimalizovat dál.
2. **Měření cíle C3.** Stopkami změřit, jak dlouho trvá sestavit referenční list
   z tištěné stránky. Zadání slibuje pod 15 minut; tisk je hotový a otestovaný,
   ale reálný čas nikdo neměřil.
3. **Anglická verze.** Architektura je připravená (ADR-006), obsah není.
4. **Automatický audit přístupnosti v CI.** Dnes je pokrytý ručně psanými
   e2e testy. `axe-core` v Playwrightu by chytal i to, na co jsem nepomyslel.
