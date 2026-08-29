# DESIGN DIRECTION — OPUKA

Dvě art direction varianty. Doporučená je **A**. Rozhodnutí ke schválení klientem.

---

## Varianta A — „Kartotéka" (archivní editorial + technický popis) ★ doporučeno

**Myšlenka:** web vypadá jako **restaurátorská dokumentace** — deska z archivu, na které
je nahoře vlevo popisové pole (číslo akce, lokalita, rok, měřítko), uprostřed materiál
nebo kresba a pod ní věcný popisek. Je to přesně ten artefakt, který ateliér vyrábí.
Značka tak nemluví o odbornosti, ale je z ní udělaná.

**Proč sedí:** segment A (investor) potřebuje důkaz a pořádek — kartotéka je vizuální
řeč důvěryhodné evidence. Segment B (architekt) čte výkresy denně. A odlišuje ateliér od
konkurence, která používá fotky lešení na modrém gradientu.

| Prvek             | Řešení                                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Báze              | teplá papírová plocha barvy opuky, ne bílá                                                                                                                               |
| Kontrast          | temný inkoust, hairline linky 1 px, žádné stíny                                                                                                                          |
| Akcent            | **minium** (suřík) — historický červenooranžový pigment, kterým se od baroka značily zásahy do kamene. Používá se jen na linky, čísla, odkazy a focus — nikdy na plochu. |
| Sekundární akcent | **měděnka** (verdigris) — patina mědi, pro stavové značky                                                                                                                |
| Display           | Fraunces (variabilní, opsz + WONK) — vysoký kontrast, ostré, mírně nepravidelné patky. Působí jako vysekané, ne jako Times.                                              |
| Text / UI         | Archivo (grotesk, variabilní šířka) — technická, neutrální, výborná diakritika                                                                                           |
| Metadata          | IBM Plex Mono — popisová pole, čísla akcí, tabulky, měřítka                                                                                                              |
| Mřížka            | 12 sloupců, ale layout asymetrický 2 / 7 / 3: úzký levý _popisový sloupec_ nese číslo a metadata, hlavní blok je posunutý, pravý vzduch se střídavě otevírá              |
| Vizuál            | procedurálně generované **materiálové plochy** (opuka, vápenná omítka, patina) + kresby nárysů. Žádné stock fotky.                                                       |
| Pohyb             | přesný, krátký, „mechanický": odkrytí zdola s clip-path (jako sejmutí krycí vrstvy), linky, které se dokreslují, čísla, která odpočítávají                               |
| Dark mode         | ano — „dílna po setmění": inkoustová báze, papír jako text, minium zesvětlené na kontrast                                                                                |

**Riziko:** archivní estetika může sklouznout k muzeálnosti. Bráníme se
technickým monospace registrem a tvrdou mřížkou — výsledek je _dokumentace_, ne _nostalgie_.

---

## Varianta B — „Sonda" (technický brutalismus)

**Myšlenka:** web jako **laboratorní protokol**. Výchozí tmavé pozadí, monospace jako
hlavní písmo, viditelná mřížka, data v tabulkách, stratigrafické diagramy nátěrových
vrstev jako hlavní obrazový motiv. Ostré, nesmlouvavé, bez papíru.

| Prvek  | Řešení                                                            |
| ------ | ----------------------------------------------------------------- |
| Báze   | grafitová #101214, panely #171A1D                                 |
| Akcent | signální vápenná bílá + jedna chladná zeleň                       |
| Písmo  | JetBrains Mono na nadpisy i UI, grotesk jen na dlouhý text        |
| Layout | tvrdá viditelná mřížka, plné rámečky, nulové zaoblení             |
| Pohyb  | žádné easing křivky, jen step() přechody, „terminálový" charakter |

**Proč to nedoporučuji:** je to silnější _design_, ale slabší _nástroj_. Segment A
(investiční referent na úřadě, 55 let) čte web na starém monitoru v kanceláři a tmavý
laboratorní protokol mu snižuje důvěru, ne zvyšuje. Segment C (soukromý vlastník) se
v něm ztratí. Varianta B by fungovala pro ateliér, který cílí na architekty a galerie.
OPUKA má 46 % obratu z veřejných zakázek.

---

## Design tokens — varianta A

### Barvy (role, ne názvy odstínů)

| Token                | Světlý    | Tmavý     | Role                                 |
| -------------------- | --------- | --------- | ------------------------------------ |
| `--c-ground`         | `#EFEAE0` | `#15120F` | základní plocha stránky              |
| `--c-surface`        | `#F7F4EE` | `#1D1917` | karty, panely, elevace               |
| `--c-surface-sunken` | `#E5DFD2` | `#100E0C` | zapuštěné plochy, tabulky            |
| `--c-ink`            | `#17130F` | `#F2EDE3` | primární text                        |
| `--c-ink-muted`      | `#5A5148` | `#A99E90` | sekundární text, popisky             |
| `--c-ink-faint`      | `#8A8073` | `#7B7267` | metadata, disabled                   |
| `--c-rule`           | `#CFC6B4` | `#332C26` | linky, rámečky                       |
| `--c-rule-strong`    | `#A99E88` | `#4A4038` | zvýrazněné linky                     |
| `--c-accent`         | `#B23A20` | `#E5714F` | minium — odkazy, čísla, aktivní stav |
| `--c-accent-ink`     | `#FFF6F1` | `#1A0E09` | text na akcentní ploše               |
| `--c-accent-soft`    | `#F0DBD2` | `#3A1E14` | jemné podbarvení akcentu             |
| `--c-support`        | `#2F5D53` | `#6FAE9C` | měděnka — stavy, tagy                |
| `--c-warn`           | `#9A6A16` | `#D9A441` | okr — upozornění                     |
| `--c-focus`          | `#B23A20` | `#E5714F` | focus ring (2 px + 2 px offset)      |

Ověřené kontrasty (WCAG 2.2 AA): ink/ground 15,2:1 · ink-muted/ground 6,4:1 ·
accent/ground 5,1:1 · accent na surface 5,4:1 · focus ring vůči ground 5,1:1.

### Typografie

Fluidní škála, `clamp()`, poměr 1,2 na malých a 1,333 na velkých plochách.

| Token         | Velikost       | Písmo / řez                                   | Použití              |
| ------------- | -------------- | --------------------------------------------- | -------------------- |
| `--t-display` | 3,4 – 7,5 rem  | Fraunces 300, opsz 144, WONK 1                | název stránky, hero  |
| `--t-h1`      | 2,6 – 4,2 rem  | Fraunces 400                                  | nadpis stránky       |
| `--t-h2`      | 1,9 – 2,8 rem  | Fraunces 400                                  | sekce                |
| `--t-h3`      | 1,35 – 1,7 rem | Fraunces 500                                  | podsekce             |
| `--t-h4`      | 1,05 – 1,2 rem | Archivo 600                                   | vnitřní nadpisy      |
| `--t-lead`    | 1,15 – 1,4 rem | Archivo 400, ř. 1,55                          | perex                |
| `--t-body`    | 1 rem / 17 px  | Archivo 400, ř. 1,65                          | text                 |
| `--t-small`   | 0,875 rem      | Archivo 400                                   | popisky              |
| `--t-meta`    | 0,75 rem       | Plex Mono 500, letterspacing 0,08em, VERZÁLKY | popisové pole, čísla |
| `--t-micro`   | 0,6875 rem     | Plex Mono 400                                 | poznámky pod čarou   |

Optická pravidla: nadpisy `text-wrap: balance`, perex `text-wrap: pretty`,
záporný tracking u display (−0,02em), visící interpunkce u citací, `hyphens: auto` s českým
jazykovým atributem, nezlomitelné mezery po jednopísmenných předložkách (řeší build skript).

### Prostor a mřížka

Základ 4 px. Škála: `4 8 12 16 24 32 40 56 72 96 128 176 240`.
Kontejner 1 320 px, vnitřní okraj 20 px (mobil) → 48 px (desktop).
Mřížka: 12 sloupců, mezera 24 px. Základní asymetrické rozvržení `2 / 7 / 3`
(popisový sloupec / obsah / vzduch), na sekcích se zrcadlí na `3 / 7 / 2`.

### Radius, linky, elevace

Radius 0 px všude kromě štítků (2 px) a avatarů (kruh). Elevace se nedělá stínem, ale
**linkou a posunem plochy** — stín je v této estetice cizí prvek. Jediná výjimka: dropdown
filtru (`0 12px 32px -12px rgba(23,19,15,.28)`).

### Pohyb

| Token                                | Hodnota                       | Použití               |
| ------------------------------------ | ----------------------------- | --------------------- |
| `--e-out`                            | `cubic-bezier(.22,.61,.36,1)` | vstupy                |
| `--e-in-out`                         | `cubic-bezier(.65,0,.35,1)`   | přesuny               |
| `--d-fast` / `--d-base` / `--d-slow` | 140 / 260 / 520 ms            | mikro / prvek / sekce |

Vše za `@media (prefers-reduced-motion: reduce)` degraduje na okamžité zobrazení
(žádné posuny, žádné clip-path animace, jen opacity 0→1 v 0 ms).

### Logotyp

Wordmark **OPUKA** vysazený z Fraunces s upravenou literou „O" (vodorovná dělící linka =
vrstva usazeniny). Značka: čtverec s třemi vrstvami (stratigrafie) a odsekaným rohem.
Formáty: plná horizontální, značka samotná (favicon, avatar), jednobarevná verze.
Ochranná zóna = výška „O". Minimální šířka wordmarku 96 px.

### Ikonografie

Vlastní sada, 24 × 24, tah 1,25 px, ostré konce, žádné výplně — kreslené jako
technický výkres, ne jako UI sada. 14 ikon: sonda, kladivo, mikroskop, vrstva, klenba,
portál, socha, zdivo, dokument, licence, mapa, telefon, obálka, šipka.

---

## Rozhodnutí ke schválení

1. **Art direction A („Kartotéka") vs. B („Sonda")** → doporučuji A.
2. **Dark mode ano/ne** → ano; značka ho unese („dílna po setmění") a část segmentu B ho očekává.
3. **Fotografie** → do dodání klientových fotek generované materiálové plochy a kresby.
   Není to náhražka — je to primární vizuální jazyk a fotka do něj vstupuje jako doklad.
