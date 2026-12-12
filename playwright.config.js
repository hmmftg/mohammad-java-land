const { defineConfig } = require('@playwright/test');
const { existsSync } = require('node:fs');

const baseURL = 'http://127.0.0.1:4173/mohammad-java-land/';
const useInstalledChrome =
  process.platform === 'win32' &&
  existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // Fast CI can benchmark four workers without changing the historical suite.
  workers: process.env.PLAYWRIGHT_WORKERS ? Number(process.env.PLAYWRIGHT_WORKERS) : 2,
  timeout: 15_000,
  expect: {
    timeout: 3_000
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],
  outputDir: 'test-results',
  use: {
    baseURL,
    browserName: 'chromium',
    ...(useInstalledChrome ? { channel: 'chrome' } : {}),
    viewport: { width: 1280, height: 800 },
    actionTimeout: 5_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  },
  webServer: {
    command: 'npm run dev -- --base-path /mohammad-java-land/',
    port: 4173,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000
  }
});
