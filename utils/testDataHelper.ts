/**
 * utils/testDataHelper.ts
 * Utilities for reading and manipulating test data files.
 */

import * as fs from 'fs';
import * as path from 'path';

const TEST_DATA_DIR = path.resolve(__dirname, '../test-data');

/**
 * Read and parse a JSON test data file by name (relative to /test-data/).
 * Example: readTestData('users.json')
 */
export function readTestData<T = unknown>(fileName: string): T {
  const filePath = path.join(TEST_DATA_DIR, fileName);

  if (!fs.existsSync(filePath)) {
    throw new Error(`[TestDataHelper] File not found: ${filePath}`);
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(content) as T;
}

/**
 * Generate a unique email address for test registration flows.
 */
export function generateUniqueEmail(prefix = 'testuser'): string {
  return `${prefix}+${Date.now()}@mailinator.com`;
}

/**
 * Generate a random string of given length using alphanumeric characters.
 */
export function randomString(length = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join('');
}

/**
 * Generate a random integer between min and max (inclusive).
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Format a price string (e.g. "Rs. 1,500.00") to a float for comparison.
 */
export function parsePrice(priceText: string): number {
  const numeric = priceText.replace(/[^0-9.]/g, '');
  return parseFloat(numeric) || 0;
}
