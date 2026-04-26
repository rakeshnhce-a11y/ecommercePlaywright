/**
 * pages/CartPage.ts
 * Page Object for the Kapruka shopping cart page.
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export interface CartItem {
  name: string;
  price: string;
  quantity: string;
  subtotal: string;
}

export class CartPage extends BasePage {
  // ─── Locators ──────────────────────────────────────────────────────────────
  readonly cartContainer:      Locator;
  readonly cartItems:          Locator;
  readonly emptyCartMessage:   Locator;
  readonly itemNames:          Locator;
  readonly itemPrices:         Locator;
  readonly itemQuantityInputs: Locator;
  readonly removeButtons:      Locator;
  readonly cartSubtotal:       Locator;
  readonly cartTotal:          Locator;
  readonly shippingCost:       Locator;
  readonly checkoutButton:     Locator;
  readonly continueShoppingBtn: Locator;
  readonly applyCouponInput:   Locator;
  readonly applyCouponButton:  Locator;
  readonly couponSuccessMsg:   Locator;
  readonly couponErrorMsg:     Locator;
  readonly updateCartButton:   Locator;
  readonly pageHeading:        Locator;

  constructor(page: Page) {
    super(page);

    this.cartContainer       = page.locator('.cart-page, .shopping-cart, #cart-container, table.cart').first();
    this.cartItems           = page.locator('.cart-item, tr.cart-row, .cart-product');
    this.emptyCartMessage    = page.locator('.empty-cart, .cart-empty, p:has-text("empty"), p:has-text("no items")').first();
    this.itemNames           = page.locator('.cart-item .product-name, .cart-row .item-name, td.product-name');
    this.itemPrices          = page.locator('.cart-item .price, .cart-row .price, td.unit-price');
    this.itemQuantityInputs  = page.locator('.cart-item input[type="number"], input.qty, td input[type="number"]');
    this.removeButtons       = page.locator('.remove-item, button[class*="remove"], a[class*="remove"], .delete-item');
    this.cartSubtotal        = page.locator('.cart-subtotal, .subtotal-value, span[class*="subtotal"]').first();
    this.cartTotal           = page.locator('.cart-total, .total-price, .order-total', { hasText: /total/i }).first();
    this.shippingCost        = page.locator('.shipping-cost, .delivery-cost, span[class*="shipping"]').first();
    this.checkoutButton      = page.locator('a:has-text("Checkout"), button:has-text("Checkout"), .checkout-btn').first();
    this.continueShoppingBtn = page.locator('a:has-text("Continue Shopping"), .continue-shopping').first();
    this.applyCouponInput    = page.locator('input[name*="coupon"], input[placeholder*="coupon"], #coupon-code').first();
    this.applyCouponButton   = page.locator('button:has-text("Apply"), .apply-coupon-btn').first();
    this.couponSuccessMsg    = page.locator('.coupon-success, .discount-applied').first();
    this.couponErrorMsg      = page.locator('.coupon-error, .invalid-coupon').first();
    this.updateCartButton    = page.locator('button:has-text("Update Cart"), .update-cart-btn').first();
    this.pageHeading         = page.locator('h1, h2, .page-title').first();
  }

  // ─── Navigation ────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    logger.info('Opening cart page');
    await this.navigate('/checkout/cart');
  }

  // ─── Getters ───────────────────────────────────────────────────────────────

  /**
   * Get the number of line items currently in the cart.
   */
  async getItemCount(): Promise<number> {
    try {
      return await this.cartItems.count();
    } catch {
      return 0;
    }
  }

  /**
   * Returns true if the cart is empty.
   */
  async isCartEmpty(): Promise<boolean> {
    const isEmpty = await this.emptyCartMessage.isVisible();
    if (isEmpty) return true;
    return (await this.getItemCount()) === 0;
  }

  /**
   * Collect all cart item details and return them as an array of CartItem objects.
   */
  async getAllCartItems(): Promise<CartItem[]> {
    logger.info('Collecting all cart items');
    const count = await this.cartItems.count();
    const items: CartItem[] = [];

    for (let i = 0; i < count; i++) {
      const row = this.cartItems.nth(i);
      const name     = (await row.locator('.product-name, .item-name, td:nth-child(1)').first().textContent() || '').trim();
      const price    = (await row.locator('.price, .unit-price, td:nth-child(2)').first().textContent() || '').trim();
      const qty      = (await row.locator('input[type="number"], .qty').first().inputValue().catch(() => '')).trim();
      const subtotal = (await row.locator('.subtotal, td:last-child').first().textContent() || '').trim();
      items.push({ name, price, quantity: qty, subtotal });
    }

    return items;
  }

  /**
   * Get the cart grand total text.
   */
  async getCartTotal(): Promise<string> {
    await this.waitForVisible(this.cartTotal);
    return this.getText(this.cartTotal);
  }

  /**
   * Get the cart subtotal text.
   */
  async getCartSubtotal(): Promise<string> {
    return this.getText(this.cartSubtotal);
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * Update the quantity of the item at the given index (0-based).
   */
  async updateItemQuantity(index: number, qty: number): Promise<void> {
    logger.info(`Updating item [${index}] quantity to: ${qty}`);
    const input = this.itemQuantityInputs.nth(index);
    await this.fillInput(input, qty.toString(), `Quantity [${index}]`);
    // Try updating the cart if there is an update button
    if (await this.updateCartButton.isVisible()) {
      await this.clickElement(this.updateCartButton, 'Update Cart');
    } else {
      await input.press('Enter');
    }
  }

  /**
   * Remove the cart item at the given index.
   */
  async removeItem(index: number): Promise<void> {
    logger.info(`Removing cart item at index: ${index}`);
    await this.clickElement(this.removeButtons.nth(index), `Remove item [${index}]`);
  }

  /**
   * Remove the first cart item whose name contains the given substring.
   */
  async removeItemByName(productName: string): Promise<void> {
    logger.info(`Removing cart item: "${productName}"`);
    const row = this.cartItems.filter({ hasText: productName }).first();
    await row.locator('.remove-item, button[class*="remove"], a[class*="remove"]').first().click();
  }

  /**
   * Apply a coupon / promo code.
   */
  async applyCoupon(code: string): Promise<void> {
    logger.info(`Applying coupon: "${code}"`);
    await this.fillInput(this.applyCouponInput, code, 'Coupon input');
    await this.clickElement(this.applyCouponButton, 'Apply Coupon');
  }

  /**
   * Click the "Proceed to Checkout" button.
   */
  async proceedToCheckout(): Promise<void> {
    logger.info('Proceeding to checkout');
    await this.clickElement(this.checkoutButton, 'Checkout button');
  }

  /**
   * Click "Continue Shopping" to go back to product browsing.
   */
  async continueShopping(): Promise<void> {
    await this.clickElement(this.continueShoppingBtn, 'Continue Shopping');
  }

  // ─── Verification ──────────────────────────────────────────────────────────

  async isLoaded(): Promise<void> {
    logger.info('Verifying cart page is loaded');
    await this.waitForVisible(this.cartContainer, 15_000);
  }
}
