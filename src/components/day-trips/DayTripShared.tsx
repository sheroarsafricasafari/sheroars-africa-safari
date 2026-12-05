import Link from "next/link";
import { CalendarDays, CarFront, Compass, MapPin, Utensils, Users } from "lucide-react";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import Callout from "@/components/inner/Callout";
import InclusionsExclusions from "@/components/inner/InclusionsExclusions";
import QuickFacts from "@/components/inner/QuickFacts";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SplitReveal from "@/components/motion/SplitReveal";
import PackagePriceCalculator from "@/components/tarangire/packages/PackagePriceCalculator";
import { DAY_TRIP_SEASON_BY_MONTH } from "@/data/day-trip-packages";
import { DAY_TRIPS_LAST_REVIEWED } from "@/data/day-trips";
import type { DayTripPackage } from "@/data/day-trips";
import { siteConfig } from "@/data/site";

export type DayTripScene = "hub" | "crater" | "forest" | "meru";

export function DayTripHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  scene,
  breadcrumbs,
  badges = [],
  primary = { label: "Request this trip", href: "#pricing" },
  secondary = { label: "Compare all day trips", href: "/day-trips" },
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  scene: DayTripScene;
  breadcrumbs: { title: string; href: string }[];
  badges?: string[];
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className={`day-trip-hero day-trip-scene-${scene} relative isolate flex min-h-[72svh] items-end overflow-hidden bg-forest text-white`}>
      <div className="day-trip-hero-media absolute inset-0">
        {/* IMAGE BRIEF: Placeholder image with descriptive alt text, SmartImage gradient fallback and CSS grain. */}
        <SmartImage src={image} alt={imageAlt} sizes="100vw" fill priority className="object-cover" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-earth/90 via-earth/35 to-forest/10" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-earth/55 to-transparent" />
      <div className="day-trip-scene-art absolute inset-0" aria-hidden="true">
        <span className="day-trip-scene-sun" />
        <span className="day-trip-scene-layer day-trip-scene-layer-back" />
        <span className="day-trip-scene-layer day-trip-scene-layer-front" />
        <span className="day-trip-scene-detail" />
      </div>
      {scene === "hub" ? (
        <div className="day-trip-sun-stops absolute inset-x-5 top-24 z-10 hidden md:block" aria-label="Choose a park">
          <div className="mx-auto flex max-w-5xl justify-between">
            {[
              { label: "Arusha National Park", href: "#trip-arusha-national-park" },
              { label: "Lake Manyara", href: "#trip-lake-manyara" },
              { label: "Tarangire", href: "#trip-tarangire" },
              { label: "Ngorongoro Crater", href: "#trip-ngorongoro-crater" },
            ].map((stop) => (
              <a key={stop.href} href={stop.href} className="rounded-full border border-white/40 bg-earth/35 px-3 py-2 text-xs font-semibold text-white backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
                {stop.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
      <Container className="relative z-10 w-full pb-14 pt-36 md:pb-20">
        <Breadcrumbs items={breadcrumbs} tone="light" />
        <p className="mt-7 text-eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-5xl font-heading text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"><SplitReveal text={title} /></h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-cream/90">{subtitle}</p>
        {badges.length ? <ul className="mt-6 flex flex-wrap gap-2">{badges.map((badge) => <li key={badge} className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">{badge}</li>)}</ul> : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={primary.href} size="lg">{primary.label}</Button>
          <Button href={secondary.href} variant="outline-light" size="lg">{secondary.label}</Button>
        </div>
      </Container>
    </section>
  );
}

export function DayTripSectionNav({ links }: { links: { label: string; href: string }[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-[var(--navbar-height,78px)] z-30 border-y border-earth/10 bg-cream/95 shadow-sm backdrop-blur">
      <Container className="overflow-x-auto py-2">
        <ul className="flex min-w-max gap-2">
          {links.map((link) => <li key={link.href}><a href={link.href} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-earth hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">{link.label}</a></li>)}
        </ul>
      </Container>
    </nav>
  );
}

export function DayTripHowItWorks() {
  const steps = [
    { title: "Hotel pick-up", Icon: MapPin, text: "Your driver-guide meets you at your Arusha hotel at the agreed time. Moshi or airport pick-up may be possible on request, and the timing and cost need confirmation." },
    { title: "Private 4x4", Icon: CarFront, text: "Travel in a private four-wheel-drive vehicle with a pop-up roof, which opens for viewing once you are parked. A window seat is planned for each guest so everyone can see out." },
    { title: "Driver-guide", Icon: Compass, text: "Your experienced English-speaking driver-guide handles the route and explains what you encounter. Other languages may be possible on request and should be confirmed before travel." },
    { title: "Lunch and water", Icon: Utensils, text: "The package includes the lunch listed in its itinerary, usually a picnic or an arranged restaurant meal. Bottled drinking water is carried on board." },
    { title: "Park entry", Icon: CalendarDays, text: "Your guide arranges the park entry formalities and follows the current park rules. The listed entry fees are included in the package estimate, subject to confirmation." },
    { title: "A flexible pace", Icon: Users, text: "The guide can adapt the pace to your group and take reasonable breaks. Park rules, daylight and road conditions still shape the day's schedule." },
    { title: "Return to Arusha", Icon: MapPin, text: "The day-trip itineraries are planned to return to your Arusha hotel in the afternoon or evening. Actual arrival times depend on the park and road conditions." },
  ];

  return (
    <section className="bg-cream py-16 md:py-20">
      <Container>
        <SectionHeading eyebrow="THE DAY, MADE CLEAR" title="How a private day trip works" subtitle="Here is what to expect from pick-up to the return drive, with practical details confirmed for your dates." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(({ title, Icon, text }) => <article key={title} className="rounded-2xl border border-sand bg-white p-5 shadow-sm">
            <Icon aria-hidden="true" className="size-6 text-terracotta" />
            <h3 className="mt-4 font-heading text-xl text-earth">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          </article>)}
        </div>
        {/* TODO(CONFIRM): verify the preferred safari tipping wording and whether guidance differs by trip. */}
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-muted">Tips are not included. If you would like a practical guide, read our <Link className="font-semibold text-terracotta underline underline-offset-4" href="/travel-guide/tipping-guide">Tanzania safari tipping guide</Link> and decide what feels appropriate for your trip.</p>
      </Container>
    </section>
  );
}

export function DayTripAtGlance({
  item,
  duration,
  difficulty,
  bestTime,
  groupSize = "Private 4x4, up to 6 guests",
  location,
}: {
  item: DayTripPackage;
  duration: string;
  difficulty: string;
  bestTime: string;
  groupSize?: string;
  location: string;
}) {
  return (
    <Container className="relative z-20 -mt-7">
      <QuickFacts duration={duration} difficulty={difficulty} bestTime={bestTime} groupSize={groupSize} location={location} priceFrom={item.pricing.priceFrom} packageSlug={item.slug} className="mx-auto max-w-5xl lg:sticky lg:top-32" />
    </Container>
  );
}

export function DayTripPriceSection({
  item,
  title,
  eyebrow = "CLEAR PRICING",
  explanation,
}: {
  item: DayTripPackage;
  title: string;
  eyebrow?: string;
  explanation: string;
}) {
  return (
    <section id="pricing" className="scroll-mt-32 bg-sand py-16 md:py-20">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={explanation} />
        <Callout variant="note" title={`From US$${item.pricing.priceFrom.toLocaleString()} per person sharing`}>
          This is a modelled estimate, not a supplier-confirmed rate. The final amount is confirmed in your written quote, and park fees can change.
        </Callout>
        <div className="mt-7">
          <PackagePriceCalculator
            item={{ slug: item.slug, name: item.name, pricing: item.pricing }}
            seasonByMonth={DAY_TRIP_SEASON_BY_MONTH}
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">{item.pricing.note}</p>
      </Container>
    </section>
  );
}

export function DayTripIncludes({ item }: { item: DayTripPackage }) {
  return (
    <InclusionsExclusions
      included={item.inclusions}
      excluded={item.exclusions}
      footnote="The written proposal confirms the final inclusions, fees, meal plan and optional activities for your travel dates."
    />
  );
}

export function DayTripReviewed() {
  return <p className="mt-8 text-center text-xs text-muted">Page information reviewed {DAY_TRIPS_LAST_REVIEWED}.</p>;
}

export function DayTripMobileBar({ item }: { item: DayTripPackage }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-earth/15 bg-cream/95 px-4 py-3 shadow-[0_-8px_24px_rgba(42,31,23,0.12)] backdrop-blur md:hidden">
      <p className="text-sm font-bold text-earth">From US${item.pricing.priceFrom.toLocaleString()}<span className="block text-xs font-normal text-muted">per person sharing</span></p>
      <Link href={`/book?package=${encodeURIComponent(item.slug)}&type=safari`} className="inline-flex min-h-11 items-center justify-center rounded-full bg-terracotta px-4 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-earth">Request this trip</Link>
    </div>
  );
}

export function DayTripTrustCta({
  title,
  description,
  image,
  href,
}: {
  title: string;
  description: string;
  image: { src: string; alt: string };
  href: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest py-16 text-cream md:py-20">
      {/* IMAGE BRIEF: Placeholder backdrop with descriptive alt text and SmartImage's gradient fallback. */}
      <SmartImage src={image.src} alt={image.alt} sizes="100vw" fill className="object-cover opacity-25" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-earth/90 via-forest/80 to-earth/75" />
      <Container className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-eyebrow text-gold">PLAN YOUR DAY</p>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-cream/85">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={href} variant="light" size="lg">Request this trip</Button>
          <Button href={siteConfig.whatsappUrlWithMessage(siteConfig.defaultWhatsappMessage)} variant="outline-light" size="lg">Ask on WhatsApp</Button>
        </div>
      </Container>
    </section>
  );
}
