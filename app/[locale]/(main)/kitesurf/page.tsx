import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary, locales } from "@/lib/i18n";
import { getPillar } from "@/lib/content";
import { PillarPage } from "@/components/content/PillarPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const pillar = getPillar(rawLocale, "kitesurf");
  if (!pillar) return {};
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}/kitesurf`]));
  return {
    title: pillar.h1,
    description: pillar.sub,
    alternates: { canonical: `/${rawLocale}/kitesurf`, languages },
  };
}

export default async function KitesurfPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const dict = await getDictionary(rawLocale);
  const pillar = getPillar(rawLocale, "kitesurf");
  if (!pillar) notFound();

  return <PillarPage locale={rawLocale} dict={dict} pillar={pillar} />;
}
