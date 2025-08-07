// fixtures/api-auth.fixture.ts
import { test as base, APIRequestContext } from '@playwright/test';

// Extend the test object with an authRequest fixture for reqres.in
export const testWithApiAuth = base.extend<{
  authRequest: APIRequestContext;
}>({
  authRequest: async ({ playwright }, use) => {
    // Perform login via API and get the token
    const requestContext = await playwright.request.newContext();
    const loginResponse = await requestContext.post('https://reqres.in/api/login', {
      data: { email: 'eve.holt@reqres.in', password: 'cityslicka' }
    });
    const { token } = await loginResponse.json();

    // For reqres.in, the token is not required for GET /users/2, but this demonstrates the pattern
    const authRequest = await playwright.request.newContext({
      extraHTTPHeaders: { Authorization: `Bearer ${token}` }
    });

    await use(authRequest);
    await authRequest.dispose();
    await requestContext.dispose();
  }
});
