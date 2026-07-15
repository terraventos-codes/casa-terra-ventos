import type { Dictionary } from "@/lib/i18n";

export function ListingHeader({ dict }: { dict: Dictionary }) {
  const { listing } = dict;
  return (
    <div className="pt-8 pb-[18px]">
      <h1 className="text-[clamp(1.9rem,4vw,2.9rem)]">{listing.h1}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[0.95rem] font-medium text-ink-soft">
        <span>
          ★ <b className="text-sand">{listing.rating}</b>
        </span>
        <span className="h-1 w-1 rounded-full bg-line-2" />
        <span>{listing.reviewsCount}</span>
        <span className="h-1 w-1 rounded-full bg-line-2" />
        <span className="rounded-full bg-sand-soft px-3 py-[5px] text-[0.8rem] font-bold text-[#8a6d2f]">
          {listing.hostTag}
        </span>
        <span className="h-1 w-1 rounded-full bg-line-2" />
        <span>{listing.location}</span>
      </div>
    </div>
  );
}
