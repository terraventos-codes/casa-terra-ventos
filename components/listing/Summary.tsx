import type { Dictionary } from "@/lib/i18n";

export function Summary({ dict }: { dict: Dictionary }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">{dict.listing.sumTitle}</h2>
      <p className="mt-1.5 font-medium text-ink-soft">{dict.listing.sumFacts}</p>
    </div>
  );
}
