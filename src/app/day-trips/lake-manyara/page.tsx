import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Callout from "@/components/inner/Callout";
import FaqAccordion from "@/components/inner/FaqAccordion";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import RelatedLinks from "@/components/inner/RelatedLinks";
import { ExperienceCards, SeasonCards, SeasonGrid, SightingGuide, TipsGrid } from "@/components/destinations/Editorial";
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
import SectionHeading from "@/components/ui/SectionHeading";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import { dayTripFaqs } from "@/data/faqs";
import { DAY_TRIPS, getDayTripItinerary, getDayTripPackage } from "@/data/day-trips";
import { getPackagePrice } from "@/data/tarangire-packages";
import { siteConfig } from "@/data/site";
import type { SeasonData, SightingData, TipData } from "@/types/destination";
import { buildMetadata } from "@/lib/seo";

const SEO_KEYWORDS = [
  "Lake Manyara day trip",
  "Lake Manyara day safari",
  "Lake Manyara tree climbing lions",
  "one day Lake Manyara from Arusha",
  "Lake Manyara National Park day tour",
  "Mto wa Mbu",
] as const;

const description = "Lake Manyara in one day: forest, hippos and seasonal flamingos. Full itinerary, private 4x4 prices by group size, best time and honest tips.";
const heroDescription = "Lake Manyara is a compact park at the foot of the Rift Valley escarpment, with groundwater forest, woodland and an alkaline lake. About two hours from Arusha, it offers a varied day without the longer drive to Ngorongoro.";
const groupSizes = [1, 2, 4, 6] as const;

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Lake Manyara Day Trip from Arusha: Itinerary and Price",
    description,
    path: "/day-trips/lake-manyara",
    image: "/images/lake-manyara/day-safari-hero.jpg",
    keywords: [...SEO_KEYWORDS],
  }),
  robots: { index: true, follow: true },
};

function requirePackage(slug: string) {
  const item = getDayTripPackage(slug);
  if (!item) throw new Error(`Missing day-trip package data for ${slug}.`);
  return item;
}

const dayPackage = requirePackage("lake-manyara-day-safari");
const groupRates = groupSizes.map((size) => getPackagePrice(dayPackage, "comfort", "low", size));
const trip = DAY_TRIPS.find((item) => item.slug === "lake-manyara");
if (!trip) throw new Error("Missing Lake Manyara day-trip hub data.");
const itinerary = getDayTripItinerary(dayPackage);
const clockStops = trip.clockStops.map((stop) => ({ ...stop }));

const seasonData: SeasonData = {
  caption: "Indicative Lake Manyara conditions by month",
  rows: [
    { label: "Forest wildlife", months: ["good", "good", "good", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "good", "good"] },
    { label: "Lake birdlife", months: ["good", "good", "good", "good", "good", "good", "good", "good", "good", "good", "good", "good"] },
    { label: "Track conditions", months: ["good", "good", "quiet", "quiet", "quiet", "good", "peak", "peak", "peak", "peak", "quiet", "good"] },
  ],
  cards: [
    { range: "June to October", title: "Drier tracks", text: "Dry-season tracks can make wildlife easier to look for, and the escarpment views may be clearer.", icon: "sun" },
    { range: "March to May", title: "Lush forest", text: "The green season can bring rich scenery and birdlife, but rain may make some tracks muddy.", icon: "leaf" },
    { range: "November to December", title: "Short rains", text: "Birdlife and lake conditions change through the season. Ask us about the latest conditions for your dates.", icon: "bird" },
    { range: "All year", title: "Changing lake", text: "Water levels shift with rainfall, affecting the lakeshore and the birds that use it.", icon: "bird" },
  ],
};

const sightings: SightingData[] = [
  { name: "Elephants", outlook: "Very likely", where: "Groundwater forest and woodland edges.", bestTime: "Early and late game-drive hours." },
  { name: "Olive baboons", outlook: "Very likely", where: "Forest clearings, road edges and picnic areas.", bestTime: "Keep food covered at all times." },
  { name: "Blue monkeys", outlook: "Likely", where: "Canopy and forest edges.", bestTime: "Look upward while moving slowly." },
  { name: "Giraffe", outlook: "Likely", where: "Open woodland and the floodplain.", bestTime: "During the game drive." },
  { name: "Buffalo, zebra and wildebeest", outlook: "Likely", where: "Woodland edges, grassland and floodplain.", bestTime: "Across the day." },
  { name: "Hippos", outlook: "Very likely", where: "The Hippo Pool viewing area.", bestTime: "At the designated stop." },
  { name: "Birds", outlook: "Many species", where: "Forest, lake edge and open areas.", bestTime: "Bring binoculars for small or distant birds." },
  { name: "Flamingos and pelicans", outlook: "Seasonal", where: "The lake when water and food conditions suit.", bestTime: "Numbers change through the year." },
  { name: "Tree-climbing lions", outlook: "Possible", where: "Acacia branches and shaded woodland.", bestTime: "They can be hidden or away from the road." },
  { name: "Leopard", outlook: "Rare", where: "Thicker cover and trees.", bestTime: "A sighting is not assured." },
];

const tips: TipData[] = [
  { title: "Leave early", text: "The morning is cooler, and an early start leaves time for the full loop and the village walk listed in your package.", icon: "clock" },
  { title: "Bring binoculars", text: "Birds can be small or far across the lake. Binoculars help you observe without disturbing wildlife.", icon: "binoculars" },
  { title: "Protect your food", text: "Baboons are clever around picnic areas. Keep bags closed, do not feed them and follow the guide's advice.", icon: "shield" },
  { title: "Use sun protection", text: "A hat and sunscreen help on open lakeshore sections, even when the forest feels cool.", icon: "sun" },
  { title: "Choose neutral clothing", text: "Neutral colours are practical in woodland. Use insect repellent and ask the guide about current local conditions.", icon: "leaf" },
  { title: "Carry small cash", text: "Keep optional spending and tips separate from park fees. Your written quote explains what is included.", icon: "wallet" },
  { title: "Stay with your guide", text: "Use designated stops and follow the guide's instructions around wildlife and picnic areas.", icon: "compass" },
];

const experiences = [
  { title: "Mto wa Mbu village walk", tags: ["Included in this package", "Culture"], text: "A guided walk through a busy village area can add context to the landscapes around the park. The day package includes a local guide and a short visit; ask about a longer cultural itinerary.", image: "/images/destinations/lake-manyara.jpeg", imageAlt: "A guided cultural visit in northern Tanzania", href: "/safaris/lake-manyara" },
  { title: "Forest or canopy walk", tags: ["Ask us what is available"], text: "Walk options depend on park rules, current operations and your dates. Ask us to confirm what is available before planning around an activity.", image: "/images/safaris/hub/lake-manyara.jpeg", imageAlt: "Green forest beside Lake Manyara", href: "/safaris/lake-manyara" },
  { title: "Picnic by the Hippo Pool", tags: ["Included lunch stop"], text: "A designated viewpoint offers a place to pause, eat and watch the water from a safe distance. Follow the site rules and keep food covered.", image: "/images/safaris/hub/lake-manyara.jpeg", imageAlt: "The Lake Manyara lakeshore in soft light", href: "/safaris/packages/lake-manyara-day-safari" },
  { title: "Rift Valley viewpoint", tags: ["When time allows"], text: "A viewpoint stop on the road can reveal the escarpment and valley below. Traffic, weather and the schedule determine whether there is time to stop.", image: "/images/safaris/hub/ngorongoro.jpeg", imageAlt: "The Rift Valley escarpment above northern Tanzania", href: "/safaris/lake-manyara" },
  { title: "Night drive on an overnight", tags: ["Optional, confirm first"], text: "Some overnight itineraries may offer a night drive, subject to park rules and availability. Compare the overnight and adventure packages before asking us to confirm.", image: "/images/safaris/hub/lake-manyara.jpeg", imageAlt: "Evening light over the Lake Manyara landscape", href: "/safaris/packages/lake-manyara-overnight-escape" },
];

const related = [
  { title: "All day trips from Arusha", description: "Compare the four day-trip options and group rates.", href: "/day-trips" },
  { title: "Ngorongoro Crater day trip", description: "Read about the long day and overnight alternative.", href: "/day-trips/ngorongoro-crater" },
  { title: "Arusha National Park day trip", description: "Compare the ranger-led walking safari and shorter drive.", href: "/day-trips/arusha-national-park" },
  { title: "Lake Manyara safari", description: "Explore park information and longer journeys.", href: "/safaris/lake-manyara" },
  { title: "Lake Manyara day safari package", description: "See the full package itinerary and estimate.", href: "/safaris/packages/lake-manyara-day-safari" },
  { title: "Lake Manyara overnight escape", description: "Add an overnight stay near the park.", href: "/safaris/packages/lake-manyara-overnight-escape" },
  { title: "Manyara and Ngorongoro two-day safari", description: "Visit both parks with one full-board night.", href: "/safaris/packages/manyara-and-ngorongoro-2-day-safari" },
  { title: "Tarangire safari", description: "Explore baobab country and an elephant day trip.", href: "/safaris/tarangire" },
  { title: "Request a quote", description: "Confirm the current price for your group and dates.", href: "/book" },
];

export default function LakeManyaraDayTripPage() {
  return (
    <main className="pb-20 md:pb-0">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        name: "Lake Manyara day trip from Arusha",
        description: heroDescription,
        url: `${siteConfig.url}/day-trips/lake-manyara`,
        image: `${siteConfig.url}/images/lake-manyara/day-safari-hero.jpg`,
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
        eyebrow="GREEN FOREST AND SHIMMERING LAKE"
        title="Lake Manyara day trip: forest, hippos, baboons and the tree-climbing lions"
        subtitle={heroDescription}
        image="/images/safaris/hub/lake-manyara.jpeg"
        imageAlt="Elephants move through the cool groundwater forest of Lake Manyara National Park"
        scene="forest"
        breadcrumbs={[{ title: "Home", href: "/" }, { title: "Day Trips", href: "/day-trips" }, { title: "Lake Manyara", href: "/day-trips/lake-manyara" }]}
        badges={["About 9 to 11 hours", `From US$${dayPackage.pricing.priceFrom.toLocaleString()} per person`, "Private 4x4"]}
      />
      <DayTripSectionNav links={[
        { label: "Overview", href: "#overview" },
        { label: "Itinerary", href: "#itinerary" },
        { label: "Wildlife", href: "#wildlife" },
        { label: "Included", href: "#included" },
        { label: "Price", href: "#pricing" },
        { label: "Experiences", href: "#experiences" },
        { label: "Best time", href: "#best-time" },
        { label: "Tips", href: "#tips" },
        { label: "FAQs", href: "#faqs" },
      ]} />
      <DayTripAtGlance item={dayPackage} duration="About 9 to 11 hours door to door" difficulty="Easy" bestTime="Year-round, with changing lake and track conditions" location="Lake Manyara National Park and Mto wa Mbu" />
      <Container className="mt-5">
        <Callout variant="note" title="At a glance: group estimate">
          From US${dayPackage.pricing.priceFrom.toLocaleString()} per person sharing for six travellers. The existing package rates are US${groupRates[0].toLocaleString()} for one, US${groupRates[1].toLocaleString()} each for two, US${groupRates[2].toLocaleString()} each for four and US${groupRates[3].toLocaleString()} each for six.
        </Callout>
      </Container>

      <section id="overview" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-4xl">
            <p className="text-eyebrow text-terracotta">A SMALL PARK WITH MANY HABITATS</p>
            <h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">What is Lake Manyara National Park?</h2>
            <p className="mt-5 text-lg font-semibold leading-8 text-earth">Lake Manyara is a compact park where groundwater forest, open woodland, floodplain and a shallow alkaline lake sit beneath the Rift Valley escarpment.</p>
            <p className="mt-4 leading-7 text-muted">The groundwater forest near the entrance is fed by water that seeps from the escarpment and flows through the soil. That steady moisture supports tall trees and cool shade, even when surrounding areas feel dry. As you travel farther into the park, the forest opens into acacia woodland and then broader floodplain, so the view changes over a relatively short route.</p>
            <p className="mt-4 leading-7 text-muted">The lake is shallow and alkaline, which means its water contains dissolved salts. Its size and shoreline shift with rainfall and evaporation. Those changing conditions influence the birds that feed there, including flamingos and pelicans when conditions suit. Numbers can vary widely, so bird sightings are seasonal rather than guaranteed.</p>
            <p className="mt-4 leading-7 text-muted">Lake Manyara sits beside Mto wa Mbu, a lively market village whose Swahili name is often translated as &quot;River of Mosquitoes&quot;. People from many communities live and farm in the area. The day-trip package includes a short guided village walk after the park visit, giving you a chance to see local activity with a guide who can explain the visit respectfully.</p>
            <p className="mt-4 leading-7 text-muted">The park is known for elephants, primates and its varied habitats. Baboons can be close to roads and picnic stops, while blue monkeys are more often noticed in the forest canopy. Hippos use the water and designated viewing areas. Lions sometimes rest in trees, which is an unusual behaviour that made the park famous, but finding one depends on luck, timing and where the animals are resting.</p>
            <p className="mt-4 leading-7 text-muted">A game drive is a guided trip through a park by vehicle, with stops and slow observation along permitted tracks. You do not need to walk far to experience Manyara, although the itinerary may include brief walks at approved places. The private vehicle lets your group keep a flexible pace while the guide explains what is around you.</p>
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="A FAMOUS POSSIBILITY" title="Will I see the tree-climbing lions?" subtitle="Possibly, but the lions are never guaranteed and can be hard to find." align="left" />
            <p className="leading-7 text-muted">Lake Manyara is famous for lions that sometimes rest in trees. A lion may be high on a branch, partly hidden by leaves, or away from the road entirely. Your guide knows the park and will check suitable areas, but no one can promise that an animal will be visible on a particular day.</p>
            <p className="mt-4 leading-7 text-muted">Why a lion rests in a tree on a particular day is not predictable. Your guide may discuss possible explanations, but the behaviour cannot be caused or guaranteed. It is best to enjoy the forest and other wildlife as part of the day.</p>
            <p className="mt-4 leading-7 text-muted">If you do see a lion in a tree, give it space and time. Stay in the vehicle, keep your voice low and let the guide position the vehicle only where park rules allow. A respectful, brief view is better for the animal than trying to get close.</p>
          </div>
          <div className="day-trip-card-media relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-forest via-gold to-terracotta shadow-card">
            {/* IMAGE BRIEF: Placeholder forest subject, descriptive alt text, SmartImage gradient and grain fallback. */}
            <SmartImage src="/images/safaris/hub/lake-manyara.jpeg" alt="Green forest canopy and light near Lake Manyara" sizes="(max-width: 1024px) 100vw, 40vw" fill className="object-cover" />
          </div>
        </Container>
      </section>

      <section id="itinerary" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="THE EXISTING PACKAGE ITINERARY" title="What happens hour by hour?" subtitle="The itinerary below comes from the Lake Manyara day-safari package. Exact times can change with road, weather and park conditions." />
          <div className="mx-auto mb-8 max-w-5xl">
            <DayClock stops={clockStops} label="Lake Manyara day clock" />
          </div>
          <ItineraryTimeline days={itinerary.map((day) => ({
            ...day,
            image: { src: "/images/safaris/hub/lake-manyara.jpeg", alt: "Lake Manyara groundwater forest and escarpment" },
          }))} />
          {/* TODO(CONFIRM): verify route distances, drive times, gate hours and the current Hippo Pool viewing arrangements. */}
        </Container>
      </section>

      <section id="wildlife" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="FOREST, WATER AND OPEN COUNTRY" title="What will I see?" subtitle="The park's habitats bring different wildlife into view. The likelihood labels are guidance only, not a promise." />
          <SightingGuide items={sightings} />
          <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-muted">Lake Manyara has varied birdlife, and the species present change with season and lake conditions. Bring binoculars if you enjoy birding, and ask your guide to pause when it is safe to do so. Flamingos and pelicans depend on lake and food conditions, while lions and leopards are less predictable than the forest monkeys and baboons.</p>
        </Container>
      </section>

      <DayTripHowItWorks />

      <section id="included" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="THE DETAILS" title="What is included and what is not" subtitle="The package record lists the following items. Your written proposal confirms the final details for your dates." />
          <DayTripIncludes item={dayPackage} />
        </Container>
      </section>

      <DayTripPriceSection
        item={dayPackage}
        title="How much does a Lake Manyara day trip cost?"
        explanation={`The existing package estimate starts at US$${dayPackage.pricing.priceFrom.toLocaleString()} per person sharing for six travellers. The calculator shows the saved rate table for solo travellers and groups of two, four and six.`}
      />
      <section className="bg-cream py-12 md:py-16">
        <Container className="grid gap-5 md:grid-cols-2">
          <Callout variant="note" title="What shapes the estimate?">
            The listed price includes park entry, the private vehicle and driver-guide, lunch and the Mto wa Mbu walk described in the package. The written quote confirms each item and the current fees.
          </Callout>
          <Callout variant="tip" title="Why does the rate fall with more travellers?">
            The vehicle and guide are shared across your group, so the per-person cost is usually lower when more people travel together. Solo travellers pay more because the same vehicle still needs to be arranged for one person.
          </Callout>
        </Container>
      </section>

      <section id="experiences" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="MORE THAN A GAME DRIVE" title="What else can I add?" subtitle="The included day is already varied. These ideas depend on park rules, timing and current availability, so ask us before making plans around them." />
          <ExperienceCards items={experiences} />
          <p className="mt-6 text-center text-sm text-muted">For a slower pace, see the <Link href="/safaris/packages/lake-manyara-overnight-escape" className="font-semibold text-terracotta underline">Lake Manyara Overnight Escape</Link> or the <Link href="/safaris/packages/lake-manyara-adventure-culture-safari" className="font-semibold text-terracotta underline">Lake Manyara Adventure and Culture Safari</Link>.</p>
        </Container>
      </section>

      <section className="bg-forest py-16 text-cream md:py-20">
        <Container>
          <SectionHeading eyebrow="WEATHER AND LAKE CONDITIONS" title="What is the best time to visit?" subtitle="Lake Manyara can be visited in every season. The best fit depends on whether you value dry tracks, lush scenery, birding or clear views." tone="light" />
          <SeasonGrid data={seasonData} dark />
          <SeasonCards items={seasonData.cards} />
          <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-cream/80">June to October is generally drier, which can mean easier tracks and clearer views. March to May brings greener scenery and can be rewarding for birdlife, although tracks may become muddy. November and December may bring short rains. The lake level and flamingo numbers change from year to year, so ask about current conditions rather than planning around a guaranteed sighting.</p>
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="A BALANCED VIEW" title="Is Lake Manyara worth a day trip?" subtitle="It is a strong choice for a scenic, varied day, especially when you are staying in Arusha." align="left" />
          <p className="leading-7 text-muted">Manyara suits travellers who enjoy changing landscapes, forest wildlife, close primates, lakeshore birds and a cultural stop. The drive is shorter than the Ngorongoro route, and the package combines several experiences without requiring an overnight stay. Families and first-time safari visitors often value that variety and the chance to return to Arusha the same evening.</p>
          <p className="mt-4 leading-7 text-muted">It may feel less compelling if your main goal is a concentrated view of large predators or the broad open plains of the Serengeti. Sightings vary, and a tree-climbing lion is a possibility rather than a promise. If you have time, pair Manyara with Ngorongoro over two days, or make it a separate day from Tarangire rather than trying to rush several distant parks into one schedule.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/safaris/packages/manyara-and-ngorongoro-2-day-safari" className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">See Manyara and Ngorongoro in two days</Link>
            <Link href="/safaris/packages/tarangire-day-safari" className="inline-flex min-h-11 items-center rounded-full border border-earth/20 px-5 font-semibold text-earth">Compare a Tarangire day trip</Link>
          </div>
        </Container>
      </section>

      <section id="tips" className="scroll-mt-32 bg-sand py-16 md:py-20">
        <Container>
          <SectionHeading eyebrow="PRACTICAL TIPS" title="How can I make the day comfortable?" subtitle="A few simple preparations help you enjoy the drive, forest stops and lakeshore." />
          <TipsGrid items={tips} />
        </Container>
      </section>

      <section id="faqs" className="scroll-mt-32 bg-cream py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-eyebrow text-terracotta">GOOD TO KNOW</p><h2 className="mt-3 font-heading text-3xl text-earth sm:text-4xl">Lake Manyara day-trip questions</h2><p className="mt-4 leading-7 text-muted">The written quote confirms your itinerary, group price and current park fees.</p></div>
          <FaqAccordion items={[...dayTripFaqs.manyaraDay]} jsonLd />
        </Container>
      </section>

      <DayTripReviewed />
      <RelatedLinks items={related} title="Explore more day trips and safaris" limit={9} />
      <DayTripTrustCta
        title="Spend a day in the green"
        description="Tell us when you are travelling and who is coming. We will confirm the current route, price and what is available for your dates."
        image={{ src: "/images/safaris/hub/lake-manyara.jpeg", alt: "Lake Manyara forest and lakeshore in soft morning light" }}
        href={`/book?package=${encodeURIComponent(dayPackage.slug)}&type=safari`}
      />
      <DayTripMobileBar item={dayPackage} />
    </main>
  );
}
