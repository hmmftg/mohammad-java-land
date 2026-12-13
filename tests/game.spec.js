const { test, expect } = require('@playwright/test');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');

const lowerDrawingIds = [
  'tool-01', 'tool-02', 'tool-03', 'tool-04', 'tool-05',
  'tool-06', 'tool-07', 'tool-08', 'tool-09', 'tool-10',
  'character-lower', 'left-figure', 'crosshatched-object', 'turn-mark', 'iran-flag',
  'map-outline', 'territory-west-01', 'territory-west-02', 'territory-center', 'territory-east',
  'flag-west-small', 'flag-west-oblique', 'flag-center', 'flag-east',
  'map-left-stack', 'map-west-dots', 'crosshair'
];

const upperDrawingIds = [
  'upper-large-outline', 'upper-flag', 'upper-right-oval',
  'upper-angled-object', 'upper-crosshair', 'upper-character'
];

const animationByTool = {
  'tool-01': 'halo',
  'tool-02': 'converge',
  'tool-03': 'weave',
  'tool-04': 'tile-roll',
  'tool-05': 'tracked-roll',
  'tool-06': 'rocket-rise',
  'tool-07': 'dot-pulse',
  'tool-08': 'glide',
  'tool-09': 'fold-in',
  'tool-10': 'light-sweep'
};

test('opens both playable panels under the GitHub Pages prefix without errors or external requests', {tag:'@fast'}, async ({ page }) => {
  test.setTimeout(30_000);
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

  const response = await page.goto('./classic/first/');

  expect(response && response.status()).toBe(200);
  await expect(page.locator('[data-game-scene]')).toBeVisible();
  await expect(page.locator('svg[data-panel="upper"]')).toBeVisible();
  await expect(page.locator('svg[data-panel="lower"]')).toBeVisible();
  expect(page.url()).toContain('/mohammad-java-land/');
  expect(await page.title()).toBe('سرزمین محمدجواد — نقاشی اول (نسخهٔ کلاسیک)');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  const navigation = [
    { label: 'دفتر نقاشی‌ها', href: './collection/' },
    { label: 'نقاشی اول', href: './classic/first/' },
    { label: 'نقاشی دوم', href: './new-version/' },
    { label: 'نقاشی سوم', href: './third-version/' },
    { label: 'نسخهٔ جدید', href: './illustrated/first/' },
    { label: 'نسخهٔ کلاسیک', href: './classic/first/' }
  ];
  await expect(page.getByRole('link')).toHaveCount(navigation.length);
  for (const { label, href } of navigation) {
    const link = page.getByRole('link', { name: label, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', href);
  }
  // Permit only the owner-requested guide and labels, not unrelated UI.
  const toolLabels = ["حلقه","نشانه","تقاطع","چرخان","خودرو","موشک","روشن","هواپیما","پیوند","نور"];
  await expect(page.locator('.ui-control-label')).toHaveText(toolLabels);
  await expect(page.locator('.ui-guide-title')).toHaveText('نقاشی اول');
  await expect(page.locator('.ui-guide-idle')).toHaveText('روی یک ابزار بزن؛ می‌توانی ابتدا منطقه‌ای را انتخاب کنی.');
  const permitted = [...navigation.map(({ label }) => label), 'نقاشی اول', 'روی یک ابزار بزن؛ می‌توانی ابتدا منطقه‌ای را انتخاب کنی.', ...toolLabels];
  expect(await page.locator('body').evaluate((element, labels) =>
    labels.reduce((remaining, label) => remaining.replace(label, ''), element.innerText).trim(), permitted
  )).toBe('');
  await page.waitForLoadState('networkidle');
  expect(browserErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('uses relative page, script, stylesheet, and image paths under the repository prefix', async ({ page }) => {
  const localFailures = [];
  page.on('response', (response) => {
    if (new URL(response.url()).origin === new URL(test.info().project.use.baseURL).origin && response.status() >= 400) {
      localFailures.push(response.status() + ' ' + response.url());
    }
  });

  await page.goto('./classic/first/');
  await page.waitForLoadState('networkidle');

  await expect(page.locator('link[rel="stylesheet"]')).toHaveCount(3);
  await expect(page.locator('link[rel="stylesheet"][href="./css/game.css"]')).toHaveCount(1);
  await expect(page.locator('link[rel="stylesheet"][href="./css/third-navigation.css"]')).toHaveCount(1);
  await expect(page.locator('script[type="module"]')).toHaveAttribute('src', './js/game.js');
  await expect(page.locator('[data-flag-asset="iran"]')).toHaveAttribute('href', './assets/flags/iran.svg');
  expect(localFailures).toEqual([]);
});

test('renders every documented element from both notebook pages exactly once', async ({ page }) => {
  await page.goto('./classic/first/');

  const actualIds = await page.locator('[data-source-id]').evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('data-source-id')).sort()
  );

  expect(actualIds).toEqual([...lowerDrawingIds, ...upperDrawingIds].sort());
  await expect(page.locator('[data-panel="upper"]')).toHaveCount(1);
  await expect(page.locator('[data-panel="lower"]')).toHaveCount(1);
  await expect(page.locator('[data-tool-id]')).toHaveCount(10);
  await expect(page.locator('[data-territory-id]')).toHaveCount(4);
  await expect(page.locator('[data-action-target]')).toHaveCount(2);
});

test('renders the owner-identified flags accurately and keeps unidentified flags neutral', async ({ page }) => {
  await page.goto('./classic/first/');
  await page.waitForLoadState('networkidle');

  await expect(page.locator('[data-source-id="iran-flag"]')).toHaveAttribute('aria-label', 'پرچم ایران با نشان الله');
  await expect(page.locator('[data-source-id="flag-west-oblique"]')).toHaveAttribute('aria-label', 'پرچم آمریکا');
  await expect(page.locator('[data-source-id="flag-center"]')).toHaveAttribute('aria-label', 'پرچم اسرائیل');
  for (const id of ['upper-flag', 'flag-east', 'flag-west-small']) {
    await expect(page.locator(`[data-source-id="${id}"]`)).toHaveAttribute('aria-label', 'پرچم نامشخص');
  }
  await expect(page.locator('[data-flag-asset]')).toHaveCount(6);

  const flagSource = (name) => readFile(resolve(process.cwd(), `public/assets/flags/${name}.svg`), 'utf8');
  const [iran, usa, israel] = await Promise.all([
    flagSource('iran'), flagSource('united-states'), flagSource('israel')
  ]);

  expect((iran.match(/الله أكبر/g) || [])).toHaveLength(22);
  expect(iran).toContain('Emblem of Iran.svg');
  expect(iran).toContain('id="iran-emblem"');
  expect((usa.match(/class="stripe"/g) || [])).toHaveLength(13);
  expect((usa.match(/class="star"/g) || [])).toHaveLength(50);
  expect((israel.match(/class="stripe"/g) || [])).toHaveLength(2);
  expect((israel.match(/class="star-triangle"/g) || [])).toHaveLength(2);
  expect(iran).toContain('viewBox="0 0 700 400"');
  expect(usa).toContain('viewBox="0 0 1900 1000"');
  expect(israel).toContain('viewBox="0 0 1100 800"');
});

test('keeps the ten Persian-named icons and four map regions as the only buttons', {tag:'@fast'}, async ({ page }) => {
  await page.goto('./classic/first/');

  await expect(page.locator('button[data-tool-id]')).toHaveCount(10);
  // Phase 25 intentionally introduces one shared navigation landmark.
  // Keep the original restriction on all other navigation and game controls.
  const navigation = page.locator('nav.game-nav');
  await expect(navigation).toHaveCount(1);
  await expect(navigation).toHaveAttribute('data-nav-current', 'first');
  await expect(navigation).toHaveAttribute('data-nav-current-edition', 'classic');
  await expect(navigation.getByRole('link')).toHaveCount(6);
  await expect(navigation.getByRole('button')).toHaveCount(0);
  await expect(page.locator('button:not([data-tool-id]), input, textarea, select, nav:not(.game-nav), aside, header, footer, h1, h2')).toHaveCount(0);
  await expect(page.getByRole('button')).toHaveCount(14);
  const labels = await page.getByRole('button').evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('aria-label') || '')
  );
  expect(labels.every((label) => /[\u0600-\u06FF]/.test(label) && !/[A-Za-z]/.test(label))).toBeTruthy();
  await expect(page.getByText('سرزمین محمدجواد', { exact: true })).toHaveCount(0);
});

test('keeps the lower character clear of the first toolbar icon', async ({ page }) => {
  await page.goto('./classic/first/');

  const [character, firstTool] = await Promise.all([
    page.locator('[data-source-id="character-lower"]').boundingBox(),
    page.locator('[data-tool-id="tool-01"]').boundingBox()
  ]);
  expect(character).not.toBeNull();
  expect(firstTool).not.toBeNull();
  const overlaps = character.x < firstTool.x + firstTool.width &&
    firstTool.x < character.x + character.width &&
    character.y < firstTool.y + firstTool.height &&
    firstTool.y < character.y + character.height;
  expect(overlaps).toBeFalsy();
});

test('selecting a lower territory moves its marker but does not start an action', {tag:'@fast'}, async ({ page }) => {
  await page.goto('./classic/first/');
  const territory = page.locator('[data-territory-id="territory-center"]');
  const marker = page.locator('[data-source-id="crosshair"]');
  const upper = page.locator('[data-panel="upper"]');

  await territory.click();

  await expect(territory).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'idle');
  await expect(upper.locator('[data-action-effect]')).toHaveCount(0);
  await expect(territory).toHaveAttribute('data-state', 'ready');
  await expect(marker).toHaveAttribute('data-selected-territory', 'territory-center');
  await expect(page.getByRole('status')).toHaveText('منطقه انتخاب شد');
});

test('each equipment icon immediately runs its own action and safely updates its mapped region', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('./classic/first/');
  const scene = page.locator('[data-game-scene]');
  const upper = page.locator('[data-panel="upper"]');
  const safeTerritory = page.locator('[data-territory-id="territory-east"]');
  const observedAnimations = new Set();
  await page.evaluate(() => {
    window.actionStateChanges = [];
    const target = document.querySelector('[data-game-scene]');
    new MutationObserver(() => window.actionStateChanges.push(target.dataset.actionState)).observe(target, {
      attributes: true,
      attributeFilter: ['data-action-state']
    });
  });

  for (const [toolId, animationId] of Object.entries(animationByTool)) {
    await page.locator(`[data-tool-id="${toolId}"]`).click();
    const effect = upper.locator('[data-action-effect]');

    await expect(scene).toHaveAttribute('data-action-state', 'active');
    await expect(effect).toHaveAttribute('data-animation-id', animationId);
    await expect(page.locator(`[data-tool-id="${toolId}"]`)).toHaveAttribute('data-activating', 'true');
    await expect(page.getByRole('status')).toHaveText('عملیات آغاز شد');
    observedAnimations.add(await effect.getAttribute('data-animation-id'));
    await expect(scene).toHaveAttribute('data-action-state', 'idle');
    await expect(safeTerritory).toHaveAttribute('data-state', 'safe');
    await expect(upper.locator('[data-action-target="upper-east"]')).toHaveAttribute('data-state', 'safe');
    await expect(upper.locator('[data-action-effect]')).toHaveCount(0);
    await expect(page.getByRole('status')).toHaveText('منطقه امن شد');
  }

  expect(observedAnimations.size).toBe(10);
  const states = await page.evaluate(() => window.actionStateChanges);
  expect(states).toEqual(Array.from({ length: 10 }, () => ['active', 'resolving', 'idle']).flat());
});

test('uses the selected territory target and the crosshair remains aligned with that territory', async ({ page }) => {
  await page.goto('./classic/first/');
  const territory = page.locator('[data-territory-id="territory-center"]');
  const lowerMarker = page.locator('[data-source-id="crosshair"]');
  const upper = page.locator('[data-panel="upper"]');

  await territory.click();
  await page.locator('[data-tool-id="tool-02"]').click();

  const effect = upper.locator('[data-action-effect]');
  await expect(effect).toHaveAttribute('data-animation-id', 'converge');
  await expect(effect).toHaveAttribute('data-target-id', 'upper-main');
  await expect(lowerMarker).toHaveAttribute('data-selected-territory', 'territory-center');

  const [territoryBounds, markerBounds, alignment] = await Promise.all([
    territory.boundingBox(), lowerMarker.boundingBox(),
    effect.evaluate((element) => {
      const target = element.ownerSVGElement.querySelector('[data-action-target="upper-main"]');
      const bounds = target.getBBox();
      const matrix = element.transform.baseVal.consolidate().matrix;
      return {
        targetX: bounds.x + bounds.width / 2,
        targetY: bounds.y + bounds.height / 2,
        effectX: matrix.e,
        effectY: matrix.f
      };
    })
  ]);
  const markerCenter = { x: markerBounds.x + markerBounds.width / 2, y: markerBounds.y + markerBounds.height / 2 };
  const territoryCenter = { x: territoryBounds.x + territoryBounds.width / 2, y: territoryBounds.y + territoryBounds.height / 2 };
  expect(Math.abs(markerCenter.x - territoryCenter.x)).toBeLessThan(26);
  expect(Math.abs(markerCenter.y - territoryCenter.y)).toBeLessThan(26);
  expect(Math.abs(alignment.effectX - alignment.targetX)).toBeLessThan(10);
  expect(Math.abs(alignment.effectY - alignment.targetY)).toBeLessThan(10);
  await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'idle');
  await expect(territory).toHaveAttribute('data-state', 'safe');
  await expect(upper.locator('[data-action-target="upper-main"]')).toHaveAttribute('data-state', 'safe');
});

test('uses the deterministic east target when no territory has been selected', async ({ page }) => {
  await page.goto('./classic/first/');
  await page.locator('[data-tool-id="tool-01"]').click();

  const upper = page.locator('[data-panel="upper"]');
  await expect(upper.locator('[data-action-effect]')).toHaveAttribute('data-target-id', 'upper-east');
  await expect(page.locator('[data-territory-id="territory-east"]')).toHaveAttribute('data-state', 'safe', { timeout: 2_000 });
});

test('prevents overlapping actions and allows tools to be reused', {tag:'@fast'}, async ({ page }) => {
  await page.goto('./classic/first/');
  const first = page.locator('[data-tool-id="tool-01"]');
  const second = page.locator('[data-tool-id="tool-02"]');
  const scene = page.locator('[data-game-scene]');
  const upper = page.locator('[data-panel="upper"]');

  await first.click();
  await second.click();
  await expect(scene).toHaveAttribute('data-action-state', 'active');
  await expect(upper.locator('[data-action-effect]')).toHaveAttribute('data-animation-id', 'halo');
  await expect(upper.locator('[data-action-effect]')).toHaveCount(1);
  await expect(scene).toHaveAttribute('data-action-state', 'idle');

  await second.click();
  await expect(upper.locator('[data-action-effect]')).toHaveAttribute('data-animation-id', 'converge');
  await expect(scene).toHaveAttribute('data-action-state', 'idle');
  await expect(upper.locator('[data-action-effect]')).toHaveCount(0);
});

test('automatically dismisses temporary Persian action feedback', async ({ page }) => {
  await page.goto('./classic/first/');
  await page.locator('[data-tool-id="tool-05"]').click();

  const notice = page.getByRole('status');
  await expect(notice).toHaveText('عملیات آغاز شد');
  await expect(notice).toHaveText('منطقه امن شد', { timeout: 2_000 });
  await expect(notice).toBeHidden({ timeout: 2_500 });
});

test('supports keyboard activation of equipment and territory selection', async ({ page }) => {
  await page.goto('./classic/first/');
  const firstTool = page.locator('[data-tool-id="tool-01"]');
  const territory = page.locator('[data-territory-id="territory-west-01"]');

  for (const link of await page.locator('.game-nav a').all()) {
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
  }
  await page.keyboard.press('Tab');
  await expect(firstTool).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'active');
  await expect(page.locator('[data-panel="upper"] [data-action-effect]')).toHaveAttribute('data-animation-id', 'halo');

  await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'idle');
  await territory.focus();
  await page.keyboard.press('Space');
  await expect(territory).toHaveAttribute('aria-pressed', 'true');
  await expect(territory).toHaveAttribute('data-state', 'ready');
});

test('supports touchscreen equipment activation on mobile', {tag:'@fast'}, async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const page = await context.newPage();

  await page.goto('./classic/first/');
  await page.locator('[data-tool-id="tool-08"]').tap();
  await expect(page.locator('[data-panel="upper"] [data-action-effect]')).toHaveAttribute('data-animation-id', 'glide');
  await expect(page.locator('[data-territory-id="territory-east"]')).toHaveAttribute('data-state', 'safe', { timeout: 2_000 });
  await context.close();
});

test('fits both panels on desktop and mobile portrait and keeps mobile landscape scrollable', async ({ browser }) => {
  const viewports = [
    { width: 1280, height: 800, isMobile: false, shouldFit: true },
    { width: 390, height: 844, isMobile: true, shouldFit: true },
    { width: 844, height: 390, isMobile: true, shouldFit: false }
  ];

  for (const viewport of viewports) {
    const context = await browser.newContext({
      baseURL: test.info().project.use.baseURL,
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile,
      hasTouch: viewport.isMobile
    });
    const page = await context.newPage();
    await page.goto('./classic/first/');

    const dimensions = await page.evaluate(() => {
      const upper = document.querySelector('[data-panel="upper"]').getBoundingClientRect();
      const lower = document.querySelector('[data-panel="lower"]').getBoundingClientRect();
      return {
        upperBottom: upper.bottom,
        lowerBottom: lower.bottom,
        pageWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        lowerReachable: document.documentElement.scrollHeight >= lower.bottom
      };
    });
    expect(dimensions.pageWidth).toBeLessThanOrEqual(dimensions.clientWidth);
    expect(dimensions.lowerReachable).toBeTruthy();
    if (viewport.shouldFit) expect(dimensions.lowerBottom).toBeLessThanOrEqual(viewport.height);
    else expect(dimensions.lowerBottom).toBeGreaterThan(viewport.height);
    await context.close();
  }
});

test('respects reduced motion while keeping actions usable', {tag:'@fast'}, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./classic/first/');

  const flagDuration = await page.locator('[data-source-id="iran-flag"]').evaluate((element) => {
    const duration = getComputedStyle(element).animationDuration.split(',')[0].trim();
    return duration.endsWith('ms') ? Number.parseFloat(duration) : Number.parseFloat(duration) * 1_000;
  });
  expect(flagDuration).toBeLessThanOrEqual(0.02);

  await page.locator('[data-tool-id="tool-03"]').click();
  await expect(page.locator('[data-panel="upper"] [data-action-effect]')).toHaveAttribute('data-animation-id', 'weave');
  await expect(page.locator('[data-territory-id="territory-east"]')).toHaveAttribute('data-state', 'safe', { timeout: 1_000 });
});
