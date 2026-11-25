"use client";

import { useState } from "react";
import { OFFICIAL_IMMIGRATION_URL } from "@/data/kilimanjaro-permits";

const routes = [
  { value: "us", label: "The United States", advice: "A multiple-entry visa is usually required. Apply for the e-visa about 4 weeks before you fly." },
  { value: "most", label: "Another country (most visitors)", advice: "A single-entry e-visa is the usual route, or a visa on arrival at the airport." },
  { value: "referral", label: "A country I think is on the referral list", advice: "You need advance clearance. Apply at least two months ahead, and do not book non-refundable travel before it is approved." },
  { value: "east-africa", label: "An East African country", advice: "Entry rules for East African countries are different. Check the official portal." },
  { value: "unsure", label: "I am not sure", advice: "Check your nationality on the official Tanzania Immigration site." },
] as const;

export default function VisaRoutePicker() {
  const [value, setValue] = useState<(typeof routes)[number]["value"]>("unsure");
  const selected = routes.find((route) => route.value === value) ?? routes[routes.length - 1];

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <label htmlFor="visa-nationality" className="block text-sm font-semibold text-earth">My passport is from</label>
      <select id="visa-nationality" value={value} onChange={(event) => setValue(event.target.value as typeof value)} className="mt-2 min-h-12 w-full rounded-xl border border-sand bg-white px-3 text-earth">
        {routes.map((route) => <option key={route.value} value={route.value}>{route.label}</option>)}
      </select>
      <div aria-live="polite" className="mt-4 rounded-2xl bg-cream p-5">
        <p className="leading-7 text-earth">{selected.advice}</p>
        <p className="mt-3 text-sm font-semibold text-earth">Fees and rules change. Confirm on the official portal.</p>
        <a href={OFFICIAL_IMMIGRATION_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Tanzania Immigration portal</a>
      </div>
    </div>
  );
}
