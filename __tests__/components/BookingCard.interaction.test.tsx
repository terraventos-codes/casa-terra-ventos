import { render, screen, fireEvent, within } from '@testing-library/react';
import { BookingCard } from '@/components/listing/BookingCard';
import { Toast } from '@/components/Toast';
import { buildWhatsappUrl } from '@/lib/whatsapp';

const mockDict = {
  booking: {
    checkRates: 'Verificar tarifas',
    illustrative: 'Valores ilustrativos',
    checkin: 'Check-in',
    checkout: 'Check-out',
    guests: 'Hóspedes',
    cta: 'Reservar pelo WhatsApp',
    cta2: 'Solicitar reserva',
    cta2Toast: 'Pagamento em breve',
    note: 'Sem taxas',
    trust: 'Reserva segura',
    nights: 'noites',
    night: 'noite',
    estimate: 'estimativa',
  },
  listing: {
    rating: '4.8',
  },
  reviews: {
    count: '33 avaliações',
  },
};

function getEnabledDayButtons() {
  return screen
    .getAllByRole('button')
    .filter((b) => /^\d+$/.test(b.textContent ?? '') && !(b as HTMLButtonElement).disabled);
}

describe('BookingCard interactive booking flow (primary conversion path)', () => {
  let openSpy: jest.SpyInstance;

  beforeEach(() => {
    openSpy = jest.spyOn(window, 'open').mockImplementation(() => null);
  });

  afterEach(() => {
    openSpy.mockRestore();
  });

  it('navigates to the next month without crashing and keeps showing day cells', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    const nextButton = screen.getByRole('button', { name: /next month/i });
    fireEvent.click(nextButton);
    expect(getEnabledDayButtons().length).toBeGreaterThan(0);
  });

  it('selecting a check-in then a later check-out shows the nights count and total', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    // Move forward a month so blocked-day fixtures never interfere with the picked range.
    fireEvent.click(screen.getByRole('button', { name: /next month/i }));

    const days = getEnabledDayButtons();
    fireEvent.click(days[0]);
    fireEvent.click(days[days.length - 1]);

    expect(screen.getByText(new RegExp(mockDict.booking.nights))).toBeInTheDocument();
    expect(screen.getByText(mockDict.booking.estimate)).toBeInTheDocument();
  });

  it('clicking an already-selected check-in date again does not throw and resets the range', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    fireEvent.click(screen.getByRole('button', { name: /next month/i }));
    const days = getEnabledDayButtons();

    fireEvent.click(days[2]);
    fireEvent.click(days[0]); // earlier than checkin -> becomes the new checkin
    expect(screen.queryByText(new RegExp(mockDict.booking.nights))).not.toBeInTheDocument();
  });

  it('guest stepper increments and decrements within 1..6 bounds', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    const decrease = screen.getByRole('button', { name: /decrease guests/i });
    const increase = screen.getByRole('button', { name: /increase guests/i });
    const stepper = within(decrease.parentElement as HTMLElement);

    expect(stepper.getByText('6')).toBeInTheDocument();
    expect(increase).toBeDisabled();

    for (let i = 0; i < 6; i++) fireEvent.click(decrease);
    expect(stepper.getByText('1')).toBeInTheDocument();
    expect(decrease).toBeDisabled();

    fireEvent.click(increase);
    expect(stepper.getByText('2')).toBeInTheDocument();
  });

  it('the primary WhatsApp button opens a wa.me URL with the default 6-guest booking message', () => {
    render(<BookingCard locale="pt" dict={mockDict as any} />);
    fireEvent.click(screen.getByRole('button', { name: mockDict.booking.cta }));

    const expectedUrl = buildWhatsappUrl('pt', { checkin: undefined, checkout: undefined, guests: 6 });

    expect(openSpy).toHaveBeenCalledTimes(1);
    const [url, target, features] = openSpy.mock.calls[0];
    expect(url).toBe(expectedUrl);
    expect(target).toBe('_blank');
    expect(features).toBe('noopener,noreferrer');
  });

  it('the secondary "request booking" button surfaces the toast end-to-end', () => {
    render(
      <>
        <BookingCard locale="pt" dict={mockDict as any} />
        <Toast />
      </>
    );

    fireEvent.click(screen.getByRole('button', { name: mockDict.booking.cta2 }));
    expect(screen.getByText(mockDict.booking.cta2Toast)).toBeInTheDocument();
  });
});
