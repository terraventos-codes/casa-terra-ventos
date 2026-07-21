import { test, expect } from '@playwright/test';

// FadeIn (components/FadeIn.tsx) hides content until a real IntersectionObserver
// fires on scroll. This confirms the reveal actually happens for a real user,
// on every breakpoint - a jsdom/unit test can't observe this (no layout engine).
test('below-the-fold sections reveal once scrolled into view', async ({ page }) => {
  await page.goto('/pt');
  const hostName = page.getByText('Bernardo').first();

  const opacityOf = () =>
    hostName.evaluate((el) => {
      const wrapper = el.closest('[class*="transition-all"]');
      return wrapper ? Number(getComputedStyle(wrapper).opacity) : null;
    });

  for (let y = 0; y < 4000; y += 300) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(50);
  }
  await hostName.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);

  expect(await opacityOf()).toBe(1);
});
