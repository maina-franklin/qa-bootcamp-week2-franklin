import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search-page';

test('selecting Combination Pliers opens the correct product detail page', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.search('pliers');
  await page.getByRole('link', { name: /^Combination Pliers/ }).click();

  await expect(page).toHaveURL(/\/product\/01M8P57MTV2GG6QZSBDTFFCJK9$/);
  await expect(page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible();
  await expect(page.getByText('$14.15', { exact: true })).toBeVisible();
});
