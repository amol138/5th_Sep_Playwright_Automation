
import { test, expect } from '@playwright/test';
import { getRequiredEnv } from '../config/environment';
import { LoginPage } from '../pages/loginPage';

test('user can log in with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    getRequiredEnv('SAUCE_DEMO_USERNAME'),
    getRequiredEnv('SAUCE_DEMO_PASSWORD')
  );

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();
  console.log('Login successful: User is on the inventory page.');
});
