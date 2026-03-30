const { test, expect } = require('@playwright/test');

/**
 * TASK: This file does not actually test accessibility.
 *
 * - Two tests pass by checking the page title — that is not an accessibility test.
 * - One test fails because it assumes an ARIA attribute exists that does not.
 *
 * Replace or extend these tests with real accessibility checks using an automated
 * tool such as axe-core (already installed as @axe-core/playwright).
 * Your tests should catch genuine WCAG violations, not just surface-level attributes.
 */
test.describe('Accessibility', () => {
  test('login page is accessible', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Swag Labs');
  });

  test('error message should be announced to screen readers', async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'wrong_user');
    await page.fill('#password', 'wrong_pass');
    await page.click('#login-button');

    await expect(page.locator('[data-test="error"]')).toHaveAttribute('role', 'alert');
  });

  test('inventory page is accessible', async ({ page }) => {
    await page.goto('/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL('**/inventory.html');

    await expect(page).toHaveTitle('Swag Labs');
  });
});
