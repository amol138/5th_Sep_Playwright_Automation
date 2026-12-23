export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('.title');
    this.addBackpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
  }

  async addBackpackToCart() {
    await this.addBackpackButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getItemNames() {
    return this.itemNames.allTextContents();
  }

  async getItemPrices() {
    const prices = await this.itemPrices.allTextContents();
    return prices.map((price) => Number(price.replace('$', '')));
  }
}
