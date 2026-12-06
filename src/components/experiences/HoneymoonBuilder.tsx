"use client";

import Link from "next/link";
import { useState } from "react";

type SafariChoice = {
  slug: string;
  title: string;
  prices: Record<"comfort" | "luxury", Record<"low" | "high" | "peak", number>>;
};

type ZanzibarChoice = {
  slug: string;
  title: string;
  prices: Record<"midRange" | "luxury", Record<"low" | "high", number>>;
};

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function safariSeason(month: string): "low" | "high" | "peak" {
  if (["April", "May", "November"].includes(month)) return "low";
  if (["February", "March", "June"].includes(month)) return "high";
  return "peak";
}

function zanzibarSeason(month: string): "low" | "high" {
  return ["March", "April", "May", "November"].includes(month) ? "low" : "high";
}

export default function HoneymoonBuilder({
  safariChoices,
  zanzibarChoices,
}: {
  safariChoices: SafariChoice[];
  zanzibarChoices: ZanzibarChoice[];
}) {
  const [safariSlug, setSafariSlug] = useState(safariChoices[0]?.slug ?? "");
  const [zanzibarSlug, setZanzibarSlug] = useState(zanzibarChoices[0]?.slug ?? "");
  const [tier, setTier] = useState<"comfort" | "luxury">("comfort");
  const [month, setMonth] = useState("July");
  const safari = safariChoices.find((item) => item.slug === safariSlug);
  const zanzibar = zanzibarChoices.find((item) => item.slug === zanzibarSlug);
  const safariPrice = safari?.prices[tier][safariSeason(month)];
  const islandTier = tier === "comfort" ? "midRange" : "luxury";
  const zanzibarPrice = zanzibar?.prices[islandTier][zanzibarSeason(month)];
  const quoteHref = `/book?type=Safari%20and%20Zanzibar&package=${encodeURIComponent(safariSlug)}&package2=${encodeURIComponent(zanzibarSlug)}&month=${encodeURIComponent(month)}&tier=${tier}&travelers=2`;

  return (
    <div className="rounded-3xl border border-earth/10 bg-white p-5 shadow-card sm:p-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold text-earth">
          Safari package
          <select value={safariSlug} onChange={(event) => setSafariSlug(event.target.value)} className="min-h-12 rounded-xl border border-earth/20 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">
            {safariChoices.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-earth">
          Zanzibar package
          <select value={zanzibarSlug} onChange={(event) => setZanzibarSlug(event.target.value)} className="min-h-12 rounded-xl border border-earth/20 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">
            {zanzibarChoices.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-earth">
          Travel month
          <select value={month} onChange={(event) => setMonth(event.target.value)} className="min-h-12 rounded-xl border border-earth/20 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">
            {months.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-semibold text-earth">Accommodation style</legend>
        <div className="flex flex-wrap gap-2">
          {(["comfort", "luxury"] as const).map((value) => (
            <button key={value} type="button" aria-pressed={tier === value} onClick={() => setTier(value)} className={`min-h-11 rounded-full border px-5 font-semibold capitalize focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta ${tier === value ? "border-forest bg-forest text-white" : "border-earth/20 text-earth"}`}>{value}</button>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-sand p-5">
          <p className="text-sm font-semibold text-earth">Safari estimate, per person sharing</p>
          <p className="mt-2 font-heading text-3xl text-earth">{safariPrice === undefined ? "Ask us for a matching published package" : `US$${safariPrice.toLocaleString("en-US")} from`}</p>
          <p className="mt-2 text-sm leading-6 text-muted">{safari?.title ?? "Select a safari package"}. Final quote depends on your dates and availability.</p>
        </div>
        <div className="rounded-2xl bg-sand p-5">
          <p className="text-sm font-semibold text-earth">Zanzibar estimate, per person sharing</p>
          <p className="mt-2 font-heading text-3xl text-earth">{zanzibarPrice === undefined ? "Ask us for current rates" : `US$${zanzibarPrice.toLocaleString("en-US")} from`}</p>
          <p className="mt-2 text-sm leading-6 text-muted">{zanzibar?.title ?? "Select a Zanzibar package"}. See the island package details for what is included.</p>
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-muted">These are two separate package prices, not a combined total. Add your flights between the parks and the island: we quote them with your package.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href={quoteHref} className="inline-flex min-h-11 items-center rounded-full bg-terracotta px-5 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta">Plan safari and beach</Link>
        <Link href="/zanzibar/safari-and-beach" className="inline-flex min-h-11 items-center rounded-full border border-earth/20 px-5 font-semibold text-earth focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">Read about connection planning</Link>
      </div>
    </div>
  );
}
