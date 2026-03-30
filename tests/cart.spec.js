const { test, expect } = require('@playwright/test');

/**
 * TASK: The assertions in this file are either missing or incorrect.
 *
 * - Two tests perform actions but never verify the outcome — they would pass
 *   even if the feature was completely broken.
 * - One test has an assertion that does not match what actually happens.
 *
 * Add or correct assertions so each test genuinely validates the cart behaviour.
 */
test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL('**/inventory.html');
  });

  test('should add item to cart', async ({ page }) => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  });

  test('should remove item from cart', async ({ page }) => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="remove-sauce-labs-backpack"]');
  });

  test('should navigate to cart page', async ({ page }) => {
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('.shopping_cart_link');

    expect(page.url()).toContain('cart');

    await expect(page.locator('.cart_item')).toHaveCount(2);
  });
});
