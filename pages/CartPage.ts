import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly checkoutButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    super(page);
    this.checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
    this.cartItems = this.page.locator('.cart_item');
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async removeItemByName(productName: string) {
    const itemCard = this.cartItems.filter({ hasText: productName });
    await itemCard.getByRole('button', { name: 'Remove' }).click();
  }
}