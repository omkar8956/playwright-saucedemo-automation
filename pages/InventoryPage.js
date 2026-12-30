class InventoryPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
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
}

module.exports = { InventoryPage };