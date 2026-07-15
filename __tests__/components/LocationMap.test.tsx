import { render, screen } from '@testing-library/react';
import { LocationMap } from '@/components/listing/LocationMap';

const mockDict = {
  location: {
    title: "Localização",
    address: "Endereço",
    map: "Ver Mapa"
  }
};

describe('LocationMap Link Testing', () => {
  it('renders section title and iframe', () => {
    render(<LocationMap dict={mockDict as any} />);
    expect(screen.getByText('Localização')).toBeInTheDocument();
    
    // Check if the iframe is rendered
    const iframe = screen.getByTitle('Localização');
    expect(iframe).toBeInTheDocument();
    expect(iframe.tagName.toLowerCase()).toBe('iframe');
  });
});
