const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000');
  const skip = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
  if (skip) await skip.click();
  await page.waitForTimeout(600);

  const headerHtml = await page.$eval('header', (el) => el.innerHTML);
  console.log('Header innerHTML:');
  console.log(headerHtml);

  await browser.close();
})();
