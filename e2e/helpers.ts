import type { Page } from '@playwright/test';

export const LOCALES = ['pt', 'en', 'es'] as const;

export async function hasHorizontalOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
}

export async function gridColumnCount(page: Page, selector: string) {
  return page.locator(selector).evaluate((el) => {
    const template = getComputedStyle(el).gridTemplateColumns;
    return template === 'none' ? 1 : template.split(' ').length;
  });
}
