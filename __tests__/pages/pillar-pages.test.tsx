import { render, screen } from '@testing-library/react';
import PreaPage, { generateMetadata as preaMetadata } from '@/app/[locale]/(main)/prea/page';
import KitesurfPage, { generateMetadata as kitesurfMetadata } from '@/app/[locale]/(main)/kitesurf/page';
import { getDictionary, locales } from '@/lib/i18n';
import { getPillar } from '@/lib/content';

const pages = [
  { name: 'prea', Page: PreaPage, generateMetadata: preaMetadata, slug: 'prea' },
  { name: 'kitesurf', Page: KitesurfPage, generateMetadata: kitesurfMetadata, slug: 'kitesurf' },
] as const;

describe.each(pages)('Pillar page: $name', ({ Page, generateMetadata, slug }) => {
  describe.each(locales)('locale: %s', (locale) => {
    it('renders the pillar h1, a breadcrumb link back home and the related links', async () => {
      const dict = await getDictionary(locale);
      const pillar = getPillar(locale, slug)!;
      const jsx = await Page({ params: Promise.resolve({ locale }) });
      render(jsx as React.ReactElement);

      expect(screen.getByRole('heading', { level: 1, name: pillar.h1 })).toBeInTheDocument();

      const homeLink = screen.getByRole('link', { name: dict.breadcrumbHome });
      expect(homeLink).toHaveAttribute('href', `/${locale}`);

      const allLinks = screen.getAllByRole('link');
      pillar.related.forEach((rel) => {
        const expectedHref = rel.type === 'pillar' ? `/${locale}/${rel.slug}` : `/${locale}/blog/${rel.slug}`;
        const link = allLinks.find((l) => l.getAttribute('href') === expectedHref);
        expect(link).toBeDefined();
        expect(link).toHaveTextContent(rel.label);
      });
    });

    it('generateMetadata returns the pillar title/description and canonical alternates', async () => {
      const pillar = getPillar(locale, slug)!;
      const metadata = await generateMetadata({ params: Promise.resolve({ locale }) });

      expect(metadata.title).toBe(pillar.h1);
      expect(metadata.description).toBe(pillar.sub);
      expect(metadata.alternates?.canonical).toBe(`/${locale}/${slug}`);
      locales.forEach((l) => {
        expect(metadata.alternates?.languages?.[l]).toBe(`/${l}/${slug}`);
      });
    });
  });

  it('returns null for an unsupported locale instead of rendering', async () => {
    const result = await Page({ params: Promise.resolve({ locale: 'xx' }) });
    expect(result).toBeNull();
  });

  it('generateMetadata returns an empty object for an unsupported locale', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'xx' }) });
    expect(metadata).toEqual({});
  });
});
