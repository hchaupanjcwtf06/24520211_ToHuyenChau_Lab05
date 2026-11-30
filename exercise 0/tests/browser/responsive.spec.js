import { test, expect } from '@playwright/test';

for (const viewport of [
  { width: 1440, height: 1100, columns: 3 },
  { width: 1024, height: 1000, columns: 2 },
  { width: 390, height: 844, columns: 1 },
  { width: 320, height: 760, columns: 1 },
]) {
  test(`${viewport.width}px: container layout, no horizontal overflow and 44px controls`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    await expect(page.getByRole('article')).toHaveCount(6);
    const geometry = await page.evaluate(() => {
      const grid = document.querySelector('.evidence-grid');
      const targets = [...document.querySelectorAll('button, input, select, summary')]
        .filter(element => element.getClientRects().length && !element.disabled)
        .map(element => ({ name: element.getAttribute('aria-label') || element.textContent.trim(),
          width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height }));
      return {
        columns: getComputedStyle(grid).gridTemplateColumns.split(' ').length,
        scrollWidth: document.documentElement.scrollWidth,
        viewportWidth: innerWidth,
        undersized: targets.filter(target => target.width < 43.9 || target.height < 43.9),
      };
    });
    expect(geometry.columns).toBe(viewport.columns);
    expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    expect(geometry.undersized).toEqual([]);
    if (process.env.CAPTURE_QA) {
      await page.screenshot({ path: `../tmp/qa-${viewport.width}.png`, fullPage: true });
    }
  });
}

test('container queries react to allocated width independently of the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto('/');
  await page.locator('.evidence-container').evaluate(element => { element.style.width = '480px'; });
  await expect(page.locator('.evidence-grid')).toHaveCSS('grid-template-columns', '480px');
});
