"use client";

import { useMemo, useState } from "react";
import { availabilityWhatsappUrl, buildWhatsappUrl } from "@/lib/whatsapp";
import { cn, pillClasses } from "@/lib/ui";
import { WhatsappIcon } from "@/components/WhatsappIcon";
import type { Locale, Dictionary } from "@/lib/i18n";
import type { BlockedRange } from "@/lib/airbnbCalendar";

const BASE_RATE = 800;
const EXTRA_GUEST_RATE = 100;

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function parseIsoDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function isDateBlocked(date: Date, ranges: BlockedRange[]) {
  const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (startOfDay < startOfToday) {
    return true;
  }

  return ranges.some(({ start, end }) => startOfDay >= parseIsoDate(start) && startOfDay < parseIsoDate(end));
}

function fmt(date: Date | null) {
  if (!date) return undefined;
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
}

export function BookingCard({
  locale,
  dict,
  blockedRanges: ranges = [],
}: {
  locale: Locale;
  dict: Dictionary;
  /** null = the Airbnb calendar could not be loaded. */
  blockedRanges?: BlockedRange[] | null;
}) {
  const calendarUnavailable = ranges === null;
  const blockedRanges = useMemo(() => ranges ?? [], [ranges]);
  const { booking } = dict;
  const today = useMemo(() => new Date(), []);
  const [guests, setGuests] = useState(6);
  const [calDate, setCalDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [checkin, setCheckin] = useState<Date | null>(null);
  const [checkout, setCheckout] = useState<Date | null>(null);

  const monthLabel = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(calDate),
    [calDate, locale]
  );

  const weekdayLabels = useMemo(() => {
    const sunday = new Date(2024, 0, 7);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(sunday);
      d.setDate(sunday.getDate() + i);
      return new Intl.DateTimeFormat(locale, { weekday: "narrow" }).format(d);
    });
  }, [locale]);

  const cells = useMemo(() => {
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const list: Array<{ date: Date; blocked: boolean } | null> = [];
    for (let i = 0; i < firstWeekday; i++) list.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      list.push({ date, blocked: isDateBlocked(date, blockedRanges) });
    }
    return list;
  }, [calDate, blockedRanges]);

  function pick(date: Date) {
    if (isDateBlocked(date, blockedRanges)) return;

    if (!checkin || checkout) {
      setCheckin(date);
      setCheckout(null);
    } else if (date > checkin) {
      let hasBlockedInBetween = false;
      const curr = new Date(checkin);
      curr.setDate(curr.getDate() + 1);
      while (curr < date) {
        if (isDateBlocked(curr, blockedRanges)) {
          hasBlockedInBetween = true;
          break;
        }
        curr.setDate(curr.getDate() + 1);
      }

      if (hasBlockedInBetween) {
        setCheckin(date);
        setCheckout(null);
      } else {
        setCheckout(date);
      }
    } else {
      setCheckin(date);
      setCheckout(null);
    }
  }

  const nights = checkin && checkout ? Math.round((checkout.getTime() - checkin.getTime()) / 86400000) : 0;
  const nightlyRate = BASE_RATE + (guests - 1) * EXTRA_GUEST_RATE;
  const total = nights * nightlyRate;

  function handleWhatsapp() {
    const url = calendarUnavailable
      ? availabilityWhatsappUrl(locale, guests)
      : buildWhatsappUrl(locale, { checkin: fmt(checkin), checkout: fmt(checkout), guests });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <aside className="sticky top-[88px] max-[980px]:static max-[980px]:max-w-[460px]">
      <div className="rounded-md border border-line bg-card p-6 shadow-card">
        <div className="mb-4 flex items-baseline justify-between gap-2.5">
          <span className="text-[1.15rem] font-extrabold">
            {calendarUnavailable ? booking.unavailableTitle : booking.checkRates}
          </span>
          <span className="text-[0.84rem] font-semibold whitespace-nowrap text-ink-soft">
            <span className="text-sand">★</span> {dict.listing.rating} · {dict.reviews.count}
          </span>
        </div>

        {calendarUnavailable ? (
          <p role="status" className="rounded-xl bg-sand-soft px-4 py-3.5 text-[0.9rem] leading-relaxed text-ink">
            {booking.unavailableText}
          </p>
        ) : (
        <div className="rounded-xl border-[1.5px] border-line-2 p-3.5">
          <div className="mb-2.5 flex items-center justify-between">
            <b className="text-[0.92rem] capitalize">{monthLabel}</b>
            <div className="flex gap-1.5">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setCalDate(new Date(calDate.getFullYear(), calDate.getMonth() - 1, 1))}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-line-2 bg-white text-[0.9rem] text-ink hover:bg-sand-soft transition-colors"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setCalDate(new Date(calDate.getFullYear(), calDate.getMonth() + 1, 1))}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-line-2 bg-white text-[0.9rem] text-ink hover:bg-sand-soft transition-colors"
              >
                ›
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-[3px]">
            {weekdayLabels.map((w, i) => (
              <div key={i} className="py-1 text-center text-[0.62rem] font-bold text-ink-soft uppercase">
                {w}
              </div>
            ))}
            {cells.map((cell, i) => {
              if (!cell) return <div key={i} className="invisible aspect-square" />;
              const isEdge = (checkin && sameDay(cell.date, checkin)) || (checkout && sameDay(cell.date, checkout));
              const inRange = checkin && checkout && cell.date > checkin && cell.date < checkout;
              return (
                <button
                  type="button"
                  key={i}
                  disabled={cell.blocked}
                  onClick={() => pick(cell.date)}
                  className={cn(
                    "grid aspect-square place-items-center rounded-lg text-[0.8rem] transition-colors relative",
                    cell.blocked
                      ? "bg-[#f5f2ed] text-[#b8b2a6] line-through cursor-not-allowed opacity-75"
                      : "cursor-pointer font-medium text-ink hover:bg-sand-soft hover:font-bold",
                    isEdge && "bg-ink text-white font-bold hover:bg-ink",
                    inRange && "bg-sand-soft text-ink font-semibold"
                  )}
                >
                  {cell.date.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-around border-t border-line-2/60 pt-2.5 text-[0.72rem] text-ink-soft font-medium">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-sand border border-sand-dark/20" />
              <span>{(booking as Record<string, string>).legendAvailable ?? "Disponível"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#f5f2ed] border border-line-2 text-[#b8b2a6] text-[8px] flex items-center justify-center font-bold">✕</span>
              <span>{(booking as Record<string, string>).legendBlocked ?? "Indisponível"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-ink" />
              <span>{(booking as Record<string, string>).legendSelected ?? "Selecionado"}</span>
            </div>
          </div>
        </div>
        )}

        {checkin && !checkout && (
          <div className="mt-2.5 text-center text-[0.78rem] font-semibold text-[#8a6d2f] bg-sand-soft/60 rounded-lg py-1.5 px-2">
            Check-in: {fmt(checkin)} · {(booking as Record<string, string>).selectCheckout ?? "Selecione a data de saída"}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between rounded-xl border-[1.5px] border-line-2 px-3.5 py-2.5">
          <label className="text-[0.68rem] font-extrabold tracking-[0.1em] uppercase">
            {booking.guests}
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Decrease guests"
              disabled={guests <= 1}
              onClick={() => setGuests(g => Math.max(1, g - 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-line-2 bg-white text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:bg-sand-soft transition-colors"
            >
              <span className="text-[1.2rem] leading-none mb-[2px]">−</span>
            </button>
            <span className="w-3 text-center text-[0.95rem] font-bold text-ink">{guests}</span>
            <button
              type="button"
              aria-label="Increase guests"
              disabled={guests >= 6}
              onClick={() => setGuests(g => Math.min(6, g + 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-line-2 bg-white text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:bg-sand-soft transition-colors"
            >
              <span className="text-[1.2rem] leading-none mb-[2px]">+</span>
            </button>
          </div>
        </div>

        {nights > 0 && (
          <div className="mt-3.5 rounded-xl bg-sand-soft px-4 py-3.5 text-[0.9rem]">
            <span className="text-[1.3rem] font-extrabold">
              {new Intl.NumberFormat(locale, {
                style: "currency",
                currency: "BRL",
                maximumFractionDigits: 0,
              }).format(total)}
            </span>{" "}
            · {nights} {nights > 1 ? booking.nights : booking.night}
            <br />
            <small className="font-bold text-[#8a6d2f]">{booking.estimate}</small>
          </div>
        )}

        <button
          type="button"
          onClick={handleWhatsapp}
          className={pillClasses({ className: "mt-3.5 w-full justify-center bg-ink text-white" })}
        >
          <WhatsappIcon />
          {calendarUnavailable ? booking.unavailableCta : booking.cta}
        </button>
        <p className="mt-3 text-center text-[0.8rem] text-ink-soft">{booking.note}</p>
      </div>
    </aside>
  );
}
