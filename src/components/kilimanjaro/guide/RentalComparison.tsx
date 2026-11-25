"use client";

import { useState } from "react";
import { RENTAL_ITEMS } from "@/data/kilimanjaro-rental";

type Verdict = "Rent" | "Own" | "Either";

function verdictFor(id: string): Verdict {
  if (id === "boots") return "Own";
  if (["sleepingbag", "down", "rainjacket", "raintrousers", "poles"].includes(id)) return "Rent";
  return "Either";
}

export default function RentalComparison() {
  const [filter, setFilter] = useState<"all" | Verdict>("all");
  const items = RENTAL_ITEMS.filter((item) => filter === "all" || verdictFor(item.id) === filter);
  const maxPrice = Math.max(...RENTAL_ITEMS.map((item) => item.buyRangeUsd[1]));

  return (
    <div className="not-prose">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter rent or buy recommendations">
        {(["all", "Rent", "Own", "Either"] as const).map((value) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`min-h-10 rounded-full px-4 text-sm font-semibold ${filter === value ? "bg-forest text-white" : "border border-sand text-earth"}`}>
            {value === "all" ? "All items" : value}
          </button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item) => {
          const verdict = verdictFor(item.id);
          return (
            <article key={item.id} className="rounded-2xl border border-sand bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-heading text-xl text-earth">{item.name}</h3>
                <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-earth">{verdict}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{item.note}</p>
              <div className="mt-4 grid gap-2 text-xs">
                <div><p className="mb-1 font-semibold text-earth">Indicative rental prices: ${item.priceUsd}</p><div className="h-2 rounded-full bg-sand"><div className="h-full rounded-full bg-terracotta" style={{ width: `${(item.priceUsd / maxPrice) * 100}%` }} /></div></div>
                <div><p className="mb-1 font-semibold text-earth">Typical retail price: ${item.buyRangeUsd[0]} to ${item.buyRangeUsd[1]}</p><div className="relative h-2 rounded-full bg-sand"><div className="absolute h-full rounded-full bg-forest" style={{ left: `${(item.buyRangeUsd[0] / maxPrice) * 100}%`, width: `${((item.buyRangeUsd[1] - item.buyRangeUsd[0]) / maxPrice) * 100}%` }} /></div></div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-xs leading-5 text-muted">Rental and retail figures are indicative planning comparisons, not a confirmed She Roars price list or a guarantee of stock. Confirm the item, fit and current price before relying on a rental.</p>
    </div>
  );
}
