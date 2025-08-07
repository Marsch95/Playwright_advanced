// fixtures/auth.fixture.ts
import { test as base, Page } from '@playwright/test';
import fs from 'fs';
import { PWLoginPage } from '../pages/PWLoginPage';

// Authenticated fixture for saucedemo.com
export const testWithAuth = base.extend<{ authenticatedPage: Page }>({
  authenticatedPage: async ({ browser }, use) => {
    const storageStatePath = 'storageState.json';
    let cookieExpired = false;
    if (fs.existsSync(storageStatePath)) {
      // Check if the session-username cookie is expired
      const storageRaw = fs.readFileSync(storageStatePath, 'utf-8');
      const storage = JSON.parse(storageRaw);
      const sessionCookie = storage.cookies?.find((c: any) => c.name === 'session-username');
      if (sessionCookie && sessionCookie.expires && sessionCookie.expires < Math.floor(Date.now() / 1000)) {
        cookieExpired = true;
        fs.unlinkSync(storageStatePath); // Remove expired state
      }
    }

    if (fs.existsSync(storageStatePath) && !cookieExpired) {
      const context = await browser.newContext({ storageState: storageStatePath });
      const page = await context.newPage();
      await use(page);
      await page.close();
      await context.close();
      return;
    }
    const context = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new PWLoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await context.storageState({ path: storageStatePath });
    await use(page);
    await page.close();
    await context.close();
  },
});
