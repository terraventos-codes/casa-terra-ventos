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

      <div className="columns-3 gap-4 max-[980px]:columns-1">
        {reviews.items.map((r) => (
          <div key={r.name} className="mb-4 break-inside-avoid rounded-md border border-line bg-card p-5">
            <div>
              <div className="mb-2.5 flex items-center gap-3">
                {r.avatar ? (
                  <img src={r.avatar} alt={r.name} className="h-10 w-10 flex-none rounded-full object-cover" />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-sand-soft font-bold text-[#8a6d2f]"
                  >
                    {r.name.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="text-[0.9rem] font-bold">
                    {r.name}
                    {r.location && (
                      <span className="ml-1.5 text-[0.76rem] font-normal text-ink-soft">
                        · {r.location}
                      </span>
                    )}
                  </div>
                  <div className="text-[0.72rem] text-sand font-medium">
                    {r.stars} · {r.date}
                  </div>
                </div>
              </div>
              {r.tag && (
                <div className="mb-2 text-[0.72rem] font-semibold text-ink-soft/80">
                  {r.tag}
                </div>
              )}
              <p className="text-[0.88rem] text-[#44403A] leading-relaxed">{r.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
