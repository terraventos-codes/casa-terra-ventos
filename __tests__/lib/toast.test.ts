import { showToast, TOAST_EVENT } from '@/lib/toast';

describe('lib/toast', () => {
  it('dispatches a CustomEvent with the message as detail', () => {
    const handler = jest.fn();
    window.addEventListener(TOAST_EVENT, handler);

    showToast('Você entrou na lista de espera');

    expect(handler).toHaveBeenCalledTimes(1);
    const event = handler.mock.calls[0][0] as CustomEvent<string>;
    expect(event.detail).toBe('Você entrou na lista de espera');

    window.removeEventListener(TOAST_EVENT, handler);
  });
});
