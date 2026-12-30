const { test, expect } = require('../../fixtures/testFixtures');

test.describe('@sanity SauceDemo - User Role Fixtures', () => {
  test('TC_ROLE_001 - Standard user can access inventory', async ({ standardUserPage }) => {
    await expect(standardUserPage).toHaveURL(/inventory.html/);

    await expect(
      standardUserPage.locator('.title')
    ).toHaveText('Products');
  });

  test('TC_ROLE_002 - Locked user cannot log in', async ({ lockedUserPage }) => {
    await expect(lockedUserPage.locator('[data-test="error"]'))
      .toContainText('Sorry, this user has been locked out');
  });

  test('TC_ROLE_003 - Problem user can access inventory', async ({ problemUserPage }) => {
    await expect(problemUserPage).toHaveURL(/inventory.html/);

    await expect(
      problemUserPage.locator('.title')
    ).toHaveText('Products');
  });

});