# Sauce Demo Comprehensive Test Plan

## Application Overview

The Sauce Demo application (https://www.saucedemo.com/) is a test e-commerce platform with comprehensive shopping and checkout functionality. It provides six test user accounts for different testing scenarios including standard users, locked out users, and performance/visual regression testing. The platform includes inventory management with product sorting, shopping cart functionality, and a multi-step checkout process. This test plan covers end-to-end functionality including authentication, product browsing, cart operations, and order completion.

## Test Scenarios

### 1. Login and Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login with standard_user - Valid credentials

**File:** `tests/e2e/saucedemo-login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed with Username and Password fields
    - expect: Help section shows accepted usernames and password
  2. Enter 'standard_user' in the Username field
    - expect: Username field contains 'standard_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field contains entered password (masked as dots)
  4. Click the Login button
    - expect: User is redirected to inventory.html
    - expect: Page title shows 'Swag Labs'
    - expect: Product list is displayed with all 6 products

#### 1.2. Login with locked_out_user - Account locked scenario

**File:** `tests/e2e/saucedemo-login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'locked_out_user' in the Username field
    - expect: Username field contains 'locked_out_user'
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is NOT redirected to inventory
    - expect: Error message displays: 'Epic sadface: Sorry, this user has been locked out.'

#### 1.3. Login with invalid password - Error handling

**File:** `tests/e2e/saucedemo-login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Enter 'standard_user' in the Username field
    - expect: Username field contains 'standard_user'
  3. Enter 'wrong_password' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is NOT redirected
    - expect: Error message displays: 'Epic sadface: Username and password do not match any user in this service'

#### 1.4. Login with empty username - Validation error

**File:** `tests/e2e/saucedemo-login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed
  2. Leave Username field empty
    - expect: Username field remains empty
  3. Enter 'secret_sauce' in the Password field
    - expect: Password field is filled
  4. Click the Login button
    - expect: User is NOT redirected
    - expect: Error message displays: 'Epic sadface: Username is required'

### 2. Product Inventory and Filtering

**Seed:** `tests/seed.spec.ts`

#### 2.1. View all products - Default inventory display

**File:** `tests/e2e/saucedemo-inventory.spec.ts`

**Steps:**
  1. Login with standard_user account using valid credentials
    - expect: User is redirected to inventory.html
  2. View the products list
    - expect: All 6 products are displayed: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt
    - expect: Each product shows image, name, description, and price
    - expect: Each product has 'Add to cart' button

#### 2.2. Sort products by Name A to Z

**File:** `tests/e2e/saucedemo-inventory.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed
  2. Click on the sorting dropdown showing 'Name (A to Z)'
    - expect: Dropdown shows 4 sorting options: Name (A to Z), Name (Z to A), Price (low to high), Price (high to low)
  3. Select 'Name (A to Z)' option
    - expect: Products are sorted alphabetically by name
    - expect: Order: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings()

#### 2.3. Sort products by Name Z to A

**File:** `tests/e2e/saucedemo-inventory.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed
  2. Click sorting dropdown and select 'Name (Z to A)'
    - expect: Products are sorted in reverse alphabetical order
    - expect: Order: Test.allTheThings(), Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack

#### 2.4. Sort products by Price low to high

**File:** `tests/e2e/saucedemo-inventory.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed
  2. Click sorting dropdown and select 'Price (low to high)'
    - expect: Products are sorted by price in ascending order
    - expect: Order: Onesie ($7.99), Bike Light ($9.99), Bolt T-Shirt ($15.99), Test.allTheThings() ($15.99), Backpack ($29.99), Fleece Jacket ($49.99)

#### 2.5. Sort products by Price high to low

**File:** `tests/e2e/saucedemo-inventory.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed
  2. Click sorting dropdown and select 'Price (high to low)'
    - expect: Products are sorted by price in descending order
    - expect: Order: Fleece Jacket ($49.99), Backpack ($29.99), Bolt T-Shirt ($15.99), Test.allTheThings() ($15.99), Bike Light ($9.99), Onesie ($7.99)

### 3. Shopping Cart Operations

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add single product to cart

**File:** `tests/e2e/saucedemo-cart.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed with all products
  2. Click 'Add to cart' button for Sauce Labs Backpack ($29.99)
    - expect: Button text changes to 'Remove'
    - expect: Cart counter appears showing '1'
  3. Click on cart counter to view cart
    - expect: Cart page loads
    - expect: Product list shows 1 item: Sauce Labs Backpack
    - expect: Quantity column shows '1'
    - expect: Item displays price $29.99

#### 3.2. Add multiple products to cart

**File:** `tests/e2e/saucedemo-cart.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed
  2. Add Backpack to cart
    - expect: Cart counter shows '1'
  3. Add Bike Light to cart
    - expect: Cart counter shows '2'
  4. Add Fleece Jacket to cart
    - expect: Cart counter shows '3'
  5. Navigate to cart page
    - expect: Cart displays 3 items with correct quantities and prices
    - expect: Subtotal reflects 3 items

#### 3.3. Remove product from cart

**File:** `tests/e2e/saucedemo-cart.spec.ts`

**Steps:**
  1. Login and add products to cart
    - expect: Cart contains 3 items
    - expect: Cart counter shows '3'
  2. Navigate to cart page
    - expect: Cart displays all 3 products
  3. Click 'Remove' button for Bike Light
    - expect: Product is removed from cart
    - expect: Cart now shows 2 items
  4. Navigate to inventory page
    - expect: Bike Light button shows 'Add to cart' (not 'Remove')

#### 3.4. Continue Shopping from cart

**File:** `tests/e2e/saucedemo-cart.spec.ts`

**Steps:**
  1. Login and add product to cart
    - expect: Cart counter shows '1'
  2. Navigate to cart page
    - expect: Cart page displays with 'Continue Shopping' and 'Checkout' buttons
  3. Click 'Continue Shopping' button
    - expect: User returns to inventory page
    - expect: Cart counter still shows '1'

### 4. Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 4.1. Complete checkout with valid information

**File:** `tests/e2e/saucedemo-checkout.spec.ts`

**Steps:**
  1. Login and add product to cart
    - expect: Product added to cart successfully
  2. Navigate to cart and click 'Checkout'
    - expect: Checkout Step One page loads
    - expect: Title shows 'Checkout: Your Information'
    - expect: Form contains First Name, Last Name, Zip/Postal Code fields
  3. Enter 'John' in First Name field
    - expect: First Name field contains 'John'
  4. Enter 'Doe' in Last Name field
    - expect: Last Name field contains 'Doe'
  5. Enter '12345' in Zip/Postal Code field
    - expect: Zip/Postal Code field contains '12345'
  6. Click 'Continue' button
    - expect: User is redirected to checkout-step-two.html
    - expect: Page title shows 'Checkout: Overview'
  7. Verify overview page displays
    - expect: Product list shows ordered items with correct prices
    - expect: Payment Information displays 'SauceCard #31337'
    - expect: Shipping Information displays 'Free Pony Express Delivery!'
    - expect: Price total section shows Item total, Tax, and Total
  8. Click 'Finish' button
    - expect: User is redirected to checkout-complete.html
    - expect: Success message displays 'Thank you for your order!'
    - expect: Order confirmation shows pony delivery message

#### 4.2. Checkout with missing First Name

**File:** `tests/e2e/saucedemo-checkout.spec.ts`

**Steps:**
  1. Login and navigate to checkout step one
    - expect: Checkout form is displayed
  2. Leave First Name empty and fill other fields
    - expect: First Name field is empty
    - expect: Last Name contains 'Doe'
    - expect: Zip/Postal Code contains '12345'
  3. Click 'Continue' button
    - expect: Error message displays: 'Error: First Name is required'
    - expect: User remains on checkout step one page

#### 4.3. Checkout with missing Zip/Postal Code

**File:** `tests/e2e/saucedemo-checkout.spec.ts`

**Steps:**
  1. Login and navigate to checkout step one
    - expect: Checkout form is displayed
  2. Fill First Name and Last Name but leave Zip empty
    - expect: First Name contains 'John'
    - expect: Last Name contains 'Doe'
    - expect: Zip/Postal Code field is empty
  3. Click 'Continue' button
    - expect: Error message displays: 'Error: Postal Code is required'
    - expect: User remains on checkout step one page

#### 4.4. Cancel checkout from step one

**File:** `tests/e2e/saucedemo-checkout.spec.ts`

**Steps:**
  1. Login and navigate to checkout step one
    - expect: Checkout form is displayed with 'Cancel' and 'Continue' buttons
  2. Click 'Cancel' button
    - expect: User returns to cart page
    - expect: All products remain in cart

#### 4.5. Cancel checkout from overview

**File:** `tests/e2e/saucedemo-checkout.spec.ts`

**Steps:**
  1. Login and proceed to checkout step two overview
    - expect: Overview page displays order summary
  2. Click 'Cancel' button
    - expect: User returns to inventory page
    - expect: Cart counter still shows items in cart

### 5. Menu and Navigation

**Seed:** `tests/seed.spec.ts`

#### 5.1. Open and close menu

**File:** `tests/e2e/saucedemo-menu.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed
  2. Click 'Open Menu' button in top left
    - expect: Menu opens showing options: All Items, About, Logout, Reset App State
    - expect: Close button appears in menu
  3. Click 'Close Menu' button
    - expect: Menu closes
    - expect: Inventory page content is fully visible

#### 5.2. Logout from menu

**File:** `tests/e2e/saucedemo-menu.spec.ts`

**Steps:**
  1. Login and navigate to inventory page
    - expect: Inventory page is displayed
  2. Click 'Open Menu' button
    - expect: Menu opens
  3. Click 'Logout' option
    - expect: User is logged out and redirected to login page
    - expect: URL shows '/' instead of '/inventory.html'

#### 5.3. Reset App State

**File:** `tests/e2e/saucedemo-menu.spec.ts`

**Steps:**
  1. Login and add multiple products to cart
    - expect: Cart counter shows items count
  2. Click 'Open Menu' button
    - expect: Menu opens
  3. Click 'Reset App State' option
    - expect: Cart is cleared
    - expect: Cart counter disappears
    - expect: All product buttons show 'Add to cart'

### 6. Special User Scenarios

**Seed:** `tests/seed.spec.ts`

#### 6.1. Login with problem_user - Display issues

**File:** `tests/e2e/saucedemo-special-users.spec.ts`

**Steps:**
  1. Login with problem_user account
    - expect: Login succeeds and user is redirected to inventory
    - expect: Products may have display issues (visual glitches are expected for this user)
  2. Complete a purchase
    - expect: Order completes successfully despite display issues
    - expect: Confirmation page displays

#### 6.2. Login with performance_glitch_user - Slow loading

**File:** `tests/e2e/saucedemo-special-users.spec.ts`

**Steps:**
  1. Login with performance_glitch_user account
    - expect: Login succeeds after potentially slow page load
    - expect: User is redirected to inventory
  2. Navigate through inventory and checkout
    - expect: All pages load but may experience slower load times
    - expect: Functionality is not affected

#### 6.3. Login with error_user - Backend errors

**File:** `tests/e2e/saucedemo-special-users.spec.ts`

**Steps:**
  1. Login with error_user account
    - expect: Login succeeds
    - expect: User is redirected to inventory
  2. Complete a purchase
    - expect: Order completes but backend may generate errors
    - expect: Errors do not prevent checkout completion

#### 6.4. Login with visual_user - Visual regression testing

**File:** `tests/e2e/saucedemo-special-users.spec.ts`

**Steps:**
  1. Login with visual_user account
    - expect: Login succeeds
    - expect: User is redirected to inventory
  2. View products and perform actions
    - expect: UI elements may have slight visual differences compared to standard_user
    - expect: Functionality remains the same
