"use client";

import { useMemo, useState } from "react";
import AnimatedPrice from "@/components/kilimanjaro/route/AnimatedPrice";

type CrewCounts = { guides: number; assistants: number; porters: number; cooks: number; waiter: number; total: number };

function crewFor(climbers: number, tier: "midRange" | "luxury"): CrewCounts {
  const guides = tier === "midRange" ? (climbers >= 4 ? 2 : 1) : Math.max(2, Math.ceil(climbers / 2) + 1);
  const porters = tier === "midRange" ? climbers * 3 : climbers * 4 + 2;
  const cooks = tier === "midRange" && climbers >= 4 ? 2 : 1;
  const waiter = tier === "luxury" ? 1 : 0;
  return { guides, assistants: guides - 1, porters, cooks, waiter, total: guides + porters + cooks + waiter };
}

export default function CrewCalculator() {
  const [climbers, setClimbers] = useState(2);
  const [tier, setTier] = useState<"midRange" | "luxury">("midRange");
  const crew = useMemo(() => crewFor(climbers, tier), [climbers, tier]);
  return (
    <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-earth">Climbers: {climbers}<input type="range" min="1" max="10" value={climbers} onChange={(event) => setClimbers(Number(event.target.value))} className="mt-3 block w-full accent-terracotta" /></label>
        <label className="text-sm font-semibold text-earth">Service tier<select value={tier} onChange={(event) => setTier(event.target.value as "midRange" | "luxury")} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3"><option value="midRange">Mid-range</option><option value="luxury">Luxury</option></select></label>
      </div>
      <p className="mt-5 rounded-2xl bg-forest p-4 font-heading text-2xl text-white">That is <AnimatedPrice value={crew.total} /> people looking after {climbers} of you.</p>
      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          ["Guides", crew.guides],
          ["Assistant guides", crew.assistants],
          ["Porters", crew.porters],
          ["Cooks and helpers", crew.cooks],
          ["Waiter", crew.waiter],
          ["Crew per climber", Number((crew.total / climbers).toFixed(1))],
        ].map(([label, value]) => <div key={label} className="rounded-xl bg-sand/50 p-3"><dt className="text-xs text-muted">{label}</dt><dd className="mt-1 font-heading text-2xl text-earth"><AnimatedPrice value={Number(value)} /></dd></div>)}
      </dl>
      <p className="mt-4 text-xs leading-5 text-muted">Exact crew size is confirmed in your written quote.</p>
    </div>
  );
}
