"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AltitudeProfile from "@/components/kilimanjaro/AltitudeProfile";
import RouteStatBars from "@/components/kilimanjaro/RouteStatBars";
import AnimatedPrice from "@/components/kilimanjaro/route/AnimatedPrice";
import DayCard from "@/components/kilimanjaro/route/DayCard";
import { DEPARTURES, GROUP_POLICY, GROUP_ROUTE_ORDER } from "@/data/kilimanjaro-group";
import { ROUTES } from "@/data/kilimanjaro";
import { getPrice, PACKAGES, packagesForRoute, profileOf, resolveDays, type RouteSlug } from "@/data/kilimanjaro-packages";

const routeNames: Record<RouteSlug, string> = {
  marangu: "Marangu",
  rongai: "Rongai",
  machame: "Machame",
  lemosho: "Lemosho",
  "northern-circuit": "Northern Circuit",
  umbwe: "Umbwe",
};

function firstDeparture(route: RouteSlug) {
  return DEPARTURES.find((departure) => departure.route === route);
}

export function GroupItineraries() {
  const [route, setRoute] = useState<RouteSlug>(GROUP_ROUTE_ORDER[0]);
  const climb = PACKAGES.find((item) => item.route === route && item.days === (route === "marangu" ? 6 : route === "rongai" || route === "machame" ? 7 : route === "lemosho" ? 8 : 9));
  const routeData = ROUTES.find((item) => item.slug === route);
  if (!climb || !routeData) return null;
  const days = resolveDays(climb);

  return (
    <div>
      <div role="tablist" aria-label="Group climb route itineraries" className="flex gap-2 overflow-x-auto pb-2">
        {GROUP_ROUTE_ORDER.map((item) => <button key={item} type="button" role="tab" id={`group-tab-${item}`} aria-selected={route === item} aria-controls="group-route-itinerary" onClick={() => setRoute(item)} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold ${route === item ? "border-forest bg-forest text-white" : "border-sand bg-white text-earth"}`}>{routeNames[item]}</button>)}
      </div>
      <div id="group-route-itinerary" role="tabpanel" aria-labelledby={`group-tab-${route}`} className="mt-5">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="space-y-4 rounded-3xl border border-sand bg-white p-5">
            <h3 className="font-heading text-2xl text-earth">{routeNames[route]}, {climb.days} days</h3>
            <RouteStatBars route={routeData} />
            <AltitudeProfile profile={profileOf(climb)} routeName={`${routeNames[route]} group climb`} />
            <Link href={`/kilimanjaro/routes/${route}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline">Full route guide <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <ol className="space-y-3">
            {days.map((day) => <li key={day.id}><DayCard day={day} tier="midRange" /></li>)}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function SoloSaving() {
  const [route, setRoute] = useState<RouteSlug>("machame");
  const departure = firstDeparture(route);
  const climb = departure ? PACKAGES.find((item) => item.slug === departure.packageSlug) : undefined;
  if (!departure || !climb) return null;
  const privatePrice = getPrice(climb, "midRange", departure.season, 1);
  const saving = privatePrice - departure.priceUsd;

  return (
    <div className="rounded-3xl bg-forest p-6 text-white sm:p-8">
      <label htmlFor="solo-route" className="text-sm font-semibold text-cream">Choose a route</label>
      <select id="solo-route" value={route} onChange={(event) => setRoute(event.target.value as RouteSlug)} className="mt-2 min-h-12 w-full rounded-xl border border-white/30 bg-white px-4 text-earth sm:max-w-sm">
        {GROUP_ROUTE_ORDER.map((item) => <option key={item} value={item}>{routeNames[item]}</option>)}
      </select>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/10 p-4"><p className="text-xs text-cream/75">Private, solo, {departure.season} season</p><p className="mt-2 font-heading text-3xl"><AnimatedPrice value={privatePrice} /></p><p className="text-xs text-cream/75">per person</p></div>
        <div className="rounded-2xl bg-white/10 p-4"><p className="text-xs text-cream/75">Next group departure</p><p className="mt-2 font-heading text-3xl"><AnimatedPrice value={departure.priceUsd} /></p><p className="text-xs text-cream/75">per person</p></div>
        <div className="rounded-2xl border border-gold/60 bg-gold/15 p-4"><p className="text-xs text-cream/75">You save in a group</p><p className="mt-2 font-heading text-3xl text-gold"><AnimatedPrice value={saving} /></p><p className="text-xs text-cream/75">compared with a private solo climb</p></div>
      </div>
      <p className="mt-4 text-sm text-cream/80">Compared at the same mid-range service level. You will share a tent with a climber of the same gender, or choose a single supplement.</p>
    </div>
  );
}

export function SingleSupplementCalculator() {
  const [route, setRoute] = useState<RouteSlug>("machame");
  const [ownTent, setOwnTent] = useState(false);
  const departure = firstDeparture(route);
  if (!departure) return null;
  const total = departure.priceUsd + (ownTent ? departure.singleSupplementUsd : 0);

  return (
    <div className="grid gap-4 rounded-3xl border border-sand bg-white p-5 sm:grid-cols-[1fr_auto] sm:items-end">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-earth">Route
          <select value={route} onChange={(event) => setRoute(event.target.value as RouteSlug)} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3">
            {GROUP_ROUTE_ORDER.map((item) => <option key={item} value={item}>{routeNames[item]}</option>)}
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-3 text-sm text-earth">
          <input type="checkbox" checked={ownTent} onChange={(event) => setOwnTent(event.target.checked)} className="size-4 accent-terracotta" />
          I want my own tent
        </label>
      </div>
      <p className="font-heading text-3xl text-earth"><AnimatedPrice value={total} /><span className="block font-body text-xs text-muted">per person, group price{ownTent ? " plus single supplement" : ""}</span></p>
    </div>
  );
}

export function GroupVsPrivate() {
  const { maxClimbers, typicalGroupSize } = GROUP_POLICY;
  const rows = [
    ["Price per person", "Fixed, our six-climber rate", "Depends on how many of you there are, from the price matrix"],
    ["Dates", "Fixed 2027 full-moon dates", "Any day you choose"],
    ["Group size", `Up to ${maxClimbers}, usually ${typicalGroupSize}`, "Just your party"],
    ["Pace and itinerary", "Set by the group, with an acclimatisation plan for the route", "Can be adjusted to your party"],
    ["Tent sharing", "Shared with a climber of the same gender, or pay a single supplement", "Shared only with your own party"],
    ["Solo travellers", "Welcome, and the best value", "Possible, with a higher price"],
    ["Crew", "Shared guide team and three porters per climber", "Dedicated crew, with a luxury tier available"],
    ["Add a safari or Zanzibar", "Yes", "Yes"],
    ["Luxury tier", "Not offered", "Yes"],
  ];

  return (
    <div className="overflow-x-auto rounded-3xl border border-sand bg-white shadow-card">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <thead><tr className="bg-forest text-white"><th scope="col" className="p-4">Compare</th><th scope="col" className="p-4">Group climb <span className="ml-2 rounded-full bg-gold px-2 py-1 text-xs text-earth">Best value for solo travellers</span></th><th scope="col" className="p-4">Private climb</th></tr></thead>
        <tbody>{rows.map(([label, group, privateValue]) => <tr key={label} className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">{label}</th><td className="p-4 text-muted">{group}</td><td className="p-4 text-muted">{privateValue}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
