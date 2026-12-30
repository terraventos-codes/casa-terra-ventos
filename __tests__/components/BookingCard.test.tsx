import { getDictionary } from '@/lib/i18n';
import { availabilityWhatsappUrl } from '@/lib/whatsapp';
import { render, screen, fireEvent } from '@testing-library/react';
import { BookingCard } from '@/components/listing/BookingCard';

const mockDict = {
  booking: {
    checkRates: "Verificar tarifas",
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
    expect(screen.getByText('Hóspedes')).toBeInTheDocument();
  });

  it('renders primary WhatsApp button', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    const whatsappBtn = screen.getByRole('button', { name: /Reservar pelo WhatsApp/i });
    expect(whatsappBtn).toBeInTheDocument();
  });

  it.each(['pt', 'en', 'es'] as const)('shows a notice instead of the calendar when it cannot be loaded (%s)', async (locale) => {
    const openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);
    const dict = await getDictionary(locale);
    render(<BookingCard locale={locale} dict={dict} blockedRanges={null} />);
    expect(screen.getByRole('status')).toHaveTextContent(dict.booking.unavailableText);
    expect(screen.queryByRole('button', { name: /next month/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: dict.booking.unavailableCta }));
    expect(openSpy).toHaveBeenCalledWith(availabilityWhatsappUrl(locale, 6), '_blank', 'noopener,noreferrer');
    openSpy.mockRestore();
  });
});
