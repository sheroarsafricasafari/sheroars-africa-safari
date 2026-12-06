import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/inner/FaqAccordion";
import Callout from "@/components/inner/Callout";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import DayClock from "@/components/day-trips/DayClock";
import { EffortMeter, PackageCompare, WhatToWearGrid } from "@/components/day-trips/ExperienceComponents";
import {
  DayTripAtGlance,
  DayTripHero,
  DayTripMobileBar,
  DayTripReviewed,
  DayTripSectionNav,
  DayTripTrustCta,
} from "@/components/day-trips/DayTripShared";
import PackagePriceCalculator from "@/components/tarangire/packages/PackagePriceCalculator";
import { DAY_TRIP_PACKAGES, DAY_TRIP_SEASON_BY_MONTH } from "@/data/day-trip-packages";
import { dayTripFaqs } from "@/data/faqs";
import { buildBreadcrumbJsonLd, buildMetadata, buildTouristTripJsonLd } from "@/lib/seo";
import { siteConfig } from "@/data/site";

const SEO_KEYWORDS = ["Lake Duluti canoeing", "Lake Duluti Arusha", "canoeing near Arusha", "Lake Duluti birdwatching", "Arusha day trip", "things to do in Arusha"] as const;

const halfDay = DAY_TRIP_PACKAGES.find((item) => item.slug === "lake-duluti-canoe-and-forest-walk")!;
const sunrise = DAY_TRIP_PACKAGES.find((item) => item.slug === "lake-duluti-sunrise-birding-canoe")!;

export const metadata: Metadata = buildMetadata({
  title: "Lake Duluti Canoeing near Arusha: Canoe, Birds and Forest Walk",
  description: "Paddle a crater lake near Arusha and walk its forest: birds, monkeys and calm water. Half-day and sunrise packages, itinerary, price by group size and tips.",
  path: "/day-trips/lake-duluti-canoeing",
  image: "/images/day-trips/lake-duluti.jpg",
  keywords: [...SEO_KEYWORDS],
});

const clockStops = [
  { time: "08:30", title: "Arusha pick-up", description: "Meet your guide for the short transfer to the lake." },
  { time: "09:30", title: "Canoe paddle", description: "Paddle along the forested shore with a guide nearby." },
  { time: "11:00", title: "Forest walk", description: "Look for tracks, birds and monkeys while walking in shade." },
  { time: "12:30", title: "Lunch", description: "Eat a simple fresh meal at the lake or an arranged nearby spot." },
  { time: "13:30", title: "Return", description: "Leave with enough time to reach Arusha in the early afternoon." },
];

export default function Page() {
  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Day Trips", href: "/day-trips" },
    { title: "Lake Duluti Canoeing", href: "/day-trips/lake-duluti-canoeing" },
  ];
  const itinerary = halfDay.itinerary.map((day) => ({
    day: day.day,
    title: day.title,
    description: day.activities.map((activity) => activity.text).join(" "),
    overnight: day.overnight,
    meals: [...day.meals],
    accommodation: day.overnight,
    activities: day.activities.map((activity) => ({ time: activity.time, text: activity.text })),
    image: { src: halfDay.cardImage, alt: halfDay.cardAlt },
  }));
  const sunriseItinerary = sunrise.itinerary.map((day) => ({
    day: day.day,
    title: day.title,
    description: day.activities.map((activity) => activity.text).join(" "),
    overnight: day.overnight,
    meals: [...day.meals],
    accommodation: day.overnight,
    activities: day.activities.map((activity) => ({ time: activity.time, text: activity.text })),
  }));

  return (
    <main className="pb-20 md:pb-0">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildTouristTripJsonLd({
        title: "Lake Duluti Canoeing",
        description: metadata.description?.toString() ?? "A canoe and forest walk on Lake Duluti near Arusha.",
        path: "/day-trips/lake-duluti-canoeing",
        image: "/images/day-trips/lake-duluti.jpg",
      })} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Offer",
        priceCurrency: "USD",
        price: sunrise.pricing.priceFrom,
        url: `${siteConfig.url}/day-trips/lake-duluti-canoeing`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: dayTripFaqs.dulutiDay.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }} />

      <DayTripHero
        eyebrow="STILL WATER AND SOFT LIGHT"
        title="Lake Duluti canoeing: a calm crater lake, a forest walk and birdsong near Arusha"
        subtitle="Lake Duluti is a small crater lake surrounded by forest on the edge of Arusha. Paddle, watch birds and monkeys, and walk in the shade during a quiet outing close to town."
        image="/images/day-trips/lake-duluti.jpg"
        imageAlt="A canoe on the still, forest-ringed Lake Duluti near Arusha"
        scene="forest"
        breadcrumbs={breadcrumbs}
        badges={["About 4 to 5 hours", "Easy", "From US$80"]}
        primary={{ label: "See the canoe packages", href: "#pricing" }}
        secondary={{ label: "Compare day trips", href: "/day-trips" }}
      />
      <DayTripSectionNav links={[
        { label: "Overview", href: "#overview" },
        { label: "Day clock", href: "#itinerary" },
        { label: "Wildlife", href: "#wildlife" },
        { label: "Packages", href: "#pricing" },
        { label: "FAQs", href: "#faqs" },
      ]} />
      <DayTripAtGlance
        item={sunrise}
        duration="Half day or sunrise, about 3 to 5 hours"
        difficulty="Easy"
        bestTime="Early morning"
        location="Lake Duluti near Arusha"
        groupSize="Small groups with a canoe guide"
      />

      <section id="overview" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading eyebrow="A QUIET LAKE" title="What is Lake Duluti?" align="left" />
            <div className="mt-6 space-y-5 leading-7 text-muted">
              <p>Lake Duluti is a small, forest-ringed lake on the outskirts of Arusha. It is often described in local terms as a crater lake, but the exact geological and protected status should be confirmed before publication. What matters for the day is that the lake sits close to town, is sheltered and is quiet enough for a gentle paddle.</p>
              <p>There are no motor boats in the experience, so the lake remains a place of paddles, birds and reflections. Forest, water plants and nearby trees provide shade and cover for monkeys and birds. Small fish and aquatic life can also live in the lake, while the sightings and exact species vary with weather and season.</p>
              <p>The outing works especially well on a rest day because it replaces a long safari drive with a short transfer and a calm activity. Beginners can canoe without prior experience when they are comfortable around water and can follow the guide&apos;s safety brief. Life jackets are part of the canoe setup and must be worn.</p>
              <p>It is a gentle outing, not a big wildlife safari. You may see several birds or monkeys, but no sighting is promised. The main reward is the forest, the water and the slower pace.</p>
            </div>
          </div>
          <aside className="rounded-3xl border border-sand bg-white p-6 shadow-card">
            <h2 className="font-heading text-2xl text-earth">At a glance</h2>
            <dl className="mt-5 grid gap-4 text-sm">
              <div><dt className="font-bold text-earth">Where</dt><dd className="mt-1 text-muted">Eastern edge of Arusha, with an exact transfer time confirmed locally.</dd></div>
              <div><dt className="font-bold text-earth">Length</dt><dd className="mt-1 text-muted">Half day about 4 to 5 hours or sunrise about 3 to 4 hours.</dd></div>
              <div><dt className="font-bold text-earth">Effort</dt><dd className="mt-1 text-muted">Easy paddling and flat walking.</dd></div>
              <div><dt className="font-bold text-earth">Group</dt><dd className="mt-1 text-muted">Small groups, each canoe organised with a guide nearby.</dd></div>
            </dl>
          </aside>
        </Container>
      </section>

      <section id="itinerary" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="HOUR BY HOUR" title="Half day and sunrise itineraries" subtitle="Both plans are indicative and may change around weather, lake conditions and breakfast arrangements." />
          <div className="mx-auto mb-8 max-w-5xl"><DayClock stops={clockStops} label="Lake Duluti day clock" /></div>
          <h2 className="font-heading text-2xl text-earth">Lake Duluti Canoe and Forest Walk</h2>
          <div className="mt-5"><ItineraryTimeline days={itinerary} /></div>
          <h2 className="mt-10 font-heading text-2xl text-earth">Lake Duluti Sunrise Birding Canoe</h2>
          <div className="mt-5"><ItineraryTimeline days={sunriseItinerary} /></div>
          <div className="mt-8"><EffortMeter level={1} label="Effort 1 out of 5" text="Paddling is gentle, while the forest walk is flat and the canoe guide helps with every launch and landing." /></div>
        </Container>
      </section>

      <section id="wildlife" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="WHAT YOU MAY SEE" title="Birds and wildlife" subtitle="A sighting is never guaranteed, but a first-light visit gives birds and quieter water more room." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Kingfishers", "A bright blue and orange bird may flash from the bank or overhang."],
              ["Herons", "Long-legged grey or white waterbirds may stand quietly beside the shore."],
              ["Monkeys", "Blue monkeys or black-and-white colobus may move through the treetops."],
              ["Dragonflies", "Likely around the edge, these insects are useful signs of the wet habitat."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>
            ))}
          </div>
          <Callout variant="note" title="Are hippos or crocodiles here?" className="mt-7">No. Hippos and crocodiles are not present as part of this lake experience. Confirm current local advice before the trip.</Callout>
          <Callout variant="tip" title="Is canoeing safe if I am not experienced?" className="mt-5">The lake is sheltered and calm, and a canoe guide stays nearby. Life jackets are provided and should be worn. Children need to sit safely and follow instructions. Tell us about water confidence or mobility needs before booking.</Callout>
        </Container>
      </section>

      <section id="pricing" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PACKAGES" title="How much does Lake Duluti canoeing cost?" subtitle="Answer: from US$80 per person with six travellers on the sunrise package." />
          <PackageCompare packages={[
            { name: halfDay.name, description: "A half-day paddle, forest walk and lunch close to Arusha.", priceFrom: halfDay.pricing.priceFrom, href: "/safaris/packages/lake-duluti-canoe-and-forest-walk" },
            { name: sunrise.name, description: "An early paddle for birds and calm water, followed by breakfast.", priceFrom: sunrise.pricing.priceFrom, href: "/safaris/packages/lake-duluti-sunrise-birding-canoe" },
          ]} />
          <div className="mt-8"><PackagePriceCalculator item={{ slug: sunrise.slug, name: sunrise.name, pricing: sunrise.pricing }} seasonByMonth={DAY_TRIP_SEASON_BY_MONTH} /></div>
          <p className="mt-5 text-center text-sm text-muted">Want a more private or more comfortable day? Ask us.</p>
          <Callout variant="note" title="Travelling with children?" className="mt-6">Tell us their ages and we adjust your quote. We do not print child rates because canoe, meal and transfer costs differ.</Callout>
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PACK AND PLAN" title="Best time and what to bring" />
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">Best time to paddle</h2><p className="mt-3 leading-7 text-muted">Early morning is best for calm water and active birds. Dry months suit the forest paths. The green season brings lush forest and rain; a light drizzle can be pleasant, while a storm means postponing the outing.</p></article>
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">What to bring</h2><p className="mt-3 leading-7 text-muted">Bring a hat, sunscreen, light clothes that can get splashed, shoes that can get wet for the canoe and closed shoes for the forest, a jacket for sunrise, binoculars, a dry bag and insect repellent.</p></article>
          </div>
          <div className="mt-8"><WhatToWearGrid items={[
            { title: "Canoe clothing", text: "Comfortable quick-dry clothes and shoes that can get wet." },
            { title: "Forest shoes", text: "A second closed-shoe option makes the walking section safer." },
            { title: "Morning warmth", text: "Sunrise can feel cool, so bring a light layer." },
            { title: "Dry kit", text: "Use a small dry bag for a phone, camera and spare clothes." },
          ]} /></div>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="COMBINE IT" title="Three ways to build a calm day" />
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/day-trips/materuni-waterfalls-and-coffee" className="rounded-2xl border border-sand bg-white p-5 font-semibold text-earth">Lake Duluti with a Moshi coffee break</Link>
            <Link href="/day-trips/maasai-boma-cultural-tour" className="rounded-2xl border border-sand bg-white p-5 font-semibold text-earth">Duluti plus a Maasai boma as a culture and calm day</Link>
            <Link href="/kilimanjaro" className="rounded-2xl border border-sand bg-white p-5 font-semibold text-earth">Use Duluti as a soft day before Kilimanjaro or after a safari</Link>
          </div>
          <p className="mt-6 text-center text-muted">This is the easiest day in the Day Trips family. It is relaxing, shaded and close to Arusha, but it is not a wildlife safari.</p>
        </Container>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-eyebrow text-terracotta">GOOD TO KNOW</p><h2 className="mt-3 font-heading text-3xl text-earth">Lake Duluti questions</h2></div>
          <FaqAccordion items={[...dayTripFaqs.dulutiDay]} jsonLd />
        </Container>
      </section>

      <section className="bg-sand py-12">
        <Container>
          <h2 className="font-heading text-3xl text-earth">More related journeys</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/day-trips" className="underline text-terracotta">All Day Trips</Link>
            <Link href="/day-trips/arusha-national-park" className="underline text-terracotta">Arusha National Park</Link>
            <Link href="/day-trips/maasai-boma-cultural-tour" className="underline text-terracotta">Maasai boma visit</Link>
            <Link href="/day-trips/materuni-waterfalls-and-coffee" className="underline text-terracotta">Materuni waterfall and coffee</Link>
            <Link href="/safaris/packages/lake-duluti-canoe-and-forest-walk" className="underline text-terracotta">Duluti canoe package</Link>
            <Link href="/safaris/packages/lake-duluti-sunrise-birding-canoe" className="underline text-terracotta">Sunrise birding package</Link>
          </div>
        </Container>
      </section>

      <DayTripReviewed />
      <DayTripTrustCta title="Paddle into a quiet morning" description="Tell us whether you prefer a half-day canoe or sunrise birding and we will confirm the lake and transfer details." image={{ src: halfDay.heroImage, alt: halfDay.heroAlt }} href="/book?package=lake-duluti-canoe-and-forest-walk&type=safari" />
      <DayTripMobileBar item={sunrise} />
    </main>
  );
}
