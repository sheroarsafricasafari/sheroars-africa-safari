"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Moon, Tent } from "lucide-react";
import AltitudeProfile from "@/components/kilimanjaro/AltitudeProfile";
import AnimatedPrice from "@/components/kilimanjaro/route/AnimatedPrice";
import DayCard from "@/components/kilimanjaro/route/DayCard";
import Button from "@/components/ui/Button";
import { DEPARTURES, formatDepartureDate, formatRange } from "@/data/kilimanjaro-group";
import { PACKAGES, profileOf, resolveDays, type RouteSlug, type SeasonKey } from "@/data/kilimanjaro-packages";
import { siteConfig } from "@/data/site";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const ROUTES: { slug: RouteSlug; label: string }[] = [
  { slug: "marangu", label: "Marangu 6d" },
  { slug: "rongai", label: "Rongai 7d" },
  { slug: "machame", label: "Machame 7d" },
  { slug: "lemosho", label: "Lemosho 8d" },
  { slug: "northern-circuit", label: "Northern Circuit 9d" },
];
const ROUTE_COLOR: Record<RouteSlug, string> = {
  marangu: "bg-terracotta",
  rongai: "bg-sky-600",
  machame: "bg-forest",
  lemosho: "bg-gold",
  "northern-circuit": "bg-violet-700",
  umbwe: "bg-earth",
};
const ROUTE_NAME: Record<RouteSlug, string> = {
  marangu: "Marangu",
  rongai: "Rongai",
  machame: "Machame",
  lemosho: "Lemosho",
  "northern-circuit": "Northern Circuit",
  umbwe: "Umbwe",
};

function isRoute(value: string | null): value is RouteSlug {
  return ROUTES.some((route) => route.slug === value);
}

function monthCalendar(monthIndex: number) {
  const firstDay = new Date(Date.UTC(2027, monthIndex, 1)).getUTCDay();
  const dayCount = new Date(Date.UTC(2027, monthIndex + 1, 0)).getUTCDate();
  return [...Array<null>(firstDay).fill(null), ...Array.from({ length: dayCount }, (_, index) => index + 1)];
}

function DepartureItinerary({ packageSlug }: { packageSlug: string }) {
  const climb = PACKAGES.find((item) => item.slug === packageSlug);
  if (!climb) return <p role="alert" className="text-sm text-red-800">This itinerary is unavailable. Please contact us for help.</p>;
  const days = resolveDays(climb);
  return (
    <div className="mt-5 grid gap-5 border-t border-sand pt-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="rounded-2xl bg-white p-4">
        <h4 className="font-heading text-xl text-earth">Altitude profile</h4>
        <AltitudeProfile profile={profileOf(climb)} routeName={`${ROUTE_NAME[climb.route]} ${climb.days}-day climb`} compact />
      </div>
      <ol className="space-y-3">
        {days.map((day) => <li key={day.id}><DayCard day={day} tier="midRange" /></li>)}
      </ol>
    </div>
  );
}

function DepartureRow({ departure }: { departure: (typeof DEPARTURES)[number] }) {
  const [open, setOpen] = useState(false);
  const route = ROUTE_NAME[departure.route];
  const reserveHref = `/plan-your-safari?type=group&departure=${encodeURIComponent(departure.id)}&package=${encodeURIComponent(departure.packageSlug)}&adults=1`;
  const weekday = formatDepartureDate(departure.start, { weekday: "short", timeZone: "UTC" });
  const summitDate = formatDepartureDate(departure.summit, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

  return (
    <article className="rounded-2xl border border-sand bg-white p-4 shadow-card sm:p-5">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="flex min-w-0 items-center gap-4">
          <div className="w-16 shrink-0 rounded-xl bg-forest px-2 py-3 text-center text-white">
            <span className="block font-heading text-3xl leading-none">{Number(departure.start.slice(8, 10))}</span>
            <span className="mt-1 block text-xs uppercase">{formatDepartureDate(departure.start, { month: "short", timeZone: "UTC" })}</span>
            <span className="mt-1 block text-[11px] text-white/75">{weekday}</span>
          </div>
          <div className="min-w-0">
            <h4 className="font-heading text-xl text-earth">{route}, {departure.days} days</h4>
            <p className="mt-1 flex flex-wrap items-center gap-1 text-sm text-muted"><Moon aria-hidden="true" size={15} className="text-terracotta" />Summit sunrise {summitDate}, full-moon summit</p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-1 text-earth"><Tent aria-hidden="true" size={13} />{departure.route === "marangu" ? "Huts" : "Camping"}</span>
              <span className="rounded-full bg-sand px-2.5 py-1 text-earth">{departure.season === "peak" ? "Peak season" : "Green season"}</span>
              {departure.status !== "open" ? <span className="rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-900">{departure.status === "full" ? "Full" : "Filling"}</span> : null}
            </div>
          </div>
        </div>
        <div className="grid gap-2 border-t border-sand pt-3 md:min-w-64 md:border-l md:border-t-0 md:pl-4 md:pt-0">
          <p className="font-heading text-3xl text-earth"><AnimatedPrice value={departure.priceUsd} /> <span className="font-body text-xs text-muted">per person</span></p>
          <p className="text-xs text-muted">+ ${departure.singleSupplementUsd.toLocaleString("en-US")} single supplement</p>
          <div className="flex flex-wrap gap-2">
            <Button href={reserveHref} size="sm">Reserve</Button>
            <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-terracotta px-4 text-sm font-semibold text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta">
              {open ? "Hide itinerary" : "Itinerary"} <ArrowRight aria-hidden="true" size={15} />
            </button>
          </div>
        </div>
      </div>
      {open ? <DepartureItinerary packageSlug={departure.packageSlug} /> : null}
    </article>
  );
}

export default function DepartureExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const params = new URLSearchParams(query);
  const [route, setRoute] = useState<RouteSlug | "all">(isRoute(params.get("route")) ? params.get("route") as RouteSlug : "all");
  const requestedMonth = Number(params.get("month"));
  const [month, setMonth] = useState<number | "all">(Number.isInteger(requestedMonth) && requestedMonth >= 0 && requestedMonth <= 11 ? requestedMonth : "all");
  const requestedSeason = params.get("season");
  const [season, setSeason] = useState<SeasonKey | "all">(requestedSeason === "peak" || requestedSeason === "green" ? requestedSeason : "all");
  const [sort, setSort] = useState<"soonest" | "price">(params.get("sort") === "price" ? "price" : "soonest");
  const [view, setView] = useState<"list" | "calendar">(params.get("view") === "calendar" ? "calendar" : "list");
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<string | null>(null);

  const setFilter = (key: string, value: string | number) => {
    const next = new URLSearchParams(query);
    if (value === "all" || (key === "view" && value === "list") || (key === "sort" && value === "soonest")) next.delete(key);
    else next.set(key, String(value));
    router.replace(next.size ? `${pathname}?${next.toString()}#departures` : `${pathname}#departures`, { scroll: false });
  };

  const filtered = useMemo(() => DEPARTURES
    .filter((item) => route === "all" || item.route === route)
    .filter((item) => month === "all" || Number(item.start.slice(5, 7)) === month + 1)
    .filter((item) => season === "all" || item.season === season)
    .sort((a, b) => sort === "price" ? a.priceUsd - b.priceUsd || a.start.localeCompare(b.start) : a.start.localeCompare(b.start)), [route, month, season, sort]);

  const updateRoute = (value: RouteSlug | "all") => { setRoute(value); setFilter("route", value); };
  const updateMonth = (value: number | "all") => { setMonth(value); setFilter("month", value); };
  const updateSeason = (value: SeasonKey | "all") => { setSeason(value); setFilter("season", value); };
  const updateSort = (value: "soonest" | "price") => { setSort(value); setFilter("sort", value); };
  const updateView = (value: "list" | "calendar") => { setView(value); setFilter("view", value); };

  const selectedCalendarDeparture = selectedCalendarDay
    ? filtered.find((item) => item.start === selectedCalendarDay || item.summit === selectedCalendarDay)
    : undefined;

  return (
    <div className="space-y-6">
      <div className="sticky top-[78px] z-20 space-y-4 rounded-2xl border border-sand bg-cream/95 p-4 shadow-sm backdrop-blur md:p-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by route">
          <button type="button" aria-pressed={route === "all"} onClick={() => updateRoute("all")} className={`min-h-11 rounded-full px-4 text-sm font-semibold ${route === "all" ? "bg-earth text-white" : "border border-sand bg-white text-earth"}`}>All routes</button>
          {ROUTES.map((item) => <button key={item.slug} type="button" aria-pressed={route === item.slug} onClick={() => updateRoute(item.slug)} className={`min-h-11 rounded-full px-4 text-sm font-semibold ${route === item.slug ? "bg-earth text-white" : "border border-sand bg-white text-earth"}`}>{item.label}</button>)}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by month">
          <button type="button" aria-pressed={month === "all"} onClick={() => updateMonth("all")} className={`min-h-10 shrink-0 rounded-full px-3 text-xs font-semibold ${month === "all" ? "bg-gold text-earth" : "border border-sand bg-white text-earth"}`}>All months</button>
          {MONTHS.map((item, index) => <button key={item} type="button" aria-pressed={month === index} onClick={() => updateMonth(index)} className={`min-h-10 shrink-0 rounded-full px-3 text-xs font-semibold ${month === index ? "bg-gold text-earth" : "border border-sand bg-white text-earth"}`}>{item.slice(0, 3)}</button>)}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["all", "peak", "green"] as const).map((value) => <button key={value} type="button" aria-pressed={season === value} onClick={() => updateSeason(value)} className={`min-h-10 rounded-full border px-3 text-xs font-semibold ${season === value ? "border-terracotta bg-terracotta text-white" : "border-sand bg-white text-earth"}`}>{value === "all" ? "All seasons" : value === "peak" ? "Peak" : "Green"}</button>)}
            <label className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sand bg-white px-3 text-xs font-semibold text-earth">Sort
              <select aria-label="Sort departures" value={sort} onChange={(event) => updateSort(event.target.value as "soonest" | "price")} className="bg-transparent outline-none">
                <option value="soonest">Soonest</option><option value="price">Lowest price</option>
              </select>
            </label>
          </div>
          <div role="group" aria-label="Departure display" className="flex gap-1 rounded-full bg-sand p-1">
            {(["list", "calendar"] as const).map((value) => <button key={value} type="button" aria-pressed={view === value} onClick={() => updateView(value)} className={`min-h-9 rounded-full px-4 text-xs font-semibold ${view === value ? "bg-white text-earth shadow-sm" : "text-muted"}`}>{value === "list" ? "List" : "Calendar"}</button>)}
          </div>
        </div>
      </div>

      <p className="text-sm text-muted" aria-live="polite">{filtered.length} departure{filtered.length === 1 ? "" : "s"} found</p>
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-sand bg-white p-7 text-center">
          <h3 className="font-heading text-2xl text-earth">No departures match</h3>
          <p className="mt-2 text-muted">Try another month, or ask for custom dates.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button href="/kilimanjaro/private-climbs">Explore private climbs</Button>
            <Button variant="secondary" href={siteConfig.whatsappUrlWithMessage("Hello She Roars, I would like to ask about custom Kilimanjaro group-climb dates.")}>Ask on WhatsApp</Button>
          </div>
        </div>
      ) : view === "list" ? (
        <div className="space-y-8">
          {MONTHS.map((monthName, index) => {
            const rows = filtered.filter((item) => Number(item.start.slice(5, 7)) === index + 1);
            if (!rows.length) return null;
            return <section key={monthName} aria-labelledby={`departure-month-${index}`} className="scroll-mt-64">
              <h3 id={`departure-month-${index}`} className="sticky top-[250px] z-10 rounded-lg bg-forest px-4 py-2 font-heading text-xl text-white">{monthName} 2027</h3>
              <div className="mt-3 space-y-3">{rows.map((item) => <DepartureRow key={item.id} departure={item} />)}</div>
            </section>;
          })}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {MONTHS.map((monthName, monthIndex) => {
            const monthItems = filtered.filter((item) => Number(item.start.slice(5, 7)) === monthIndex + 1);
            const cells = monthCalendar(monthIndex);
            return <section key={monthName} className="rounded-2xl border border-sand bg-white p-4">
              <h3 className="font-heading text-xl text-earth">{monthName} 2027</h3>
              <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] text-muted" aria-hidden="true">{["S", "M", "T", "W", "T", "F", "S"].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}</div>
              <div className="mt-1 grid grid-cols-7 gap-1">
                {cells.map((day, index) => {
                  if (day === null) return <span key={`empty-${index}`} aria-hidden="true" className="aspect-square" />;
                  const iso = `2027-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                  const active = monthItems.find((item) => iso >= item.start && iso <= item.end);
                  const summits = monthItems.filter((item) => item.summit === iso);
                  const starts = monthItems.some((item) => item.start === iso);
                  return <button key={iso} type="button" aria-label={`${MONTHS[monthIndex]} ${day}${active ? `, ${ROUTE_NAME[active.route]} climb` : ""}${summits.length ? ", full moon summit" : ""}`} onClick={() => setSelectedCalendarDay(iso)} className={`relative aspect-square min-w-0 rounded-lg text-xs ${active ? `${ROUTE_COLOR[active.route]} text-white` : "bg-sand/50 text-earth"} ${selectedCalendarDay === iso ? "ring-2 ring-terracotta ring-offset-1" : ""}`}>
                    {day}{starts ? <span className="absolute left-1 top-1 size-1.5 rounded-full bg-white ring-1 ring-earth" /> : null}
                    {summits.length ? <span aria-hidden="true" className="absolute bottom-1 right-1 size-1.5 rounded-full bg-gold" /> : null}
                  </button>;
                })}
              </div>
              {selectedCalendarDeparture && Number(selectedCalendarDeparture.start.slice(5, 7)) === monthIndex + 1 ? (
                <div className="mt-3 rounded-xl border border-gold/50 bg-gold/10 p-3 text-sm">
                  <p className="font-semibold text-earth">{ROUTE_NAME[selectedCalendarDeparture.route]} {selectedCalendarDeparture.days}-day climb</p>
                  <p className="mt-1 text-muted">{formatRange(selectedCalendarDeparture.start, selectedCalendarDeparture.end)} · Summit {formatDepartureDate(selectedCalendarDeparture.summit)}</p>
                  <p className="mt-1 font-semibold text-earth">${selectedCalendarDeparture.priceUsd.toLocaleString("en-US")} per person</p>
                  <Link href={`/plan-your-safari?type=group&departure=${encodeURIComponent(selectedCalendarDeparture.id)}&package=${encodeURIComponent(selectedCalendarDeparture.packageSlug)}`} className="mt-2 inline-flex min-h-10 items-center font-semibold text-terracotta underline">Reserve this date</Link>
                </div>
              ) : null}
              <ul className="sr-only">
                {monthItems.map((item) => <li key={item.id}>{ROUTE_NAME[item.route]} departure {formatRange(item.start, item.end)}, summit {formatDepartureDate(item.summit)}, ${item.priceUsd} per person.</li>)}
              </ul>
            </section>;
          })}
        </div>
      )}
      <p className="text-sm leading-6 text-muted">Select a start or summit date on the calendar to see the departure details. Route colours identify the climb route.</p>
    </div>
  );
}
