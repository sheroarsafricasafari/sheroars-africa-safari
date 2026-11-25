import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { departuresForRoute, formatDepartureDate } from "@/data/kilimanjaro-group";
import type { RouteSlug } from "@/data/kilimanjaro-packages";

export default function RouteOptionsSection({ route, routeName }: { route: RouteSlug; routeName: string }) {
  const departure = departuresForRoute(route)[0];
  return (
    <Section id="group-options" background="cream">
      <Container>
        <SectionHeading eyebrow="MORE WAYS TO PLAN" title="Fixed group dates or a private climb" subtitle="Choose a scheduled group departure when dates suit, or ask us to plan a private climb for your party." />
        {departure ? (
          <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">2027 {routeName} group departure</p>
            <p className="mt-2 font-heading text-2xl text-earth">Starts {formatDepartureDate(departure.start, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</p>
            <p className="mt-2 text-sm leading-6 text-muted">Summit sunrise is timed for the full moon. Fixed mid-range price: ${departure.priceUsd.toLocaleString("en-US")} per person, before any single supplement.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={`/plan-your-safari?type=group&departure=${encodeURIComponent(departure.id)}&package=${encodeURIComponent(departure.packageSlug)}&adults=1`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-terracotta px-5 text-sm font-semibold text-white">Ask about this date <ArrowRight aria-hidden="true" size={16} /></Link>
              <Link href="/kilimanjaro/group-departures" className="inline-flex min-h-11 items-center rounded-full border border-terracotta px-5 text-sm font-semibold text-terracotta">Compare all group dates</Link>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
            <p className="font-heading text-2xl text-earth">No fixed 2027 group date is listed for this route.</p>
            <p className="mt-2 text-sm leading-6 text-muted">Ask us to check a private climb on your preferred dates.</p>
            <Link href={`/kilimanjaro/private-climbs?route=${route}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline">Explore private {routeName} packages <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        )}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            { title: "Climb and safari", href: "/kilimanjaro/climb-and-safari", description: "See three climb-and-wildlife itineraries with combined prices." },
            { title: "Climb and Zanzibar", href: "/kilimanjaro/climb-and-zanzibar", description: "Compare three mountain-and-island combinations." },
          ].map((item) => <Link key={item.href} href={item.href} className="rounded-2xl border border-sand bg-sand/50 p-5 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"><h3 className="font-heading text-xl text-earth">{item.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{item.description}</p></Link>)}
        </div>
      </Container>
    </Section>
  );
}
