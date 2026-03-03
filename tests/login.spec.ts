// tests/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import users from '../data/users.json';
import { env } from '../utils/environment';

test.describe('Swag Labs - Login Negative Scenarios', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    await page.goto(env.baseUrl);
    login = new LoginPage(page);
  });

  test('Error: Login con campos vacíos', async () => {
    await login.login('', '');
    await expect(login.errorContainer).toBeVisible();
    await expect(login.errorContainer).toHaveText(/Username is required/);
  });

  test('Error: Solo contraseña (usuario vacío)', async () => {
    await login.login('', 'secret_sauce');
    await expect(login.errorContainer).toBeVisible();
    await expect(login.errorContainer).toHaveText(/Username is required/);
  });

  test('Error: Solo usuario (contraseña vacía)', async () => {
    await login.login('standard_user', '');
    await expect(login.errorContainer).toBeVisible();
    await expect(login.errorContainer).toHaveText(/Password is required/);
  });

  test('Error: Credenciales incorrectas', async () => {
    await login.login('usuario_incorrecto', 'password_incorrecta');
    await expect(login.errorContainer).toBeVisible();
    await expect(login.errorContainer).toHaveText(/Username and password do not match any user in this service/);
  });

  test('Successful login (Sanity Check)', async ({ page }) => {
    await login.login(users.standard_user.username, users.standard_user.password);
    await expect(page).toHaveURL(/inventory.html/);
  });
});