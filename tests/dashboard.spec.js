import { test, expect } from '../fixtures/emoscape.fixture';

test('user can view the Emoscape dashboard', async ({
  page,
  dashboardPage,
  authenticatedEmoscapePage,
}) => {

  await expect(page).toHaveURL(/\/c\/home$/);
  await expect(authenticatedEmoscapePage.loginSuccessMessage).toBeVisible();
  await expect(dashboardPage.heading).toBeVisible();
  await expect(dashboardPage.welcomeMessage).toBeVisible();
  await expect(dashboardPage.quickActions).toBeVisible();
});
