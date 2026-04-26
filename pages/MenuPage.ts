import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class MenuPage extends BasePage {

  readonly menuItems: Locator;

  constructor(page: Page) {
  super(page);

  

  // ✅ FIXED locator
  this.menuItems = page.locator('span.fest_font_color');
}


  async goto(): Promise<void> {
    await this.navigate('/');
  }

  async isLoaded(): Promise<void> {
    await expect(this.menuItems.first()).toBeVisible();
  }

  // Get all menu items as array
  async getAllMenuItems(): Promise<string[]> {
    const items = await this.menuItems.allTextContents();

    // Clean text
    return items.map(item => item.trim()).filter(item => item.length > 0);
  }

  // Handle menu using switch
  async handleMenu(menu: string): Promise<void> {

    switch (menu) {

      case 'Awrudu Offers':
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
        console.log('Handling For You');
        break;

      default:
        console.log(`Unknown menu: ${menu}`);
    }
  }
}