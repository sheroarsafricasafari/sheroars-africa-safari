import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import Callout from "@/components/inner/Callout";
import FaqAccordion from "@/components/inner/FaqAccordion";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import PackageCard from "@/components/inner/PackageCard";
import RelatedLinks from "@/components/inner/RelatedLinks";
import { SeasonCards, SeasonGrid, SightingGuide, TipsGrid } from "@/components/destinations/Editorial";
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
import PackagePriceCalculator from "@/components/tarangire/packages/PackagePriceCalculator";
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import { dayTripFaqs } from "@/data/faqs";
import { DAY_TRIP_PACKAGES, DAY_TRIP_SEASON_BY_MONTH } from "@/data/day-trip-packages";
import { DAY_TRIPS, getDayTripItinerary } from "@/data/day-trips";
import { getPackagePrice } from "@/data/tarangire-packages";
import { siteConfig } from "@/data/site";
import type { SeasonData, SightingData, TipData } from "@/types/destination";
import { buildMetadata } from "@/lib/seo";

const SEO_KEYWORDS = [
  "Ngorongoro Crater day trip",
  "Ngorongoro day tour from Arusha",
  "1 day Ngorongoro Crater safari",
  "Ngorongoro Crater one day price",
  "Ngorongoro Crater tips",
  "is a day trip to Ngorongoro worth it",
] as const;

const description = "Ngorongoro Crater in a day from Arusha: hour-by-hour itinerary, what you will see, prices by group size, fees explained, and why many guests prefer to overnight.";
const heroDescription = "Ngorongoro is a vast volcanic crater whose floor holds grassland, lake and forest in one protected landscape. A day trip from Arusha is possible but long, so this guide shows how the day runs and when staying overnight makes more sense.";
const groupSizes = [1, 2, 4, 6] as const;

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Ngorongoro Crater Day Trip from Arusha: Itinerary, Price and Tips",
    description,
    path: "/day-trips/ngorongoro-crater",
    image: "/images/safaris/ngorongoro/crater-hero.webp",
    keywords: [...SEO_KEYWORDS],
  }),
  robots: { index: true, follow: true },
};

function requirePackage(slug: string) {
  const item = DAY_TRIP_PACKAGES.find((candidate) => candidate.slug === slug);
  if (!item) throw new Error(`Missing day-trip package data for ${slug}.`);
  return item;
}

const dayPackage = requirePackage("ngorongoro-crater-day-safari");
const overnightPackage = requirePackage("manyara-and-ngorongoro-2-day-safari");
const trip = DAY_TRIPS.find((item) => item.slug === "ngorongoro-crater");
if (!trip) throw new Error("Missing Ngorongoro day-trip hub data.");

const seasonData: SeasonData = {
  caption: "Indicative Ngorongoro Crater conditions by month",
  rows: [
    { label: "Wildlife viewing", months: ["good", "good", "good", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "good", "good"] },
    { label: "Road conditions", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
    { label: "Rim visibility", months: ["good", "good", "quiet", "quiet", "quiet", "good", "good", "good", "good", "good", "quiet", "good"] },
  ],
  cards: [
    { range: "June to October", title: "Drier tracks", text: "Drier weather can make tracks easier to travel and animals may gather near water. The crater remains rewarding in other months too.", icon: "sun" },
    { range: "January to February", title: "Open mornings", text: "Early starts can bring clear light and good viewing conditions. Clouds and mist still vary from day to day.", icon: "mountain" },
    { range: "March to May", title: "Green and quieter", text: "The highlands are greener and there may be fewer vehicles. Rain can affect tracks and visibility.", icon: "leaf" },
    { range: "November to December", title: "Changing skies", text: "Short rains may pass through and the crater can be misty. Keep a light waterproof layer in your day bag.", icon: "cloud" },
  ],
};

const wildlife: SightingData[] = [
  { name: "Zebra and wildebeest", outlook: "Very likely", where: "Open grassland across the crater floor.", bestTime: "Morning and afternoon drives." },
  { name: "Gazelles", outlook: "Very likely", where: "Short grass and open plains.", bestTime: "Throughout the game drive." },
  { name: "Lions", outlook: "Likely", where: "Often near grazing herds or resting in the grass.", bestTime: "Early morning and cooler hours." },
  { name: "Spotted hyenas and jackals", outlook: "Likely", where: "Grassland edges and areas with prey.", bestTime: "Morning and late afternoon." },
  { name: "Buffalo and warthog", outlook: "Likely", where: "Grassland, marsh and woodland edges.", bestTime: "Across the day." },
  { name: "Elephants", outlook: "Likely", where: "Often around Lerai forest; many visible bulls are older males.", bestTime: "Near forest and water." },
  { name: "Hippos", outlook: "Likely", where: "The water at the designated picnic area and other wet places.", bestTime: "At the pool and springs." },
  { name: "Flamingos", outlook: "Seasonal", where: "Lake Magadi when the lake and season suit.", bestTime: "Check current lake conditions." },
  { name: "Black rhino", outlook: "Rare and often distant", where: "Open areas where a guide can scan from the vehicle.", bestTime: "Bring binoculars and be patient." },
  { name: "Leopard and cheetah", outlook: "Uncommon", where: "Leopard may be hidden in woodland; cheetah can cross open grassland.", bestTime: "A sighting is never assured." },
];

const tips: TipData[] = [
  { title: "Dress in layers", text: "The crater rim can feel cool and the floor warmer. Wear comfortable layers so you can adjust after the descent.", icon: "sun" },
  { title: "Bring binoculars", text: "Some animals, including rhinos, may be distant. Binoculars help you observe without asking the guide to leave the permitted road.", icon: "binoculars" },
  { title: "Eat before departure", text: "The pick-up is early and lunch is later in the day. Have breakfast before leaving or confirm whether a snack is arranged.", icon: "clock" },
  { title: "Keep food covered", text: "Birds may approach picnic areas. Follow the site rules and keep your lunch packed away when you are not eating.", icon: "leaf" },
  { title: "Choose your seat", text: "Ask about seating when booking, especially if you have a preference. The private 4x4 is planned with a window seat for each guest.", icon: "car" },
  { title: "Ask your guide", text: "Questions about tracks and behaviour can make a quiet moment interesting. The guide can explain what is happening without promising what comes next.", icon: "compass" },
  { title: "Stay inside the vehicle", text: "On the crater floor, follow the park's vehicle rules and your guide's directions. Use only designated stops for breaks.", icon: "shield" },
  { title: "Prepare for winding roads", text: "The access roads curve and climb. If you are prone to motion sickness, ask your doctor or pharmacist about options before travel.", icon: "route" },
  { title: "Protect your face from dust", text: "A light scarf can help on dry, dusty sections. Store it where you can reach it without distracting the driver.", icon: "wind" },
  { title: "Bring a charger", text: "A vehicle charging point may be available, but confirm before travel and bring a power bank if you rely on your phone or camera.", icon: "camera" },
];

const links = [
  { title: "All day trips from Arusha", description: "Compare Ngorongoro, Manyara, Tarangire and Arusha National Park.", href: "/day-trips" },
  { title: "Lake Manyara day trip", description: "A shorter drive with forest, lakeshore and a village walk.", href: "/day-trips/lake-manyara" },
  { title: "Ngorongoro safari overview", description: "Explore the conservation area and its different landscapes.", href: "/safaris/ngorongoro" },
  { title: "Lake Manyara safari", description: "Compare Lake Manyara packages and overnight options.", href: "/safaris/lake-manyara" },
  { title: "Serengeti safari", description: "Explore the Serengeti regions and multi-day journeys.", href: "/safaris/serengeti" },
  { title: "Ngorongoro day safari package", description: "Review the itinerary, inclusions and estimate.", href: "/safaris/packages/ngorongoro-crater-day-safari" },
  { title: "Manyara and Ngorongoro two-day safari", description: "Add an overnight between the two parks.", href: "/safaris/packages/manyara-and-ngorongoro-2-day-safari" },
  { title: "Plan your safari", description: "Share your dates, group size and preferences.", href: "/plan-your-safari" },
  { title: "Request a written quote", description: "Ask the team to confirm availability and current fees.", href: "/book" },
];

const itinerary = getDayTripItinerary(dayPackage);
const clockStops = trip.clockStops.map((stop) => ({ ...stop }));
const twoDayItinerary = getDayTripItinerary(overnightPackage);

export default function NgorongoroCraterDayTripPage() {
  return (
    <main className="pb-20 md:pb-0">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        name: "Ngorongoro Crater day trip from Arusha",
        description: heroDescription,
        url: `${siteConfig.url}/day-trips/ngorongoro-crater`,
        image: `${siteConfig.url}/images/safaris/ngorongoro/crater-hero.webp`,
        itinerary: {
          "@type": "ItemList",
          itemListElement: dayPackage.itinerary.map((day) => ({
            "@type": "ListItem",
            position: day.day,
            name: day.title,
            description: day.activities.map((activity) => activity.text).join(" "),
          })),
        },
        offers: { "@type": "Offer", priceCurrency: "USD", price: dayPackage.pricing.priceFrom },
        provider: { "@type": "TravelAgency", name: siteConfig.shortName, url: siteConfig.url },
      }} />
      <DayTripHero
        eyebrow="MIST ON THE RIM, GOLD ON THE FLOOR"
        title="Ngorongoro Crater day trip: one of the world's largest intact calderas in one day"
        subtitle={heroDescription}
        image="/images/safaris/ngorongoro/crater-hero.webp"
        imageAlt="A view across the Ngorongoro crater landscape and surrounding highlands"
        scene="crater"
        breadcrumbs={[{ title: "Home", href: "/" }, { title: "Day Trips", href: "/day-trips" }, { title: "Ngorongoro Crater", href: "/day-trips/ngorongoro-crater" }]}
        badges={["About 12 to 14 hours", `From US$${dayPackage.pricing.priceFrom.toLocaleString()} per person`, "Private 4x4"]}
      />
      <DayTripSectionNav links={[
        { label: "Overview", href: "#overview" },
        { label: "One day or overnight", href: "#one-day" },
        { label: "Itinerary", href: "#itinerary" },
        { label: "Wildlife", href: "#wildlife" },
        { label: "Price", href: "#pricing" },
        { label: "Two-day option", href: "#overnight" },
        { label: "Tips", href: "#tips" },
        { label: "FAQs", href: "#faqs" },
      ]} />
      <DayTripAtGlance item={dayPackage} duration="About 12 to 14 hours door to door" difficulty="Easy walking, but a long day in a vehicle" bestTime="Year-round, with seasonal road and weather differences" location="Ngorongoro Conservation Area" />
      <Container className="mt-5">
        <Callout variant="note" title="At a glance: group estimate">
          From US${getPackagePrice(dayPackage, "comfort", "low", 6).toLocaleString()} per person sharing for six travellers, or US${getPackagePrice(dayPackage, "comfort", "low", 2).toLocaleString()} each for two travellers. These are modelled estimates, and the written quote confirms the current rate.
        </Callout>
      </Container>

      <section id="overview" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="text-eyebrow text-terracotta">UNDERSTAND THE PLACE</p>
            <h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">What is Ngorongoro Crater?</h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-earth">Ngorongoro Crater is the broad bowl left after a large volcano collapsed inward, and its floor now holds a remarkable mix of grassland, wetland, lake and woodland.</p>
            <p className="mt-4 leading-7 text-muted">A caldera is a large depression formed when the centre of a volcano collapses after an eruption or the movement of magma below it. The crater is roughly 260 square kilometres, with a steep wall rising around 600 metres above the floor. Those dimensions are approximate and the official descriptions may use different measurements. The rim is high enough to feel cool and misty on some mornings, while the grassland below can be much warmer.</p>
            <p className="mt-4 leading-7 text-muted">Water, grass and patches of forest support wildlife through the year. Grazing animals move across the open floor, while springs, streams and the lake bring birds and other animals into view. Lions and spotted hyenas may be seen near herds, and elephants are often associated with the Lerai forest. Black rhinos also live in the conservation area, although they are rarely seen and may be far away. The guide scans the landscape and explains what is visible, but no sighting is guaranteed.</p>
            <p className="mt-4 leading-7 text-muted">The crater sits inside the Ngorongoro Conservation Area, a protected area with special rules for wildlife and human activity. A national park is generally set aside primarily for conservation and visitors, while a conservation area can include a wider mix of uses and residents under its own regulations. Maasai pastoralists live and graze livestock in parts of the wider area, and visitors should follow local guidance and treat communities with respect.</p>
            <p className="mt-4 leading-7 text-muted">The crater has UNESCO World Heritage status, and it is widely known for its combination of scenery and wildlife. The exact wording of its listing and measurements should be checked against current official sources before travel. For a visitor, the practical point is that access, vehicle movements and time on the crater floor are managed, so your guide follows the current park rules.</p>
            <p className="mt-4 leading-7 text-muted">A crater-floor game drive means travelling by vehicle on designated tracks while looking for wildlife. It is not a walking safari. You remain in the vehicle except at approved stops, which helps protect both visitors and animals.</p>
          </div>
          {/* TODO(CONFIRM): verify caldera dimensions, rim height and UNESCO description before publication. */}
        </Container>
      </section>

      <section id="one-day" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="A LONG BUT POSSIBLE DAY" title="Can I do Ngorongoro in one day from Arusha?" subtitle="Yes, but expect an early start, a long road journey and a full day in the vehicle." />
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            <article className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
              <h3 className="font-heading text-2xl text-earth">The day-trip option</h3>
              <p className="mt-4 leading-7 text-muted">From Arusha, the crater is roughly 3 to 4 hours away by road each way, depending on stops and conditions. The day trip includes the return journey, entry arrangements, the descent and ascent roads, and several hours of game viewing on the crater floor. That makes it a demanding schedule even though walking is limited.</p>
              <p className="mt-3 leading-7 text-muted">Many guests enjoy seeing the crater in one day when their schedule is tight. It suits travellers who are comfortable with early starts and long drives, and who prefer to see one remarkable landscape rather than add another overnight stay. A quiet arrival in Arusha later that evening is normal for this itinerary.</p>
              <p className="mt-3 leading-7 text-muted">We would not recommend it for everyone. If you are sensitive to long drives, travelling with very young children, arriving from a long-haul flight the day before, or hoping to spend unhurried time photographing wildlife, staying nearby can make the experience more comfortable.</p>
            </article>
            <article className="rounded-3xl bg-forest p-6 text-cream shadow-card sm:p-8">
              <h3 className="font-heading text-2xl text-white">The overnight option</h3>
              <p className="mt-4 leading-7 text-cream/80">A night in Karatu or on the crater side splits the road travel over two days. You can visit Lake Manyara on day one, sleep near the highlands and start toward the crater earlier on day two. This avoids combining the whole Arusha to crater return drive with one game-drive day.</p>
              <p className="mt-3 leading-7 text-cream/80">For many guests, the overnight is the better choice because it adds time and lowers the pressure to rush. It also brings Lake Manyara into the journey, with a different mix of forest, woodland and lakeshore habitats.</p>
              <Link href="/safaris/packages/manyara-and-ngorongoro-2-day-safari" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-gold underline underline-offset-4">Compare the two-day option <ArrowRight aria-hidden="true" size={16} /></Link>
            </article>
          </div>
          <p className="mx-auto mt-5 max-w-5xl text-sm leading-6 text-muted">The best fit depends on your dates, energy, group and other travel plans. Share those details and we will explain the trade-offs before confirming a route.</p>
        </Container>
      </section>

      <section id="itinerary" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="INDICATIVE TIMING" title="What happens hour by hour?" subtitle="The following times help you picture the day. Gate arrangements, descent times and road conditions can change the schedule." />
          <div className="mx-auto mb-8 max-w-5xl">
            <DayClock stops={clockStops} label="Ngorongoro day clock" />
          </div>
          <ItineraryTimeline days={itinerary} />
          <Callout variant="note" title="Expect adjustments" className="mt-6">The guide may change the order of stops to match conditions, wildlife movement and park rules. The itinerary is a practical plan, not a promise of exact arrival times.</Callout>
        </Container>
      </section>

      <section id="wildlife" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="LOOK, LISTEN, LEARN" title="What will I see in the crater?" subtitle="The crater floor supports many species in a compact area, but wildlife is free to move and sightings change by day." />
          <SightingGuide items={wildlife} />
          <div className="mx-auto mt-8 max-w-4xl">
            <p className="leading-7 text-muted">The Big Five are lion, elephant, buffalo, rhino and leopard. The crater is one of the places where a day visitor may encounter several of them, but seeing four or all five is not guaranteed. Leopard can be especially difficult to spot, and black rhino sightings are rare and often distant. Your guide will not leave the permitted routes or pressure wildlife to approach.</p>
            <p className="mt-4 leading-7 text-muted">Giraffes are generally not found on the crater floor, though they occur elsewhere in the Ngorongoro Conservation Area. Species lists and local wildlife patterns can change, so treat this as a guide to what may be seen rather than a checklist of promises.</p>
          </div>
          {/* TODO(CONFIRM): verify current species guidance and the absence of giraffe on the crater floor with park sources. */}
        </Container>
      </section>

      <DayTripHowItWorks />

      <DayTripPriceSection
        item={dayPackage}
        title="How much does an Ngorongoro Crater day trip cost?"
        explanation={`The modelled price starts at US$${dayPackage.pricing.priceFrom.toLocaleString()} per person sharing for six travellers. The calculator shows the estimates for solo travellers and groups of two, four and six.`}
      />
      <section className="bg-cream py-12 md:py-16">
        <Container>
          <SectionHeading eyebrow="THE COST, IN CONTEXT" title="Why does the Ngorongoro price change by group size?" subtitle="Park and vehicle costs are part of the estimate, and larger groups share more of the fixed trip costs." />
          <div className="grid gap-4 md:grid-cols-3">
            <Callout variant="note" title="Entry and crater fees">The estimate includes the Ngorongoro Conservation Area entry and the crater descent and service fees. These charges are set by the authorities, can change and are confirmed in the written quote.</Callout>
            <Callout variant="note" title="Vehicle and guide">A private 4x4 and driver-guide are arranged for the long day. Their cost is shared across the group, which is why the per-person estimate falls as more travellers join.</Callout>
            <Callout variant="note" title="Solo travellers">One guest still needs a vehicle and guide for the full route. Sharing with another traveller can reduce the per-person cost when the group and dates work for you.</Callout>
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-sand bg-white">
            <table className="w-full min-w-[460px] text-left text-sm">
              <caption className="sr-only">Ngorongoro day-trip modelled estimate by group size</caption>
              <thead className="bg-forest text-cream"><tr><th scope="col" className="px-4 py-3">Group size</th><th scope="col" className="px-4 py-3">Estimated price per person</th></tr></thead>
              <tbody>
                {groupSizes.map((size) => <tr key={size} className="border-t border-sand"><th scope="row" className="px-4 py-3 font-semibold text-earth">{size === 1 ? "Solo" : `${size} travellers`}</th><td className="px-4 py-3 text-muted">US${getPackagePrice(dayPackage, "comfort", "low", size).toLocaleString()} per person sharing</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">The park entry and crater fees are included in the estimate, but exact fee amounts are not listed because authorities may update them. Your written quote confirms the current charges and final price.</p>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="THE DETAILS" title="What is included and what is not" subtitle="Each item below is checked against the package record and confirmed again in your proposal." />
          <DayTripIncludes item={dayPackage} />
          <Callout variant="tip" title="Travelling with children?" className="mt-6">Tell us their ages and we will adjust your quote. Child park fees are lower than adult fees, and the vehicle schedule can be discussed around your family.</Callout>
        </Container>
      </section>

      <section id="overnight" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="SLOW THE JOURNEY DOWN" title="Prefer to overnight? Add Lake Manyara" subtitle="The two-day safari pairs a Lake Manyara game drive with an overnight near Karatu or the crater side, followed by Ngorongoro the next morning." />
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <PackageCard
                slug={overnightPackage.slug}
                title={overnightPackage.name}
                days={overnightPackage.days}
                parks={overnightPackage.parks}
                summary={overnightPackage.hook}
                priceFrom={overnightPackage.pricing.priceFrom}
                image={{ src: overnightPackage.cardImage, alt: overnightPackage.cardAlt }}
                badge="2 days, 1 night"
                href="/safaris/packages/manyara-and-ngorongoro-2-day-safari"
              />
              <p className="mt-4 text-sm leading-6 text-muted">Comfort means a comfortable mid-range lodge. Luxury means a higher-end lodge with a more refined service level. The exact property is confirmed in your written quote; no property is promised here.</p>
              <p className="mt-3 text-sm leading-6 text-muted">The lower starting estimate is US${getPackagePrice(overnightPackage, "comfort", "low", 6).toLocaleString()} per person sharing for six travellers in Comfort during low season. The rate changes by tier, season and group size.</p>
            </div>
            <div>
              <DayClock stops={[
                { time: "07:00", title: "Lake Manyara", description: "Explore the forest and lakeshore on the first day." },
                { time: "16:00", title: "Overnight near Karatu", description: "Check in for the included full-board night in the confirmed tier." },
                { time: "06:00", title: "Early breakfast", description: "Start the second day near the crater rather than driving from Arusha." },
                { time: "08:00", title: "Crater game drive", description: "Descend for a morning game drive and picnic lunch." },
              ]} label="Two-day safari clock" />
              <div className="mt-7">
                <ItineraryTimeline days={twoDayItinerary} />
              </div>
            </div>
          </div>
          <div className="mt-8">
            <SectionHeading eyebrow="COMPARE YOUR ESTIMATE" title="Comfort or Luxury, low or peak season" subtitle="Select a month and group size in the calculator. Month-to-season mapping is indicative when dates cross a boundary." />
            <PackagePriceCalculator
              item={{ slug: overnightPackage.slug, name: overnightPackage.name, pricing: overnightPackage.pricing }}
              seasonByMonth={DAY_TRIP_SEASON_BY_MONTH}
            />
          </div>
        </Container>
      </section>

      <section className="bg-forest py-16 text-cream md:py-20">
        <Container>
          <SectionHeading eyebrow="WEATHER AND WILDLIFE" title="When is the best time to visit?" subtitle="The crater is open and rewarding through the year because wildlife lives here year-round. The feel of the day changes with weather, light and road conditions." tone="light" />
          <SeasonGrid data={seasonData} dark />
          <SeasonCards items={seasonData.cards} />
          <div className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-cream/80">
            <p>June to October and January to February are generally drier, and animals may concentrate near water. March to May can be greener and quieter, with mist and showers that may make some tracks muddy. November and December can bring short rains. A cool morning on the rim is possible in any month, and the first hours of the day often bring beautiful light and active wildlife.</p>
            <p className="mt-4">Season descriptions are general guidance, not a forecast. Ask us about your dates and we will check current conditions when preparing the quote.</p>
          </div>
        </Container>
      </section>

      <section id="tips" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PREPARE WELL" title="Tips for a good day in the crater" subtitle="Small choices can make a long day more comfortable. Your guide will give the current safety briefing before the drive." />
          <TipsGrid items={tips} />
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container className="grid gap-5 lg:grid-cols-2">
          <Callout variant="warning" title="Who should consider the overnight instead?">
            <p>If long drives make you uncomfortable, you have a back or motion concern, are travelling with young children, or want unhurried photography, ask about staying near the crater. The same applies if you will arrive in Tanzania after a long flight immediately before the safari. A rested start can make the experience more enjoyable.</p>
          </Callout>
          <Callout variant="safety" title="Responsible visiting">
            <p>Stay inside the vehicle where park rules require it, never feed wildlife, and do not ask the guide to approach animals too closely. If you meet Maasai residents or visit a community, ask before taking photographs and follow your guide&apos;s advice about respectful visits and fair payment.</p>
          </Callout>
        </Container>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-eyebrow text-terracotta">GOOD TO KNOW</p><h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">Ngorongoro day-trip questions</h2><p className="mt-4 leading-7 text-muted">For current fees and travel dates, ask for a written quote.</p></div>
          <FaqAccordion items={[...dayTripFaqs.ngorongoroDay]} jsonLd />
        </Container>
      </section>

      <DayTripReviewed />
      <RelatedLinks items={links} title="Explore more of northern Tanzania" limit={9} />
      <DayTripTrustCta
        title="Descend into the crater with us"
        description="Tell us when you are travelling, how many people are in your group and whether you prefer a day trip or an overnight. We will confirm current park fees and a realistic schedule."
        image={{ src: "/images/safaris/ngorongoro/crater-story.jpg", alt: "The crater rim and grassland in the Ngorongoro highlands" }}
        href={`/book?package=${encodeURIComponent(dayPackage.slug)}&type=safari`}
      />
      <DayTripMobileBar item={dayPackage} />
    </main>
  );
}
