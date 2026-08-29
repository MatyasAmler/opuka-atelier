import { expect, test } from '@playwright/test';

/**
 * Hlavní obchodní cesta webu: návštěvník přijde na domovskou stránku,
 * projde si realizace, otevře detail a odešle poptávku (cíl C1 v BRIEF.md).
 */
test('od domovské stránky přes realizace až k odeslané poptávce', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/OPUKA/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kámen si pamatuje');

  // Přechod do archivu realizací
  await page.getByRole('link', { name: 'Projít 12 realizací' }).click();
  await expect(page).toHaveURL(/\/realizace$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Realizace' })).toBeVisible();

  // Filtr zúží výsledky a promítne se do URL, takže je sdílitelná
  await page.getByLabel('Typ památky').selectOption('sakralni');
  await expect(page).toHaveURL(/typ=sakralni/);
  const cards = page.locator('main ul > li article');
  await expect(cards.first()).toBeVisible();
  const filteredCount = await cards.count();
  expect(filteredCount).toBeGreaterThan(0);
  expect(filteredCount).toBeLessThan(12);

  // Detail akce nese fakta pro referenční list
  await cards.first().getByRole('link').first().click();
  await expect(page).toHaveURL(/\/realizace\/[a-z0-9-]+$/);
  await expect(page.getByText('Odpovědný restaurátor')).toBeVisible();
  await expect(page.getByRole('button', { name: /Vytisknout referenční list/i })).toBeVisible();

  // Poptávka
  await page.getByRole('link', { name: 'Nezávazná poptávka' }).first().click();
  await expect(page).toHaveURL(/\/kontakt$/);

  await page.getByLabel('Jméno a příjmení').fill('Jan Uhlíř');
  await page.getByLabel('E-mail').fill('uhlir@example.cz');
  await page.getByLabel('Organizace').fill('Farnost Kutná Hora');
  await page.getByLabel('Typ objektu').selectOption('Kostel, kaple nebo jiná sakrální stavba');
  await page.getByLabel('Památková ochrana').selectOption('Národní kulturní památka');
  await page.getByLabel('V jaké jste fázi').selectOption('Mám závazné stanovisko památkářů');
  await page
    .getByLabel('Popis objektu a toho, co řešíte')
    .fill('Portál severního vstupu se drolí, poslední oprava proběhla v roce 1984 cementem.');
  await page.getByRole('checkbox').check();

  // Časová past: formulář odeslaný dřív než za tři sekundy se zahodí.
  await page.waitForTimeout(3_500);
  await page.getByRole('button', { name: 'Odeslat poptávku' }).click();

  await expect(page.getByText('Děkujeme. Poptávku máme.')).toBeVisible({ timeout: 15_000 });
});

test('formulář nepustí prázdné odeslání a chybu popíše u pole', async ({ page }) => {
  await page.goto('/kontakt');
  await page.waitForTimeout(3_500);
  await page.getByRole('button', { name: 'Odeslat poptávku' }).click();

  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByText('Napište prosím své jméno.')).toBeVisible();
  await expect(page.getByLabel('Jméno a příjmení')).toHaveAttribute('aria-invalid', 'true');
});
