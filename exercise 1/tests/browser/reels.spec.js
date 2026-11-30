import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

test('real video playback follows the visible reel and survives rapid scroll', async ({ page }) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const videos = page.locator('video'); await expect(videos).toHaveCount(3);
  await expect.poll(() => videos.nth(0).evaluate(video => !video.paused && video.currentTime > 0)).toBe(true);
  expect(await videos.nth(0).evaluate(video => ({ muted: video.muted, inline: video.playsInline }))).toEqual({ muted: true, inline: true });
  await page.locator('.reel-feed').evaluate(feed => { feed.scrollTop = feed.clientHeight; });
  await expect.poll(() => videos.nth(1).evaluate(video => !video.paused && video.currentTime > 0)).toBe(true);
  await expect.poll(() => videos.nth(0).evaluate(video => video.paused)).toBe(true);
  await page.locator('.reel-feed').evaluate(feed => { feed.scrollTop = feed.clientHeight * 2; feed.scrollTop = 0; feed.scrollTop = feed.clientHeight; });
  await expect.poll(() => videos.evaluateAll(items => items.map(video => video.paused))).toEqual([true, false, true]);
  await page.getByRole('button', { name: /Tự phát/ }).click();
  await expect.poll(() => videos.evaluateAll(items => items.every(video => video.paused))).toBe(true);
  const second = page.getByRole('article').nth(1);
  await second.getByRole('button', { name: 'Phát', exact: true }).click();
  await expect.poll(() => videos.nth(1).evaluate(video => !video.paused)).toBe(true);
  await second.getByRole('button', { name: 'Tạm dừng' }).click();
  await expect.poll(() => videos.nth(1).evaluate(video => video.paused)).toBe(true);
  expect(errors).toEqual([]);
});

test('endorsements use the real API and recover visibly from server errors', async ({ page }) => {
  await page.goto('/');
  const first = page.getByRole('article').first();
  await expect(first).toBeVisible();
  const id = await first.getAttribute('data-reel-id');
  const before = await (await page.request.get(`/api/v2/reels/${id}`)).json();
  await first.getByRole('button', { name: /Ủng hộ/ }).click();
  await expect(first.getByRole('button', { name: new RegExp(`Ủng hộ ${before.endorsements + 1}`) })).toBeEnabled();
  expect((await (await page.request.get(`/api/v2/reels/${id}`)).json()).endorsements).toBe(before.endorsements + 1);
  await page.route('**/api/v2/reels/*/endorse', route => route.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"API tạm dừng"}' }));
  await first.getByRole('button', { name: /Ủng hộ/ }).click();
  await expect(first.getByRole('alert')).toHaveText('API tạm dừng');
  await expect(first.getByRole('button', { name: /Ủng hộ/ })).toBeEnabled();
});

test('failed collection load can be retried against the real backend', async ({ page }) => {
  await page.route('**/api/v2/reels', route => route.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"Collection unavailable"}' }));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Chưa thể tải video' })).toBeVisible();
  await page.unroute('**/api/v2/reels');
  await page.getByRole('button', { name: 'Thử lại' }).click();
  await expect(page.locator('video')).toHaveCount(3);
});

for (const width of [1440, 390, 320]) {
  test(`${width}px: viewport snap, cover, keyboard-sized controls and accessibility`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/');
    await expect(page.locator('video')).toHaveCount(3);
    await expect(page.locator('.reel-feed')).toHaveCSS('scroll-snap-type', 'y mandatory');
    await expect(page.locator('video').first()).toHaveCSS('object-fit', 'cover');
    const geometry = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth,
      small: [...document.querySelectorAll('button')].filter(button => { const r = button.getBoundingClientRect(); return r.width < 43.9 || r.height < 43.9; }).map(button => button.textContent) }));
    expect(geometry).toEqual({ overflow: false, small: [] });
    await page.getByRole('button', { name: /Tự phát/ }).click();
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    expect(axe.violations).toEqual([]);
    if (process.env.CAPTURE_QA) await page.screenshot({ path: `../tmp/ex1-${width}.png` });
  });
}

test('keyboard and reduced-motion controls remain usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/');
  await expect(page.locator('video')).toHaveCount(3);
  await expect(page.locator('.ticker-track').first()).toHaveCSS('animation-name', 'none');
  await page.keyboard.press('Tab'); await expect(page.getByRole('link', { name: 'Chuyển đến video' })).toBeFocused();
  await page.keyboard.press('Enter'); await expect(page.locator('.reel-feed')).toBeFocused();
  const button = page.getByRole('article').first().getByRole('button', { name: 'Bật tiếng' });
  await button.focus(); await page.keyboard.press('Space');
  await expect.poll(() => page.locator('video').first().evaluate(video => video.muted)).toBe(false);
  await page.getByRole('article').first().getByRole('button', { name: 'Dừng chữ' }).click();
  await expect(page.locator('.telemetry-ticker').first()).toHaveAttribute('data-paused', 'true');
});
