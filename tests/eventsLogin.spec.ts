import { test, expect } from '@playwright/test';

test.describe('EventHub Login Page Tests', () => {
  test('Open EventHub Login Page', async ({ page }) => {
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await expect(page.getByText('Sign in to EventHub')).toBeVisible();
    await expect(page.getByPlaceholder('you@email.com')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  });

  test('Smoke check EventHub Login Page', async ({ page }) => {
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByText('Sign in to EventHub')).toBeVisible();
  });
});