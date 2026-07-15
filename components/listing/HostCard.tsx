import Image from "next/image";
import { avatarUrl } from "@/lib/photos";
import type { Dictionary } from "@/lib/i18n";

export function HostCard({ dict }: { dict: Dictionary }) {
  const { host } = dict;
  return (
    <div className="flex items-center gap-[26px] rounded-md border border-line bg-card p-7 shadow-soft max-[640px]:flex-col max-[640px]:text-center">
      <div className="relative h-[92px] w-[92px] flex-none overflow-hidden rounded-full bg-sand-soft">
        <Image src={avatarUrl(240)} alt={host.name} fill sizes="92px" className="object-cover" />
      </div>
      <div>
        <h3 className="text-[1.4rem]">{host.name}</h3>
        <div className="mt-2.5 mb-3 flex flex-wrap gap-x-4.5 gap-y-1.5 text-[0.84rem] font-semibold text-ink-soft max-[640px]:justify-center">
          {host.meta.map((m, i) => (
            <span key={i} className={i === 0 ? "text-sand" : undefined}>
              {m}
            </span>
          ))}
        </div>
        <p className="max-w-[52ch] text-[0.94rem] text-ink-soft">{host.bio}</p>
        <span className="mt-3 inline-block text-[0.82rem] font-bold text-brandgreen">● {host.badge}</span>
      </div>
    </div>
  );
}
