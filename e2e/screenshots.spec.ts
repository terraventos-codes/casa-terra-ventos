import { test } from '@playwright/test';

// Not an assertion suite - just captures a visual record per breakpoint so a
// human (or Claude) can eyeball the responsive layout without a live browser.
test.describe('Visual snapshots', () => {
  for (const path of ['/pt', '/pt/prea', '/pt/faq', '/pt/blog']) {
    test(`screenshot ${path}`, async ({ page }, testInfo) => {
      await page.goto(path);
      await page.waitForTimeout(300);

      // FadeIn-wrapped sections only reveal (opacity 0 -> 1) once a real
      // IntersectionObserver fires from genuine scroll events; a one-shot
      // full-page capture skips straight to the final height without ever
      // scrolling, so most of the page would photograph as blank. Walk down
      // the page first so every section has actually crossed the viewport.
      const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < scrollHeight; y += 400) {
        await page.mouse.wheel(0, 400);
        await page.waitForTimeout(40);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(200);

      const name = path.replace(/\//g, '_') || '_home';
      await page.screenshot({
        path: `e2e/__screenshots__/${testInfo.project.name}${name}.png`,
        fullPage: true,
      });
    });
  }
});
