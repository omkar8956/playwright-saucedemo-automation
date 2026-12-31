
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ApiHelper } = require('../../api/apiHelper');
const { users } = require('../../test-data/userCredentials');

test.describe('API and UI Integration Tests @integration', () => {

  test('Validate API response and then verify SauceDemo UI login', async ({ request, page }) => {

    // Step 1: API validation
    const apiHelper = new ApiHelper(request);

    const response = await apiHelper.getPost(1);

    expect(response.status()).toBe(200);

    const postData = await response.json();

    expect(postData.id).toBe(1);
    expect(postData.userId).toBe(1);
    expect(postData.title).toBeTruthy();

    // Step 2: UI validation
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.standardUser.username,
      users.standardUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);

    // Step 3: Verify inventory page
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

});
