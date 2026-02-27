import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    super(page);
    // cart icon link uses class .shopping_cart_link; accessible name sometimes absent
    this.cartLink = this.page.locator('.shopping_cart_link');
    this.cartBadge = this.page.locator('.shopping_cart_badge');
    this.inventoryItems = this.page.locator('.inventory_item');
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

  async getCartItemCount(): Promise<number> {
    if (await this.cartBadge.count() === 0) {
      return 0;
    }
    const value = await this.cartBadge.textContent();
    return value ? parseInt(value, 10) : 0;
  }
}
