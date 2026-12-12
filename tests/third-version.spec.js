const { test, expect } = require('@playwright/test');

test('third drawing loads under the Pages prefix and preserves its original objects', {tag:'@fast'}, async ({ page }) => {
  const errors = [];
  const remote = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (new URL(r.url()).origin !== new URL(test.info().project.use.baseURL).origin) remote.push(r.url()); });
  await page.goto('./third-version/');
  await expect(page.locator('[data-object]')).toHaveCount(5);
  await expect(page.locator('[data-panel]')).toHaveCount(11);
  await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state', 'idle');
  expect(errors).toEqual([]);
  expect(remote).toEqual([]);
  await expect(page.getByRole('link', {name:'نقاشی اول'})).toHaveAttribute('href', '../classic/first/');
  await expect(page.getByRole('link', {name:'نقاشی دوم'})).toHaveAttribute('href', '../new-version/');
});

test('existing drawings link to the third drawing', async ({page}) => {
  for (const route of ['./classic/first/','./new-version/']) {
    await page.goto(route);
    await page.getByRole('link', {name:'نقاشی سوم', exact:true}).click();
    await expect(page.locator('[data-third-game]')).toBeVisible();
    await expect(page).toHaveURL(/\/third-version\/$/);
  }
});

test('each lower card plays one harmless symbolic animation, then cleans up', async ({page}) => {
  test.setTimeout(30_000);
  await page.goto('./third-version/');
  const ring = page.locator('[data-object="ring"]');
  await ring.click();
  await expect(ring).toHaveAttribute('aria-pressed','true');
  for (const button of await page.locator('[data-panel]').all()) {
    await button.click();
    await expect(page.locator('[data-effects] .effect')).toHaveCount(1);
    await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
    await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
    await expect(button).not.toHaveAttribute('aria-busy','true');
  }
  await expect(ring).toHaveAttribute('aria-pressed','true');
  await ring.click();
  await expect(ring).toHaveAttribute('aria-pressed','false');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('[data-panel="boat"]').click();
  await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
  await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
});

for (const [width,height] of [[320,568],[390,844],[844,390],[1280,800]]) {
  test('third drawing controls fit at '+width+'x'+height, async ({page}) => {
    await page.setViewportSize({width,height});
    await page.goto('./third-version/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    for (const button of await page.locator('[data-third-game] button').all()) {
      const bounds = await button.boundingBox();
      expect(bounds.width).toBeGreaterThanOrEqual(44);
      expect(bounds.height).toBeGreaterThanOrEqual(44);
    }
    const ring=page.locator('[data-object="ring"]');
    await ring.focus();
    await page.keyboard.press('Enter');
    await expect(ring).toHaveAttribute('aria-pressed','true');
  });
}

test('third drawing rejects overlapping actions and clears transient state on return', {tag:'@fast'}, async ({page}) => {
  await page.goto('./third-version/');
  await page.locator('[data-panel="boat"]').click();
  await page.locator('[data-panel="wheels"]').dispatchEvent('click');
  await expect(page.locator('[data-effects] .effect')).toHaveCount(1);
  await expect(page.getByRole('status')).toHaveText('کمی صبر کن');
  await page.getByRole('link',{name:'نقاشی اول'}).click();
  await page.goBack();
  await expect(page.locator('[data-third-game]')).toHaveAttribute('data-action-state','idle');
  await expect(page.locator('[data-effects] .effect')).toHaveCount(0);
});

test('captures the third drawing on desktop and mobile @screenshots', async ({page}) => {
  const {mkdir}=require('node:fs/promises');
  const {resolve}=require('node:path');
  const out=resolve('docs/screenshots/third-version');
  await mkdir(out,{recursive:true});
  for (const [name,width,height] of [['desktop',1280,800],['mobile',390,844],['small-mobile',320,568]]) {
    await page.setViewportSize({width,height});
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('./third-version/');
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:resolve(out,name+'-idle.png'),fullPage:true,animations:'disabled'});
    await page.locator('[data-object="ring"]').click();
    await page.screenshot({path:resolve(out,name+'-selected.png'),fullPage:true,animations:'disabled'});
  }
});
