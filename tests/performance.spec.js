const { test, expect } = require('@playwright/test');

test('records mobile browser performance and cleanup diagnostics', async ({ browser }, testInfo) => {
  test.setTimeout(60_000);
  const context = await browser.newContext({ baseURL: testInfo.project.use.baseURL, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const results = [];
  await page.addInitScript(() => {
    window.uiMetrics = { lcpMs: null, cls: 0 };
    for (const type of ['largest-contentful-paint', 'layout-shift']) {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) continue;
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (type === 'largest-contentful-paint') window.uiMetrics.lcpMs = entry.startTime;
          else if (!entry.hadRecentInput) window.uiMetrics.cls += entry.value;
        }
      }).observe({ type, buffered: true });
    }
  });
  for (const [url, scene, selector] of [
    ['./classic/first/', '[data-game-scene]', '[data-tool-id="tool-01"]'],
    ['./new-version/', '[data-new-game]', '[data-gun="gun-1"]']
  ]) {
    const remote = [];
    const origin = new URL(testInfo.project.use.baseURL).origin;
    const record = request => { if (new URL(request.url()).origin !== origin) remote.push(request.url()); };
    page.on('request', record);
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const initial = await page.evaluate(() => ({
      ...window.uiMetrics,
      initialTransferBytes: [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')].reduce((sum, e) => sum + e.transferSize, 0),
      initialDomCount: document.querySelectorAll('*').length
    }));
    const latency = await page.evaluate(selector => {
      const control = document.querySelector(selector);
      const start = performance.now();
      control.click();
      return performance.now() - start;
    }, selector);
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'active');
    const frameIntervals = await page.evaluate(() => new Promise(resolve => {
      const samples = [];
      let previous = performance.now();
      function tick(now) { samples.push(now - previous); previous = now; if (samples.length < 20) requestAnimationFrame(tick); else resolve(samples); }
      requestAnimationFrame(tick);
    }));
    await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'idle');
    for (let i = 0; i < 2; i++) {
      await page.locator(selector).click();
      await expect(page.locator(scene)).toHaveAttribute('data-action-state', 'idle');
    }
    const final = await page.evaluate(() => ({ domCount: document.querySelectorAll('*').length, ...window.uiMetrics }));
    expect(final.domCount).toBe(initial.initialDomCount);
    expect(remote).toEqual([]);
    results.push({ url, ...initial, ...final, synchronousHandlerMs: latency, frameIntervalsMs: frameIntervals, externalRequests: remote.length });
    page.off('request', record);
  }
  await testInfo.attach('phase-4-performance.json', { body: JSON.stringify({ browser: browser.version(), viewport: '390x844', network: 'local HTTP, unthrottled', results }, null, 2), contentType: 'application/json' });
  await context.close();
});
