import { test, expect } from '@playwright/test';

test('filters, pages, theme and native disclosures work without console errors or theme rerenders', async ({ page }) => {
  const errors = [];
  const themeCommits = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
    if (message.text().startsWith('[React Profiler] ThemeToggle:')) themeCommits.push(message.text());
  });
  await page.goto('/?profile=1');
  await expect(page.getByRole('article')).toHaveCount(6);
  await expect.poll(() => themeCommits.length).toBeGreaterThan(0);
  const mounts = themeCommits.length;
  await page.getByRole('button', { name: 'Trang 2', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Theo dõi mục tiêu di chuyển' })).toBeVisible();
  await page.getByRole('button', { name: 'Himass', exact: true }).click();
  await expect(page.getByRole('article')).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'Trang 1', exact: true })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('combobox', { name: 'Vòng đấu' }).selectOption('finals');
  await expect(page.getByRole('article')).toHaveCount(2);
  await page.getByRole('searchbox').fill('erangel');
  await expect(page.getByRole('article')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Quan sát từ tuyến sau' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Hồ sơ mỗi trang' }).selectOption('3');
  await expect(page.getByRole('combobox', { name: 'Hồ sơ mỗi trang' })).toHaveValue('3');
  expect(themeCommits).toHaveLength(mounts);
  await page.getByRole('button', { name: 'Đổi giao diện sáng/tối' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('article')).toHaveCount(1);
  await page.locator('summary').click();
  await expect(page.locator('details')).toHaveAttribute('open', '');
  await page.getByRole('searchbox').fill('unfindable-record');
  await expect(page.getByRole('heading', { name: 'Chưa tìm thấy hồ sơ phù hợp' })).toBeVisible();
  await page.getByRole('button', { name: /Đặt lại bộ lọc/ }).click();
  await expect(page.getByRole('article')).toHaveCount(3);
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Trang 4', exact: true })).toBeVisible();
  await page.getByRole('button', { name: /Hướng dẫn/ }).click();
  await expect(page.getByRole('heading', { name: 'Mỗi góc nhìn, một tư liệu.' })).toBeVisible();
  await page.getByRole('button', { name: /Kho tư liệu/ }).click();
  await expect(page.getByRole('combobox', { name: 'Hồ sơ mỗi trang' })).toHaveValue('3');
  expect(themeCommits).toHaveLength(mounts);
  expect(errors).toEqual([]);
});

test('keyboard users can skip navigation, search, toggle and read a disclosure', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Chuyển đến nội dung' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('searchbox')).toBeFocused();
  await page.keyboard.type('doi chieu');
  await expect(page.getByRole('article')).toHaveCount(1);
  const summary = page.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('details')).toHaveAttribute('open', '');
  await page.keyboard.press('Enter');
  await expect(page.locator('details')).not.toHaveAttribute('open');
  const theme = page.getByRole('button', { name: 'Đổi giao diện sáng/tối' });
  await theme.focus();
  await page.keyboard.press('Space');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('reduced-motion preference disables decorative transitions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.landscape').first()).toHaveCSS('transition-duration', '0s');
});
