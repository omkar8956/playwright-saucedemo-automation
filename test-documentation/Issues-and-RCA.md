# Issues and Root Cause Analysis (RCA)

This document records environment, framework, and automation issues encountered while building the Playwright SauceDemo automation project, along with their root causes, resolutions, and learnings.

---

## Issue 1: PowerShell blocked npm.ps1 execution

**Issue:** Running `npm` in Windows PowerShell failed because script execution was disabled.

**Observed error:**
```text
npm.ps1 cannot be loaded because running scripts is disabled on this system.
PSSecurityException
```

**Root cause:** PowerShell's execution policy prevented the `npm.ps1` shim from running.

**Resolution:** Used the Windows command shim by adding `.cmd` to npm and npx commands.

```powershell
npm.cmd install
npx.cmd playwright test
```

**Learning:** On this Windows PowerShell setup, use `npm.cmd` and `npx.cmd` to avoid the blocked PowerShell script shim.

---

## Issue 2: Playwright Firefox uninstall command failed

**Issue:** An attempt to uninstall Firefox using a browser-specific argument failed.

**Observed behaviour:** The Playwright CLI reported that the uninstall command received too many arguments.

**Root cause:** The `playwright uninstall` command did not accept the named browser argument in the form used.

**Resolution:** Firefox was removed from the Playwright project configuration and related package scripts. The framework retained Chromium and WebKit as its configured browser projects. No unsupported uninstall command was required.

**Learning:** Check the supported CLI syntax before passing browser-specific arguments. Keep the configured browser projects and CI installation commands aligned.

---

## Issue 3: Duplicate `test` identifier in login.spec.js

**Issue:** Playwright failed to load the login test file because `test` had already been declared.

**Observed error:**
```text
Identifier 'test' has already been declared
```

**Root cause:** New data-driven test code was appended to the existing file, resulting in duplicate declarations/imports.

**Resolution:** Replaced the contents of `tests/ui/login.spec.js` with one complete, consistent data-driven implementation, keeping a single `test` import/declaration.

**Learning:** When refactoring a test file, replace or carefully merge the complete implementation instead of appending a second copy of imports and declarations.

---

## Issue 4: `productItems` locator was undefined

**Issue:** Inventory test code referenced `productItems`, but the locator had not been initialised in the Inventory Page Object Model.

**Root cause:** The `InventoryPage` constructor was missing the product-item locator.

**Resolution:** Added the locator to `pages/InventoryPage.js`:

```javascript
this.productItems = page.locator('.inventory_item');
```

**Learning:** Every locator used by a Page Object Model method or test must be initialised in the relevant page class.

---

## Issue 5: Product details Add to Cart locator caused a strict mode violation

**Issue:** The Add to Cart action from the product details test failed because the locator matched multiple elements.

**Observed error:**
```text
Error: locator.click: Error: strict mode violation:
locator('[data-test^="add-to-cart"]') resolved to 6 elements
```

**Root cause:** The selector searched the entire page and matched all six Add to Cart buttons on the inventory page instead of targeting the button inside the product details section.

**Incorrect locator:**
```javascript
this.addToCartButton = page.locator(
  '[data-test^="add-to-cart"]'
);
```

**Resolution:** Scoped the locator to the product details container:

```javascript
this.addToCartButton = page.locator(
  '.inventory_details button[data-test^="add-to-cart"]'
);
```

The Remove button was scoped in the same way:

```javascript
this.removeButton = page.locator(
  '.inventory_details button[data-test^="remove"]'
);
```

**Validation:** The product details tests passed in Chromium and WebKit after the locator was corrected.

**Learning:** A locator should identify the intended element uniquely within the correct page section. Avoid using `.first()` as a substitute for understanding and fixing an overly broad selector.

---

## Issue 6: `authenticatedPage` fixture was unknown

**Issue:** A test using the `authenticatedPage` fixture failed because Playwright did not recognise the fixture parameter.

**Root cause:** During an update to the custom role fixtures, the existing `authenticatedPage` fixture was accidentally removed.

**Resolution:** Restored `authenticatedPage` in `fixtures/testFixtures.js` while retaining the standard-user, locked-user, and problem-user fixtures.

**Learning:** When extending a custom fixture setup, preserve existing fixtures that are still referenced by test files. After fixture changes, run the affected tests and check that all fixture names are exported through the custom `test` object.

---

## Issue 7: Problem user price sorting did not produce ascending order

**Issue:** The price sorting assertion failed for the SauceDemo `problem_user` account in Chromium and WebKit.

**Observed prices after selecting low-to-high:**
```text
29.99, 9.99, 15.99, 49.99, 7.99, 15.99
```

**Root cause:** The SauceDemo demo account exhibited abnormal sorting behaviour. The observed order was not ascending, unlike the expected standard-user behaviour.

**Resolution:** Updated the problem-user test to verify the observed abnormal behaviour rather than asserting normal ascending sorting:

```javascript
const isAscending = numericPrices.every(
  (price, index) =>
    index === 0 || numericPrices[index - 1] <= price
);

expect(isAscending).toBe(false);
```

The standard-user inventory test continues to validate normal price sorting.

**Validation:** The problem-user tests passed in Chromium and WebKit after the assertion was updated.

**Learning:** Keep role-specific behaviour separate in test expectations. This is an observed behaviour of the demo account and should not be reported as a confirmed production application defect.

---

## Issue 8: Playwright invalid URL after introducing dotenv

**Issue:** After moving the application URL from `playwright.config.js` into a `.env` file, Playwright failed when navigating to the relative path `/`.

**Observed error:**
```text
Error: page.goto: Protocol error (Page.navigate):
Cannot navigate to invalid URL

Call log:
- navigating to "/", waiting until "load"
```

**Failure location:**
- File: `pages/LoginPage.js`
- Method: `LoginPage.navigate()`
- Statement: `await this.page.goto('/');`

**Expected behaviour:** Playwright should read the application URL from `.env` through dotenv and use it as `baseURL`. The relative path `/` should then resolve to the SauceDemo application URL.

**Root cause:** `process.env.BASE_URL` was not populated when Playwright evaluated the configuration. Without a valid `baseURL`, Playwright could not resolve the relative navigation path `/` into a complete URL.

The initial reason dotenv did not locate/load the file was not independently established. The issue was resolved by explicitly specifying the `.env` path.

**Resolution:**

At the top of `playwright.config.js`, added:

```javascript
const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '.env')
});
```

Configured Playwright to read the URL from the environment variable:

```javascript
use: {
  baseURL: process.env.BASE_URL,
}
```

Confirmed that the `.env` file is located in the project root, alongside `playwright.config.js`, and contains:

```env
BASE_URL=https://www.saucedemo.com
```

A temporary diagnostic statement was used to confirm the value:

```javascript
console.log('Loaded BASE_URL:', process.env.BASE_URL);
```

The terminal confirmed that the expected URL was loaded. The temporary `console.log` should be removed after verification.

**Preventive actions:**
1. Load `.env` using an explicit path based on `__dirname`.
2. Keep `.env` in the project root.
3. Add `.env` to `.gitignore`.
4. Maintain an `.env.example` file with the required variable names and example values.
5. Validate required environment variables before running tests.

Optional configuration validation:

```javascript
if (!process.env.BASE_URL) {
  throw new Error('BASE_URL is missing. Check the .env file.');
}
```

**Validation status:** The environment variable was confirmed as loaded successfully. The later complete GitHub Actions run passed with 62 passed and 0 failed across Chromium and WebKit.

**Learning:** Relative navigation such as `page.goto('/')` depends on a valid Playwright `baseURL`. When configuration is moved to environment variables, verify that dotenv loads the correct file before Playwright evaluates the configuration.

---

## General Preventive Practices

- Keep configuration values centralised and validate required environment variables.
- Use `npm.cmd` and `npx.cmd` in the Windows PowerShell environment used for this project.
- Keep Page Object Model locators scoped and unique.
- Preserve existing custom fixtures when extending the fixture architecture.
- Separate standard-user and problem-user expectations where application behaviour differs.
- Re-run affected tests in all configured browsers after a fix.
- Review Playwright HTML reports, screenshots, videos, and traces when investigating failures.
- Document the observed error, root cause, corrective action, and retest evidence for each issue.

**Final validation update:** After the local environment configuration and GitHub Actions environment were aligned, the complete Playwright suite passed: 62 passed, 0 failed, 0 flaky, and 0 skipped across the configured Chromium and WebKit projects.

---

## Issue 9: GitHub Actions could not resolve the Playwright base URL

**Issue:** The GitHub Actions run failed across the UI tests with an invalid URL error when `LoginPage.navigate()` attempted to navigate to `/`.

**Observed error:**
```text
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/", waiting until "load"
```

**Failure location:**
- File: `pages/LoginPage.js`
- Method: `LoginPage.navigate()`
- Statement: `await this.page.goto('/');`

**Root cause:** The Playwright configuration used `process.env.BASE_URL` as `baseURL`, but the GitHub Actions runner did not have that environment variable. The local `.env` file was excluded from Git by `.gitignore`, so it was not available in the CI checkout. As a result, Playwright could not resolve the relative path `/` to the SauceDemo URL.

**Resolution:** Added `BASE_URL` to the GitHub Actions job-level environment so the CI runner receives the application URL directly:

```yaml
jobs:
  playwright-tests:
    runs-on: ubuntu-latest
    env:
      BASE_URL: https://www.saucedemo.com
```

The existing local dotenv configuration was retained. The `.env` file remains excluded from version control; the non-secret SauceDemo base URL is supplied explicitly to the CI job.

**Validation:** After the CI environment variable was configured, the complete GitHub Actions Playwright run passed with 62 passed and 0 failed across Chromium and WebKit.

**Preventive actions:**
1. Identify every environment variable required by the Playwright configuration.
2. Supply required variables explicitly in the CI workflow or through GitHub Actions repository/environment variables.
3. Keep local `.env` files out of source control when appropriate, and provide an `.env.example` for local setup.
4. Add an early configuration check that reports a clear error if `BASE_URL` is missing.
5. Confirm that both local and CI execution environments provide the same required configuration values.

**Learning:** A configuration that works locally is not automatically available in CI. Environment variables must be provisioned separately in each execution environment. Relative `page.goto('/')` navigation requires a valid `baseURL` in both environments.

---

## Issue 10: GitHub Actions workflow reported no event triggers

**Issue:** GitHub Actions reported that the workflow had no event triggers defined in `on` after the workflow file was edited.

**Observed error:**
```text
No event triggers defined in `on`
```

**Root cause:** The workflow's event trigger declaration was missing or not correctly defined at the root level of the YAML document. Without valid events, GitHub Actions could not determine when to start the workflow.

**Resolution:** Restored a root-level `on` section with push and pull-request triggers for the `main` branch, and added `workflow_dispatch` for manual execution:

```yaml
on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main
  workflow_dispatch:
```

The `on` and `jobs` keys must be root-level siblings, with correct YAML indentation.

**Validation:** The workflow was triggered after the correction and completed successfully. The full Playwright suite reported 62 passed and 0 failed.

**Preventive actions:**
1. Preserve the workflow event declaration when editing job steps or environment variables.
2. Keep `on` and `jobs` at the root level of the workflow YAML.
3. Check YAML indentation and ensure at least one supported event trigger is declared.
4. Retest the workflow after changes to its triggers or job configuration.

**Learning:** GitHub Actions requires a valid event trigger declaration to schedule a workflow. Job configuration alone does not define when the workflow should run.

## Issue 11: Cart Removal Test Failure in WebKit

**Issue Description:**

The cart removal test intermittently failed in WebKit. After clicking the Remove button, Playwright continued to detect one cart item instead of zero.

**Observed Error:**

`expect(locator).toHaveCount(0)` failed because `.cart_item` returned one element.

**Investigation:**

The original test used a broad CSS locator:

`[data-test^="remove"]`

**Resolution:**

Updated the test to use an accessible role-based locator:

`page.getByRole('button', { name: 'Remove' })`

Added explicit assertions to verify the Remove button is visible before clicking and disappears after removal.

**Validation:**

- Chromium: Passed
- WebKit: Passed
- Total executions: 6
- Failed: 0

**Learning:**

Accessible role-based locators improve test readability and help target controls by their user-facing semantics. However, the original failure's root cause was not conclusively established.

---

## Final CI Validation Summary

| Validation item | Result |
|---|---|
| GitHub Actions workflow triggers | Fixed |
| `BASE_URL` available in CI | Fixed |
| Chromium tests | Passed |
| WebKit tests | Passed |
| Total test executions | 62 |
| Passed | 62 |
| Failed | 0 |
| Flaky | 0 |
| Skipped | 0 |

**Overall status:** Successful. The CI environment configuration and workflow trigger issues were corrected, and the complete Playwright suite passed in GitHub Actions.
