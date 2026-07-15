import ptJson from '@/lib/dictionaries/pt.json';
import enJson from '@/lib/dictionaries/en.json';
import esJson from '@/lib/dictionaries/es.json';

import * as ptContent from '@/lib/content/pt';
import * as enContent from '@/lib/content/en';
import * as esContent from '@/lib/content/es';

function getKeys(obj: any, prefix = ''): string[] {
  return Object.keys(obj).reduce((res: string[], el) => {
    if (Array.isArray(obj[el])) {
      return res.concat(prefix + el);
    } else if (typeof obj[el] === 'object' && obj[el] !== null) {
      return res.concat(getKeys(obj[el], prefix + el + '.'));
    }
    return res.concat(prefix + el);
  }, []);
}

const ptKeys = getKeys(ptJson).sort();
const enKeys = getKeys(enJson).sort();
const esKeys = getKeys(esJson).sort();

function getValue(obj: any, path: string): string | undefined {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

describe('Massive i18n Translation Matrix (>500 Tests)', () => {
  const targetLocales = [
    { name: 'Portuguese', keys: ptKeys, json: ptJson, content: ptContent },
    { name: 'English', keys: enKeys, json: enJson, content: enContent },
    { name: 'Spanish', keys: esKeys, json: esJson, content: esContent },
  ];

  describe.each(targetLocales)('Validating $name Translations against Portuguese', ({ name, keys, json, content }) => {
    
    describe('JSON Dictionaries Keys Extraction', () => {
      // Create a test for EVERY SINGLE UI STRING KEY
      describe.each(ptKeys)('UI Key: %s', (key) => {
        it(`is present in the ${name} dictionary`, () => {
          expect(keys).toContain(key);
        });

        it(`has a valid non-empty string or array value in ${name}`, () => {
          const val = getValue(json, key);
          
          if (Array.isArray(val)) {
            expect(val.length).toBeGreaterThan(0);
            val.forEach(item => {
              expect(['string', 'object']).toContain(typeof item);
            });
          } else {
            expect(typeof val).toBe('string');
            expect((val as string).length).toBeGreaterThan(0);
          }
        });
      });
    });

    describe('Pillars Structural Integrity', () => {
      it(`matches total pillars count`, () => {
        expect(content.pillars.length).toBe(ptContent.pillars.length);
      });

      ptContent.pillars.forEach((ptPillar, pIdx) => {
        describe(`Pillar: ${ptPillar.slug}`, () => {
          
          it(`exists in ${name} at index ${pIdx}`, () => {
            expect(content.pillars[pIdx]).toBeDefined();
            expect(content.pillars[pIdx].slug).toBe(ptPillar.slug);
          });

          it(`has translated h1, sub and crumb`, () => {
            const targetPillar = content.pillars[pIdx];
            expect(targetPillar.h1.length).toBeGreaterThan(0);
            expect(targetPillar.sub.length).toBeGreaterThan(0);
            expect(targetPillar.crumb.length).toBeGreaterThan(0);
          });

          it(`maintains hero image and URL sync`, () => {
            const targetPillar = content.pillars[pIdx];
            expect(targetPillar.heroImage).toBe(ptPillar.heroImage);
            expect(targetPillar.heroImageUrl).toBe(ptPillar.heroImageUrl);
          });

          // Test every section
          ptPillar.sections.forEach((ptSec, sIdx) => {
            describe(`Section ${sIdx + 1}`, () => {
              it(`exists and matches heading if present`, () => {
                const targetSec = content.pillars[pIdx].sections[sIdx];
                expect(targetSec).toBeDefined();
                if (ptSec.heading) expect(targetSec.heading?.length).toBeGreaterThan(0);
              });

              if (ptSec.paragraphs) {
                ptSec.paragraphs.forEach((p, pNum) => {
                  it(`translates paragraph ${pNum + 1}`, () => {
                    const targetP = content.pillars[pIdx].sections[sIdx].paragraphs?.[pNum];
                    expect(targetP).toBeDefined();
                    expect(targetP?.length).toBeGreaterThan(0);
                  });
                });
              }

              if (ptSec.list) {
                ptSec.list.forEach((li, lNum) => {
                  it(`translates list item ${lNum + 1}`, () => {
                    const targetLi = content.pillars[pIdx].sections[sIdx].list?.[lNum];
                    expect(targetLi).toBeDefined();
                    expect(targetLi?.length).toBeGreaterThan(0);
                  });
                });
              }
            });
          });

          // Test Related Links
          ptPillar.related.forEach((rel, rIdx) => {
            it(`translates related link ${rIdx + 1} (${rel.slug})`, () => {
              const targetRel = content.pillars[pIdx].related[rIdx];
              expect(targetRel).toBeDefined();
              expect(targetRel.slug).toBe(rel.slug);
              expect(targetRel.label.length).toBeGreaterThan(0);
            });
          });

        });
      });
    });

    describe('Blog Posts Structural Integrity', () => {
      it(`matches total posts count`, () => {
        expect(content.posts.length).toBe(ptContent.posts.length);
      });

      ptContent.posts.forEach((ptPost, pIdx) => {
        describe(`Post: ${ptPost.slug}`, () => {
          
          it(`exists in ${name} at index ${pIdx}`, () => {
            expect(content.posts[pIdx]).toBeDefined();
            expect(content.posts[pIdx].slug).toBe(ptPost.slug);
          });

          it(`has translated title, excerpt and category`, () => {
            const targetPost = content.posts[pIdx];
            expect(targetPost.title.length).toBeGreaterThan(0);
            expect(targetPost.excerpt.length).toBeGreaterThan(0);
            expect(targetPost.category.length).toBeGreaterThan(0);
          });

          // Test every section
          ptPost.sections.forEach((ptSec, sIdx) => {
            describe(`Section ${sIdx + 1}`, () => {
              it(`exists`, () => {
                expect(content.posts[pIdx].sections[sIdx]).toBeDefined();
              });

              if (ptSec.paragraphs) {
                ptSec.paragraphs.forEach((p, pNum) => {
                  it(`translates paragraph ${pNum + 1}`, () => {
                    const targetP = content.posts[pIdx].sections[sIdx].paragraphs?.[pNum];
                    expect(targetP).toBeDefined();
                    expect(targetP?.length).toBeGreaterThan(0);
                  });
                });
              }

              if (ptSec.list) {
                ptSec.list.forEach((li, lNum) => {
                  it(`translates list item ${lNum + 1}`, () => {
                    const targetLi = content.posts[pIdx].sections[sIdx].list?.[lNum];
                    expect(targetLi).toBeDefined();
                    expect(targetLi?.length).toBeGreaterThan(0);
                  });
                });
              }
            });
          });
        });
      });
    });

    describe('FAQ Integrity', () => {
      it(`matches total FAQ items count`, () => {
        expect(content.faq.length).toBe(ptContent.faq.length);
      });

      ptContent.faq.forEach((ptFaq, fIdx) => {
        it(`translates FAQ item ${fIdx + 1} Question & Answer`, () => {
          const targetFaq = content.faq[fIdx];
          expect(targetFaq).toBeDefined();
          expect(targetFaq.question.length).toBeGreaterThan(0);
          expect(targetFaq.answer.length).toBeGreaterThan(0);
        });
      });
    });

  });
});
