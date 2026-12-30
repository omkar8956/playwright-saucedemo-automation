const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductDetailsPage } = require('../../pages/ProductDetailsPage');

test.describe('@regression SauceDemo - Product Details Testing', () => {  let productDetailsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    productDetailsPage = new ProductDetailsPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    await page.locator('.inventory_item_name').first().click();

    await expect(page).toHaveURL(/inventory-item.html/);
    await expect(productDetailsPage.productName).toBeVisible();
  });

  test('TC_PROD_001 - Verify product details page', async ({ page }) => {
    await expect(page).toHaveURL(/inventory-item.html/);
    await expect(productDetailsPage.productName).toBeVisible();
    await expect(productDetailsPage.productDescription).toBeVisible();
    await expect(productDetailsPage.productPrice).toBeVisible();
  });

  test('TC_PROD_002 - Verify product name', async () => {
    await expect(productDetailsPage.productName)
      .toHaveText('Sauce Labs Backpack');
  });

  test('TC_PROD_003 - Verify product price', async () => {
    await expect(productDetailsPage.productPrice)
      .toHaveText('$29.99');
  });

  test('TC_PROD_004 - Add product to cart', async () => {
    await productDetailsPage.addToCart();

    await expect(productDetailsPage.removeButton).toBeVisible();
  });

  test('TC_PROD_005 - Navigate back to inventory', async ({ page }) => {
    await productDetailsPage.goBackToInventory();

    await expect(page).toHaveURL(/inventory.html/);
  });
});