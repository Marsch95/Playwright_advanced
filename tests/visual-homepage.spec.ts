// visual-homepage.spec.ts
import { test, expect } from '@playwright/test';

// Simple visual regression test for the Playwright homepage
// This test will take a screenshot and compare it to a baseline image.
test('homepage visual regression', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Take a screenshot and compare with the baseline
  await expect(page).toHaveScreenshot('homepage.png');
});

test('header element visual regression', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Take a screenshot of only the header element and compare with the baseline
  const header = page.locator('header');
  await expect(header).toHaveScreenshot('homepage-header.png');
});

test('homepage visual regression on mobile viewport', async ({ page }) => {
  // Set viewport to emulate a mobile device
  await page.setViewportSize({ width: 375, height: 667 }); // iPhone 8 size
  await page.goto('https://playwright.dev/');
  // Take a screenshot and compare with the mobile baseline
  await expect(page).toHaveScreenshot('homepage-mobile.png');
});

test('homepage visual regression with masked dynamic content', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Mask the dynamic element (e.g., the search input) to ignore it in the screenshot comparison
  const searchInput = page.locator('input[placeholder="Search"]');
  await expect(page).toHaveScreenshot('homepage-masked.png', {
    mask: [searchInput],
  });
});

test('homepage visual regression with custom threshold', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Use a custom threshold to allow minor rendering differences
  await expect(page).toHaveScreenshot('homepage-threshold.png', {
    maxDiffPixelRatio: 0.01, // Allow up to 1% of pixels to differ
  });
});

test('visual regression with multiple masks', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Mask both the search input and the dynamic banner (if present)
  const searchInput = page.locator('input[placeholder="Search"]');
  const dynamicBanner = page.locator('.dynamic-banner'); // Example selector for a dynamic element
  await expect(page).toHaveScreenshot('homepage-multi-masked.png', {
    mask: [searchInput, dynamicBanner],
  });
});

// To update the baseline, run: npx playwright test --update-snapshots
// The first run will create the baseline image automatically.
