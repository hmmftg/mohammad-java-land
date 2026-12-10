const { test, expect } = require('@playwright/test');

const viewports = [
  { width: 1920, height: 1080 }, { width: 1280, height: 800 },
  { width: 1024, height: 768 }, { width: 768, height: 1024 },
  { width: 390, height: 844 }, { width: 360, height: 800 }, { width: 320, height: 568 },
  { width: 844, height: 390 }
];

for (const viewport of viewports) {
  test('Phase 3 controls remain usable at ' + viewport.width + '×' + viewport.height, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const [url, selector, count] of [['./classic/first/', '[data-tool-id]', 10], ['./new-version/', '[data-gun]', 3]]) {
      await page.goto(url);
      const controls = page.locator(selector);
      await expect(controls).toHaveCount(count);
      const boxes = await controls.evaluateAll(nodes => nodes.map(node => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return { x, y, width, height, tag: node.tagName };
      }));
      for (const box of boxes) {
        expect(box.tag).toBe('BUTTON');
        expect(box.width).toBeGreaterThanOrEqual(44);
        expect(box.height).toBeGreaterThanOrEqual(44);
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(viewport.width + 1);
      }
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i], b = boxes[j];
          expect(a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height).toBeFalsy();
        }
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBeTruthy();
      await controls.first().focus();
      await expect(controls.first()).toBeFocused();
      await expect(controls.first()).toHaveCSS('outline-style', 'solid');
    }
  });
}

test('busy input gives Persian feedback without starting another action', async ({ page }) => {
  await page.goto('./classic/first/');
  await page.locator('[data-tool-id="tool-01"]').click();
  await page.locator('[data-tool-id="tool-02"]').dispatchEvent('click');
  await expect(page.getByRole('status')).toHaveText('کمی صبر کن');
  await expect(page.locator('[data-action-effect]')).toHaveCount(1);
  await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'idle');
  await expect(page.locator('[data-action-effect]')).toHaveCount(0);
});

test('second drawing preserves eight family figures and accessible special items', async ({ page }) => {
  await page.goto('./new-version/');
  await expect(page.locator('[data-family] > g')).toHaveCount(8);
  await expect(page.locator('[data-special]')).toHaveCount(3);
  for (const item of await page.locator('[data-special]').all()) {
    const box = await item.boundingBox();
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
  await page.locator('[data-gun="gun-1"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-effect="gun-1"]')).toHaveCount(1);
  await expect(page.locator('[data-new-game]')).toHaveAttribute('data-action-state', 'idle');
});
