import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly inventoryItems: Locator;
  readonly menuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    super(page);
    // cart icon link uses class .shopping_cart_link; accessible name sometimes absent
    this.cartLink = this.page.locator('.shopping_cart_link');
    this.cartBadge = this.page.locator('.shopping_cart_badge');
    this.inventoryItems = this.page.locator('.inventory_item');

    // hamburger menu selectors
    this.menuButton = this.page.locator('#react-burger-menu-btn');
    this.closeMenuButton = this.page.locator('#react-burger-cross-btn');
    this.resetAppStateLink = this.page.locator('#reset_sidebar_link');
  }

  async addProductToCart(productName: string) {
    const productCard = this.inventoryItems.filter({ hasText: productName });
    // ensure the product card is visible before interacting
    await expect(productCard).toBeVisible();
    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async goToCart() {
    // ensure the cart link is visible before clicking
    await expect(this.cartLink).toBeVisible();
    await this.cartLink.click();
  }

  async openMenu() {
  await this.menuButton.click();
  // El menú tiene una transición, aseguramos que el botón de cerrar sea visible
  await expect(this.closeMenuButton).toBeVisible();
}

async closeMenu() {
  await this.closeMenuButton.click();
  // Esperamos a que el botón de cerrar desaparezca (se oculte)
  await expect(this.closeMenuButton).not.toBeVisible();
}

  async getCartItemCount(): Promise<number> {
    if (await this.cartBadge.count() === 0) {
      return 0;
    }
    const value = await this.cartBadge.textContent();
    return value ? parseInt(value, 10) : 0;
  }
  async resetAppState() {
    await this.openMenu();
    await this.resetAppStateLink.click();
    // Es una buena práctica cerrar el menú después de resetear 
    // para limpiar la interfaz para el siguiente paso
    await this.closeMenu();
  }

  async getProductButton(productName: string): Promise<Locator> {
  const productCard = this.inventoryItems.filter({ hasText: productName });
  return productCard.getByRole('button'); 
}
}
