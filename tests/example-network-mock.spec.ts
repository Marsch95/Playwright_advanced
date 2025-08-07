// tests/example-network-mock.spec.ts
import { expect, test } from '@playwright/test';
import path from 'path';

test.skip('should show mocked product in minimal demo', async ({ page }) => {
  // Serve the static HTML file
  const fileUrl = 'http://localhost:3000/index.html';

  // Mock the /api/products endpoint
  await page.route('**/api/products', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ id: 1, name: 'Mocked Product' }]),
    });
  });

  await page.goto(fileUrl);
  await page.click('#load');
  await expect(page.locator('li:has-text("Mocked Product")')).toBeVisible();
});
