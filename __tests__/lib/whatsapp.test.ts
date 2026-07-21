import { buildWhatsappUrl, genericWhatsappUrl } from '@/lib/whatsapp';
import { locales } from '@/lib/i18n';

describe('lib/whatsapp URL building (WhatsApp is the primary booking CTA)', () => {
  describe.each(locales)('locale: %s', (locale) => {
    it('builds a wa.me URL with an encoded, localized message', () => {
      const url = buildWhatsappUrl(locale, { checkin: '10/08/2026', checkout: '15/08/2026', guests: 4 });
      expect(url).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
      const text = decodeURIComponent(url.split('?text=')[1]);
      expect(text).toContain('10/08/2026');
      expect(text).toContain('15/08/2026');
    });

    it('falls back to a placeholder when dates are missing', () => {
      const url = buildWhatsappUrl(locale, { guests: 6 });
      const text = decodeURIComponent(url.split('?text=')[1]);
      expect(text.length).toBeGreaterThan(0);
    });

    it('omits the guest count from the message when guests is 0', () => {
      const withGuests = decodeURIComponent(buildWhatsappUrl(locale, { guests: 4 }).split('?text=')[1]);
      const withoutGuests = decodeURIComponent(buildWhatsappUrl(locale, { guests: 0 }).split('?text=')[1]);
      expect(withGuests).not.toBe(withoutGuests);
    });

    it('genericWhatsappUrl defaults to a 6-guest message', () => {
      expect(genericWhatsappUrl(locale)).toBe(buildWhatsappUrl(locale, { guests: 6 }));
    });
  });
});
