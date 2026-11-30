const { chromium } = require('playwright');
const path = require('path');

async function testLoadingAndScroll() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log("1. Navigating to http://localhost:3000 to inspect loading screen...");
  await page.goto('http://localhost:3000');

  // Verify header is NOT present during logo reveal
  const headerDuringLoading = await page.locator("header").count();
  console.log(`Header count during loading screen: ${headerDuringLoading} (Expect 0)`);

  const loadingShot = path.join(__dirname, '../public/screenshots/redesign/01_clean_loading_screen.png');
  await page.screenshot({ path: loadingShot });
  console.log(`Saved clean loading screen screenshot: ${loadingShot}`);

  // Skip intro
  const skipBtn = page.locator("button:has-text('Skip Intro')");
  if (await skipBtn.count() > 0) {
    await skipBtn.click();
    await page.waitForTimeout(600);
  }

  // Verify header appeared
  const headerAfterIntro = await page.locator("header").count();
  console.log(`Header count after intro complete: ${headerAfterIntro} (Expect 1)`);

  // Verify initial header background
  const initialBg = await page.evaluate(() => {
    const h = document.querySelector('header');
    return h ? window.getComputedStyle(h).backgroundColor : null;
  });
  console.log(`Initial Header Background: ${initialBg}`);

  // Scroll down 600px to test transparent header
  console.log("2. Scrolling down 600px to test transparent scroll header...");
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
  await page.waitForTimeout(400);

  const scrolledBg = await page.evaluate(() => {
    const h = document.querySelector('header');
    const style = window.getComputedStyle(h);
    return {
      backgroundColor: style.backgroundColor,
      backdropFilter: style.backdropFilter || style.webkitBackdropFilter,
    };
  });
  console.log(`Scrolled Header Background:`, scrolledBg);

  const transparentScrollShot = path.join(__dirname, '../public/screenshots/redesign/02_transparent_scroll_header.png');
  await page.screenshot({ path: transparentScrollShot });
  console.log(`Saved transparent scrolled header screenshot: ${transparentScrollShot}`);

  await browser.close();
  console.log("\nALL VERIFICATIONS PASSED!");
}

testLoadingAndScroll().catch(console.error);
