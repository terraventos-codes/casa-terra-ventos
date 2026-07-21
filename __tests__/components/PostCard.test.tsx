import { render, screen } from '@testing-library/react';
import { PostCard } from '@/components/content/PostCard';
import { locales } from '@/lib/i18n';
import type { Post } from '@/lib/content';

const mockPost: Post = {
  slug: 'como-chegar',
  category: 'Guia',
  title: 'Como chegar no Preá',
  excerpt: 'Passo a passo para chegar até a vila.',
  image: 0,
  date: '10 jan 2026',
  sections: [],
};

describe('PostCard navigation link', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('links to the localized post route', () => {
      render(<PostCard locale={locale} post={mockPost} />);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href', `/${locale}/blog/${mockPost.slug}`);
    });
  });

  it('shows excerpt and date in the default (non-compact) layout', () => {
    render(<PostCard locale="pt" post={mockPost} />);
    expect(screen.getByText(mockPost.excerpt)).toBeInTheDocument();
    expect(screen.getByText(mockPost.date)).toBeInTheDocument();
  });

  it('hides excerpt and date in compact layout', () => {
    render(<PostCard locale="pt" post={mockPost} compact />);
    expect(screen.queryByText(mockPost.excerpt)).not.toBeInTheDocument();
    expect(screen.queryByText(mockPost.date)).not.toBeInTheDocument();
    expect(screen.getByText(mockPost.title)).toBeInTheDocument();
  });
});
