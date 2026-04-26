/**
 * pages/SearchPage.ts
 * Page Object for the Kapruka search results and product listing pages.
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';

export interface ProductInfo {
  name: string;
  price: string;
  index: number;
}

export class SearchPage extends BasePage {
  // ─── Locators ──────────────────────────────────────────────────────────────
  readonly searchResultsContainer: Locator;
  readonly productItems:           Locator;
  readonly productNames:           Locator;
  readonly productPrices:          Locator;
  readonly productImages:          Locator;
  readonly addToCartButtons:       Locator;
  readonly noResultsMessage:       Locator;
  readonly resultCountText:        Locator;
  readonly sortDropdown:           Locator;
  readonly filterPanel:            Locator;
  readonly filterCheckboxes:       Locator;
  readonly paginationNext:         Locator;
  readonly paginationPrev:         Locator;
  readonly loadingSpinner:         Locator;
  readonly breadcrumb:             Locator;
  readonly activeFilters:          Locator;
  readonly searchKeywordDisplay:   Locator;

  constructor(page: Page) {
    super(page);

    this.searchResultsContainer = page.locator('.search-results, .product-list, .products-grid, #search-results').first();
    this.productItems           = page.locator('.product-item, .product-card, .item-card, .product');
    this.productNames           = page.locator('.product-item .product-name, .product-card .name, .item-title');
    this.productPrices          = page.locator('.product-item .price, .product-card .price, .item-price');
    this.productImages          = page.locator('.product-item img, .product-card img');
    this.addToCartButtons       = page.locator('button:has-text("Add to Cart"), .add-to-cart, button[class*="addToCart"]');
    this.noResultsMessage       = page.locator('.no-results, .empty-results, p:has-text("No results"), p:has-text("no products")').first();
    this.resultCountText        = page.locator('.result-count, .items-count, span[class*="result-count"]').first();
    this.sortDropdown           = page.locator('select[name*="sort"], .sort-by select, #sort-select').first();
    this.filterPanel            = page.locator('.filter-panel, .sidebar-filter, aside[class*="filter"]').first();
    this.filterCheckboxes       = page.locator('.filter-panel input[type="checkbox"]');
    this.paginationNext         = page.locator('.pagination .next, a[aria-label="Next"], .pager-next').first();
    this.paginationPrev         = page.locator('.pagination .prev, a[aria-label="Previous"], .pager-prev').first();
    this.loadingSpinner         = page.locator('.loading, .spinner, [class*="loading"]').first();
    this.breadcrumb             = page.locator('.breadcrumb, nav[aria-label="breadcrumb"]').first();
    this.activeFilters          = page.locator('.active-filter, .selected-filter, .filter-tag');
    this.searchKeywordDisplay   = page.locator('.search-query, .search-term, h1[class*="search"]').first();
  }

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * Wait for the search results to finish loading.
   */
  async waitForResults(): Promise<void> {
    logger.info('Waiting for search results to load');
    // Hide spinner if present
    try {
      await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 5_000 });
    } catch {
      // Spinner may not exist — that's fine
    }
    await this.searchResultsContainer.waitFor({ state: 'visible', timeout: 15_000 });
  }

  /**
   * Get the total count of product items visible on the results page.
   */
  async getProductCount(): Promise<number> {
    await this.waitForResults();
    return this.productItems.count();
  }

  /**
   * Get an array of product names from the results page.
   */
  async getAllProductNames(): Promise<string[]> {
    await this.waitForResults();
    return this.productNames.evaluateAll((els) =>
      els.map((el) => el.textContent?.trim() || '')
    );
  }

  /**
   * Get product info (name + price) for every result card.
   */
  async getAllProductInfo(): Promise<ProductInfo[]> {
    await this.waitForResults();
    const count = await this.productItems.count();
    const products: ProductInfo[] = [];

    for (let i = 0; i < count; i++) {
      const item  = this.productItems.nth(i);
      const name  = (await item.locator('.product-name, .name, h3, h4').first().textContent() || '').trim();
      const price = (await item.locator('.price, .product-price').first().textContent() || '').trim();
      products.push({ name, price, index: i });
    }

    return products;
  }

  /**
   * Click "Add to Cart" for the product at the given index (0-based).
   */
  async addProductToCartByIndex(index: number): Promise<void> {
    logger.info(`Adding product at index ${index} to cart`);
    const btn = this.addToCartButtons.nth(index);
    await this.scrollToElement(btn);
    await this.clickElement(btn, `Add to Cart [${index}]`);
  }

  /**
   * Click "Add to Cart" for a product that matches the given name substring.
   */
  async addProductToCartByName(productName: string): Promise<void> {
    logger.info(`Adding product "${productName}" to cart`);
    const product = this.productItems.filter({ hasText: productName }).first();
    const btn = product.locator('button:has-text("Add to Cart"), .add-to-cart').first();
    await this.scrollToElement(btn);
    await this.clickElement(btn, `Add to Cart for "${productName}"`);
  }

  /**
   * Click the first product card to go to its detail page.
   */
  async clickFirstProduct(): Promise<void> {
    logger.info('Clicking first product in results');
    await this.productItems.first().click();
  }

  /**
   * Click on a specific product by name.
   */
  async clickProductByName(name: string): Promise<void> {
    logger.info(`Clicking product: "${name}"`);
    await this.productItems
      .filter({ hasText: name })
      .first()
      .click();
  }

  /**
   * Sort the results by the given visible label (e.g. "Price: Low to High").
   */
  async sortBy(optionLabel: string): Promise<void> {
    logger.info(`Sorting by: "${optionLabel}"`);
    await this.selectByText(this.sortDropdown, optionLabel);
    await this.waitForResults();
  }

  /**
   * Apply a filter by checking the checkbox with the given label.
   */
  async applyFilter(filterLabel: string): Promise<void> {
    logger.info(`Applying filter: "${filterLabel}"`);
    const checkbox = this.filterPanel
      .locator(`label:has-text("${filterLabel}") input, input[value*="${filterLabel}"]`)
      .first();
    await checkbox.check();
    await this.waitForResults();
  }

  /**
   * Go to the next pagination page.
   */
  async goToNextPage(): Promise<void> {
    logger.info('Navigating to next page of results');
    await this.clickElement(this.paginationNext, 'Pagination Next');
    await this.waitForResults();
  }

  // ─── Getters ───────────────────────────────────────────────────────────────

  /**
   * Returns true if the "no results" message is visible.
   */
  async hasNoResults(): Promise<boolean> {
    return this.noResultsMessage.isVisible();
  }

  /**
   * Get the result count text (e.g. "Showing 1–20 of 45 results").
   */
  async getResultCountText(): Promise<string> {
    return this.getText(this.resultCountText);
  }

  // ─── Verification ──────────────────────────────────────────────────────────

  async isLoaded(): Promise<void> {
    logger.info('Verifying search results page is loaded');
    await this.waitForResults();
  }
}
