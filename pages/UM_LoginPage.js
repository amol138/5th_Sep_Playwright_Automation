import { getEnvironmentConfig } from '../config/environment';

export class EmoscapePage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
    this.loginSuccessMessage = page.getByText('Login successful!');
  }

  async goto() {
    await this.page.goto(`${getEnvironmentConfig().emoscapeUrl}/c/home`);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
