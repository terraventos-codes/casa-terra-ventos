import { Icon, type IconName } from "@/components/Icon";
import type { Dictionary } from "@/lib/i18n";

export function Highlights({ dict }: { dict: Dictionary }) {
  return (
    <div className="mt-5 flex flex-col">
      {dict.listing.highlights.map((h) => (
        <div key={h.title} className="flex items-start gap-4 py-[15px]">
          <Icon name={h.icon as IconName} className="mt-0.5 flex-none text-ink" />
          <div>
            <h4 className="mb-0.5 text-base font-bold">{h.title}</h4>
            <p className="text-sm text-ink-soft">{h.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
