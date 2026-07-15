import type { Dictionary } from "@/lib/i18n";

export function ProofStrip({ dict }: { dict: Dictionary }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85rem] font-semibold text-ink-soft">
      {dict.proof.map((line, i) => (
        <span key={line} className="flex items-center gap-4">
          {i > 0 && <span className="h-1 w-1 rounded-full bg-line-2" />}
          {line}
        </span>
      ))}
    </div>
  );
}
