import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Callout from "@/components/inner/Callout";
import FaqAccordion from "@/components/inner/FaqAccordion";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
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
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { dayTripFaqs } from "@/data/faqs";
import { DAY_TRIP_PACKAGES } from "@/data/day-trip-packages";
import { DAY_TRIPS, getDayTripItinerary } from "@/data/day-trips";
import { getPackagePrice } from "@/data/tarangire-packages";
import { siteConfig } from "@/data/site";
import type { SeasonData, SightingData, TipData } from "@/types/destination";
import { buildMetadata } from "@/lib/seo";

const description = "Explore Arusha National Park from Arusha by private 4x4 and on a ranger-led walking safari. See the itinerary, group prices, safety notes and what to bring.";
const heroDescription = "A short drive from Arusha brings you to forest, crater viewpoints, Mount Meru and the Momella Lakes. This private day trip combines a game drive with a guided walk led by an armed park ranger.";
const groupSizes = [1, 2, 4, 6] as const;

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Arusha National Park Day Trip: Walking Safari and Price",
    description,
    path: "/day-trips/arusha-national-park",
    image: "/images/day-trips/arusha-national-park.jpg",
    keywords: [
      "Arusha National Park day trip",
      "Arusha National Park walking safari",
      "Mount Meru day tour",
      "Momella Lakes day trip",
      "Arusha National Park price",
    ],
  }),
  robots: { index: true, follow: true },
};

function requirePackage(slug: string) {
  const item = DAY_TRIP_PACKAGES.find((candidate) => candidate.slug === slug);
  if (!item) throw new Error(`Missing day-trip package data for ${slug}.`);
  return item;
}

const dayPackage = requirePackage("arusha-national-park-day-trip");
const trip = DAY_TRIPS.find((item) => item.slug === "arusha-national-park");
if (!trip) throw new Error("Missing Arusha National Park day-trip hub data.");

const groupRates = groupSizes.map((size) => getPackagePrice(dayPackage, "comfort", "low", size));
const itinerary = getDayTripItinerary(dayPackage);
const clockStops = trip.clockStops.map((stop) => ({ ...stop }));

const seasonData: SeasonData = {
  caption: "Indicative Arusha National Park conditions by month",
  rows: [
    { label: "Forest wildlife", months: ["good", "good", "good", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
    { label: "Mountain views", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
    { label: "Walking conditions", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
  ],
  cards: [
    { range: "June to October", title: "Drier trails", text: "The drier months can make walking conditions easier and may offer clearer views toward Mount Meru and, on clear days, Kilimanjaro.", icon: "sun" },
    { range: "January to February", title: "Clearer spells", text: "Mornings may bring open views, although clouds and mountain visibility change from day to day.", icon: "mountain" },
    { range: "March to May", title: "Green forest", text: "The landscape is lush and birdlife is active. Rain can affect trail conditions and the timing of the walk.", icon: "leaf" },
    { range: "November to December", title: "Variable weather", text: "Short rains may pass through. Confirm current conditions and suitable footwear before your visit.", icon: "bird" },
  ],
};

const sightings: SightingData[] = [
  { name: "Giraffe", outlook: "Likely", where: "Open grassland and woodland edges.", bestTime: "Look across the plains during the game drive." },
  { name: "Cape buffalo", outlook: "Likely", where: "Grassland, forest edges and wet areas.", bestTime: "Keep a respectful distance from the vehicle." },
  { name: "Black-and-white colobus monkeys", outlook: "Possible", where: "High in the forest canopy.", bestTime: "Look up quietly along forest roads." },
  { name: "Blue monkeys", outlook: "Possible", where: "Forest canopy and shaded edges.", bestTime: "Early in the day and in quieter areas." },
  { name: "Warthogs and zebra", outlook: "Possible", where: "Open clearings and grassland.", bestTime: "Across the game-drive route." },
  { name: "Hippos", outlook: "Possible", where: "Water and marshy edges around the Momella Lakes.", bestTime: "View only from approved places." },
  { name: "Waterbirds", outlook: "Seasonal", where: "The Momella Lakes and wetland margins.", bestTime: "Bring binoculars for distant birds." },
  { name: "Flamingos", outlook: "Seasonal", where: "The lakes when water and food conditions suit.", bestTime: "Numbers change with lake conditions." },
  { name: "Elephants", outlook: "Uncertain", where: "Forest and woodland areas.", bestTime: "A sighting is possible but not assured." },
  { name: "Lions", outlook: "Uncommon", where: "The park's forest and open areas.", bestTime: "Do not plan the day around a sighting." },
];

const tips: TipData[] = [
  { title: "Follow the ranger", text: "Stay with the walking group, keep the line and follow every instruction. The ranger chooses the route and pace according to conditions.", icon: "compass" },
  { title: "Wear closed shoes", text: "Choose comfortable shoes with grip for uneven ground. The ranger will advise whether the trail is suitable on the day.", icon: "route" },
  { title: "Pack light layers", text: "Forest shade and changing weather can feel cool, while open areas are warmer. A light waterproof layer is useful in rainy months.", icon: "sun" },
  { title: "Bring binoculars", text: "The Momella Lakes and forest canopy reward patient observation. Binoculars can help you view birds and monkeys without getting closer.", icon: "binoculars" },
  { title: "Use sun protection", text: "Carry a hat and sunscreen for exposed parts of the game drive and walking route.", icon: "sun" },
  { title: "Keep food packed away", text: "Do not feed wildlife. Keep food in the vehicle or at the designated picnic place and follow your guide's directions.", icon: "leaf" },
  { title: "Ask about canoeing", text: "Canoeing is not part of the standard package. It depends on water, park arrangements and availability, so confirm the extra cost before travel.", icon: "bird" },
];

const related = [
  { title: "All day trips from Arusha", description: "Compare park visits, drive times and group rates.", href: "/day-trips" },
  { title: "Materuni waterfall and coffee", description: "Hike and join a village coffee ceremony near Moshi.", href: "/day-trips/materuni-waterfalls-and-coffee" },
  { title: "Lake Duluti canoeing", description: "Paddle a calm crater lake and walk in the forest.", href: "/day-trips/lake-duluti-canoeing" },
  { title: "Maasai boma cultural visit", description: "Arrange a respectful homestead visit near Arusha.", href: "/day-trips/maasai-boma-cultural-tour" },
  { title: "Lake Manyara day trip", description: "Explore groundwater forest, lakeshore and Mto wa Mbu.", href: "/day-trips/lake-manyara" },
  { title: "Ngorongoro Crater day trip", description: "See what the long crater-floor day involves.", href: "/day-trips/ngorongoro-crater" },
  { title: "Tarangire day safari", description: "Spend a full day among baobabs and river country.", href: "/safaris/packages/tarangire-day-safari" },
  { title: "Mount Meru", description: "Learn about the multi-day climb, a different experience from this day trip.", href: "/kilimanjaro/mount-meru" },
  { title: "Kilimanjaro climb and safari", description: "Combine a climb with a northern Tanzania safari.", href: "/kilimanjaro/climb-and-safari" },
  { title: "Request a quote", description: "Confirm the current price, ranger and walking details.", href: "/book" },
];

export default function ArushaNationalParkDayTripPage() {
  return (
    <main className="pb-20 md:pb-0">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        name: "Arusha National Park day trip and walking safari",
        description: heroDescription,
        url: `${siteConfig.url}/day-trips/arusha-national-park`,
        image: `${siteConfig.url}/images/day-trips/arusha-national-park.jpg`,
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
        eyebrow="FOREST, CRATER AND MOUNTAIN AIR"
        title="Arusha National Park day trip: explore Mount Meru's foothills on foot and by 4x4"
        subtitle={heroDescription}
        image="/images/day-trips/arusha-national-park.jpg"
        imageAlt="Mount Meru rises above the forest and open landscape of Arusha National Park"
        scene="meru"
        breadcrumbs={[
          { title: "Home", href: "/" },
          { title: "Day Trips", href: "/day-trips" },
          { title: "Arusha National Park", href: "/day-trips/arusha-national-park" },
        ]}
        badges={["About 7 to 9 hours", `From US$${dayPackage.pricing.priceFrom.toLocaleString()} per person`, "Ranger-led walk"]}
      />
      <DayTripSectionNav links={[
        { label: "Overview", href: "#overview" },
        { label: "Walking safari", href: "#walking-safari" },
        { label: "Itinerary", href: "#itinerary" },
        { label: "Wildlife", href: "#wildlife" },
        { label: "Included", href: "#included" },
        { label: "Price", href: "#pricing" },
        { label: "Best time", href: "#best-time" },
        { label: "Tips", href: "#tips" },
        { label: "FAQs", href: "#faqs" },
      ]} />
      <DayTripAtGlance item={dayPackage} duration="About 7 to 9 hours door to door" difficulty="Moderate, with a guided walk" bestTime="Year-round; drier months may bring clearer mountain views" location="Arusha National Park, near Arusha" />
      <Container className="mt-5">
        <Callout variant="note" title="At a glance: group estimate">
          From US${dayPackage.pricing.priceFrom.toLocaleString()} per person sharing for six travellers. The saved package rates are US${groupRates[0].toLocaleString()} for one, US${groupRates[1].toLocaleString()} each for two, US${groupRates[2].toLocaleString()} each for four and US${groupRates[3].toLocaleString()} each for six.
        </Callout>
      </Container>

      <section id="overview" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="text-eyebrow text-terracotta">A DIFFERENT KIND OF SAFARI DAY</p>
            <h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">What is Arusha National Park like?</h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-earth">Arusha National Park is a varied landscape close to town, where forest, open grassland, crater viewpoints and the Momella Lakes sit beneath Mount Meru.</p>
            <p className="mt-4 leading-7 text-muted">The park is much smaller and closer to Arusha than the classic northern-circuit destinations, but the scenery changes as you move through it. The forested slopes of Mount Meru give way to clearings and grassland, while Ngurdoto Crater forms a steep-sided bowl in the park. Viewpoints look into the crater from above; this itinerary does not descend to its floor.</p>
            <p className="mt-4 leading-7 text-muted">The Momella Lakes are a group of shallow alkaline lakes. Their colours and birdlife change with the light, water levels and season. Flamingos may be present when conditions suit, but their numbers vary. The lakes are also a place to look for waterbirds and, from approved viewing areas, hippos.</p>
            <p className="mt-4 leading-7 text-muted">Arusha National Park is one of the few places in Tanzania where a day visitor can combine a vehicle game drive with a ranger-led walking safari. The walk is a guided experience on an approved route, not a hike to the summit of Mount Meru. An armed park ranger accompanies the walking group and gives a safety briefing before setting out.</p>
            <p className="mt-4 leading-7 text-muted">A game drive means observing wildlife from a vehicle on permitted tracks. On this itinerary, the vehicle section is paired with time on foot, so the day offers two ways to experience the landscape. Wildlife is free to move, and the guide cannot guarantee any particular sighting.</p>
          </div>
        </Container>
      </section>

      <section id="walking-safari" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="ON FOOT WITH A PARK RANGER" title="What is the walking safari like?" subtitle="A ranger-led walk adds a closer look at the surroundings, with safety and group instructions setting the pace." align="left" />
            <p className="leading-7 text-muted">After the game drive, the armed ranger briefs the group on where to walk, how to stay together and what to do if wildlife is nearby. Follow the ranger&apos;s instructions at all times, walk quietly and do not move ahead of the group. The route and duration depend on park conditions, the ranger&apos;s decision and your confirmed itinerary.</p>
            <p className="mt-4 leading-7 text-muted">Walking is not a way to approach animals. The ranger chooses a route that is appropriate for the conditions and manages the group&apos;s distance. If the ranger changes or shortens the walk, that is part of responsible wildlife management, not a service failure.</p>
            <p className="mt-4 leading-7 text-muted">Tell us about mobility needs, health considerations or the ages of children before booking. We can check current park rules and whether the walk is a good fit for your group. Canoeing on the Momella Lakes is a separate optional activity and is not included in the standard package.</p>
            <p className="mt-4 leading-7 text-muted">This day trip should not be confused with climbing Mount Meru. A Mount Meru climb is a multi-day mountain trek with a separate route, preparation and permit arrangements. See our <Link href="/kilimanjaro/mount-meru" className="font-semibold text-terracotta underline">Mount Meru climbing guide</Link> if that is what you have in mind.</p>
          </div>
          <Callout variant="safety" title="The ranger leads the walk">
            Stay with the group, keep quiet and follow the ranger&apos;s directions. Do not feed, touch or approach wildlife, and do not walk away from the guide or ranger.
          </Callout>
        </Container>
      </section>

      <section id="itinerary" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="A SHORT DRIVE, A FULL DAY" title="What happens hour by hour?" subtitle="The schedule below follows the existing package itinerary. The ranger sets the walking route, and weather or park conditions may change the order." />
          <div className="mx-auto mb-8 max-w-5xl">
            <DayClock stops={clockStops} label="Arusha National Park day clock" />
          </div>
          <ItineraryTimeline days={itinerary} />
          <Callout variant="note" title="Canoeing is optional" className="mt-6">
            Canoeing is not included in this package. It depends on lake and park conditions, so ask us to confirm availability and price for your travel date.
          </Callout>
        </Container>
      </section>

      <section id="wildlife" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="LOOK UP, THEN LOOK OUT" title="What wildlife might I see?" subtitle="The park is known for scenery, giraffe, buffalo, forest monkeys and birds. Sightings vary and no animal encounter is guaranteed." />
          <SightingGuide items={sightings} />
          <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-muted">Mount Kilimanjaro may be visible on a clear day, but cloud and weather affect visibility. The park&apos;s distinctive volcanic landscape and Mount Meru are there regardless of whether a distant mountain view opens up. Ask your guide about the habitat around you rather than planning the day around one animal or one view.</p>
        </Container>
      </section>

      <DayTripHowItWorks />

      <section id="included" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="THE DETAILS" title="What is included and what is not" subtitle="The following items come from the day-trip package record. The written proposal confirms the final details." />
          <DayTripIncludes item={dayPackage} />
        </Container>
      </section>

      <DayTripPriceSection
        item={dayPackage}
        title="How much does an Arusha National Park day trip cost?"
        explanation={`The modelled package estimate starts at US$${dayPackage.pricing.priceFrom.toLocaleString()} per person sharing for six travellers. Rates for one, two, four and six travellers are shown in the calculator.`}
      />
      <section className="bg-sand py-12 md:py-16">
        <Container>
          <SectionHeading eyebrow="GROUP RATE GUIDE" title="What changes the price?" subtitle="The private vehicle, park entry and ranger-led walk are included in the saved package estimate. Canoeing is separate." />
          <div className="mx-auto max-w-3xl overflow-x-auto rounded-2xl border border-sand bg-white">
            <table className="w-full min-w-[420px] text-left text-sm">
              <caption className="sr-only">Arusha National Park modelled day-trip estimate by group size</caption>
              <thead className="bg-forest text-cream"><tr><th scope="col" className="px-4 py-3">Group size</th><th scope="col" className="px-4 py-3">Estimated price per person</th></tr></thead>
              <tbody>
                {groupSizes.map((size, index) => <tr key={size} className="border-t border-sand">
                  <th scope="row" className="px-4 py-3 font-semibold text-earth">{size === 1 ? "Solo" : `${size} travellers`}</th>
                  <td className="px-4 py-3 text-muted">US${groupRates[index].toLocaleString()} per person sharing</td>
                </tr>)}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-muted">These are modelled estimates from the existing package rate table, not a supplier-confirmed quote. Park and ranger fees can change. Your written quote confirms the current rate and any optional activity charges.</p>
        </Container>
      </section>

      <section id="best-time" className="scroll-mt-32 bg-forest py-16 text-cream md:py-20">
        <Container>
          <SectionHeading eyebrow="MOUNTAIN WEATHER AND LAKE LIFE" title="When is the best time to visit?" subtitle="The park can be visited year-round. Drier conditions may help with walking and views, while the forest stays rewarding in every season." tone="light" />
          <SeasonGrid data={seasonData} dark />
          <SeasonCards items={seasonData.cards} />
          <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-cream/80">June to October is generally drier and may offer clearer mountain views. January and February can also have clear spells, but visibility changes daily. March to May is greener and wetter, so walking routes may be affected by rain. Flamingos depend on lake conditions and should be treated as a seasonal possibility, not a guarantee.</p>
        </Container>
      </section>

      <section id="tips" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PRACTICAL PREPARATION" title="What should I bring?" subtitle="Pack for time in the vehicle, a picnic stop and a guided walk." />
          <TipsGrid items={tips} />
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="GOOD FOR A SHORT STAY" title="Is Arusha National Park right for my free day?" subtitle="It is a convenient choice when you want a nearby wildlife day with a guided walk." align="left" />
          <p className="leading-7 text-muted">This park can work well for travellers with limited time in Arusha, families seeking a shorter drive, and Kilimanjaro climbers who want a nearby nature day before or after their climb. The included ranger-led walk makes it different from a vehicle-only safari, and the combination of forest, crater viewpoints and lakes creates a varied outing close to town.</p>
          <p className="mt-4 leading-7 text-muted">Consider how you feel after a mountain climb before choosing a walking activity. If you want a gentler recovery day, ask whether the walk can be adjusted or whether a vehicle-focused visit is more suitable. A full climb of Mount Meru is a separate multi-day expedition; this day trip does not include that climb.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/kilimanjaro/mount-meru" className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">Read about Mount Meru</Link>
            <Link href="/day-trips/lake-manyara" className="inline-flex min-h-11 items-center rounded-full border border-earth/20 px-5 font-semibold text-earth">Compare Lake Manyara</Link>
          </div>
        </Container>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-eyebrow text-terracotta">GOOD TO KNOW</p>
            <h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">Arusha National Park day-trip questions</h2>
            <p className="mt-4 leading-7 text-muted">Share your group size, ages and activity preferences so we can confirm current arrangements.</p>
          </div>
          <FaqAccordion items={[...dayTripFaqs.arushaNpDay]} jsonLd />
        </Container>
      </section>

      <DayTripReviewed />
      <RelatedLinks items={related} title="Explore more northern Tanzania trips" limit={7} />
      <DayTripTrustCta
        title="Walk into the forest with a ranger"
        description="Tell us your travel date and group details. We will confirm park entry, the walking arrangement and the current estimate before you decide."
        image={{ src: "/images/day-trips/arusha-national-park.jpg", alt: "Mount Meru and forest scenery in Arusha National Park" }}
        href={`/book?package=${encodeURIComponent(dayPackage.slug)}&type=safari`}
      />
      <DayTripMobileBar item={dayPackage} />
    </main>
  );
}
