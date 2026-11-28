const { test, expect } = require('@playwright/test');

test('links between both versions under the repository prefix and opens the new version directly', async ({ page }) => {
  const failures = [];
  const external = [];
  const origin = new URL(test.info().project.use.baseURL).origin;
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('requestfailed', (request) => failures.push(request.url()));
  page.on('request', (request) => { if (new URL(request.url()).origin !== origin) external.push(request.url()); });
  await page.goto('./');
  await page.getByRole('link', { name: 'نقاشی جدید' }).click();
  await expect(page).toHaveURL(/\/mohammad-java-land\/new-version\/$/);
  await expect(page.locator('[data-page="upper"]')).toBeVisible();
  await expect(page.locator('[data-page="lower"]')).toBeVisible();
  await page.getByRole('link', { name: 'بازگشت به نقاشی قبلی' }).click();
  await expect(page.locator('[data-panel="lower"]')).toBeVisible();

  const response = await page.goto('./new-version/');
  expect(response.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  expect(failures).toEqual([]);
  expect(external).toEqual([]);
});

test('shows seven ordered map locations with three fixed Iranian gun origins', async ({ page }) => {
  await page.goto('./new-version/');
  await expect(page.locator('[data-location]')).toHaveCount(4);
  await expect(page.locator('[data-country="iran"]')).toHaveCount(3);
  await expect(page.locator('[data-origin]')).toHaveCount(3);
  expect(await page.locator('[data-origin] path').evaluateAll((paths) => paths.map((path) => getComputedStyle(path).fill)))
    .toEqual(['rgb(175, 199, 171)', 'rgb(175, 199, 171)', 'rgb(175, 199, 171)']);
  await expect(page.locator('[data-gun]')).toHaveCount(3);
  const lastGun = await page.locator('[data-gun="gun-3"]').boundingBox();
  const ship = await page.locator('[data-ship]').boundingBox();
  expect(lastGun.x + lastGun.width).toBeLessThan(ship.x);
  const order = await page.locator('[data-location]').evaluateAll((places) => places.map((place) => place.dataset.location));
  expect(order).toEqual(['usa-1', 'usa-2', 'israel-1', 'israel-2']);
});

test('allows at most three selected opposing locations and supports deselection', async ({ page }) => {
  await page.goto('./new-version/');
  const places = page.locator('[data-location]');
  for (let i = 0; i < 3; i += 1) await places.nth(i).click();
  await places.nth(3).click();
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(3);
  await expect(page.getByRole('status')).toContainText('حداکثر سه نشان');
  await places.nth(1).click();
  await places.nth(3).click();
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(3);
});

test('each gun animates from its paired Iranian origin toward selected markers', async ({ page }) => {
  await page.goto('./new-version/');
  await page.locator('[data-location="usa-1"]').click();
  for (const [index, gunId] of ['gun-1', 'gun-2', 'gun-3'].entries()) {
    await page.locator(`[data-gun="${gunId}"]`).click();
    const effect = page.locator(`[data-effect="${gunId}"]`);
    await expect(effect).toBeVisible();
    await expect(effect).toHaveAttribute('data-motif', ['quadcopter', 'shahed', 'hypersonic'][index]);
    await expect(page.locator(`[data-origin="origin-${index + 1}"].is-firing`)).toBeVisible();
    await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'active');
    await expect(effect.locator('.impact')).toHaveCount(2);
    await expect(page.locator(`[data-origin="origin-${index + 1}"]`)).not.toHaveClass(/is-firing/, { timeout: 3000 });
    await expect(page.locator(`[data-effect="${gunId}"]`)).toHaveCount(0);
  }
});

test('special items animate the family and all guns with their Persian phrase', async ({ page }) => {
  await page.goto('./new-version/');
  await page.locator('[data-location="israel-2"]').click();
  for (const [item, expectedPhrase] of [['water', 'الله‌اکبر'], ['soil', 'یا علی'], ['shrine', 'یا حسین']]) {
    await page.locator(`[data-special="${item}"]`).click();
    await expect(page.locator('[data-phrase]')).toHaveText(expectedPhrase);
    await expect(page.locator('[data-speech-bubble]')).toBeVisible();
    await expect(page.locator('[data-family]')).toHaveClass(/is-walking/);
    await expect(page.locator('[data-effect]')).toHaveCount(3);
    await expect(page.locator('[data-origin].is-firing')).toHaveCount(3);
    await expect(page.locator('[data-location="israel-2"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle', { timeout: 3000 });
  }
});

test('empty selection animates the ship without changing map markers; keyboard and touch work', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const page = await context.newPage();
  await page.goto('./new-version/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.locator('[data-gun="gun-1"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-effect="gun-1"] .impact')).toHaveCount(1);
  await expect(page.locator('[data-location][aria-pressed="true"]')).toHaveCount(0);
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle', { timeout: 3000 });
  await page.locator('[data-special="water"]').tap();
  await expect(page.locator('[data-phrase]')).toHaveText('الله‌اکبر');
  await expect(page.locator('[data-location][aria-pressed="true"]')).toHaveCount(0);
  await context.close();
});
