const { test, expect } = require('@playwright/test');

/**
 * TASK: These tests have a race condition and fail intermittently.
 *
 * - The sort action is triggered but the tests immediately read values
 *   before the page has had a chance to update.
 * - On a fast machine the tests may occasionally pass, but they are not reliable.
 *
 * Fix the tests so they properly wait for the UI to reflect the sort
 * before reading and asserting on the values.
 */
test.describe('Product Filtering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL('**/inventory.html');
  });

  test('should sort products by price low to high', async ({ page }) => {
    page.selectOption('.product_sort_container', 'lohi');

    const priceElements = page.locator('.inventory_item_price');
    const priceTexts = await priceElements.allTextContents();
    const prices = priceTexts.map(p => parseFloat(p.replace('$', '')));

    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  });

  test('should sort products by name Z to A', async ({ page }) => {
    page.selectOption('.product_sort_container', 'za');

    const nameElements = page.locator('[data-test="inventory-item-name"]');
    const names = await nameElements.allTextContents();

    for (let i = 1; i < names.length; i++) {
      expect(names[i].localeCompare(names[i - 1])).toBeLessThanOrEqual(0);
    }
  });
});
