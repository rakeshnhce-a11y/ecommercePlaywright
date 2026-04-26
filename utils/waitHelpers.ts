/**
 * utils/waitHelpers.ts
 * Reusable wait/polling utilities for Playwright tests.
 */

import { Page, Locator, expect } from '@playwright/test';
import { logger } from './logger';

/**
 * Poll a condition function until it returns true or the timeout is reached.
 *
 * @param condition  An async function that returns true when the condition is met.
 * @param timeout    Maximum wait time in milliseconds (default 15 000).
 * @param interval   How frequently to poll in milliseconds (default 500).
 * @param message    Description used in the timeout error message.
 */
export async function waitUntil(
  condition: () => Promise<boolean>,
  timeout  = 15_000,
  interval = 500,
  message  = 'Condition was not met'
): Promise<void> {
  const start = Date.now();

  while (Date.now() - start < timeout) {
    if (await condition()) return;
    await sleep(interval);
  }

  throw new Error(`[waitUntil] Timed out after ${timeout}ms — ${message}`);
}

/**
 * Wait for a network request matching the URL pattern to complete.
 */
export async function waitForRequest(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 15_000
): Promise<void> {
  logger.debug(`Waiting for request matching: ${urlPattern}`);
  await page.waitForRequest(urlPattern, { timeout });
}

/**
 * Wait for a network response matching the URL pattern.
 */
export async function waitForResponse(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 15_000
): Promise<void> {
  logger.debug(`Waiting for response matching: ${urlPattern}`);
  await page.waitForResponse(urlPattern, { timeout });
}

/**
 * Simple promise-based sleep.
 */
export async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Wait for a locator's text content to match the expected string.
 */
export async function waitForText(
  locator: Locator,
  expected: string,
  timeout = 10_000
): Promise<void> {
  await expect(locator).toContainText(expected, { timeout });
}

/**
 * Wait for an element's count to reach the expected number.
 */
export async function waitForElementCount(
  locator: Locator,
  count: number,
  timeout = 10_000
): Promise<void> {
  await expect(locator).toHaveCount(count, { timeout });
}

/**
 * Wait for the page URL to contain the given substring.
 */
export async function waitForURLContains(
  page: Page,
  substring: string,
  timeout = 15_000
): Promise<void> {
  await expect(page).toHaveURL(new RegExp(substring), { timeout });
}

/**
 * Retry an async action up to maxAttempts times with a delay between retries.
 */
export async function retryAction<T>(
  action: () => Promise<T>,
  maxAttempts = 3,
  delayMs     = 1_000,
  description = 'action'
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      logger.debug(`${description} — attempt ${attempt}/${maxAttempts}`);
      return await action();
    } catch (err) {
      lastError = err;
      logger.warn(`${description} failed on attempt ${attempt}: ${(err as Error).message}`);
      if (attempt < maxAttempts) await sleep(delayMs);
    }
  }

  throw new Error(
    `[retryAction] "${description}" failed after ${maxAttempts} attempts. ` +
    `Last error: ${(lastError as Error).message}`
  );
}

/**
 * Wait for the page network to be fully idle.
 */
export async function waitForNetworkIdle(page: Page, timeout = 10_000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}
