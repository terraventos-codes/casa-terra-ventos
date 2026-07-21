import { render, screen } from '@testing-library/react';
import BlogIndexPage, { generateMetadata } from '@/app/[locale]/(main)/blog/page';
import { getDictionary, locales } from '@/lib/i18n';
import { getPosts } from '@/lib/content';

const originalFetch = global.fetch;

beforeEach(() => {
  // The page fetches an external RSS feed for a "Terra Ventos News" section;
  // keep that isolated from the network so the test is deterministic and the
  // core post-listing navigation is what's actually under test.
  global.fetch = jest.fn().mockResolvedValue({ ok: false });
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

describe('Blog index page (app/[locale]/(main)/blog/page.tsx)', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('renders a card linking to every post and a breadcrumb back home', async () => {
      const dict = await getDictionary(locale);
      const posts = getPosts(locale);
      const jsx = await BlogIndexPage({ params: Promise.resolve({ locale }) });
      render(jsx as React.ReactElement);

      expect(screen.getByRole('heading', { level: 1, name: dict.blog.heroTitle })).toBeInTheDocument();

      const homeLink = screen.getByRole('link', { name: dict.breadcrumbHome });
      expect(homeLink).toHaveAttribute('href', `/${locale}`);

      const allLinks = screen.getAllByRole('link');
      posts.forEach((post) => {
        const expectedHref = `/${locale}/blog/${post.slug}`;
        const link = allLinks.find((l) => l.getAttribute('href') === expectedHref);
        expect(link).toBeDefined();
        expect(link).toHaveTextContent(post.title);
      });
    });

    it('generateMetadata returns the blog title/description and canonical alternates', async () => {
      const dict = await getDictionary(locale);
      const metadata = await generateMetadata({ params: Promise.resolve({ locale }) });

      expect(metadata.title).toBe(dict.blog.heroTitle);
      expect(metadata.description).toBe(dict.blog.heroSubtitle);
      expect(metadata.alternates?.canonical).toBe(`/${locale}/blog`);
      locales.forEach((l) => {
        expect(metadata.alternates?.languages?.[l]).toBe(`/${l}/blog`);
      });
    });
  });

  it('returns null for an unsupported locale instead of rendering', async () => {
    const result = await BlogIndexPage({ params: Promise.resolve({ locale: 'xx' }) });
    expect(result).toBeNull();
  });

  it('generateMetadata returns an empty object for an unsupported locale', async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ locale: 'xx' }) });
    expect(metadata).toEqual({});
  });

  it('does not blow up the page when the external feed fetch rejects', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('network down'));
    const jsx = await BlogIndexPage({ params: Promise.resolve({ locale: 'pt' }) });
    expect(() => render(jsx as React.ReactElement)).not.toThrow();
  });

  it('renders external "Terra Ventos News" links whose title mentions Preá, filtering out unrelated items', async () => {
    const feedXml = `<rss><channel>
      <item><title>Como investir no Preá</title><link>https://blog.terraventos.com/investir-prea</link></item>
      <item><title>Notícia sem relação com o destino</title><link>https://blog.terraventos.com/outro-assunto</link></item>
      <item><title><![CDATA[Mercado imobiliário no Preá]]></title><link>https://blog.terraventos.com/mercado-prea</link></item>
    </channel></rss>`;
    global.fetch = jest.fn().mockResolvedValue({ ok: true, text: () => Promise.resolve(feedXml) });

    const jsx = await BlogIndexPage({ params: Promise.resolve({ locale: 'pt' }) });
    render(jsx as React.ReactElement);

    const externalLink = screen.getByRole('link', { name: /Como investir no Preá/i });
    expect(externalLink).toHaveAttribute('href', 'https://blog.terraventos.com/investir-prea');
    expect(externalLink).toHaveAttribute('target', '_blank');

    expect(screen.getByText('Mercado imobiliário no Preá')).toBeInTheDocument();
    expect(screen.queryByText('Notícia sem relação com o destino')).not.toBeInTheDocument();
  });
});
