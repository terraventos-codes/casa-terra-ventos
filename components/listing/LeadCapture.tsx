"use client";

import { useState } from "react";
import { showToast } from "@/lib/toast";
import { pillClasses } from "@/lib/ui";
import type { Dictionary } from "@/lib/i18n";

export function LeadCapture({ dict }: { dict: Dictionary }) {
  const { lead } = dict;
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    showToast(lead.toast);
    setEmail("");
  }

  return (
    <div className="my-11 grid grid-cols-[1.2fr_1fr] items-center gap-[34px] rounded-[1.2rem] bg-sand-soft p-11 text-ink shadow-soft max-[980px]:grid-cols-1 max-[640px]:p-7">
      <div>
        <h2 className="max-w-[18ch] text-[1.8rem]">{lead.title}</h2>
        <p className="mt-2 text-[0.95rem] text-ink-soft">{lead.text}</p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2.5">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={lead.placeholder}
          className="min-w-[180px] flex-1 rounded-xl border border-line-2 bg-white px-4 py-3.5 font-[inherit] text-[0.95rem] text-ink outline-none focus:border-sand"
        />
        <button type="submit" className={pillClasses({ className: "bg-ink text-white hover:bg-ink-soft" })}>
          {lead.cta}
        </button>
      </form>
    </div>
  );
}
