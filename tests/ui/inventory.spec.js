
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { users } = require('../../test-data/userCredentials');

test.describe('@regression SauceDemo - Inventory Testing', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );
  });

  test('TC_INV_001 - Verify inventory products are displayed', async () => {
    await expect(inventoryPage.productItems).toHaveCount(6);
  });

  test('TC_INV_002 - Sort products by name ascending', async () => {
    await inventoryPage.sortProducts('az');

    const names = await inventoryPage.getProductNames();
    expect(names).toEqual([...names].sort());
  });

  test('TC_INV_003 - Sort products by name descending', async () => {
    await inventoryPage.sortProducts('za');

    const names = await inventoryPage.getProductNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('TC_INV_004 - Sort products by price low to high', async () => {
    await inventoryPage.sortProducts('lohi');

    const prices = await inventoryPage.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('TC_INV_005 - Sort products by price high to low', async () => {
    await inventoryPage.sortProducts('hilo');

    const prices = await inventoryPage.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});
