import { render, screen } from '@testing-library/react';
import ListingPage, { generateMetadata } from '@/app/[locale]/(main)/page';
import { getDictionary, locales } from '@/lib/i18n';

jest.mock('@/lib/airbnbCalendar', () => ({ getBlockedRanges: jest.fn().mockResolvedValue([]) }));

describe('Home / listing page (app/[locale]/(main)/page.tsx)', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('renders the listing headline, booking card and location section', async () => {
      const dict = await getDictionary(locale);
      const jsx = await ListingPage({ params: Promise.resolve({ locale }) });
      render(jsx as React.ReactElement);

      expect(screen.getByRole('heading', { level: 1, name: dict.listing.h1 })).toBeInTheDocument();
      expect(screen.getByText(dict.booking.checkRates)).toBeInTheDocument();
      expect(screen.getByText(dict.location.title)).toBeInTheDocument();
    });

    it('generateMetadata returns the localized title/description and canonical alternates', async () => {
      const dict = await getDictionary(locale);
      const metadata = await generateMetadata({ params: Promise.resolve({ locale }) });

      expect(metadata.title).toBe(dict.meta.homeTitle);
      expect(metadata.description).toBe(dict.meta.homeDescription);
      expect(metadata.alternates?.canonical).toBe(`/${locale}`);
      locales.forEach((l) => {
        expect(metadata.alternates?.languages?.[l]).toBe(`/${l}`);
      });
    });
  });

  it('returns null for an unsupported locale instead of rendering', async () => {
    const result = await ListingPage({ params: Promise.resolve({ locale: 'xx' }) });
    expect(result).toBeNull();
  });

  it('generateMetadata returns an empty object for an unsupported locale', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'xx' }) });
    expect(metadata).toEqual({});
  });
});
