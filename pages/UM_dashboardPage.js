export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.welcomeMessage = page.getByText('Welcome Shweta');
    this.quickActions = page.getByText('Quick Actions');
    this.rolesLink = page.locator('a[href="/c/roles"]');
  }

  async openRoles() {
    await this.rolesLink.click();
  }
}
