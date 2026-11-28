const { test, expect } = require('@playwright/test');

const drawingIds = [
  'tool-01',
  'tool-02',
  'tool-03',
  'tool-04',
  'tool-05',
  'tool-06',
  'tool-07',
  'tool-08',
  'tool-09',
  'tool-10',
  'character-lower',
  'left-figure',
  'crosshatched-object',
  'turn-mark',
  'iran-flag',
  'map-outline',
  'territory-west-01',
  'territory-west-02',
  'territory-center',
  'territory-east',
  'flag-west-small',
  'flag-west-oblique',
  'flag-center',
  'flag-east',
  'map-left-stack',
  'map-west-dots',
  'crosshair'
];

test('opens the playable scene under the GitHub Pages prefix without errors or external requests', async ({ page }) => {
  const browserErrors = [];
  const failedRequests = [];
  const externalRequests = [];
  const siteOrigin = new URL(test.info().project.use.baseURL).origin;

  page.on('console', (message) => {
    if (message.type() === 'error') browserErrors.push(message.text());
  });
  page.on('pageerror', (error) => browserErrors.push(error.message));
  page.on('requestfailed', (request) => failedRequests.push(request.url()));
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== siteOrigin) externalRequests.push(request.url());
  });

  const response = await page.goto('./');

  expect(response && response.status()).toBe(200);
  await expect(page.locator('[data-game-scene]')).toBeVisible();
  await expect(page.locator('svg[viewBox]')).toBeVisible();
  expect(page.url()).toContain('/mohammad-java-land/');
  expect(await page.title()).toBe('سرزمین محمد');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  expect(await page.locator('body').evaluate((element) => element.innerText.trim())).toBe('');
  expect(browserErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('uses relative stylesheet, module, and favicon paths under the repository prefix', async ({ page }) => {
  const localFailures = [];
  page.on('response', (response) => {
    if (new URL(response.url()).origin === new URL(test.info().project.use.baseURL).origin && response.status() >= 400) {
      localFailures.push(response.status() + ' ' + response.url());
    }
  });

  await page.goto('./');

  await expect(page.locator('link[rel="stylesheet"]')).toHaveAttribute('href', './css/game.css');
  await expect(page.locator('script[type="module"]')).toHaveAttribute('src', './js/game.js');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', './assets/icons/crosshair.svg');
  await page.waitForLoadState('networkidle');
  expect(localFailures).toEqual([]);
});

test('renders every documented lower-page drawing element exactly once', async ({ page }) => {
  await page.goto('./');

  const actualIds = await page.locator('[data-source-id]').evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('data-source-id')).sort()
  );

  expect(actualIds).toEqual([...drawingIds].sort());
  await expect(page.locator('[data-tool-id]')).toHaveCount(10);
  await expect(page.locator('[data-territory-id]')).toHaveCount(4);
  await expect(page.locator('[data-source-id="map-outline"]')).toBeVisible();
  await expect(page.locator('[data-source-id="iran-flag"]')).toBeVisible();
  await expect(page.locator('[data-source-id="crosshair"]')).toBeVisible();
});

test('uses the owner-identified Persian flag names for the drawn flags', async ({ page }) => {
  await page.goto('./');

  await expect(page.locator('[data-source-id="iran-flag"]')).toHaveAttribute(
    'aria-label',
    'پرچم ایران با نشان الله'
  );
  await expect(page.locator('[data-source-id="flag-west-oblique"]')).toHaveAttribute(
    'aria-label',
    'پرچم آمریکا'
  );
  await expect(page.locator('[data-source-id="flag-center"]')).toHaveAttribute(
    'aria-label',
    'پرچم اسرائیل'
  );
  await expect(page.locator('.usa-canton')).toBeVisible();
  await expect(page.locator('.israel-star')).toBeVisible();
});

test('exposes Persian names and contains no added visible game controls or heading', async ({ page }) => {
  await page.goto('./');

  await expect(page.locator('button, input, textarea, select, nav, aside, header, footer, h1, h2')).toHaveCount(0);
  await expect(page.getByRole('button')).toHaveCount(14);
  const labels = await page.getByRole('button').evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('aria-label') || '')
  );
  expect(
    labels.every((label) => /[\u0600-\u06FF]/.test(label) && !/[A-Za-z]/.test(label))
  ).toBeTruthy();
  await expect(page.getByText('سرزمین محمد', { exact: true })).toHaveCount(0);
});

test('selects one drawn equipment icon at a time', async ({ page }) => {
  await page.goto('./');
  const firstTool = page.locator('[data-tool-id="tool-01"]');
  const secondTool = page.locator('[data-tool-id="tool-02"]');

  await firstTool.click();
  await expect(firstTool).toHaveAttribute('aria-pressed', 'true');
  await expect(secondTool).toHaveAttribute('aria-pressed', 'false');

  await secondTool.click();
  await expect(firstTool).toHaveAttribute('aria-pressed', 'false');
  await expect(secondTool).toHaveAttribute('aria-pressed', 'true');
});

test('supports keyboard selection of drawn tools and territories', async ({ page }) => {
  await page.goto('./');
  const firstTool = page.locator('[data-tool-id="tool-01"]');
  const secondTool = page.locator('[data-tool-id="tool-02"]');
  const territory = page.locator('[data-territory-id="territory-center"]');

  await page.keyboard.press('Tab');
  await expect(firstTool).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(firstTool).toHaveAttribute('aria-pressed', 'true');

  await page.keyboard.press('Tab');
  await expect(secondTool).toBeFocused();
  await page.keyboard.press('Space');
  await expect(secondTool).toHaveAttribute('aria-pressed', 'true');

  await territory.focus();
  await page.keyboard.press('Enter');
  await expect(territory).toHaveAttribute('data-state', 'safe');
});

test('selects a territory and moves the existing crosshair marker', async ({ page }) => {
  await page.goto('./');
  const territory = page.locator('[data-territory-id="territory-center"]');
  const crosshair = page.locator('[data-source-id="crosshair"]');

  await territory.click();

  await expect(territory).toHaveAttribute('aria-pressed', 'true');
  await expect(crosshair).toHaveAttribute('data-selected-territory', 'territory-center');
  await expect(page.getByRole('status')).toHaveText('منطقه انتخاب شد');
});

test('applies and reverses the same gentle protection action', async ({ page }) => {
  await page.goto('./');
  const tool = page.locator('[data-tool-id="tool-05"]');
  const territory = page.locator('[data-territory-id="territory-east"]');

  await tool.click();
  await territory.click();
  await expect(territory).toHaveAttribute('data-state', 'safe');
  await expect(page.getByRole('status')).toHaveText('منطقه امن شد');

  await territory.click();
  await expect(territory).toHaveAttribute('data-state', 'ready');
  await expect(page.getByRole('status')).toHaveText('منطقه دوباره آماده است');
});

test('automatically dismisses temporary Persian feedback', async ({ page }) => {
  await page.goto('./');
  await page.locator('[data-tool-id="tool-01"]').click();
  await page.locator('[data-territory-id="territory-west-01"]').click();

  const notice = page.getByRole('status');
  await expect(notice).toHaveText('منطقه امن شد');
  await expect(notice).toBeHidden({ timeout: 2_500 });
});

test('supports touchscreen selection on the mobile scene', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const page = await context.newPage();

  await page.goto('./');
  await page.locator('[data-tool-id="tool-03"]').tap();
  await page.locator('[data-territory-id="territory-west-02"]').tap();
  await expect(page.locator('[data-territory-id="territory-west-02"]')).toHaveAttribute('data-state', 'safe');

  await context.close();
});

test('fits mobile portrait and landscape viewports without horizontal overflow', async ({ browser }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 844, height: 390 }]) {
    const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, viewport, isMobile: true });
    const page = await context.newPage();
    await page.goto('./');

    const dimensions = await page.locator('svg[viewBox]').evaluate((element) => ({
      width: element.getBoundingClientRect().width,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    expect(dimensions.width).toBeGreaterThan(0);
    expect(dimensions.width).toBeLessThanOrEqual(viewport.width);
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
    await context.close();
  }
});

test('respects the reduced-motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');

  const durationMilliseconds = await page.locator('[data-source-id="iran-flag"]').evaluate((element) => {
    const duration = getComputedStyle(element).animationDuration.split(',')[0].trim();
    return duration.endsWith('ms') ? Number.parseFloat(duration) : Number.parseFloat(duration) * 1_000;
  });
  expect(durationMilliseconds).toBeLessThanOrEqual(0.02);
});
