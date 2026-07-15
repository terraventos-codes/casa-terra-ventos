import type { Locale } from "./i18n";

const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5585985572807";

export type Booking = {
  checkin?: string;
  checkout?: string;
  guests: number;
};

const template: Record<Locale, (b: Booking) => string> = {
  pt: (b) =>
    `Olá, gostaria de reservar a casa da data ${b.checkin ?? "a definir"} até ${b.checkout ?? "a definir"}${b.guests ? ` para ${b.guests} hóspedes` : ""}.`,
  en: (b) =>
    `Hello, I would like to book the house from the date ${b.checkin ?? "to define"} to ${b.checkout ?? "to define"}${b.guests ? ` for ${b.guests} guests` : ""}.`,
  es: (b) =>
    `Hola, me gustaría reservar la casa desde la fecha ${b.checkin ?? "a definir"} hasta el ${b.checkout ?? "a definir"}${b.guests ? ` para ${b.guests} huéspedes` : ""}.`,
};

export function buildWhatsappUrl(locale: Locale, booking: Booking) {
  const text = template[locale](booking);
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function genericWhatsappUrl(locale: Locale) {
  return buildWhatsappUrl(locale, { guests: 6 });
}
