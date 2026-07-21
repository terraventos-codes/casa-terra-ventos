import { render, screen, fireEvent } from '@testing-library/react';
import { LeadCapture } from '@/components/listing/LeadCapture';
import { showToast } from '@/lib/toast';

jest.mock('@/lib/toast', () => ({ showToast: jest.fn() }));

const mockShowToast = showToast as jest.Mock;

const mockDict = {
  lead: {
    title: 'Avise quando abrir a temporada de vento',
    text: 'Deixe seu e-mail e seja o primeiro a saber.',
    placeholder: 'seu@email.com',
    cta: 'Quero ser avisado',
    toast: 'Você entrou na lista de espera',
  },
};

describe('LeadCapture form (waitlist opt-in)', () => {
  beforeEach(() => {
    mockShowToast.mockClear();
  });

  it('shows a toast and clears the field after submitting a valid email', () => {
    render(<LeadCapture dict={mockDict as any} />);

    const input = screen.getByPlaceholderText('seu@email.com') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'guest@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: mockDict.lead.cta }));

    expect(mockShowToast).toHaveBeenCalledWith(mockDict.lead.toast);
    expect(input.value).toBe('');
  });

  it('does not show a toast when submitting with an empty email', () => {
    render(<LeadCapture dict={mockDict as any} />);

    const form = screen.getByRole('button', { name: mockDict.lead.cta }).closest('form')!;
    fireEvent.submit(form);

    expect(mockShowToast).not.toHaveBeenCalled();
  });
});
