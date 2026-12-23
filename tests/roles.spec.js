import { test, expect } from '../fixtures/emoscape.fixture';
import { randomUUID } from 'node:crypto';

const rolesData = require('../test-data/roles.json');

test('user can open the Roles module', async ({ page, rolesPage }) => {
  await expect(page).toHaveURL(/\/c\/roles$/);
  await expect(rolesPage.heading).toHaveText('Manage Roles');
  await expect(rolesPage.rolesAcrossLevelsHeading).toHaveText('Roles Across the Levels');
  await expect(rolesPage.searchInput).toBeVisible();
  await expect(rolesPage.addRoleButtons.first()).toBeVisible();
});

test('user can enter a role search keyword', async ({ rolesPage }) => {
  await rolesPage.searchInput.fill('dgdg');

  await expect(rolesPage.searchInput).toHaveValue('dgdg');
});

test('user can open the Add Role page', async ({ page, rolesPage }) => {
  await rolesPage.openAddRole();

  await expect(page).toHaveURL(/\/c\/roles\/add$/);
  await expect(rolesPage.addRoleHeading).toContainText('Add new Role');
  await expect(rolesPage.roleNameInput).toBeVisible();
});

test('user can add a role successfully', async ({ rolesPage }) => {
  const roleName = `${rolesData.roleNamePrefix} ${randomUUID()}`;

  await rolesPage.openAddRole();
  await rolesPage.addRole(roleName);

  await expect(rolesPage.successMessage).toBeVisible();
});
