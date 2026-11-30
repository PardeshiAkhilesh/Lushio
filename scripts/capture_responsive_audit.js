const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const destDir = 'C:/Users/Admin/.gemini/antigravity/brain/668964b0-10f2-4129-9179-876ea81e0256/baselines';
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const viewports = [
  { name: 'desktop_1920', width: 1920, height: 1080, isMobile: false },
  { name: 'laptop_1440', width: 1440, height: 900, isMobile: false },
  { name: 'laptop_1280', width: 1280, height: 800, isMobile: false },
  { name: 'tablet_1024_land', width: 1024, height: 768, isMobile: false },
  { name: 'tablet_768_port', width: 768, height: 1024, isMobile: false },
  { name: 'mobile_412_android', width: 412, height: 915, isMobile: true },
  { name: 'mobile_390_iphone', width: 390, height: 844, isMobile: true },
  { name: 'mobile_375', width: 375, height: 667, isMobile: true },
  { name: 'mobile_320_se', width: 320, height: 568, isMobile: true },
];

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  for (const vp of viewports) {
    console.log(`Auditing viewport: ${vp.name} (${vp.width}x${vp.height})...`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.isMobile,
      hasTouch: vp.isMobile,
    });
    const page = await context.newPage();

    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    
    // Skip intro
    const skipBtn = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
    if (skipBtn) await skipBtn.click();
    else await page.keyboard.press('Escape');

    await page.waitForTimeout(600);

    // Capture Hero
    await page.screenshot({ path: path.join(destDir, `${vp.name}_01_hero.png`) });

    // Capture Header cropped
    const header = await page.$('header');
    if (header) {
      await header.screenshot({ path: path.join(destDir, `${vp.name}_02_header.png`) });
    }

    // Scroll to Product Catalog
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${vp.name}_03_catalog.png`) });

    // Scroll to WhatsInside
    await page.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${vp.name}_04_whatsinside.png`) });

    // Scroll to FAQ & Lifestyle
    await page.evaluate(() => window.scrollTo({ top: 2400, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${vp.name}_05_lifestyle.png`) });

    // Scroll to Footer
    await page.evaluate(() => window.scrollTo({ top: 3400, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${vp.name}_06_footer.png`) });

    await context.close();
  }

  await browser.close();
  console.log('All baseline screenshots captured successfully!');
})();
