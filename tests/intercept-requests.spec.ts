import { test, expect } from '@playwright/test';
import fs from 'fs';

test.describe('Intercept Requests with Playwright', () => {
    test('get user -mock with local file', async ({ page }) => {

        const mockData = JSON.parse(fs.readFileSync('test-data/user_two_mocked.json', 'utf-8'));

        // Intercept the request to the API and respond with a local JSON file
        await page.route('**/api/users/2', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                //convert the mock data to a JSON string
                body: JSON.stringify(mockData),
            });
        });

        await page.goto('https://reqres.in/');
        await page.getByRole('link', { name: 'Single user', exact: true }).click();
        await expect(page.locator('.response > pre:nth-child(3)')).toContainText('mocked');
    });

    test('Mock 404 User not found', async ({ page }) => {

        // Intercept the request to the API and respond with a local JSON file
        await page.route('**/api/users/2', async route => {
            await route.fulfill({
                status: 404,
                contentType: 'application/json',
                //convert the mock data to a JSON string
                body: JSON.stringify({
                    error: 'User not found'
                }),
            });
        });

        await page.goto('https://reqres.in/');
        await page.getByRole('link', { name: 'Single user', exact: true }).click();
        await expect(page.locator('.response > pre:nth-child(3)')).toContainText('User not found');
    });

    test('Block Images to speed up page load', async ({ page }) => {

        // Intercept the request to the API and respond with a local JSON file
        await page.route('**/*', async route => {
            const resourceType = route.request().resourceType();
            if (['image', 'stylesheet', 'font'].includes(resourceType)) {
                console.log("Blocking resource:", route.request().url() );
                await route.abort();
            } else {
                await route.continue();
            }
        });

        await page.goto('https://the-internet.herokuapp.com/');
    });

});
