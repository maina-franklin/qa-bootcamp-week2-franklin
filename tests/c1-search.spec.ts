import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search-page';

test('C1 Search by name', async ({ page }) => {
  test.setTimeout(60000);
  const searchPage = new SearchPage(page);

  await searchPage.goto();

  // Start listening before the click, so the response cannot be missed
  const searchResponse = page.waitForResponse(
    (response) => response.url().includes('/products/search') && response.ok()
  );
  await searchPage.search('pliers');
  const { total } = await (await searchResponse).json();
  expect(total).toBeGreaterThan(0);

  // Wait until the page shows the new results, not the old count of all products
  await expect(page.getByText(`${total} products found for 'pliers'`)).toBeVisible();
  await expect(searchPage.productNames).toHaveCount(Math.min(total, 9)); // 9 per page

  const names = await searchPage.getProductNames();
  for (const name of names) {
    expect(name.toLowerCase()).toContain('pliers');
  }
});
