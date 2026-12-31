
const { test, expect } = require('../../fixtures/testFixtures');

test.describe('@regression SauceDemo - Problem User Testing', () => {

  test('TC_PROBLEM_001 - Verify problem user can log in', async ({ problemUserPage }) => {
    await expect(problemUserPage).toHaveURL(/inventory.html/);
    await expect(problemUserPage.locator('.title')).toHaveText('Products');
  });

  test('TC_PROBLEM_002 - Verify inventory products are displayed', async ({ problemUserPage }) => {
    await expect(problemUserPage.locator('.inventory_item')).toHaveCount(6);
  });

  test('TC_PROBLEM_003 - Verify product sorting by name', async ({ problemUserPage }) => {
    const sortDropdown = problemUserPage.locator(
      '[data-test="product-sort-container"]'
    );

    await sortDropdown.selectOption('az');

    const names = await problemUserPage
      .locator('.inventory_item_name')
      .allTextContents();

    expect(names).toEqual([...names].sort());
  });

  test('TC_PROBLEM_004 - Verify problem user price sorting behaviour', async ({ problemUserPage }) => {
    const sortDropdown = problemUserPage.locator(
      '[data-test="product-sort-container"]'
    );

    await sortDropdown.selectOption('lohi');

    const prices = await problemUserPage
      .locator('.inventory_item_price')
      .allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', '').trim())
    );

    const isAscending = numericPrices.every(
      (price, index) =>
        index === 0 || numericPrices[index - 1] <= price
    );

    expect(isAscending).toBe(false);
  });

  test('TC_PROBLEM_005 - Verify add to cart functionality', async ({ problemUserPage }) => {
    await problemUserPage
      .locator('[data-test^="add-to-cart"]')
      .first()
      .click();

    await expect(
      problemUserPage.locator('.shopping_cart_badge')
    ).toHaveText('1');
  });

});
