import { getEnvironmentConfig } from '../config/environment';

export class RolesPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.rolesAcrossLevelsHeading = page.locator('h2');
    this.searchInput = page.getByPlaceholder('Search by keyword');
    this.addRoleButtons = page.locator('button.btn-addRole');
    this.addRoleHeading = page.locator('h1');
    this.roleNameInput = page.locator('#roleName');
    this.permissionCheckboxes = page.locator('input[type="checkbox"]:enabled');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true }).first();
    this.successMessage = page.getByText(
      'Role created. You can now assign users and click Save.'
    );
  }

  async goto() {
    await this.page.goto(`${getEnvironmentConfig().emoscapeUrl}/c/roles`);
  }

  async openAddRole() {
    await this.addRoleButtons.first().click();
  }

  async addRole(roleName) {
    await this.roleNameInput.fill(roleName);

    const checkboxCount = await this.permissionCheckboxes.count();
    if (checkboxCount > 0) {
      const roleHash = [...roleName].reduce((sum, character) =>
        sum + character.charCodeAt(0), 0
      );
      for (let attempt = 0; attempt < 8; attempt++) {
        const targetCount = Math.min(
          checkboxCount - 1,
          3 + ((roleHash + attempt) % 5)
        );
        const targetIndexes = new Set();
        for (let offset = 0; targetIndexes.size < targetCount; offset++) {
          targetIndexes.add((roleHash + attempt * 31 + offset * 17) % checkboxCount);
        }

        await this.permissionCheckboxes.evaluateAll((checkboxes, targetIndexes) => {
          checkboxes.forEach((checkbox, index) => {
            const shouldBeChecked = targetIndexes.includes(index);
            if (checkbox.checked !== shouldBeChecked) checkbox.click();
          });
        }, [...targetIndexes]);

        if (await this.saveButton.isEnabled()) break;
      }
    }

    await this.saveButton.click();
  }
}
