export class CartPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('.title');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
