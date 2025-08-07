// fixtures/message.fixture.ts
import { test as base } from '@playwright/test';

// Define a custom fixture that provides a 'message' string
export const testWithMessage = base.extend<{ message: string }>({
  message: async ({}, use) => {
    await use('Hello from fixture!');
  },
});
