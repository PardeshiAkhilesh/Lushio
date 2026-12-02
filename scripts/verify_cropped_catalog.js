const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const destDir = 'C:/Users/Admin/.gemini/antigravity/brain/668964b0-10f2-4129-9179-876ea81e0256';
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  const skipBtn = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
  if (skipBtn) await skipBtn.click();
  await page.waitForTimeout(500);

  // Click Soil tab in ProductCatalog
  const soilBtn = await page.waitForSelector('#shop-catalog button:has-text("Soil")');
  await soilBtn.scrollIntoViewIfNeeded();
  await soilBtn.click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(destDir, 'verify_cropped_soil_cards.png') });

  // Visit Neem Guard product detail page
  await page.goto('http://localhost:3000/products/neem-guard-500ml', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(destDir, 'verify_product_detail_top.png') });

  await page.evaluate(() => window.scrollTo({ top: 750, behavior: 'instant' }));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(destDir, 'verify_product_detail_lower.png') });

  await browser.close();
  console.log('Captured cropped cards and product detail screenshots!');
})();
