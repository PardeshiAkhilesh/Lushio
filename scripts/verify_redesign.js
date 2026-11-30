const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function run() {
  console.log("=== STARTING LUSHIO REDESIGN PASS VERIFICATION ===");
  const outDir = path.join(__dirname, '../public/screenshots/redesign');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });
  let consoleErrors = [];

  // Helper to test viewport
  async function testViewport(width, height, label, reducedMotion = false) {
    console.log(`\n--- Testing ${label} (${width}x${height}, reducedMotion: ${reducedMotion}) ---`);
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
    });
    const page = await context.newPage();

    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.error(`[Console Error] ${msg.text()}`);
        consoleErrors.push({ viewport: label, text: msg.text() });
      }
    });

    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

    // Skip logo reveal if present
    const skipBtn = page.locator("button:has-text('Skip Intro')");
    if (await skipBtn.count() > 0) {
      await skipBtn.click();
      await page.waitForTimeout(600);
    }

    // Capture Hero
    const heroShot = path.join(outDir, `${label}_01_hero.png`);
    await page.screenshot({ path: heroShot });
    console.log(`Saved screenshot: ${heroShot}`);

    // Verify Fonts applied
    const fontDisplay = await page.evaluate(() => {
      const el = document.querySelector('.font-display');
      return el ? window.getComputedStyle(el).fontFamily : null;
    });
    console.log(`Computed font-display family: ${fontDisplay}`);

    // If 1440, test interactions
    if (width === 1440 && !reducedMotion) {
      // 1. Test "Shop NOVA" Lime CTA opening Slide-Up Panel
      console.log("Testing 'Shop NOVA' slide-up panel...");
      const shopBtn = page.locator("button:has-text('Shop NOVA')");
      await shopBtn.click();
      await page.waitForTimeout(400);

      const panelShot = path.join(outDir, `1440_02_slide_panel.png`);
      await page.screenshot({ path: panelShot });
      console.log(`Saved screenshot: ${panelShot}`);

      // Add to bag from slide panel
      const addBagBtn = page.locator("button:has-text('Add to Bag')");
      await addBagBtn.click();
      await page.waitForTimeout(1400);

      // Verify bag count
      const bagCount = await page.locator("header span:has-text('1')").count();
      console.log(`Bag count indicator detected: ${bagCount > 0}`);

      // Close shopping bag if opened
      const closeBagBtn = page.locator("button[aria-label='Close Bag']");
      if (await closeBagBtn.count() > 0) {
        await closeBagBtn.click();
        await page.waitForTimeout(400);
      }

      // 2. Test Foliage / Bloom Switcher
      console.log("Testing Bloom mode switch...");
      const bloomBtn = page.locator("button:has-text('Bloom')");
      await bloomBtn.click();
      await page.waitForTimeout(900);

      const bloomShot = path.join(outDir, `1440_03_bloom_hero.png`);
      await page.screenshot({ path: bloomShot });
      console.log(`Saved screenshot: ${bloomShot}`);

      // Switch back to Foliage
      const foliageBtn = page.locator("button:has-text('Foliage')");
      await foliageBtn.click();
      await page.waitForTimeout(900);

      // Scroll and capture sections
      console.log("Scrolling through sections to capture full experience...");
      await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, `1440_04_parallax.png`) });

      await page.evaluate(() => window.scrollTo({ top: 1800, behavior: 'instant' }));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, `1440_05_catalog.png`) });

      await page.evaluate(() => window.scrollTo({ top: 2700, behavior: 'instant' }));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, `1440_06_formulation.png`) });

      await page.evaluate(() => window.scrollTo({ top: 3800, behavior: 'instant' }));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, `1440_07_lifestyle_pinned.png`) });

      await page.evaluate(() => window.scrollTo({ top: 5000, behavior: 'instant' }));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, `1440_08_faq_footer.png`) });

      // Test FAQ accordion
      const firstFaq = page.locator("button:has-text('Is NOVA Seaweed Spray ready to use')");
      await firstFaq.click();
      await page.waitForTimeout(400);
      console.log("FAQ accordion expansion tested.");
    }

    await context.close();
  }

  // Run tests
  await testViewport(1440, 900, 'desktop_1440');
  await testViewport(1024, 768, 'tablet_1024');
  await testViewport(375, 812, 'mobile_375');
  await testViewport(1440, 900, 'reduced_motion', true);

  await browser.close();

  console.log("\n=== QA VERIFICATION SUMMARY ===");
  console.log(`Total console errors: ${consoleErrors.length}`);
  if (consoleErrors.length > 0) {
    console.error("Errors encountered:", consoleErrors);
    process.exit(1);
  } else {
    console.log("ALL CHECKS PASSED WITH 0 CONSOLE ERRORS!");
  }
}

run().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
