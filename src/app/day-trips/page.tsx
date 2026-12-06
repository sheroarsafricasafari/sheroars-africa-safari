import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Mountain, Sun } from "lucide-react";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import Callout from "@/components/inner/Callout";
import ComparisonTable from "@/components/inner/ComparisonTable";
import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { FactStrip, SeasonCards, SeasonGrid } from "@/components/destinations/Editorial";
import DayClock from "@/components/day-trips/DayClock";
import DayTripChooser from "@/components/day-trips/DayTripChooser";
import DayTripTripCards from "@/components/day-trips/DayTripTripCards";
import {
  DayTripHowItWorks,
  DayTripReviewed,
  DayTripSectionNav,
  DayTripTrustCta,
} from "@/components/day-trips/DayTripShared";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import { dayTripFaqs } from "@/data/faqs";
import { DAY_TRIPS, DAY_TRIP_SEASONS, getDayTripCards, getDayTripPackage } from "@/data/day-trips";
import { getPackagePrice } from "@/data/tarangire-packages";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const SEO_KEYWORDS = [
  "day trips from Arusha",
  "safari day trips Tanzania",
  "one day safari Arusha",
  "Arusha day tours",
  "Tanzania day safari prices",
  "private day safari Arusha",
] as const;

const groupSizes = [1, 2, 4, 6] as const;
const publishedTrips = DAY_TRIPS.filter((trip) => trip.published);

function requireDayTripPackage(slug: string) {
  const item = getDayTripPackage(slug);
  if (!item) throw new Error(`Missing package data for ${slug}.`);
  return item;
}

const lowestPublishedPrice = Math.min(...publishedTrips.map((trip) => requireDayTripPackage(trip.priceFromRef).pricing.priceFrom));
const tripNames = publishedTrips.map((trip) => trip.shortTitle).join(", ");
const description = `Compare ${publishedTrips.length} safari day trips from Arusha: ${tripNames}. Hour-by-hour itineraries, private 4x4 and prices from US$${lowestPublishedPrice}.`;

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Day Trips from Arusha: Safari Day Tours with Prices and Itineraries",
    description,
    path: "/day-trips",
    image: "/images/safaris/hub/serengeti.jpeg",
    keywords: [...SEO_KEYWORDS],
  }),
  robots: { index: true, follow: true },
};

const comparisonRows = [
  { label: "Distance from Arusha", values: publishedTrips.map((trip) => trip.comparison.distance) },
  { label: "Drive time", values: publishedTrips.map((trip) => trip.comparison.driveTime) },
  { label: "Length of day", values: publishedTrips.map((trip) => trip.tripLength) },
  { label: "Highlights", values: publishedTrips.map((trip) => trip.comparison.wildlife) },
  { label: "Special activity", values: publishedTrips.map((trip) => trip.comparison.activity) },
  { label: "Crowds", values: publishedTrips.map((trip) => trip.comparison.crowds) },
  { label: "How tiring", values: publishedTrips.map((trip) => `${trip.comparison.tiring}: ${trip.difficulty === "High" ? "expect an early start and a long day." : trip.difficulty === "Medium" ? "includes a guided walk as well as a drive." : "a shorter drive with a gentle pace."}`) },
  { label: "Best for", values: publishedTrips.map((trip) => trip.bestFor.join(", ")) },
  {
    label: "From price per person",
    values: publishedTrips.map((trip) => {
      const item = requireDayTripPackage(trip.priceFromRef);
      return `US$${item.pricing.priceFrom.toLocaleString()} sharing`;
    }),
  },
  {
    label: "Explore",
    values: publishedTrips.map((trip) => <Link key={trip.slug} href={trip.route} className="font-semibold text-terracotta underline underline-offset-4">See {trip.shortTitle}</Link>),
  },
];

const hubSeasons = {
  caption: DAY_TRIP_SEASONS.caption,
  rows: DAY_TRIP_SEASONS.rows.map((row) => ({ label: row.label, months: [...row.months] })),
  cards: DAY_TRIP_SEASONS.cards.map((card) => ({ ...card })),
};

const dayClockStops = [
  { time: "05:30", title: "Early pick-up", description: "Start in the cool morning light. Each park has a different drive, so the confirmed pick-up time depends on your chosen trip." },
  { time: "09:00", title: "First park stop", description: "Your guide completes entry formalities and explains the route before the first game drive or walk." },
  { time: "13:00", title: "A quiet lunch", description: "Pause for the lunch included in your package, usually at a designated picnic site." },
  { time: "17:00", title: "The road home", description: "Return timing varies by park. Many day trips arrive in Arusha in the late afternoon or evening." },
];

export default function DayTripsPage() {
  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Day Trips", href: "/day-trips" },
  ];
  const cards = getDayTripCards();

  return (
    <main>
      <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Safari day trips from Arusha",
          itemListElement: publishedTrips.map((trip, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: trip.title,
            url: new URL(trip.route, siteConfig.url).toString(),
            description: trip.cardSummary,
          })),
        }} />
      <section className="day-trip-hero day-trip-scene-hub relative isolate flex min-h-[76svh] items-end overflow-hidden bg-forest text-white">
        <div className="day-trip-hero-media absolute inset-0">
          {/* IMAGE BRIEF: Placeholder savannah dawn with descriptive alt text, gradient fallback and CSS grain. */}
          <SmartImage src="/images/safaris/hub/serengeti.jpeg" alt="Warm dawn light over a Tanzania savannah" sizes="100vw" fill priority className="object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-earth/90 via-earth/35 to-forest/10" />
        <div className="day-trip-scene-art absolute inset-0" aria-hidden="true">
          <span className="day-trip-scene-sun" />
          <span className="day-trip-scene-layer day-trip-scene-layer-back" />
          <span className="day-trip-scene-layer day-trip-scene-layer-front" />
          <span className="day-trip-scene-detail" />
        </div>
        <div className="day-trip-sun-stops absolute inset-x-5 top-28 z-10 hidden md:block" aria-label="Jump to a day trip">
          <div className="mx-auto flex max-w-5xl justify-between">
            {publishedTrips.map((trip) => (
              <a key={trip.slug} href={`#trip-${trip.slug}`} className="rounded-full border border-white/40 bg-earth/35 px-3 py-2 text-xs font-semibold text-white backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
                {trip.shortTitle}
              </a>
            ))}
          </div>
        </div>
        <Container className="relative z-10 w-full pb-14 pt-36 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <p className="mt-7 text-eyebrow text-gold">A DAY IN THE WILD</p>
          <h1 className="mt-3 max-w-5xl font-heading text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">Safari day trips from Arusha: one day, one park, one unforgettable memory</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-cream/90">You do not need a week to experience Tanzania&apos;s wild landscapes. Each day trip is planned privately, explained hour by hour and priced openly so you can choose with confidence.</p>
          <ul className="mt-6 flex flex-wrap gap-2">{["Private 4x4", "Prices shown", "Hotel pick-up", "Women-led"].map((item) => <li key={item} className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">{item}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#choose" className="inline-flex min-h-12 items-center rounded-full bg-gold px-6 font-bold text-earth focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Choose your day trip</Link>
            <Link href="#compare" className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">Compare all {publishedTrips.length} trips</Link>
          </div>
        </Container>
      </section>

      <DayTripSectionNav links={[
        { label: "Choose", href: "#choose" },
        { label: "Compare", href: "#compare" },
        { label: "Trip cards", href: "#trips" },
        { label: "How it works", href: "#how-it-works" },
        { label: "Pricing", href: "#pricing-explained" },
        { label: "Best time", href: "#best-time" },
        { label: "FAQs", href: "#faqs" },
      ]} />

      <section className="bg-cream py-12 md:py-16">
        <Container>
          <h2 className="sr-only">Day trips at a glance</h2>
          <FactStrip
            items={[
              { value: `${publishedTrips.length} day trips`, label: "within reach of Arusha" },
              { value: "Private 4x4", label: "with a pop-up roof and window seats" },
              { value: "Included", label: "park fees and lunch, as listed per package" },
              { value: "Return", label: "to your Arusha hotel the same day" },
              { value: `From US$${lowestPublishedPrice.toLocaleString()}`, label: "per person sharing, with group prices shown" },
            ]}
            footnote="Park fees, timing and road conditions can change. Your written quote confirms the details for your travel dates."
            showVerificationMark={false}
          />
        </Container>
      </section>

      <section id="choose" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="START WITH WHAT MATTERS TO YOU" title="Which day trip is right for me?" subtitle="The right choice depends on your time, interests, energy and group. Use these four quick questions for a practical starting point." />
          <DayTripChooser trips={publishedTrips} />
        </Container>
      </section>

      <section id="compare" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow={`${publishedTrips.length} TRIPS, DIFFERENT DAYS`} title={`The ${publishedTrips.length} trips side by side`} subtitle="Compare drive time, the kind of day and the modelled from price before opening each itinerary." />
          <ComparisonTable columns={publishedTrips.map((trip) => trip.shortTitle)} rows={comparisonRows} caption="Compare day trips from Arusha by distance, drive time, wildlife, activity, pace and starting price." />
          <Callout variant="tip" className="mt-6">A day trip is a taste. If you can, add a night: it turns a long day into a more relaxed safari.</Callout>
        </Container>
      </section>

      <section id="trips" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PICK YOUR PARK" title={`${publishedTrips.length} ways to spend a day in the wild`} subtitle="Every card has the practical details and the itinerary from the package record. Open the hour-by-hour list to see how the day is arranged." />
          <DayTripTripCards trips={cards} />
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-eyebrow text-terracotta">A REALISTIC DAY</p>
            <h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">What a day trip is really like</h2>
            <p className="mt-5 leading-7 text-muted">A safari day begins before the sun is high. Your guide meets you at the agreed pick-up point, and the first part of the trip is usually a road journey. The morning can feel cool, especially if you are heading toward the crater rim, so a light layer is useful even in a warm month.</p>
            <p className="mt-4 leading-7 text-muted">At the park, your guide takes care of entry arrangements and explains the rules. A pop-up roof is a vehicle roof that opens while the vehicle is stationary, giving you a clearer view from your seat. You stay inside the vehicle where park rules require it, and your guide helps identify tracks, birds and animal behaviour rather than simply driving past.</p>
            <p className="mt-4 leading-7 text-muted">The first sightings can be exciting, but the pace is not a series of guaranteed encounters. Wildlife moves freely, and some moments are quiet. A picnic lunch gives everyone time to stretch, drink water and rest before the afternoon drive or walk. At designated sites, keep food covered and follow your guide&apos;s directions around animals.</p>
            <p className="mt-4 leading-7 text-muted">Later in the day, the light changes and the road back can feel quieter. The route and arrival time depend on the park, traffic and conditions. Ngorongoro and Tarangire involve particularly long drives from Arusha, while Lake Manyara and Arusha National Park are closer. A good night&apos;s sleep beforehand helps, and adding an overnight can make the longer routes less tiring.</p>
            <p className="mt-4 leading-7 text-muted">The experience is designed to be private and welcoming to everyone. Tell us if you need regular breaks, have a mobility consideration or are travelling with young children. We can discuss the most suitable itinerary and confirm what is possible before you book.</p>
          </div>
          <div>
            <DayClock stops={dayClockStops} label="A typical day clock" />
            <p className="mt-3 text-xs leading-5 text-muted">This clock shows a general rhythm only. Departure, park time and return differ between the {publishedTrips.length} trips.</p>
          </div>
        </Container>
      </section>

      <div id="how-it-works" className="scroll-mt-32">
        <DayTripHowItWorks />
      </div>

      <section id="pricing-explained" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PRICING, EXPLAINED" title="What does a day trip price cover?" subtitle="The package pages show the current modelled estimate per person sharing. Final fees and availability are confirmed in a written quote." />
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-sand bg-white p-6">
              <h3 className="font-heading text-2xl text-earth">What is included</h3>
              <p className="mt-3 leading-7 text-muted">The listed estimates include a private 4x4 and driver-guide, the park or conservation entry fees named in the itinerary, lunch, bottled water and Arusha hotel pick-up. Arusha National Park also includes the ranger and walking fee for the walking safari.</p>
            </article>
            <article className="rounded-2xl border border-sand bg-white p-6">
              <h3 className="font-heading text-2xl text-earth">What is not included</h3>
              <p className="mt-3 leading-7 text-muted">Tips, drinks other than water, personal items and optional extras are not included unless the package says otherwise. Canoeing at Momella Lakes is an optional activity that depends on conditions and must be requested separately.</p>
            </article>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <Callout variant="note" title="Why does the per-person price fall?">The vehicle and guide are shared across the group. With more travellers sharing the same trip, the cost per person is usually lower.</Callout>
            <Callout variant="note" title="Why does a solo traveller pay more?">The vehicle and guide still need to be arranged for one person. This means the fixed parts of the trip are divided among fewer travellers.</Callout>
            <Callout variant="warning" title="Are these final supplier rates?">No. These are modelled estimates, not supplier-confirmed prices. Park fees are set by authorities and can change, so the written quote confirms the current amount.</Callout>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-earth/10 bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">Day trip estimates per person sharing by group size</caption>
              <thead className="bg-forest text-cream">
                <tr>
                  <th scope="col" className="px-4 py-3">Trip</th>
                  {groupSizes.map((size) => (
                    <th key={size} scope="col" className="px-4 py-3">
                      {size === 1 ? "Solo" : `${size} travellers`}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {publishedTrips.map((trip) => {
                  const item = requireDayTripPackage(trip.priceFromRef);
                  return <tr key={trip.slug} className="border-t border-sand">
                    <th scope="row" className="px-4 py-3 font-semibold text-earth"><Link href={trip.route} className="underline decoration-gold underline-offset-4">{trip.shortTitle}</Link></th>
                    {groupSizes.map((size) => <td key={size} className="px-4 py-3 text-muted">US${getPackagePrice(item, "comfort", "low", size).toLocaleString()}</td>)}
                  </tr>;
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">The two-day Manyara and Ngorongoro estimate in this comparison uses the Comfort tier in low season. The package page calculator lets you compare Comfort and Luxury, all three seasons and group sizes.</p>
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="ONE DAY OR TWO?" title="Day trip or overnight?" subtitle="Both can work. Choose the overnight when the longer road journey would take too much of your time or energy." />
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-sand bg-white p-6 sm:p-8">
              <h3 className="font-heading text-2xl text-earth">When one day makes sense</h3>
              <p className="mt-3 leading-7 text-muted">Lake Manyara and Arusha National Park work well as day trips for guests staying in Arusha. Tarangire is also an excellent full-day option if you are comfortable with an early start and a longer return drive.</p>
              <p className="mt-3 leading-7 text-muted">For Tarangire in the dry season, an overnight nearby can give you more time in the area and a calmer pace. The day trip remains a practical choice when you have one available day.</p>
              <Link href="/safaris/packages/tarangire-day-safari" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline underline-offset-4">See the Tarangire day safari <ArrowRight aria-hidden="true" size={16} /></Link>
            </article>
            <article className="rounded-3xl border border-gold/50 bg-forest p-6 text-cream shadow-card sm:p-8">
              <h3 className="font-heading text-2xl text-white">When two days is better</h3>
              <p className="mt-3 leading-7 text-cream/80">Ngorongoro is the trip we most often suggest turning into two days. The overnight breaks up the drive, makes an early crater start more realistic and adds Lake Manyara to the itinerary.</p>
              <Link href="/safaris/packages/manyara-and-ngorongoro-2-day-safari" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-gold underline underline-offset-4">Compare the Manyara and Ngorongoro two-day safari <ArrowRight aria-hidden="true" size={16} /></Link>
            </article>
          </div>
          <p className="mt-5 text-sm leading-6 text-muted">If you have more time, explore our <Link href="/safaris/packages" className="font-semibold text-terracotta underline">multi-day safari packages</Link> and ask us to tailor the pace.</p>
        </Container>
      </section>

      <section id="best-time" className="scroll-mt-32 bg-forest py-16 text-cream md:py-20">
        <Container>
          <SectionHeading eyebrow="SEASONS IN NORTHERN TANZANIA" title="When is the best time for day trips?" subtitle="Dry months can bring clear views and easier wildlife viewing. Green months bring lush scenery, seasonal birdlife and some muddy tracks." tone="light" />
          <SeasonGrid data={hubSeasons} dark />
          <SeasonCards items={hubSeasons.cards} />
          <p className="mt-5 text-sm leading-6 text-cream/75">June to October and January to February are generally drier and can be good for wildlife and views. March to May and November are greener, with fewer vehicles in some areas and rewarding birding, but rain can affect tracks. December may bring short showers. Each park is different, so ask us about the conditions expected for your dates.</p>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="BUILD A LONGER JOURNEY" title="Add a day trip to something bigger" subtitle="A day in the park can fit naturally before or after a climb, safari or beach stay." />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "After your Kilimanjaro climb", description: "Choose Arusha National Park or Lake Manyara for a wildlife day after your climb, and tell us how much rest you need.", href: "/kilimanjaro/climb-and-safari", Icon: Mountain },
              { title: "Before your Zanzibar beach days", description: "Start with a mainland safari, then continue to the coast for slower beach days.", href: "/zanzibar/safari-and-beach", Icon: Sun },
              { title: "Turn it into a safari", description: "Compare multi-day routes or ask for a custom plan that gives each park more time.", href: "/safaris/packages", Icon: Compass },
            ].map(({ title, description, href, Icon }) => <article key={title} className="rounded-2xl border border-sand bg-white p-6 shadow-sm">
              <Icon aria-hidden="true" className="size-6 text-terracotta" />
              <h3 className="mt-4 font-heading text-xl text-earth">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              <Link href={href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline underline-offset-4">{title}<ArrowRight aria-hidden="true" size={16} /></Link>
            </article>)}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href="/safaris/ngorongoro" className="font-semibold text-terracotta underline">Explore Ngorongoro</Link>
            <Link href="/safaris/lake-manyara" className="font-semibold text-terracotta underline">Explore Lake Manyara</Link>
            <Link href="/safaris/tarangire" className="font-semibold text-terracotta underline">Explore Tarangire</Link>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-12 md:py-16">
        <Container className="grid gap-5 lg:grid-cols-2">
          <Callout variant="tip" title="What to bring">
            <ul className="mt-2 grid gap-1">
              {["A hat and sunscreen", "Neutral-coloured clothing", "A light jacket for cool mornings and the crater rim", "Binoculars if you have them", "A camera and comfortable shoes", "Small cash for tips", "Insect repellent"].map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </Callout>
          <Callout variant="warning" title="What to leave behind">
            <p>Neutral colours and insect repellent are practical choices for a day outdoors. Leave drones behind unless the relevant park and aviation authorities have confirmed written permission.</p>
          </Callout>
        </Container>
      </section>

      <section className="bg-sand py-12 md:py-16">
        <Container className="grid gap-5 lg:grid-cols-2">
          <Callout variant="safety" title="Entry basics">
            <p>Entry and insurance requirements depend on your nationality, travel dates and current rules. Confirm what applies with the relevant official authority before travel. Review your personal travel-insurance cover separately, including any safari activities and medical needs.</p>
          </Callout>
          <Callout variant="note" title="Passport and visa">
            <p>Check that your passport and visa arrangements suit your nationality and travel dates before departure. See our <Link href="/travel-guide/visas-and-entry" className="font-semibold underline underline-offset-4">Tanzania visas and entry guide</Link> and confirm current requirements with the official authority.</p>
          </Callout>
        </Container>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-eyebrow text-terracotta">GOOD TO KNOW</p><h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">Day trip questions, answered</h2><p className="mt-4 leading-7 text-muted">Compare the details and ask us to confirm the route, timing and current fees for your dates.</p></div>
          <FaqAccordion items={[...dayTripFaqs.dayTripsHub]} jsonLd />
        </Container>
      </section>

      <section className="bg-sand py-12">
        <Container>
          <h2 className="font-heading text-2xl text-earth">Useful planning links</h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            <li><Link href="/safaris/packages" className="font-semibold text-terracotta underline">All safari packages</Link></li>
            <li><Link href="/experiences/family-safaris" className="font-semibold text-terracotta underline">Family safari planning</Link></li>
            <li><Link href="/experiences/honeymoon-and-romance" className="font-semibold text-terracotta underline">Honeymoon safari ideas</Link></li>
            <li><Link href="/experiences/photography-safaris" className="font-semibold text-terracotta underline">Photography safari planning</Link></li>
            <li><Link href="/plan-your-safari" className="font-semibold text-terracotta underline">Plan a custom safari</Link></li>
            <li><Link href="/book" className="font-semibold text-terracotta underline">Request a written quote</Link></li>
            <li><Link href="/travel-guide/tipping-guide" className="font-semibold text-terracotta underline">Safari tipping guide</Link></li>
          </ul>
        </Container>
      </section>

      <DayTripReviewed />
      <DayTripTrustCta
        title="Tell us your date and we will plan the day"
        description="Share where you are staying, your group size and the kind of day you want. We will confirm current fees, availability and a clear itinerary before you decide."
        image={{ src: "/images/safaris/hub/private-safari.jpg", alt: "A private safari vehicle on a Tanzania park road" }}
        href="/plan-your-safari"
      />
    </main>
  );
}
