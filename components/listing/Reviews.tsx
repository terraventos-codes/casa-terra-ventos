import type { Dictionary } from "@/lib/i18n";

export function Reviews({ dict }: { dict: Dictionary }) {
  const { reviews } = dict;
  return (
    <div className="py-2.5">
      <div className="mb-2 flex items-center gap-3.5">
        <span className="text-[2.2rem] font-extrabold">{reviews.rating}</span>
        <div>
          <div className="text-sand">★★★★★</div>
          <div className="text-[0.85rem] text-ink-soft">{reviews.count}</div>
        </div>
      </div>
      <p className="mb-[22px] text-[0.8rem] text-ink-soft">{reviews.note}</p>
      <div className="grid grid-cols-3 gap-4 max-[980px]:grid-cols-1">
        {reviews.items.map((r) => (
          <div key={r.name} className="rounded-md border border-line bg-card p-5">
            <div className="mb-2.5 flex items-center gap-3">
              {r.avatar ? (
                <img src={r.avatar} alt={r.name} className="h-10 w-10 flex-none rounded-full object-cover" />
              ) : (
                <div className="h-10 w-10 flex-none rounded-full bg-sand-soft" />
              )}
              <div>
                <div className="text-[0.9rem] font-bold">{r.name}</div>
                <div className="text-[0.72rem] text-sand">
                  {r.stars} · {r.date}
                </div>
              </div>
              <span className="ml-auto rounded-md bg-sand-soft px-2 py-[3px] text-[0.6rem] font-extrabold tracking-[0.06em] text-ink-soft uppercase">
                {r.tag}
              </span>
            </div>
            <p className="text-[0.88rem] text-[#44403A]">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
