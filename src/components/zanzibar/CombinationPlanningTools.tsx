"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import ScrollProgressLine from "@/components/motion/ScrollProgressLine";
import {
  HONEYMOON_PLANS,
  SAFARI_BEACH_PLANS,
  STAY_RATES_FROM,
  type CombinedTripPlan,
} from "@/data/zanzibar";

function NightBalance({ plan }: { plan: CombinedTripPlan }) {
  const townNights = plan.stoneTownNights ?? 0;
  const coastNights = Math.max(0, plan.beachNights - townNights);
  const totalNights = plan.safariNights + townNights + coastNights;
  const width = (nights: number) => totalNights ? `${(nights / totalNights) * 100}%` : "0%";

  return (
    <div>
      <div
        role="img"
        aria-label={`${plan.safariNights} safari nights, ${townNights} Stone Town nights and ${coastNights} coast nights`}
        className="flex h-4 overflow-hidden rounded-full bg-slate-200"
      >
        {plan.safariNights > 0 ? <span className="bg-[var(--zn-clove)]" style={{ width: width(plan.safariNights) }} /> : null}
        {townNights > 0 ? <span className="bg-[var(--zn-saffron)]" style={{ width: width(townNights) }} /> : null}
        {coastNights > 0 ? <span className="bg-[var(--zn-lagoon-deep)]" style={{ width: width(coastNights) }} /> : null}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {plan.safariNights > 0 ? <li className="inline-flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-[var(--zn-clove)]" />{plan.safariNights} safari nights</li> : null}
        {townNights > 0 ? <li className="inline-flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-[var(--zn-saffron)]" />{townNights} Stone Town nights</li> : null}
        {coastNights > 0 ? <li className="inline-flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-[var(--zn-lagoon-deep)]" />{coastNights} coast nights</li> : null}
      </ul>
    </div>
  );
}

function CombinedPlanTabs({
  plans,
  idPrefix,
  label,
  initialSlug,
}: {
  plans: CombinedTripPlan[];
  idPrefix: string;
  label: string;
  initialSlug: string;
}) {
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activePlan = plans.find((plan) => plan.slug === selectedSlug) ?? plans[0];
  if (!activePlan) return null;
  const activeIndex = plans.findIndex((plan) => plan.slug === activePlan.slug);

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % plans.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + plans.length) % plans.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = plans.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    const nextPlan = plans[nextIndex];
    if (!nextPlan) return;
    setSelectedSlug(nextPlan.slug);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="rounded-3xl border border-[var(--zn-ocean)]/15 bg-white p-5 shadow-sm sm:p-7">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
        {plans.map((plan, index) => {
          const selected = plan.slug === activePlan.slug;
          return (
            <button
              key={plan.slug}
              ref={(node) => { tabRefs.current[index] = node; }}
              type="button"
              role="tab"
              id={`${idPrefix}-tab-${plan.slug}`}
              aria-selected={selected}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setSelectedSlug(plan.slug)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-coral)] ${selected ? "border-[var(--zn-ocean)] bg-[var(--zn-ocean)] text-white" : "border-[var(--zn-ocean)]/20 bg-white text-[var(--zn-ocean)] hover:bg-[var(--zn-foam)]"}`}
            >
              {plan.days} days
            </button>
          );
        })}
      </div>
      <div
        id={`${idPrefix}-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-tab-${activePlan.slug}`}
        tabIndex={0}
        className="mt-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--zn-coral)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--zn-lagoon-deep)]">{activePlan.pace} pace</p>
            <h3 className="mt-2 text-2xl sm:text-3xl">{activePlan.title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6">{activePlan.summary}</p>
          </div>
          <p className="rounded-full bg-[var(--zn-sand)] px-4 py-2 text-sm font-semibold">Best for: {activePlan.bestFor}</p>
        </div>
        <div className="mt-6 rounded-2xl bg-[var(--zn-foam)] p-4 sm:p-5">
          <p className="mb-3 text-sm font-bold">Night balance at a glance</p>
          <NightBalance plan={activePlan} />
        </div>
        <p className="mt-4 text-sm leading-6 text-[var(--zn-ocean)]/80">{activePlan.paceNote}</p>
        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {activePlan.steps.map((step) => (
            <li key={step.day} className="rounded-2xl border border-[var(--zn-ocean)]/10 bg-[var(--zn-sand)]/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--zn-lagoon-deep)]">Day {step.day}</p>
              <h4 className="mt-1 text-lg">{step.title}</h4>
              <p className="mt-2 text-sm leading-6">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="sr-only" aria-live="polite">Showing the {activePlan.days}-day itinerary.</p>
      <span className="sr-only">Selected plan {activeIndex + 1} of {plans.length}.</span>
    </div>
  );
}

export function SafariBeachPlanTabs() {
  return (
    <CombinedPlanTabs
      plans={SAFARI_BEACH_PLANS}
      idPrefix="safari-beach"
      label="Sample safari and beach itineraries"
      initialSlug={SAFARI_BEACH_PLANS[1].slug}
    />
  );
}

export function HoneymoonPlanTabs() {
  return (
    <CombinedPlanTabs
      plans={HONEYMOON_PLANS}
      idPrefix="honeymoon"
      label="Sample honeymoon itineraries"
      initialSlug={HONEYMOON_PLANS[0].slug}
    />
  );
}

export function HoneymoonScrollThread({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);

  return (
    <div ref={target} className="relative">
      {children}
      <ScrollProgressLine
        target={target}
        className="pointer-events-none left-3 z-0 hidden opacity-40 lg:block"
      />
    </div>
  );
}

export function SafariBeachCostBuilder() {
  const [location, setLocation] = useState<"stoneTown" | "beach">("beach");
  const [tier, setTier] = useState<"midRange" | "luxury">("midRange");
  const [season, setSeason] = useState<"high" | "low">("high");
  const [nights, setNights] = useState(4);
  const nightlyRate = STAY_RATES_FROM[location][tier][season];
  const accommodationEstimate = nightlyRate * nights;

  function updateLocation(value: string) {
    if (value === "stoneTown" || value === "beach") setLocation(value);
  }

  function updateTier(value: string) {
    if (value === "midRange" || value === "luxury") setTier(value);
  }

  function updateSeason(value: string) {
    if (value === "high" || value === "low") setSeason(value);
  }

  return (
    <div className="grid gap-6 rounded-3xl border border-[var(--zn-ocean)]/15 bg-white p-5 shadow-sm lg:grid-cols-[1fr_0.85fr] sm:p-7">
      <div>
        <p className="text-sm leading-6">Change the island stay assumptions to see an indicative accommodation-only estimate per person sharing. This is not a safari and beach package total.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">
            Stay area
            <select value={location} onChange={(event) => updateLocation(event.target.value)} className="min-h-11 rounded-xl border border-[var(--zn-ocean)]/25 bg-white px-3 text-[var(--zn-ocean)]">
              <option value="beach">Beach coast</option>
              <option value="stoneTown">Stone Town</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Stay style
            <select value={tier} onChange={(event) => updateTier(event.target.value)} className="min-h-11 rounded-xl border border-[var(--zn-ocean)]/25 bg-white px-3 text-[var(--zn-ocean)]">
              <option value="midRange">Mid-range</option>
              <option value="luxury">Luxury</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Season
            <select value={season} onChange={(event) => updateSeason(event.target.value)} className="min-h-11 rounded-xl border border-[var(--zn-ocean)]/25 bg-white px-3 text-[var(--zn-ocean)]">
              <option value="high">High season</option>
              <option value="low">Low season</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Nights
            <select value={nights} onChange={(event) => setNights(Number(event.target.value))} className="min-h-11 rounded-xl border border-[var(--zn-ocean)]/25 bg-white px-3 text-[var(--zn-ocean)]">
              {[2, 3, 4, 5, 6, 7].map((count) => <option key={count} value={count}>{count} nights</option>)}
            </select>
          </label>
        </div>
      </div>
      <aside className="flex flex-col justify-center rounded-2xl bg-[var(--zn-midnight)] p-6 text-white" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--zn-saffron)]">Illustrative island accommodation only</p>
        <p className="mt-3 text-4xl font-bold tabular-nums">US${accommodationEstimate.toLocaleString("en-US")}</p>
        <p className="mt-2 text-sm">per person sharing for {nights} nights</p>
        <p className="mt-4 text-sm leading-6 text-white/80">Based on a starting rate of US${nightlyRate.toLocaleString("en-US")} per person sharing per night. Excludes safari, flights, transfers, meals and activities unless separately listed in a written quote.</p>
      </aside>
    </div>
  );
}
