import type { Dictionary } from "@/lib/i18n";

export function Experiences({ dict }: { dict: Dictionary }) {
  const { experiences } = dict;
  return (
    <div className="py-5 pt-[20px]">
      <p className="text-[0.72rem] font-extrabold tracking-[0.2em] text-sand uppercase">{experiences.eyebrow}</p>
      <h2 className="mt-2 mb-5 text-[1.35rem] font-bold">{experiences.title}</h2>
      <div className="grid grid-cols-4 gap-4 max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
        {experiences.items.map((item) => (
          <div key={item.title} className="overflow-hidden rounded-md border border-line bg-card shadow-soft">
            {item.image ? (
              <img src={item.image} alt={item.title} className="h-[110px] w-full object-cover" />
            ) : (
              <div className="h-[110px] bg-gradient-to-br from-sand-soft to-[#DCCDA9]" />
            )}
            <div className="p-4">
              <h4 className="mb-1 text-base font-bold">{item.title}</h4>
              <p className="mb-2.5 text-[0.84rem] text-ink-soft">{item.text}</p>
              <span className="text-[0.78rem] font-bold text-sand">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
