import { test, expect } from '@playwright/test';
import { API } from './api-url';

test('GET products returns 200 and a list of products', async ({ request }) => {
  const response = await request.get(`${API}/products`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
});
