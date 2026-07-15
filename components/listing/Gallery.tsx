"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useState } from "react";
import { photoUrl } from "@/lib/photos";
import { pillClasses } from "@/lib/ui";

export function Gallery({ seeAllLabel, alt }: { seeAllLabel: string; alt: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="relative grid h-[480px] grid-cols-4 grid-rows-2 gap-[9px] overflow-hidden rounded-lg bg-line max-[640px]:h-[280px] max-[640px]:grid-cols-1 max-[640px]:grid-rows-1">
        <figure
          className="group relative col-span-2 row-span-2 cursor-pointer overflow-hidden bg-sand-soft max-[640px]:col-span-1 max-[640px]:row-span-1"
          onClick={() => setOpen(true)}
        >
          <Image
            src={photoUrl(0, 1440)}
            alt={alt}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 600px"
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105"
          />
        </figure>
        {[1, 2, 3, 4].map((i) => (
          <figure
            key={i}
            className="group relative cursor-pointer overflow-hidden bg-sand-soft max-[640px]:hidden"
            onClick={() => setOpen(true)}
          >
            <Image
              src={photoUrl(i, 720)}
              alt={alt}
              fill
              loading="lazy"
              sizes="300px"
              className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105"
            />
          </figure>
        ))}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={pillClasses({ variant: "line", className: "absolute right-[18px] bottom-[18px]" })}
        >
          {seeAllLabel}
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-[rgba(20,18,15,.92)] px-5 py-[70px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="fixed top-5 right-6 flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-white/50 bg-white/15 text-xl text-white"
          >
            ✕
          </button>
          <div className="mx-auto flex max-w-[820px] flex-col gap-3.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-[4/3] w-full overflow-hidden rounded-md">
                <Image src={photoUrl(i, 1200)} alt={alt} fill sizes="820px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
