import { PACKAGES, type RouteSlug, type SeasonKey } from "@/data/kilimanjaro-packages";

export const GROUP_POLICY = {
  minClimbersToRun: 2, // TODO(CONFIRM): owner to confirm departures are guaranteed from 2 climbers
  maxClimbers: 10, // TODO(CONFIRM)
  typicalGroupSize: "6 to 10", // TODO(CONFIRM)
  depositUsd: 200, // TODO(CONFIRM): per person, check against /terms
  balanceDueDaysBefore: 60, // TODO(CONFIRM)
  coolingOffDays: 14, // TODO(CONFIRM): full refund of deposit if cancelled within this many days of booking
  minAge: 10,
  tier: "midRange" as const,
  guidesPerGroup: "two or more", // TODO(CONFIRM)
  portersPerClimber: 3,
} as const;

export type Departure = {
  id: string;
  packageSlug: string;
  route: RouteSlug;
  days: number;
  arrive: string;
  start: string;
  summit: string;
  end: string;
  depart: string;
  fullMoon: string;
  season: SeasonKey;
  priceUsd: number;
  singleSupplementUsd: number;
  status: "open" | "filling" | "full";
  womenOnly?: boolean;
};

const routeInfo: Record<RouteSlug, { days: number; packageSlug: string; singleSupplementUsd: number; peakUsd: number; greenUsd: number }> = {
  marangu: { days: 6, packageSlug: "marangu-6-day", singleSupplementUsd: 200, peakUsd: 2310, greenUsd: 2310 },
  rongai: { days: 7, packageSlug: "rongai-7-day", singleSupplementUsd: 210, peakUsd: 2760, greenUsd: 2760 },
  machame: { days: 7, packageSlug: "machame-7-day", singleSupplementUsd: 210, peakUsd: 2670, greenUsd: 2460 },
  lemosho: { days: 8, packageSlug: "lemosho-8-day", singleSupplementUsd: 220, peakUsd: 3070, greenUsd: 2820 },
  "northern-circuit": { days: 9, packageSlug: "northern-circuit-9-day", singleSupplementUsd: 240, peakUsd: 3410, greenUsd: 3410 },
  umbwe: { days: 7, packageSlug: "umbwe-7-day", singleSupplementUsd: 210, peakUsd: 2670, greenUsd: 2460 },
};

export const SINGLE_SUPPLEMENT: Record<number, number> = {
  6: 200,
  7: 210,
  8: 220,
  9: 240,
};

export const GROUP_ROUTE_ORDER: RouteSlug[] = ["marangu", "rongai", "machame", "lemosho", "northern-circuit"];

type DepartureSeed = { start: string; route: RouteSlug; season: SeasonKey };

const departureSeeds: DepartureSeed[] = [
  { start: "2027-01-15", route: "northern-circuit", season: "peak" },
  { start: "2027-01-16", route: "lemosho", season: "peak" },
  { start: "2027-01-17", route: "machame", season: "peak" },
  { start: "2027-01-17", route: "rongai", season: "peak" },
  { start: "2027-01-18", route: "marangu", season: "peak" },
  { start: "2027-02-14", route: "northern-circuit", season: "peak" },
  { start: "2027-02-15", route: "lemosho", season: "peak" },
  { start: "2027-02-16", route: "machame", season: "peak" },
  { start: "2027-02-16", route: "rongai", season: "peak" },
  { start: "2027-02-17", route: "marangu", season: "peak" },
  { start: "2027-03-16", route: "lemosho", season: "green" },
  { start: "2027-03-17", route: "machame", season: "green" },
  { start: "2027-04-15", route: "lemosho", season: "green" },
  { start: "2027-04-16", route: "machame", season: "green" },
  { start: "2027-05-14", route: "lemosho", season: "green" },
  { start: "2027-05-15", route: "machame", season: "green" },
  { start: "2027-06-13", route: "lemosho", season: "peak" },
  { start: "2027-06-14", route: "machame", season: "peak" },
  { start: "2027-06-14", route: "rongai", season: "peak" },
  { start: "2027-06-15", route: "marangu", season: "peak" },
  { start: "2027-07-12", route: "lemosho", season: "peak" },
  { start: "2027-07-13", route: "machame", season: "peak" },
  { start: "2027-07-13", route: "rongai", season: "peak" },
  { start: "2027-07-14", route: "marangu", season: "peak" },
  { start: "2027-08-10", route: "northern-circuit", season: "peak" },
  { start: "2027-08-11", route: "lemosho", season: "peak" },
  { start: "2027-08-12", route: "machame", season: "peak" },
  { start: "2027-08-12", route: "rongai", season: "peak" },
  { start: "2027-08-13", route: "marangu", season: "peak" },
  { start: "2027-09-09", route: "northern-circuit", season: "peak" },
  { start: "2027-09-10", route: "lemosho", season: "peak" },
  { start: "2027-09-11", route: "machame", season: "peak" },
  { start: "2027-09-11", route: "rongai", season: "peak" },
  { start: "2027-09-12", route: "marangu", season: "peak" },
  { start: "2027-10-08", route: "northern-circuit", season: "peak" },
  { start: "2027-10-09", route: "lemosho", season: "peak" },
  { start: "2027-10-10", route: "machame", season: "peak" },
  { start: "2027-10-10", route: "rongai", season: "peak" },
  { start: "2027-10-11", route: "marangu", season: "peak" },
  { start: "2027-11-08", route: "lemosho", season: "green" },
  { start: "2027-11-09", route: "machame", season: "green" },
  { start: "2027-12-07", route: "lemosho", season: "green" },
  { start: "2027-12-08", route: "machame", season: "green" },
];

const fullMoonByMonth: Record<number, string> = {
  1: "2027-01-22",
  2: "2027-02-21",
  3: "2027-03-22",
  4: "2027-04-21",
  5: "2027-05-20",
  6: "2027-06-19",
  7: "2027-07-18",
  8: "2027-08-17",
  9: "2027-09-16",
  10: "2027-10-15",
  11: "2027-11-14",
  12: "2027-12-13",
};

function shiftDate(isoDate: string, days: number) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function dateLabel(isoDate: string, options: Intl.DateTimeFormatOptions) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, day)));
}

export function formatRange(start: string, end: string) {
  const startMonth = dateLabel(start, { month: "short" });
  const endMonth = dateLabel(end, { month: "short" });
  const startDay = dateLabel(start, { day: "numeric" });
  const endDay = dateLabel(end, { day: "numeric" });
  const year = dateLabel(start, { year: "numeric" });
  return startMonth === endMonth
    ? `${startMonth} ${startDay} to ${endDay}, ${year}`
    : `${startMonth} ${startDay} to ${endMonth} ${endDay}, ${year}`;
}

export function formatDepartureDate(isoDate: string, options: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "short" }) {
  return dateLabel(isoDate, options);
}

export const DEPARTURES: Departure[] = departureSeeds.map(({ start, route, season }) => {
  const info = routeInfo[route];
  const [year, month, day] = start.split("-").map(Number);
  const fullMoon = fullMoonByMonth[month];
  const summit = shiftDate(start, info.days - 2);
  if (!fullMoon || summit !== fullMoon) throw new Error(`Departure ${route} does not summit on its full-moon date.`);
  if (!PACKAGES.some((pkg) => pkg.slug === info.packageSlug)) throw new Error(`Unknown Kilimanjaro package: ${info.packageSlug}`);

  return {
    id: `${route}-${info.days}-${start}`,
    packageSlug: info.packageSlug,
    route,
    days: info.days,
    arrive: shiftDate(start, -1),
    start,
    summit,
    end: shiftDate(start, info.days - 1),
    depart: shiftDate(start, info.days),
    fullMoon,
    season,
    priceUsd: season === "peak" ? info.peakUsd : info.greenUsd,
    singleSupplementUsd: info.singleSupplementUsd,
    // TODO(REPLACE): replace the placeholder status with confirmed live booking availability.
    status: "open",
  };
});

export function departureById(id: string) {
  return DEPARTURES.find((departure) => departure.id === id);
}

export function departuresForRoute(route: RouteSlug) {
  return DEPARTURES.filter((departure) => departure.route === route);
}

export function departuresByMonth(monthIndex: number) {
  if (!Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 11) return [];
  return DEPARTURES.filter((departure) => Number(departure.start.slice(5, 7)) === monthIndex + 1);
}
