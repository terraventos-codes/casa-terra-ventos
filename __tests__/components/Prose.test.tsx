import { render, screen } from '@testing-library/react';
import { Prose } from '@/components/content/Prose';

describe('Prose Component Rendering Matrix', () => {
  const variations = [
    { name: 'Empty Sections', sections: [] },
    { name: 'Single Text Section', sections: [{ heading: 'H1', paragraphs: ['P1'] }] },
    { name: 'Multiple Text Sections', sections: [{ heading: 'H1', paragraphs: ['P1', 'P2'] }, { heading: 'H2', paragraphs: ['P3'] }] },
    { name: 'Section with List', sections: [{ heading: 'Features', paragraphs: ['Text'], list: ['Item 1', 'Item 2'] }] },
    { name: 'Complex Section', sections: [{ heading: 'Complex', paragraphs: ['A'], list: ['B', 'C'] }, { heading: 'Basic', paragraphs: ['D'] }] },
  ];

  describe.each(variations)('Rendering $name', ({ sections }) => {
    it('renders all headings', () => {
      render(<Prose sections={sections} />);
      sections.forEach(sec => {
        expect(screen.getByText(sec.heading)).toBeInTheDocument();
      });
    });

    it('renders all paragraphs', () => {
      render(<Prose sections={sections} />);
      sections.forEach(sec => {
        sec.paragraphs?.forEach((pStr: string) => {
          expect(screen.getByText(pStr)).toBeInTheDocument();
        });
      });
    });

    it('renders all list items if present', () => {
      render(<Prose sections={sections} />);
      sections.forEach(sec => {
        if (sec.list) {
          sec.list.forEach(li => {
            expect(screen.getByText(li)).toBeInTheDocument();
          });
        }
      });
    });
  });
});
