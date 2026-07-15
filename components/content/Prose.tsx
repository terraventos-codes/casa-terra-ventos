import type { ContentSection } from "@/lib/content";

export function Prose({ sections }: { sections: ContentSection[] }) {
  return (
    <div>
      {sections.map((s, i) => (
        <div key={i}>
          {s.heading && <h2 className="mt-7 mb-3 text-2xl first:mt-0">{s.heading}</h2>}
          {s.paragraphs?.map((p, j) => (
            <p key={j} className="mb-3.5 text-[1.04rem] leading-[1.75] text-[#3a3730]">
              {p}
            </p>
          ))}
          {s.list && (
            <ul className="mb-3.5 ml-5 list-disc text-[#3a3730]">
              {s.list.map((li, k) => (
                <li key={k} className="mb-[7px]">
                  {li}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
