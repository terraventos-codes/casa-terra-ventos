import Image from "next/image";
import { photoUrl } from "@/lib/photos";
import { Pill } from "@/components/Pill";
import type { Locale, Dictionary } from "@/lib/i18n";

export function HouseCtaCard({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <div className="overflow-hidden rounded-md border border-line bg-card shadow-soft">
      <div className="relative h-[150px] bg-sand-soft">
        <Image src={photoUrl(0, 720)} alt={dict.pillar.houseCtaTitle} fill sizes="320px" className="object-cover" />
      </div>
      <div className="p-5">
        <h4 className="mb-1 text-[1.1rem]">{dict.pillar.houseCtaTitle}</h4>
        <p className="mb-3.5 text-[0.86rem] text-ink-soft">{dict.pillar.houseCtaText}</p>
        <Pill href={`/${locale}`} variant="line" dot className="w-full justify-center">
          {dict.pillar.houseCtaButton}
        </Pill>
      </div>
    </div>
  );
}
