// pages/PWLoginPage.ts
import { Page, Locator } from '@playwright/test';

export class PWLoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(public page: Page) {
    this.usernameInput = page.locator('input[data-test="username"]');
    this.passwordInput = page.locator('input[data-test="password"]');
    this.loginButton = page.locator('input[data-test="login-button"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForURL('https://www.saucedemo.com/inventory.html');
  }
}

export class InventoryPage {
  readonly inventoryItems: Locator;

  constructor(public page: Page) {
    this.inventoryItems = page.locator('.inventory_item');
  }

  async getInventoryItemCount() {
    return await this.inventoryItems.count();
  }
}
