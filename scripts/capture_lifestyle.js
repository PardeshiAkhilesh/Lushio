const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Click Skip Intro
  const skipBtn = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 4000 }).catch(() => null);
  if (skipBtn) {
    await skipBtn.click();
  }
  // Wait for intro dialog to be gone completely
  await page.waitForSelector('[aria-label="Lushio Logo Intro"]', { state: 'detached', timeout: 5000 });
  await page.waitForTimeout(800);

  // Scroll to lifestyle section
  const lifestyle = await page.waitForSelector('img[alt="Lushio Botanical Living Space"]', { timeout: 5000 });
  await page.evaluate(() => {
    const el = document.querySelector('img[alt="Lushio Botanical Living Space"]');
    if (el) {
      el.closest('section').scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  });
  await page.waitForTimeout(600);

  const destDir = 'C:/Users/Admin/.gemini/antigravity/brain/668964b0-10f2-4129-9179-876ea81e0256';
  await page.screenshot({ path: path.join(destDir, '07_lifestyle_exact.png') });
  console.log('Saved 07_lifestyle_exact.png to artifacts');

  // Scroll down within lifestyle section to Story Block 2
  await page.evaluate(() => window.scrollBy({ top: 700, behavior: 'instant' }));
  await page.waitForTimeout(600);

  await page.screenshot({ path: path.join(destDir, '08_lifestyle_story_block_2.png') });
  console.log('Saved 08_lifestyle_story_block_2.png to artifacts');

  await browser.close();
})();
