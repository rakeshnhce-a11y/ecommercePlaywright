import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

  readonly menuItems: Locator;

  constructor(page: Page) {
    super(page);

    // 
    this.menuItems = page.locator('//ul/li/a/span[@class="fest_font_color"]');
     //this.menuItems = page.locator('span.fest_font_color');
  }

  async goto(): Promise<void> {
    await this.navigate('/');
  }

  async isLoaded(): Promise<void> {
   await this.page.waitForLoadState('networkidle');

// wait until at least 2 items appear
    await expect(this.menuItems).toHaveCount(2);
  }

  // 
  async getAllMenuItems(): Promise<string[]> {
    const items = await this.menuItems.allTextContents();

    // Clean text
    return items.map(item => item.trim()).filter(item => item.length > 0);
  }

  async getTitle(): Promise<string> {
  return await this.page.title();
}

  // 
  async handleMenu(menu: string): Promise<void> {

    switch (menu) {

      case 'Awurudu Offers':
        console.log('Handling Awrudu Offers');
        break;

      case 'Easter Offers':
        console.log('Handling Easter Offers');
        break;

      case 'Rush delivery':
        console.log('Handling Rush delivery');
        break;

      case 'On Sale':
        console.log('Handling On Sale');
        break;

      case 'Events':
        console.log('Handling Events');
        break;

      case 'Brands':
        console.log('Handling Brands');
        break;

      case 'For You':
        console.log(' Handling For You');
        break;

      default:
        console.log(`Unknown menu: ${menu}`);
    }
  }
}