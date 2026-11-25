"use client";

import { useState } from "react";
import AnimatedPrice from "@/components/kilimanjaro/route/AnimatedPrice";
import { PACKAGES, SEASON_LABELS, getPrice, type GroupSize, type RouteSlug, type SeasonKey } from "@/data/kilimanjaro-packages";
import { calculateCrewTips, rolesFor, type TipCrewCounts, type TipRole, type TipTier, TIP_RATES } from "@/lib/tips";
import PrintSectionButton from "../PrintSectionButton";

const routes: { slug: RouteSlug; label: string }[] = [
  { slug: "machame", label: "Machame" },
  { slug: "lemosho", label: "Lemosho" },
  { slug: "marangu", label: "Marangu" },
  { slug: "rongai", label: "Rongai" },
  { slug: "northern-circuit", label: "Northern Circuit" },
  { slug: "umbwe", label: "Umbwe" },
];
const roleOrder: TipRole[] = ["leadGuides", "assistantGuides", "cooks", "porters", "waiters", "summitPorters", "toiletPorters"];
const allowedGroupSizes: GroupSize[] = [1, 2, 4, 6];
const money = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;

function priceGroupSize(climbers: number): GroupSize {
  return allowedGroupSizes.reduce((closest, size) => Math.abs(size - climbers) < Math.abs(closest - climbers) ? size : closest, 1);
}

export default function TipCalculatorXL({
  onCrewChange,
  onTierChange,
}: {
  onCrewChange: (crew: TipCrewCounts) => void;
  onTierChange: (tier: TipTier) => void;
}) {
  const [climbers, setClimbers] = useState(2);
  const [tier, setTier] = useState<TipTier>("midRange");
  const [counts, setCounts] = useState<TipCrewCounts>(() => rolesFor("midRange", 2));
  const [level, setLevel] = useState(50);
  const [route, setRoute] = useState<RouteSlug>("machame");
  const [packageSlug, setPackageSlug] = useState("machame-7-day");
  const [season, setSeason] = useState<SeasonKey>("peak");

  const routePackages = PACKAGES.filter((pkg) => pkg.route === route);
  const selectedPackage = routePackages.find((pkg) => pkg.slug === packageSlug) ?? routePackages[0];
  const days = selectedPackage?.days ?? 7;
  const groupSize = priceGroupSize(climbers);
  const estimate = calculateCrewTips(days, climbers, counts);
  const proportion = level / 100;
  const selectedTotal = estimate.lowTotal + (estimate.highTotal - estimate.lowTotal) * proportion;
  const selectedPerClimber = selectedTotal / climbers;
  const price = selectedPackage ? getPrice(selectedPackage, tier, season, groupSize) : 0;
  const percentOfPrice = price > 0 ? (selectedPerClimber / price) * 100 : 0;
  const inputClass = "mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3 text-earth";

  function updateClimbers(value: number) {
    const next = Math.min(10, Math.max(1, Math.round(value || 1)));
    const nextCounts = rolesFor(tier, next);
    setClimbers(next);
    setCounts(nextCounts);
    onCrewChange(nextCounts);
  }

  function updateTier(next: TipTier) {
    const nextCounts = rolesFor(next, climbers);
    setTier(next);
    setCounts(nextCounts);
    onTierChange(next);
    onCrewChange(nextCounts);
  }

  function updateCount(role: TipRole, value: number) {
    const next = { ...counts, [role]: Math.min(100, Math.max(0, Math.round(value || 0))) };
    setCounts(next);
    onCrewChange(next);
  }

  function changeRoute(nextRoute: RouteSlug) {
    const first = PACKAGES.find((pkg) => pkg.route === nextRoute);
    if (!first) return;
    setRoute(nextRoute);
    setPackageSlug(first.slug);
  }

  function changePackage(nextSlug: string) {
    const next = routePackages.find((pkg) => pkg.slug === nextSlug);
    if (!next) return;
    setPackageSlug(nextSlug);
  }

  const roleBreakdown = estimate.roles.map((item) => ({
    ...item,
    amount: item.people * item.lowPerDay * days
      + item.people * (item.highPerDay - item.lowPerDay) * proportion * days,
  }));

  return (
    <section className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-terracotta">Tipping estimator</p><h3 className="mt-1 font-heading text-2xl text-earth">Plan a fair crew distribution</h3></div>
        <PrintSectionButton target="tip-calculator">Print estimate</PrintSectionButton>
      </div>
      <div className="kili-guide-print-hide mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm font-semibold text-earth">Climbers: {climbers}<input type="range" min="1" max="10" value={climbers} onChange={(event) => updateClimbers(Number(event.target.value))} className="mt-2 block min-h-11 w-full accent-terracotta" /></label>
        <label className="text-sm font-semibold text-earth">Service tier<select value={tier} onChange={(event) => updateTier(event.target.value as TipTier)} className={inputClass}><option value="midRange">Mid-range</option><option value="luxury">Luxury</option></select></label>
        <label className="text-sm font-semibold text-earth">Route<select value={route} onChange={(event) => changeRoute(event.target.value as RouteSlug)} className={inputClass}>{routes.map((item) => <option key={item.slug} value={item.slug}>{item.label}</option>)}</select></label>
        <label className="text-sm font-semibold text-earth">Climb itinerary<select value={selectedPackage?.slug ?? ""} onChange={(event) => changePackage(event.target.value)} className={inputClass}>{routePackages.map((pkg) => <option key={pkg.slug} value={pkg.slug}>{pkg.days} days</option>)}</select></label>
        <label className="text-sm font-semibold text-earth">Season<select value={season} onChange={(event) => setSeason(event.target.value as SeasonKey)} className={inputClass}>{Object.entries(SEASON_LABELS).map(([key, value]) => <option key={key} value={key}>{value.name}</option>)}</select></label>
      </div>
      <fieldset className="kili-guide-print-hide mt-5">
        <legend className="font-heading text-xl text-earth">Adjust crew counts</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {roleOrder.map((role) => <label key={role} className="text-sm font-semibold text-earth">{TIP_RATES[role].label}{TIP_RATES[role].extra ? " (extra, as recommended)" : ""}<input type="number" min="0" max="100" step="1" value={counts[role]} onChange={(event) => updateCount(role, Number(event.target.value))} className={inputClass} /></label>)}
        </div>
      </fieldset>
      <label className="kili-guide-print-hide mt-5 block text-sm font-semibold text-earth">Tip level: {level <= 10 ? "Low" : level >= 90 ? "High" : "Between low and high"}
        <input type="range" min="0" max="100" value={level} onChange={(event) => setLevel(Number(event.target.value))} className="mt-2 block min-h-11 w-full accent-terracotta" />
      </label>
      <p className="mt-5 text-xs text-muted">Shared among {climbers} climber{climbers === 1 ? "" : "s"}.</p>
      <div id="tip-calculator" data-printable="tip-calculator" className="mt-3 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-forest p-4 text-white"><p className="text-xs text-white/75">Estimated whole-crew total</p><p aria-live="polite" className="mt-1 font-heading text-3xl"><AnimatedPrice value={Math.round(selectedTotal)} /></p><p className="text-xs text-white/75">{money(estimate.lowTotal)} to {money(estimate.highTotal)} range</p></div>
        <div className="rounded-2xl bg-cream p-4"><p className="text-xs text-muted">Per climber</p><p className="mt-1 font-heading text-3xl text-earth"><AnimatedPrice value={Math.round(selectedPerClimber)} /></p><p className="text-xs text-muted">{money(estimate.perClimberLow)} to {money(estimate.perClimberHigh)} range</p></div>
        <div className="rounded-2xl bg-cream p-4"><p className="text-xs text-muted">Share of selected trip price</p><p className="mt-1 font-heading text-3xl text-earth">{percentOfPrice.toFixed(1)}%</p><p className="text-xs text-muted">{selectedPackage?.name} · {groupSize}-person price reference</p></div>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div><h4 className="font-heading text-xl text-earth">Role breakdown</h4><dl className="mt-3 grid gap-2">{roleBreakdown.map((role) => <div key={role.role} className="flex items-start justify-between gap-3 rounded-xl bg-sand/50 p-3 text-sm"><dt className="text-earth">{role.label} · {role.people} {role.people === 1 ? "person" : "people"}{role.extra ? <span className="block text-xs text-muted">extra, as recommended</span> : null}</dt><dd className="text-right font-semibold text-earth">{money(role.people * role.lowPerDay * days)} to {money(role.people * role.highPerDay * days)}<span className="block font-normal text-muted">{money(role.amount)} suggested total</span></dd></div>)}</dl></div>
        <div className="rounded-2xl border border-gold/40 bg-cream/60 p-5"><h4 className="font-heading text-xl text-earth">Suggested envelopes</h4><p className="mt-1 text-xs leading-5 text-muted">Indicative amount per crew member, for the full {days}-day climb.</p><ul className="mt-3 space-y-2">{roleBreakdown.filter((role) => role.people > 0).map((role) => <li key={role.role} className="flex justify-between gap-3 text-sm"><span>{role.label} × {role.people}</span><strong className="text-earth">{money(role.amount / role.people)}</strong></li>)}</ul><p className="mt-4 text-xs leading-5 text-muted">A 10 to 15 percent share of trip cost is only a rough sanity check, not a required amount.</p></div>
      </div>
    </section>
  );
}
