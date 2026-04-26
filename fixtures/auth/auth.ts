// saveAuth.ts
import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  await page.waitForURL('**/secure');

  // 🔥 important debug
  console.log(await page.context().cookies());

  await context.storageState({ path: 'auth.json' });

  console.log('✅ auth.json created');

  await browser.close();
})();