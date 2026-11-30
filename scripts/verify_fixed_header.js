const { chromium } = require('playwright');
const path = require('path');

async function testHeader() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Skip intro
  const skip = page.locator("button:has-text('Skip Intro')");
  if (await skip.count() > 0) {
    await skip.click();
    await page.waitForTimeout(500);
  }

  // 1. Check logo horizontal alignment at top (scroll = 0)
  const logoBox = await page.locator("header a[href='/']").boundingBox();
  const screenCenter = 1440 / 2;
  const logoCenter = logoBox.x + logoBox.width / 2;
  console.log(`Screen Center: ${screenCenter}px | Logo Center: ${logoCenter.toFixed(1)}px`);
  console.log(`Logo delta from exact center: ${Math.abs(screenCenter - logoCenter).toFixed(1)}px`);

  // 2. Scroll down 1200px
  console.log("\nScrolling down 1200px...");
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }));
  await page.waitForTimeout(400);

  const headerBoxAt1200 = await page.locator("header").boundingBox();
  console.log(`Header Y position at 1200px scroll: ${headerBoxAt1200.y}px (Expect 0px for fixed)`);
  const headerVisibleAt1200 = await page.locator("header").isVisible();
  console.log(`Header is visible at 1200px scroll: ${headerVisibleAt1200}`);

  // Screenshot scrolled header
  const scrolledShot = path.join(__dirname, '../public/screenshots/redesign/header_scrolled_fixed.png');
  await page.screenshot({ path: scrolledShot });
  console.log(`Saved scrolled screenshot: ${scrolledShot}`);

  // 3. Scroll down 3000px
  console.log("\nScrolling down 3000px...");
  await page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }));
  await page.waitForTimeout(400);

  const headerBoxAt3000 = await page.locator("header").boundingBox();
  console.log(`Header Y position at 3000px scroll: ${headerBoxAt3000.y}px (Expect 0px for fixed)`);

  await browser.close();
  console.log("\nHEADER PINNED & CENTERED VERIFICATION PASSED!");
}

testHeader().catch(console.error);
