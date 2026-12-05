"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import DrawPath from "@/components/motion/DrawPath";
import { STAY_RATES_FROM } from "@/data/zanzibar";

const areas = [
  {
    id: "stone-town",
    name: "Stone Town",
    short: "Stone Town",
    x: 34,
    y: 38,
    mood: "Historic lanes, food and arrival convenience.",
    bestFor: "History, architecture and a short first stay.",
    swimming: "No beach base.",
    href: "/zanzibar/stone-town",
    rate: STAY_RATES_FROM.stoneTown.midRange.low,
    packageSlug: "zanzibar-north-coast-escape",
  },
  {
    id: "north",
    name: "Nungwi and Kendwa",
    short: "North-west",
    x: 48,
    y: 13,
    mood: "Sandy beaches, sunsets and more evening choices.",
    bestFor: "Swimming, sunset views and a lively coast.",
    swimming: "Often easier to plan across tide changes, but check locally.",
    href: "/zanzibar/nungwi-and-kendwa",
    rate: STAY_RATES_FROM.beach.midRange.low,
    packageSlug: "zanzibar-north-coast-escape",
  },
  {
    id: "north-east",
    name: "Matemwe and Kigomani",
    short: "North-east",
    x: 70,
    y: 25,
    mood: "A quieter shore with a tide-led rhythm.",
    bestFor: "A slower stay and boat trips toward Mnemba.",
    swimming: "Tides shape access to the water.",
    href: "/zanzibar/matemwe-and-kigomani",
    rate: STAY_RATES_FROM.beach.midRange.low,
    packageSlug: "zanzibar-beach-break",
  },
  {
    id: "east",
    name: "Paje and Jambiani",
    short: "East coast",
    x: 70,
    y: 62,
    mood: "Tidal flats, seasonal wind and village life.",
    bestFor: "Kitesurfing, beach walks and a local pace.",
    swimming: "The sea can retreat far across the reef flat at low tide.",
    href: "/zanzibar/paje-and-jambiani",
    rate: STAY_RATES_FROM.beach.midRange.low,
    packageSlug: "zanzibar-east-coast-slow-days",
  },
  {
    id: "south",
    name: "South and Michamvi",
    short: "South and Michamvi",
    x: 52,
    y: 82,
    mood: "A quiet base with fewer nearby services.",
    bestFor: "Seclusion and travellers happy to arrange transport.",
    swimming: "Beach and tide conditions depend on the exact property.",
    href: "/zanzibar/paje-and-jambiani",
    rate: STAY_RATES_FROM.beach.midRange.low,
    packageSlug: "zanzibar-grand-tour",
  },
] as const;

type AreaId = (typeof areas)[number]["id"];

function price(amount: number) {
  return `US$${amount} from per person sharing per night`;
}

export function StayIslandMap() {
  const [selectedId, setSelectedId] = useState<AreaId>("north");
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = areas.find((area) => area.id === selectedId) ?? areas[0];

  const cyclePin = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const directions: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    const direction = directions[event.key];
    if (direction === undefined) return;
    event.preventDefault();
    const nextIndex = (index + direction + areas.length) % areas.length;
    const nextArea = areas[nextIndex];
    setSelectedId(nextArea.id);
    pinRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] border border-[var(--zn-lagoon-deep)]/20 bg-gradient-to-br from-[#c9f1eb] via-[#dff7ed] to-[#f7e8c8] p-4 sm:min-h-[520px] sm:p-8">
        <p className="absolute left-5 top-5 z-20 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--zn-ocean)]">Unguja, schematic and not to scale</p>
        <svg aria-hidden="true" viewBox="0 0 1000 900" className="absolute inset-0 h-full w-full">
          <path d="M470 86 570 111 631 180 668 257 658 335 697 401 679 481 643 552 623 639 565 728 511 807 454 773 409 710 371 642 342 555 323 473 300 397 319 319 337 252 369 190 420 133Z" fill="#f3dfb9" stroke="#fff9ee" strokeWidth="13" />
          <path d="M365 220c-35 77-50 150-37 233m326-174c26 69 36 135 26 204m-276 98c39 31 94 45 150 41" fill="none" stroke="#d7bd93" strokeWidth="4" strokeDasharray="9 12" />
        </svg>
        <DrawPath d="M80 720 C220 650 280 500 350 420 S445 260 500 130" className="absolute inset-x-0 bottom-5 z-10 h-40 w-full text-[var(--zn-coral)]/75" />
        <span className="absolute bottom-8 left-[8%] z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">Airport</span>
        {areas.map((area, index) => (
          <button
            key={area.id}
            ref={(element) => { pinRefs.current[index] = element; }}
            type="button"
            aria-pressed={selected.id === area.id}
            aria-label={`Show ${area.name}`}
            onFocus={() => setSelectedId(area.id)}
            onMouseEnter={() => setSelectedId(area.id)}
            onClick={() => setSelectedId(area.id)}
            onKeyDown={(event) => cyclePin(event, index)}
            style={{ left: `${area.x}%`, top: `${area.y}%` }}
            className={`group absolute z-20 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-coral)] ${selected.id === area.id ? "bg-[var(--zn-coral)] text-white shadow-xl" : "bg-white text-[var(--zn-ocean)] shadow-md"}`}
          >
            <span aria-hidden="true" className={`absolute inset-1 rounded-full border-2 ${selected.id === area.id ? "border-white/80" : "border-[var(--zn-lagoon-deep)]/35"}`} />
            <span className="sr-only">{area.name}</span>
            <span aria-hidden="true" className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-2 py-1 text-[10px] font-semibold text-[var(--zn-ocean)] shadow">{area.short}</span>
          </button>
        ))}
        <p className="absolute bottom-4 right-5 z-10 max-w-48 text-right text-xs text-[var(--zn-ocean)]/75">A route sketch for orientation only. Confirm actual transfer times for your accommodation.</p>
      </div>
      <article className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white sm:p-8" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-saffron)]">Selected area</p>
        <h3 className="mt-3 text-3xl text-white">{selected.name}</h3>
        <p className="mt-4 leading-7 text-white/85">{selected.mood}</p>
        <dl className="mt-6 grid gap-4 border-t border-white/15 pt-5 text-sm">
          <div><dt className="font-semibold text-[var(--zn-saffron)]">Best for</dt><dd className="mt-1 text-white/85">{selected.bestFor}</dd></div>
          <div><dt className="font-semibold text-[var(--zn-saffron)]">Swimming</dt><dd className="mt-1 text-white/85">{selected.swimming}</dd></div>
          <div><dt className="font-semibold text-[var(--zn-saffron)]">Low-season mid-range guide</dt><dd className="mt-1 text-white/85">{price(selected.rate)}.</dd></div>
        </dl>
        <Link href={selected.href} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--zn-coral)] px-5 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Read the {selected.short} guide</Link>
      </article>
    </div>
  );
}

type Preference = "swimming" | "evenings" | "sports" | "culture" | "budget";
type PreferenceValue = "yes" | "no" | "quiet" | "lively" | "low" | "mid" | "high";
const questions: { id: Preference; title: string; options: { value: PreferenceValue; label: string }[] }[] = [
  { id: "swimming", title: "Do you want swimming to be easier to plan across tide changes?", options: [{ value: "yes", label: "Yes, that matters" }, { value: "no", label: "Not essential" }] },
  { id: "evenings", title: "What kind of evening suits you?", options: [{ value: "lively", label: "More choice and activity" }, { value: "quiet", label: "Quieter and slower" }] },
  { id: "sports", title: "Are kitesurfing or wind sports a priority?", options: [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] },
  { id: "culture", title: "Would you like history, village life or local food nearby?", options: [{ value: "yes", label: "Yes" }, { value: "no", label: "Not a priority" }] },
  { id: "budget", title: "Which accommodation budget should we consider first?", options: [{ value: "low", label: "Value focused" }, { value: "mid", label: "Mid-range" }, { value: "high", label: "Luxury" }] },
];

const packageTitles: Record<string, string> = {
  "zanzibar-north-coast-escape": "North Coast Escape",
  "zanzibar-beach-break": "Beach Break",
  "zanzibar-east-coast-slow-days": "East Coast Slow Days",
  "zanzibar-grand-tour": "Grand Tour",
};

function recommendArea(answers: Record<Preference, PreferenceValue>) {
  const scores: Record<AreaId, number> = { "stone-town": 0, north: 0, "north-east": 0, east: 0, south: 0 };
  if (answers.swimming === "yes") { scores.north += 3; scores["stone-town"] += 1; }
  else { scores.east += 1; scores["north-east"] += 1; }
  if (answers.evenings === "lively") { scores.north += 2; scores["stone-town"] += 2; }
  else { scores["north-east"] += 2; scores.south += 2; scores.east += 1; }
  if (answers.sports === "yes") scores.east += 3;
  if (answers.culture === "yes") { scores["stone-town"] += 3; scores.east += 1; scores["north-east"] += 1; }
  if (answers.budget === "low") { scores["stone-town"] += 1; scores.east += 1; }
  if (answers.budget === "high") { scores.north += 1; scores["north-east"] += 1; scores.south += 1; }
  return areas.reduce((best, area) => scores[area.id] > scores[best.id] ? area : best, areas[0]);
}

export function StayMatcher() {
  const [answers, setAnswers] = useState<Partial<Record<Preference, PreferenceValue>>>({});
  const complete = questions.every(({ id }) => answers[id] !== undefined);
  const result = complete ? recommendArea(answers as Record<Preference, PreferenceValue>) : null;

  return (
    <div className="rounded-[2rem] bg-[var(--zn-midnight)] p-5 text-white sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-saffron)]">Five quick questions</p>
      <h3 className="mt-2 text-2xl text-white">Find a coast that fits your trip</h3>
      <form className="mt-5 grid gap-4">
        {questions.map((question) => (
          <fieldset key={question.id} className="rounded-2xl border border-white/20 p-4">
            <legend className="px-2 font-semibold">{question.title}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {question.options.map((option) => (
                <label key={option.value} className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm focus-within:outline focus-within:outline-2 focus-within:outline-white ${answers[question.id] === option.value ? "border-[var(--zn-saffron)] bg-[var(--zn-saffron)] text-[var(--zn-midnight)]" : "border-white/35"}`}>
                  <input className="sr-only" type="radio" name={question.id} value={option.value} checked={answers[question.id] === option.value} onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.value }))} />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </form>
      <div className="mt-5 rounded-2xl bg-white p-5 text-[var(--zn-ocean)]" aria-live="polite" aria-atomic="true">
        {result ? <>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--zn-lagoon-deep)]">Your starting point</p>
          <h4 className="mt-2 text-2xl">{result.name} may suit you</h4>
          <p className="mt-2 text-sm leading-6">{result.mood} {result.swimming} Use this as a starting point, then confirm the exact property, beach and room details for your dates.</p>
          <p className="mt-3 text-sm font-semibold">Low-season mid-range guide: {price(result.rate)}.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={result.href} className="inline-flex min-h-11 items-center rounded-full bg-[var(--zn-lagoon-deep)] px-4 font-bold text-white">Read this area guide</Link>
            <Link href={`/zanzibar/packages#${result.packageSlug}`} className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-ocean)]/25 px-4 font-semibold">View {packageTitles[result.packageSlug] ?? "a package"}</Link>
          </div>
        </> : <p className="text-sm leading-6">Answer all five questions to see an area suggestion. Your choices stay in this page and are not saved.</p>}
      </div>
    </div>
  );
}
