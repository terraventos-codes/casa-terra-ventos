"use client";

import { useState } from "react";
import { cn } from "@/lib/ui";
import type { FaqItem } from "@/lib/content";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-[760px]">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="relative w-full py-[22px] pr-10 text-left text-[1.1rem] font-bold text-ink"
            >
              {item.question}
              <span
                className={cn(
                  "absolute top-5 right-1.5 text-[1.4rem] text-sand transition-transform duration-200",
                  isOpen && "rotate-45"
                )}
              >
                +
              </span>
            </button>
            <div
              className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
              style={{ maxHeight: isOpen ? "320px" : "0px" }}
            >
              <p className="pb-[22px] text-[#3a3730]">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
