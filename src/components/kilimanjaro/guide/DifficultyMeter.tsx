"use client";

import { useState } from "react";
import Link from "next/link";
import { ROUTES, type RouteSlug } from "@/data/kilimanjaro";

function Meter({ label, value, max = 5 }: { label: string; value: number; max?: number }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm"><span className="font-medium text-earth">{label}</span><span className="text-muted">{value} of {max}</span></div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-sand" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
        <div className="h-full rounded-full bg-terracotta transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}

export default function DifficultyMeter() {
  const [routeSlug, setRouteSlug] = useState<RouteSlug>("lemosho");
  const route = ROUTES.find((item) => item.slug === routeSlug);
  if (!route) throw new Error(`Unknown Kilimanjaro route: ${routeSlug}.`);
  const days = route.days.recommended;

  return (
    <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <label className="block max-w-sm text-sm font-semibold text-earth">Choose a route
        <select value={routeSlug} onChange={(event) => setRouteSlug(event.target.value as RouteSlug)} className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
          {ROUTES.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
        </select>
      </label>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Meter label="Walking difficulty" value={route.difficulty} />
        <Meter label="Acclimatisation profile" value={route.acclimatisation} />
        <Meter label="Scenery" value={route.scenery} />
        <Meter label="Crowds, where 5 is busiest" value={route.crowds} />
      </div>
      <div className="mt-6 rounded-2xl bg-sand/60 p-4">
        <h3 className="font-heading text-xl text-earth">{route.name}, {days} days</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{route.hook} These route ratings are comparative planning aids, not a medical assessment or a promise of summit success.</p>
        <Link href={`/kilimanjaro/routes/${route.slug}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Review the {route.name} itinerary</Link>
      </div>
    </div>
  );
}
