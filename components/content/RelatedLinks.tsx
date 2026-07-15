import Link from "next/link";
import type { RelatedLink } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function RelatedLinks({ locale, title, links }: { locale: Locale; title: string; links: RelatedLink[] }) {
  return (
    <div className="rounded-md border border-line bg-card p-5">
      <h4 className="mb-3.5 text-[0.7rem] tracking-[0.14em] text-ink-soft uppercase">{title}</h4>
      {links.map((link) => {
        const href = link.type === "pillar" ? `/${locale}/${link.slug}` : `/${locale}/blog/${link.slug}`;
        return (
          <Link
            key={link.slug}
            href={href}
            className="flex justify-between border-b border-line py-2.5 text-[0.92rem] font-semibold last:border-none"
          >
            {link.label}
            <span className="text-sand">›</span>
          </Link>
        );
      })}
    </div>
  );
}
