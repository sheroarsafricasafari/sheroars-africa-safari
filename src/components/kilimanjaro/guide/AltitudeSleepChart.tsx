"use client";

import { useState } from "react";
import { PACKAGES, resolveDays, type RouteSlug } from "@/data/kilimanjaro-packages";
import { ROUTES } from "@/data/kilimanjaro";
import { sleepingGains } from "@/lib/altitude";

const profiles = PACKAGES
  .map((pkg) => ({ pkg, days: resolveDays(pkg) }))
  .filter(({ days }) => days.length > 0 && days.every((day) => Number.isFinite(day.sleepM)));

const routeTabs = ROUTES.filter((route) => profiles.some(({ pkg }) => pkg.route === route.slug));
const initialRoute = profiles[0]?.pkg.route ?? "machame";

const chart = { width: 720, height: 360, left: 58, right: 24, top: 18, bottom: 56 };
const maxAltitude = 6000;
const maxGain = 2000;

function routeTitle(route: RouteSlug) {
  return ROUTES.find((item) => item.slug === route)?.name ?? route;
}

export default function AltitudeSleepChart() {
  const [route, setRoute] = useState<RouteSlug>(initialRoute);
  const [selectedSlug, setSelectedSlug] = useState(profiles.find(({ pkg }) => pkg.route === initialRoute)?.pkg.slug ?? "");
  const routePackages = profiles.filter(({ pkg }) => pkg.route === route);
  const selected = routePackages.find(({ pkg }) => pkg.slug === selectedSlug) ?? routePackages[0];
  const days = selected?.days ?? [];
  const gains = sleepingGains(days);
  const sleepAltitudes = days.length > 0 && (days[0]?.sleepM ?? 0) > 1200
    ? [{ night: 0, sleepM: 900 }, ...days.map((day) => ({ night: day.day, sleepM: day.sleepM }))]
    : days.map((day) => ({ night: day.day - 1, sleepM: day.sleepM }));
  const maxNight = Math.max(1, sleepAltitudes[sleepAltitudes.length - 1]?.night ?? 1);
  const plotWidth = chart.width - chart.left - chart.right;
  const plotHeight = chart.height - chart.top - chart.bottom;
  const x = (night: number) => chart.left + (night / maxNight) * plotWidth;
  const yAltitude = (altitude: number) => chart.top + ((maxAltitude - altitude) / maxAltitude) * (plotHeight - 70);
  const yGain = (gain: number) => Math.min(70, (Math.max(0, gain) / maxGain) * 70);
  const altitudeLine = sleepAltitudes.map((point) => `${x(point.night)},${yAltitude(point.sleepM)}`).join(" ");
  const flagged = gains.filter((gain) => gain.over500).length;

  function chooseRoute(nextRoute: RouteSlug) {
    const nextPackage = profiles.find(({ pkg }) => pkg.route === nextRoute);
    if (!nextPackage) return;
    setRoute(nextRoute);
    setSelectedSlug(nextPackage.pkg.slug);
  }

  if (!selected) {
    return <p role="status" className="not-prose rounded-2xl border border-sand bg-white p-5 text-sm text-muted">Sleeping-altitude data is not available for these listed packages.</p>;
  }

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-4 shadow-card sm:p-6">
      <h3 className="font-heading text-xl text-earth">Sleeping altitude by itinerary</h3>
      <p className="mt-2 text-sm leading-6 text-muted">Choose a route and package. Bars show each night&apos;s change in sleeping altitude; the dashed line marks 500 m. The hotel night before the climb is included at about 900 m when it is not in the route data.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a route">
        {routeTabs.map((item) => (
          <button key={item.slug} type="button" aria-pressed={route === item.slug} onClick={() => chooseRoute(item.slug)} className={`min-h-10 rounded-full px-4 text-sm font-semibold ${route === item.slug ? "bg-forest text-white" : "border border-sand text-earth"}`}>
            {item.name}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose an itinerary">
        {routePackages.map(({ pkg }) => (
          <button key={pkg.slug} type="button" aria-pressed={selected.pkg.slug === pkg.slug} onClick={() => setSelectedSlug(pkg.slug)} className={`min-h-10 rounded-xl px-3 text-sm ${selected.pkg.slug === pkg.slug ? "bg-gold/25 font-semibold text-earth" : "border border-sand text-muted"}`}>
            {pkg.days} days
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-earth">{routeTitle(selected.pkg.route)} · {selected.pkg.name}</p>
      <div className="mt-3 overflow-x-auto">
        <svg viewBox={`0 0 ${chart.width} ${chart.height}`} role="img" aria-labelledby="sleep-chart-title sleep-chart-description" className="min-w-[600px]">
          <title id="sleep-chart-title">Sleeping altitude and daily sleeping-altitude gains</title>
          <desc id="sleep-chart-description">{`${selected.pkg.name}: ${flagged} of ${gains.length} nights gain more than 500 metres of sleeping altitude.`}</desc>
          {[0, 2000, 4000, 6000].map((altitude) => {
            const y = yAltitude(altitude);
            return <g key={altitude}><line x1={chart.left} x2={chart.width - chart.right} y1={y} y2={y} stroke="#ded5c7" strokeDasharray="3 5" /><text x={chart.left - 8} y={y + 4} textAnchor="end" fill="#665f56" fontSize="11">{altitude.toLocaleString()} m</text></g>;
          })}
          <line x1={chart.left} x2={chart.width - chart.right} y1={chart.height - chart.bottom - yGain(500)} y2={chart.height - chart.bottom - yGain(500)} stroke="#9a4f38" strokeDasharray="5 5" />
          <text x={chart.width - chart.right} y={chart.height - chart.bottom - yGain(500) - 4} textAnchor="end" fill="#9a4f38" fontSize="11">500 m gain</text>
          {gains.map((gain) => {
            const barWidth = Math.min(30, plotWidth / (maxNight + 1) * 0.45);
            const barX = x(gain.night) - barWidth / 2;
            const barHeight = yGain(gain.gainM);
            return <g key={gain.night}><rect x={barX} y={chart.height - chart.bottom - barHeight} width={barWidth} height={barHeight} rx="3" fill={gain.over500 ? "#b48735" : "#2f5b49"}><title>{`Night ${gain.night}: ${gain.gainM.toLocaleString()} m change`}</title></rect><text x={x(gain.night)} y={chart.height - chart.bottom + 16} textAnchor="middle" fill="#665f56" fontSize="11">{gain.night}</text></g>;
          })}
          <polyline points={altitudeLine} fill="none" stroke="#2f5b49" strokeWidth="3" strokeLinejoin="round" />
          {sleepAltitudes.map((point) => <circle key={point.night} cx={x(point.night)} cy={yAltitude(point.sleepM)} r="4" fill="#2f5b49"><title>{`Night ${point.night}: sleeping at ${point.sleepM.toLocaleString()} m`}</title></circle>)}
          <text x={chart.left} y={chart.height - 8} fill="#665f56" fontSize="11">Night number</text>
        </svg>
      </div>
      <p className="mt-3 rounded-xl bg-gold/15 p-4 text-sm leading-6 text-earth">On this itinerary, <strong>{flagged} of {gains.length}</strong> nights gain more than 500 m of sleeping altitude.</p>
      <p className="mt-3 text-sm leading-6 text-muted">Kilimanjaro&apos;s camps sit where they sit, so almost every route exceeds the 500 m guideline on one or two nights. That is why longer itineraries, high-then-low days, slow pace and daily health checks matter so much.</p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <a href="/kilimanjaro/routes" className="font-semibold text-terracotta underline underline-offset-4">Compare route itineraries</a>
        <a href="/kilimanjaro/mount-meru" className="font-semibold text-terracotta underline underline-offset-4">Read about Mount Meru as a warm-up</a>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">These route profiles are comparisons, not individual medical predictions or guarantees of acclimatisation.</p>
    </div>
  );
}
