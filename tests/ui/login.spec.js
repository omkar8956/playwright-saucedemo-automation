
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { loginTestData } = require('../../test-data/loginData');

test.describe('@regression SauceDemo - Data Driven Login Tests', () => {

  for (const data of loginTestData) {

    test(`@regression TC_LOGIN_DATA - ${data.testName}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.navigate();
      await loginPage.login(data.username, data.password);

      if (data.expectedResult === 'success') {
        await expect(page).toHaveURL(/inventory.html/);
      }

      if (data.expectedResult === 'failure') {
        await expect(loginPage.errorMessage)
          .toContainText('Username and password do not match');
      }

      if (data.expectedResult === 'locked') {
        await expect(loginPage.errorMessage)
          .toContainText('Sorry, this user has been locked out');
      }
    });

  }

});
