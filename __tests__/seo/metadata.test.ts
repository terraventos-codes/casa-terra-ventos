import { generateMetadata } from '@/app/[locale]/layout';
import { locales, getDictionary } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';

describe('SEO & Social Media Meta Tags', () => {
  describe.each(locales)('Metadata for locale: %s', (locale) => {
    it('generates complete SEO payload including OpenGraph and Twitter cards', async () => {
      // Simulate Next.js async params
      const params = Promise.resolve({ locale });
      const metadata = await generateMetadata({ params });
      const dict = await getDictionary(locale);

      // 1. Core SEO
      expect(metadata.metadataBase?.toString()).toBe(SITE_URL + '/');
      expect((metadata.title as any).default).toBe(dict.meta.homeTitle);
      expect((metadata.title as any).template).toContain('%s');
      expect(metadata.description).toBe(dict.meta.homeDescription);

      // 2. Internationalization / Canonical
      expect(metadata.alternates?.canonical).toBe(`/${locale}`);
      locales.forEach(l => {
        expect(metadata.alternates?.languages?.[l]).toBe(`/${l}`);
      });

      // 3. OpenGraph (Facebook, LinkedIn, WhatsApp)
      expect(metadata.openGraph?.title).toBe(dict.meta.homeTitle);
      expect(metadata.openGraph?.description).toBe(dict.meta.homeDescription);
      expect(metadata.openGraph?.locale).toBe(locale);
      expect(metadata.openGraph?.siteName).toBe('Casa Terra Ventos');
      expect(metadata.openGraph?.type).toBe('website');
      expect(metadata.openGraph?.images).toBeDefined();
      
      const ogImages = metadata.openGraph?.images as any[];
      expect(ogImages.length).toBeGreaterThan(0);
      expect(ogImages[0].url).toContain('http');
      expect(ogImages[0].width).toBe(1200);
      expect(ogImages[0].height).toBe(800);

      // 4. Twitter / X Cards
      expect(metadata.twitter?.card).toBe('summary_large_image');
      expect(metadata.twitter?.title).toBe(dict.meta.homeTitle);
      expect(metadata.twitter?.description).toBe(dict.meta.homeDescription);
      expect(metadata.twitter?.images).toBeDefined();
      expect((metadata.twitter?.images as any[])[0]).toContain('http');
    });
  });
});
