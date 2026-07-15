import Image from "next/image";
import { photoUrl } from "@/lib/photos";
import { Breadcrumb } from "./Breadcrumb";
import { Prose } from "./Prose";
import { HouseCtaCard } from "./HouseCtaCard";
import { RelatedLinks } from "./RelatedLinks";
import type { Pillar } from "@/lib/content";
import type { Locale, Dictionary } from "@/lib/i18n";

export function PillarPage({ locale, dict, pillar }: { locale: Locale; dict: Dictionary; pillar: Pillar }) {
  return (
    <div className="mx-auto max-w-[1180px] px-8 max-[640px]:px-5">
      <div className="pt-11 pb-2.5">
        <Breadcrumb items={[{ label: dict.breadcrumbHome, href: `/${locale}` }, { label: pillar.crumb }]} />
        <h1 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.3rem)]">{pillar.h1}</h1>
        <p className="mt-3.5 max-w-[52ch] text-[1.15rem] text-ink-soft">{pillar.sub}</p>
        <div className="relative mt-7 h-[340px] overflow-hidden rounded-lg bg-sand-soft">
          <Image
            src={pillar.heroImageUrl || photoUrl(pillar.heroImage, 1440)}
            alt={pillar.h1}
            fill
            sizes="1180px"
            className="object-cover"
            priority
          />
        </div>
      </div>
      <div className="grid grid-cols-[1fr_320px] items-start gap-14 py-9 max-[980px]:grid-cols-1 max-[980px]:gap-3">
        <Prose sections={pillar.sections} />
        <div className="sticky top-[88px] flex flex-col gap-4 max-[980px]:static max-[980px]:max-w-[460px]">
          <HouseCtaCard locale={locale} dict={dict} />
          <RelatedLinks locale={locale} title={dict.pillar.relatedTitle} links={pillar.related} />
        </div>
      </div>
    </div>
  );
}
