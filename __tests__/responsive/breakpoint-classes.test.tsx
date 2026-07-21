import { render, screen } from '@testing-library/react';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { WhatsappFab } from '@/components/WhatsappFab';
import { Gallery } from '@/components/listing/Gallery';
import { Amenities } from '@/components/listing/Amenities';
import { Experiences } from '@/components/listing/Experiences';
import { Reviews } from '@/components/listing/Reviews';
import { LeadCapture } from '@/components/listing/LeadCapture';
import { PillarPage } from '@/components/content/PillarPage';
import { getDictionary } from '@/lib/i18n';
import { getPillar } from '@/lib/content';

/**
 * These tests can't render real breakpoints (jsdom has no layout engine), so
 * instead they pin the Tailwind responsive utility classes that make
 * components stack/hide on mobile & tablet. If one of these classes gets
 * dropped in a refactor, this fails immediately, without needing the
 * Playwright browser suite (e2e/responsive.spec.ts) to catch it.
 */
describe('Responsive breakpoint classes are present (fast regression guard)', () => {
  it('Nav: desktop link list collapses below 640px, WhatsApp CTA never does', async () => {
    const dict = await getDictionary('pt');
    const { container } = render(<Nav locale="pt" dict={dict} />);

    const linkList = container.querySelector('div.flex.gap-6');
    expect(linkList?.className).toContain('max-[640px]:hidden');

    const reservarLink = screen.getByRole('link', { name: dict.nav.reservar });
    expect(reservarLink.className).not.toContain('hidden');
  });

  it('Footer: nav columns collapse 3 -> 2 -> 1 as the viewport narrows', async () => {
    const dict = await getDictionary('pt');
    const { container } = render(<Footer locale="pt" dict={dict} />);

    const columns = container.querySelector('.grid.grid-cols-\\[1\\.6fr_1fr_1fr\\]');
    expect(columns?.className).toContain('max-[980px]:grid-cols-2');
    expect(columns?.className).toContain('max-[640px]:grid-cols-1');
  });

  it('WhatsappFab: label hides on mobile but the icon (and tap target) remains', async () => {
    const dict = await getDictionary('pt');
    render(<WhatsappFab locale="pt" dict={dict} />);

    const label = screen.getByText(dict.nav.fale);
    expect(label.className).toContain('max-[640px]:hidden');
  });

  it('Gallery: side thumbnails are hidden below 640px, only the hero photo remains', () => {
    const { container } = render(<Gallery seeAllLabel="Ver fotos" alt="Casa" />);
    const figures = container.querySelectorAll('figure');
    // First figure is the hero (always visible); the rest are the thumbnail rail.
    expect(figures.length).toBeGreaterThan(1);
    for (let i = 1; i < figures.length; i++) {
      expect(figures[i].className).toContain('max-[640px]:hidden');
    }
  });

  it('Amenities: two columns collapse to one below 640px', async () => {
    const dict = await getDictionary('pt');
    const { container } = render(<Amenities dict={dict} />);
    const grid = container.querySelector('.grid.grid-cols-2');
    expect(grid?.className).toContain('max-[640px]:grid-cols-1');
  });

  it('Experiences: four columns collapse 4 -> 2 -> 1', async () => {
    const dict = await getDictionary('pt');
    const { container } = render(<Experiences dict={dict} />);
    const grid = container.querySelector('.grid.grid-cols-4');
    expect(grid?.className).toContain('max-[980px]:grid-cols-2');
    expect(grid?.className).toContain('max-[640px]:grid-cols-1');
  });

  it('Reviews: three columns collapse to one below 980px', async () => {
    const dict = await getDictionary('pt');
    const { container } = render(<Reviews dict={dict} />);
    const grid = container.querySelector('.grid.grid-cols-3');
    expect(grid?.className).toContain('max-[980px]:grid-cols-1');
  });

  it('LeadCapture: two-column form collapses to one below 980px and reduces padding below 640px', async () => {
    const dict = await getDictionary('pt');
    const { container } = render(<LeadCapture dict={dict} />);
    const wrapper = container.querySelector('.grid');
    expect(wrapper?.className).toContain('max-[980px]:grid-cols-1');
    expect(wrapper?.className).toContain('max-[640px]:p-7');
  });

  it('PillarPage: sidebar (CTA + related links) stacks under the article below 980px', async () => {
    const dict = await getDictionary('pt');
    const pillar = getPillar('pt', 'prea')!;
    const { container } = render(<PillarPage locale="pt" dict={dict} pillar={pillar} />);
    const grid = container.querySelector('.grid.grid-cols-\\[1fr_320px\\]');
    expect(grid?.className).toContain('max-[980px]:grid-cols-1');
  });
});
