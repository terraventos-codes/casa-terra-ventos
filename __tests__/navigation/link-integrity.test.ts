import { getPillars, getPosts, getPillar, getPost } from '@/lib/content';
import { locales } from '@/lib/i18n';

// Guards against the internal "related links" graph (pillar <-> pillar/post)
// ever pointing at a slug that doesn't exist for that locale, which would
// otherwise only surface as a silently-broken link (RelatedLinks still
// renders an <a href> even if the target route 404s).
describe('Internal content link integrity (related links graph)', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('every pillar.related reference resolves to a real pillar or post', () => {
      for (const pillar of getPillars(locale)) {
        for (const rel of pillar.related) {
          const target = rel.type === 'pillar' ? getPillar(locale, rel.slug) : getPost(locale, rel.slug);
          expect(target).toBeDefined();
        }
      }
    });

    it('a pillar never links to itself as a related pillar', () => {
      for (const pillar of getPillars(locale)) {
        const selfRef = pillar.related.find((rel) => rel.type === 'pillar' && rel.slug === pillar.slug);
        expect(selfRef).toBeUndefined();
      }
    });

    it('related links within a pillar are unique', () => {
      for (const pillar of getPillars(locale)) {
        const keys = pillar.related.map((rel) => `${rel.type}:${rel.slug}`);
        expect(new Set(keys).size).toBe(keys.length);
      }
    });

    it('hero image URL, when set, is an absolute https URL', () => {
      for (const pillar of getPillars(locale)) {
        if (pillar.heroImageUrl) {
          expect(pillar.heroImageUrl).toMatch(/^https:\/\//);
        }
      }
    });

    it('every post slug is URL-safe (lowercase, no spaces)', () => {
      for (const post of getPosts(locale)) {
        expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      }
    });

    it('every pillar slug is URL-safe (lowercase, no spaces)', () => {
      for (const pillar of getPillars(locale)) {
        expect(pillar.slug).toMatch(/^[a-z0-9-]+$/);
      }
    });
  });
});
