# Playwright Automation Project
# Issues Identified & Root Cause Analysis Register

**Project:** SauceDemo Playwright Automation Framework  
**Author:** Omkar Panditrao  
**Technology:** Playwright, JavaScript, Node.js  
**Browsers:** Chromium and WebKit

---

## Issue Register

| Issue ID | Issue Description | Category | Status |
|---|---|---|---|
| QA-001 | PowerShell blocked npm.ps1 execution | Environment | Resolved |
| QA-002 | Playwright Firefox uninstall command error | Configuration | Resolved |
| QA-003 | Duplicate test declaration SyntaxError | Coding | Resolved |
| QA-004 | Inventory product locator undefined | POM / Locator | Resolved |
| QA-005 | Strict mode violation in Product Details | Locator Strategy | Resolved |
| QA-006 | Unknown authenticatedPage fixture | Framework / Fixture | Resolved |
| QA-007 | Problem-user price sorting failure | Application Behaviour | Resolved through test update |

---

# Detailed Root Cause Analysis

## QA-001: PowerShell Execution Policy Error

**Error:** Running npm.ps1 was blocked because script execution was disabled.

**Root Cause:** PowerShell execution policy prevented the npm PowerShell script from running.

**Resolution:** Used the Windows command wrappers instead:

- npm.cmd
- npx.cmd

**Preventive Action:** Use `.cmd` commands when running npm and npx through the affected PowerShell environment.

---

## QA-002: Playwright Firefox Uninstall Command Error

**Error:** Too many arguments for the uninstall command.

**Root Cause:** The Playwright CLI version in use did not support the named-browser argument in the uninstall command.

**Resolution:** Removed Firefox from the Playwright configuration and package scripts. Retained Chromium and WebKit.

**Preventive Action:** Check the installed CLI command syntax before using browser-management commands.

---

## QA-003: Duplicate Test Declaration

**Error:** `Identifier 'test' has already been declared.`

**Location:** `tests/ui/login.spec.js`

**Root Cause:** New test code was appended to the existing file, resulting in duplicate declarations of the `test` identifier.

**Resolution:** Replaced the complete file with the corrected data-driven login test implementation.

**Preventive Action:** When replacing a test implementation, review the entire file and avoid duplicate imports or declarations.

---

## QA-004: Inventory Product Locator Undefined

**Error:** `productItems` was undefined during inventory test execution.

**Location:** `pages/InventoryPage.js`

**Root Cause:** The required product-items locator was not initialized in the Page Object constructor.

**Resolution:** Added the locator:

```javascript
this.productItems = page.locator('.inventory_item');
```

**Preventive Action:** Verify that every locator used by test cases is declared and initialized in its corresponding Page Object.

---

## QA-005: Strict Mode Violation in Product Details

**Error:** Strict mode violation because the add-to-cart locator matched multiple elements.

**Location:** `pages/ProductDetailsPage.js`

**Root Cause:** The original selector was too broad:

```javascript
page.locator('[data-test^="add-to-cart"]');
```

It matched six add-to-cart buttons on the inventory page rather than uniquely identifying the product details button.

**Resolution:** Scoped the locator to the product details section:

```javascript
this.addToCartButton = page.locator(
  '.inventory_details button[data-test^="add-to-cart"]'
);
```

**Preventive Action:** Prefer specific, unique and appropriately scoped locators. Avoid using `.first()` merely to suppress strict mode errors.

---

## QA-006: Unknown authenticatedPage Fixture

**Error:** `Test has unknown parameter "authenticatedPage".`

**Location:** `fixtures/testFixtures.js`

**Root Cause:** While introducing role-based fixtures, the existing authenticatedPage fixture was accidentally removed.

However, `tests/ui/fixture.spec.js` continued requesting that fixture.

**Resolution:** Restored the authenticatedPage fixture while retaining:

- standardUserPage
- lockedUserPage
- problemUserPage

**Preventive Action:** Review dependencies before modifying shared fixture files. Run existing fixture-dependent tests after framework changes.

---

## QA-007: Problem User Price Sorting Failure

**Test Case:** TC_PROBLEM_004

**Browsers:** Chromium and WebKit

**Scenario:** Sort products by price from low to high.

**Expected Result:**

$7.99 → $9.99 → $15.99 → $15.99 → $29.99 → $49.99

**Actual Result:**

$29.99 → $9.99 → $15.99 → $49.99 → $7.99 → $15.99

**Root Cause:** The SauceDemo problem_user account exhibited abnormal price sorting behaviour.

The automation assertion correctly detected that the displayed product prices were not in ascending order.

**Resolution:** Updated the problem-user test to validate the intentionally abnormal sorting behaviour.

Normal ascending-price validation remains part of the standard-user regression coverage.

**Final Validation:** Problem-user test suite passed with 10 executions across Chromium and WebKit after the test update.

**Preventive Action:** Keep intentional problem-user behaviour separate from standard-user functional acceptance tests.

---

# Overall Project Learning

The issues encountered during this project helped strengthen the following QA automation skills:

1. Troubleshooting environment and execution-policy problems.
2. Understanding Playwright CLI compatibility.
3. Debugging JavaScript syntax errors.
4. Maintaining Page Object Model locators.
5. Handling Playwright strict mode.
6. Managing reusable custom fixtures.
7. Investigating application behaviour and validating negative scenarios.
8. Executing cross-browser regression tests.

---

# Final Project Status

The latest previously confirmed complete execution contained 62 successful test executions across Chromium and WebKit.

All seven issues documented above were resolved or addressed through test updates.

**Documentation Owner:** Omkar Panditrao  
**Project:** SauceDemo Playwright Automation Framework