import { test, expect } from '@playwright/test';

const fullApplicationURL = 'https://eventhub.rahulshettyacademy.com/login';
const eventshubEmail = 'beginner@sample.com';

test.describe('EventHub Login Page Tests', () => {
  test('Smoke test - Open EventHub Login Page', async ({ page }) => {
    await page.goto('/login');
    const pageTitle = await page.getByText('Sign in to EventHub');
    await expect(pageTitle).toBeVisible();
    await expect(page).toHaveTitle(/EventHub/i);
    await expect(page.getByPlaceholder('you@email.com')).toBeVisible();
    // await expect(page.getByPlaceholder('you@email.com')).toHaveValue('');
    // await page.getByPlaceholder('you@email.com').fill(eventshubEmail);
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();

  });
  test('Event hub fixtures', async ({ page, browser }) => {
    await page.goto('/login');
    await page.getByPlaceholder('you@email.com').fill(eventshubEmail);
    await expect(page.getByPlaceholder('you@email.com')).toHaveValue(eventshubEmail);
    const isolatedBrowserContext = await browser.newContext();
    const isolatedPage = await isolatedBrowserContext.newPage();
    await isolatedPage.goto(fullApplicationURL);
    await expect(isolatedPage).toHaveTitle(/EventHub/i);
    await expect(isolatedPage.getByText('Sign in to Eventhub')).toBeVisible();
    await expect(isolatedPage.getByPlaceholder('you@email.com')).toHaveValue('');

    await isolatedBrowserContext.close();

  });
});