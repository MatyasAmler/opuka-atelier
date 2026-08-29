# OPUKA — web restaurátorského ateliéru

**Autorská studie.** OPUKA je vymyšlený restaurátorský a kamenický ateliér.
Zadání jsem si napsal sám — obor, cílové skupiny, obchodní cíle i obsah —
a pak ho odbavil jako skutečnou zakázku: od strategie přes vizuální identitu
a copy až po testy, CI a nasazení. Smyslem bylo postavit web na úrovni,
kterou obhájí rozpočet 300 000 Kč, a to včetně věcí, které nejsou vidět.

Next.js 15 · TypeScript · Tailwind CSS 4 · Lighthouse 99/100/100/100

**Živá verze: https://opuka-atelier.vercel.app**

Firma, lidé, realizace i firemní údaje jsou vymyšlené a fotografie jsou
ilustrační (viz [`CREDITS.md`](./CREDITS.md)). Kontaktní údaje na webu záměrně
nikam nevedou — telefon má nepřidělenou předvolbu a e-maily doménu `.example`,
která je podle RFC 2606 trvale vyhrazená pro dokumentaci.

Kudy se v projektu vyznat: [`BRIEF.md`](./BRIEF.md) je zadání a KPI,
[`ADR.md`](./ADR.md) deset technických rozhodnutí i s tím, co bylo zamítnuto,
a [`REVIEW.md`](./REVIEW.md) je vlastní kritická revize — 21 nálezů na vlastní
práci s naměřenými čísly, včetně pěti věcí, které jsem vědomě neopravil.

Zadání a obchodní cíle: [`BRIEF.md`](./BRIEF.md) · Vizuální směr a tokeny:
[`DESIGN_DIRECTION.md`](./DESIGN_DIRECTION.md) · Technická rozhodnutí:
[`ADR.md`](./ADR.md) · Návod pro klienta: [`HANDOVER.md`](./HANDOVER.md) ·
Vlastní kritika a opravy: [`REVIEW.md`](./REVIEW.md)

---

## Rychlý start

```bash
npm install
npm run images   # stáhne podkladové fotografie (jednorázově, viz CREDITS.md)
npm run dev
```

Web běží na `http://localhost:3000`.

## Příkazy

| Příkaz              | Co dělá                                                      |
| ------------------- | ------------------------------------------------------------ |
| `npm run dev`       | Vývojový server                                              |
| `npm run build`     | Produkční build                                              |
| `npm start`         | Spustí produkční build lokálně                               |
| `npm run typecheck` | Kontrola typů bez emitování                                  |
| `npm run lint`      | ESLint                                                       |
| `npm run format`    | Prettier — zapíše změny                                      |
| `npm test`          | Unit testy (Vitest)                                          |
| `npm run test:e2e`  | E2E testy (Playwright) — sám si postaví a spustí web         |
| `npm run images`    | Stáhne podkladové fotografie do `src/assets/img/`            |
| `npm run verify`    | Typy + lint + testy + build. Tohle pouštějte před nasazením. |

E2E testy potřebují jednorázově prohlížeč: `npx playwright install chromium`.

## Struktura projektu

```
src/
├── app/                    Routy (App Router)
│   ├── layout.tsx          Kořenový layout: fonty, motiv, JSON-LD, hlavička, patička
│   ├── template.tsx        Přechod mezi stránkami (čisté CSS)
│   ├── page.tsx            Domů
│   ├── realizace/          Výpis s filtrem a stránkováním + [slug] detail
│   ├── sluzby/ remeslo/ atelier/ lide/ kariera/ kontakt/
│   ├── zurnal/             Výpis s rubrikami + [slug] detail
│   ├── ochrana-osobnich-udaju/ cookies/ podminky-uziti/ pristupnost/
│   ├── actions/inquiry.ts  Server action pro poptávku
│   ├── not-found.tsx       404
│   ├── sitemap.ts robots.ts manifest.ts icon.tsx opengraph-image.tsx
│   └── globals.css         DESIGN TOKENS + základ + utility + tisk
│
├── components/
│   ├── brand/              Logotyp (SVG) a ikonografie
│   ├── layout/             Hlavička, patička, skip link, přepínač motivu
│   ├── ui/                 Primitiva: tlačítka, štítky, mřížka, tabulka fakt, stránkování
│   ├── motion/             Reveal, Stagger, CountUp, ukazatel čtení
│   ├── projects/           Karta realizace a filtr
│   ├── forms/              Poptávkový formulář
│   └── legal/              Sazba právních dokumentů
│
├── content/                ► OBSAH WEBU — tady se edituje
│   ├── site.ts             Firemní údaje, kontakty, čísla, segmenty
│   ├── projects.ts         12 realizací
│   ├── journal.ts          6 odborných textů
│   ├── people.ts           9 lidí + směrování kontaktů
│   ├── services.ts         6 služeb + hranice oboru
│   ├── process.ts          7 fází obnovy + slovníček
│   ├── jobs.ts             Otevřené pozice
│   ├── atelier.ts          Historie, laboratoř, vybavení, hodnoty, certifikace
│   ├── legal.ts            Čtyři právní dokumenty
│   └── navigation.ts       Položky hlavního menu
│
├── lib/
│   ├── typography.ts       Česká typografie (nezlomitelné mezery, uvozovky, pomlčky)
│   ├── filters.ts          Filtrování a stránkování — čisté funkce
│   ├── validation.ts       Schéma poptávky, antispam, rate limit
│   ├── seo.ts              Metadata a JSON-LD
│   ├── utils.ts            cn(), absolutní URL
│   └── i18n/               Slovník a konfigurace jazyků
│
└── assets/img/             Fotografie (stahuje `npm run images`)

tests/
├── unit/                   Vitest — typografie, filtry, validace, integrita obsahu
└── e2e/                    Playwright — poptávka a přístupnost
```

## Design systém

Všechny tokeny jsou v `src/app/globals.css` v sekci `DESIGN TOKENS`. Komponenty
nesmí používat surové hodnoty — barva, odstup i velikost písma vždy přes token.

- **Barvy** mají role, ne jména odstínů: `--c-ground`, `--c-ink`, `--c-accent`.
  Tmavý motiv přepisuje tytéž proměnné, nic dalšího se nemění.
- **Typografická škála** je fluidní přes `clamp()`, jedenáct stupňů od `--t-micro`
  po `--t-display`.
- **Mřížka** je 12sloupcová s asymetrickým základním rozvržením `2 / 7 / 3`
  (popisový sloupec / obsah / vzduch) — utility `grid-sheet`, `col-legend`,
  `col-main`, `col-aside`.
- **Pohyb** má tři délky a dvě křivky. Vše respektuje `prefers-reduced-motion`.

## Proměnné prostředí

| Proměnná               | Povinná              | K čemu                                                                  |
| ---------------------- | -------------------- | ----------------------------------------------------------------------- |
| `INQUIRY_WEBHOOK_URL`  | **ano pro produkci** | Kam se odesílají poptávky. Bez ní se jen logují.                        |
| `NEXT_PUBLIC_SITE_URL` | ne                   | Kanonická adresa. Na Vercelu se bere z `VERCEL_PROJECT_PRODUCTION_URL`. |

Lokálně vložte do `.env.local`.

## Nasazení

Vercel, projekt `opuka-atelier`:

```bash
npx vercel deploy --prod --yes
```

Build i nasazení běží bez dalšího nastavení. Před nasazením pouštějte `npm run verify`.

## Výkonový rozpočet

Naměřeno na nasazeném webu (Lighthouse 12, mobilní profil, teplá edge cache):
**výkon 99 · přístupnost 100 · best practices 100 · SEO 100**, LCP 2,0 s, CLS 0,053.
Rozbor a nálezy v [`REVIEW.md`](./REVIEW.md).

| Metrika       | Cíl         | Jak se drží                                                                                 |
| ------------- | ----------- | ------------------------------------------------------------------------------------------- |
| LCP           | < 2,0 s     | Hero obrázek `priority`, statické importy s rozměry, fonty přes `next/font` s preloadem     |
| CLS           | < 0,05      | Statické importy dávají poměr stran, `scrollbar-gutter: stable`, žádné pozdě vkládané prvky |
| First load JS | < 130 kB    | Server komponenty všude, kde to jde; žádná animační knihovna                                |
| Přístupnost   | WCAG 2.2 AA | Sémantické HTML, skip link, focus ring, ověřené kontrasty                                   |

## Testy

- **Unit** (`tests/unit`) — typografie, filtrování a stránkování, validace formuláře
  včetně antispamu a integrita obsahu (jedinečné slugy, existující odkazy mezi soubory).
- **E2E** (`tests/e2e`) — obchodní cesta od domovské stránky po odeslanou poptávku,
  přístupnost (skip link, jeden h1 na stránku, alt texty, chování bez animací)
  a funkčnost výpisu bez JavaScriptu.

CI běží na GitHub Actions ve dvou úlohách: statická kontrola a e2e.
Pre-commit hook pouští `lint-staged` a typovou kontrolu.

## Fotografie

Podkladové snímky jsou z Unsplash a jsou **dočasné** — před spuštěním je klient
nahradí vlastní fotodokumentací. Seznam a licence: [`CREDITS.md`](./CREDITS.md).
Postup výměny: [`HANDOVER.md`](./HANDOVER.md).
