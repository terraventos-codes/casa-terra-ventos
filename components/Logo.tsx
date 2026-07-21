import Link from "next/link";

export function Logo({ locale }: { locale: string }) {
  return (
    <Link href={`/${locale}`} className="flex flex-none items-center -my-3">
      <img src="/logo.avif" alt="Casa Terra Ventos" className="h-[65px] max-[640px]:h-[42px] max-[400px]:h-[32px] w-auto object-contain mix-blend-multiply" />
    </Link>
  );
}
