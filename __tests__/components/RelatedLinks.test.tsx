import { render, screen } from '@testing-library/react';
import { RelatedLinks } from '@/components/content/RelatedLinks';
import { locales } from '@/lib/i18n';
import type { RelatedLink } from '@/lib/content';

const links: RelatedLink[] = [
  { type: 'pillar', slug: 'kitesurf', label: 'Preá para kitesurf' },
  { type: 'post', slug: 'chegar', label: 'Como chegar no Preá' },
];

describe('RelatedLinks navigation card', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('routes pillar links to /:locale/:slug and post links to /:locale/blog/:slug', () => {
      render(<RelatedLinks locale={locale} title="Continue explorando" links={links} />);

      const allLinks = screen.getAllByRole('link');
      const pillarLink = allLinks.find((l) => l.getAttribute('href') === `/${locale}/kitesurf`);
      expect(pillarLink).toHaveTextContent('Preá para kitesurf');

      const postLink = allLinks.find((l) => l.getAttribute('href') === `/${locale}/blog/chegar`);
      expect(postLink).toHaveTextContent('Como chegar no Preá');
    });
  });

  it('renders the title and no links when the list is empty', () => {
    render(<RelatedLinks locale="pt" title="Continue explorando" links={[]} />);
    expect(screen.getByText('Continue explorando')).toBeInTheDocument();
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });
});
