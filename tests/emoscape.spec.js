import { test, expect } from '../fixtures/emoscape.fixture';
import { getRequiredEnv } from '../config/environment';
import { EmoscapePage } from '../pages/UM_LoginPage';

test('user can log in to Emoscape', async ({ page }) => {
  const username = getRequiredEnv('EMOSCAPE_USERNAME');
  const password = getRequiredEnv('EMOSCAPE_PASSWORD');

  const emoscapePage = new EmoscapePage(page);

  await emoscapePage.goto();

  await expect(page).toHaveURL(/\/login$/);
  await emoscapePage.login(username, password);

  await expect(page).not.toHaveURL(/\/login$/);
});
