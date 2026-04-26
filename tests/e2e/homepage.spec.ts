import { test, expect } from '../../fixtures/fixtures';
import { HomePage } from '../../pages/HomePage' // adjust path if needed
import { logStep } from '../../utils/logger';

test.describe('Home Page', () => {

  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);   // 

    await homePage.goto();
    await homePage.isLoaded();
  });

  test('TC-001: Homepage loads successfully @smoke @homepage',
    async ({ page }) => {

      logStep('Verify homepage loads and URL is correct');

      await expect(page).toHaveURL(/kapruka\.com/);
      await expect(page).not.toHaveURL(/error|404|500/);
    }
  );

  test('TC-002: Page title contains Kapruka',
    async () => {

      const title = await homePage.getTitle();
      expect(title.toLowerCase()).toContain('kapruka');
    }
  );

});