import { renderToStaticMarkup } from 'react-dom/server';
import LocaleLayout, { generateStaticParams } from '@/app/[locale]/layout';
import { locales } from '@/lib/i18n';

describe('Root locale layout (app/[locale]/layout.tsx)', () => {
  it('generateStaticParams pre-builds every supported locale', () => {
    expect(generateStaticParams()).toEqual(locales.map((locale) => ({ locale })));
  });

  describe.each(locales)('locale: %s', (locale) => {
    it('sets html lang and renders the children', async () => {
      // Render to a markup string instead of into jsdom's document: the
      // layout's root element IS <html>, and mounting that through RTL would
      // nest a second <html> inside the existing document and warn.
      const jsx = await LocaleLayout({
        params: Promise.resolve({ locale }),
        children: <div data-testid="page-content">hello</div>,
      });
      const html = renderToStaticMarkup(jsx as React.ReactElement);

      expect(html).toContain(`lang="${locale}"`);
      expect(html).toContain('data-testid="page-content"');
    });
  });

  it('calls notFound() for an unsupported locale', async () => {
    await expect(
      LocaleLayout({ params: Promise.resolve({ locale: 'xx' }), children: <div /> })
    ).rejects.toThrow();
  });
});
