const { chromium } = require('playwright');
const path = require('path');

async function testYellowDot() {
  console.log("=== VERIFYING YELLOW DOT MOUSE CURSOR ===");
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Skip intro if present
  const skipBtn = page.locator("button:has-text('Skip Intro')");
  if (await skipBtn.count() > 0) {
    await skipBtn.click();
    await page.waitForTimeout(1200);
  }

  // 1. Move mouse to (500, 400) with realistic motion
  console.log("1. Moving mouse across screen to (500, 400)...");
  await page.mouse.move(100, 100);
  await page.waitForTimeout(100);
  await page.mouse.move(500, 400, { steps: 15 });
  await page.waitForTimeout(300);

  const dotInfo = await page.evaluate(() => {
    // Look for dot in the cursor container
    const container = document.querySelector('.pointer-events-none.fixed.inset-0.z-\\[9999\\]');
    if (!container) return null;
    const dot = container.children[1];
    const ring = container.children[0];
    const dotStyle = window.getComputedStyle(dot);
    const ringStyle = window.getComputedStyle(ring);
    const dotRect = dot.getBoundingClientRect();
    return {
      dotColor: dotStyle.backgroundColor,
      dotWidth: dotStyle.width,
      dotHeight: dotStyle.height,
      dotBox: { x: dotRect.x, y: dotRect.y, width: dotRect.width, height: dotRect.height },
      ringColor: ringStyle.backgroundColor,
      ringOpacity: ringStyle.opacity,
    };
  });

  console.log("Dot Info:", dotInfo);

  // Take screenshot with cursor at (500, 400)
  const shot1 = path.join(__dirname, '../public/screenshots/redesign/cursor_yellow_dot.png');
  await page.screenshot({ path: shot1 });
  console.log(`Saved screenshot: ${shot1}`);

  // 2. Move mouse over interactive button (Shop NOVA)
  console.log("2. Hovering over 'Shop NOVA' button to test hover interaction...");
  const shopBtn = page.locator("button:has-text('Shop NOVA')");
  const box = await shopBtn.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(250);

    const hoverInfo = await page.evaluate(() => {
      const container = document.querySelector('.pointer-events-none.fixed.inset-0.z-\\[9999\\]');
      const dot = container.children[1];
      const ring = container.children[0];
      return {
        dotTransform: window.getComputedStyle(dot).transform,
        ringTransform: window.getComputedStyle(ring).transform,
      };
    });
    console.log("Hover Info:", hoverInfo);

    const shot2 = path.join(__dirname, '../public/screenshots/redesign/cursor_hover_button.png');
    await page.screenshot({ path: shot2 });
    console.log(`Saved hover screenshot: ${shot2}`);
  }

  await browser.close();
  console.log("\nYELLOW DOT CURSOR VERIFICATION COMPLETE!");
}

testYellowDot().catch(console.error);
