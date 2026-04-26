/**
 * pages/ProductDetailPage.ts
 * Page Object for individual product detail pages on Kapruka.
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export class ProductDetailPage extends BasePage {
  // ─── Locators ──────────────────────────────────────────────────────────────
  readonly productTitle:       Locator;
  readonly productPrice:       Locator;
  readonly productImage:       Locator;
  readonly productDescription: Locator;
  readonly quantityInput:      Locator;
  readonly increaseQtyBtn:     Locator;
  readonly decreaseQtyBtn:     Locator;
  readonly addToCartButton:    Locator;
  readonly buyNowButton:       Locator;
  readonly wishlistButton:     Locator;
  readonly breadcrumb:         Locator;
  readonly stockStatus:        Locator;
  readonly productSKU:         Locator;
  readonly deliveryInfo:       Locator;
  readonly ratingStars:        Locator;
  readonly reviewCount:        Locator;
  readonly thumbnailImages:    Locator;
  readonly successNotification: Locator;
  readonly relatedProducts:    Locator;

  constructor(page: Page) {
    super(page);

    this.productTitle        = page.locator('h1.product-title, h1[class*="product"], .product-name h1, h1').first();
    this.productPrice        = page.locator('.product-price, .price, span[class*="price"]').first();
    this.productImage        = page.locator('.product-image img, .main-image img, #product-image').first();
    this.productDescription  = page.locator('.product-description, .description, #product-desc').first();
    this.quantityInput       = page.locator('input[type="number"][name*="qty"], input.qty, input[id*="quantity"]').first();
    this.increaseQtyBtn      = page.locator('button[class*="increase"], button[aria-label*="increase"], .qty-plus').first();
    this.decreaseQtyBtn      = page.locator('button[class*="decrease"], button[aria-label*="decrease"], .qty-minus').first();
    this.addToCartButton     = page.locator('button:has-text("Add to Cart"), .add-to-cart-btn, #addToCart').first();
    this.buyNowButton        = page.locator('button:has-text("Buy Now"), .buy-now-btn').first();
    this.wishlistButton      = page.locator('button[class*="wishlist"], .add-to-wishlist, button[aria-label*="wishlist"]').first();
    this.breadcrumb          = page.locator('.breadcrumb, nav[aria-label="breadcrumb"], ol.breadcrumb').first();
    this.stockStatus         = page.locator('.stock-status, .availability, [class*="stock"]').first();
    this.productSKU          = page.locator('.product-sku, .sku, span[class*="sku"]').first();
    this.deliveryInfo        = page.locator('.delivery-info, .shipping-info, [class*="delivery"]').first();
    this.ratingStars         = page.locator('.rating, .stars, [class*="rating"]').first();
    this.reviewCount         = page.locator('.review-count, span[class*="review"]').first();
    this.thumbnailImages     = page.locator('.product-thumbnails img, .thumb-images img');
    this.successNotification = page.locator('.success-message, .notification, .toast, [class*="success"]').first();
    this.relatedProducts     = page.locator('.related-products .product-item, .you-may-also-like .product-card');
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * Set the product quantity via the input field.
   */
  async setQuantity(qty: number): Promise<void> {
    logger.info(`Setting product quantity to: ${qty}`);
    await this.fillInput(this.quantityInput, qty.toString(), 'Quantity input');
  }

  /**
   * Increase quantity by clicking the "+" button n times.
   */
  async increaseQuantity(times = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.clickElement(this.increaseQtyBtn, 'Increase quantity');
    }
  }

  /**
   * Click "Add to Cart" and wait for the success notification.
   */
  async addToCart(): Promise<void> {
    logger.info('Adding product to cart');
    await this.clickElement(this.addToCartButton, 'Add to Cart');
    try {
      await this.waitForVisible(this.successNotification, 5_000);
    } catch {
      // Some pages may not show a notification — continue anyway
      logger.debug('Add to cart notification not detected — continuing');
    }
  }

  /**
   * Click a thumbnail image by index to change the main product image.
   */
  async clickThumbnail(index: number): Promise<void> {
    await this.thumbnailImages.nth(index).click();
  }

  // ─── Getters ───────────────────────────────────────────────────────────────

  async getProductTitle(): Promise<string> {
    return this.getText(this.productTitle);
  }

  async getProductPrice(): Promise<string> {
    return this.getText(this.productPrice);
  }

  async getCurrentQuantity(): Promise<string> {
    return this.getInputValue(this.quantityInput);
  }

  async isInStock(): Promise<boolean> {
    try {
      const status = await this.getText(this.stockStatus);
      return status.toLowerCase().includes('in stock') || status.toLowerCase().includes('available');
    } catch {
      return true; // default to true if stock status element not found
    }
  }

  // ─── Verification ──────────────────────────────────────────────────────────

  async isLoaded(): Promise<void> {
    logger.info('Verifying product detail page is loaded');
    await this.waitForVisible(this.productTitle, 15_000);
    await this.waitForVisible(this.addToCartButton, 15_000);
  }
}
