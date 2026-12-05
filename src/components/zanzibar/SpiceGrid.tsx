"use client";

import { useState } from "react";
import { Leaf } from "lucide-react";
import { SPICES } from "@/data/zanzibar";

export default function SpiceGrid() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {SPICES.map((spice) => {
        const expanded = open === spice.name;
        return (
          <article key={spice.name} className="group/spice relative overflow-hidden rounded-2xl border border-[var(--activity-mid)]/20 bg-[var(--activity-soft)] shadow-[0_16px_40px_-28px_rgb(11_60_93_/_30%)]">
            <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : spice.name)} className="relative min-h-24 w-full px-4 py-4 text-left font-semibold text-[var(--activity-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--activity-mid)]">
              <Leaf aria-hidden="true" className="mb-2 size-6 text-[var(--activity-mid)]" />
              <span className="block">{spice.name}</span><span className="absolute right-4 top-4 text-xl" aria-hidden="true">{expanded ? "−" : "+"}</span>
              <svg aria-hidden="true" viewBox="0 0 42 46" className={`zanzibar-scent absolute right-3 top-8 h-12 w-10 fill-none stroke-[var(--activity-mid)] transition-opacity group-hover/spice:opacity-70 group-focus-within/spice:opacity-70 ${expanded ? "opacity-70" : "opacity-0"}`}>
                <path d="M12 42c-8-7 12-10 3-17s11-8 5-15M24 42c7-8-10-10 2-17s-5-8 5-15" />
              </svg>
            </button>
            {expanded ? <div className="space-y-2 border-t border-[var(--zn-lagoon)]/20 px-4 py-4 text-sm leading-6 text-[var(--zn-ocean)]">
              <p>{spice.what}</p><p><strong>Aroma:</strong> {spice.aroma}</p><p><strong>Use:</strong> {spice.use}</p><p><strong>Season:</strong> {spice.harvest}</p>
            </div> : null}
          </article>
        );
      })}
    </div>
  );
}
