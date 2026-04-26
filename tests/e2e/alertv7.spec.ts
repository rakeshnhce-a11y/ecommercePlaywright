import {test, expect} from '@playwright/test';
import path from 'path';

test('Handle alert popup', async ({page}) => {

    await page.goto('https://the-internet.herokuapp.com/download');
const downloadPromise = page.waitForEvent('download');
await page.click('text=some-file.txt');
const download = await downloadPromise;
  // 👉 Define folder path
  const filePath = path.join('C:\\1img', download.suggestedFilename());

  // 👉 Save file
  await download.saveAs(filePath);

  console.log('File saved at:', filePath);
});

//Playwright may need to wait for element, resolve locator, DOM
//frameLocator() - saving a phone contact
//ocator.textcontent() - 10 0 calling your contact