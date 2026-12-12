const { test, expect } = require('@playwright/test');

test('links between both versions under the repository prefix and opens the new version directly', async ({ page }) => {
  const failures = [];
  const external = [];
  const origin = new URL(test.info().project.use.baseURL).origin;
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('requestfailed', (request) => failures.push(request.url()));
  page.on('request', (request) => { if (new URL(request.url()).origin !== origin) external.push(request.url()); });
  await page.goto('./classic/first/');
  await page.getByRole('link', { name: 'نقاشی دوم' }).click();
  await expect(page).toHaveURL(/\/mohammad-java-land\/new-version\/$/);
  await expect(page.locator('[data-page="upper"]')).toBeVisible();
  await expect(page.locator('[data-page="lower"]')).toBeVisible();
  await page.getByRole('link', { name: 'نقاشی اول' }).click();
  await expect(page.locator('[data-panel="lower"]')).toBeVisible();

  const response = await page.goto('./new-version/');
  expect(response.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  expect(failures).toEqual([]);
  expect(external).toEqual([]);
});

test('shows seven ordered map locations with three fixed Iranian gun origins', {tag:'@fast'}, async ({ page }) => {
  await page.goto('./new-version/');
  await expect(page.locator('[data-location]')).toHaveCount(4);
  await expect(page.locator('[data-country="iran"]')).toHaveCount(3);
  await expect(page.locator('[data-origin]')).toHaveCount(3);
  expect(await page.locator('[data-origin] path').evaluateAll((paths) => paths.map((path) => getComputedStyle(path).fill)))
    .toEqual(['rgb(175, 199, 171)', 'rgb(175, 199, 171)', 'rgb(175, 199, 171)']);
  await expect(page.locator('[data-gun]')).toHaveCount(3);
  const gunBoxes = await page.locator('[data-gun]').evaluateAll((guns) => guns.map((gun) => {
    const { x, y, width, height } = gun.getBoundingClientRect();
    return { x, y, width, height };
  }));
  const ship = await page.locator('[data-ship]').boundingBox();
  for (const gun of gunBoxes) expect(gun.y + gun.height).toBeLessThan(ship.y);
  const gunsCenter = gunBoxes.reduce((sum, gun) => sum + gun.x + gun.width / 2, 0) / gunBoxes.length;
  expect(Math.abs(gunsCenter - (ship.x + ship.width / 2))).toBeLessThan(30);
  const order = await page.locator('[data-location]').evaluateAll((places) => places.map((place) => place.dataset.location));
  expect(order).toEqual(['usa-1', 'usa-2', 'israel-1', 'israel-2']);
});

test('allows at most three selected opposing locations and supports deselection', {tag:'@fast'}, async ({ page }) => {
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
  const durations = [];
  for (const [index, gunId] of ['gun-1', 'gun-2', 'gun-3'].entries()) {
    await page.locator(`[data-gun="${gunId}"]`).click();
    const effect = page.locator(`[data-effect="${gunId}"]`);
    await expect(effect).toBeVisible();
    await expect(effect).toHaveAttribute('data-motif', ['quadcopter', 'shahed', 'hypersonic'][index]);
    await expect(page.locator(`[data-origin="origin-${index + 1}"].is-firing`)).toBeVisible();
    await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'active');
    const projectile = page.locator(`[data-projectile="${gunId}-usa-1"]`);
    await expect(projectile).toBeVisible();
    durations.push(Number.parseInt(await projectile.locator('animateMotion').getAttribute('dur'), 10));
    await expect(effect.locator('.launch-flash')).toHaveCount(1);
    await expect(page.locator('[data-target-response="usa-1"]')).toHaveCount(1);
    await expect(page.locator(`[data-origin="origin-${index + 1}"]`)).not.toHaveClass(/is-firing/, { timeout: 3000 });
    await expect(page.locator(`[data-effect="${gunId}"]`)).toHaveCount(0);
  }
  expect(durations[0]).toBeGreaterThan(durations[1]);
  expect(durations[1]).toBeGreaterThan(durations[2]);
});

test('projectiles launch from the paired origin and move along a curved path to the selected marker', async ({ page }) => {
  await page.goto('./new-version/');
  await page.locator('[data-location="usa-1"]').click();
  // Simulate an already-open page without an arbitrary sleep.
  await page.locator('[data-page="lower"]').evaluate(svg => svg.setCurrentTime(60));
  await page.locator('[data-gun="gun-1"]').click();

  const projectile = page.locator('[data-projectile="gun-1-usa-1"]');
  const trail = page.locator('[data-effect="gun-1"] .contrail');
  await expect(projectile).toBeVisible();
  await expect(trail).toHaveCount(1);
  expect(Number(await trail.evaluate((element) => getComputedStyle(element).opacity))).toBeLessThan(0.15);
  const motion = projectile.locator('animateMotion');
  await expect(motion).toHaveCount(1);
  await expect(motion).toHaveAttribute('begin', 'indefinite');
  const start = await motion.evaluate(element => ({
    start: element.getStartTime(),
    current: element.getCurrentTime()
  }));
  expect(start.start).toBeGreaterThanOrEqual(59.99);
  expect(start.current).toBeGreaterThanOrEqual(start.start);
  const positions = await projectile.evaluate((element) => new Promise((resolve) => {
    const samples = [];
    const startTime = performance.now();
    function sample() {
      const matrix = element.getScreenCTM();
      samples.push([Math.round(performance.now() - startTime), matrix.e, matrix.f]);
      if (performance.now() - startTime >= 180) resolve(samples);
      else requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  }));

  const route = await motion.evaluate((element) => {
    const pathData = element.getAttribute('path');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);
    const first = path.getPointAtLength(0);
    const last = path.getPointAtLength(path.getTotalLength());
    return {
      pathData,
      rotate: element.getAttribute('rotate'),
      duration: element.getAttribute('dur'),
      first: [first.x, first.y],
      last: [last.x, last.y]
    };
  });
  const expected = await page.evaluate(() => {
    const origin = document.querySelector('[data-origin="origin-1"] circle');
    const target = document.querySelector('[data-location="usa-1"]');
    const matrix = target.transform.baseVal.consolidate().matrix;
    return {
      origin: [Number(origin.getAttribute('cx')), Number(origin.getAttribute('cy'))],
      target: [matrix.e, matrix.f]
    };
  });

  expect(route.pathData).toContain(' C');
  expect(route.rotate).toBe('auto');
  expect(route.duration).toMatch(/^\d+ms$/);
  expect(Number.parseInt(route.duration, 10)).toBeGreaterThan(600);
  expect(route.first[0]).toBeCloseTo(expected.origin[0], 1);
  expect(route.first[1]).toBeCloseTo(expected.origin[1], 1);
  expect(route.last[0]).toBeCloseTo(expected.target[0], 1);
  expect(route.last[1]).toBeCloseTo(expected.target[1], 1);
  expect(Math.hypot(positions.at(-1)[1] - positions[0][1], positions.at(-1)[2] - positions[0][2])).toBeGreaterThan(10);
});

test('one gun travels to each selected marker and each marker responds once', async ({ page }) => {
  await page.goto('./new-version/');
  await page.locator('[data-location="usa-1"]').click();
  await page.locator('[data-location="israel-1"]').click();
  await page.locator('[data-gun="gun-2"]').click();

  await expect(page.locator('[data-projectile^="gun-2-"]')).toHaveCount(2);
  await expect(page.locator('[data-target-response]')).toHaveCount(2);
  await expect(page.locator('[data-target-response="usa-1"]')).toHaveCount(1);
  await expect(page.locator('[data-target-response="israel-1"]')).toHaveCount(1);
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle', { timeout: 3000 });
  await expect(page.locator('[data-action-effects] *')).toHaveCount(0);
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
    await expect(page.locator('[data-target-response="israel-2"]')).toHaveCount(1);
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
  await expect(page.locator('[data-effect="gun-1"] .launch-flash')).toHaveCount(1);
  await expect(page.locator('[data-location][aria-pressed="true"]')).toHaveCount(0);
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle', { timeout: 3000 });
  await page.locator('[data-special="water"]').tap();
  await expect(page.locator('[data-phrase]')).toHaveText('الله‌اکبر');
  await expect(page.locator('[data-location][aria-pressed="true"]')).toHaveCount(0);
  await context.close();
});

test('reduced motion keeps actions usable and cleans up short-lived projectiles', {tag:'@fast'}, async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    reducedMotion: 'reduce'
  });
  const page = await context.newPage();
  await page.goto('./new-version/');
  await page.locator('[data-location="usa-1"]').click();
  await page.locator('[data-gun="gun-3"]').click();
  await expect(page.locator('[data-projectile="gun-3-usa-1"] animateMotion')).toHaveAttribute('dur', '1ms');
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle', { timeout: 1000 });
  await expect(page.locator('[data-action-effects] *')).toHaveCount(0);
  await context.close();
});
