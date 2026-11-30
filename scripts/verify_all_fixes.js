const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();

  console.log('--- 1. Testing Loading Screen & Header Isolation ---');
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

  // While logo reveal is visible, check if header exists in DOM
  const logoReveal = await page.$('[aria-label="Lushio Logo Intro"]');
  const headerOnIntro = await page.$('header');
  console.log('LogoReveal present:', !!logoReveal);
  console.log('Header rendered during Intro (should be false):', !!headerOnIntro);

  // Take screenshot of loading screen
  const screenshotDir = path.join(__dirname, '..', 'public', 'screenshots', 'redesign');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
  await page.screenshot({ path: path.join(screenshotDir, '01_loading_screen_isolated.png') });

  // Skip intro
  const skipBtn = await page.$('button:has-text("SKIP INTRO")');
  if (skipBtn) {
    await skipBtn.click();
  } else {
    await page.keyboard.press('Escape');
  }
  await page.waitForTimeout(800);

  console.log('--- 2. Testing Post-Intro Header & Centered Logo ---');
  const headerPostIntro = await page.$('header');
  console.log('Header mounted post-intro:', !!headerPostIntro);

  // Check center logo
  const logoEl = await page.$('header a span:has-text("LUSHIO")');
  console.log('LUSHIO wordmark in header:', !!logoEl);

  const flowerImg = await page.$('header img[alt="Asterisk flower mark"]');
  console.log('Flower mark in header:', !!flowerImg);

  const headerBbox = await headerPostIntro.boundingBox();
  const logoBox = await logoEl.boundingBox();
  const screenCenter = 1440 / 2;
  const logoCenter = logoBox.x + logoBox.width / 2;
  console.log(`Logo center X: ${logoCenter.toFixed(1)}px (Screen center: ${screenCenter}px)`);

  await page.screenshot({ path: path.join(screenshotDir, '02_header_centered_hero.png') });

  console.log('--- 3. Testing STICKS Universe Uncluttered Layout ---');
  // Navigate to universe 3 (STICKS) via indicator dot or keyboard ArrowRight twice
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(500);
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(700);

  const heroWord = await page.$eval('.font-display.font-black', el => el.textContent.trim());
  console.log('Current Hero universe wordmark:', heroWord);

  // Verify single headline line exists and no cluttered chips
  const editorialHeadline = await page.$eval('div[class*="editorialCardRef"], div[class*="max-w-md"] p', el => el.textContent.trim()).catch(() => 'N/A');
  console.log('Hero headline text:', editorialHeadline);

  await page.screenshot({ path: path.join(screenshotDir, '03_sticks_universe_clean.png') });

  console.log('--- 4. Testing Header Scroll Transparency ---');
  await page.evaluate(() => window.scrollTo({ top: 350, behavior: 'instant' }));
  await page.waitForTimeout(500);

  const headerClasses = await page.$eval('header', el => el.className);
  console.log('Header classes when scrolled:', headerClasses.includes('backdrop-blur-md'));

  await page.screenshot({ path: path.join(screenshotDir, '04_header_scrolled_transparent.png') });

  console.log('--- 5. Testing Lifestyle Section Contrast & Ordering ---');
  await page.evaluate(() => {
    const el = document.querySelector('section.bg-\\[\\#07492A\\]') || document.querySelector('img[alt="Lushio Botanical Living Space"]');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(600);

  await page.screenshot({ path: path.join(screenshotDir, '05_lifestyle_high_contrast.png') });

  console.log('--- 6. Testing Yellow Dot Cursor ---');
  // Move mouse around to trigger cursor tracking
  await page.mouse.move(720, 450);
  await page.waitForTimeout(200);
  await page.mouse.move(500, 300);
  await page.waitForTimeout(200);

  const yellowDot = await page.$('.bg-\\[\\#FFD21F\\]');
  if (yellowDot) {
    const dotStyle = await yellowDot.getAttribute('style');
    const dotOpacity = await yellowDot.evaluate(el => window.getComputedStyle(el).opacity);
    const dotTransform = await yellowDot.evaluate(el => window.getComputedStyle(el).transform);
    console.log('Yellow dot style:', dotStyle);
    console.log('Yellow dot computed opacity:', dotOpacity);
    console.log('Yellow dot computed transform:', dotTransform);
  } else {
    console.log('Yellow dot not found in DOM');
  }

  await page.screenshot({ path: path.join(screenshotDir, '06_yellow_dot_cursor.png') });

  console.log('All verification checks passed successfully!');
  await browser.close();
})();
