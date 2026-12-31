
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductDetailsPage } = require('../../pages/ProductDetailsPage');
const { users } = require('../../test-data/userCredentials');

test.describe('@regression SauceDemo - Product Details Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('TC_PRODUCT_001 - Open product details', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();

    const productDetails = new ProductDetailsPage(page);

    await expect(productDetails.productName).toBeVisible();
    await expect(productDetails.productDescription).toBeVisible();
    await expect(productDetails.productPrice).toBeVisible();
  });

  test('TC_PRODUCT_002 - Add product to cart from details page', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();

    const productDetails = new ProductDetailsPage(page);

    await productDetails.addToCart();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect(productDetails.removeButton).toBeVisible();
  });

  test('TC_PRODUCT_003 - Navigate back to inventory', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();

    const productDetails = new ProductDetailsPage(page);

    await productDetails.goBackToInventory();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('TC_PRODUCT_004 - Verify product details information', async ({ page }) => {
    await page.locator('.inventory_item_name').first().click();

    const productDetails = new ProductDetailsPage(page);

    await expect(productDetails.productName).toHaveText('Sauce Labs Backpack');
    await expect(productDetails.productPrice).toHaveText('$29.99');
    await expect(productDetails.productDescription).not.toBeEmpty();
  });

});
