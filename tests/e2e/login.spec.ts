import { test, expect } from '@playwright/test';

// spec: specs/saucedemo-login.plan.md
// seed: tests/seed.spec.ts

test.describe('Login Happy Path - Valid User Accounts', () => {
  test('Login with standard_user account', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter 'standard_user' in the Username field
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter 'secret_sauce' in the Password field
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify: User is redirected to the inventory page (inventory.html)
    await expect(page).toHaveURL(/.*inventory\.html/);
    
    // Verify: Page title shows 'Swag Labs'
    await expect(page).toHaveTitle('Swag Labs');
    
    // Verify: Product list is displayed with shopping items
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('Login with problem_user account', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter 'problem_user' in the Username field
    await page.locator('[data-test="username"]').fill('problem_user');

    // 3. Enter 'secret_sauce' in the Password field
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify: User is redirected to the inventory page
    await expect(page).toHaveURL(/.*inventory\.html/);
    
    // Verify: Page content loads successfully
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('Login with performance_glitch_user account', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter 'performance_glitch_user' in the Username field
    await page.locator('[data-test="username"]').fill('performance_glitch_user');

    // 3. Enter 'secret_sauce' in the Password field
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify: User is logged in (may experience slower page load times due to deliberate glitches)
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('Login with error_user account', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter 'error_user' in the Username field
    await page.locator('[data-test="username"]').fill('error_user');

    // 3. Enter 'secret_sauce' in the Password field
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify: User is logged in
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('Login with visual_user account', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter 'visual_user' in the Username field
    await page.locator('[data-test="username"]').fill('visual_user');

    // 3. Enter 'secret_sauce' in the Password field
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();
    
    // Verify: User is logged in
    await expect(page).toHaveURL(/.*inventory\.html/);
    
    // Verify: UI elements may have slight visual differences from standard_user for visual regression testing
    await expect(page.locator('.inventory_list')).toBeVisible();
  });
});
