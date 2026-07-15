import { render, screen } from '@testing-library/react';
import { Footer } from '@/components/Footer';
import { locales } from '@/lib/i18n';

const mockDict = {
  nav: {
    casa: "Casa",
    kitesurf: "Kite",
    prea: "Preá",
    faq: "FAQ",
    blog: "Blog",
    reservar: "Reservar",
    fale: "Falar"
  },
  footer: {
    about: "Sua base",
    navTitle: "Navegação",
    contactTitle: "Contato",
    phone: "1234",
    email: "test@test.com",
    city: "Cruz",
    project: "Projeto",
    copyright: "Todos os direitos"
  },
  faq: {
    breadcrumb: "FAQ"
  },
  blog: {
    breadcrumb: "Blog"
  }
};

describe('Footer Routing & Links', () => {
  describe.each(locales)('Footer in locale: %s', (locale) => {
    
    it('renders text content exactly', () => {
      render(<Footer locale={locale} dict={mockDict as any} />);
      expect(screen.getByText('Navegação')).toBeInTheDocument();
      expect(screen.getByText('Contato')).toBeInTheDocument();
      expect(screen.getByText('Todos os direitos')).toBeInTheDocument();
      expect(screen.getByText('Sua base')).toBeInTheDocument();
    });

    const footerLinks = [
      { path: `/${locale}/prea`, label: mockDict.nav.prea },
      { path: `/${locale}/kitesurf`, label: mockDict.nav.kitesurf },
      { path: `/${locale}/blog`, label: mockDict.nav.blog },
      { path: `/${locale}/faq`, label: mockDict.faq.breadcrumb },
    ];

    describe.each(footerLinks)('Footer Link $label', ({ path, label }) => {
      it(`renders correct footer link pointing to ${path}`, () => {
        render(<Footer locale={locale} dict={mockDict as any} />);
        const links = screen.getAllByRole('link', { name: new RegExp(label, 'i') });
        const textLink = links.find(l => l.textContent === label) || links[0];
        expect(textLink).toHaveAttribute('href', path);
      });
    });

    it('renders contact links (whatsapp and mailto)', () => {
      render(<Footer locale={locale} dict={mockDict as any} />);
      const mailLink = screen.getByRole('link', { name: /test@test.com/i });
      expect(mailLink).toHaveAttribute('href', 'mailto:test@test.com');
      
      const phoneLink = screen.getByRole('link', { name: /1234/i });
      expect(phoneLink).toHaveAttribute('href', expect.stringContaining('wa.me'));
    });
  });
});
