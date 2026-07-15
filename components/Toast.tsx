"use client";

import { useEffect, useRef, useState } from "react";
import { TOAST_EVENT } from "@/lib/toast";
import { cn } from "@/lib/ui";

export function Toast() {
  const [message, setMessage] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    function handler(e: Event) {
      const detail = (e as CustomEvent<string>).detail;
      setMessage(detail);
      setShow(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), 2200);
    }
    window.addEventListener(TOAST_EVENT, handler);
    return () => {
      window.removeEventListener(TOAST_EVENT, handler);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed bottom-[26px] left-1/2 z-[80] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-[0.85rem] font-semibold text-white transition-all duration-300",
        show ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      )}
    >
      {message}
    </div>
  );
}
