import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

for (const width of [1440, 390]) {
  for (const theme of ['dark', 'light']) {
    test(`${width}px ${theme}: no automated WCAG A/AA violations`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/');
      if (theme === 'light') await page.getByRole('button', { name: 'Đổi giao diện sáng/tối' }).click();
      await page.locator('summary').first().click();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations).toEqual([]);
      if (process.env.CAPTURE_QA && theme === 'light') {
        await page.screenshot({ path: `../tmp/qa-${width}-light.png`, fullPage: true });
      }
    });
  }
}

test('empty results and guide preserve accessible semantics', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox').fill('no-match');
  const empty = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(empty.violations).toEqual([]);
  await page.getByRole('button', { name: /Hướng dẫn/ }).click();
  const guide = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(guide.violations).toEqual([]);
});
