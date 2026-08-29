# Předání webu — návod pro OPUKA

> _Součást studie: takhle vypadá předávací dokument, který by ke skutečné
> zakázce patřil. Klient je fiktivní, postupy popsané níž ale platí._

Tenhle dokument je psaný pro vás, ne pro programátora. Najdete v něm, kde co je,
jak se to mění a co dělat, když něco přestane fungovat.

**Kontakt na dodavatele:** uveden ve smlouvě, oddíl Servis.
**Odezva:** do 1 pracovního dne, u výpadku webu do 4 hodin.

---

## 1. Než web spustíte — dvě věci, které musí být hotové

### 1.1 Nastavit doručování poptávek ⚠️

Bez tohohle kroku formulář návštěvníkovi potvrdí odeslání, ale **poptávka vám
nikam nepřijde**.

1. Přihlaste se na `vercel.com` do projektu `opuka-atelier`.
2. **Settings → Environment Variables → Add New**.
3. Název: `INQUIRY_WEBHOOK_URL`, hodnota: adresa vašeho scénáře v Make.com
   (nebo jiné služby), prostředí: **Production**.
4. **Deployments → poslední nasazení → Redeploy.** Bez toho se změna neprojeví.
5. Otestujte: odešlete zkušební poptávku a ověřte, že dorazila.

Doporučené nastavení scénáře v Make.com: přijmi webhook → odešli e-mail na
`poptavky@opuka.cz` → zapiš řádek do tabulky. Přijatá data jsou v JSON a obsahují
jméno, e-mail, telefon, organizaci, typ objektu, stupeň ochrany, fázi přípravy,
rozpočet, lokalitu a text zprávy.

### 1.2 Vyměnit fotografie

Web zatím používá **dočasné podkladové fotografie z Unsplash**. Nejsou to snímky
vašich zakázek a před spuštěním je potřeba je nahradit. Postup je v části 4.

---

## 2. Kde se co mění

Veškerý text webu je ve složce `src/content/`. Jeden soubor = jedna část webu.

| Chci změnit                                           | Soubor                      |
| ----------------------------------------------------- | --------------------------- |
| Telefon, e-mail, adresu, IČO, čísla v pásu na úvodu   | `src/content/site.ts`       |
| Realizace (přidat, upravit, smazat)                   | `src/content/projects.ts`   |
| Texty v Žurnálu                                       | `src/content/journal.ts`    |
| Lidi a jejich licence                                 | `src/content/people.ts`     |
| Služby, ceny, doby realizace                          | `src/content/services.ts`   |
| Sedm fází obnovy, slovníček                           | `src/content/process.ts`    |
| Otevřené pozice                                       | `src/content/jobs.ts`       |
| Historii, vybavení, hodnoty, certifikace              | `src/content/atelier.ts`    |
| Právní stránky (GDPR, cookies, podmínky, přístupnost) | `src/content/legal.ts`      |
| Položky v horním menu                                 | `src/content/navigation.ts` |

**Do textů nemusíte psát typografii.** Nezlomitelné mezery po předložkách („v Kutné
Hoře"), správné uvozovky a pomlčky doplní web sám. Pište normálně, včetně rovných
uvozovek `"takhle"`.

---

## 3. Jak přidat novou realizaci

Nejčastější úkon. Zabere zhruba deset minut.

1. Připravte si fotku, ideálně na šířku, alespoň 1600 px široká. Uložte ji do
   `src/assets/img/` pod názvem bez diakritiky a mezer, například `r-zamek-becvary.jpg`.
2. Otevřete `src/content/projects.ts`.
3. Nahoře mezi ostatní řádky `import` přidejte:

   ```ts
   import becvary from '@/assets/img/r-zamek-becvary.jpg';
   ```

4. Do seznamu `projects` zkopírujte celý blok jiné realizace (od `{` po `},`)
   a přepište hodnoty. Význam polí:

   | Pole                                       | Co do něj patří                                                                                                                                       |
   | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
   | `slug`                                     | Adresa stránky. Malá písmena, bez diakritiky, slova spojená pomlčkou. **Musí být jedinečný.**                                                         |
   | `code`                                     | Číslo akce, například `AK-215`. Také musí být jedinečné.                                                                                              |
   | `title`                                    | Název objektu, jak ho znají památkáři                                                                                                                 |
   | `subtitle`                                 | Co konkrétně se dělalo                                                                                                                                |
   | `location`, `year`, `client`, `protection` | Lokalita, rok dokončení, investor, stupeň ochrany                                                                                                     |
   | `monumentType`                             | Jedno z: `sakralni`, `svetska`, `drobna`, `verejny-prostor`                                                                                           |
   | `technologies`                             | Seznam z: `kamen`, `stuk`, `omitka`, `zdivo`, `kov`                                                                                                   |
   | `image`                                    | Název, který jste zvolili v kroku 3 (`becvary`)                                                                                                       |
   | `imageAlt`                                 | Popis fotky pro nevidomé a pro vyhledávače. Popisujte, co je vidět.                                                                                   |
   | `summary`                                  | Dvě věty do karty a do výsledků vyhledávání                                                                                                           |
   | `facts`                                    | Tabulka na detailu. **Nechte v ní `Investor`, `Rozsah` a `Odpovědný restaurátor`** — tyhle tři řádky používáte do referenčních listů a hlídá je test. |
   | `sections`                                 | Tři bloky: výchozí stav, průzkum, zásah                                                                                                               |
   | `outcome`                                  | Odrážky s výsledkem, ideálně s čísly                                                                                                                  |
   | `quote`                                    | Citace investora. Nepovinné — když ji nemáte, celý blok smažte.                                                                                       |
   | `featured`                                 | `true` u tří akcí, které mají být na domovské stránce                                                                                                 |

5. Uložte, odešlete změnu (commit a push). Web se nasadí sám do dvou minut.

**Když se něco pokazí**, nasazení skončí chybou a **stará verze webu zůstane
nedotčená** — návštěvník nikdy neuvidí rozbitou stránku. Nejčastější příčiny:
zapomenutá čárka na konci bloku, chybějící `import` fotky, slug nebo číslo akce,
které už existuje.

### Přidat text do Žurnálu

Stejný postup se souborem `src/content/journal.ts`. Text se skládá z bloků:

```ts
{ kind: 'h2', text: 'Mezinadpis' },
{ kind: 'p', text: 'Odstavec.' },
{ kind: 'ul', items: ['První odrážka', 'Druhá odrážka'] },
{ kind: 'ol', items: ['První krok', 'Druhý krok'] },
{ kind: 'quote', text: 'Citace.', cite: 'Kdo to řekl' },
{ kind: 'note', title: 'Poznámka na okraj', text: 'Zvýrazněný blok.' },
```

`published` pište ve tvaru `2026-09-15`. `category` je jedno z: `Technologie`,
`Proces`, `Mýty`, `Z dílny`.

---

## 4. Výměna fotografií

Web očekává fotky v těchto poměrech stran:

| Kde                                 | Poměr             | Doporučená šířka |
| ----------------------------------- | ----------------- | ---------------- |
| Hlavní fotka na úvodu               | 16:9              | 2000 px          |
| Fotka realizace v kartě a v detailu | 3:2 nebo 4:5      | 1600 px          |
| Fotky z dílny, materiálové plochy   | 3:2, 4:5 nebo 1:1 | 1600 px          |

Postup: uložte fotku do `src/assets/img/`, v příslušném souboru v `src/content/`
změňte řádek `import` na nový název a upravte `imageAlt`. Zmenšování, převod do
moderních formátů a načítání až ve chvíli potřeby řeší web sám — nahrajte prostě
kvalitní originál.

Soubor `CREDITS.md` obsahuje seznam dočasných snímků. Až je všechny nahradíte,
smažte ho spolu se souborem `scripts/fetch-images.mjs`.

---

## 5. Co web umí, o čem možná nevíte

- **Tisk referenčního listu.** Na detailu každé realizace je vlevo nahoře odkaz
  „Vytisknout referenční list". Vytiskne stránku bez menu, patičky a ovládacích
  prvků — připravenou jako přílohu nabídky do zadávacího řízení.
- **Sdílení filtru.** Když si na stránce Realizace vyfiltrujete akce, adresa
  v prohlížeči si výběr pamatuje. Můžete ji poslat e-mailem a příjemce uvidí totéž.
- **Tmavý režim.** Přepínač je v hlavičce. Web se sám řídí nastavením počítače
  návštěvníka.
- **Žádné cookies.** Web neukládá cookies, a proto nemá cookie lištu. Je to
  argument, který stojí za to používat směrem k úřadům.

---

## 6. Co dělat, když

**Web nejde načíst.** Zkontrolujte `vercel.com` → projekt `opuka-atelier` →
Deployments. Když je poslední nasazení červené, klikněte na předchozí zelené
a zvolte **Promote to Production** — web se během minuty vrátí do funkčního stavu.

**Nechodí poptávky.** Nejdřív ověřte krok 1.1. Pak zkontrolujte scénář v Make.com,
jestli není pozastavený. Ve Vercelu v záložce **Logs** hledejte řádky začínající
`[poptávka]`.

**Změna se neprojevila.** Nasazení trvá do dvou minut. Když se nic nezměnilo,
podívejte se do Deployments, jestli poslední nasazení neskončilo chybou.

**Někdo hlásí, že mu web nejde ovládat.** Napište dodavateli a přiložte, jaké
zařízení a pomůcku dotyčný používá. Podle prohlášení o přístupnosti odpovídáme
do 10 pracovních dnů.

**Chodí spam.** Formulář má trojí ochranu bez CAPTCHy. Kdyby přestala stačit, dá
se doplnit Cloudflare Turnstile — dodavatel to má připravené, je to zhruba
půldenní práce.

---

## 7. Kontrolní seznam před spuštěním

- [ ] `INQUIRY_WEBHOOK_URL` nastavená a otestovaná odeslanou poptávkou
- [ ] Fotografie nahrazené vlastní fotodokumentací, `CREDITS.md` smazaný
- [ ] Zkontrolované firemní údaje v `src/content/site.ts` (IČO, DIČ, datová schránka, číslo účtu)
- [ ] Ověřená jména, role a čísla licencí v `src/content/people.ts`
- [ ] Právní stránky prošel váš právník — hlavně doby uchování v GDPR
- [ ] Doména nasměrovaná na Vercel a ověřený HTTPS
- [ ] Web přidaný do Google Search Console a odeslaná `sitemap.xml`
- [ ] Nasazená analytika bez cookies (Plausible nebo Simple Analytics)
- [ ] Vyzkoušený tisk referenčního listu na skutečné tiskárně

---

## 8. Co po vás web bude chtít

- **Jednou za čtvrt roku:** přidat dokončenou realizaci. Nejlepší poměr
  vynaložené práce a užitku ze všeho, co s webem můžete dělat.
- **Dvakrát ročně:** text do Žurnálu. Berte ho z dotazů, které se v poptávkách
  opakují — přesně tak vzniklo všech šest současných textů.
- **Jednou ročně:** projít prohlášení o přístupnosti a data v právních stránkách,
  zkontrolovat čísla na úvodu (počet akcí, počet licencí).
