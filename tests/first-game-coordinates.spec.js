const { test, expect } = require('@playwright/test');

const targets = [
  ['territory-west-01', 'upper-main', 355, 360],
  ['territory-west-02', 'upper-main', 355, 360],
  ['territory-center', 'upper-main', 355, 360],
  ['territory-east', 'upper-east', 710, 210]
];

for (const [territory, target, x, y] of targets) {
  test('all ten symbolic items reach the mapped destination for ' + territory, async ({ page }) => {
    test.setTimeout(60_000);
    await page.setViewportSize(territory === 'territory-east' ? { width: 390, height: 844 } : { width: 1280, height: 800 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('./classic/first/');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('[data-territory-id="' + territory + '"]').click();

    for (let i = 1; i <= 10; i++) {
      const id = 'tool-' + String(i).padStart(2, '0');
      const samples = await page.evaluate(async ({ id }) => {
        const board = document.querySelector('[data-panel="upper"]');
        const effects = board.querySelector('[data-action-effects]');
        const marker = board.querySelector('[data-source-id="upper-crosshair"]');
        const scene = document.querySelector('[data-game-scene]');
        const tool = document.querySelector('[data-tool-id="' + id + '"]');
        const bounds = tool.getBoundingClientRect();
        const toLocal = effects.getScreenCTM().inverse();
        const projected = new DOMPoint(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2).matrixTransform(toLocal);
        const view = board.viewBox.baseVal;
        const expectedEntry = [Math.max(view.x + 54, Math.min(view.x + view.width - 54, projected.x)), view.y + view.height - 52];
        tool.click();
        const effect = effects.querySelector('[data-action-effect]');
        const flight = effect.querySelector('[data-action-flight]');
        const point = node => {
          const screen = new DOMPoint(0, 0).matrixTransform(node.getScreenCTM());
          const local = screen.matrixTransform(effects.getScreenCTM().inverse());
          return [local.x, local.y];
        };
        const sample = () => ({
          anchor: point(effect), item: point(flight), marker: point(marker),
          animation: getComputedStyle(effect).animationName, target: effect.dataset.targetId,
          arrived: effect.dataset.arrived
        });
        const start = sample();
        let mid = null;
        const arrival = await new Promise((resolve, reject) => {
          const started = performance.now();
          function frame(now) {
            if (!effect.isConnected) { reject(new Error('Effect disappeared before arrival was observed')); return; }
            if (!mid && now - started >= 180 && scene.dataset.actionState === 'active') mid = sample();
            if (effect.dataset.arrived === 'true') { resolve(sample()); return; }
            if (now - started > 2000) { reject(new Error('Arrival not observed')); return; }
            requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        });
        return { start, mid, arrival, expectedEntry };
      }, { id });
      const close = (point, expected) => {
        expect(point[0]).toBeCloseTo(expected[0], 1);
        expect(point[1]).toBeCloseTo(expected[1], 1);
      };
      expect(samples.mid).not.toBeNull();
      for (const sample of [samples.start, samples.mid, samples.arrival]) {
        expect(sample.target).toBe(target);
        expect(sample.animation).toBe('none');
        close(sample.anchor, [x, y]);
        close(sample.marker, [x, y]);
      }
      close(samples.start.item, samples.expectedEntry);
      const distance = sample => Math.hypot(sample.item[0] - x, sample.item[1] - y);
      expect(distance(samples.mid)).toBeLessThan(distance(samples.start));
      expect(distance(samples.mid)).toBeGreaterThan(0);
      close(samples.arrival.item, [x, y]);
      expect(samples.arrival.arrived).toBe('true');
      await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'idle');
      await expect(page.locator('[data-action-effect]')).toHaveCount(0);
      await expect(page.locator('[data-territory-id="' + territory + '"]')).toHaveAttribute('data-state', 'safe');
    }
  });
}

test('reduced motion and the default destination never translate the artwork away', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./classic/first/');
  const actual = await page.evaluate(() => {
    document.querySelector('[data-tool-id="tool-03"]').click();
    const effect = document.querySelector('[data-action-effect]');
    const flight = effect.querySelector('[data-action-flight]');
    const board = effect.ownerSVGElement;
    const point = node => {
      const p = new DOMPoint(0, 0).matrixTransform(node.getScreenCTM()).matrixTransform(board.getScreenCTM().inverse());
      return [p.x, p.y];
    };
    return { target: effect.dataset.targetId, anchor: point(effect), item: point(flight) };
  });
  expect(actual.target).toBe('upper-east');
  for (const p of [actual.anchor, actual.item]) {
    expect(p[0]).toBeCloseTo(710, 1);
    expect(p[1]).toBeCloseTo(210, 1);
  }
  await expect(page.locator('[data-game-scene]')).toHaveAttribute('data-action-state', 'idle');
  await expect(page.locator('[data-action-effect]')).toHaveCount(0);
});
