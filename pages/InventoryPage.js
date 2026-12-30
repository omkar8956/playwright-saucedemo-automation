class InventoryPage {
  constructor(page) {
    this.page = page;

    // Cart locators
    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');

    // Inventory locators
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');

    // Sorting locator
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async addFirstProductToCart() {
    await this.addToCartButton.first().click();
  }

  async getCartCount() {
    return this.cartBadge.textContent();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();

    return prices.map(price =>
      Number(price.replace('$', '').trim())
    );
  }
}

module.exports = { InventoryPage };