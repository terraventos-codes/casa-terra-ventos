import { render, screen, fireEvent } from '@testing-library/react';
import { Gallery } from '@/components/listing/Gallery';

describe('Gallery lightbox interaction', () => {
  it('opens the lightbox when the hero photo is clicked and closes on Escape', () => {
    render(<Gallery seeAllLabel="Mostrar todas as fotos" alt="Casa Terra Ventos" />);

    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByAltText('Casa Terra Ventos')[0]);
    expect(screen.getByRole('button', { name: /close/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
  });

  it('opens the lightbox via the "see all photos" button and closes via its close button', () => {
    render(<Gallery seeAllLabel="Mostrar todas as fotos" alt="Casa Terra Ventos" />);

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar todas as fotos' }));
    const closeButton = screen.getByRole('button', { name: /close/i });
    expect(closeButton).toBeInTheDocument();

    fireEvent.click(closeButton);
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
  });
});
