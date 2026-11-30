const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

  // Skip intro
  const skipBtn = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
  if (skipBtn) await skipBtn.click();
  else await page.keyboard.press('Escape');

  await page.waitForSelector('header', { timeout: 5000 });
  await page.waitForTimeout(600);

  const destDir = 'C:/Users/Admin/.gemini/antigravity/brain/668964b0-10f2-4129-9179-876ea81e0256';

  // 1. Capture full viewport
  await page.screenshot({ path: path.join(destDir, '20_enlarged_header_full.png') });

  // 2. Capture cropped header only
  const header = await page.$('header');
  if (header) {
    await header.screenshot({ path: path.join(destDir, '21_enlarged_header_crop.png') });
  }

  // 3. Scrolled state
  await page.evaluate(() => window.scrollTo({ top: 250, behavior: 'instant' }));
  await page.waitForTimeout(400);
  if (header) {
    await header.screenshot({ path: path.join(destDir, '22_enlarged_header_scrolled.png') });
  }

  console.log('Successfully saved enlarged header screenshots!');
  await browser.close();
})();
