import { render, screen } from '@testing-library/react';
import FaqPage, { generateMetadata } from '@/app/[locale]/(main)/faq/page';
import { getDictionary, locales } from '@/lib/i18n';
import { getFaq } from '@/lib/content';

describe('FAQ page (app/[locale]/(main)/faq/page.tsx)', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('renders every FAQ question, a breadcrumb back home and the CTA to the house', async () => {
      const dict = await getDictionary(locale);
      const faq = getFaq(locale);
      const jsx = await FaqPage({ params: Promise.resolve({ locale }) });
      render(jsx as React.ReactElement);

      expect(screen.getByRole('heading', { level: 1, name: dict.faq.title })).toBeInTheDocument();

      const homeLink = screen.getByRole('link', { name: dict.breadcrumbHome });
      expect(homeLink).toHaveAttribute('href', `/${locale}`);

      faq.forEach((item) => {
        expect(screen.getByText(item.question)).toBeInTheDocument();
      });

      const ctaLinks = screen.getAllByRole('link').filter((l) => l.textContent === dict.faq.cta);
      expect(ctaLinks.length).toBeGreaterThan(0);
      expect(ctaLinks[0]).toHaveAttribute('href', `/${locale}`);
    });

    it('generateMetadata returns the FAQ title/description and canonical alternates', async () => {
      const dict = await getDictionary(locale);
      const metadata = await generateMetadata({ params: Promise.resolve({ locale }) });

      expect(metadata.title).toBe(dict.faq.title);
      expect(metadata.description).toBe(dict.faq.subtitle);
      expect(metadata.alternates?.canonical).toBe(`/${locale}/faq`);
      locales.forEach((l) => {
        expect(metadata.alternates?.languages?.[l]).toBe(`/${l}/faq`);
      });
    });
  });

  it('returns null for an unsupported locale instead of rendering', async () => {
    const result = await FaqPage({ params: Promise.resolve({ locale: 'xx' }) });
    expect(result).toBeNull();
  });

  it('generateMetadata returns an empty object for an unsupported locale', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'xx' }) });
    expect(metadata).toEqual({});
  });
});
