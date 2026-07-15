import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hanken, cormorant } from "@/app/fonts";
import "@/app/globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsappFab } from "@/components/WhatsappFab";
import { Toast } from "@/components/Toast";
import { locales, isLocale, getDictionary, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale;
  const dict = await getDictionary(locale);

  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}`]));

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: dict.meta.homeTitle, template: `%s · Casa Terra Ventos` },
    description: dict.meta.homeDescription,
    alternates: { canonical: `/${locale}`, languages },
    openGraph: {
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      locale,
      siteName: "Casa Terra Ventos",
      type: "website",
      images: [
        {
          url: "https://a0.muscache.com/im/pictures/hosting/Hosting-1613864657831968386/original/689364ed-bbed-49dd-8019-6d38d6c64794.jpeg?im_w=1200",
          width: 1200,
          height: 800,
          alt: "Casa Terra Ventos",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
      images: ["https://a0.muscache.com/im/pictures/hosting/Hosting-1613864657831968386/original/689364ed-bbed-49dd-8019-6d38d6c64794.jpeg?im_w=1200"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = await getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Casa Terra Ventos",
    description: dict.meta.homeDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cruz",
      addressRegion: "CE",
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: -2.906, longitude: -40.507 },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.88",
      reviewCount: "33",
    },
    petsAllowed: true,
    numberOfRooms: 3,
    occupancy: { "@type": "QuantitativeValue", maxValue: 6 },
  };

  return (
    <html lang={locale} className={`${hanken.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
