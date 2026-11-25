"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getPrice, PACKAGES, SEASON_LABELS, type GroupSize, type RouteSlug, type SeasonKey, type TierKey } from "@/data/kilimanjaro-packages";

const GROUP_SIZES: GroupSize[] = [1, 2, 4, 6];
const ROUTES: { value: RouteSlug; label: string }[] = [
  { value: "lemosho", label: "Lemosho" },
  { value: "machame", label: "Machame" },
  { value: "marangu", label: "Marangu" },
  { value: "rongai", label: "Rongai" },
  { value: "northern-circuit", label: "Northern Circuit" },
  { value: "umbwe", label: "Umbwe" },
];

export default function CostEstimator() {
  const [route, setRoute] = useState<RouteSlug>("lemosho");
  const [packageSlug, setPackageSlug] = useState("lemosho-8-day");
  const [tier, setTier] = useState<TierKey>("midRange");
  const [season, setSeason] = useState<SeasonKey>("peak");
  const [groupSize, setGroupSize] = useState<GroupSize>(2);
  const options = useMemo(() => PACKAGES.filter((item) => item.route === route).sort((a, b) => a.days - b.days), [route]);
  const selectedPackage = options.find((item) => item.slug === packageSlug) ?? options[0];
  if (!selectedPackage) throw new Error(`No Kilimanjaro package is available for ${route}.`);
  const price = getPrice(selectedPackage, tier, season, groupSize);
  const inputStyle = "mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3 text-earth";

  function selectRoute(value: RouteSlug) {
    const firstPackage = PACKAGES.filter((item) => item.route === value).sort((a, b) => a.days - b.days)[0];
    if (!firstPackage) throw new Error(`No Kilimanjaro package is available for ${value}.`);
    setRoute(value);
    setPackageSlug(firstPackage.slug);
  }

  return (
    <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm font-semibold text-earth">Route
          <select value={route} onChange={(event) => selectRoute(event.target.value as RouteSlug)} className={inputStyle}>{ROUTES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select>
        </label>
        <label className="text-sm font-semibold text-earth">Itinerary
          <select value={selectedPackage.slug} onChange={(event) => setPackageSlug(event.target.value)} className={inputStyle}>{options.map((item) => <option key={item.slug} value={item.slug}>{item.days} days · {item.name}</option>)}</select>
        </label>
        <label className="text-sm font-semibold text-earth">Comfort level
          <select value={tier} onChange={(event) => setTier(event.target.value as TierKey)} className={inputStyle}><option value="midRange">Mid-range</option><option value="luxury">Luxury</option></select>
        </label>
        <label className="text-sm font-semibold text-earth">Season
          <select value={season} onChange={(event) => setSeason(event.target.value as SeasonKey)} className={inputStyle}><option value="peak">Peak season</option><option value="green">Green season</option></select>
        </label>
        <label className="text-sm font-semibold text-earth">Group size
          <select value={groupSize} onChange={(event) => setGroupSize(Number(event.target.value) as GroupSize)} className={inputStyle}>{GROUP_SIZES.map((size) => <option key={size} value={size}>{size} {size === 1 ? "climber" : "climbers"}</option>)}</select>
        </label>
        <div className="flex flex-col justify-end rounded-xl bg-sand/60 p-3 text-sm"><span className="text-muted">Season details</span><span className="mt-1 font-semibold text-earth">{SEASON_LABELS[season].when}</span></div>
      </div>
      <div className="mt-6 rounded-2xl bg-forest p-5 text-white sm:flex sm:items-end sm:justify-between sm:gap-4">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-gold">{selectedPackage.name} · {tier === "midRange" ? "Mid-range" : "Luxury"}</p><p className="mt-2 font-heading text-3xl">${price.toLocaleString("en-US")} <span className="font-body text-sm font-normal text-white/80">per person</span></p><p className="mt-2 text-sm text-white/75">{selectedPackage.days} days · {groupSize} {groupSize === 1 ? "climber" : "climbers"} · {SEASON_LABELS[season].name}</p></div>
        <Link href={`/kilimanjaro/private-climbs?route=${route}&days=${selectedPackage.days}&tier=${tier}&season=${season}&size=${groupSize}`} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-gold px-5 font-semibold text-earth sm:mt-0">Compare packages</Link>
      </div>
      <p className="mt-4 text-xs leading-5 text-muted">This estimator reads the listed package price table. A final written quote should confirm dates, included services, park fees, room or tent arrangements and any applicable supplements.</p>
    </div>
  );
}
