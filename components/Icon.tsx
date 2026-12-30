import { cn } from "@/lib/ui";

const PATHS = {
  beach: "M4 20h16M6 20c1-6 5-9 5-9M11 11c3-2 7-1 7-1M11 11C9 8 10 4 10 4M11 11c-3 0-7 2-7 2",
  kitchen: "M6 3v7M9 3v7M6 10h3v11M18 3c-2 0-3 2-3 5s1 4 3 4v9",
  wifi: "M5 12a10 10 0 0114 0M8 15a6 6 0 018 0M12 18h.01",
  bbq: "M4 8h16l-2 6H6L4 8zM8 14l-1 6M16 14l1 6M9 8V5M12 8V4M15 8V5",
  outdoor: "M12 3v18M12 8l4-3M12 12l-4-3M12 8l-4-3M12 12l4-3M5 21h14",
  work: "M3 6h18v11H3zM3 17l3 3M21 17l-3 3M9 6V4h6v2",
  car: "M4 13l2-6h12l2 6M4 13h16v5H4zM6 18v2M18 18v2",
  pet: "M5 12a2 2 0 100-4 2 2 0 000 4zM19 12a2 2 0 100-4 2 2 0 000 4zM9 8a2 2 0 100-4 2 2 0 000 4zM15 8a2 2 0 100-4 2 2 0 000 4zM7 15c0-3 2-4 5-4s5 1 5 4-2 4-5 4-5-1-5-4z",
  balcony: "M4 10h16M6 10V6a6 6 0 0112 0v4M4 10v10M20 10v10M9 13v4M15 13v4M4 20h16",
  pool: "M3 17c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1M8 14V5a2 2 0 014 0M16 14V5a2 2 0 014 0M8 9h8M8 12h8",
  ac: "M3 5h18v7H3zM6 9h8M8 15v2a2 2 0 01-2 2M12 15v4M16 15v2a2 2 0 002 2",
  shield: "M12 3l7 3v6c0 5-3 7-7 9-4-2-7-4-7-9V6l7-3zM9 12l2 2 4-4",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={cn("h-[22px] w-[22px] fill-none stroke-current stroke-[1.6]", className)}
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
