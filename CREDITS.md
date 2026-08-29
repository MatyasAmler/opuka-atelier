# Zdroje a ilustrační údaje

OPUKA je autorská studie. Firma neexistuje a všechno, co by na skutečném webu
odkazovalo do reálného světa, je tu záměrně vedeno naslepo.

## Fotografie

Snímky pocházejí z [Unsplash](https://unsplash.com) a **nejsou to zakázky
žádného ateliéru**. Zachycují srovnatelné typy památek a materiálů, aby šlo
posoudit vizuální řešení. Popisky pod nimi proto neuvádějí původ ani autorství —
jsou označené jako ilustrační.

Licence: [Unsplash License](https://unsplash.com/license) — bezplatné komerční
i nekomerční užití, uvedení autora není povinné.

Identifikátory jednotlivých snímků, jejich zamýšlené použití a poměry stran jsou
v `scripts/fetch-images.mjs`. Stažení:

```bash
npm run images
```

Skript je idempotentní — co už je na disku, znovu nestahuje. Přestažení vynutíte
přepínačem `--force`.

## Kontaktní a firemní údaje

Zvolené tak, aby technicky nemohly nikam vést:

| Údaj                        | Hodnota                   | Proč je bezpečná                                                                                                   |
| --------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Telefon                     | `+420 123 456 789`        | Předvolba `1xx` není v českém číslovacím plánu přidělena účastnickým číslům. Číslo nelze vytočit.                  |
| E-maily                     | `…@opuka.example`         | TLD `.example` je podle RFC 2606 trvale vyhrazená pro dokumentaci a nelze ji registrovat. Pošta se nikam nedoručí. |
| IČO / DIČ                   | `12345678` / `CZ12345678` | Neprojde kontrolním součtem a v ARES není evidováno.                                                               |
| Číslo účtu, datová schránka | —                         | Na webu nejsou vůbec. Riziko kolize se skutečným účtem nestálo za dekoraci.                                        |

Doména `opuka.cz` je od roku 2011 registrovaná třetí straně a má aktivní MX
záznamy — proto se na webu nikde nepoužívá.

## Osoby, realizace, čísla

Jména, licence, investoři, rozsahy zakázek i citace jsou vymyšlené. Odborný
obsah — technologie, materiály, postupy, právní rámec památkové péče —
vychází z reálné praxe oboru, ale konkrétní akce a lidé za nimi neexistují.

Uvedené památky (Kutná Hora, Kačina, Lipnice, Broumov a další) jsou skutečné
objekty; **popsané zásahy na nich jsou fikce**.
