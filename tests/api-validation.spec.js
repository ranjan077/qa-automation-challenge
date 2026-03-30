const { test, expect } = require('@playwright/test');

/**
 * TASK: These tests only scratch the surface of API validation.
 *
 * - One test fails because of an incorrect assertion on the response body.
 * - The other two pass, but only check the HTTP status code — they would not
 *   catch a regression where the response body is empty, malformed, or missing fields.
 *
 * Fix the failing test and improve all three so they validate the actual
 * response body: its structure, field types, and data correctness.
 */
test.describe('Fake Store API — Products', () => {
  test('GET /products returns 200', async ({ request }) => {
    const response = await request.get('https://fakestoreapi.com/products');

    expect(response.status()).toBe(200);

    const products = await response.json();
    expect(products.length).toBe(0);
  });

  test('GET /products/:id returns 200', async ({ request }) => {
    const response = await request.get('https://fakestoreapi.com/products/1');

    expect(response.status()).toBe(200);
  });

  test('GET /products/categories returns 200', async ({ request }) => {
    const response = await request.get('https://fakestoreapi.com/products/categories');

    expect(response.status()).toBe(200);
  });
});
