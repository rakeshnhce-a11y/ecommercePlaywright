import { test, expect } from '@playwright/test';

// spec: specs/saucedemo-comprehensive.plan.md section 1.1
// seed: tests/seed.spec.ts

test.describe('Login and Authentication', () => {
  test('Login with standard_user - Valid credentials', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // Verify: Login page is displayed with Username and Password fields
    await expect(page.getByText('Accepted usernames are:')).toBeVisible();

    // Verify: Help section shows accepted usernames and password
    await expect(page.getByText('Password for all users:')).toBeVisible();

    // 2. Enter 'standard_user' in the Username field
    await page.locator('[data-test="username"]').fill('standard_user');

    // Verify: Username field contains 'standard_user'
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');

    // 3. Enter 'secret_sauce' in the Password field
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // Verify: Password field contains entered password (masked as dots)
    await expect(page.locator('[data-test="password"]')).toHaveValue('secret_sauce');

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();

    // Verify: User is redirected to inventory.html
    await expect(page).toHaveURL(/.*inventory\.html/);

    // Verify: Page title shows 'Swag Labs'
    await expect(page).toHaveTitle('Swag Labs');

    // Verify: Product list is displayed with all 6 products
    await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  });
});