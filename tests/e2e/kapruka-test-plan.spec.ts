import { test, expect } from '@playwright/test';

// Kapruka Account Creation Form Data Entry Test Plan
// This test plan covers comprehensive testing of the Kapruka account creation form
// URL: https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular

test.describe('Kapruka Account Creation Form Data Entry', () => {
  test('Valid Data Entry - All Required Fields', async ({ page }) => {
    // Navigate to the account creation page
    await page.goto('https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular');

    // Enter valid first name
    await page.locator('input[name="firstName"]').fill('John');

    // Enter valid last name
    await page.locator('input[name="lastName"]').fill('Doe');

    // Enter valid unique email address
    await page.locator('input[name="email"]').fill('testuser' + Date.now() + '@example.com');

    // Enter valid password
    await page.locator('input[name="password"]').fill('Password123');

    // Enter matching confirm password
    await page.locator('input[name="passwordReConfirm"]').fill('Password123');

    // Submit the form
    await page.evaluate('() => document.forms[0].submit()');

    // Verify: Account creation success message appears
    await expect(page.locator('text=Congratulations! Your account has been created.')).toBeVisible();
  });

  test('Invalid Data Entry - Existing Email Address', async ({ page }) => {
    // Navigate to the account creation page
    await page.goto('https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular');

    // Enter valid first name
    await page.locator('input[name="firstName"]').fill('John');

    // Enter valid last name
    await page.locator('input[name="lastName"]').fill('Doe');

    // Enter existing email address
    await page.locator('input[name="email"]').fill('john.doe@example.com');

    // Enter valid password
    await page.locator('input[name="password"]').fill('Password123');

    // Enter matching confirm password
    await page.locator('input[name="passwordReConfirm"]').fill('Password123');

    // Submit the form
    await page.evaluate('() => document.forms[0].submit()');

    // Verify: Error message for existing account appears
    await expect(page.locator('text=We have an existing account for this email')).toBeVisible();
  });

  test('Field Data Persistence - Form Reload', async ({ page }) => {
    // Navigate to the account creation page
    await page.goto('https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular');

    // Enter data in all fields
    await page.locator('input[name="firstName"]').fill('John');
    await page.locator('input[name="lastName"]').fill('Doe');
    await page.locator('input[name="email"]').fill('testuser' + Date.now() + '@example.com');
    await page.locator('input[name="password"]').fill('Password123');
    await page.locator('input[name="passwordReConfirm"]').fill('Password123');

    // Refresh the page
    await page.reload();

    // Verify: Fields are empty after page refresh
    await expect(page.locator('input[name="firstName"]')).toHaveValue('');
    await expect(page.locator('input[name="lastName"]')).toHaveValue('');
    await expect(page.locator('input[name="email"]')).toHaveValue('');
    await expect(page.locator('input[name="password"]')).toHaveValue('');
    await expect(page.locator('input[name="passwordReConfirm"]')).toHaveValue('');
  });
});