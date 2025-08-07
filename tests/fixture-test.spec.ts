// example.spec.ts
import { test as base, expect, Page } from '@playwright/test';
import { PWLoginPage, InventoryPage } from '../pages/PWLoginPage';
import { testWithAuth } from '../fixtures/auth.fixture';
import { testWithMessage } from '../fixtures/message.fixture';

// Use testWithMessage for the simple fixture test
testWithMessage('uses custom message fixture', async ({ page, message }) => {
  await page.goto('https://playwright.dev/');
  // Use the custom fixture value in your test
  console.log(message); // Prints: Hello from fixture!
  await expect(page).toHaveTitle(/Playwright/);
});

testWithAuth('authenticated test example', async ({ authenticatedPage }) => {
  // Use POM for inventory page
  const inventoryPage = new InventoryPage(authenticatedPage);
  await authenticatedPage.goto('https://www.saucedemo.com/inventory.html');
  // Assert that the user is logged in by checking for inventory items
  expect(await inventoryPage.getInventoryItemCount()).toBe(6);
});
