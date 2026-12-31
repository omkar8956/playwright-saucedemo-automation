
const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { users } = require('../test-data/userCredentials');

const test = base.extend({

  // Standard authenticated user
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );

    await page.waitForURL(/inventory.html/);
    await use(page);
  },

  // Standard user
  standardUserPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );

    await page.waitForURL(/inventory.html/);
    await use(page);
  },

  // Locked-out user
  lockedUserPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.lockedUser.username,
      users.lockedUser.password
    );

    await use(page);
  },

  // Problem user
  problemUserPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.problemUser.username,
      users.problemUser.password
    );

    await page.waitForURL(/inventory.html/);
    await use(page);
  }

});

module.exports = {
  test,
  expect
};
