import { test as base, expect } from '@playwright/test';
import { getRequiredEnv } from '../config/environment';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { OrderCompletePage } from '../pages/orderCompletePage';

export const test = base.extend({
  authenticatedSauceDemoPages: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      getRequiredEnv('SAUCE_DEMO_USERNAME'),
      getRequiredEnv('SAUCE_DEMO_PASSWORD')
    );

    await use({
      loginPage,
      inventoryPage: new InventoryPage(page),
      cartPage: new CartPage(page),
      checkoutPage: new CheckoutPage(page),
      orderCompletePage: new OrderCompletePage(page),
    });
  },
});

export { expect };
