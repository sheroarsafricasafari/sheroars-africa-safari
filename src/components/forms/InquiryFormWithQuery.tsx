"use client";

import { useSearchParams } from "next/navigation";
import { getAllSerengetiPackages } from "@/lib/serengeti-packages";
import { getAllPackageOptions } from "@/data";
import { PACKAGES as kilimanjaroPackages, type RouteSlug } from "@/data/kilimanjaro-packages";
import { comboBySlug, comboPrice } from "@/data/kilimanjaro-combos";
import { departureById, formatDepartureDate } from "@/data/kilimanjaro-group";
import { ZANZIBAR_ACTIVITIES, ZANZIBAR_PACKAGES } from "@/data/zanzibar";
import type { InquiryFormValues } from "@/types/inquiry";
import InquiryForm from "./InquiryForm";

const monthNames = new Set([
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]);
const monthList = [...monthNames];
const packageSlugs = new Set([
  ...getAllPackageOptions().map(({ slug }) => slug),
  ...getAllSerengetiPackages().map(({ slug }) => slug),
  ...kilimanjaroPackages.map(({ slug }) => slug),
  ...ZANZIBAR_PACKAGES.map(({ slug }) => slug),
]);
const routeNames: Record<RouteSlug, string> = {
  machame: "Machame",
  lemosho: "Lemosho",
  marangu: "Marangu",
  rongai: "Rongai",
  "northern-circuit": "Northern Circuit",
  umbwe: "Umbwe",
};
const isRouteSlug = (value: string | null): value is RouteSlug =>
  value === "machame" || value === "lemosho" || value === "marangu" ||
  value === "rongai" || value === "northern-circuit" || value === "umbwe";

export default function InquiryFormWithQuery() {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const params = new URLSearchParams(query);
  const requestedPackage = params.get("package") ?? "";
  const kilimanjaroPackage = kilimanjaroPackages.find(({ slug }) => slug === requestedPackage);
  const isMeruKilimanjaroCombo = params.get("combo") === "meru-kili";
  const requestedCombo = comboBySlug(params.get("combo") ?? "");
  const requestedDeparture = departureById(params.get("departure") ?? "");
  const requestedRoute = params.get("route");
  const requestedDestination = params.get("destination")?.toLowerCase();
  const requestedArea = params.get("area")?.toLowerCase();
  const requestedCombination = (params.get("combine") ?? params.get("with"))?.toLowerCase();
  const zanzibarCoast = requestedArea === "stone-town" ? "Stone Town"
    : requestedArea === "north-coast" ? "Nungwi and Kendwa"
      : requestedArea === "north-east" ? "Matemwe and Kigomani"
      : requestedArea === "east-coast" ? "Paje and Jambiani"
        : requestedArea === "zanzibar" ? "Any coast" : undefined;
  const zanzibarCombineWith = requestedCombination === "safari" ? "Safari"
    : requestedCombination === "kilimanjaro" || requestedCombination === "climb" ? "Kilimanjaro"
      : requestedCombination === "both" ? "Safari and Kilimanjaro" : undefined;
  const route = kilimanjaroPackage?.route ?? (isRouteSlug(requestedRoute) ? requestedRoute : undefined);
  const requestedSeason = params.get("season");
  const season = requestedSeason === "peak" ? "Peak season" : requestedSeason === "green" ? "Green season" : undefined;
  const requestedTier = params.get("tier")?.toLowerCase();
  const tier = requestedTier === "luxury" ? "Luxury" : requestedTier === "midrange" ? "Mid-range" : undefined;
  const requestedGroup = Number(params.get("group") ?? params.get("adults") ?? params.get("size"));
  const group = Number.isInteger(requestedGroup) && requestedGroup >= 1 && requestedGroup <= 30 ? requestedGroup : undefined;
  const pricePartySize = group ?? 2;
  const priceBand = pricePartySize <= 1 ? 1 : pricePartySize <= 2 ? 2 : pricePartySize <= 4 ? 4 : 6;
  const comboPriceUsd = requestedCombo
    ? comboPrice(requestedCombo.slug, requestedTier === "luxury" ? "luxury" : "midRange", requestedSeason === "green" ? "green" : "peak", priceBand)
    : undefined;
  const initialValues: Partial<InquiryFormValues> = (() => {
    const params = new URLSearchParams(query);
    const requestedDeparture = departureById(params.get("departure") ?? "");
    const slug = params.get("package") ?? "";
    const travellers = Number(params.get("adults") ?? params.get("group") ?? params.get("size"));
    const monthValue = params.get("month") ?? requestedDeparture?.start.slice(5, 7) ?? "";
    const numericMonth = Number(monthValue);
    const month = Number.isInteger(numericMonth) && numericMonth >= 1 && numericMonth <= 12
      ? monthList[numericMonth - 1]
      : monthValue;
    const travelersType = params.get("travelersType") ?? "";
    const accommodation = params.get("accommodation") ?? "";
    const type = params.get("type")?.toLowerCase();
    const isMeruKilimanjaroCombo = params.get("combo") === "meru-kili";
    const combo = comboBySlug(params.get("combo") ?? "");
    const departure = departureById(params.get("departure") ?? "");
    const zanzibarPackage = ZANZIBAR_PACKAGES.find(({ slug: packageSlug }) => packageSlug === slug);
    const activitySlugs = [params.get("activity"), ...(params.get("activities") ?? "").split(",")]
      .filter((slug): slug is string => Boolean(slug));
    const selectedActivities = [...new Set(activitySlugs)]
      .map((slug) => ZANZIBAR_ACTIVITIES.find((activity) => activity.slug === slug)?.title)
      .filter((title): title is string => Boolean(title));
    const interest = type === "combo"
      ? (combo?.kind ?? (params.get("kind") === "zanzibar" ? "zanzibar" : "safari")) === "zanzibar" ? "Climb and Zanzibar" : "Climb and Safari"
      : type === "group" || type === "private" || kilimanjaroPackages.some(({ slug: packageSlug }) => packageSlug === slug) || type === "kilimanjaro"
        ? "Kilimanjaro Climb"
        : requestedDestination === "zanzibar" || type === "zanzibar"
          ? "Zanzibar Beach Escape"
        : packageSlugs.has(slug) || type === "safari" ? "Safari" : undefined;
    const selectionMessage = selectedActivities.length
      ? `I am interested in these Zanzibar activities: ${selectedActivities.join(", ")}. Please help me plan them around my dates and coast.`
      : departure
      ? `I am interested in the ${routeNames[departure.route]} 2027 group departure starting ${formatDepartureDate(departure.start, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}.`
      : zanzibarPackage
        ? `I am interested in the ${zanzibarPackage.title}. Please help me confirm the itinerary, accommodation and current price for my dates.`
      : isMeruKilimanjaroCombo
        ? "I am interested in combining a Mount Meru climb with a Kilimanjaro climb. Please advise on a suitable itinerary, rest days and current pricing."
      : combo
        ? `I am interested in the ${combo.name} combination package.`
        : undefined;

    return {
      ...(packageSlugs.has(slug) ? { package: slug } : {}),
      ...(interest ? { interest } : {}),
      ...(Number.isInteger(travellers) && travellers > 0 && travellers <= 30 ? { adults: String(travellers) } : {}),
      ...(monthNames.has(month) ? { month } : {}),
      ...(departure ? { year: departure.start.slice(0, 4) } : {}),
      ...(combo ? { tripLength: combo.totalDays >= 15 ? "15 days or more" : combo.totalDays >= 11 ? "11 to 14 days" : combo.totalDays >= 8 ? "8 to 10 days" : combo.totalDays >= 6 ? "6 to 7 days" : "4 to 5 days" } : {}),
      ...(new Set(["Solo", "Couple", "Friends", "Family", "Group"]).has(travelersType) ? { travelersType } : {}),
      ...(new Set(["Camping", "Mid-range", "Comfortable lodges", "Luxury"]).has(accommodation) ? { accommodation } : {}),
      ...(params.get("tier")?.toLowerCase() === "luxury" ? { accommodation: "Luxury" } : params.get("tier")?.toLowerCase() === "midrange" ? { accommodation: "Mid-range" } : {}),
      ...(Number.isInteger(Number(params.get("group"))) && Number(params.get("group")) >= 1 && Number(params.get("group")) <= 30 ? { adults: params.get("group") ?? undefined } : {}),
      ...(selectionMessage ? { message: selectionMessage } : {}),
    };
  })();

  return (
    <div className="space-y-6">
      {route || kilimanjaroPackage ? (
        <section aria-labelledby="selected-climb-title" className="rounded-3xl border border-gold/50 bg-gold/10 p-5 sm:p-6">
          <p className="text-eyebrow text-terracotta">Your selected climb</p>
          <h2 id="selected-climb-title" className="mt-2 font-heading text-2xl text-earth">{kilimanjaroPackage?.name ?? `${route ? routeNames[route] : "Kilimanjaro"} Route`}</h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {route ? <div><dt className="text-muted">Route</dt><dd className="mt-1 font-semibold text-earth">{routeNames[route]}</dd></div> : null}
            {tier ? <div><dt className="text-muted">Comfort</dt><dd className="mt-1 font-semibold text-earth">{tier}</dd></div> : null}
            {group ? <div><dt className="text-muted">Travellers</dt><dd className="mt-1 font-semibold text-earth">{group} travellers</dd></div> : null}
            {season ? <div><dt className="text-muted">Season</dt><dd className="mt-1 font-semibold text-earth">{season}</dd></div> : null}
          </dl>
        </section>
      ) : null}
      {requestedDeparture ? (
        <section aria-labelledby="selected-departure-title" className="rounded-3xl border border-gold/50 bg-gold/10 p-5 sm:p-6">
          <p className="text-eyebrow text-terracotta">Selected group departure</p>
          <h2 id="selected-departure-title" className="mt-2 font-heading text-2xl text-earth">{routeNames[requestedDeparture.route]} · {requestedDeparture.days} days</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Starts {formatDepartureDate(requestedDeparture.start, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}; summit sunrise on {formatDepartureDate(requestedDeparture.summit, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. ${requestedDeparture.priceUsd.toLocaleString("en-US")} per person before any single supplement.</p>
        </section>
      ) : null}
      {requestedCombo && comboPriceUsd !== undefined ? (
        <section aria-labelledby="selected-combo-title" className="rounded-3xl border border-gold/50 bg-gold/10 p-5 sm:p-6">
          <p className="text-eyebrow text-terracotta">Selected combination</p>
          <h2 id="selected-combo-title" className="mt-2 font-heading text-2xl text-earth">{requestedCombo.name}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{requestedCombo.totalDays} days · {tier ?? "Mid-range"} · ${comboPriceUsd.toLocaleString("en-US")} per person for the {pricePartySize}-traveller price band. The exact itinerary and total are confirmed in your written quote.</p>
        </section>
      ) : null}
      {isMeruKilimanjaroCombo ? (
        <section aria-labelledby="selected-meru-kili-title" className="rounded-3xl border border-gold/50 bg-gold/10 p-5 sm:p-6">
          <p className="text-eyebrow text-terracotta">Selected combination</p>
          <h2 id="selected-meru-kili-title" className="mt-2 font-heading text-2xl text-earth">Mount Meru and Kilimanjaro</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Tell us your preferred dates and Kilimanjaro route. We will confirm a suitable itinerary, recovery time and current price in a written quote.</p>
        </section>
      ) : null}
      <InquiryForm
        key={query}
        variant="plan"
        initialValues={initialValues}
        initialZanzibarPreferences={{ coast: zanzibarCoast, combineWith: zanzibarCombineWith }}
      />
    </div>
  );
}
