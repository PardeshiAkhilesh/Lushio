const { chromium } = require('playwright');

const viewports = [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 412, height: 915 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  let hasOverflowIssue = false;

  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: vp });
    const page = await context.newPage();
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });

    // Skip intro
    const skipBtn = await page.waitForSelector('button:has-text("SKIP INTRO")', { timeout: 3000 }).catch(() => null);
    if (skipBtn) await skipBtn.click();
    else await page.keyboard.press('Escape');
    await page.waitForTimeout(600);

    const overflow = await page.evaluate(() => {
      const docWidth = document.documentElement.offsetWidth;
      const scrollWidth = document.documentElement.scrollWidth;
      const elements = Array.from(document.querySelectorAll('*'));
      const overflowingElements = [];

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.right > window.innerWidth + 1) {
          overflowingElements.push({
            tag: el.tagName,
            class: el.className ? String(el.className).slice(0, 80) : '',
            right: rect.right,
            width: rect.width,
          });
        }
      }

      return {
        docWidth,
        scrollWidth,
        diff: scrollWidth - docWidth,
        overflowingElements: overflowingElements.slice(0, 5),
      };
    });

    console.log(`Viewport ${vp.width}x${vp.height}: scrollWidth=${overflow.scrollWidth}, docWidth=${overflow.docWidth}, diff=${overflow.diff}`);
    if (overflow.diff > 0) {
      console.warn(`  OVERFLOW DETECTED at ${vp.width}px!`, overflow.overflowingElements);
      hasOverflowIssue = true;
    }

    await context.close();
  }

  await browser.close();
  if (!hasOverflowIssue) {
    console.log('Zero horizontal overflow detected across all viewports!');
  }
})();
