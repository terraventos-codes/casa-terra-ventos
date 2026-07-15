import { render, screen } from '@testing-library/react';
import { Breadcrumb } from '@/components/content/Breadcrumb';

describe('Breadcrumb Navigation Matrix', () => {
  const variations = [
    { name: '1 item', items: [{ label: 'Home', href: '/' }] },
    { name: '2 items', items: [{ label: 'Home', href: '/' }, { label: 'Blog' }] },
    { name: '3 items', items: [{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Article' }] },
    { name: '4 items', items: [{ label: 'Home', href: '/' }, { label: 'Category', href: '/category' }, { label: 'Sub', href: '/sub' }, { label: 'Item' }] },
  ];

  describe.each(variations)('Variation: $name', ({ items }) => {
    it(`renders ${items.length} breadcrumb parts`, () => {
      render(<Breadcrumb items={items} />);
      
      // All items should be present
      items.forEach((item) => {
        expect(screen.getByText(item.label)).toBeInTheDocument();
      });

      // Links should be present for items with href
      const links = screen.queryAllByRole('link');
      const expectedLinksCount = items.filter(i => i.href).length;
      expect(links.length).toBe(expectedLinksCount);

      // Carets should be rendered between items
      // (length - 1) carets
      const carets = screen.queryAllByText('›');
      expect(carets.length).toBe(items.length > 0 ? items.length - 1 : 0);
    });

    it('correctly sets last item as text and not a link', () => {
      render(<Breadcrumb items={items} />);
      const lastItem = items[items.length - 1];
      const link = screen.queryByRole('link', { name: lastItem.label });
      if (!lastItem.href) {
        expect(link).not.toBeInTheDocument();
      }
    });
  });
});
