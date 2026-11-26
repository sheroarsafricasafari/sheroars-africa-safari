"use client";

import { useState } from "react";
import { ZANZIBAR_PACKAGES, ZANZIBAR_PRICE_NOTE, type Season, type Tier, type Travellers } from "@/data/zanzibar";

const formatUsd = (amount: number) => `US$${amount.toLocaleString("en-US")}`;

export default function PriceMatrix() {
  const [tier, setTier] = useState<Tier>("midRange");
  const [season, setSeason] = useState<Season>("low");
  const [travellers, setTravellers] = useState<Travellers>(2);
  return (
    <div>
      <div className="grid gap-4 rounded-3xl bg-[var(--zn-ocean)] p-5 text-white sm:grid-cols-3">
        <label className="grid gap-1 text-sm font-semibold">Accommodation style
          <select value={tier} onChange={(event) => setTier(event.target.value as Tier)} className="min-h-11 rounded-xl border border-white/30 bg-white px-3 text-[var(--zn-ocean)]">
            <option value="midRange">Mid-range</option><option value="luxury">Luxury</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold">Travel season
          <select value={season} onChange={(event) => setSeason(event.target.value as Season)} className="min-h-11 rounded-xl border border-white/30 bg-white px-3 text-[var(--zn-ocean)]">
            <option value="high">High season</option><option value="low">Low season</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold">Travellers
          <select value={travellers} onChange={(event) => setTravellers(Number(event.target.value) as Travellers)} className="min-h-11 rounded-xl border border-white/30 bg-white px-3 text-[var(--zn-ocean)]">
            <option value={1}>Solo traveller</option><option value={2}>2 travellers</option><option value={4}>4 travellers</option>
          </select>
        </label>
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-5 grid gap-4 md:grid-cols-3">
        {ZANZIBAR_PACKAGES.map((item) => {
          const price = item.prices[tier][season][travellers];
          return (
            <article key={item.slug} className="zanzibar-card bg-[var(--zn-foam)] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--zn-lagoon-deep)]">{item.days} days, {item.nights} nights</p>
              <h3 className="mt-2 text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--zn-ocean)]">{item.summary}</p>
              <p className="mt-5 text-2xl font-bold tabular-nums text-[var(--zn-clove)]">{formatUsd(price)}</p>
              <p className="text-sm font-semibold text-[var(--zn-ocean)]">from per person sharing</p>
              <a href={`#${item.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline">View itinerary and inclusions</a>
            </article>
          );
        })}
      </div>
      <p className="mt-5 rounded-2xl border border-[var(--zn-lagoon-deep)]/20 bg-white/75 p-4 text-sm leading-6 text-[var(--zn-ocean)]">{ZANZIBAR_PRICE_NOTE}</p>
    </div>
  );
}
