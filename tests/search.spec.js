const { test, expect } = require('@playwright/test');

/**
 * TASK: The selectors in this file are fragile.
 *
 * - One test fails immediately because the selector does not match any element.
 * - Another test passes right now but would break if the page layout changes slightly.
 *
 * Replace all selectors with ones that are resilient to DOM structure changes.
 * Prefer attributes that describe what an element IS, not where it sits in the tree.
 */
test.describe('Product Listing', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL('**/inventory.html');
  });

  test('should display product names', async ({ page }) => {
    const firstProductName = page.locator(
      '.inventory_list > .inventory_item:nth-child(1) > .inventory_item_description > div:nth-child(3) > a > div'
    );
    await expect(firstProductName).toBeVisible({ timeout: 2000 });
    const name = await firstProductName.textContent();
    expect(name.trim().length).toBeGreaterThan(0);
  });

  test('should display product prices', async ({ page }) => {
    const firstPrice = page.locator(
      'div.inventory_list div:nth-child(1) div:nth-child(2) div:nth-child(2) div:nth-child(1)'
    );
    const priceText = await firstPrice.textContent();
    expect(priceText).toMatch(/\$\d+\.\d{2}/);
  });

  test('should display 6 products', async ({ page }) => {
    const productCount = await page.locator('.inventory_list > div > div').count();
    expect(productCount).toBe(6);
  });
});
