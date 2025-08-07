// tests/dropdown.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Dropdown List', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
  });

  // 1. Verify the dropdown is present and visible on the page.
  test('dropdown is present and visible', async ({ page }) => {
    const dropdown = page.locator('#dropdown');
    await expect(dropdown).toBeVisible();
  });

  // 2. Verify the default selected option is "Please select an option".
  test('default selected option is placeholder', async ({ page }) => {
    const selected = page.locator('#dropdown option[selected]');
    await expect(selected).toHaveText('Please select an option');
  });

  // 3. Verify Option 1 can be selected and is marked as selected after selection.
  test('Option 1 can be selected', async ({ page }) => {
    await page.selectOption('#dropdown', '1');
    const selected = page.locator('#dropdown option[selected]');
    await expect(selected).toHaveText('Option 1');
  });

  // 4. Verify Option 2 can be selected and is marked as selected after selection.
  test('Option 2 can be selected', async ({ page }) => {
    await page.selectOption('#dropdown', '2');
    const selected = page.locator('#dropdown option[selected]');
    await expect(selected).toHaveText('Option 2');
  });

  // 5. Verify only one option can be selected at a time.
  test('only one option is selected at a time', async ({ page }) => {
    await page.selectOption('#dropdown', '1');
    const selectedOptions = await page.locator('#dropdown option[selected]').allTextContents();
    expect(selectedOptions.length).toBe(1);
    await page.selectOption('#dropdown', '2');
    const selectedOptions2 = await page.locator('#dropdown option[selected]').allTextContents();
    expect(selectedOptions2.length).toBe(1);
  });

});
