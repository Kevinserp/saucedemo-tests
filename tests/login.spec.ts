import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../data/users.json';
import { env } from '../utils/environment';

// Hooked navigation and login page instantiation

test.describe('Swag Labs login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(env.baseUrl);
  });

  test('successful login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.login(users.standard_user.username, users.standard_user.password);
    await expect(page).toHaveURL(/inventory.html/);
  });
});
