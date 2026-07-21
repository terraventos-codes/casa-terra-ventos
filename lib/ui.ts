export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function pillClasses(opts: { variant?: "dark" | "line" | "whatsapp"; size?: "md" | "lg"; className?: string } = {}) {
  const { variant = "dark", size = "md", className } = opts;
  return cn(
    "inline-flex items-center gap-[9px] cursor-pointer font-bold rounded-full border border-transparent transition-transform duration-200 hover:-translate-y-0.5",
    size === "lg" ? "px-[26px] py-[15px] text-base" : "px-5 py-3 text-[0.92rem] max-[640px]:px-3 max-[640px]:py-[0.4rem] max-[640px]:text-[0.75rem] max-[640px]:gap-[6px] max-[400px]:px-2 max-[400px]:text-[0.7rem] max-[400px]:gap-1 whitespace-nowrap",
    variant === "dark" ? "bg-ink text-white" : variant === "whatsapp" ? "bg-[#EEF7F0] text-[#1D7D3E] hover:bg-[#E0EFE4] border border-[#D0E6D8]" : "bg-white border-line-2 text-ink hover:border-sand",
    className
  );
}
