import { getPillars, getPillar, getPosts, getPost, getFaq } from '@/lib/content';
import { locales } from '@/lib/i18n';

describe('lib/content data layer (site navigation source of truth)', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('getPillars returns the prea and kitesurf pillars', () => {
      const pillars = getPillars(locale);
      const slugs = pillars.map((p) => p.slug).sort();
      expect(slugs).toEqual(['kitesurf', 'prea']);
    });

    it('getPillar resolves each known slug to the matching pillar', () => {
      for (const pillar of getPillars(locale)) {
        expect(getPillar(locale, pillar.slug)).toBe(pillar);
      }
    });

    it('getPillar returns undefined for an unknown slug', () => {
      expect(getPillar(locale, 'not-a-real-pillar')).toBeUndefined();
    });

    it('getPosts returns a non-empty list of unique slugs', () => {
      const posts = getPosts(locale);
      expect(posts.length).toBeGreaterThan(0);
      const slugs = posts.map((p) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    });

    it('getPost resolves each known slug to the matching post', () => {
      for (const post of getPosts(locale)) {
        expect(getPost(locale, post.slug)).toBe(post);
      }
    });

    it('getPost returns undefined for an unknown slug', () => {
      expect(getPost(locale, 'not-a-real-post')).toBeUndefined();
    });

    it('getFaq returns a non-empty list of question/answer pairs', () => {
      const faq = getFaq(locale);
      expect(faq.length).toBeGreaterThan(0);
      faq.forEach((item) => {
        expect(item.question.length).toBeGreaterThan(0);
        expect(item.answer.length).toBeGreaterThan(0);
      });
    });
  });

  it('exposes the same pillar and post slugs across every locale', () => {
    const [first, ...rest] = locales;
    const pillarSlugs = getPillars(first).map((p) => p.slug).sort();
    const postSlugs = getPosts(first).map((p) => p.slug).sort();

    rest.forEach((locale) => {
      expect(getPillars(locale).map((p) => p.slug).sort()).toEqual(pillarSlugs);
      expect(getPosts(locale).map((p) => p.slug).sort()).toEqual(postSlugs);
    });
  });
});
