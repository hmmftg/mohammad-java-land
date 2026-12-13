const { test, expect } = require('@playwright/test');

for (const [url, scene, control, effect, link] of [
  ['./classic/first/', '[data-game-scene]', '[data-tool-id="tool-01"]', '[data-action-effect]', 'نقاشی دوم'],
  ['./new-version/', '[data-new-game]', '[data-gun="gun-1"]', '[data-effect]', 'نقاشی اول']
]) {
  test('navigation cancels transient visuals and allows activation after return: ' + url, async ({ page }) => {
    await page.goto(url);
    await page.locator(control).click();
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'active');
    await page.getByRole('link', { name: link }).click();
    await page.goBack();
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'idle');
    await expect(page.locator(effect)).toHaveCount(0);
    await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);
    await page.locator(control).click();
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'active');
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'idle');
    await expect(page.locator(effect)).toHaveCount(0);
  });

  test('local Persian font loads in both weights: ' + url, async ({ page }) => {
    const remote = [];
    const origin = new URL(test.info().project.use.baseURL).origin;
    page.on('request', request => { if (new URL(request.url()).origin !== origin) remote.push(request.url()); });
    await page.goto(url);
    const fonts = await page.evaluate(async () => {
      const loaded = await Promise.all([document.fonts.load('400 16px Vazirmatn', 'سرزمین محمدجواد'), document.fonts.load('700 16px Vazirmatn', 'سرزمین محمدجواد')]);
      return loaded.map(faces => faces.some(face => face.status === 'loaded' && face.family === 'Vazirmatn'));
    });
    expect(fonts).toEqual([true, true]);
    expect(remote).toEqual([]);
  });
}

for (const width of [320, 360, 390]) {
  test('touch selects each existing map object at width ' + width, async ({ browser }) => {
    const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    for (const [url, selector] of [['./classic/first/', '[data-territory-id]'], ['./new-version/', '[data-location]']]) {
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      const objects = page.locator(selector);
      await expect(objects).toHaveCount(4);
      for (const object of await objects.all()) {
        const shape = object.locator('.territory-fill, ellipse:not(.map-hit)').first();
        await shape.scrollIntoViewIfNeeded();
        const box = await shape.boundingBox();
        await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
        await expect(object).toHaveAttribute('aria-pressed', 'true');
        const afterSelection = await shape.boundingBox();
        expect(Math.abs(afterSelection.x - box.x)).toBeLessThan(1);
        expect(Math.abs(afterSelection.y - box.y)).toBeLessThan(1);
        if (url.includes('new-version')) {
          // Deliberately tap the original coordinates: feedback must not move
          // an existing map object between selection and deselection.
          await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
          await expect(object).toHaveAttribute('aria-pressed', 'false');
          const afterDeselection = await shape.boundingBox();
          expect(Math.abs(afterDeselection.x - box.x)).toBeLessThan(1);
          expect(Math.abs(afterDeselection.y - box.y)).toBeLessThan(1);
        }
      }
    }
    await context.close();
  });
}

test('family walks with individual limbs and reduced motion disables idle movement', async ({ page }) => {
  await page.goto('./new-version/');
  await expect(page.locator('[data-family] > g')).toHaveCount(8);
  await page.locator('[data-special="water"]').click();
  await expect(page.locator('[data-family]')).toHaveClass(/is-walking/);
  const leg = page.locator('.family-leg').first();
  await expect(leg).toHaveCSS('animation-name', 'family-step');
  await expect(page.locator('[data-family]')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.family-eye').first()).toHaveCSS('animation-name', 'none');
  await expect(page.locator('[data-ship]')).toHaveCSS('animation-name', 'none');
  await page.locator('[data-special="soil"]').click();
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle');
  await expect(page.locator('[data-action-effects] *')).toHaveCount(0);
});

test('tool artwork is reused during symbolic action', async ({ page }) => {
  await page.goto('./classic/first/');
  const tool = page.locator('[data-tool-id="tool-01"]');
  await tool.click();
  const preview = page.locator('[data-action-effect] .action-tool-preview');
  await expect(preview).toBeVisible();
  expect(await preview.innerHTML()).toBe(await tool.locator('.tool-art').innerHTML());
  await expect(page.locator('[data-action-effect]')).toHaveCount(0);
});

test('320px feedback appearance, text changes and dismissal leave the map stationary', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    viewport: { width: 320, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const page = await context.newPage();
  try {
    await page.goto('./new-version/');
    await page.evaluate(() => document.fonts.ready);
    const status = page.getByRole('status', { includeHidden: true });
    const object = page.locator('[data-location="usa-2"]');
    const shape = object.locator('ellipse:not(.map-hit)');
    await shape.scrollIntoViewIfNeeded();
    const before = await shape.boundingBox();
    const tap = () => page.touchscreen.tap(before.x + before.width / 2, before.y + before.height / 2);
    const assertStationary = async () => {
      const current = await shape.boundingBox();
      expect(Math.abs(current.x - before.x)).toBeLessThan(1);
      expect(Math.abs(current.y - before.y)).toBeLessThan(1);
    };
    await expect(status).toBeHidden();
    await tap();
    await expect(object).toHaveAttribute('aria-pressed', 'true');
    await expect(status).toHaveText('نشان انتخاب شد');
    await assertStationary();
    await tap();
    await expect(object).toHaveAttribute('aria-pressed', 'false');
    await expect(status).toHaveText('نشان از انتخاب‌ها برداشته شد');
    await assertStationary();
    await expect(status).toBeHidden();
    await assertStationary();
    await tap();
    await expect(object).toHaveAttribute('aria-pressed', 'true');
  } finally {
    await context.close();
  }
});
