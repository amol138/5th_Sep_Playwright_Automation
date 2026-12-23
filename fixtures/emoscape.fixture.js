import { test as base, expect } from '@playwright/test';
import { getRequiredEnv } from '../config/environment';
import { EmoscapePage } from '../pages/UM_LoginPage';
import { DashboardPage } from '../pages/UM_dashboardPage';
import { RolesPage } from '../pages/UM_rolesPage';

export const test = base.extend({
  authenticatedEmoscapePage: async ({ page }, use) => {
    const emoscapePage = new EmoscapePage(page);

    await emoscapePage.goto();
    await emoscapePage.login(
      getRequiredEnv('EMOSCAPE_USERNAME'),
      getRequiredEnv('EMOSCAPE_PASSWORD')
    );
    await expect(page).toHaveURL(/\/c\/home$/);

    await use(emoscapePage);
  },

  dashboardPage: async ({ page, authenticatedEmoscapePage }, use) => {
    await use(new DashboardPage(page));
  },

  rolesPage: async ({ page, authenticatedEmoscapePage }, use) => {
    const rolesPage = new RolesPage(page);
    await rolesPage.goto();
    await use(rolesPage);
  },
});

export { expect };
