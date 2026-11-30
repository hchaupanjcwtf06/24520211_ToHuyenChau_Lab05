import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/browser', workers: 1, reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:5174', channel: 'chrome', headless: true, trace: 'retain-on-failure' },
  webServer: { command: 'node scripts/browser-server.js', url: 'http://127.0.0.1:5174', timeout: 30000, reuseExistingServer: false },
});
