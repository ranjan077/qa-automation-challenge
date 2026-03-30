const { test, expect } = require('@playwright/test');

/**
 * TASK: These tests interfere with each other.
 *
 * - The second test fails because it depends on state left behind by the first test.
 * - If you re-run the suite, results may differ from the first run.
 *
 * Refactor the tests so each one sets up its own state independently
 * and does not rely on any other test having run before it.
 */
let sharedPage;

test.describe('Checkout Flow', () => {
  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    sharedPage = await context.newPage();
    await sharedPage.goto('https://www.saucedemo.com');
    await sharedPage.fill('#user-name', 'standard_user');
    await sharedPage.fill('#password', 'secret_sauce');
    await sharedPage.click('#login-button');
    await sharedPage.waitForURL('**/inventory.html');
  });

  test.afterAll(async () => {
    await sharedPage.close();
  });

  test('should add backpack to cart', async () => {
    await sharedPage.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(sharedPage.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('should checkout with correct item count', async () => {
    await sharedPage.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await sharedPage.click('.shopping_cart_link');

    const cartItems = sharedPage.locator('.cart_item');
    await expect(cartItems).toHaveCount(1);
  });

  test('should complete checkout', async () => {
    await sharedPage.click('.shopping_cart_link');
    await sharedPage.click('[data-test="checkout"]');
    await sharedPage.fill('[data-test="firstName"]', 'Jane');
    await sharedPage.fill('[data-test="lastName"]', 'Doe');
    await sharedPage.fill('[data-test="postalCode"]', '10001');
    await sharedPage.click('[data-test="continue"]');
    await sharedPage.click('[data-test="finish"]');

    await expect(sharedPage.locator('[data-test="complete-header"]'))
      .toHaveText('Thank you for your order!');
  });
});
