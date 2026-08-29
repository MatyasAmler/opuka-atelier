import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/realizace',
  '/realizace/morovy-sloup-policka',
  '/sluzby',
  '/remeslo',
  '/atelier',
  '/lide',
  '/zurnal',
  '/zurnal/co-je-restauratorsky-pruzkum',
  '/kariera',
  '/kontakt',
  '/ochrana-osobnich-udaju',
];

test('skip link je první v pořadí fokusu a vede na hlavní obsah', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');

  const focused = page.locator(':focus');
  await expect(focused).toHaveText('Přejít na obsah');
  await expect(focused).toHaveAttribute('href', '#obsah');
  await expect(page.locator('#obsah')).toBeVisible();
});

test('každá stránka má právě jeden h1 a vlastní titulek', async ({ page }) => {
  const titles = new Set<string>();

  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator('h1'), `${path} má právě jeden h1`).toHaveCount(1);

    const title = await page.title();
    expect(title.length, `${path} má titulek`).toBeGreaterThan(5);
    expect(titles.has(title), `${path} má jedinečný titulek`).toBe(false);
    titles.add(title);

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical, `${path} má kanonickou URL`).toHaveCount(1);
  }
});

test('404 vrací správný stav a nabízí rozcestník', async ({ page }) => {
  const response = await page.goto('/tahle-stranka-neexistuje');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tady měl být kus stránky');
  await expect(page.getByRole('navigation', { name: 'Rozcestník' })).toBeVisible();
});

test('obsah je čitelný i při vypnutých animacích', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  // Bez animací nesmí zůstat nic na nulové průhlednosti.
  const hidden = await page.evaluate(
    () =>
      [...document.querySelectorAll('main *')].filter(
        (el) => Number.parseFloat(getComputedStyle(el).opacity) === 0,
      ).length,
  );
  expect(hidden).toBe(0);
});

test('všechny obrázky mají alternativní text', async ({ page }) => {
  await page.goto('/realizace');
  const images = page.locator('img');
  const count = await images.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const alt = await images.nth(i).getAttribute('alt');
    expect(alt, `obrázek ${i} má alt`).toBeTruthy();
    expect((alt ?? '').length).toBeGreaterThan(10);
  }
});

/**
 * Filtr je obyčejný GET formulář a stránka se posílá jako hotové HTML —
 * bez JavaScriptu tedy musí fungovat výpis i filtrovaný výsledek.
 * Tenhle test hlídá, aby se na `/realizace` nevrátil `loading.tsx`,
 * který by jako první HTML poslal skeleton a bez JS by ho nikdy nedoplnil.
 */
test('výpis i filtr realizací funguje bez JavaScriptu', async ({ browser, baseURL }, testInfo) => {
  // Emulace mobilního zařízení v Playwrightu vyžaduje zapnutý JavaScript;
  // chování bez skriptů je stejně vlastností prohlížeče, ne velikosti okna.
  test.skip(testInfo.project.name === 'mobile', 'Emulace mobilu vyžaduje zapnutý JavaScript');

  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();

  await page.goto('/realizace?typ=sakralni');
  await expect(page.getByRole('heading', { level: 1, name: 'Realizace' })).toBeVisible();

  const cards = page.locator('main ul > li article');
  await expect(cards.first()).toBeVisible();
  expect(await cards.count()).toBeLessThan(12);

  // Odkaz na detail musí být také obyčejný odkaz, ne handler.
  await cards.first().getByRole('link').first().click();
  await expect(page).toHaveURL(/\/realizace\/[a-z0-9-]+$/);
  await expect(page.getByText('Odpovědný restaurátor')).toBeVisible();

  await context.close();
});
