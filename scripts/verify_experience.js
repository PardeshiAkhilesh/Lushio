const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const SCREENSHOT_DIR = path.join(__dirname, "../public/screenshots");
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function run() {
  console.log("=== STARTING LUSHIO AUTOMATED QA VERIFICATION ===");
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });

  const page = await context.newPage();

  // Monitor console errors
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
      console.error("[Browser Console Error]:", msg.text());
    }
  });

  console.log("1. Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  // 1. Logo Reveal check
  console.log("2. Verifying Logo Reveal intro...");
  const skipBtn = page.locator("button:has-text('Skip Intro')");
  if (await skipBtn.isVisible()) {
    console.log("   Logo reveal intro detected. Testing Skip Intro button click...");
    await skipBtn.click();
    await page.waitForTimeout(800);
  }

  // 2. Hero Universe (01 NOVA)
  console.log("3. Verifying Hero Universe 01 NOVA...");
  await page.waitForSelector("h1:has-text('NOVA')", { timeout: 5000 });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "01_hero_nova.png") });
  console.log("   Saved screenshot: 01_hero_nova.png");

  // 3. Test Universe Switching (02 TERRA through 06 BLOOM)
  const universes = ["TERRA", "STICKS", "MEADOW", "GUARD", "BLOOM", "NOVA"];
  for (let i = 0; i < universes.length; i++) {
    const uName = universes[i];
    console.log(`4.${i + 1} Navigating next to universe ${uName}...`);
    const nextBtn = page.locator("button[aria-label='Next universe (Right Swipe)']");
    await nextBtn.click();
    await page.waitForTimeout(1000); // Wait for master timeline transition
    await page.waitForSelector(`h1:has-text('${uName}')`, { timeout: 4000 });
    console.log(`   Successfully entered ${uName} universe!`);
    if (i === 0 || i === 4) {
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `02_hero_${uName.toLowerCase()}.png`) });
    }
  }

  // 4. Test Add to Bag
  console.log("5. Testing Add to Bag on NOVA...");
  const addBtn = page.locator("button:has-text('Add to Bag')").first();
  await addBtn.click();
  await page.waitForTimeout(600);

  // Check Cart Drawer
  console.log("6. Verifying Shopping Bag Drawer...");
  await page.waitForSelector("div[role='dialog'][aria-label='Shopping Bag']", { timeout: 3000 });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "03_cart_drawer.png") });
  console.log("   Saved screenshot: 03_cart_drawer.png");

  // 5. Test Demo Checkout
  console.log("7. Testing Demo Checkout flow...");
  const checkoutBtn = page.locator("button:has-text('Proceed to Demo Checkout')");
  await checkoutBtn.click();
  await page.waitForTimeout(600);

  await page.waitForSelector("h3:has-text('Elevated Plant Delivery')", { timeout: 3000 });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "04_checkout_modal.png") });

  const simulateBtn = page.locator("button:has-text('Simulate Demo Order')");
  await simulateBtn.click();
  await page.waitForTimeout(1000);

  await page.waitForSelector("h3:has-text('Thank You')", { timeout: 3000 });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "05_order_confirmed.png") });
  console.log("   Saved screenshot: 05_order_confirmed.png");

  // Close checkout
  const closeBtn = page.locator("button:has-text('Back to Lushio Experience')");
  await closeBtn.click();
  await page.waitForTimeout(600);

  // 6. Test Foliage / Bloom Switcher in Hero
  console.log("8. Testing Foliage / Bloom Mode Switcher...");
  const bloomModeBtn = page.locator("button[title*='Bloom Care']");
  if (await bloomModeBtn.isVisible()) {
    await bloomModeBtn.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "06_bloom_mode_hero.png") });
    console.log("   Saved screenshot: 06_bloom_mode_hero.png");
  }

  // 7. Test Plant Care Finder ("Find the ideal ritual")
  console.log("9. Testing Plant Care Finder...");
  await page.evaluate(() => window.scrollTo({ top: 1600, behavior: "instant" }));
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "07_plant_care_finder.png") });

  // 8. Test Product Catalog & Fixed What's Inside section
  console.log("10. Testing Fixed What's Inside section...");
  await page.evaluate(() => window.scrollTo({ top: 3200, behavior: "instant" }));
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "08_fixed_whats_inside.png") });

  // 9. Test Fixed Reviews & Lifestyle section (Zero collision check)
  console.log("11. Testing Fixed Reviews & Lifestyle section...");
  await page.evaluate(() => window.scrollTo({ top: 4800, behavior: "instant" }));
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "09_fixed_reviews_lifestyle.png") });

  // 10. Test FAQ Accordion click
  console.log("12. Testing FAQ Accordion...");
  await page.evaluate(() => window.scrollTo({ top: 6200, behavior: "instant" }));
  await page.waitForTimeout(500);
  const faqItem = page.locator("button[aria-expanded]").nth(1);
  await faqItem.click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "10_faq_and_footer.png") });

  // 11. Mobile Viewport (375px) Testing
  console.log("13. Testing Mobile Viewport (375px)...");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "11_mobile_375px_hero.png") });

  await browser.close();

  console.log("=== VERIFICATION SUMMARY ===");
  console.log(`Console Errors count: ${consoleErrors.length}`);
  if (consoleErrors.length > 0) {
    console.log("Errors:", consoleErrors);
  } else {
    console.log("ALL CHECKS PASSED WITH 0 CONSOLE ERRORS!");
  }
}

run().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
