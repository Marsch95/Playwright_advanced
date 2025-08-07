// example-api-auth.spec.ts
import { expect } from '@playwright/test';
import { testWithApiAuth } from '../fixtures/api-auth.fixture';

testWithApiAuth.fail('should fetch user profile with auth', async ({ authRequest }) => {
  const response = await authRequest.get('https://example.com/api/profile');
  expect(response.ok()).toBeTruthy();
  const profile = await response.json();
  expect(profile.username).toBe('user');
});
