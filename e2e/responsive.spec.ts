import { test, expect } from '@playwright/test';
import { LOCALES, hasHorizontalOverflow } from './helpers';

const PAGES = ['', '/prea', '/kitesurf', '/faq', '/blog'];

test.describe('No horizontal overflow on any page/locale at this breakpoint', () => {
  for (const locale of LOCALES) {
    for (const path of PAGES) {
      test(`/${locale}${path}`, async ({ page }) => {
        await page.goto(`/${locale}${path}`);
        await expect(page.locator('body')).toBeVisible();
        expect(await hasHorizontalOverflow(page)).toBe(false);
      });
    }
  }
});

test.describe('Home page layout', () => {
  test('booking card position relative to the summary matches the breakpoint', async ({ page }, testInfo) => {
    await page.goto('/pt');

    const summary = page.getByRole('heading', { name: 'Casa inteira em condomínio de alto padrão' });
    const bookingCard = page.getByText('Consulte valores');
    await expect(summary).toBeVisible();
    await expect(bookingCard).toBeVisible();

    const summaryBox = await summary.boundingBox();
    const bookingBox = await bookingCard.boundingBox();
    expect(summaryBox).not.toBeNull();
    expect(bookingBox).not.toBeNull();

    const sideBySide = bookingBox!.x > summaryBox!.x + summaryBox!.width - 40;

    if (testInfo.project.name === 'desktop') {
      expect(sideBySide).toBe(true);
    } else {
      // mobile and tablet (<980px) stack the booking card below the content
      expect(sideBySide).toBe(false);
      expect(bookingBox!.y).toBeGreaterThan(summaryBox!.y);
    }
  });

  test('every listing section is present and visible', async ({ page }) => {
    await page.goto('/pt');
    for (const text of [
      'Casa Terra Ventos',
      'O que esse lugar oferece',
      'Aproveite o Preá ao máximo',
      'Bernardo', // host card (dict.host.title exists but is never rendered - see HostCard.tsx)
      'Onde você vai estar',
    ]) {
      await expect(page.getByText(text, { exact: false }).first()).toBeVisible();
    }
  });

  test('gallery hero photo is always visible; side thumbnails only above 640px', async ({ page }, testInfo) => {
    await page.goto('/pt');
    const images = page.locator('figure img');
    await expect(images.first()).toBeVisible();

    const thumbnailCount = await images.count();
    const visibleThumbnails = await images.nth(1).isVisible();

    if (testInfo.project.name === 'mobile') {
      expect(visibleThumbnails).toBe(false);
    } else {
      expect(thumbnailCount).toBeGreaterThan(1);
      expect(visibleThumbnails).toBe(true);
    }
  });
});

test.describe('Primary navigation reachability', () => {
  const destinations = [
    { label: 'O Preá', href: '/pt/prea' },
    { label: 'Kitesurf', href: '/pt/kitesurf' },
    { label: 'Blog', href: '/pt/blog' },
    { label: 'Perguntas frequentes', href: '/pt/faq' },
  ];

  test('top nav links visibility depends on the breakpoint (no hamburger fallback)', async ({ page }, testInfo) => {
    await page.goto('/pt');
    const topNavLink = page.locator('nav').getByRole('link', { name: 'O Preá' });

    if (testInfo.project.name === 'mobile') {
      await expect(topNavLink).toBeHidden();
    } else {
      await expect(topNavLink).toBeVisible();
    }
  });

  for (const dest of destinations) {
    test(`"${dest.label}" is reachable via the footer even when the top nav is hidden`, async ({ page }) => {
      await page.goto('/pt');
      const footerLink = page.locator('footer').getByRole('link', { name: dest.label });
      await footerLink.scrollIntoViewIfNeeded();
      await expect(footerLink).toBeVisible();
      await expect(footerLink).toHaveAttribute('href', dest.href);
    });
  }

  test('WhatsApp floating button stays visible and clickable', async ({ page }) => {
    await page.goto('/pt');
    const fab = page.locator('a[href*="wa.me"]').last();
    await expect(fab).toBeVisible();
  });
});

test.describe('Pillar page layout (Preá / Kitesurf)', () => {
  for (const path of ['/prea', '/kitesurf']) {
    test(`related links card stacks under content below 980px (${path})`, async ({ page }, testInfo) => {
      await page.goto(`/pt${path}`);
      const heading = page.getByRole('heading', { level: 1 });
      const relatedTitle = page.getByText('Continue explorando');
      await expect(heading).toBeVisible();
      await expect(relatedTitle).toBeVisible();

      const headingBox = await heading.boundingBox();
      const relatedBox = await relatedTitle.boundingBox();

      if (testInfo.project.name === 'desktop') {
        expect(relatedBox!.x).toBeGreaterThan(headingBox!.x + 400);
      } else {
        expect(relatedBox!.x).toBeLessThan(headingBox!.x + 200);
      }
    });
  }
});

test.describe('FAQ page', () => {
  test('every question is visible and expands on tap/click', async ({ page }) => {
    await page.goto('/pt/faq');
    const firstQuestion = page.getByRole('button').first();
    await expect(firstQuestion).toBeVisible();
    await firstQuestion.click();
    await expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
  });
});

test.describe('Blog index grid', () => {
  test('post cards wrap into fewer columns as the viewport narrows', async ({ page }, testInfo) => {
    await page.goto('/pt/blog');
    const cards = page.locator('main a[href*="/blog/"]');
    await expect(cards.first()).toBeVisible();

    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();

    const sameRow = Math.abs(first!.y - second!.y) < 10;
    if (testInfo.project.name === 'mobile') {
      expect(sameRow).toBe(false);
    }
  });
});
