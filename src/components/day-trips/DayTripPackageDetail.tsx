import Link from "next/link";
import Callout from "@/components/inner/Callout";
import FaqAccordion from "@/components/inner/FaqAccordion";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import DayClock from "@/components/day-trips/DayClock";
import {
  DayTripAtGlance,
  DayTripHero,
  DayTripHowItWorks,
  DayTripIncludes,
  DayTripMobileBar,
  DayTripPriceSection,
  DayTripReviewed,
  DayTripSectionNav,
  DayTripTrustCta,
} from "@/components/day-trips/DayTripShared";
import { getDayTripItinerary } from "@/data/day-trips";
import { DAY_TRIP_PACKAGES } from "@/data/day-trip-packages";
import type { TarangirePackage } from "@/types/tarangire-package";

export default function DayTripPackageDetail({ item }: { item: TarangirePackage }) {
  const isOvernight = item.days > 1;
  const scene = item.slug === "arusha-national-park-day-trip" ? "meru"
    : item.slug === "manyara-and-ngorongoro-2-day-safari" ? "forest"
      : "crater";
  const itinerary = getDayTripItinerary(item);
  const clockStops = (item.itinerary[0]?.activities ?? []).slice(0, 4).map((stop) => ({
    time: stop.time,
    title: stop.text.split(".")[0] ?? stop.time,
    description: stop.text,
  }));
  const related = item.related.flatMap((slug) => {
    const packageItem = DAY_TRIP_PACKAGES.find((candidate) => candidate.slug === slug);
    return packageItem ? [{ slug, title: packageItem.name, href: `/safaris/packages/${slug}` }] : [];
  });
  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Day Trips", href: "/day-trips" },
    { title: item.name, href: `/safaris/packages/${item.slug}` },
  ];

  return (
    <main className="pb-20 md:pb-0">
      <DayTripHero
        eyebrow={isOvernight ? "TWO-DAY SAFARI" : "PRIVATE DAY SAFARI"}
        title={item.name}
        subtitle={item.hook}
        image={item.heroImage}
        imageAlt={item.heroAlt}
        scene={scene}
        breadcrumbs={breadcrumbs}
        badges={[item.duration, item.pace, "Private 4x4"]}
        primary={{ label: "See estimated prices", href: "#pricing" }}
        secondary={{ label: "Browse all day trips", href: "/day-trips" }}
      />
      <DayTripSectionNav links={[
        { label: "Overview", href: "#overview" },
        { label: "Itinerary", href: "#itinerary" },
        { label: "Pricing", href: "#pricing" },
        { label: "Included", href: "#included" },
        { label: "FAQs", href: "#faqs" },
      ]} />
      <DayTripAtGlance
        item={item}
        duration={item.duration}
        difficulty={item.pace}
        bestTime={item.bestMonths}
        location={item.parks.join(", ")}
      />

      <section id="overview" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-eyebrow text-terracotta">YOUR JOURNEY</p>
            <h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">A private route, shaped around the day</h2>
            <p className="mt-5 leading-7 text-muted">{item.hook}</p>
            <ul className="mt-6 grid gap-3">
              {item.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-sm leading-6 text-earth"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-gold" />{highlight}</li>)}
            </ul>
            <Callout variant="note" title="Wildlife is not guaranteed" className="mt-7">Your guide will look for wildlife while following park rules. Animals move freely, and every day on safari is different.</Callout>
          </div>
          <div className="day-trip-card-media relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-terracotta via-gold to-forest shadow-card">
            {/* IMAGE BRIEF: Placeholder package image with descriptive alt text and SmartImage gradient and grain fallback. */}
            <SmartImage src={item.cardImage} alt={item.cardAlt} sizes="(max-width: 1024px) 100vw, 45vw" fill className="object-cover" />
          </div>
        </Container>
      </section>

      <DayTripHowItWorks />

      <section id="itinerary" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="HOUR BY HOUR" title="What the day looks like" subtitle="Times are indicative. Your guide confirms the sequence and adjusts it to park conditions and your travel date." />
          <div className="mx-auto mb-8 max-w-5xl">
            <DayClock stops={clockStops} label="Day clock" />
          </div>
          <ItineraryTimeline days={itinerary} />
        </Container>
      </section>

      <DayTripPriceSection
        item={item}
        title="What does this safari cost?"
        explanation="The estimates are shown per person sharing. The amount per person changes with group size, accommodation tier and travel season."
      />

      <section id="included" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="CLEAR DETAILS" title="What is included and what is not" subtitle="The package data below is the starting point. Your written quote confirms each item for your dates." />
          <DayTripIncludes item={item} />
          <Callout variant="tip" title="Travelling with children?" className="mt-6">Tell us their ages and we will adjust your quote. Child park fees differ from adult fees, and we do not publish child rates here.</Callout>
          <p className="mt-5 text-sm leading-6 text-muted">{item.seasonsNote}</p>
        </Container>
      </section>

      {related.length ? (
        <section className="bg-sand py-12 md:py-16">
          <Container>
            <h2 className="font-heading text-3xl text-earth">Pair it with another day</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((packageItem) => <Link key={packageItem.slug} href={packageItem.href} className="rounded-2xl border border-sand bg-white p-5 font-semibold text-earth hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">
                {packageItem.title}<span className="mt-2 block text-sm font-normal text-muted">Compare the itinerary, inclusions and estimate.</span>
              </Link>)}
            </div>
          </Container>
        </section>
      ) : null}

      <section id="faqs" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-eyebrow text-terracotta">GOOD TO KNOW</p><h2 className="mt-3 font-heading text-3xl text-earth">Questions before you go</h2><p className="mt-4 leading-7 text-muted">We confirm the route, fees, timing and availability in a written quote.</p></div>
          <FaqAccordion items={item.faqs} jsonLd />
        </Container>
      </section>

      <DayTripReviewed />
      <DayTripTrustCta
        title={isOvernight ? "Plan two days among Manyara and Ngorongoro" : "Tell us your date and we will plan the day"}
        description="Share your travel date, group size and preferred pace. We will check the current fees and confirm the details before you decide."
        image={{ src: item.heroImage, alt: item.heroAlt }}
        href={`/book?package=${encodeURIComponent(item.slug)}&type=safari`}
      />
      <DayTripMobileBar item={item} />
    </main>
  );
}
