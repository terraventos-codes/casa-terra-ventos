import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import { locales } from '@/lib/i18n';
import { getPillars, getPosts } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

describe('sitemap.ts (full site navigation map for search engines)', () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);

  it('has no duplicate URLs', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });

  describe.each(locales)('locale: %s', (locale) => {
    it('includes the home, faq and blog index routes', () => {
      expect(urls).toContain(`${SITE_URL}/${locale}`);
      expect(urls).toContain(`${SITE_URL}/${locale}/faq`);
      expect(urls).toContain(`${SITE_URL}/${locale}/blog`);
    });

    it('includes every pillar route', () => {
      getPillars(locale).forEach((pillar) => {
        expect(urls).toContain(`${SITE_URL}/${locale}/${pillar.slug}`);
      });
    });

    it('includes every blog post route', () => {
      getPosts(locale).forEach((post) => {
        expect(urls).toContain(`${SITE_URL}/${locale}/blog/${post.slug}`);
      });
    });
  });

  it('gives the home route the highest priority', () => {
    const home = entries.find((e) => e.url === `${SITE_URL}/pt`);
    const faq = entries.find((e) => e.url === `${SITE_URL}/pt/faq`);
    expect(home?.priority).toBe(1);
    expect(faq?.priority).toBeLessThan(home!.priority!);
  });
});

describe('robots.ts', () => {
  it('allows crawling and points to the sitemap', () => {
    const result = robots();
    expect(result.rules).toEqual({ userAgent: '*', allow: '/' });
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });
});
