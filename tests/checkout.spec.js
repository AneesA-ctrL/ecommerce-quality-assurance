
import { test, expect } from '@playwright/test';

test('User can complete checkout successfully', async ({ page }) => {
  // Login
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Add product
  await page.locator('#add-to-cart-sauce-labs-backpack').click();

  // Open cart and checkout
  await page.locator('.shopping_cart_link').click();
  await page.locator('#checkout').click();

  // Enter customer information
  await page.locator('#first-name').fill('Anisa');
  await page.locator('#last-name').fill('Anees');
  await page.locator('#postal-code').fill('51310');

  await page.locator('#continue').click();

  // Verify checkout overview
  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.locator('.inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');

  // Finish order
  await page.locator('#finish').click();

  // Verify successful order
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');
});
