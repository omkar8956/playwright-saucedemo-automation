# Issue and Root Cause Analysis (RCA)
## Product Details Test: Strict Mode Violation

### 1. Issue Summary

**Module:** Product Details  
**Test Case:** `TC_PRODUCT_002 - Add product to cart from details page`  
**Browsers affected:** Chromium and WebKit  
**Issue type:** Automation locator issue  
**Status:** Resolved

During execution of the product details test, Playwright failed when clicking the Add to Cart button. The test failed in both Chromium and WebKit with a strict mode violation.

### 2. Error Observed

```text
Error: locator.click: Error: strict mode violation:
locator('[data-test^="add-to-cart"]') resolved to 6 elements
```

The locator matched all six Add to Cart buttons displayed on the inventory page. Playwright strict mode requires a locator used for a single-element action, such as `click()`, to resolve to exactly one element.

### 3. Root Cause

The issue was caused by an incorrect locator scope in the `ProductDetailsPage.js` Page Object Model class.

The original locator was:

```javascript
this.addToCartButton = page.locator(
  '[data-test^="add-to-cart"]'
);
```

This selector searched the entire page and matched all six product buttons on the inventory page.

The test was intended to interact with the Add to Cart button inside the product details section, but the locator was not restricted to that section.

**Learning:** A locator can be syntactically valid and still be too broad. It should identify the intended element uniquely within the correct page section.

### 4. Corrective Action

Updated the locator to scope it to the product details container:

```javascript
this.addToCartButton = page.locator(
  '.inventory_details button[data-test^="add-to-cart"]'
);
```

For consistency, the Remove button locator was also scoped:

```javascript
this.removeButton = page.locator(
  '.inventory_details button[data-test^="remove"]'
);
```

### 5. Corrected Page Object Model Code

The relevant section in `pages/ProductDetailsPage.js` is now:

```javascript
class ProductDetailsPage {
  constructor(page) {
    this.page = page;

    this.productName = page.locator('.inventory_details_name');
    this.productDescription = page.locator('.inventory_details_desc');
    this.productPrice = page.locator('.inventory_details_price');

    this.addToCartButton = page.locator(
      '.inventory_details button[data-test^="add-to-cart"]'
    );

    this.removeButton = page.locator(
      '.inventory_details button[data-test^="remove"]'
    );

    this.backButton = page.locator('[data-test="back-to-products"]');
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async goBackToInventory() {
    await this.backButton.click();
  }
}

module.exports = { ProductDetailsPage };
```

### 6. Validation and Retesting

Executed the product details test file again:

```powershell
npx.cmd playwright test tests/ui/productDetails.spec.js
```

**Result:** Passed.

The product details tests passed in both configured browsers:

- Chromium
- WebKit

The Add to Cart action from the product details page worked successfully after the locator was scoped correctly.

### 7. Preventive Actions

To avoid similar issues in future automation:

1. Scope locators to the relevant page section or component.
2. Prefer unique, stable attributes such as `data-test` where possible.
3. Check locator uniqueness when an action is expected to target one element.
4. Use Playwright's strict mode as a useful signal when a locator matches multiple elements.
5. Re-run the affected test in all configured browsers after changing a locator.

For additional debugging, the locator count can be checked with:

```javascript
console.log(await this.addToCartButton.count());
```

For this product details locator, the expected count is `1` when the product details page is open.

### 8. Key Learning

This was an automation implementation mistake: the locator was written too broadly and was not scoped to the intended component. The issue was identified from the Playwright strict mode error, corrected in the Page Object Model, and verified by rerunning the test in Chromium and WebKit.

**Takeaway:** Good automation is not only about writing selectors that find elements. It is about writing selectors that find the correct element in the correct context.
