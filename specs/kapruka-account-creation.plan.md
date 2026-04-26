# Kapruka Account Creation Form Data Entry Test Plan

## Application Overview

This test plan covers comprehensive testing of data entry in the Kapruka account creation form fields: First Name, Last Name, Email Address, and Create Password. The form is located at https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular and includes server-side validation for account creation.

## Test Scenarios

### 1. Valid Data Entry Scenarios

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful Account Creation with Valid Data

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
    - expect: All form fields are visible and editable
  2. Enter 'John' in the First Name field
    - expect: First Name field accepts the input
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name field accepts the input
  4. Enter a unique email address like 'testuser123@example.com' in the Email Address field
    - expect: Email Address field accepts the input
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input and masks the password
  6. Enter 'Password123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form submits successfully and account creation confirmation appears

#### 1.2. Data Entry with Special Characters in Names

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter 'José-María' in the First Name field
    - expect: First Name field accepts special characters
  3. Enter 'O'Connor-Smith' in the Last Name field
    - expect: Last Name field accepts special characters
  4. Enter a unique email address like 'testuser456@example.com'
    - expect: Email Address field accepts the input
  5. Enter 'SecurePass!@#' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'SecurePass!@#' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form submits successfully

#### 1.3. Data Entry with Unicode Characters

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter '李小明' in the First Name field
    - expect: First Name field accepts Unicode characters
  3. Enter 'محمد' in the Last Name field
    - expect: Last Name field accepts Unicode characters
  4. Enter a unique email address like 'testuser789@example.com'
    - expect: Email Address field accepts the input
  5. Enter 'Unicode123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'Unicode123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form submits successfully

### 2. Invalid Data Entry Scenarios

**Seed:** `tests/seed.spec.ts`

#### 2.1. Empty Required Fields

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Do not enter anything in the First Name field
    - expect: Leave First Name field empty
  3. Do not enter anything in the Last Name field
    - expect: Leave Last Name field empty
  4. Do not enter anything in the Email Address field
    - expect: Leave Email Address field empty
  5. Do not enter anything in the Create Password field
    - expect: Leave Create Password field empty
  6. Do not enter anything in the Confirm Password field
    - expect: Leave Confirm Password field empty
  7. Click the Create Account button
    - expect: Form submission fails with appropriate error messages

#### 2.2. Invalid Email Format

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter 'John' in the First Name field
    - expect: First Name field accepts the input
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name field accepts the input
  4. Enter 'invalid-email' in the Email Address field
    - expect: Email Address field accepts invalid format
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'Password123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form submission fails with email validation error

#### 2.3. Existing Email Address

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter 'John' in the First Name field
    - expect: First Name field accepts the input
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name field accepts the input
  4. Enter an existing email address like 'john.doe@example.com'
    - expect: Email Address field accepts existing email
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'Password123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form submission fails with existing account error message

#### 2.4. Password Mismatch

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter 'John' in the First Name field
    - expect: First Name field accepts the input
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name field accepts the input
  4. Enter a unique email address like 'testuser999@example.com'
    - expect: Email Address field accepts the input
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'DifferentPass456' in the Confirm Password field
    - expect: Confirm Password field accepts different input
  7. Click the Create Account button
    - expect: Form submission fails with password mismatch error

### 3. Edge Cases and Boundary Testing

**Seed:** `tests/seed.spec.ts`

#### 3.1. Maximum Length Names

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter a very long first name (100+ characters) in the First Name field
    - expect: First Name field accepts long input
  3. Enter a very long last name (100+ characters) in the Last Name field
    - expect: Last Name field accepts long input
  4. Enter a unique email address
    - expect: Email Address field accepts the input
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'Password123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form handles long names appropriately

#### 3.2. SQL Injection Attempt

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter SQL injection string like "' OR '1'='1" in the First Name field
    - expect: First Name field accepts potentially malicious input
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name field accepts the input
  4. Enter a unique email address
    - expect: Email Address field accepts the input
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'Password123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form sanitizes input and prevents injection

#### 3.3. XSS Attempt in Name Fields

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter XSS script like '<script>alert("XSS")</script>' in the First Name field
    - expect: First Name field accepts potentially malicious input
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name field accepts the input
  4. Enter a unique email address
    - expect: Email Address field accepts the input
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'Password123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Click the Create Account button
    - expect: Form sanitizes input and prevents XSS execution

### 4. Form Behavior and Data Persistence

**Seed:** `tests/seed.spec.ts`

#### 4.1. Field Data Persistence on Page Refresh

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter 'John' in the First Name field
    - expect: First Name field accepts the input
  3. Enter 'Doe' in the Last Name field
    - expect: Last Name field accepts the input
  4. Enter 'testuser@example.com' in the Email Address field
    - expect: Email Address field accepts the input
  5. Enter 'Password123' in the Create Password field
    - expect: Create Password field accepts the input
  6. Enter 'Password123' in the Confirm Password field
    - expect: Confirm Password field accepts the input
  7. Refresh the browser page
    - expect: Refresh the page
  8. Verify that all form fields are cleared
    - expect: All fields are empty after refresh (no data persistence)

#### 4.2. Password Field Masking

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Enter 'Password123' in the Create Password field and verify characters are masked
    - expect: Create Password field masks input characters
  3. Enter 'Password123' in the Confirm Password field and verify characters are masked
    - expect: Confirm Password field masks input characters

#### 4.3. Tab Order and Keyboard Navigation

**File:** `tests/e2e/kapruka-account-creation.spec.ts`

**Steps:**
  1. Navigate to https://www.kapruka.com/shops/customerAccounts/accountNew.jsp?origination=regular
    - expect: The account creation page loads successfully
  2. Use Tab key to navigate through First Name, Last Name, Email, Password, Confirm Password fields in order
    - expect: Tab navigation moves focus correctly
  3. After filling fields, press Enter in the last field to submit the form
    - expect: Enter key submits the form
