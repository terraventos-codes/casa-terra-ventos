import { render, screen } from '@testing-library/react';
import { Nav } from '@/components/Nav';
import { locales } from '@/lib/i18n';

const mockDict = {
  nav: {
    casa: "Casa",
    kitesurf: "Kite",
    prea: "Preá",
    faq: "FAQ",
    blog: "Blog",
    reservar: "Reservar",
    fale: "Falar",
  }
};

describe('Global Navigation Router Tests', () => {
  describe.each(locales)('Navigation in locale: %s', (locale) => {
    
    it(`renders logo link pointing to /${locale}`, () => {
      render(<Nav locale={locale} dict={mockDict as any} />);
      const logos = screen.getAllByRole('link').filter(l => l.getAttribute('href') === `/${locale}`);
      expect(logos.length).toBeGreaterThan(0);
    });

    const routes = [
      { key: "casa", path: `/${locale}`, label: mockDict.nav.casa },
      { key: "prea", path: `/${locale}/prea`, label: mockDict.nav.prea },
      { key: "kitesurf", path: `/${locale}/kitesurf`, label: mockDict.nav.kitesurf },
      { key: "blog", path: `/${locale}/blog`, label: mockDict.nav.blog },
      { key: "faq", path: `/${locale}/faq`, label: mockDict.nav.faq },
    ];

    describe.each(routes)('Route $key', ({ path, label }) => {
      it(`renders link to ${path} with label ${label}`, () => {
        render(<Nav locale={locale} dict={mockDict as any} />);
        const links = screen.getAllByRole('link', { name: new RegExp(label, 'i') });
        const textLink = links.find(l => l.textContent === label) || links[0];
        expect(textLink).toBeInTheDocument();
        expect(textLink).toHaveAttribute('href', path);
      });
      
      it(`checks if hover classes are present for ${label}`, () => {
        render(<Nav locale={locale} dict={mockDict as any} />);
        const links = screen.getAllByRole('link', { name: new RegExp(label, 'i') });
        const textLink = links.find(l => l.textContent === label) || links[0];
        if (label !== mockDict.nav.casa) {
          expect(textLink.className).toContain('hover:text-ink');
        }
      });
    });

    it('renders the language switchers correctly', () => {
      render(<Nav locale={locale} dict={mockDict as any} />);
      locales.forEach((l) => {
        const langLink = screen.getByRole('link', { name: l.toUpperCase() });
        expect(langLink).toBeInTheDocument();
        expect(langLink.getAttribute('href')).toMatch(new RegExp(`^/${l}`));
      });
    });

    it('renders the generic WhatsApp booking button', () => {
      render(<Nav locale={locale} dict={mockDict as any} />);
      const bookButton = screen.getByRole('link', { name: /Reservar/i });
      expect(bookButton).toBeInTheDocument();
      expect(bookButton).toHaveAttribute('href', expect.stringContaining('wa.me'));
    });
  });
});
