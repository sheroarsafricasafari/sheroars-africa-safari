"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { ZANZIBAR_ACTIVITIES } from "@/data/zanzibar";

const activities = ZANZIBAR_ACTIVITIES.filter((item) => !["mnemba-snorkel", "sunset-dhow"].includes(item.slug));

const filters = [
  "All",
  "History and culture",
  "Nature and wildlife",
  "Sea and boats",
  "Food",
  "Active",
  "Easy",
  "Moderate",
  "Easy with kids",
  "Under 3 hours",
  "Half day",
  "Full day",
  "Stone Town",
  "North",
  "North-east",
  "East",
] as const;
type Filter = (typeof filters)[number];

function matches(filter: Filter, item: (typeof ZANZIBAR_ACTIVITIES)[number]) {
  if (filter === "All") return true;
  if (filter === "History and culture") return ["stone-town-walking-tour", "spice-tour", "seaweed-and-village"].includes(item.slug);
  if (filter === "Nature and wildlife") return ["jozani-forest", "snorkeling-mnemba-atoll", "diving", "kizimkazi-dolphins"].includes(item.slug);
  if (filter === "Sea and boats") return ["prison-island", "snorkeling-mnemba-atoll", "sunset-dhow-cruise", "safari-blue", "diving"].includes(item.slug);
  if (filter === "Food") return ["spice-tour", "cooking-class", "the-rock-and-michamvi"].includes(item.slug);
  if (filter === "Active") return ["kitesurf-windsurf", "diving", "snorkeling-mnemba-atoll"].includes(item.slug);
  if (filter === "Easy" || filter === "Moderate") return item.difficulty === filter;
  if (filter === "Easy with kids") return item.kidsOk && item.difficulty === "Easy";
  if (filter === "Under 3 hours" || filter === "Half day" || filter === "Full day") {
    const range = item.duration.match(/(\d+)\s*to\s*(\d+)\s*hours?/i);
    const single = item.duration.match(/(\d+)\s*hours?/i);
    const maxHours = range ? Number(range[2]) : single ? Number(single[1]) : /full day/i.test(item.duration) ? 8 : 4;
    if (filter === "Under 3 hours") return maxHours < 3;
    if (filter === "Half day") return maxHours >= 3 && maxHours <= 5;
    return /full day/i.test(item.duration) || maxHours > 5;
  }
  const tag = filter === "Stone Town" ? "stone-town" : filter === "North" ? "north" : filter === "North-east" ? "north-east" : "east";
  return item.coastTags.includes(tag);
}

export default function ActivityGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const ordered = useMemo(() => [...activities].sort((a, b) => Number(matches(filter, b)) - Number(matches(filter, a))), [filter]);
  const matchCount = activities.filter((item) => matches(filter, item)).length;

  return (
    <div>
      <div role="group" aria-label="Filter Zanzibar activities" className="flex flex-wrap gap-2">
        {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-coral)] ${filter === item ? "border-[var(--zn-ocean)] bg-[var(--zn-ocean)] text-white" : "border-[var(--zn-ocean)]/25 bg-white text-[var(--zn-ocean)] hover:bg-[var(--zn-sand-deep)]"}`}>{item}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{matchCount} activities match {filter}.</p>
      <div className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ordered.map((item, index) => {
          const active = matches(filter, item);
          const href = item.href ?? `/plan-your-safari?destination=zanzibar&activity=${encodeURIComponent(item.slug)}`;
          return (
            <article key={item.slug} className="zanzibar-postcard flex flex-col rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-5 shadow-lg" style={{ "--postcard-rotation": `${(index % 3 - 1) * 1.1}deg`, opacity: active ? 1 : 0.3, zIndex: active ? 1 : 0 } as CSSProperties}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--zn-lagoon-deep)]">{item.coastTags.map((tag) => tag === "anywhere" ? "Island-wide" : tag.replace("-", " ")).join(" · ")}</p>
              <h3 className="mt-2 text-xl">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[var(--zn-ocean)]/85">{item.short} {item.longWhat}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--zn-lagoon)]/20 pt-4 text-xs">
                <div><dt className="font-semibold text-[var(--zn-ocean)]/65">Time</dt><dd className="mt-1">{item.duration}</dd></div>
                <div><dt className="font-semibold text-[var(--zn-ocean)]/65">Effort</dt><dd className="mt-1">{item.difficulty}</dd></div>
                <div><dt className="font-semibold text-[var(--zn-ocean)]/65">Price</dt><dd className="mt-1">{item.pricedLabel}</dd></div>
                <div><dt className="font-semibold text-[var(--zn-ocean)]/65">Best time</dt><dd className="mt-1">{item.bestTime}</dd></div>
              </dl>
              <p className="mt-3 text-xs leading-5 text-[var(--zn-ocean)]/75"><strong>Often suits:</strong> {item.bestFor}.</p>
              <Link href={href} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zn-coral)]">
                {item.href ? "Read the full guide" : "Ask us about this activity"}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
