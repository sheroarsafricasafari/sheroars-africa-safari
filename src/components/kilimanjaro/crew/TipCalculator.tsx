"use client";

import { useState } from "react";
import { calculateCrewTips, rolesFor, TIP_RATES, type TipRole, type TipTier } from "@/lib/tips";

const tipRoles: TipRole[] = ["leadGuides", "assistantGuides", "cooks", "porters", "waiters", "summitPorters", "toiletPorters"];

export default function TipCalculator({ compact = false }: { compact?: boolean }) {
  const [climbers, setClimbers] = useState(2);
  const [days, setDays] = useState(7);
  const [tier, setTier] = useState<TipTier>("midRange");
  const [counts, setCounts] = useState(() => rolesFor("midRange", 2));
  const estimate = calculateCrewTips(days, climbers, counts);
  const inputClass = "mt-1 min-h-10 w-full rounded-lg border border-sand bg-white px-3 text-earth";

  function updateClimbers(value: number) {
    const nextClimbers = Math.min(10, Math.max(1, Math.round(value || 1)));
    setClimbers(nextClimbers);
    setCounts(rolesFor(tier, nextClimbers));
  }

  function updateTier(nextTier: TipTier) {
    setTier(nextTier);
    setCounts(rolesFor(nextTier, climbers));
  }

  function updateCount(role: TipRole, value: number) {
    const nextCounts = { ...counts, [role]: Math.min(100, Math.max(0, Math.round(value || 0))) };
    setCounts(nextCounts);
  }

  return (
    <div className={`rounded-3xl border border-sand bg-white ${compact ? "p-4 sm:p-5" : "p-5 shadow-card sm:p-7"}`}>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-semibold text-earth">Climbers<input className={inputClass} type="number" min="1" max="10" step="1" value={climbers} onChange={(event) => updateClimbers(Number(event.target.value))} /></label>
        <label className="text-sm font-semibold text-earth">Climb days<input className={inputClass} type="number" min="1" max="15" step="1" value={days} onChange={(event) => setDays(Math.min(15, Math.max(1, Math.round(Number(event.target.value) || 1))))} /></label>
        <label className="text-sm font-semibold text-earth">Tier<select className={inputClass} value={tier} onChange={(event) => updateTier(event.target.value as TipTier)}><option value="midRange">Mid-range</option><option value="luxury">Luxury</option></select></label>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tipRoles.map((role) => <label key={role} className="text-sm font-semibold text-earth">{TIP_RATES[role].label}<input className={inputClass} type="number" min="0" max="100" step="1" value={counts[role]} onChange={(event) => updateCount(role, Number(event.target.value))} /></label>)}
      </div>
      <p className="mt-5 rounded-2xl bg-forest p-4 font-heading text-2xl text-white">Suggested crew envelope: ${Math.round(estimate.perClimberLow).toLocaleString("en-US")} to ${Math.round(estimate.perClimberHigh).toLocaleString("en-US")} per climber</p>
      <p className="mt-2 text-sm text-muted">Whole crew estimate: ${estimate.lowTotal.toLocaleString("en-US")} to ${estimate.highTotal.toLocaleString("en-US")} total.</p>
      <dl className="mt-4 grid gap-2 sm:grid-cols-2">{estimate.roles.map((role) => <div key={role.role} className="flex items-start justify-between gap-3 rounded-xl bg-sand/50 p-3 text-sm"><dt className="text-earth">{role.label}, {role.people} {role.people === 1 ? "person" : "people"}{role.extra ? <span className="block text-xs text-muted">extra service role</span> : null}</dt><dd className="text-right font-semibold text-earth">${(days * role.people * role.lowPerDay).toLocaleString("en-US")} to ${(days * role.people * role.highPerDay).toLocaleString("en-US")}</dd></div>)}</dl>
      <p className="mt-4 text-xs leading-5 text-muted">Guidelines are per crew member per day, shared by the whole group. Tips are voluntary. A 10 to 15 percent trip-cost check is only a rough sanity check, not a required amount.</p>
    </div>
  );
}
