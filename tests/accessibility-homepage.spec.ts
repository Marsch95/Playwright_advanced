// accessibility-homepage.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';

test.describe('Accessibility tests for the-internet.herokuapp.com/login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
  });

  // Simple accessibility test for the Playwright homepage
  test.fail('homepage should have no accessibility violations', async ({ page }) => {
      const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
      expect(accessibilityScanResults.violations).toEqual([]);
  });

  // Example: Check accessibility of a specific element (header)
  test.fail('custom tags verification', async ({ page }) => {
      const axeBuilder = new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .withRules([
              'color-contrast',
              'image-alt',
              'link-name',
              'document-title',
          ]);

          const accessibilityScanResults = await axeBuilder.analyze();
          console.log('Accessibility Scan Results', accessibilityScanResults.violations);
          expect(accessibilityScanResults.violations.length).toBe(0);
  });


  // Example: Check accessibility of a specific element (header)
  test.fail('generate report of violations', async ({ page }) => {
      const axeBuilder = new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);

      const accessibilityScanResults = await axeBuilder.analyze();
      console.log('Accessibility Scan Results', accessibilityScanResults.violations);
      // Write a filtered report with selected fields
      const path = require('path');
      const reportDir = path.join(__dirname, '../accessibility-report');
      if (!fs.existsSync(reportDir)) {
          fs.mkdirSync(reportDir);
      }
      const filteredViolations = accessibilityScanResults.violations.map(v => ({
          id: v.id,
          description: v.description,
          impact: v.impact,
          nodes: v.nodes.map(n => ({
              html: n.html,
              failureSummary: n.failureSummary
          }))
      }));
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const reportFile = path.join(reportDir, `axe-violations-report-${timestamp}.json`);
      fs.writeFileSync(
          reportFile,
          JSON.stringify(filteredViolations, null, 2)
      );
      expect(filteredViolations.length).toBe(0);
  });
  // You can add more tests for different pages or components as needed.
});
