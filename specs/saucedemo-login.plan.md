# Sauce Demo Login Test Plan

## Application Overview

The Sauce Demo application (https://www.saucedemo.com/) is a test e-commerce platform with a login page that provides multiple test user accounts for QA testing. The login system accepts various user types for different testing scenarios including standard users, locked out users, and performance/visual regression testing. This test plan covers comprehensive login functionality testing including happy paths, validation errors, and edge cases.

## Test Scenarios

### 1. Login Happy Path - Valid User Accounts

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login with standard_user account

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed with Username and Password fields
  2. Enter 'standard_user' in the Username field
    - expect: Username field contains 'standard_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains the entered password (masked as dots)
  4. Click the Login button
    - expect: User is redirected to the inventory page (inventory.html)
    - expect: Page title shows 'Swag Labs'
    - expect: Product list is displayed with shopping items

#### 1.2. Login with problem_user account

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'problem_user' in the Username field
    - expect: Username field contains 'problem_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is redirected to the inventory page
    - expect: Page content loads successfully

#### 1.3. Login with performance_glitch_user account

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'performance_glitch_user' in the Username field
    - expect: Username field contains 'performance_glitch_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is logged in (may experience slower page load times due to deliberate glitches)

#### 1.4. Login with error_user account

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'error_user' in the Username field
    - expect: Username field contains 'error_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is logged in
    - expect: Some backend errors may be generated for testing error handling

#### 1.5. Login with visual_user account

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'visual_user' in the Username field
    - expect: Username field contains 'visual_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is logged in
    - expect: UI elements may have slight visual differences from standard_user for visual regression testing

### 2. Login Negative Scenarios - Error Handling

**Seed:** `tests/seed.spec.ts`

#### 2.1. Attempt login with locked_out_user account

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'locked_out_user' in the Username field
    - expect: Username field contains 'locked_out_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is not redirected to inventory page
    - expect: Error message displays: 'Epic sadface: Sorry, this user has been locked out.'
    - expect: Error message is clearly visible with an error icon

#### 2.2. Attempt login with invalid password

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'standard_user' in the Username field
    - expect: Username field contains 'standard_user'
  3. Enter 'wrong_password' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is not redirected
    - expect: Error message displays: 'Epic sadface: Username and password do not match any user in this service'

#### 2.3. Attempt login with non-existent username

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'non_existent_user' in the Username field
    - expect: Username field contains 'non_existent_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is not redirected
    - expect: Error message displays: 'Epic sadface: Username and password do not match any user in this service'

#### 2.4. Attempt login with empty username field

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Leave the Username field empty
    - expect: Username field remains empty
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is not redirected
    - expect: Error message displays: 'Epic sadface: Username is required'

#### 2.5. Attempt login with empty password field

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'standard_user' in the Username field
    - expect: Username field contains 'standard_user'
  3. Leave the Password field empty
    - expect: Password field remains empty
  4. Click the Login button
    - expect: User is not redirected
    - expect: Error message displays: 'Epic sadface: Password is required'

#### 2.6. Attempt login with both fields empty

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Leave both Username and Password fields empty
    - expect: Both fields are empty
  3. Click the Login button
    - expect: User is not redirected
    - expect: Error message displays: 'Epic sadface: Username is required'

### 3. Login Edge Cases and Special Scenarios

**Seed:** `tests/seed.spec.ts`

#### 3.1. Verify credentials are case-sensitive

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'Standard_User' (with capital S) in the Username field
    - expect: Username field contains 'Standard_User'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: Error message displays indicating invalid credentials
    - expect: System is case-sensitive

#### 3.2. Verify error message dismissal

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/ and attempt login with locked_out_user
    - expect: Error message is displayed
  2. Click the error dismissal button (X icon) if available
    - expect: Error message is dismissed
    - expect: Form is cleared and ready for next attempt
  3. Verify that username and password fields can be filled again
    - expect: Fields accept new input

#### 3.3. Verify login with leading/trailing whitespace in credentials

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter ' standard_user ' (with leading and trailing spaces) in the Username field
    - expect: Username field contains spaces
  3. Enter ' secret_sauce ' (with leading and trailing spaces) in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: System either trims whitespace and allows login OR shows error
    - expect: Behavior is consistent and documented

#### 3.4. Verify page elements on login page

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Page displays 'Swag Labs' heading
    - expect: Username field is visible and labeled 'Username'
    - expect: Password field is visible and labeled 'Password'
    - expect: Login button is visible and labeled 'Login'
  2. Verify help section displays accepted usernames
    - expect: Help section shows heading 'Accepted usernames are:'
    - expect: All 6 usernames are listed: standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, visual_user
  3. Verify help section displays password information
    - expect: Help section shows heading 'Password for all users:'
    - expect: Password is displayed as 'secret_sauce'

#### 3.5. Verify session persistence after login

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Login with standard_user using valid credentials
    - expect: User is redirected to inventory page
  2. Check browser developer tools for session cookies
    - expect: Session cookie 'session-username' is present
    - expect: Cookie value matches the logged-in user
  3. Refresh the page
    - expect: User remains logged in and inventory page displays

#### 3.6. Verify login form cannot be bypassed by direct URL navigation

**File:** `tests/e2e/login.spec.ts`

**Steps:**
  1. Navigate directly to https://www.saucedemo.com/inventory.html without logging in
    - expect: User is either redirected to login page OR page does not load with user data
