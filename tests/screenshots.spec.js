const { test, expect } = require('@playwright/test');
const { mkdir } = require('node:fs/promises');
const { resolve } = require('node:path');

test('captures Phase 4 original drawing idle, action, and detail views @screenshots', async ({ browser }) => {
  test.setTimeout(60_000);
  const screenshotDirectory = resolve(process.cwd(), 'docs', 'screenshots', 'phase-4', 'original');
  await mkdir(screenshotDirectory, { recursive: true });

  async function capture(name, viewport, { actionTool, panelOnly, enlargedPanel } = {}) {
    const context = await browser.newContext({
      baseURL: test.info().project.use.baseURL,
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile,
      hasTouch: viewport.isMobile
    });
    const page = await context.newPage();
    const response = await page.goto('./classic/first/');
    await page.evaluate(() => document.fonts.ready);

    expect(response && response.status()).toBe(200);
    await expect(page.locator('[data-panel="upper"]')).toBeVisible();
    await expect(page.locator('[data-panel="lower"]')).toBeVisible();

    if (actionTool) {
      await page.locator(`[data-tool-id="${actionTool}"]`).click();
      await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'active');
      await page.waitForTimeout(180);
      await expect(page.locator('[data-panel="upper"] [data-action-effect]')).toBeVisible();
    }

    if (enlargedPanel) {
      await page.addStyleTag({ content: '.game-stack { width: 92vw !important; max-width: none !important; }' });
    }

    const screenshotTarget = panelOnly
      ? page.locator(`[data-panel="${panelOnly}"]`)
      : page;
    await screenshotTarget.screenshot({
      path: resolve(screenshotDirectory, `${name}.png`),
      ...(panelOnly ? {} : { fullPage: true }),
      ...(actionTool ? {} : { animations: 'disabled' })
    });
    await context.close();
  }

  await capture('desktop-idle', { width: 1280, height: 800, isMobile: false });
  await capture('desktop-action', { width: 1280, height: 800, isMobile: false }, { actionTool: 'tool-05' });
  await capture('mobile-portrait-idle', { width: 390, height: 844, isMobile: true });
  await capture('mobile-portrait-action', { width: 390, height: 844, isMobile: true }, { actionTool: 'tool-08' });
  await capture('mobile-landscape', { width: 844, height: 390, isMobile: true });
  await capture('desktop-wide', { width: 1920, height: 1080, isMobile: false });
  await capture('tablet-landscape', { width: 1024, height: 768, isMobile: true });
  await capture('tablet-portrait', { width: 768, height: 1024, isMobile: true });
  await capture('smallest-mobile', { width: 320, height: 568, isMobile: true });
  await capture('small-mobile', { width: 360, height: 800, isMobile: true });
  await capture('equipment-overview', { width: 1280, height: 800, isMobile: false });
  await capture('flags-detail', { width: 1280, height: 800, isMobile: false }, { panelOnly: 'lower', enlargedPanel: true });
});

test('captures the new drawing version at desktop and mobile sizes @screenshots', async ({ browser }) => {
  test.setTimeout(60_000);
  const directory = resolve(process.cwd(), 'docs', 'screenshots', 'phase-4', 'second-drawing');
  await mkdir(directory, { recursive: true });

  for (const viewport of [
    { name: 'desktop', width: 1280, height: 800, isMobile: false },
    { name: 'mobile-portrait', width: 390, height: 844, isMobile: true },
    { name: 'smallest-mobile', width: 320, height: 568, isMobile: true },
    { name: 'small-mobile', width: 360, height: 800, isMobile: true },
    { name: 'mobile-landscape', width: 844, height: 390, isMobile: true },
    { name: 'tablet-landscape', width: 1024, height: 768, isMobile: true },
    { name: 'tablet-portrait', width: 768, height: 1024, isMobile: true },
    { name: 'desktop-wide', width: 1920, height: 1080, isMobile: false }
  ]) {
    const context = await browser.newContext({
      baseURL: test.info().project.use.baseURL,
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile,
      hasTouch: viewport.isMobile
    });
    const page = await context.newPage();
    await page.goto('./new-version/');
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: resolve(directory, `${viewport.name}-idle.png`), fullPage: true, animations: 'disabled' });
    await page.locator('[data-location="usa-1"]').click();
    await page.locator('[data-special="shrine"]').click();
    await expect(page.locator('[data-phrase]')).toHaveText('یا حسین');
    await expect(page.locator('[data-effect]')).toHaveCount(3);
    await page.waitForTimeout(180);
    await page.screenshot({ path: resolve(directory, `${viewport.name}-action.png`), fullPage: true });
    await context.close();
  }
});

test('captures selected, focus and reduced-motion review states @screenshots', async ({ page }) => {
  for (const [url, folder, marker, control] of [
    ['./classic/first/', 'original', '[data-territory-id="territory-center"]', '[data-tool-id="tool-01"]'],
    ['./new-version/', 'second-drawing', '[data-location="usa-1"]', '[data-gun="gun-1"]']
  ]) {
    const directory = resolve(process.cwd(), 'docs', 'screenshots', 'phase-4', folder);
    await mkdir(directory, { recursive: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(marker).click();
    await page.locator(control).focus();
    await page.screenshot({ path: resolve(directory, 'selected-focus-reduced-motion.png'), fullPage: true, animations: 'disabled' });
  }
});
