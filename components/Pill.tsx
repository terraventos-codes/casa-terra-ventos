import Link from "next/link";
import type { ReactNode } from "react";
import { pillClasses } from "@/lib/ui";

function PillDot() {
  return (
    <span className="h-2 w-2 rounded-full bg-brandgreen shadow-[0_0_0_3px_rgba(55,162,74,0.22)]" />
  );
}

type PillProps = {
  href: string;
  variant?: "dark" | "line" | "whatsapp";
  size?: "md" | "lg";
  dot?: boolean;
  external?: boolean;
  className?: string;
  children: ReactNode;
};

export function Pill({ href, variant, size, dot, external, className, children }: PillProps) {
  const cls = pillClasses({ variant, size, className });

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {dot && <PillDot />}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {dot && <PillDot />}
      {children}
    </Link>
  );
}
