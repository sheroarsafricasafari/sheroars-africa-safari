"use client";

import { useState } from "react";
import Link from "next/link";
import { MONTH_LEVELS } from "@/data/kilimanjaro";
import { DEPARTURES, formatDepartureDate, GROUP_ROUTE_ORDER } from "@/data/kilimanjaro-group";
import { getPrice, PACKAGES, type RouteSlug } from "@/data/kilimanjaro-packages";

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const PREFERENCES = [
  { value: "balanced", label: "Balanced" },
  { value: "dry", label: "Drier weather" },
  { value: "quiet", label: "Quieter trails" },
  { value: "budget", label: "Lower price" },
  { value: "moon", label: "Full-moon date" },
] as const;

function routeLabel(route: RouteSlug) {
  return route === "northern-circuit" ? "Northern Circuit" : route[0].toUpperCase() + route.slice(1);
}

export default function BestMonthPicker() {
  const [route, setRoute] = useState<RouteSlug>("lemosho");
  const [packageSlug, setPackageSlug] = useState("lemosho-8-day");
  const [month, setMonth] = useState(0);
  const [preference, setPreference] = useState<(typeof PREFERENCES)[number]["value"]>("balanced");
  const packages = PACKAGES.filter((item) => item.route === route).sort((a, b) => a.days - b.days);
  const selectedPackage = packages.find((item) => item.slug === packageSlug) ?? packages[0];
  if (!selectedPackage) throw new Error(`No Kilimanjaro package is available for ${route}.`);

  function chooseRoute(value: RouteSlug) {
    const firstPackage = PACKAGES.filter((item) => item.route === value).sort((a, b) => a.days - b.days)[0];
    if (!firstPackage) throw new Error(`No Kilimanjaro package is available for ${value}.`);
    setRoute(value);
    setPackageSlug(firstPackage.slug);
  }

  const departure = DEPARTURES.find((item) => item.route === route && Number(item.start.slice(5, 7)) === month + 1);
  const monthSeason = DEPARTURES.find((item) => Number(item.start.slice(5, 7)) === month + 1)?.season ?? "peak";
  const privatePrice = getPrice(selectedPackage, "midRange", monthSeason, 2);

  const listedPrices = MONTH_LEVELS.map((_, index) => {
    const season = DEPARTURES.find((departureItem) => Number(departureItem.start.slice(5, 7)) === index + 1)?.season ?? "peak";
    return getPrice(selectedPackage, "midRange", season, 2);
  });
  const minimumPrice = Math.min(...listedPrices);
  const maximumPrice = Math.max(...listedPrices);
  const monthScores = MONTH_LEVELS.map((item, index) => {
    const season = DEPARTURES.find((departureItem) => Number(departureItem.start.slice(5, 7)) === index + 1)?.season ?? "peak";
    const moon = DEPARTURES.some((departureItem) => departureItem.route === route && Number(departureItem.start.slice(5, 7)) === index + 1) ? 3 : 0;
    const currentPrice = listedPrices[index];
    const price = maximumPrice === minimumPrice ? 2 : 1 + Math.round(((maximumPrice - currentPrice) / (maximumPrice - minimumPrice)) * 2);
    const { weatherScore, viewScore, crowdScore } = item;
    const score = preference === "dry"
      ? weatherScore * 3 + viewScore + crowdScore + price
      : preference === "quiet"
        ? crowdScore * 3 + weatherScore + viewScore + price
        : preference === "budget"
          ? price * 3 + crowdScore + weatherScore + viewScore
          : preference === "moon"
            ? moon * 3 + weatherScore + viewScore + crowdScore
            : weatherScore * 2 + viewScore + crowdScore + price + moon;
    return { ...item, index, season, moon, price, score };
  });

  const rankedMonths = [...monthScores].sort((a, b) => b.score - a.score || a.index - b.index);
  const selected = monthScores[month];
  const fullMoonDates = [...new Map(DEPARTURES.map((item) => [item.fullMoon.slice(5, 7), item.fullMoon])).values()]
    .sort((a, b) => a.localeCompare(b));
  const groupHref = `/kilimanjaro/group-departures?route=${route}&month=${month}`;

  return (
    <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-semibold text-earth">Route
          <select value={route} onChange={(event) => chooseRoute(event.target.value as RouteSlug)} className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
            {GROUP_ROUTE_ORDER.map((item) => <option key={item} value={item}>{routeLabel(item)}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-earth">Itinerary
          <select value={selectedPackage.slug} onChange={(event) => setPackageSlug(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
            {packages.map((item) => <option key={item.slug} value={item.slug}>{item.days} days</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-earth">What matters most?
          <select value={preference} onChange={(event) => setPreference(event.target.value as typeof preference)} className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
            {PREFERENCES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-earth">Month
          <select value={month} onChange={(event) => setMonth(Number(event.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
            {MONTH_NAMES.map((item, index) => <option key={item} value={index}>{item}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)]">
        <div>
          <label htmlFor="kili-month-range" className="font-semibold text-earth">Slide through the year</label>
          <input id="kili-month-range" type="range" min="0" max="11" step="1" value={month} onChange={(event) => setMonth(Number(event.target.value))} className="mt-3 w-full accent-terracotta" />
          <div className="grid grid-cols-6 gap-1 text-center text-xs text-muted sm:grid-cols-12">
            {MONTH_LEVELS.map((item, index) => <button key={item.m} type="button" aria-label={`Select ${MONTH_NAMES[index]}`} aria-pressed={month === index} onClick={() => setMonth(index)} className={`min-h-9 rounded-lg ${month === index ? "bg-forest font-semibold text-white" : "hover:bg-sand"}`}>{item.m}</button>)}
          </div>
          <p className="mt-5 text-sm leading-6 text-muted">The ranking is a planning aid, not a weather forecast. Weather and view scores summarize the month notes; crowd and price scores use the peak or green season in the existing departure and package data.</p>
        </div>
        <aside className="rounded-2xl bg-forest p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-wide text-gold">Your month</p>
          <h3 className="mt-2 font-heading text-2xl">{MONTH_NAMES[month]} for {routeLabel(route)}</h3>
          <p className="mt-2 text-sm leading-6 text-white/80">{selected.notes}</p>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-white/10 p-3"><dt className="text-white/70">Season</dt><dd className="font-semibold">{selected.season === "peak" ? "Peak" : "Green"}</dd></div>
            <div className="rounded-xl bg-white/10 p-3"><dt className="text-white/70">Private price</dt><dd className="font-semibold">${privatePrice.toLocaleString("en-US")} pp</dd></div>
            <div className="col-span-2 rounded-xl bg-white/10 p-3"><dt className="text-white/70">2027 group summit date</dt><dd className="font-semibold">{departure ? formatDepartureDate(departure.summit, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "No listed group departure for this route and month"}</dd></div>
            <div className="col-span-2 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white/10 p-3"><dt className="text-white/70">Weather / views</dt><dd className="font-semibold">{selected.weatherScore}/3 / {selected.viewScore}/3</dd></div>
              <div className="rounded-xl bg-white/10 p-3"><dt className="text-white/70">Crowds / price</dt><dd className="font-semibold">{selected.crowdScore}/3 / {selected.price}/3</dd></div>
              <div className="col-span-2 rounded-xl bg-white/10 p-3"><dt className="text-white/70">Full-moon group date</dt><dd className="font-semibold">{selected.moon ? "Listed for this route" : "No listed date for this route"}</dd></div>
            </div>
          </dl>
          <Link href={groupHref} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-gold px-4 font-semibold text-earth">See matching group dates</Link>
        </aside>
      </div>

      <div className="mt-7 border-t border-sand pt-5">
        <h3 className="font-heading text-xl text-earth">Month ranking for {PREFERENCES.find((item) => item.value === preference)?.label.toLowerCase()}</h3>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {rankedMonths.slice(0, 3).map((item, index) => <li key={item.m} className="flex items-center justify-between gap-3 rounded-xl bg-sand/60 p-3 text-sm"><span><strong className="mr-2 text-terracotta">{index + 1}.</strong>{MONTH_NAMES[item.index]}</span><span className="text-right text-muted">Score {item.score} · {item.level === "wet" ? "rainier" : item.level === "best" ? "drier" : "mixed"}</span></li>)}
        </ol>
      </div>

      <div className="mt-7 border-t border-sand pt-5">
        <h3 className="font-heading text-xl text-earth">2027 full-moon summit dates</h3>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {fullMoonDates.map((date) => {
            const index = Number(date.slice(5, 7)) - 1;
            return <li key={date} className="rounded-xl bg-sand/60 p-3 text-sm"><span className="block font-semibold text-earth">{MONTH_NAMES[index]}</span><span className="text-muted">{formatDepartureDate(date, { day: "numeric", month: "short", timeZone: "UTC" })}</span></li>;
          })}
        </ul>
        <p className="mt-3 text-xs leading-5 text-muted">Dates come from the listed 2027 group departures. A full moon does not change the altitude, cold or effort, and cloud may obscure it.</p>
      </div>
    </div>
  );
}
