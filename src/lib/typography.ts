/**
 * Česká typografie. Copywriter píše v editoru běžné mezery a rovné uvozovky,
 * tahle vrstva to opraví při renderu — takže se na obsahu nedá nic zkazit.
 *
 * Řeší: nezlomitelné mezery po jednopísmenných předložkách a spojkách,
 * mezery uvnitř číselných skupin, mezery před jednotkami, správné uvozovky
 * a pomlčky.
 */

const NBSP = ' ';
const NDASH = '–';

/** Jednopísmenné předložky a spojky, za kterými se v češtině nesmí lámat řádek. */
const SHORT_WORDS = 'AaIiKkOoSsUuVvZz';

/**
 * Jednotky, před kterými má být nezlomitelná mezera.
 * Delší varianty musí být dřív než jejich předpony (mm před m).
 */
const UNITS = [
  'mm',
  'cm',
  'bm',
  'm²',
  'm2',
  'm',
  'kg',
  't',
  'ha',
  'Kč',
  'kč',
  'mil.',
  'tis.',
  'hod.',
  '%',
  '°C',
  'µS/cm',
];

export function fixTypography(input: string): string {
  if (!input) return input;
  let s = input;

  // 1) Rovné uvozovky → české „…" (párování zleva doprava).
  let open = true;
  s = s.replace(/"/g, () => {
    const q = open ? '„' : '“';
    open = !open;
    return q;
  });

  // 2) Spojovník mezi mezerami → pomlčka. „5 - 8" je vždy rozsah nebo vsuvka.
  s = s.replace(/ - /g, ` ${NDASH} `);

  // 3) Rozsahy čísel bez mezer: 3-8 → 3–8.
  s = s.replace(/(\d)-(\d)/g, `$1${NDASH}$2`);

  // 4) Nezlomitelná mezera po jednopísmenné předložce/spojce na začátku slova.
  //    Opakujeme, protože sousední výskyty („a v lese") se překrývají.
  const shortWord = new RegExp(`(^|[\\s(„"'])([${SHORT_WORDS}]) `, 'g');
  for (let i = 0; i < 2; i++) s = s.replace(shortWord, `$1$2${NBSP}`);

  // 5) Mezera uvnitř číselné skupiny (1 240 m²) nesmí lámat.
  s = s.replace(/(\d) (?=\d{3}\b)/g, `$1${NBSP}`);

  // 6) Mezera před jednotkou.
  const units = UNITS.map((u) => u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  s = s.replace(new RegExp(`(\\d) (${units})(?![\\p{L}])`, 'gu'), `$1${NBSP}$2`);

  // 7) Zkratky s tečkou a číslem: § 14a, č. 5411, str. 12.
  s = s.replace(/\b(č|čj|str|tab|obr|s|§)\. (?=\d)/g, `$1.${NBSP}`);
  s = s.replace(/§ (?=\d)/g, `§${NBSP}`);

  return s;
}

/**
 * Zkrátí text na daný počet znaků na hranici slova a doplní výpustku.
 * Používá se pro meta description, kde je limit tvrdý.
 */
export function truncate(input: string, max = 155): string {
  if (input.length <= max) return input;
  const cut = input.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length).trimEnd()}…`;
}

/** České skloňování počtu: 1 realizace / 2–4 realizace / 5+ realizací. */
export function plural(count: number, one: string, few: string, many: string): string {
  if (count === 1) return one;
  if (count >= 2 && count <= 4) return few;
  return many;
}

/** Datum ve tvaru „18. června 2026". */
export function formatDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat('cs-CZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Prague',
  }).format(date);
}

/** Krátké datum pro <time> a metadata: 18. 6. 2026 */
export function formatDateShort(iso: string): string {
  const date = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat('cs-CZ', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    timeZone: 'Europe/Prague',
  }).format(date);
}
