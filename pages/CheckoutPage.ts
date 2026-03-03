import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = this.page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = this.page.getByRole('textbox', { name: 'Last Name' });
    this.postalCodeInput = this.page.getByRole('textbox', { name: 'Zip/Postal Code' });
    this.continueButton = this.page.getByRole('button', { name: 'Continue' });
    this.finishButton = this.page.getByRole('button', { name: 'Finish' });
    this.errorMessage = this.page.locator('.error-message-container');
  }

  async enterCheckoutInfo(first: string, last: string, postal: string) {
    await this.firstNameInput.fill(first);
    await this.lastNameInput.fill(last);
    await this.postalCodeInput.fill(postal);
    await this.continueButton.click();
  }

  async continueWithEmptyInfo() {
    await this.continueButton.click();
  }

  async getErrorMessage(): Promise<string | null> {
    return await this.page.locator('.error-message-container').textContent();
  }

  async finish() {
    await this.finishButton.click();
  }
  async getErrorMessageText(): Promise<string> {
    return await this.errorMessage.innerText();
  }
}
