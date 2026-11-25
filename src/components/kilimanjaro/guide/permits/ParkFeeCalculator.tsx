"use client";

import { useMemo, useState } from "react";
import { PARK_FEES } from "@/data/kilimanjaro-permits";

type RouteKind = "camping" | "marangu" | "rongai";

export default function ParkFeeCalculator() {
  const [route, setRoute] = useState<RouteKind>("camping");
  const [days, setDays] = useState(7);
  const nights = Math.max(0, days - 1);
  const { campingNights, hutNights, total } = useMemo(() => {
    const hutNights = route === "marangu" ? nights : route === "rongai" ? Math.min(1, nights) : 0;
    const campingNights = nights - hutNights;
    return {
      campingNights,
      hutNights,
      total: PARK_FEES.conservationPerDay * days
        + PARK_FEES.campingPerNight * campingNights
        + PARK_FEES.hutPerNight * hutNights
        + PARK_FEES.rescue,
    };
  }, [days, nights, route]);

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <h3 className="font-heading text-2xl text-earth">Estimate park fees per climber</h3>
      <p className="mt-2 text-sm leading-6 text-muted">This estimate applies the published foreign-adult rates including VAT. Your operator confirms the charges for your dates and route.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-earth">Route type
          <select value={route} onChange={(event) => setRoute(event.target.value as RouteKind)} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
            <option value="camping">Camping route</option><option value="marangu">Marangu huts</option><option value="rongai">Rongai, one hut night</option>
          </select>
        </label>
        <label className="text-sm font-semibold text-earth">Days: {days}
          <input type="range" min="5" max="10" value={days} onChange={(event) => setDays(Number(event.target.value))} className="mt-2 block min-h-11 w-full accent-terracotta" />
        </label>
      </div>
      <dl className="mt-5 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl bg-cream p-3"><dt className="text-xs text-muted">Conservation, {days} days</dt><dd className="font-semibold text-earth">${(PARK_FEES.conservationPerDay * days).toFixed(2)}</dd></div>
        <div className="rounded-xl bg-cream p-3"><dt className="text-xs text-muted">Camping, {campingNights} nights</dt><dd className="font-semibold text-earth">${(PARK_FEES.campingPerNight * campingNights).toFixed(2)}</dd></div>
        <div className="rounded-xl bg-cream p-3"><dt className="text-xs text-muted">Huts, {hutNights} nights</dt><dd className="font-semibold text-earth">${(PARK_FEES.hutPerNight * hutNights).toFixed(2)}</dd></div>
        <div className="rounded-xl bg-cream p-3"><dt className="text-xs text-muted">Rescue, once</dt><dd className="font-semibold text-earth">${PARK_FEES.rescue.toFixed(2)}</dd></div>
      </dl>
      <p aria-live="polite" className="mt-4 rounded-2xl bg-forest p-4 font-heading text-2xl text-white">Estimated total: ${total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
      <p className="mt-3 text-xs leading-5 text-muted">Crew park fees are paid by the operator and are part of the package price.</p>
    </div>
  );
}
