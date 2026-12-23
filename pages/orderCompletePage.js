export class OrderCompletePage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('.title');
    this.successMessage = page.locator('.complete-header');
  }
}
