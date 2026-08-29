/**
 * Stáhne kurátorovanou sadu podkladových fotografií z Unsplash do `src/assets/img/`.
 *
 * Fotky jsou PLACEHOLDER podle licence Unsplash — před spuštěním webu je klient
 * nahradí vlastní fotodokumentací (viz HANDOVER.md § Výměna fotografií).
 * Skript je idempotentní: co už na disku je, znovu nestahuje.
 *
 *   node scripts/fetch-images.mjs [--force]
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/assets/img');
const FORCE = process.argv.includes('--force');

/** @typedef {{ name: string; id: string; ar: '3:2'|'4:5'|'16:9'|'1:1'; alt: string }} Shot */

/** @type {Shot[]} */
const SHOTS = [
  // — hero a domovská stránka
  { name: 'hero-portal', id: 'photo-1489910339994-ce69e94e4856', ar: '16:9', alt: 'Detail kamenného gotického portálu s prořezávanou kružbou' },
  { name: 'atelier-dilna', id: 'photo-1590393347759-b8872a473897', ar: '3:2', alt: 'Ruce kameníka vedou dláto po hraně kamenného bloku' },
  { name: 'atelier-sochar', id: 'photo-1742497359516-9f3ee2fce262', ar: '4:5', alt: 'Štukatér modeluje sádrový model ornamentu' },
  { name: 'atelier-naradi', id: 'photo-1703258574645-060c9a9cf918', ar: '3:2', alt: 'Sada kamenických dlát a palic rozložená na pracovním stole' },
  { name: 'atelier-prace', id: 'photo-1749370721285-ca1ffdffddec', ar: '4:5', alt: 'Kameník opracovává blok pískovce na volném prostranství' },

  // — realizace (12)
  { name: 'r-jakub-kutna-hora', id: 'photo-1715043554041-416347d720b8', ar: '3:2', alt: 'Detail kamenného reliéfu ve stěně kostela' },
  { name: 'r-kacina', id: 'photo-1579634136617-371ae14f7fee', ar: '3:2', alt: 'Klasicistní fasáda zámku s pilastry v denním světle' },
  { name: 'r-policka-sloup', id: 'photo-1565338302678-05be9eedadc5', ar: '4:5', alt: 'Pískovcová socha na sloupu proti obloze' },
  { name: 'r-vlassky-dvur', id: 'photo-1616830838498-2f13cd1ed3ea', ar: '3:2', alt: 'Kamenný arkýř gotické stavby' },
  { name: 'r-sedlec-kaple', id: 'photo-1783682635628-ffa566b85dfc', ar: '3:2', alt: 'Bílá klenba s bohatou štukovou výzdobou' },
  { name: 'r-zlaty-jelen', id: 'photo-1772456595006-3b5cc6718ff9', ar: '4:5', alt: 'Ostění okna měšťanského domu s kamenným rámem' },
  { name: 'r-olsany', id: 'photo-1774872160393-8003574d32d2', ar: '4:5', alt: 'Kamenná náhrobní socha truchlícího anděla' },
  { name: 'r-lipnice', id: 'photo-1654178522266-b31621d7984d', ar: '3:2', alt: 'Kvádrové zdivo hradní stěny se spárami' },
  { name: 'r-broumov', id: 'photo-1764219945715-dba0c3f5099e', ar: '3:2', alt: 'Barokní klenba ambitu s freskovou a štukovou výzdobou' },
  { name: 'r-chrudim', id: 'photo-1728267903147-127bb0a23b53', ar: '4:5', alt: 'Kamenný sloup s vytesaným ornamentem' },
  { name: 'r-kolin-vez', id: 'photo-1758330995685-dd55e18c1063', ar: '4:5', alt: 'Kamenná věž obestavěná lešením při obnově' },
  { name: 'r-zleby', id: 'photo-1782666419644-3320e4eb59da', ar: '3:2', alt: 'Kamenná balustráda s profilovanými sloupky' },

  // — proces a obnova
  { name: 'proces-leseni', id: 'photo-1785863059730-5ccc3071cefa', ar: '3:2', alt: 'Interiér kostela s lešením postaveným kolem klenby' },
  { name: 'proces-vez', id: 'photo-1775665422450-72191ae43888', ar: '4:5', alt: 'Gotická věž v průběhu restaurátorského zásahu' },
  { name: 'proces-obnova', id: 'photo-1762135881724-fdbd00d2f3b3', ar: '3:2', alt: 'Historická budova v průběhu obnovy pláště' },
  { name: 'proces-kostel', id: 'photo-1762829222889-fc179fa72271', ar: '3:2', alt: 'Rozsáhlá obnova kostelní stavby' },

  // — materiálové plochy
  { name: 'mat-omitka', id: 'photo-1533628635777-112b2239b1c7', ar: '1:1', alt: 'Bílá vápenná omítka se stopami po hladítku' },
  { name: 'mat-omitka-hruba', id: 'photo-1559173525-d16dfd7c17fe', ar: '1:1', alt: 'Hrubá šedá omítka s drobnými kavernami' },
  { name: 'mat-vrstvy', id: 'photo-1542407424724-5426773d65a5', ar: '3:2', alt: 'Odpadající vrstvy nátěru odkrývající starší omítku' },
  { name: 'mat-kamen', id: 'photo-1519145127298-00d5287fcdd3', ar: '1:1', alt: 'Plocha opracovaného kamene v šikmém světle' },
  { name: 'mat-patina', id: 'photo-1546984464-b4ff3aee5bca', ar: '3:2', alt: 'Zvětralý povrch se zbytky původní barevnosti' },
  { name: 'mat-zed', id: 'photo-1743856823455-c47e2185c0b7', ar: '16:9', alt: 'Zeď se stopami zatékání a vysolením' },
];

const AR = { '3:2': [1600, 1067], '4:5': [1280, 1600], '16:9': [2000, 1125], '1:1': [1200, 1200] };

const exists = (p) => access(p).then(() => true, () => false);

async function main() {
  await mkdir(OUT, { recursive: true });
  let fetched = 0;
  let skipped = 0;
  const failed = [];

  for (const shot of SHOTS) {
    const file = join(OUT, `${shot.name}.jpg`);
    if (!FORCE && (await exists(file))) {
      skipped++;
      continue;
    }
    const [w, h] = AR[shot.ar];
    const url = `https://images.unsplash.com/${shot.id}?w=${w}&h=${h}&fit=crop&crop=entropy&fm=jpg&q=74&auto=format`;
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'opuka-build/1.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 8_000) throw new Error(`podezřele malý soubor (${buf.length} B)`);
      await writeFile(file, buf);
      console.log(`  ✓ ${shot.name}.jpg  ${(buf.length / 1024).toFixed(0)} kB  ${w}×${h}`);
      fetched++;
    } catch (err) {
      console.error(`  ✗ ${shot.name}: ${err.message}`);
      failed.push(shot.name);
    }
  }

  console.log(`\nStaženo ${fetched}, přeskočeno ${skipped}, chyb ${failed.length}`);
  if (failed.length) {
    console.error(`Nepodařilo se: ${failed.join(', ')}`);
    process.exitCode = 1;
  }
}

main();
