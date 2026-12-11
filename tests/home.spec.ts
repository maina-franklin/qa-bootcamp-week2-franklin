import { test, expect } from '@playwright/test';

test('home page has expected title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/^Practice Software Testing/);
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible({ timeout: 15000 });
});
