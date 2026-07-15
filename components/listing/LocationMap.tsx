import type { Dictionary } from "@/lib/i18n";

export function LocationMap({ dict }: { dict: Dictionary }) {
  return (
    <div>
      <h2 className="mb-5 text-[1.35rem] font-bold">{dict.location.title}</h2>
      <div className="h-80 overflow-hidden rounded-md border border-line bg-sand-soft">
        <iframe
          title={dict.location.title}
          loading="lazy"
          className="h-full w-full grayscale-[.2]"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-40.545%2C-2.930%2C-40.470%2C-2.882&layer=mapnik&marker=-2.906%2C-40.507"
        />
      </div>
      <p className="mt-3.5 text-[0.95rem] text-ink-soft">{dict.location.note}</p>
    </div>
  );
}
