const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');

test('captures @screenshots desktop and mobile game views', async ({ browser }) => {
  const screenshotDirectory = resolve(process.cwd(), 'docs', 'screenshots');
  await mkdir(screenshotDirectory, { recursive: true });

  const views = [
    { name: 'desktop-1280x800', width: 1280, height: 800, isMobile: false },
    { name: 'mobile-landscape-844x390', width: 844, height: 390, isMobile: true },
    { name: 'mobile-portrait-390x844', width: 390, height: 844, isMobile: true }
  ];

  for (const view of views) {
    const context = await browser.newContext({
      baseURL: test.info().project.use.baseURL,
      viewport: { width: view.width, height: view.height },
      isMobile: view.isMobile,
      hasTouch: view.isMobile
    });
    const page = await context.newPage();
    const response = await page.goto('./');

    expect(response && response.status()).toBe(200);
    await expect(page.locator('[data-source-id="map-outline"]')).toBeVisible();
    await page.screenshot({
      path: resolve(screenshotDirectory, view.name + '.png'),
      fullPage: true,
      animations: 'disabled'
    });

    await context.close();
  }
});
