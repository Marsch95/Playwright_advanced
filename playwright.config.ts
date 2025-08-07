import { defineConfig, devices } from '@playwright/test';

// Playwright configuration file for advanced test setups
export default defineConfig({
  testDir: './', // Run tests from the project root
  timeout: 30000, // 30 seconds per test
  expect: {
    timeout: 5000 // Timeout for expect assertions
  },
  fullyParallel: true, // Enable parallel execution for all tests
  workers: 3, // Number of parallel workers (adjust as needed)
  reporter: [['list'], ['html', { outputFolder: 'html-report' }]], // List and HTML reports
  retries: 1, // Retry failed tests once
  use: {
    baseURL: 'https://the-internet.herokuapp.com', // Default base URL
    trace: 'on-first-retry', // Collect trace on every retry for debugging
    screenshot: 'only-on-failure', // Take screenshots only on failure
    video: 'retain-on-failure', // Record video only on failure
    headless: true, // Run browsers in headed mode for visual debugging
  },
  projects: [
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});
