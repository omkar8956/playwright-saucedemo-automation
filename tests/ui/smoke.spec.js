
const { test, expect } = require('@playwright/test');

test.describe('@smoke SauceDemo - Smoke Tests', () => {
  test('@smoke Verify SauceDemo application is accessible', async ({ page }) => {

    // Navigate to application
    await page.goto('/');

    // Verify page title
    await expect(page).toHaveTitle(/Swag Labs/);

    // Verify login fields
    await expect(
      page.getByPlaceholder('Username')
    ).toBeVisible();

    await expect(
      page.getByPlaceholder('Password')
    ).toBeVisible();

    // Verify login button
    await expect(
      page.getByRole('button', { name: 'Login' })
    ).toBeVisible();

  });

});
