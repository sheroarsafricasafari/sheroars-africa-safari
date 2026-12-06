import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/inner/FaqAccordion";
import Callout from "@/components/inner/Callout";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import DayClock from "@/components/day-trips/DayClock";
import { EffortMeter, HostEtiquette, PackageCompare, WhatToWearGrid } from "@/components/day-trips/ExperienceComponents";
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

const SEO_KEYWORDS = ["Maasai boma tour", "Maasai cultural tour Arusha", "Maasai village visit Tanzania", "ethical Maasai visit", "Maasai culture Tanzania", "cultural tour near Arusha"] as const;

const halfDay = DAY_TRIP_PACKAGES.find((item) => item.slug === "maasai-boma-cultural-visit")!;
const fullDay = DAY_TRIP_PACKAGES.find((item) => item.slug === "maasai-boma-day-with-lunch-and-walk")!;

export const metadata: Metadata = buildMetadata({
  title: "Maasai Boma Cultural Tour near Arusha: How to Visit Respectfully",
  description: "A Maasai boma visit done well: what happens, how fees reach the family, photo and dress etiquette, half-day and full-day packages with prices from US$.",
  path: "/day-trips/maasai-boma-cultural-tour",
  image: "/images/day-trips/maasai-boma.jpg",
  keywords: [...SEO_KEYWORDS],
});

const clockStops = [
  { time: "08:30", title: "Arusha pick-up", description: "Hear the guide explain the route and etiquette before arrival." },
  { time: "10:00", title: "Host welcome", description: "Meet the host, confirm the fee and agree photo rules." },
  { time: "10:30", title: "Homestead walk", description: "Learn about the house, livestock and changing daily life." },
  { time: "11:30", title: "Hosted craft moment", description: "Talk about beadwork or daily-life craft only when the family chooses to share." },
  { time: "12:45", title: "Farewell", description: "Leave respectfully after optional crafts and the agreed return route." },
];

export default function Page() {
  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Day Trips", href: "/day-trips" },
    { title: "Maasai Boma Cultural Tour", href: "/day-trips/maasai-boma-cultural-tour" },
  ];
  const itinerary = halfDay.itinerary.map((day) => ({
    day: day.day,
    title: day.title,
    description: day.activities.map((activity) => activity.text).join(" "),
    overnight: day.overnight,
    meals: [...day.meals],
    accommodation: day.overnight,
    activities: day.activities.map((activity) => ({ time: activity.time, text: activity.text })),
  }));
  const fullItinerary = fullDay.itinerary.map((day) => ({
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
        title: "Maasai Boma Cultural Tour",
        description: metadata.description?.toString() ?? "A respectful Maasai homestead visit near Arusha.",
        path: "/day-trips/maasai-boma-cultural-tour",
        image: "/images/day-trips/maasai-boma.jpg",
      })} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Offer",
        priceCurrency: "USD",
        price: halfDay.pricing.priceFrom,
        url: `${siteConfig.url}/day-trips/maasai-boma-cultural-tour`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: dayTripFaqs.maasaiBomaDay.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }} />

      <DayTripHero
        eyebrow="RED EARTH, WIDE SKY AND HUMAN CONNECTION"
        title="A Maasai boma visit, done respectfully: what to expect and how it should work"
        subtitle="A boma is a Maasai family homestead. A good visit is a conversation with the people who host you, with fees and photos agreed in advance so benefit is clear."
        image="/images/day-trips/maasai-boma.jpg"
        imageAlt="Red earth and open Maasai grazing land near Arusha"
        scene="hub"
        breadcrumbs={breadcrumbs}
        badges={["Small groups", "By advance arrangement", "From US$110"]}
        primary={{ label: "See respectful visit options", href: "#pricing" }}
        secondary={{ label: "Compare day trips", href: "/day-trips" }}
      />
      <DayTripSectionNav links={[
        { label: "Overview", href: "#overview" },
        { label: "Ethics", href: "#ethics" },
        { label: "Etiquette", href: "#etiquette" },
        { label: "Packages", href: "#pricing" },
        { label: "FAQs", href: "#faqs" },
      ]} />
      <DayTripAtGlance
        item={halfDay}
        duration="3 to 4 hours or a full day"
        difficulty="Easy"
        bestTime="All year"
        location="Countryside boma near Arusha"
        groupSize="Small groups only"
      />

      <section id="overview" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading eyebrow="WHAT YOU ARE VISITING" title="What is a Maasai boma?" align="left" />
            <div className="mt-6 space-y-5 leading-7 text-muted">
              <p>A boma is a Maasai family compound traditionally arranged around people and livestock. Houses have traditionally been built from wood, mud and dung, although modern homes, locations and building methods vary. The form is practical: the livestock enclosure helps protect animals and organises the work of the household.</p>
              <p>Maasai are pastoral communities in northern Tanzania and Kenya who keep cattle, goats and sheep and live in many ways today. Some families herd full time, some mix livestock with farming or work, and others live in towns or travel between work and family life. Maasai culture is living and changing, not a museum.</p>
              <p>Land pressure and conservation areas are part of the wider context. Maasai and wildlife share land in northern Tanzania, and the exact relationships depend on the location and the local arrangements. We do not frame one side as simple or take a political position. If you have questions, ask the guide and host so they can explain their own experience.</p>
              <p>A good visit is personal and limited. It should begin and end with informed consent, not with the assumption that people or homes exist for photographs. The purpose is to understand daily life, listen to questions and learn how each host chooses to share their story.</p>
            </div>
          </div>
          <aside className="rounded-3xl border border-sand bg-white p-6 shadow-card">
            <h2 className="font-heading text-2xl text-earth">At a glance</h2>
            <dl className="mt-5 grid gap-4 text-sm">
              <div><dt className="font-bold text-earth">Where</dt><dd className="mt-1 text-muted">A countryside homestead near Arusha; the exact area and host are confirmed before travel.</dd></div>
              <div><dt className="font-bold text-earth">Length</dt><dd className="mt-1 text-muted">About 3 to 4 hours or a full day with lunch and a walk.</dd></div>
              <div><dt className="font-bold text-earth">Effort</dt><dd className="mt-1 text-muted">Easy, with gentle walking in sun and dust.</dd></div>
              <div><dt className="font-bold text-earth">Best for</dt><dd className="mt-1 text-muted">Curious travellers who want context and conversation, not a show.</dd></div>
            </dl>
          </aside>
        </Container>
      </section>

      <section id="ethics" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="THE MOST IMPORTANT PART" title="Is it ethical? How we do it" subtitle="A cultural visit should have clear boundaries and an honest explanation of benefit." />
          <div className="mx-auto max-w-4xl space-y-5 leading-7 text-muted">
            <p>Some tourist stops are rushed, staged or designed around a shop. A low price can hide a short visit or a host arrangement that has not been discussed. We treat that as a real concern. The team arranges a visit only by agreement with a host family, rather than stopping at a roadside place that has not been prepared for the group.</p>
            <p>The fee is agreed in advance and explained to you before the day. We will explain how the agreed fee is shared with the host arrangement. We do not claim a percentage or imply that a fee is community-owned unless the team has separately confirmed that structure.</p>
            <p>Photo rules are explained at the start. You ask before every photograph of a person, home or activity. Children are never used as photo props, and no photograph should be posted without clear consent. Purchases are optional, and we tell you what is being offered before it starts.</p>
            <p>The local guide helps with language and context. Questions are welcomed through the guide, with time to listen. The group stays small, and there is no obligation to join a song, dance or craft moment. Adumu is a jumping dance traditionally performed by young men with meaning in Maasai culture; if it is offered, it is a hosted cultural moment and not a required performance.</p>
          </div>
          <Callout variant="warning" title="What we confirm before publishing" className="mt-7">The exact host area, fee-sharing explanation, interpreter, gift, lunch and activities must be confirmed with the host arrangement. This page deliberately does not claim 100 percent of fees go to a community or that every activity is always offered.</Callout>
        </Container>
      </section>

      <section className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="HOUR BY HOUR" title="How the half day and full day run" subtitle="Times are indicative and can change with the host's schedule, grazing patterns and road conditions." />
          <div className="mx-auto mb-8 max-w-5xl"><DayClock stops={clockStops} label="Maasai boma day clock" /></div>
          <h2 className="font-heading text-2xl text-earth">Maasai Boma Cultural Visit</h2>
          <div className="mt-5"><ItineraryTimeline days={itinerary} /></div>
          <h2 className="mt-10 font-heading text-2xl text-earth">Maasai Boma Day with Lunch and Walk</h2>
          <p className="mt-3 leading-7 text-muted">This full-day plan leaves Arusha around 08:00, reaches the boma area around 09:30 and begins with the welcome and homestead walk. A guide and local herder may lead a gentle 1.5 to 2 hour walk through grazing land, after which the family serves an arranged lunch and offers time for craft and conversation. The day departs around 14:30 and returns to Arusha around 16:30 to 17:30.</p>
          <div className="mt-5"><ItineraryTimeline days={fullItinerary} /></div>
          <div className="mt-8"><EffortMeter level={2} label="Effort 2 out of 5" text="The homestead visit is easy. The full-day herder walk is gentle but can feel tiring in strong sun or dust." /></div>
        </Container>
      </section>

      <section id="etiquette" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="ETIQUETTE, EXPLAINED" title="How to visit respectfully" />
          <HostEtiquette items={[
            "Dress modestly with shoulders and knees covered, which shows respect for the host and makes the visit comfortable.",
            "Greet people warmly; Supa is a common greeting, and your guide can explain the right moment.",
            "Ask before every photo, including photographs of homes, ceremonies and crafts.",
            "Never photograph children without clear permission from a parent and do not post a person's image without consent.",
            "Do not give sweets, money or small items to children because this can create an unfair expectation.",
            "Ask questions calmly and listen before sharing your own view.",
            "Do not describe the community as primitive or untouched.",
            "Buy crafts only if you want them and ask about the maker and a fair price.",
            "Follow the guide's lead on walking routes, livestock areas and what to touch.",
            "Tip the guide fairly, but ask the guide for current practical tipping guidance.",
          ]} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">Is a boma visit right for me?</h2><p className="mt-3 leading-7 text-muted">It is a good choice if you are curious, happy to listen and comfortable asking direct but respectful questions. Think twice if you mainly want photographs, expect a show or cannot spend a few hours in sun and dust.</p></article>
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">Questions to ask any cultural tour operator</h2><p className="mt-3 leading-7 text-muted">Ask who hosts the visit, how the fee is shared, whether photos need approval, whether purchases are optional and how many guests are in the group.</p></article>
          </div>
        </Container>
      </section>

      <section id="pricing" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PACKAGES" title="How much does a Maasai boma visit cost?" subtitle="Answer: from US$110 per person with six travellers on the half-day visit." />
          <PackageCompare packages={[
            { name: halfDay.name, description: "A half-day homestead visit with guide, interpreter and a simple host arrangement.", priceFrom: halfDay.pricing.priceFrom, href: "/safaris/packages/maasai-boma-cultural-visit" },
            { name: fullDay.name, description: "A full day with homestead conversation, a herder walk and arranged lunch.", priceFrom: fullDay.pricing.priceFrom, href: "/safaris/packages/maasai-boma-day-with-lunch-and-walk" },
          ]} />
          <div className="mt-8"><PackagePriceCalculator item={{ slug: halfDay.slug, name: halfDay.name, pricing: halfDay.pricing }} seasonByMonth={DAY_TRIP_SEASON_BY_MONTH} /></div>
          <p className="mt-5 text-center text-sm text-muted">Want a more private or more comfortable day? Ask us.</p>
          <Callout variant="warning" title="Where the money goes" className="mt-7">Very cheap offers or roadside stops can involve short visits and pressure to buy. Our quote explains the agreed visit fee and asks us to explain how it is shared with the host arrangement.</Callout>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PACK AND SEASON" title="What to wear and bring" />
          <WhatToWearGrid items={[
            { title: "Modest clothing", text: "Natural-coloured light clothing that covers shoulders and knees." },
            { title: "Dust-ready shoes", text: "Closed shoes for dust and uneven ground." },
            { title: "Sun protection", text: "A hat and sunscreen for strong sun in every month." },
            { title: "Small essentials", text: "Water, a notebook and small cash for optional crafts or tips." },
          ]} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">Best time</h2><p className="mt-3 leading-7 text-muted">The visit runs all year. Dry months bring dust and easy driving, while the green season brings fresh grass and mud. Sun is strong in every month, and the family&apos;s herding and daily schedule shape the time on site.</p></article>
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">Combine it</h2><p className="mt-3 leading-7 text-muted">Combine the visit with Lake Duluti for a culture-and-calm day, with a safari day or with a Kilimanjaro rest day. A long drive plus a full cultural day can be tiring, so keep the second part short.</p></article>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="A NOTE FROM US" title="One visit done well" />
          <p className="text-center leading-8 text-muted">We are a women-led team welcoming everyone, and we care how cultural visits work. We would rather offer one visit done well than five rushed stops. We welcome feedback from families and from guests, and we update the plan when an arrangement is not working.</p>
        </Container>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-eyebrow text-terracotta">GOOD TO KNOW</p><h2 className="mt-3 font-heading text-3xl text-earth">Maasai boma questions</h2></div>
          <FaqAccordion items={[...dayTripFaqs.maasaiBomaDay]} jsonLd />
        </Container>
      </section>

      <section className="bg-cream py-12">
        <Container>
          <h2 className="font-heading text-3xl text-earth">Explore nearby cultural journeys</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/day-trips" className="underline text-terracotta">All Day Trips</Link>
            <Link href="/day-trips/lake-duluti-canoeing" className="underline text-terracotta">Lake Duluti canoeing</Link>
            <Link href="/day-trips/arusha-national-park" className="underline text-terracotta">Arusha National Park</Link>
            <Link href="/day-trips/lake-manyara" className="underline text-terracotta">Lake Manyara and Mto wa Mbu</Link>
            <Link href="/safaris/lake-manyara" className="underline text-terracotta">Lake Manyara safari</Link>
            <Link href="/safaris/packages/maasai-boma-cultural-visit" className="underline text-terracotta">Boma half-day package</Link>
            <Link href="/safaris/packages/maasai-boma-day-with-lunch-and-walk" className="underline text-terracotta">Boma full-day package</Link>
            <Link href="/travel-guide/tipping-guide" className="underline text-terracotta">Tipping guide</Link>
          </div>
        </Container>
      </section>

      <DayTripReviewed />
      <DayTripTrustCta title="Plan a respectful cultural day" description="Tell us your group size and dates. We will confirm the host arrangement, fee explanation and photo boundaries before you decide." image={{ src: halfDay.heroImage, alt: halfDay.heroAlt }} href="/book?package=maasai-boma-cultural-visit&type=safari" />
      <DayTripMobileBar item={halfDay} />
    </main>
  );
}
