import { expect, test } from '@playwright/test';

test.describe('přepínač motivu', () => {
  test('má správný název už před hydratací a volba přežije přechod na jinou stránku', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');

    // Na úzkém displeji je přepínač až v rozbaleném menu.
    const menuButton = page.getByRole('button', { name: 'Otevřít menu' });
    if (await menuButton.isVisible()) await menuButton.click();

    const toggle = page.getByRole('button', { name: 'Přepnout na tmavý motiv' });
    await expect(toggle).toBeVisible();

    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Přepnout na světlý motiv' })).toBeVisible();

    await page.goto('/sluzby');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('respektuje systémové nastavení, když si uživatel nic nezvolil', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});

test.describe('mobilní menu', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('izoluje obsah pod sebou a zavře se klávesou Escape', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Otevřít menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();

    // Obsah pod překryvem musí být vyřazený z fokusu i ze stromu pro čtečky,
    // jinak by se z menu dalo vytabovat na odkazy, které nejsou vidět.
    await expect(page.locator('#obsah')).toHaveAttribute('inert', '');
    await expect(page.locator('footer')).toHaveAttribute('inert', '');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.locator('#obsah')).not.toHaveAttribute('inert', '');
  });
});

test('stránkování má vlastní titulek a kanonickou URL', async ({ page }) => {
  await page.goto('/realizace?strana=2');
  await expect(page).toHaveTitle(/strana 2/);

  const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  expect(canonical).toContain('/realizace?strana=2');
});

test('filtrovaný výpis se neindexuje, ale odkazy se sledují dál', async ({ page }) => {
  await page.goto('/realizace?typ=sakralni');
  const robots = await page.locator('meta[name="robots"]').getAttribute('content');
  expect(robots).toContain('noindex');
  expect(robots).toContain('follow');
});

test('hranice ovládacích prvků mají kontrast alespoň 3:1', async ({ page }) => {
  await page.goto('/kontakt');

  const ratio = await page.evaluate(() => {
    const parse = (value: string) =>
      value
        .match(/\d+(\.\d+)?/g)!
        .map(Number)
        .slice(0, 3);
    const lin = (c: number) => {
      const v = c / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    const lum = ([r, g, b]: number[]) => 0.2126 * lin(r!) + 0.7152 * lin(g!) + 0.0722 * lin(b!);

    const input = document.querySelector('input[type="email"]')!;
    const style = getComputedStyle(input);
    const border = lum(parse(style.borderTopColor));
    const background = lum(parse(getComputedStyle(document.body).backgroundColor));
    const [hi, lo] = [border, background].sort((a, b) => b - a);
    return (hi! + 0.05) / (lo! + 0.05);
  });

  // WCAG 2.2 SC 1.4.11 Non-text Contrast
  expect(ratio).toBeGreaterThanOrEqual(3);
});
