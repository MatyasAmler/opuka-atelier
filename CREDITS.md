# Podkladové fotografie — DOČASNÉ

**Fotografie na tomhle webu nejsou snímky zakázek ateliéru OPUKA.** Jsou to
podkladové snímky z [Unsplash](https://unsplash.com) použité do doby, než klient
dodá vlastní fotodokumentaci. Zachycují srovnatelné typy památek a materiálů,
aby bylo možné posoudit vizuální řešení.

**Před spuštěním webu je nutné je nahradit.** Postup je v `HANDOVER.md`, část 4.
Po výměně smažte tenhle soubor i `scripts/fetch-images.mjs`.

## Licence

Snímky podléhají [licenci Unsplash](https://unsplash.com/license): lze je zdarma
používat komerčně i nekomerčně bez uvedení autora. Uvedení autora není povinné,
ale je slušné — a hlavně: v okamžiku, kdy web tvrdí „Foto: archiv ateliéru",
by šlo o nepravdivé tvrzení. To je druhý důvod, proč je výměna podmínkou spuštění.

## Seznam

Konkrétní identifikátory snímků, jejich zamýšlené použití a poměry stran jsou
v `scripts/fetch-images.mjs`. Stažení a aktualizace:

```bash
npm run images
```

Skript je idempotentní — co už je na disku, znovu nestahuje. Přestažení vynutíte
přepínačem `--force`.
