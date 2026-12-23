import { getEnvironmentConfig } from '../../config/environment';

export class UserLoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: /log\s*in/i })
      .or(page.locator('button[type="submit"]'));
    this.passwordVisibilityButton = page.locator(
      '[aria-label*="password" i], [title*="password" i], [data-testid*="password" i], #password ~ button'
    ).first();
  }

  async goto() {
    await this.page.goto(`${getEnvironmentConfig().emoscapeUrl}/c/home`);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async togglePasswordVisibility() {
    await this.passwordVisibilityButton.click();
  }
}
