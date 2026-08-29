# ADR — Architecture Decision Record

Záznam technických rozhodnutí a jejich důvodů. Formát: kontext → rozhodnutí →
důsledky → co bylo zvažováno místo toho.

---

## ADR-001 — Next.js 15 (App Router) místo statického generátoru

**Kontext.** Web má 14 stránek, dvě dynamické sekce s filtrováním a stránkováním,
formulář se serverovou validací a rate limitem. Klient nechce CMS a obsah bude
měnit zřídka (několikrát ročně, přidání realizace).

**Rozhodnutí.** Next.js 15 s App Routerem, výchozí React Server Components,
nasazení na Vercel.

**Důsledky.**

- Většina stránek se předrenderuje staticky (`○`), detaily realizací a článků přes
  `generateStaticParams` (`●`). Do prohlížeče tak neteče žádný JavaScript navíc.
- `/realizace` a `/zurnal` zůstávají dynamické (`ƒ`), protože čtou `searchParams`.
  Filtrování je čistá funkce nad polem v paměti — režie je pod milisekundou.
- Server actions dávají formuláři serverovou validaci bez psaní vlastního API.
- Obrazový pipeline (AVIF/WebP, `sizes`, blur placeholder) je součástí frameworku,
  nemusí se stavět ručně.

**Zvažováno.** Astro — pro tenhle obsah by bylo méně JavaScriptu. Zamítnuto kvůli
formuláři se serverovou validací a rate limitem, kde by bylo nutné doplnit vlastní
backend. Čistý statický export — zamítnuto ze stejného důvodu.

---

## ADR-002 — Tailwind CSS 4 s tokeny v CSS proměnných, ne v konfiguraci

**Kontext.** Zadání požaduje design tokens jako jediný zdroj pravdy a světlý
i tmavý motiv.

**Rozhodnutí.** Tokeny se definují jako CSS proměnné v `:root` a `[data-theme='dark']`
a do Tailwindu se mapují přes `@theme inline`.

**Důsledky.**

- Přepnutí motivu je změna jedné hodnoty proměnné za běhu, ne přepis tříd.
  Žádné `dark:` varianty roztroušené po komponentách.
- Token se dá číst i mimo Tailwind (inline styly, canvas, tisk).
- `@theme inline` je nutnost: bez `inline` by Tailwind hodnotu zkopíroval při buildu
  a motiv by přestal fungovat.

**Zvažováno.** CSS Modules + vlastní utility — víc kódu, horší konzistence odsazení.
Tailwind 3 s `darkMode: 'class'` — vyžaduje duplikaci každé barevné třídy.

---

## ADR-003 — Vlastní animační vrstva místo animační knihovny

**Kontext.** První verze používala Framer Motion. Při testech bez JavaScriptu se
ukázalo, že knihovna vykresluje `style="opacity:0"` už na serveru — bez načteného
skriptu zůstala většina stránky trvale neviditelná.

**Rozhodnutí.** Vlastní `Reveal` / `Stagger` nad `IntersectionObserver`, přechody
dělá CSS. Framer Motion odstraněn ze závislostí.

**Důsledky.**

- Server posílá obsah **vždy viditelný**. Do stavu `pending` prvek převede až skript
  v prohlížeči — a jen tehdy, je-li pod výřezem. Bez JS je stránka celá čitelná.
- Prvky viditelné při načtení se neanimují vůbec, takže nic nebliká.
- `prefers-reduced-motion` se kontroluje ještě před schováním prvku, ne až
  v přechodu — při omezeném pohybu se tedy nikdy nic neschová.
- First load JS domovské stránky klesl ze 156 kB na 114 kB.
- Cena: ztratili jsme pružinovou fyziku a orchestraci variant. Pro tenhle web,
  kde jsou animace záměrně střídmé, to není ztráta.

**Zvažováno.** Ponechat Framer Motion a přebít stav v `<noscript>`. Fungovalo by
jen pro vypnutý JavaScript, ne pro pomalou nebo selhavší síť, a nechávalo by
v bundlu 50 kB navíc.

---

## ADR-004 — Obsah jako typované TypeScript moduly, ne CMS

**Kontext.** Klient mění obsah několikrát ročně: přibude realizace, občas text do
Žurnálu, jednou za čas člověk. Provoz CMS není v rozpočtu ani v předmětu dodávky.

**Rozhodnutí.** Obsah žije v `src/content/*.ts` jako typovaná data. Změna obsahu =
změna souboru = commit = automatické nasazení.

**Důsledky.**

- Chybějící pole nebo překlep ve slugu spadne při buildu, ne až na produkci.
  Sada testů v `tests/unit/content.test.ts` hlídá i vztahy mezi soubory
  (člověk odkazuje na existující realizaci, slugy jsou jedinečné).
- Vyhledávání a hromadná úprava fungují běžnými nástroji.
- Cena: klient musí umět editovat soubor a odeslat commit. Postup je krok za krokem
  popsaný v `HANDOVER.md`; pro jeho frekvenci úprav je to únosné.

**Zvažováno.** Headless CMS (Sanity, Payload) — přidává měsíční náklad a další
systém k údržbě kvůli pěti úpravám ročně. MDX — hodilo by se pro Žurnál, ale
u realizací je potřeba strukturovaná data, ne prózu.

---

## ADR-005 — Filtr jako GET formulář, ne klientský stav

**Kontext.** Investor si vyfiltruje realizace a chce výsledek poslat kolegovi
nebo přiložit do spisu.

**Rozhodnutí.** Filtr je obyčejný `<form method="get">`. JavaScript ho jen odesílá
při změně; ruční tlačítko je v `<noscript>`.

**Důsledky.**

- Výsledek má sdílitelnou URL, dá se otevřít v novém panelu a vrátit tlačítkem zpět.
- Funguje bez JavaScriptu — ověřeno e2e testem.
- Filtrování běží na serveru, takže do HTML jde rovnou výsledek. Klient nestahuje
  data všech dvanácti akcí, aby si z nich vybral tři.

**Zvažováno.** `useState` + klientské filtrování — jednodušší na napsání, ale
nesdílitelné a bez JS nefunkční.

---

## ADR-006 — i18n architektura připravená, ale jednojazyčný provoz

**Kontext.** Web dnes cílí výhradně na český trh. Anglická verze je v jednání
kvůli dvěma zahraničním investorům, ale zatím není zaplacená.

**Rozhodnutí.** Všechny UI řetězce jsou ve slovníku (`src/lib/i18n/dictionaries.ts`),
seznam jazyků a metadata v `src/lib/i18n/config.ts`. V komponentách není natvrdo
žádný řetězec rozhraní.

**Důsledky.** Přidání jazyka znamená: doplnit locale do `locales`, přidat slovník,
zabalit `app/` do segmentu `[locale]` a doplnit middleware pro detekci. Obsah
(realizace, články) by se rozšířil o jazykovou variantu v datovém souboru.
Odhad práce: 3–4 dny, žádné přepisování komponent.

**Zvažováno.** `next-intl` hned teď — přidává závislost a routovací vrstvu, kterou
by web rok nepoužil. Nedělat nic — pozdější zavedení by znamenalo projít všechny
komponenty a vytáhnout z nich řetězce.

---

## ADR-007 — Fotografie jako lokální statické importy, ne z externího zdroje

**Kontext.** Do dodání klientovy fotodokumentace používá web podkladové snímky
z Unsplash (viz `CREDITS.md`).

**Rozhodnutí.** Obrázky se stahují skriptem `scripts/fetch-images.mjs` do
`src/assets/img/` a importují staticky.

**Důsledky.**

- Statický import dá Next.js rozměry obrázku už při buildu → rezervované místo
  v layoutu → nulový posun (CLS).
- Automaticky vzniká blur placeholder z reálného obrázku.
- Web nezávisí na dostupnosti cizí domény ani na jejím CSP.
- Optimalizace do AVIF/WebP a responzivní velikosti řeší `next/image`.

**Zvažováno.** `remotePatterns` na `images.unsplash.com` — ušetří místo v repozitáři,
ale přidá externí závislost do kritické cesty vykreslení.

---

## ADR-008 — Doručení poptávky přes webhook, ne přes vlastní SMTP

**Kontext.** Ateliér používá běžný firemní e-mail a nemá vlastní poštovní bránu.
Poptávek chodí jednotky týdně.

**Rozhodnutí.** Server action odešle poptávku jako JSON na adresu v proměnné
`INQUIRY_WEBHOOK_URL` (Make, Zapier, vlastní endpoint nebo e-mailová brána).
Bez nastavené proměnné se poptávka zaloguje a uživateli se potvrdí přijetí.

**Důsledky.**

- Web neřeší doručitelnost, SPF ani DKIM. To je práce nástroje na druhém konci.
- Klient si může kdykoli změnit cíl — třeba přidat zápis do tabulky — bez zásahu
  do kódu.
- **Riziko:** dokud proměnná není nastavená, poptávky se nikam neodesílají.
  Server o tom loguje varování a `HANDOVER.md` to uvádí jako podmínku spuštění.

**Zvažováno.** Resend / SendGrid přímo v akci — vázalo by web na konkrétní službu
a její fakturaci.

---

## ADR-009 — Ochrana formuláře bez CAPTCHy

**Kontext.** Formulář vyplňují úředníci a správci památek. CAPTCHA je pro ně
bariéra a u reCAPTCHy navíc znamená cookies třetí strany, což je v rozporu
s bezcookies pozicí webu.

**Rozhodnutí.** Tři vrstvy bez interakce uživatele: honeypot, časová past
(minimálně 3 s od otevření formuláře) a rate limit 5 odeslání na IP za 10 minut.

**Důsledky.**

- Nulová zátěž pro člověka a žádné cookies.
- Honeypot záměrně nevrací chybu u vlastního pole — jinak by botovi prozradil,
  které pole nechat prázdné. Hlídá to unit test.
- Rate limit je v paměti procesu. Při více instancích se limit násobí počtem
  instancí; pro objem poptávek tohoto ateliéru to nevadí. Při přechodu na víc
  regionů je nutné přesunout ho do sdíleného úložiště.

**Zvažováno.** Cloudflare Turnstile — méně invazivní než reCAPTCHA, ale pořád
skript třetí strany. Necháno jako záložní řešení, pokud by spam překročil
únosnou mez.

---

## ADR-010 — Bez `loading.tsx`

**Kontext.** Původní verze měla skeleton stavy přes `loading.tsx`.

**Rozhodnutí.** Odstraněno.

**Důvod.** Přítomnost `loading.tsx` způsobí, že prvním odeslaným HTML je skeleton
a skutečný obsah dorazí až streamem — a to i u staticky předrenderovaných stránek.
Důsledky byly dva a oba měřitelné: pozdější LCP a stránka, která bez JavaScriptu
zůstane navždy u skeletonu. Ověřeno e2e testem, který na to hlídá i do budoucna.

Skutečný asynchronní stav na tomhle webu existuje jen jeden — odeslání poptávky —
a ten má vlastní stav tlačítka. Skeleton pro obsah, který je okamžitě k dispozici,
je divadlo, které zpomaluje.

**Zvažováno.** Suspense jen kolem výsledků filtru — neřeší to, protože bez JS by
u skeletonu zůstala aspoň ta část stránky.
