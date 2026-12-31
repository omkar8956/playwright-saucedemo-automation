
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const { users } = require('../../test-data/userCredentials');

test.describe('@regression SauceDemo - Checkout Tests', () => {

  let loginPage;
  let inventoryPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );

    await inventoryPage.addFirstProductToCart();
    await inventoryPage.openCart();

    await checkoutPage.startCheckout();
  });

  test('TC_CHECKOUT_001 - Verify checkout information page', async ({ page }) => {
    await expect(page).toHaveURL(/checkout-step-one.html/);
    await expect(checkoutPage.firstNameInput).toBeVisible();
    await expect(checkoutPage.lastNameInput).toBeVisible();
    await expect(checkoutPage.postalCodeInput).toBeVisible();
  });

  test('TC_CHECKOUT_002 - Validate required customer information', async () => {
    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');
  });

  test('TC_CHECKOUT_003 - Complete successful checkout', async ({ page }) => {
    await checkoutPage.enterCustomerDetails(
      'Omkar',
      'Panditrao',
      '411001'
    );

    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await checkoutPage.finishCheckout();

    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');
  });

});
