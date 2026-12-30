const { test, expect } = require('../../fixtures/testFixtures');

test.describe('@sanity Custom Fixture Testing', () => {
  test('TC_FIXTURE_001 - Verify authenticated user access', async ({ authenticatedPage }) => {

    await expect(authenticatedPage).toHaveURL(/inventory.html/);

    await expect(
      authenticatedPage.locator('.title')
    ).toHaveText('Products');

  });

  test('TC_FIXTURE_002 - Verify inventory is accessible', async ({ authenticatedPage }) => {

    await expect(
      authenticatedPage.locator('.inventory_item')
    ).toHaveCount(6);

  });

});