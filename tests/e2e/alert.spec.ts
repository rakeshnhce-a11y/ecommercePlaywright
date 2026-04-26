import { test, expect } from '@playwright/test';

test('Handle alert popup', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Listen for alert
  page.on('dialog', async (dialog) => {
    console.log(dialog.message()); // prints alert text
    await dialog.accept(); // click OK
  });

  // Trigger alert
  await page.click('button[onclick="jsAlert()"]');

});