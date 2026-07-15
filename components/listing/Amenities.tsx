import { Icon, type IconName } from "@/components/Icon";
import type { Dictionary } from "@/lib/i18n";

export function Amenities({ dict }: { dict: Dictionary }) {
  return (
    <div>
      <h2 className="mb-5 text-[1.35rem] font-bold">{dict.listing.amenTitle}</h2>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 max-[640px]:grid-cols-1">
        {dict.listing.amenities.map((a) => (
          <div key={a.label} className="flex items-center gap-3.5 py-[5px] text-base">
            <Icon name={a.icon as IconName} className="flex-none text-ink" />
            {a.label}
          </div>
        ))}
      </div>
    </div>
  );
}
