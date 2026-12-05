"use client";

import Link from "next/link";
import { useState } from "react";
import { ZANZIBAR_ACTIVITIES } from "@/data/zanzibar";

const activities = ZANZIBAR_ACTIVITIES.filter((item) => !["mnemba-snorkel", "sunset-dhow"].includes(item.slug));

function estimatedHours(duration: string) {
  const range = duration.match(/(\d+)\s*to\s*(\d+)\s*hours/i);
  if (range) return (Number(range[1]) + Number(range[2])) / 2;
  if (/full day/i.test(duration)) return 8;
  if (/half day/i.test(duration)) return 4;
  const single = duration.match(/(\d+)\s*hours?/i);
  return single ? Number(single[1]) : 3;
}

export default function ZanzibarDayPlanner() {
  const [chosen, setChosen] = useState<string[]>([]);
  const entries = chosen.map((slug) => ZANZIBAR_ACTIVITIES.find((item) => item.slug === slug)).filter((item) => item !== undefined);
  const hours = entries.reduce((total, item) => total + estimatedHours(item.duration), 0);
  const price = entries.reduce((total, item) => total + (item.from ?? 0), 0);
  const toggle = (slug: string) => {
    setChosen((current) => current.includes(slug)
      ? current.filter((item) => item !== slug)
      : current.length < 3 ? [...current, slug] : current);
  };
  const quoteHref = `/plan-your-safari?destination=zanzibar&activities=${encodeURIComponent(chosen.join(","))}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
      <fieldset className="rounded-3xl bg-white p-5 shadow-lg sm:p-7">
        <legend className="px-2 text-xl font-bold">Choose up to three ideas</legend>
        <p className="mt-2 text-sm leading-6 text-[var(--zn-ocean)]/75">A simple estimate helps you spot an overfull day. Travel time, weather and activity schedules are not included in the calculation.</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {activities.map((item) => {
            const checked = chosen.includes(item.slug);
            return <label key={item.slug} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-[var(--zn-ocean)]/10 p-3 text-sm focus-within:outline focus-within:outline-2 focus-within:outline-[var(--zn-coral)]">
              <input type="checkbox" checked={checked} disabled={!checked && chosen.length >= 3} onChange={() => toggle(item.slug)} className="mt-1 size-4 accent-[var(--zn-lagoon-deep)]" />
              <span><span className="font-semibold">{item.title}</span><span className="mt-1 block text-xs text-[var(--zn-ocean)]/70">{item.duration} · {item.pricedLabel}</span></span>
            </label>;
          })}
        </div>
      </fieldset>
      <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white sm:p-7" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-saffron)]">YOUR DAY, ROUGHLY</p>
        {entries.length ? <>
          <ol className="mt-4 space-y-3">{entries.map((item, index) => <li key={item.slug} className="flex gap-3 text-sm leading-6"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/15 font-bold">{index + 1}</span><span>{item.title}<span className="block text-white/70">{item.duration}</span></span></li>)}</ol>
          <p className="mt-5 border-t border-white/20 pt-4 text-sm">Estimated activity time: <strong>{hours % 1 ? hours.toFixed(1) : hours} hours</strong></p>
          <p className="mt-2 text-sm">Combined displayed starting prices: <strong>from US${price} per person</strong>{entries.some((item) => item.from === null) ? " plus activities quoted on request" : ""}.</p>
          <p className="mt-3 text-xs leading-5 text-white/75">Times and prices are planning estimates, not a confirmed timetable or quote. Leave breaks and transfer time between activities.</p>
        </> : <p className="mt-4 text-sm leading-6 text-white/80">Choose an activity to start building an outline. We recommend leaving time for meals, rest and transfers.</p>}
        <Link href={quoteHref} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[var(--zn-coral)] px-5 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Ask us to plan this day</Link>
      </aside>
    </div>
  );
}
