import { render, screen } from '@testing-library/react';
import BlogPostPage, { generateMetadata, generateStaticParams } from '@/app/[locale]/(main)/blog/[slug]/page';
import { getDictionary, locales } from '@/lib/i18n';
import { getPosts, getPost } from '@/lib/content';

describe('Blog post page (app/[locale]/(main)/blog/[slug]/page.tsx)', () => {
  it('generateStaticParams pre-builds every locale x post slug combination', () => {
    const params = generateStaticParams();
    locales.forEach((locale) => {
      getPosts(locale).forEach((post) => {
        expect(params).toContainEqual({ locale, slug: post.slug });
      });
    });
  });

  describe.each(locales)('locale: %s', (locale) => {
    it.each(getPosts(locale).map((p) => p.slug))('renders post "%s" with breadcrumbs back to blog and home', async (slug) => {
      const dict = await getDictionary(locale);
      const post = getPost(locale, slug)!;
      const jsx = await BlogPostPage({ params: Promise.resolve({ locale, slug }) });
      render(jsx as React.ReactElement);

      expect(screen.getByRole('heading', { level: 1, name: post.title })).toBeInTheDocument();

      const homeLink = screen.getByRole('link', { name: dict.breadcrumbHome });
      expect(homeLink).toHaveAttribute('href', `/${locale}`);

      const blogLink = screen.getByRole('link', { name: dict.blog.breadcrumb });
      expect(blogLink).toHaveAttribute('href', `/${locale}/blog`);
    });

    it('generateMetadata returns the post title/description and canonical alternates for a valid slug', async () => {
      const slug = getPosts(locale)[0].slug;
      const post = getPost(locale, slug)!;
      const metadata = await generateMetadata({ params: Promise.resolve({ locale, slug }) });

      expect(metadata.title).toBe(post.title);
      expect(metadata.description).toBe(post.excerpt);
      expect(metadata.alternates?.canonical).toBe(`/${locale}/blog/${slug}`);
      locales.forEach((l) => {
        expect(metadata.alternates?.languages?.[l]).toBe(`/${l}/blog/${slug}`);
      });
    });

    it('calls notFound() for a slug that does not exist', async () => {
      await expect(
        BlogPostPage({ params: Promise.resolve({ locale, slug: 'this-slug-does-not-exist' }) })
      ).rejects.toThrow();
    });

    it('generateMetadata returns an empty object for a slug that does not exist', async () => {
      const metadata = await generateMetadata({ params: Promise.resolve({ locale, slug: 'this-slug-does-not-exist' }) });
      expect(metadata).toEqual({});
    });
  });

  it('returns null for an unsupported locale instead of rendering', async () => {
    const result = await BlogPostPage({ params: Promise.resolve({ locale: 'xx', slug: 'chegar' }) });
    expect(result).toBeNull();
  });

  it('generateMetadata returns an empty object for an unsupported locale', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'xx', slug: 'chegar' }) });
    expect(metadata).toEqual({});
  });
});
