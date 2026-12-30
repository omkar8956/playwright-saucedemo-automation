class ProductDetailsPage {
  constructor(page) {
    this.page = page;

    this.productName = page.locator('.inventory_details_name');
    this.productDescription = page.locator('.inventory_details_desc');
    this.productPrice = page.locator('.inventory_details_price');

    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.removeButton = page.locator('[data-test^="remove"]');
    this.backButton = page.locator('[data-test="back-to-products"]');
  }

  async getProductName() {
    return this.productName.textContent();
  }

  async getProductDescription() {
    return this.productDescription.textContent();
  }

  async getProductPrice() {
    return this.productPrice.textContent();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async goBackToInventory() {
    await this.backButton.click();
  }
}

module.exports = { ProductDetailsPage };