import { test, expect } from '@playwright/test';
import { getRequiredEnv } from '../../config/environment';
import { UserLoginPage } from '../../pages/user/UserLoginPage';

const testData = require('../../test-data/user/user-login.json');

test.describe('User Login', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new UserLoginPage(page);
    await loginPage.goto();
  });

  test('logs in successfully with valid credentials and redirects to dashboard', async ({ page }) => {
    const loginPage = new UserLoginPage(page);

    await loginPage.login(
      getRequiredEnv('EMOSCAPE_USERNAME'),
      getRequiredEnv('EMOSCAPE_PASSWORD')
    );

    await expect(page).toHaveURL(/\/c\/home$/);
  });

  test('shows Username is required when username is blank', async ({ page }) => {
    const loginPage = new UserLoginPage(page);

    await loginPage.enterPassword(getRequiredEnv('EMOSCAPE_PASSWORD'));
    await loginPage.clickLogin();

    await expect(page.getByText(testData.messages.usernameRequired, { exact: true })).toBeVisible();
  });

  test('shows Password is required when password is blank', async ({ page }) => {
    const loginPage = new UserLoginPage(page);

    await loginPage.enterUsername(getRequiredEnv('EMOSCAPE_USERNAME'));
    await loginPage.clickLogin();

    await expect(
      page.getByText(testData.messages.passwordRequired, { exact: false })
    ).toBeVisible();
  });

  test('shows invalid credentials message for incorrect username and password', async ({ page }) => {
    const loginPage = new UserLoginPage(page);

    await loginPage.login(
      getRequiredEnv('EMOSCAPE_USERNAME'),
      testData.invalidPassword
    );

    await expect(
      page.getByText(testData.messages.applicationInvalidCredentials, { exact: true })
    ).toBeVisible();
  });

  test('validates username customer format', async ({ page }) => {
    const loginPage = new UserLoginPage(page);

    await loginPage.enterUsername(testData.invalidUsername);
    await loginPage.enterPassword(getRequiredEnv('EMOSCAPE_PASSWORD'));
    await loginPage.clickLogin();

    await expect(page).not.toHaveURL(/\/c\/home$/);
  });

  test('masks password and allows visibility to be toggled', async ({ page }) => {
    const loginPage = new UserLoginPage(page);

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await loginPage.enterPassword(getRequiredEnv('EMOSCAPE_PASSWORD'));

    if (await loginPage.passwordVisibilityButton.count()) {
      await loginPage.togglePasswordVisibility();
      await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
    } else {
      test.info().annotations.push({
        type: 'warning',
        description: 'Password visibility control was not found using the configured selectors.',
      });
    }
  });

  test('trims leading and trailing spaces from login inputs', async ({ page }) => {
    const loginPage = new UserLoginPage(page);
    const username = getRequiredEnv('EMOSCAPE_USERNAME');
    const password = getRequiredEnv('EMOSCAPE_PASSWORD');

    await loginPage.login(`  ${username}  `, `  ${password}  `);

    await expect(loginPage.usernameInput).toHaveValue(username);
  });

  test('shows generic server error message when login cannot be processed', async ({ page }) => {
    const loginPage = new UserLoginPage(page);

    await page.route('**/*', async (route) => {
      const request = route.request();
      if (request.method() === 'POST') {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ message: 'Internal server error' }),
        });
        return;
      }
      await route.continue();
    });

    await loginPage.login(
      getRequiredEnv('EMOSCAPE_USERNAME'),
      getRequiredEnv('EMOSCAPE_PASSWORD')
    );

    await expect(
      page.getByText(testData.messages.applicationServerError, { exact: true })
    ).toBeVisible();
  });
});
