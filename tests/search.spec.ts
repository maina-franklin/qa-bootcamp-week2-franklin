import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search-page';

test('search for pliers returns only products with pliers in the name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.search('pliers');

  await expect(searchPage.productNames.filter({ hasNotText: /pliers/i })).toHaveCount(0, { timeout: 20000 });
  await expect(searchPage.productNames.first()).toContainText(/pliers/i, { timeout: 20000 });

  for (const name of await searchPage.getProductNames()) {
    expect(name.toLowerCase()).toContain('pliers');
  }
});
