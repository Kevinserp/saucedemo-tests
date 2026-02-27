import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import users from '../data/users.json';
import { env } from '../utils/environment';

// full purchase flow

test.describe('Swag Labs purchase flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(env.baseUrl);
    const login = new LoginPage(page);
    await login.login(users.standard_user.username, users.standard_user.password);
    // wait for inventory page to load by checking URL and a visible element
    await expect(page).toHaveURL(/inventory.html/);
    // the "Products" text is a span with class title, not a semantic heading
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('add two items to cart and complete checkout', async ({ page }) => {
    const inventory = new InventoryPage(page);
    // sanity check inventory items are present
    await expect(inventory.inventoryItems).not.toHaveCount(0);

    // add two different products
    await inventory.addProductToCart('Sauce Labs Backpack');
    await inventory.addProductToCart('Sauce Labs Bike Light');

    // verify badge count updated
    const count = await inventory.getCartItemCount();
    await expect(count).toBe(2);

    await inventory.goToCart();

    const cart = new CartPage(page);
    await cart.checkout();

    const checkout = new CheckoutPage(page);
    await checkout.enterCheckoutInfo('John', 'Doe', '12345');
    await checkout.finish();

    await expect(page.getByText('THANK YOU FOR YOUR ORDER')).toBeVisible();
  });
  test('añadir 2 items, quitar uno, clickear checkout', async ({ page }) => {
  const inventory = new InventoryPage(page);
  
  // Add 2 items
  await inventory.addProductToCart('Sauce Labs Backpack');
  await inventory.addProductToCart('Sauce Labs Bike Light');
  
  // Verify 2 items in badge
  let count = await inventory.getCartItemCount();
  await expect(count).toBe(2);
  
  // Go to cart
  await inventory.goToCart();
  
  // Remove one item
  const cart = new CartPage(page);
  await cart.removeItemByName('Sauce Labs Backpack');
  
  // Verify only 1 item remains
  count = await cart.getCartItemCount();
  await expect(count).toBe(1);
  
  // Continue checkout
  await cart.checkout();

  const checkout = new CheckoutPage(page);
  await checkout.enterCheckoutInfo('John', 'Doe', '12345');
  await checkout.finish();

  await expect(page.getByText('THANK YOU FOR YOUR ORDER')).toBeVisible();
});
});
