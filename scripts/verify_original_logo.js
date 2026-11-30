const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const destDir = 'C:/Users/Admin/.gemini/antigravity/brain/668964b0-10f2-4129-9179-876ea81e0256';

  console.log('--- 1. Testing Original Logo on LogoReveal Intro ---');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(400);

  const introLogoImg = await page.$('[aria-label="Lushio Logo Intro"] img[src*="lushio_logo_dark.png"]');
  console.log('Original logo present in LogoReveal:', !!introLogoImg);
  await page.screenshot({ path: path.join(destDir, '10_intro_original_logo.png') });

  // Skip intro
  const skipBtn = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
  if (skipBtn) await skipBtn.click();
  else await page.keyboard.press('Escape');

  await page.waitForSelector('[aria-label="Lushio Logo Intro"]', { state: 'detached', timeout: 4000 });
  await page.waitForTimeout(600);

  console.log('--- 2. Testing Original Logo in Header ---');
  const headerLogoImg = await page.$('header img[src*="lushio_logo_dark.png"]');
  console.log('Original logo present in Header:', !!headerLogoImg);

  const headerBox = await page.$eval('header', el => el.getBoundingClientRect());
  const logoBox = await headerLogoImg.boundingBox();
  const screenCenter = 1440 / 2;
  const logoCenter = logoBox.x + logoBox.width / 2;
  console.log(`Header logo center X: ${logoCenter.toFixed(1)}px (Screen center: ${screenCenter}px)`);

  await page.screenshot({ path: path.join(destDir, '11_header_original_logo.png') });

  console.log('--- 3. Testing Original Logo in Scrolled Header ---');
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(destDir, '12_header_scrolled_original_logo.png') });

  console.log('--- 4. Testing Original Logo in Footer ---');
  await page.evaluate(() => {
    const footer = document.querySelector('footer');
    if (footer) footer.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(600);

  const footerLogoImg = await page.$('footer img[src*="lushio_logo_white.png"]');
  console.log('Original white logo present in Footer:', !!footerLogoImg);
  await page.screenshot({ path: path.join(destDir, '13_footer_original_logo.png') });

  console.log('--- 5. Testing Original Logo in Cart Drawer ---');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(400);

  const cartBtn = await page.$('header button[aria-label="Shopping Bag"]');
  if (cartBtn) {
    await cartBtn.click();
    await page.waitForTimeout(500);

    const drawerLogoImg = await page.$('[aria-label="Shopping Bag"] img[src*="lushio_logo_dark.png"]');
    console.log('Original logo present in Cart Drawer:', !!drawerLogoImg);
    await page.screenshot({ path: path.join(destDir, '14_cart_drawer_original_logo.png') });

    const closeBtn = await page.$('[aria-label="Close Bag"]');
    if (closeBtn) await closeBtn.click();
    await page.waitForTimeout(400);
  }

  console.log('--- 6. Testing Original Logo in Slide Panel ---');
  const shopBtn = await page.$('button:has-text("Shop NOVA")');
  if (shopBtn) {
    await shopBtn.click();
    await page.waitForTimeout(500);

    const panelLogoImg = await page.$('div.rounded-t-\\[36px\\] img[src*="lushio_logo_dark.png"]');
    console.log('Original logo present in Hero Slide Panel:', !!panelLogoImg);
    await page.screenshot({ path: path.join(destDir, '15_hero_slide_panel_original_logo.png') });
  }

  console.log('Verification completed successfully!');
  await browser.close();
})();
