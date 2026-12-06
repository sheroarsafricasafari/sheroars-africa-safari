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

const SEO_KEYWORDS = [
  "Materuni waterfall",
  "Materuni waterfalls and coffee tour",
  "Materuni coffee tour Moshi",
  "Chagga coffee ceremony",
  "Materuni waterfall hike",
  "Moshi day trip",
  "Kilimanjaro rest day activity",
] as const;

const halfDay = DAY_TRIP_PACKAGES.find((item) => item.slug === "materuni-waterfall-and-coffee-half-day")!;
const fullDay = DAY_TRIP_PACKAGES.find((item) => item.slug === "materuni-waterfall-coffee-and-chagga-culture-day")!;

export const metadata: Metadata = buildMetadata({
  title: "Materuni Waterfall and Coffee Tour from Moshi: Price, Hike and Tips",
  description: "Hike to the 90 m Materuni Waterfall and roast Chagga coffee on the slopes of Kilimanjaro. Hour-by-hour itinerary, packages from Moshi or Arusha, price by group size.",
  path: "/day-trips/materuni-waterfalls-and-coffee",
  image: "/images/day-trips/materuni-waterfalls.jpg",
  keywords: [...SEO_KEYWORDS],
});

const clockStops = [
  { time: "07:30", title: "Moshi or Arusha pick-up", description: "Meet your guide, settle into the private 4x4 and confirm the pace for the day." },
  { time: "09:15", title: "Village and farm walk", description: "Meet the local guide and learn how the lower slopes are farmed." },
  { time: "09:45", title: "Waterfall hike", description: "Follow the uneven trail to the waterfall and allow time for mist and photographs." },
  { time: "11:45", title: "Coffee ceremony", description: "Husk, roast, pound and brew coffee, then taste it fresh." },
  { time: "13:15", title: "Lunch and return", description: "Eat a simple Chagga-style meal before the drive back." },
];

export default function Page() {
  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Day Trips", href: "/day-trips" },
    { title: "Materuni Waterfall and Coffee", href: "/day-trips/materuni-waterfalls-and-coffee" },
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

  return (
    <main className="pb-20 md:pb-0">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildTouristTripJsonLd({
        title: "Materuni Waterfall and Coffee Tour",
        description: metadata.description?.toString() ?? "A Materuni waterfall hike and Chagga coffee experience.",
        path: "/day-trips/materuni-waterfalls-and-coffee",
        image: "/images/day-trips/materuni-waterfalls.jpg",
      })} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Offer",
        priceCurrency: "USD",
        price: halfDay.pricing.priceFrom,
        url: `${siteConfig.url}/day-trips/materuni-waterfalls-and-coffee`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: dayTripFaqs.materuniDay.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }} />

      <DayTripHero
        eyebrow="GREEN SLOPES, MIST AND COFFEE"
        title="Materuni Waterfall and coffee tour: a hike, a 90 metre fall and a Chagga coffee ceremony"
        subtitle="Materuni is a village on the lower slopes of Kilimanjaro near Moshi. Walk through banana and coffee farms to a tall waterfall, then roast, pound and brew coffee the Chagga way."
        image="/images/day-trips/materuni-waterfalls.jpg"
        imageAlt="Misty waterfall and green Materuni coffee slopes near Kilimanjaro"
        scene="forest"
        breadcrumbs={breadcrumbs}
        badges={["About 6 to 7 hours", "Easy to moderate", "From US$100"]}
        primary={{ label: "See prices and packages", href: "#pricing" }}
        secondary={{ label: "Compare day trips", href: "/day-trips" }}
      />
      <DayTripSectionNav links={[
        { label: "Overview", href: "#overview" },
        { label: "Hike", href: "#hike" },
        { label: "Coffee", href: "#coffee" },
        { label: "Packages", href: "#pricing" },
        { label: "FAQs", href: "#faqs" },
      ]} />
      <DayTripAtGlance
        item={halfDay}
        duration="About 6 to 7 hours door to door"
        difficulty="Easy to moderate"
        bestTime="Dry months for firmer trails"
        location="Materuni village near Moshi"
        groupSize="Private 4x4, up to 6 guests"
      />

      <section id="overview" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="THE EXPERIENCE" title="What is the Materuni Waterfall and coffee tour?" align="left" />
            <div className="mt-6 space-y-5 leading-7 text-muted">
              <p>This is a half-day around the lower slopes of Kilimanjaro, with two connected parts: a guided hike to a waterfall and a hands-on coffee experience with a local Chagga community. The Chagga people are a farming community of the Kilimanjaro slopes, known for terraced banana and coffee farms and irrigation channels. The exact farms and families you meet can change, so the village sets the details of the day.</p>
              <p>The area is good for coffee because altitude, volcanic soils and rainfall can give slow-growing cherries a clear range of flavours. Coffee here is not treated as a stage for performance. The useful part is seeing how cherries are sorted and processed, meeting people who farm the slopes and tasting coffee made in a simple, local way. Freshly roasted and pounded coffee tastes lively and aromatic because less time has passed between processing and brewing.</p>
              <p>You will first move through banana and coffee plots, learn what is growing around you and hear how the terraces work. The waterfall trail is steeper and wetter than a town walk, then the coffee ceremony brings you back to food, conversation and fire. People love the day because it is outdoors and human, with enough activity to feel earned and enough time to sit down together.</p>
              <p>It is a nature and culture experience, not a wildlife safari. Animals are not the point of the visit. The value comes from the landscape, farming knowledge and a short, practical look at how food and income are part of village life.</p>
            </div>
          </div>
          <aside className="rounded-3xl border border-sand bg-white p-6 shadow-card">
            <h2 className="font-heading text-2xl text-earth">At a glance</h2>
            <dl className="mt-5 grid gap-4 text-sm">
              <div><dt className="font-bold text-earth">Where</dt><dd className="mt-1 text-muted">Materuni village near Moshi. The exact drive time varies.</dd></div>
              <div><dt className="font-bold text-earth">Length</dt><dd className="mt-1 text-muted">About 6 to 7 hours door to door. The walk is typically 30 minutes to 1 hour each way.</dd></div>
              <div><dt className="font-bold text-earth">Effort</dt><dd className="mt-1 text-muted">Easy to moderate, with steep and slippery sections.</dd></div>
              <div><dt className="font-bold text-earth">Pick-up</dt><dd className="mt-1 text-muted">Moshi or nearby hotels, or Arusha with a transfer supplement.</dd></div>
            </dl>
          </aside>
        </Container>
      </section>

      <section id="hike" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="HOUR BY HOUR" title="How the Materuni day runs" subtitle="Times are indicative. The village sets the pace and the guide confirms the sequence." />
          <div className="mx-auto mb-8 max-w-5xl"><DayClock stops={clockStops} label="Materuni day clock" /></div>
          <ItineraryTimeline days={itinerary} />
          <div className="mt-8 grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
            <EffortMeter level={3} label="Effort 3 out of 5" text="The waterfall walk is short but the trail can be steep, muddy and slippery after rain." />
            <div className="rounded-2xl border border-sand bg-white p-6">
              <h2 className="font-heading text-2xl text-earth">How hard is the Materuni hike?</h2>
              <p className="mt-3 leading-7 text-muted">Most people with ordinary fitness can manage the walk at an unhurried pace. Mud and cut earth steps make the route harder than the distance suggests. It is not suitable for serious knee, balance or mobility problems, and children should be confident walkers. Walking poles may be available on request, so ask in advance. Materuni is above Moshi but low enough that altitude is not the main concern for most people. If you have a health condition, ask your doctor or pharmacist before the day.</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="coffee" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="FROM CHERRY TO CUP" title="The coffee ceremony, explained" subtitle="Each step changes the bean and gives you a reason to taste slowly." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["1. Picking", "Coffee cherries are picked or shown, and you learn to recognise ripe fruit."],
              ["2. Hulling", "The outside husks are removed so the bean beneath can be prepared."],
              ["3. Roasting", "Green beans roast over a fire and change from green to brown."],
              ["4. Pounding", "A wooden mortar breaks and grinds the roasted beans."],
              ["5. Brewing", "The coffee is brewed and served strong, with or without sugar."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-lg text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>
            ))}
          </div>
          <Callout variant="tip" title="Coffee tasting notes" className="mt-7">Kilimanjaro-grown coffee is often described in general terms as bright, aromatic and rounded. Texture and flavour vary with altitude, roast and processing, so the tasting is a way to notice the cup rather than judge it against a label.</Callout>
        </Container>
      </section>

      <section id="pricing" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PACKAGES" title="How much does the Materuni tour cost?" subtitle="Answer: modelled estimates start at US$100 per person with six Moshi travellers. Arusha pick-up is a separate transfer." />
          <PackageCompare packages={[
            { name: halfDay.name, description: "The waterfall hike, village introduction, coffee ceremony and lunch.", priceFrom: halfDay.pricing.priceFrom, href: "/safaris/packages/materuni-waterfall-and-coffee-half-day" },
            { name: fullDay.name, description: "Everything in the half day, plus a longer guided village walk and fuller lunch.", priceFrom: fullDay.pricing.priceFrom, href: "/safaris/packages/materuni-waterfall-coffee-and-chagga-culture-day" },
          ]} />
          <div className="mt-8"><PackagePriceCalculator item={{ slug: halfDay.slug, name: halfDay.name, pricing: halfDay.pricing }} seasonByMonth={DAY_TRIP_SEASON_BY_MONTH} /></div>
          <p className="mt-5 text-center text-sm text-muted">Want a more private or more comfortable day? Ask us.</p>
          <Callout variant="note" title="Travelling with children?" className="mt-6">Tell us their ages and we adjust your quote. We do not print child rates because park, activity and meal costs differ.</Callout>
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PACK WELL" title="What should I wear and bring?" />
          <WhatToWearGrid items={[
            { title: "Shoes", text: "Sturdy shoes with grip, not sandals. Leave good shoes at the hotel." },
            { title: "Clothing", text: "Quick-dry clothes and a light rain jacket for mist and green-season showers." },
            { title: "Water plan", text: "Swimwear and a small towel, plus the bottled water carried on the vehicle." },
            { title: "Small essentials", text: "Sun protection, insect repellent, a daypack, dry bag, and small cash for tips or coffee beans." },
          ]} />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">When is the best time to visit?</h2><p className="mt-3 leading-7 text-muted">June to October and January to February bring firmer trails and clearer mountain views. March to May and November bring rain, mud and a stronger waterfall. Heavy rain can make the walk unsafe, so we may adjust or postpone it.</p></article>
            <article className="rounded-2xl border border-sand bg-white p-6"><h2 className="font-heading text-2xl text-earth">Responsible visiting</h2><p className="mt-3 leading-7 text-muted">Ask before photographing people. Buy coffee or crafts only when you want them, tip the guide fairly and do not give sweets or money to children. The village sets the rules and the pace.</p></article>
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="AFTER THE CLIMB" title="A perfect rest day after Kilimanjaro" />
          <p className="mx-auto max-w-3xl text-center leading-7 text-muted">After climbing Kilimanjaro, legs can feel tired and the Materuni trail is steeper than it looks. Choose it on day two after a rest if you can, keep the pace easy and tell us how you feel. It can follow a climb or be paired with a gentler park day.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/kilimanjaro/climb-and-safari" className="rounded-full border border-earth/20 px-5 py-3 font-semibold text-earth">Climb and safari</Link>
            <Link href="/day-trips/arusha-national-park" className="rounded-full border border-earth/20 px-5 py-3 font-semibold text-earth">Arusha National Park</Link>
          </div>
        </Container>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-eyebrow text-terracotta">GOOD TO KNOW</p><h2 className="mt-3 font-heading text-3xl text-earth">Questions before your Materuni day</h2></div>
          <FaqAccordion items={[...dayTripFaqs.materuniDay]} jsonLd />
        </Container>
      </section>

      <section className="bg-sand py-12">
        <Container>
          <h2 className="font-heading text-3xl text-earth">Plan your next day too</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/day-trips" className="underline text-terracotta">All Day Trips</Link>
            <Link href="/day-trips/arusha-national-park" className="underline text-terracotta">Arusha National Park</Link>
            <Link href="/day-trips/lake-duluti-canoeing" className="underline text-terracotta">Lake Duluti canoeing</Link>
            <Link href="/kilimanjaro" className="underline text-terracotta">Kilimanjaro</Link>
            <Link href="/safaris/packages/materuni-waterfall-and-coffee-half-day" className="underline text-terracotta">Materuni half-day package</Link>
            <Link href="/safaris/packages/materuni-waterfall-coffee-and-chagga-culture-day" className="underline text-terracotta">Materuni full culture package</Link>
          </div>
        </Container>
      </section>

      <DayTripReviewed />
      <DayTripTrustCta
        title="Hike to the falls, taste the coffee"
        description="Tell us whether you will be collected in Moshi or Arusha, the date and the number of travellers."
        image={{ src: halfDay.heroImage, alt: halfDay.heroAlt }}
        href="/book?package=materuni-waterfall-and-coffee-half-day&type=safari"
      />
      <DayTripMobileBar item={halfDay} />
    </main>
  );
}
