
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { users } = require('../../test-data/userCredentials');

test.describe('@regression SauceDemo - Shopping Cart Tests', () => {

  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('TC_CART_001 - Add product to cart', async () => {
    await inventoryPage.addFirstProductToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC_CART_002 - Open cart and verify product', async ({ page }) => {
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });

  test('TC_CART_003 - Remove product from cart', async ({ page }) => {
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.openCart();

    const cartItem = page.locator('.cart_item');
    const removeButton = page.getByRole('button', { name: 'Remove' });

    await expect(cartItem).toHaveCount(1);
    await expect(removeButton).toBeVisible();

    await removeButton.click();

    await expect(removeButton).toHaveCount(0);
    await expect(cartItem).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

});
