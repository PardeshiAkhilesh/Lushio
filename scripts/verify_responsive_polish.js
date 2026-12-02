const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const destDir = 'C:/Users/Admin/.gemini/antigravity/brain/668964b0-10f2-4129-9179-876ea81e0256/verified_responsive';
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const testCases = [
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

  const report = [];

  for (const tc of testCases) {
    console.log(`Verifying: ${tc.name} (${tc.width}x${tc.height})...`);
    const context = await browser.newContext({
      viewport: { width: tc.width, height: tc.height },
      isMobile: tc.isMobile,
      hasTouch: tc.isMobile,
    });
    const page = await context.newPage();

    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

    // Skip intro
    const skipBtn = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
    if (skipBtn) await skipBtn.click();
    else await page.keyboard.press('Escape');
    await page.waitForTimeout(600);

    // 1. Audit Header
    const headerBox = await page.$eval('header', (el) => {
      const rect = el.getBoundingClientRect();
      const logo = el.querySelector('a img');
      const logoRect = logo ? logo.getBoundingClientRect() : null;
      const searchBtn = el.querySelector('button[aria-label="Search products"]');
      const searchRect = searchBtn ? searchBtn.getBoundingClientRect() : null;
      const menuBtn = el.querySelector('button[aria-label="Toggle Navigation Menu"]');
      const menuRect = menuBtn ? menuBtn.getBoundingClientRect() : null;

      let overlaps = false;
      if (logoRect && searchRect) {
        if (logoRect.right > searchRect.left) overlaps = true;
      }
      if (logoRect && menuRect && window.getComputedStyle(menuBtn).display !== 'none') {
        if (logoRect.left < menuRect.right) overlaps = true;
      }

      return {
        height: rect.height,
        logoWidth: logoRect ? logoRect.width : 0,
        logoHeight: logoRect ? logoRect.height : 0,
        overlaps,
      };
    });

    // 2. Audit Horizontal Overflow
    const overflow = await page.evaluate(() => {
      const docW = document.documentElement.offsetWidth;
      const scrollW = document.documentElement.scrollWidth;
      return scrollW - docW;
    });

    // 3. Capture Hero View
    await page.screenshot({ path: path.join(destDir, `${tc.name}_hero.png`) });

    // 4. Capture Header Cropped
    const headerEl = await page.$('header');
    if (headerEl) {
      await headerEl.screenshot({ path: path.join(destDir, `${tc.name}_header.png`) });
    }

    // 5. Scroll slightly to test Scrolled Header
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
    await page.waitForTimeout(300);
    if (headerEl) {
      await headerEl.screenshot({ path: path.join(destDir, `${tc.name}_header_scrolled.png`) });
    }

    // 6. Scroll to Product Catalog
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${tc.name}_catalog.png`) });

    // 7. Scroll to Multilayer Parallax
    await page.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${tc.name}_parallax.png`) });

    // 8. Scroll to Lifestyle Pinned Section
    await page.evaluate(() => window.scrollTo({ top: 2500, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${tc.name}_lifestyle.png`) });

    // 9. Scroll to Footer
    await page.evaluate(() => window.scrollTo({ top: 3500, behavior: 'instant' }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(destDir, `${tc.name}_footer.png`) });

    report.push({
      viewport: tc.name,
      dimensions: `${tc.width}x${tc.height}`,
      headerLogoOverlaps: headerBox.overlaps,
      logoSize: `${Math.round(headerBox.logoWidth)}x${Math.round(headerBox.logoHeight)}`,
      overflowDiff: overflow,
    });

    await context.close();
  }

  // Also test Drawers on narrowest mobile (320px)
  console.log('Verifying drawers and modals at 320px...');
  const mobileContext = await browser.newContext({
    viewport: { width: 320, height: 568 },
    isMobile: true,
    hasTouch: true,
  });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  const skipBtn = await mobilePage.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
  if (skipBtn) await skipBtn.click();
  else await mobilePage.keyboard.press('Escape');
  await mobilePage.waitForTimeout(600);

  // Open Cart Drawer
  const bagBtn = await mobilePage.waitForSelector('button[aria-label*="Shopping Bag"]');
  if (bagBtn) {
    await bagBtn.click();
    await mobilePage.waitForTimeout(400);
    await mobilePage.screenshot({ path: path.join(destDir, 'mobile_320_cart_drawer.png') });
    // Close Cart Drawer before opening other items
    const closeBtn = await mobilePage.waitForSelector('button[aria-label="Close Bag"]');
    if (closeBtn) await closeBtn.click();
    else await mobilePage.keyboard.press('Escape');
    await mobilePage.waitForTimeout(400);
  }

  // Open Search Bar
  const searchBtn = await mobilePage.waitForSelector('button[aria-label="Search products"]');
  if (searchBtn) {
    await searchBtn.click();
    await mobilePage.waitForTimeout(300);
    await mobilePage.screenshot({ path: path.join(destDir, 'mobile_320_search_open.png') });
    // Close Search
    await mobilePage.keyboard.press('Escape');
    await mobilePage.waitForTimeout(300);
  }

  // Open Mobile Nav Menu
  const menuBtn = await mobilePage.waitForSelector('button[aria-label="Toggle Navigation Menu"]');
  if (menuBtn) {
    await menuBtn.click();
    await mobilePage.waitForTimeout(300);
    await mobilePage.screenshot({ path: path.join(destDir, 'mobile_320_mobile_menu.png') });
  }

  await mobileContext.close();
  await browser.close();

  console.log('\n===== RESPONSIVE POLISH VERIFICATION REPORT =====');
  console.table(report);
})();
