import { test, expect } from '../fixtures/sauceDemo.fixture';

const testData = require('../test-data/sauceDemo.json');

test('user can complete an order on Sauce Demo', async ({
  page,
  authenticatedSauceDemoPages,
}) => {
  const {
    inventoryPage,
    cartPage,
    checkoutPage,
    orderCompletePage,
  } = authenticatedSauceDemoPages;

  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(inventoryPage.heading).toHaveText('Products');

  await inventoryPage.addBackpackToCart();
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.openCart();
  await expect(page).toHaveURL(/cart\.html$/);
  await expect(cartPage.heading).toHaveText('Your Cart');

  await cartPage.checkout();
  await expect(page).toHaveURL(/checkout-step-one\.html$/);
  await expect(checkoutPage.heading).toHaveText('Checkout: Your Information');

  await checkoutPage.fillCustomerDetails(
    testData.customer.firstName,
    testData.customer.lastName,
    testData.customer.postalCode
  );
  await checkoutPage.continueCheckout();
  await expect(page).toHaveURL(/checkout-step-two\.html$/);
  await expect(checkoutPage.heading).toHaveText('Checkout: Overview');

  await checkoutPage.finishCheckout();
  await expect(page).toHaveURL(/checkout-complete\.html$/);
  await expect(orderCompletePage.heading).toHaveText('Checkout: Complete!');
  await expect(orderCompletePage.successMessage).toHaveText('Thank you for your order!');
});

test.describe('inventory sorting', () => {
  test('sorts inventory items by name from A to Z', async ({
    authenticatedSauceDemoPages,
  }) => {
    const { inventoryPage } = authenticatedSauceDemoPages;
    const initialNames = await inventoryPage.getItemNames();
    const ascendingNames = [...initialNames].sort((a, b) => a.localeCompare(b, 'en'));

    await inventoryPage.sortBy('za');
    await expect(inventoryPage.sortDropdown).toHaveValue('za');
    await expect(inventoryPage.itemNames).toHaveText(
      [...initialNames].sort((a, b) => b.localeCompare(a, 'en'))
    );

    await inventoryPage.sortBy('az');
    await expect(inventoryPage.sortDropdown).toHaveValue('az');

    await expect(inventoryPage.itemNames).toHaveText(ascendingNames);
  });

  test('sorts inventory items by name from Z to A', async ({
    authenticatedSauceDemoPages,
  }) => {
    const { inventoryPage } = authenticatedSauceDemoPages;
    const initialNames = await inventoryPage.getItemNames();

    await inventoryPage.sortBy('az');
    await expect(inventoryPage.sortDropdown).toHaveValue('az');
    await inventoryPage.sortBy('za');
    await expect(inventoryPage.sortDropdown).toHaveValue('za');

    await expect(inventoryPage.itemNames).toHaveText(
      [...initialNames].sort((a, b) => b.localeCompare(a, 'en'))
    );
  });

  test('sorts inventory items by price from low to high', async ({
    authenticatedSauceDemoPages,
  }) => {
    const { inventoryPage } = authenticatedSauceDemoPages;
    const prices = await inventoryPage.getItemPrices();

    await inventoryPage.sortBy('lohi');

    await expect(inventoryPage.itemPrices).toHaveText(
      [...prices].sort((a, b) => a - b).map((price) => `$${price.toFixed(2)}`)
    );
  });

  test('sorts inventory items by price from high to low', async ({
    authenticatedSauceDemoPages,
  }) => {
    const { inventoryPage } = authenticatedSauceDemoPages;
    const prices = await inventoryPage.getItemPrices();

    await inventoryPage.sortBy('hilo');

    await expect(inventoryPage.itemPrices).toHaveText(
      [...prices].sort((a, b) => b - a).map((price) => `$${price.toFixed(2)}`)
    );
  });
});
