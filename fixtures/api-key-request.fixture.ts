// fixtures/api-key-request.fixture.ts
import { test as base, APIRequestContext } from '@playwright/test';

export const testWithApiKey = base.extend<{
  apiKeyRequest: APIRequestContext;
}>({
  apiKeyRequest: async ({ playwright }, use) => {
    // Create a new APIRequestContext with the x-api-key header
    const apiRequestContext = await playwright.request.newContext({
      extraHTTPHeaders: {
        'x-api-key': 'reqres-free-v1',
      },
    });
    await use(apiRequestContext);
    await apiRequestContext.dispose();
  },
});
