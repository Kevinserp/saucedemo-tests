import { Page, Locator } from '@playwright/test';
import { env } from '../utils/environment';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigates to a path relative to the baseUrl defined in environment.
   */
  async navigate(path: string = '') {
    await this.page.goto(`${env.baseUrl}${path}`);
  }

  locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  async click(locator: Locator) {
    await locator.click();
  }

  async fill(locator: Locator, text: string) {
    await locator.fill(text);
  }

  async getText(locator: Locator): Promise<string | null> {
    return await locator.textContent();
  }
}
