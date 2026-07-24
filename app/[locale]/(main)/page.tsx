import type { Metadata } from "next";
import { isLocale, getDictionary, locales, type Locale } from "@/lib/i18n";
import { getBlockedRanges } from "@/lib/airbnbCalendar";
import { ListingHeader } from "@/components/listing/ListingHeader";
import { Gallery } from "@/components/listing/Gallery";
import { Summary } from "@/components/listing/Summary";
import { Highlights } from "@/components/listing/Highlights";
import { Amenities } from "@/components/listing/Amenities";
import { VimeoVideo } from "@/components/listing/VimeoVideo";
import { BookingCard } from "@/components/listing/BookingCard";
import { Experiences } from "@/components/listing/Experiences";
import { Reviews } from "@/components/listing/Reviews";
import { ProofStrip } from "@/components/listing/ProofStrip";
import { HostCard } from "@/components/listing/HostCard";
import { LocationMap } from "@/components/listing/LocationMap";
import { LeadCapture } from "@/components/listing/LeadCapture";
import { FadeIn } from "@/components/FadeIn";

function Divider() {
  return <div className="my-8 h-px bg-line" />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = await getDictionary(rawLocale);
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}`]));
  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    alternates: { canonical: `/${rawLocale}`, languages },
  };
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const locale: Locale = rawLocale;
  const [dict, blockedRanges] = await Promise.all([getDictionary(locale), getBlockedRanges()]);

  return (
    <div className="mx-auto max-w-[1180px] px-8 max-[640px]:px-5">
      <ListingHeader dict={dict} />
      <Gallery seeAllLabel={dict.listing.seeAll} alt={dict.listing.h1} />

      <div className="grid grid-cols-[1fr_380px] items-start gap-14 py-10 max-[980px]:grid-cols-1 max-[980px]:gap-3">
        <div>
          <Summary dict={dict} />
          <FadeIn><Highlights dict={dict} /></FadeIn>
          <FadeIn><Divider /></FadeIn>
          <FadeIn delay={100}><p className="text-[1.05rem] leading-[1.75] text-[#33302B]">{dict.listing.desc}</p></FadeIn>
          <FadeIn><Divider /></FadeIn>
          <FadeIn delay={100}><Amenities dict={dict} /></FadeIn>
        </div>
        <FadeIn delay={200}><BookingCard locale={locale} dict={dict} blockedRanges={blockedRanges} /></FadeIn>
      </div>

      <FadeIn delay={150}>
        <VimeoVideo videoId="1212523332" className="my-6 aspect-[16/9] max-h-[520px]" />
      </FadeIn>

      <FadeIn><Divider /></FadeIn>
      <FadeIn delay={100}><Experiences dict={dict} /></FadeIn>

      <FadeIn><Divider /></FadeIn>
      <FadeIn delay={100}><Reviews dict={dict} /></FadeIn>

      <FadeIn><Divider /></FadeIn>
      <FadeIn delay={100}><ProofStrip dict={dict} /></FadeIn>

      <FadeIn><Divider /></FadeIn>
      <FadeIn delay={100}><HostCard dict={dict} /></FadeIn>

      <FadeIn><Divider /></FadeIn>
      <FadeIn delay={100}><LocationMap dict={dict} /></FadeIn>

      <FadeIn delay={150}><LeadCapture dict={dict} /></FadeIn>
    </div>
  );
}
