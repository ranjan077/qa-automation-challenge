const { test, expect } = require('@playwright/test');

/**
 * TASK: This file has reliability issues.
 *
 * - One test always fails even with correct credentials.
 * - The other test passes but takes unnecessarily long.
 *
 * Find out why and fix both tests so they are fast and stable.
 * Do not use any hardcoded time-based waits in your solution.
 */
test.describe('Login', () => {
  test('should login with valid credentials', async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');

    await page.waitForTimeout(5000);

    expect(page.url()).toContain('inventory');

    await page.click('#login-button');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'locked_out_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await page.waitForTimeout(3000);

    const errorText = await page.locator('[data-test="error"]').textContent();
    expect(errorText).toContain('Epic sadface');
  });
});
