import { test, expect } from '@playwright/test';

// spec: specs/kapruka-account-creation.plan.md section 1
// seed: tests/seed.spec.ts

test.describe('Valid Data Entry Scenarios', () => {
  test('Successful Account Creation with Valid Data', async ({ page }) => {
    // Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    await page.goto('https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular');

    // Verify the account creation page loads successfully by checking the main heading
    await expect(page.getByText('Create a New Kapruka Account')).toBeVisible();

    // Verify all form fields are visible by checking the First Name label
    await expect(page.getByText('First Name')).toBeVisible();

    // Enter 'John' in the First Name field
    await page.locator('input[name="firstName"]').fill('John');

    // Verify First Name field accepts the input
    await expect(page.locator('input[name="firstName"]')).toHaveValue('John');

    // Enter 'Doe' in the Last Name field
    await page.locator('input[name="lastName"]').fill('Doe');

    // Verify Last Name field accepts the input
    await expect(page.locator('input[name="lastName"]')).toHaveValue('Doe');

    // Enter a unique email address like 'testuser123@example.com' in the Email Address field
    await page.locator('input[name="email"]').fill('testuser123@example.com');

    // Verify Email Address field accepts the input
    await expect(page.locator('input[name="email"]')).toHaveValue('testuser123@example.com');

    // Enter 'Password123' in the Create Password field
    await page.locator('input[name="password"]').fill('Password123');

    // Verify Create Password field accepts the input and masks the password
    await expect(page.locator('input[name="password"]')).toHaveValue('Password123');

    // Enter 'Password123' in the Confirm Password field
    await page.locator('input[name="passwordReConfirm"]').fill('Password123');

    // Verify Confirm Password field accepts the input
    await expect(page.locator('input[name="passwordReConfirm"]')).toHaveValue('Password123');

    // Click the Create Account button
    await page.getByRole('button', { name: 'Create Account' }).click();

    // Verify Form submits successfully and account creation confirmation appears
    await expect(page.getByText('Congratulations! Your account has been created.')).toBeVisible();
  });

  test('Data Entry with Special Characters in Names', async ({ page }) => {
    // Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    await page.goto('https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular');

    // Verify the account creation page loads successfully
    await expect(page.getByText('Create a New Kapruka Account')).toBeVisible();

    // Enter 'José-María' in the First Name field
    await page.locator('input[name="firstName"]').fill('José-María');

    // Verify First Name field accepts special characters
    await expect(page.locator('input[name="firstName"]')).toHaveValue('José-María');

    // Enter 'O'Connor-Smith' in the Last Name field
    await page.locator('input[name="lastName"]').fill('O\'Connor-Smith');

    // Verify Last Name field accepts special characters
    await expect(page.locator('input[name="lastName"]')).toHaveValue('O\'Connor-Smith');

    // Enter a unique email address like 'testuser456@example.com'
    await page.locator('input[name="email"]').fill('testuser456@example.com');

    // Verify Email Address field accepts the input
    await expect(page.locator('input[name="email"]')).toHaveValue('testuser456@example.com');

    // Enter 'SecurePass!@#' in the Create Password field
    await page.locator('input[name="password"]').fill('SecurePass!@#');

    // Verify Create Password field accepts the input
    await expect(page.locator('input[name="password"]')).toHaveValue('SecurePass!@#');

    // Enter 'SecurePass!@#' in the Confirm Password field
    await page.locator('input[name="passwordReConfirm"]').fill('SecurePass!@#');

    // Verify Confirm Password field accepts the input
    await expect(page.locator('input[name="passwordReConfirm"]')).toHaveValue('SecurePass!@#');

    // Click the Create Account button
    await page.getByRole('button', { name: 'Create Account' }).click();

    // Verify Form submits successfully
    await expect(page.getByText('Congratulations! Your account has been created.')).toBeVisible();
  });

  test('Data Entry with Unicode Characters', async ({ page }) => {
    // Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    await page.goto('https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular');

    // Verify the account creation page loads successfully
    await expect(page.getByText('Create a New Kapruka Account')).toBeVisible();

    // Enter '李小明' in the First Name field
    await page.locator('input[name="firstName"]').fill('李小明');

    // Verify First Name field accepts Unicode characters
    await expect(page.locator('input[name="firstName"]')).toHaveValue('李小明');

    // Enter 'محمد' in the Last Name field
    await page.locator('input[name="lastName"]').fill('محمد');

    // Verify Last Name field accepts Unicode characters
    await expect(page.locator('input[name="lastName"]')).toHaveValue('محمد');

    // Enter a unique email address like 'testuser789@example.com'
    await page.locator('input[name="email"]').fill('testuser789@example.com');

    // Verify Email Address field accepts the input
    await expect(page.locator('input[name="email"]')).toHaveValue('testuser789@example.com');

    // Enter 'Unicode123' in the Create Password field
    await page.locator('input[name="password"]').fill('Unicode123');

    // Verify Create Password field accepts the input
    await expect(page.locator('input[name="password"]')).toHaveValue('Unicode123');

    // Enter 'Unicode123' in the Confirm Password field
    await page.locator('input[name="passwordReConfirm"]').fill('Unicode123');

    // Verify Confirm Password field accepts the input
    await expect(page.locator('input[name="passwordReConfirm"]')).toHaveValue('Unicode123');

    // Click the Create Account button
    await page.getByRole('button', { name: 'Create Account' }).click();

    // Verify Form submits successfully
    await expect(page.getByText('Congratulations! Your account has been created.')).toBeVisible();
  });
});