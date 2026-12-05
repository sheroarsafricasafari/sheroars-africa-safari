"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import DrawPath from "@/components/motion/DrawPath";
import CountUp from "@/components/motion/CountUp";
import { ZANZIBAR_PACKAGES, ZANZIBAR_PRICE_NOTE } from "@/data/zanzibar";

type PackageStyle = "All styles" | "Relaxed" | "Cultural" | "Active" | "Romantic";
type Coast = "All coasts" | "north" | "north-east" | "east" | "both";
const dayOptions = ["All lengths", 5, 7, 8, 10] as const;
const styles: PackageStyle[] = ["All styles", "Relaxed", "Cultural", "Active", "Romantic"];
const coastOptions: { value: Coast; label: string }[] = [
  { value: "All coasts", label: "All coasts" },
  { value: "north", label: "North-west" },
  { value: "north-east", label: "North-east" },
  { value: "east", label: "East coast" },
  { value: "both", label: "More than one coast" },
];
const formatUsd = (amount: number) => `US$${amount.toLocaleString("en-US")}`;

function routeFor(slug: string) {
  if (slug === "zanzibar-east-coast-slow-days") return "Stone Town → Paje → Jambiani";
  if (slug === "zanzibar-beach-break") return "Airport → North or north-east coast";
  if (slug === "zanzibar-honeymoon-escape") return "Stone Town → North or north-east coast";
  if (slug === "zanzibar-grand-tour") return "Stone Town → North-west → East coast";
  return "Stone Town → Nungwi or Kendwa";
}

export default function PackageFinder() {
  const [days, setDays] = useState<(typeof dayOptions)[number]>("All lengths");
  const [style, setStyle] = useState<PackageStyle>("All styles");
  const [coast, setCoast] = useState<Coast>("All coasts");
  const filtered = useMemo(() => ZANZIBAR_PACKAGES.filter((item) =>
    (days === "All lengths" || item.days === days) &&
    (style === "All styles" || item.styles?.includes(style)) &&
    (coast === "All coasts" || item.coastTags?.includes(coast)),
  ), [days, style, coast]);

  const clearFilters = () => {
    setDays("All lengths");
    setStyle("All styles");
    setCoast("All coasts");
  };

  return (
    <div>
      <div className="grid gap-4 rounded-3xl bg-[var(--zn-midnight)] p-5 text-white sm:grid-cols-3 sm:p-6">
        <label className="grid gap-2 text-sm font-semibold">Trip length
          <select value={days} onChange={(event) => {
            const value = event.target.value;
            setDays(value === "All lengths" ? value : Number(value) as 5 | 7 | 8 | 10);
          }} className="min-h-11 rounded-xl border border-white/30 bg-white px-3 text-[var(--zn-ocean)]">
            {dayOptions.map((option) => <option key={option} value={option}>{option === "All lengths" ? option : `${option} days`}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">Travel style
          <select value={style} onChange={(event) => setStyle(event.target.value as PackageStyle)} className="min-h-11 rounded-xl border border-white/30 bg-white px-3 text-[var(--zn-ocean)]">
            {styles.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">Coast preference
          <select value={coast} onChange={(event) => setCoast(event.target.value as Coast)} className="min-h-11 rounded-xl border border-white/30 bg-white px-3 text-[var(--zn-ocean)]">
            {coastOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{filtered.length} Zanzibar packages match your choices.</p>
      {filtered.length ? <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => {
          const startingPrice = item.prices.midRange.low[2];
          return <article key={item.slug} className="flex h-full flex-col rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-5 shadow-lg sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--zn-lagoon-deep)]">{item.days} days · <CountUp value={item.nights} /> nights</p>
            <h3 className="mt-2 text-2xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-6">{routeFor(item.slug)}</p>
            <div className="relative my-4 h-10 text-[var(--zn-coral)]">
              <DrawPath d="M25 62 C190 12 330 92 485 48 S770 60 975 35" className="absolute inset-0 h-full w-full" />
              <span className="absolute left-[3%] top-5 size-2 rounded-full bg-[var(--zn-coral)]" />
              <span className="absolute left-[48%] top-4 size-2 rounded-full bg-[var(--zn-coral)]" />
              <span className="absolute right-[3%] top-3 size-2 rounded-full bg-[var(--zn-coral)]" />
            </div>
            <p className="flex-1 text-sm leading-6">{item.summary}</p>
            <p className="mt-4 text-sm leading-6"><strong>Best for:</strong> {item.bestFor}</p>
            <p className="mt-3 text-sm leading-6"><strong>Activities:</strong> {item.includedActivities.join(", ")}.</p>
            <div className="mt-5 border-t border-[var(--zn-ocean)]/10 pt-4">
              <p className="text-xs text-[var(--zn-ocean)]/70">Mid-range, low season, 2 travellers sharing</p>
              <p className="mt-1 text-2xl font-bold text-[var(--zn-clove)]">From {formatUsd(startingPrice)} per person</p>
              <p className="text-xs text-[var(--zn-ocean)]/70">The displayed amount is a modelled estimate, not a confirmed offer.</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={`#${item.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-lagoon-deep)]/30 px-4 text-sm font-semibold text-[var(--zn-lagoon-deep)]">See itinerary and prices</Link>
              <Link href={`/plan-your-safari?destination=zanzibar&package=${item.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-[var(--zn-coral)] px-4 text-sm font-bold text-white">Ask about this package</Link>
            </div>
          </article>;
        })}
      </div> : <div className="mt-6 rounded-3xl bg-white p-6 text-center">
        <p>No package matches all three filters yet. Try a different coast or clear your choices.</p>
        <button type="button" onClick={clearFilters} className="mt-3 min-h-11 rounded-full bg-[var(--zn-lagoon-deep)] px-5 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-coral)]">Clear filters</button>
      </div>}
      <p className="mt-5 rounded-2xl border border-[var(--zn-lagoon-deep)]/20 bg-white/80 p-4 text-sm leading-6">{ZANZIBAR_PRICE_NOTE}</p>
    </div>
  );
}
