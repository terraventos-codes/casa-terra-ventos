import { render, screen } from '@testing-library/react';
import { HouseCtaCard } from '@/components/content/HouseCtaCard';
import { locales, getDictionary } from '@/lib/i18n';

describe('HouseCtaCard navigation link', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('links back to the house (home) page', async () => {
      const dict = await getDictionary(locale);
      render(<HouseCtaCard locale={locale} dict={dict} />);

      expect(screen.getByText(dict.pillar.houseCtaTitle)).toBeInTheDocument();
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href', `/${locale}`);
      expect(link).toHaveTextContent(dict.pillar.houseCtaButton);
    });
  });
});
