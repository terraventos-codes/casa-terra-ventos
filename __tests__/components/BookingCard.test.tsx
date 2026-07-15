import { render, screen, fireEvent } from '@testing-library/react';
import { BookingCard } from '@/components/listing/BookingCard';

const mockDict = {
  booking: {
    checkRates: "Verificar tarifas",
    illustrative: "Valores ilustrativos",
    checkin: "Check-in",
    checkout: "Check-out",
    guests: "Hóspedes",
    cta: "Reservar pelo WhatsApp",
    cta2: "Solicitar reserva",
    cta2Toast: "Pagamento em breve",
    note: "Sem taxas",
    trust: "Reserva segura"
  },
  listing: {
    rating: "4.8"
  },
  reviews: {
    count: "33 avaliações"
  }
};

describe('BookingCard Component', () => {
  it('renders booking fields correctly', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    expect(screen.getByText('Verificar tarifas')).toBeInTheDocument();
    expect(screen.getByText('Valores ilustrativos')).toBeInTheDocument();
    expect(screen.getByText('Hóspedes')).toBeInTheDocument();
  });

  it('renders primary WhatsApp button', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    const whatsappBtn = screen.getByRole('button', { name: /Reservar pelo WhatsApp/i });
    expect(whatsappBtn).toBeInTheDocument();
  });

  it('renders secondary booking button', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    const secondaryBtn = screen.getByRole('button', { name: /Solicitar reserva/i });
    expect(secondaryBtn).toBeInTheDocument();
  });
});
