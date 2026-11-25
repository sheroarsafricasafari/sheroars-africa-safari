"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import AltitudeProfile from "@/components/kilimanjaro/AltitudeProfile";
import RouteStatBars from "@/components/kilimanjaro/RouteStatBars";
import AnimatedPrice from "@/components/kilimanjaro/route/AnimatedPrice";
import DayCard from "@/components/kilimanjaro/route/DayCard";
import Button from "@/components/ui/Button";
import Callout from "@/components/inner/Callout";
import { ROUTES, type RouteSlug } from "@/data/kilimanjaro";
import { getPrice, PACKAGES, packagesForRoute, profileOf, resolveDays, SEASON_LABELS, TIER_COPY, TIER_ROWS, type GroupSize, type SeasonKey, type TierKey } from "@/data/kilimanjaro-packages";

type Controls = {
  route: RouteSlug;
  tier: TierKey;
  season: SeasonKey;
  size: GroupSize;
  selectedPackageSlug: string | null;
  setRoute: (value: RouteSlug) => void;
  setTier: (value: TierKey) => void;
  setSeason: (value: SeasonKey) => void;
  setSize: (value: GroupSize) => void;
  setSelectedPackage: (value: string | null) => void;
  selectPackage: (route: RouteSlug, slug: string) => void;
};

const ControlsContext = createContext<Controls | null>(null);
const ROUTE_ORDER: RouteSlug[] = ["machame", "lemosho", "marangu", "rongai", "northern-circuit", "umbwe"];
const SIZES: GroupSize[] = [1, 2, 4, 6];
const SIZE_LABEL: Record<GroupSize, string> = { 1: "Solo", 2: "2", 4: "4", 6: "6" };

function useControls() {
  const context = useContext(ControlsContext);
  if (!context) throw new Error("Private climb controls are unavailable.");
  return context;
}

function isRoute(value: string | null): value is RouteSlug {
  return ROUTE_ORDER.includes(value as RouteSlug);
}

function ControlsProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const params = new URLSearchParams(query);
  const packageRoute = PACKAGES.find((item) => item.slug === params.get("package"))?.route;
  const [route, setRouteState] = useState<RouteSlug>(isRoute(params.get("route")) ? params.get("route") as RouteSlug : packageRoute ?? "machame");
  const [tier, setTierState] = useState<TierKey>(params.get("tier") === "luxury" ? "luxury" : "midRange");
  const [season, setSeasonState] = useState<SeasonKey>(params.get("season") === "green" ? "green" : "peak");
  const requestedSize = Number(params.get("size"));
  const [size, setSizeState] = useState<GroupSize>(SIZES.includes(requestedSize as GroupSize) ? requestedSize as GroupSize : 2);
  const [selectedPackageSlug, setSelectedPackageSlug] = useState<string | null>(params.get("package"));

  const updateQuery = (key: string, value: string | null) => {
    const next = new URLSearchParams(query);
    if (value === null || (key === "route" && value === "machame") || (key === "tier" && value === "midRange") || (key === "season" && value === "peak") || (key === "size" && value === "2")) next.delete(key);
    else next.set(key, value);
    router.replace(next.size ? `${pathname}?${next.toString()}#routes` : `${pathname}#routes`, { scroll: false });
  };
  const setRoute = (value: RouteSlug) => { setRouteState(value); updateQuery("route", value); };
  const setTier = (value: TierKey) => { setTierState(value); updateQuery("tier", value); };
  const setSeason = (value: SeasonKey) => { setSeasonState(value); updateQuery("season", value); };
  const setSize = (value: GroupSize) => { setSizeState(value); updateQuery("size", String(value)); };
  const setSelectedPackage = (value: string | null) => { setSelectedPackageSlug(value); updateQuery("package", value); };
  const selectPackage = (selectedRoute: RouteSlug, slug: string) => {
    setRouteState(selectedRoute);
    setSelectedPackageSlug(slug);
    const next = new URLSearchParams(query);
    next.set("route", selectedRoute);
    next.set("package", slug);
    router.replace(`${pathname}?${next.toString()}#routes`, { scroll: false });
  };

  return <ControlsContext.Provider value={{ route, tier, season, size, selectedPackageSlug, setRoute, setTier, setSeason, setSize, setSelectedPackage, selectPackage }}>{children}</ControlsContext.Provider>;
}

function RoutePriceMatrix({ route }: { route: RouteSlug }) {
  const { season, size, setSize } = useControls();
  const packages = packagesForRoute(route);
  return (
    <div className="mt-8">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div><h3 className="font-heading text-2xl text-earth">Price matrix</h3><p className="mt-1 text-sm text-muted">{SEASON_LABELS[season].name}. USD per person.</p></div>
        <div role="group" aria-label="Highlight traveller count" className="flex gap-1 rounded-full bg-sand p-1">
          {SIZES.map((value) => <button key={value} type="button" aria-pressed={size === value} onClick={() => setSize(value)} className={`min-h-9 rounded-full px-3 text-xs font-semibold ${size === value ? "bg-white text-earth shadow-sm" : "text-muted"}`}>{SIZE_LABEL[value]}</button>)}
        </div>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-sand bg-white">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead><tr className="bg-forest text-white"><th scope="col" className="sticky left-0 z-10 bg-forest p-3">Package</th><th scope="col" className="p-3" colSpan={4}>Mid-range</th><th scope="col" className="p-3" colSpan={4}>Luxury</th></tr>
            <tr className="border-b border-sand bg-sand/50 text-xs text-earth"><th scope="col" className="sticky left-0 z-10 bg-sand/90 p-3">Travellers</th>{SIZES.map((value) => <th key={`mid-${value}`} scope="col" className={`p-3 ${size === value ? "bg-gold/30" : ""}`}>{SIZE_LABEL[value]}</th>)}{SIZES.map((value) => <th key={`lux-${value}`} scope="col" className={`p-3 ${size === value ? "bg-gold/30" : ""}`}>{SIZE_LABEL[value]}</th>)}</tr>
          </thead>
          <tbody>{packages.map((pkg) => <tr key={pkg.slug} className="border-t border-sand"><th scope="row" className="sticky left-0 bg-white p-3 font-semibold text-earth">{pkg.days} days</th>{(["midRange", "luxury"] as TierKey[]).flatMap((tier) => SIZES.map((groupSize) => <td key={`${pkg.slug}-${tier}-${groupSize}`} className={`whitespace-nowrap p-3 text-muted ${size === groupSize ? "bg-gold/10 font-semibold text-earth" : ""}`}>${getPrice(pkg, tier, season, groupSize).toLocaleString("en-US")}</td>))}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">Prices are per person, based on the group size and season you choose, and are confirmed in your written quote.</p>
    </div>
  );
}

function PackageCards({ route }: { route: RouteSlug }) {
  const { tier, season, size, selectedPackageSlug, setSelectedPackage } = useControls();
  const packages = packagesForRoute(route);
  const openSlug = packages.some((pkg) => pkg.slug === selectedPackageSlug) ? selectedPackageSlug : null;

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-3">
        {packages.map((pkg) => {
          const price = getPrice(pkg, tier, season, size);
          const requestHref = `/plan-your-safari?type=private&route=${route}&package=${pkg.slug}&tier=${tier}&size=${size}&season=${season}`;
          return <article key={pkg.slug} id={`package-${pkg.slug}`} className="relative flex min-w-0 flex-col rounded-3xl border border-sand bg-white p-5 shadow-card">
            {pkg.recommended ? <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-earth">Recommended</span> : null}
            <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">{pkg.days} days · {pkg.accommodation}</p>
            <h3 className="mt-3 font-heading text-2xl text-earth">{pkg.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{pkg.tagline}</p>
            <p className="mt-3 text-sm text-earth"><span className="font-semibold">{pkg.pace} pace</span> · Best for {pkg.bestFor.slice(0, 1).join("")}</p>
            <ul className="mt-4 space-y-2 text-sm leading-5 text-muted">{pkg.highlights.slice(0, 3).map((highlight) => <li key={highlight} className="flex gap-2"><Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-terracotta" />{highlight}</li>)}</ul>
            <p className="mt-5 border-t border-sand pt-4 font-heading text-3xl text-earth"><AnimatedPrice value={price} /><span className="block font-body text-xs text-muted">per person</span></p>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              <button type="button" aria-expanded={openSlug === pkg.slug} onClick={() => setSelectedPackage(openSlug === pkg.slug ? null : pkg.slug)} className="inline-flex min-h-11 items-center rounded-full border border-terracotta px-4 text-sm font-semibold text-terracotta">{openSlug === pkg.slug ? "Hide itinerary" : "View itinerary"}</button>
              <Button href={requestHref} size="sm">Request a quote</Button>
            </div>
          </article>;
        })}
      </div>
      {openSlug ? (() => {
        const selected = packages.find((pkg) => pkg.slug === openSlug);
        if (!selected) return null;
        const days = resolveDays(selected);
        return <section aria-label={`${selected.name} itinerary`} className="mt-6 rounded-3xl border border-sand bg-sand/40 p-4 sm:p-6">
          <h3 className="font-heading text-2xl text-earth">{selected.name}, day by day</h3>
          <div className="mt-4 rounded-2xl border border-sand bg-white p-4"><AltitudeProfile profile={profileOf(selected)} routeName={selected.name} compact /></div>
          <ol className="mt-4 space-y-3">{days.map((day) => <li key={day.id}><DayCard day={day} tier={tier} /></li>)}</ol>
        </section>;
      })() : null}
      <RoutePriceMatrix route={route} />
    </>
  );
}

export function PrivateRouteExplorer() {
  const { route, setRoute, tier, setTier, season, setSeason, size, setSize } = useControls();
  const routeData = ROUTES.find((item) => item.slug === route);
  if (!routeData) return null;

  return (
    <div id="routes" className="scroll-mt-32">
      <div className="sticky top-[78px] z-20 space-y-4 rounded-2xl border border-sand bg-cream/95 p-4 shadow-sm backdrop-blur md:p-5">
        <div role="group" aria-label="Comfort tier" className="flex flex-wrap gap-2">
          {(["midRange", "luxury"] as TierKey[]).map((value) => <button key={value} type="button" aria-pressed={tier === value} onClick={() => setTier(value)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${tier === value ? "border-forest bg-forest text-white" : "border-sand bg-white text-earth"}`}>{TIER_COPY[value].name}</button>)}
          <details className="relative">
            <summary className="flex min-h-11 cursor-pointer items-center rounded-full border border-sand bg-white px-4 text-sm font-semibold text-earth">What is the difference?</summary>
            <div className="absolute right-0 z-20 mt-2 w-[min(90vw,28rem)] rounded-2xl border border-sand bg-white p-4 shadow-lift">
              <p className="font-semibold text-earth">{TIER_COPY[tier].tagline}</p>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-muted">{TIER_ROWS.slice(0, 4).map((row) => <li key={row.area}><strong className="text-earth">{row.area}:</strong> {tier === "luxury" ? row.lux : row.mid}</li>)}</ul>
            </div>
          </details>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Season" className="flex gap-2">
            {(["peak", "green"] as SeasonKey[]).map((value) => <button key={value} type="button" aria-pressed={season === value} onClick={() => setSeason(value)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${season === value ? "border-gold bg-gold/30 text-earth" : "border-sand bg-white text-earth"}`}>{SEASON_LABELS[value].name}</button>)}
          </div>
          <div role="group" aria-label="Group size" className="flex gap-1 rounded-full bg-sand p-1">
            {SIZES.map((value) => <button key={value} type="button" aria-pressed={size === value} onClick={() => setSize(value)} className={`min-h-10 rounded-full px-3 text-xs font-semibold ${size === value ? "bg-white text-earth shadow-sm" : "text-muted"}`}>{SIZE_LABEL[value]}</button>)}
          </div>
        </div>
        <div role="tablist" aria-label="Kilimanjaro routes" className="flex gap-2 overflow-x-auto pb-1">
          {ROUTE_ORDER.map((item) => <button key={item} type="button" role="tab" id={`private-tab-${item}`} aria-selected={route === item} aria-controls="private-route-panel" onClick={() => setRoute(item)} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold ${route === item ? "border-terracotta bg-terracotta text-white" : "border-sand bg-white text-earth"}`}>{ROUTES.find((data) => data.slug === item)?.name}</button>)}
        </div>
      </div>
      <section id="private-route-panel" role="tabpanel" aria-labelledby={`private-tab-${route}`} className="mt-6">
        <div className="grid gap-6 rounded-3xl bg-forest p-5 text-cream md:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] md:p-7">
          <div><p className="text-eyebrow text-gold">{routeData.nickname ?? routeData.name}</p><h3 className="mt-2 font-heading text-3xl text-white">{routeData.name}</h3><p className="mt-3 leading-7 text-cream/80">{routeData.hook}</p><Link href={`/kilimanjaro/routes/${route}`} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-gold underline">Full route guide <ArrowRight aria-hidden="true" size={16} /></Link></div>
          <div className="rounded-2xl bg-white/10 p-4"><RouteStatBars route={routeData} /></div>
        </div>
        <div className="mt-5"><PackageCards route={route} /></div>
      </section>
    </div>
  );
}

function AllPackagesTable() {
  const { selectPackage } = useControls();
  const [sortKey, setSortKey] = useState<"days" | "price">("days");
  const packages = useMemo(() => [...PACKAGES].sort((a, b) => sortKey === "days"
    ? a.days - b.days || a.route.localeCompare(b.route)
    : getPrice(a, "midRange", "green", 6) - getPrice(b, "midRange", "green", 6)), [sortKey]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 className="font-heading text-2xl text-earth">All {PACKAGES.length} private packages</h3><label className="text-sm font-semibold text-earth">Sort by{" "}
        <select value={sortKey} onChange={(event) => setSortKey(event.target.value as "days" | "price")} className="min-h-10 rounded-lg border border-sand bg-white px-3"><option value="days">Days</option><option value="price">Mid-range price</option></select>
      </label></div>
      <div className="overflow-x-auto rounded-2xl border border-sand bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead><tr className="bg-forest text-white">{["Route", "Days", "Accommodation", "Mid-range from", "Luxury from", "Success profile", "Itinerary"].map((item) => <th key={item} scope="col" className="p-3">{item}</th>)}</tr></thead>
          <tbody>{packages.map((pkg) => <tr key={pkg.slug} className="border-t border-sand">
            <th scope="row" className="p-3 font-semibold text-earth">{ROUTES.find((item) => item.slug === pkg.route)?.name}</th>
            <td className="p-3 text-muted">{pkg.days}</td><td className="p-3 text-muted">{pkg.accommodation}</td>
            <td className="whitespace-nowrap p-3 text-muted">${getPrice(pkg, "midRange", "green", 6).toLocaleString("en-US")}</td>
            <td className="whitespace-nowrap p-3 text-muted">${getPrice(pkg, "luxury", "green", 6).toLocaleString("en-US")}</td>
            <td className="p-3 text-muted">{pkg.successNote}</td>
            <td className="p-3"><Link href="#routes" onClick={() => selectPackage(pkg.route, pkg.slug)} className="font-semibold text-terracotta underline">View itinerary</Link></td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">Prices are per person, based on the group size and season you choose, and are confirmed in your written quote.</p>
    </div>
  );
}

function QuoteEstimate() {
  const { route, setRoute, tier, setTier, setSeason, size, setSize } = useControls();
  const searchParams = useSearchParams();
  const routePackages = packagesForRoute(route);
  const initialMonth = Number(searchParams.get("month"));
  const initialDay = Number(searchParams.get("day"));
  const [days, setDays] = useState<number>(routePackages.find((item) => item.recommended)?.days ?? routePackages[0]?.days ?? 7);
  const [climbers, setClimbers] = useState<number>(size);
  const [month, setMonth] = useState(Number.isInteger(initialMonth) && initialMonth >= 1 && initialMonth <= 12 ? initialMonth : 7);
  const [day, setDay] = useState(Number.isInteger(initialDay) && initialDay >= 1 && initialDay <= 31 ? initialDay : 1);
  const pkg = routePackages.find((item) => item.days === days) ?? routePackages[0];
  if (!pkg) return null;
  const estimateSeason: SeasonKey = month === 3
    ? (day >= 16 ? "green" : "peak")
    : month === 12
      ? (day >= 20 ? "peak" : "green")
      : [4, 5, 11].includes(month) ? "green" : "peak";
  const groupBand: GroupSize = climbers <= 1 ? 1 : climbers <= 2 ? 2 : climbers <= 4 ? 4 : 6;
  const price = getPrice(pkg, tier, estimateSeason, groupBand);
  const quoteHref = `/plan-your-safari?type=private&route=${route}&package=${pkg.slug}&tier=${tier}&size=${climbers}&season=${estimateSeason}&month=${month}${month === 3 || month === 12 ? `&day=${day}` : ""}`;

  return (
    <div className="grid gap-6 rounded-3xl border border-sand bg-white p-5 shadow-card lg:grid-cols-[1fr_0.8fr] md:p-7">
      <div className="grid content-start gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-earth">Route<select value={route} onChange={(event) => { const nextRoute = event.target.value as RouteSlug; setRoute(nextRoute); const next = packagesForRoute(nextRoute).find((item) => item.recommended) ?? packagesForRoute(nextRoute)[0]; if (next) setDays(next.days); }} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3">{ROUTE_ORDER.map((item) => <option key={item} value={item}>{ROUTES.find((data) => data.slug === item)?.name}</option>)}</select></label>
        <label className="text-sm font-semibold text-earth">Days<select value={days} onChange={(event) => setDays(Number(event.target.value))} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3">{routePackages.map((item) => <option key={item.slug} value={item.days}>{item.days} days</option>)}</select></label>
        <label className="text-sm font-semibold text-earth">Comfort tier<select value={tier} onChange={(event) => setTier(event.target.value as TierKey)} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3"><option value="midRange">Mid-range</option><option value="luxury">Luxury</option></select></label>
        <label className="text-sm font-semibold text-earth">Climbers<select value={climbers} onChange={(event) => { const next = Number(event.target.value) as GroupSize; setClimbers(next); if (SIZES.includes(next)) setSize(next); }} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3">{[1, 2, 3, 4, 5, 6].map((value) => <option key={value} value={value}>{value === 1 ? "1 climber" : `${value} climbers`}</option>)}</select></label>
        <label className="text-sm font-semibold text-earth sm:col-span-2">Start month<select value={month} onChange={(event) => { const nextMonth = Number(event.target.value); setMonth(nextMonth); const nextSeason: SeasonKey = nextMonth === 3 ? (day >= 16 ? "green" : "peak") : nextMonth === 12 ? (day >= 20 ? "peak" : "green") : [4, 5, 11].includes(nextMonth) ? "green" : "peak"; setSeason(nextSeason); }} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3 sm:max-w-sm">{["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((name, index) => <option key={name} value={index + 1}>{name}</option>)}</select></label>
        {month === 3 || month === 12 ? <label className="text-sm font-semibold text-earth sm:col-span-2">{month === 3 ? "March" : "December"} start date<select value={day} onChange={(event) => { const nextDay = Number(event.target.value); setDay(nextDay); setSeason(month === 3 ? (nextDay >= 16 ? "green" : "peak") : nextDay >= 20 ? "peak" : "green"); }} className="mt-2 min-h-11 w-full rounded-xl border border-sand bg-white px-3 sm:max-w-sm">{Array.from({ length: 31 }, (_, index) => index + 1).map((value) => <option key={value} value={value}>{month === 3 ? "March" : "December"} {value} ({month === 3 ? value <= 15 ? "peak" : "green" : value >= 20 ? "peak" : "green"})</option>)}</select></label> : null}
      </div>
      <div className="flex flex-col justify-center rounded-2xl bg-forest p-5 text-white">
        <p className="text-sm text-cream/80">{pkg.name}, {SEASON_LABELS[estimateSeason].name}</p>
        <p className="mt-2 font-heading text-4xl"><AnimatedPrice value={price} /><span className="block font-body text-sm text-cream/75">per person</span></p>
        <p className="mt-3 text-sm text-cream/85">Estimated total for {climbers}: <AnimatedPrice value={price * climbers} /></p>
        {climbers === 3 || climbers === 5 ? <p title="Priced at the next group-size band; your written quote is exact." className="mt-2 cursor-help text-xs text-gold underline decoration-dotted">Priced at the next group-size band; your written quote is exact.</p> : null}
        <Button href={quoteHref} variant="light" className="mt-5 w-fit">Request this quote</Button>
      </div>
      <Callout className="lg:col-span-2" variant="note">This is an estimate. Your written quote confirms the exact price for your dates.</Callout>
    </div>
  );
}

export default function PrivateClimbsInteractive() {
  return (
    <ControlsProvider>
      <div className="space-y-12">
        <PrivateRouteExplorer />
        <section id="all-packages" className="scroll-mt-32"><AllPackagesTable /></section>
        <section id="estimate" className="scroll-mt-32"><h2 className="mb-6 font-heading text-h2 text-earth">Build your estimate</h2><QuoteEstimate /></section>
      </div>
    </ControlsProvider>
  );
}
