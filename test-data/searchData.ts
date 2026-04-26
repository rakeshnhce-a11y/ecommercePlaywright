/**
 * test-data/searchData.ts
 * Search keyword test data for Kapruka.
 */

export const searchData = {
  /** A broad query that should always return results on Kapruka */
  validQuery: 'cake',

  /** A query with a specific product keyword */
  specificQuery: 'chocolate cake',

  /** Queries used in parametrised category tests */
  categoryKeywords: [
    'flowers',
    'birthday cake',
    'electronics',
    'gift',
    'wine',
  ],

  /** A query unlikely to match anything real */
  invalidQuery: `zzznoresult_xxy_${Date.now()}`,

  /** Special-character edge-case query */
  specialCharsQuery: '<script>alert(1)</script>',

  /** Query with leading/trailing whitespace */
  whitespaceQuery: '  cake  ',
};

/** Price range for validation tests */
export const priceRange = {
  min: 0,
  max: 100_000,
};
