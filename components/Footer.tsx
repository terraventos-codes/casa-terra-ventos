import Link from "next/link";
import { Logo } from "./Logo";
import type { Locale, Dictionary } from "@/lib/i18n";
import { genericWhatsappUrl } from "@/lib/whatsapp";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="mt-10 border-t border-line px-8 py-10 pt-[60px] pb-10 max-[640px]:px-5 text-center">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-10 grid grid-cols-[1.6fr_1fr_1fr] gap-10 max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div>
            <div className="mb-3.5 flex justify-center">
              <Logo locale={locale} />
            </div>
            <p className="mx-auto max-w-[36ch] text-[0.94rem] text-ink-soft">{dict.footer.about}</p>
          </div>

          <div>
            <h4 className="mb-4 text-[0.68rem] font-bold tracking-[0.14em] text-ink-soft uppercase">
              {dict.footer.navTitle}
            </h4>
            <Link href={`/${locale}/prea`} className="mb-2.5 block text-[0.95rem] font-medium hover:text-sand">
              {dict.nav.prea}
            </Link>
            <Link href={`/${locale}/kitesurf`} className="mb-2.5 block text-[0.95rem] font-medium hover:text-sand">
              {dict.nav.kitesurf}
            </Link>
            <Link href={`/${locale}/blog`} className="mb-2.5 block text-[0.95rem] font-medium hover:text-sand">
              {dict.nav.blog}
            </Link>
            <Link href={`/${locale}/faq`} className="mb-2.5 block text-[0.95rem] font-medium hover:text-sand">
              {dict.faq.breadcrumb}
            </Link>
          </div>

          <div>
            <h4 className="mb-4 text-[0.68rem] font-bold tracking-[0.14em] text-ink-soft uppercase">
              {dict.footer.contactTitle}
            </h4>
            <a href={genericWhatsappUrl(locale)} target="_blank" rel="noopener noreferrer" className="mb-2.5 block text-[0.95rem] font-medium hover:text-sand">
              {dict.footer.phone}
            </a>
            <a href={`mailto:${dict.footer.email}`} className="mb-2.5 block text-[0.95rem] font-medium hover:text-sand">
              {dict.footer.email}
            </a>
            <div className="mb-2.5 text-[0.95rem] font-medium">{dict.footer.city}</div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 border-t border-line pt-6 text-[0.82rem] font-medium text-ink-soft sm:flex-row sm:justify-between">
          <span>{dict.footer.project}</span>
          <span>{dict.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
