"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, MapPin } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import type { DayTripCardData } from "@/data/day-trips";

export default function DayTripTripCards({ trips }: { trips: DayTripCardData[] }) {
  const [selectedSlug, setSelectedSlug] = useState("all");
  const visibleTrips = selectedSlug === "all"
    ? trips
    : selectedSlug === "wildlife"
      ? trips.filter((trip) => trip.kind === "wildlife")
      : selectedSlug === "nature"
        ? trips.filter((trip) => trip.kind === "nature" || trip.kind === "nature-culture")
        : selectedSlug === "culture"
          ? trips.filter((trip) => trip.kind === "culture" || trip.kind === "nature-culture")
          : trips.filter((trip) => trip.slug === selectedSlug);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter day trips">
        <button type="button" aria-pressed={selectedSlug === "all"} onClick={() => setSelectedSlug("all")} className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta ${selectedSlug === "all" ? "border-forest bg-forest text-white" : "border-earth/15 bg-white text-earth"}`}>All trips</button>
        {[
          { slug: "wildlife", label: "Wildlife" },
          { slug: "nature", label: "Nature and water" },
          { slug: "culture", label: "Culture and village" },
        ].map((filter) => (
          <button key={filter.slug} type="button" aria-pressed={selectedSlug === filter.slug} onClick={() => setSelectedSlug(filter.slug)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta ${selectedSlug === filter.slug ? "border-forest bg-forest text-white" : "border-earth/15 bg-white text-earth"}`}>
            {filter.label}
          </button>
        ))}
        {trips.map((trip) => (
          <button key={trip.slug} type="button" aria-pressed={selectedSlug === trip.slug} onClick={() => setSelectedSlug(trip.slug)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta ${selectedSlug === trip.slug ? "border-forest bg-forest text-white" : "border-earth/15 bg-white text-earth"}`}>
            {trip.title}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Showing {visibleTrips.length} day trips.</p>
      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {visibleTrips.map((trip, index) => (
          <article id={`trip-${trip.slug}`} key={trip.slug} className="w-[86vw] max-w-[390px] shrink-0 snap-start overflow-hidden rounded-3xl border border-sand bg-white shadow-card sm:w-auto sm:max-w-none">
            <div className="day-trip-card-media relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-terracotta via-gold to-forest">
              {/* IMAGE BRIEF: Descriptive placeholder subject with SmartImage gradient and grain fallback. */}
              <SmartImage src={trip.image} alt={trip.imageAlt} sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 25vw" fill className="object-cover transition-transform duration-700 motion-reduce:transition-none" />
              <span className="absolute left-4 top-4 rounded-full bg-forest px-3 py-1.5 text-xs font-bold text-gold">Private day trip</span>
            </div>
            <div className="p-5">
              <h3 className="font-heading text-2xl text-earth">{trip.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{trip.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm text-earth">
                {trip.highlights.slice(0, 3).map((highlight) => <li key={highlight} className="flex gap-2"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta" />{highlight}</li>)}
              </ul>
              <div className="mt-5 grid gap-2 border-t border-sand pt-4 text-xs text-muted">
                <p className="flex gap-2"><MapPin aria-hidden="true" className="size-4 shrink-0 text-terracotta" />{trip.driveFromArusha} from Arusha</p>
                <p className="flex gap-2"><Clock3 aria-hidden="true" className="size-4 shrink-0 text-terracotta" />{trip.tripLength}</p>
              </div>
              <p className="mt-4 font-bold text-earth">From US${trip.priceFrom.toLocaleString()} per person sharing</p>
              <div className="mt-5 grid gap-2">
                <Link href={trip.route} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-terracotta px-4 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-earth">
                  See the full day <ArrowRight aria-hidden="true" size={16} />
                </Link>
                <Link href={`/book?package=${encodeURIComponent(trip.packageSlug)}&type=safari`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-earth/20 px-4 text-sm font-semibold text-earth focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">
                  Request this trip
                </Link>
              </div>
              <details open={index === 0 && selectedSlug === "all"} className="group mt-5 border-t border-sand pt-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-earth marker:hidden [&::-webkit-details-marker]:hidden">
                  Hour by hour <span aria-hidden="true" className="text-terracotta transition-transform group-open:rotate-180 motion-reduce:transition-none">⌄</span>
                </summary>
                {trip.itinerary.map((day) => (
                  <div key={day.day} className="mt-3">
                    <h4 className="font-semibold text-earth">{day.title}</h4>
                    <ol className="mt-3 grid gap-3">
                      {day.activities.map((stop) => <li key={`${stop.time}-${stop.text}`} className="border-l-2 border-gold pl-3">
                        <p className="text-xs font-bold text-terracotta">{stop.time}</p>
                        <p className="mt-1 text-xs leading-5 text-muted">{stop.text}</p>
                      </li>)}
                    </ol>
                  </div>
                ))}
              </details>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
