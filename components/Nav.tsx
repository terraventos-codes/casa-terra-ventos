"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Pill } from "./Pill";
import { locales, type Locale, type Dictionary } from "@/lib/i18n";
import { genericWhatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/ui";

const LANG_LABEL: Record<Locale, string> = { pt: "PT", en: "EN", es: "ES" };

export function Nav({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() ?? `/${locale}`;

  const items = [
    { key: "casa", href: `/${locale}`, label: dict.nav.casa },
    { key: "prea", href: `/${locale}/prea`, label: dict.nav.prea },
    { key: "kitesurf", href: `/${locale}/kitesurf`, label: dict.nav.kitesurf },
    { key: "blog", href: `/${locale}/blog`, label: dict.nav.blog },
    { key: "faq", href: `/${locale}/faq`, label: dict.nav.faq },
  ];

  function isActive(href: string, key: string) {
    if (key === "casa") return pathname === href;
    return pathname.startsWith(href);
  }

  function localizedPath(target: Locale) {
    const rest = pathname.split("/").slice(2).join("/");
    return rest ? `/${target}/${rest}` : `/${target}`;
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-[18px] px-8 py-[14px] max-[640px]:gap-2 max-[640px]:px-3 max-[400px]:gap-1 max-[400px]:px-2">
        <Logo locale={locale} />

        <div className="flex gap-6 text-[0.92rem] font-semibold text-ink-soft max-[640px]:hidden">
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "whitespace-nowrap border-b-2 border-transparent py-1",
                isActive(item.href, item.key) ? "border-sand text-ink" : "hover:text-ink"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 max-[640px]:gap-2 max-[400px]:gap-1">
          <div className="flex rounded-full border border-line-2 bg-white p-[3px]">
            {locales.map((l) => (
              <Link
                key={l}
                href={localizedPath(l)}
                className={cn(
                  "rounded-full px-[9px] py-[6px] text-[0.74rem] font-bold transition-colors max-[640px]:px-2 max-[640px]:py-1 max-[640px]:text-[0.65rem] max-[400px]:px-1.5 max-[400px]:text-[0.6rem]",
                  l === locale ? "bg-sand text-white" : "text-ink-soft hover:text-ink"
                )}
              >
                {LANG_LABEL[l]}
              </Link>
            ))}
          </div>
          <Pill href={genericWhatsappUrl(locale)} variant="whatsapp" external dot>
            {dict.nav.reservar}
          </Pill>
        </div>
      </div>
    </nav>
  );
}
