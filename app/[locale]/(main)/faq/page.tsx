import type { Metadata } from "next";
import { isLocale, getDictionary, locales } from "@/lib/i18n";
import { getFaq } from "@/lib/content";
import { Breadcrumb } from "@/components/content/Breadcrumb";
import { FaqAccordion } from "@/components/content/FaqAccordion";
import { Pill } from "@/components/Pill";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = await getDictionary(rawLocale);
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}/faq`]));
  return {
    title: dict.faq.title,
    description: dict.faq.subtitle,
    alternates: { canonical: `/${rawLocale}/faq`, languages },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const dict = await getDictionary(rawLocale);
  const faq = getFaq(rawLocale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-[1180px] px-8 max-[640px]:px-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="pt-11 pb-2.5">
        <Breadcrumb
          items={[{ label: dict.breadcrumbHome, href: `/${rawLocale}` }, { label: dict.faq.breadcrumb }]}
        />
        <h1 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.3rem)]">{dict.faq.title}</h1>
        <p className="mt-3.5 max-w-[52ch] text-[1.15rem] text-ink-soft">{dict.faq.subtitle}</p>
      </div>
      <FaqAccordion items={faq} />
      <div className="my-10 max-w-[760px]">
        <Pill href={`/${rawLocale}`} variant="line" dot>
          {dict.faq.cta}
        </Pill>
      </div>
    </div>
  );
}
