
const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const test = base.extend({

  // Standard authenticated user
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await page.waitForURL(/inventory.html/);

    await use(page);
  },

  // Standard user
  standardUserPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await page.waitForURL(/inventory.html/);

    await use(page);
  },

  // Locked-out user
  lockedUserPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('locked_out_user', 'secret_sauce');

    await use(page);
  },

  // Problem user
  problemUserPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('problem_user', 'secret_sauce');
    await page.waitForURL(/inventory.html/);

    await use(page);
  }

});

module.exports = {
  test,
  expect
};
