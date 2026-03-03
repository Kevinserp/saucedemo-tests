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

  test('abrir menu y checkout con info vacia muestra error', async ({ page }) => {
    const inventory = new InventoryPage(page);

    // open then close hamburger menu
    await inventory.openMenu();
    await inventory.closeMenu();

    // add two products
    await inventory.addProductToCart('Sauce Labs Backpack');
    await inventory.addProductToCart('Sauce Labs Bike Light');

    const count = await inventory.getCartItemCount();
    await expect(count).toBe(2);

    await inventory.goToCart();
    const cart = new CartPage(page);
    await cart.checkout();

    const checkout = new CheckoutPage(page);
    await checkout.continueWithEmptyInfo();

    await expect(page.locator('.error-message-container')).toHaveText(/First Name is required/);
  });
  test('Flujo: Menú -> Agregar Productos -> Error en Checkout vacío', async ({ page }) => {
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // 1. Abrir y cerrar menú hamburguesa
  await inventory.openMenu();
  await inventory.closeMenu();

  // 2. Agregar 2 productos
  await inventory.addProductToCart('Sauce Labs Backpack');
  await inventory.addProductToCart('Sauce Labs Bike Light');
  
  // 3. Ir al carrito y checkout
  await inventory.goToCart();
  await cart.checkout();

  // 4. Proceso de checkout: Dejar en blanco y continuar
  await checkout.continueWithEmptyInfo();

  // 5. Validar error con expect
  // Nota: El primer error que lanza Swag Labs es "First Name is required"
  await expect(checkout.errorMessage).toBeVisible();
  await expect(checkout.errorMessage).toContainText('Error: First Name is required');
  
  // Opcional: Validar el color o estilo si quieres ser más estricto
  await expect(checkout.errorMessage).toHaveClass(/error/);
});
test('Bug Report: Reset App State debe resetear botones de productos', async ({ page }) => {
  const inventory = new InventoryPage(page);
  const productName = 'Sauce Labs Backpack';

  // 1. Agregar un producto
  await inventory.addProductToCart(productName);
  
  // 2. Verificar que el botón cambió a "Remove"
  const button = await inventory.getProductButton(productName);
  await expect(button).toHaveText('Remove');

  // 3. Resetear el estado de la aplicación
  await inventory.resetAppState();

  // 4. VALIDACIÓN CRÍTICA
  // Si el bug existe, el badge desaparecerá (0 items), 
  // pero el botón seguirá diciendo "Remove" en lugar de "Add to cart"
  
  // Verificamos que el badge del carrito ya no está
  await expect(inventory.cartBadge).not.toBeVisible();
  await expect(button).toHaveText('Remove'); // Este es el bug: el botón no se resetea a "Add to cart"
});
});