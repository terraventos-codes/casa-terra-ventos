import { render, screen, fireEvent } from '@testing-library/react';
import { FaqAccordion } from '@/components/content/FaqAccordion';
import type { FaqItem } from '@/lib/content';

const items: FaqItem[] = [
  { question: 'Posso levar meu pet?', answer: 'Sim, a casa é pet friendly.' },
  { question: 'Qual o horário de check-in?', answer: 'A partir das 15h.' },
  { question: 'Como funciona o pagamento?', answer: 'Direto pelo WhatsApp, sem taxas.' },
];

describe('FaqAccordion open/close interaction', () => {
  it('renders every question collapsed by default', () => {
    render(<FaqAccordion items={items} />);
    items.forEach((item) => {
      const button = screen.getByRole('button', { name: new RegExp(item.question) });
      expect(button).toHaveAttribute('aria-expanded', 'false');
    });
  });

  it('expands an item on click and collapses it again on a second click', () => {
    render(<FaqAccordion items={items} />);
    const button = screen.getByRole('button', { name: new RegExp(items[0].question) });

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('only keeps one item open at a time', () => {
    render(<FaqAccordion items={items} />);
    const [first, second] = items.map((item) =>
      screen.getByRole('button', { name: new RegExp(item.question) })
    );

    fireEvent.click(first);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'true');
  });

  it('always renders the answer text in the DOM regardless of open state', () => {
    render(<FaqAccordion items={items} />);
    items.forEach((item) => {
      expect(screen.getByText(item.answer)).toBeInTheDocument();
    });
  });
});
