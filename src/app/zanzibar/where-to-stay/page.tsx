import type { Metadata } from "next";
import Link from "next/link";
import type { SeasonData, StayTierData, TipData } from "@/types/destination";
import { LazyStayIslandMap, LazyStayMatcher } from "@/components/zanzibar/InteractivePanels";
import { ZanzibarHero, ZanzibarSection } from "@/components/zanzibar/ZanzibarPrimitives";
import ActivitySectionNav from "@/components/zanzibar/ActivitySectionNav";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import Callout from "@/components/inner/Callout";
import ComparisonTable from "@/components/inner/ComparisonTable";
import JsonLd from "@/components/seo/JsonLd";
import { FactStrip, SeasonGrid, StayTiers, TipsGrid } from "@/components/destinations/Editorial";
import { STAY_RATES_FROM, ZANZIBAR_CLIMATE, ZANZIBAR_FAQS, ZANZIBAR_LAST_REVIEWED } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/where-to-stay";
const SEO_KEYWORDS = [
  "where to stay in Zanzibar", "best area to stay in Zanzibar", "Nungwi or Paje",
  "Stone Town hotels vs beach", "Zanzibar east coast vs north coast",
  "Zanzibar luxury vs mid-range", "where to stay in Zanzibar for honeymoon",
] as const;
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Where to Stay", href: path },
];

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Where to Stay in Zanzibar: Stone Town, Nungwi, Matemwe, Paje Compared",
    description: "Choose where to stay in Zanzibar: each coast compared honestly, stay styles, nightly rates from US$, tide and wind notes, and our tips for first-timers and honeymooners.",
    path,
    image: "/images/gallery/zanzibar-coast.avif",
    keywords: [...SEO_KEYWORDS],
    absoluteTitle: true,
  }),
  robots: { index: true, follow: true },
};

const navSections = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "areas", label: "Compare areas" },
  { id: "styles", label: "Stay styles" },
  { id: "tides-wind", label: "Tides and wind" },
  { id: "matcher", label: "Stay matcher" },
  { id: "night-splits", label: "How many nights" },
  { id: "seasons", label: "Seasons and rates" },
  { id: "mistakes", label: "Avoid mistakes" },
  { id: "faq", label: "FAQs" },
];

const facts = [
  { value: "Five area styles", label: "From old town to quiet south", subline: "Pick the mood before the hotel." },
  { value: `US$${STAY_RATES_FROM.stoneTown.midRange.low}`, label: "Low-season Stone Town guide", subline: "Mid-range, per person sharing per night." },
  { value: `US$${STAY_RATES_FROM.beach.midRange.low}`, label: "Low-season beach guide", subline: "Mid-range, per person sharing per night." },
  { value: "1.7 times", label: "Approximate solo room factor", subline: "The room cost is not shared with another traveller." },
  { value: "Tide-led coast", label: "East and north-east beaches", subline: "Ask locally about the waterline each day." },
];

// TODO(CONFIRM): verify property rates, distance estimates, seasonal openings, tide and wind descriptions, and accessibility details before publication.
const stayAreas = [
  {
    name: "Stone Town",
    href: "/zanzibar/stone-town",
    description: "Historic lanes, food, harbour views and convenient arrival logistics. It has no beach, and town rooms can be warm or noisy depending on their location.",
    mood: "Historic and lively",
    bestFor: "Architecture, food, history and one to three nights.",
    swimming: "No beach base.",
    evenings: "Food stalls, cafes, rooftops and busy lanes.",
    crowd: "Busy around central sights and market areas.",
    transport: "Close to airport and ferry connections.",
    rate: `From US$${STAY_RATES_FROM.stoneTown.midRange.low} per person sharing per night in low season.`,
  },
  {
    name: "Nungwi and Kendwa",
    href: "/zanzibar/nungwi-and-kendwa",
    description: "North-west beaches, sunsets, boat trips and a choice of resort or village settings. Popular stretches can feel busy and resort-oriented, with beach vendors in some places.",
    mood: "Social and sunset-facing",
    bestFor: "Swimming, beach time, sailing and more evening choices.",
    swimming: "Often easier to plan across tide changes, but check conditions.",
    evenings: "More restaurants and social activity, depending on the exact stay.",
    crowd: "Can be busy in popular months and around events.",
    transport: "Usually around 1 to 1.5 hours from Stone Town by road.",
    rate: `From US$${STAY_RATES_FROM.beach.midRange.low} per person sharing per night in low season.`,
  },
  {
    name: "Matemwe and Kigomani",
    href: "/zanzibar/matemwe-and-kigomani",
    description: "A quieter north-east coast with village life and common boat departures toward Mnemba. The area is more secluded, dinner is often at the property and tides shape swimming.",
    mood: "Quiet and tide-shaped",
    bestFor: "Slower days, a private-feeling stay and boat trips.",
    swimming: "The waterline changes with the tide; follow local advice.",
    evenings: "Generally quiet, with fewer nearby dining choices.",
    crowd: "Usually calmer than the north-west, depending on the property.",
    transport: "A little over an hour from Stone Town by road.",
    rate: `From US$${STAY_RATES_FROM.beach.midRange.low} per person sharing per night in low season.`,
  },
  {
    name: "Paje and Jambiani",
    href: "/zanzibar/paje-and-jambiani",
    description: "East-coast villages, tidal flats and seasonal wind sports. The breeze is part of the appeal for kitesurfing, while low tide can pull the water far from the shore.",
    mood: "Active and village-led",
    bestFor: "Kitesurfing, walking, seaweed culture and laid-back cafes.",
    swimming: "Tides expose broad flats; ask where and when to swim.",
    evenings: "Paje has more cafes and activity; Jambiani is often quieter.",
    crowd: "Busy around kite periods and popular beach sections.",
    transport: "Paje is often about an hour from Stone Town by road.",
    rate: `From US$${STAY_RATES_FROM.beach.midRange.low} per person sharing per night in low season.`,
  },
  {
    name: "South and Michamvi",
    href: "/zanzibar#coasts",
    description: "A quieter south or peninsula stay can feel removed from the main resort areas. Services are more spread out, so plan transport and meals rather than assuming they are nearby.",
    mood: "Secluded and slower",
    bestFor: "Travellers happy to plan transfers and spend time at their stay.",
    swimming: "Depends on the exact bay, tide and property shoreline.",
    evenings: "Quiet, with fewer independent choices nearby.",
    crowd: "Often sparse, but varies by season and property.",
    transport: "Allow for longer drives and confirm exact routes.",
    rate: `From US$${STAY_RATES_FROM.beach.midRange.low} per person sharing per night in low season.`,
  },
];

const stayTiers: StayTierData[] = [
  { title: "Guesthouse and small hotel", description: "A smaller property can offer a personal welcome and a simple base close to a village or town lane. Facilities vary, so check air conditioning, stairs, meals and the exact beach access.", bestFor: "Independent travellers, short town stays and value-focused trips.", recommendedFor: "People who spend much of the day exploring." },
  { title: "Mid-range beachfront hotel", description: "This broad category may include a restaurant, pool, air conditioning or a route to the sand. The word beachfront does not tell you how many steps, tide changes or buildings separate your room from the water.", bestFor: "Travellers who want practical comfort and an easy beach base.", recommendedFor: "First visits and families who want on-site facilities." },
  { title: "Boutique and villa stays", description: "A smaller hotel or villa may provide more privacy, individual service or a distinctive setting. Room layouts, meals and beach access differ, so confirm the exact category rather than relying on a property-wide description.", bestFor: "Couples, families or small groups with specific preferences.", recommendedFor: "Guests who value character and a carefully chosen room." },
  { title: "Luxury resort with private pool", description: "Some luxury rooms have a private pool, sea view or more refined dining, but none is automatic from the tier name. Ask which features belong to the exact room and what is included in the rate.", bestFor: "Honeymoons, celebrations and travellers seeking more space.", recommendedFor: "Guests with a flexible budget and clear room priorities." },
];

const mistakes: TipData[] = [
  { title: "Choosing a coast that conflicts with your priority", text: "If all-hours swimming matters, a very tide-led east-coast stay may frustrate you. Decide first whether your main reason is swimming, quiet, wind sports, village life or town history.", icon: "compass" },
  { title: "Expecting guaranteed swimming on the east", text: "At low tide, water can retreat across a broad reef flat. Ask the property when swimming is practical and whether it has a pool for other parts of the day.", icon: "sun" },
  { title: "Booking beside a party when you want quiet", text: "Music and events vary by property and date. Ask how far your room is from venues and whether full-moon or seasonal events are planned.", icon: "heart" },
  { title: "Ignoring the tide", text: "Tide changes affect swimming, walking and some boat departures. Ask your hotel or guide about the day's conditions instead of relying on a generic tide chart alone.", icon: "clock" },
  { title: "Staying only in town and expecting a beach", text: "Stone Town is an urban heritage base, not a beach resort. Add coast nights if you want time to swim, lie by the water or walk a shoreline.", icon: "map" },
  { title: "Spending too long in town without a heat plan", text: "The lanes can feel warm and busy in the middle of the day. Plan shade, water and rest breaks, especially if you are walking with children or older travellers.", icon: "sun" },
  { title: "Not checking practical room details", text: "Confirm air conditioning, Wi-Fi, backup power, stairs, room layout and meal options. These details matter more than a broad star or style label.", icon: "check" },
  { title: "Leaving no recovery time after a safari or climb", text: "Early starts, long drives and summit days can be tiring. Keep a buffer before the beach transfer or first boat trip so a delayed connection does not compress your rest.", icon: "clock" },
  { title: "Trusting a beach photograph alone", text: "A photo may not show the tide, access path, steps or shoreline directly in front of the room. Ask for the exact beach access and what it looks like at the time of year you travel.", icon: "camera" },
];

const climateRows = ZANZIBAR_CLIMATE.map(({ month }) => ["June", "July", "August", "September", "October", "December", "January", "February"].includes(month) ? "peak" as const : ["March", "November"].includes(month) ? "good" as const : "quiet" as const);
const seasonData: SeasonData = {
  caption: "Indicative Zanzibar accommodation season guide, not a weather forecast",
  rows: [
    { label: "High season", months: climateRows },
    { label: "Lower season", months: ZANZIBAR_CLIMATE.map(({ month }) => ["March", "April", "May", "November"].includes(month) ? "peak" : ["June", "October"].includes(month) ? "good" : "quiet") },
  ],
  cards: [
    { range: "June to October", title: "Dryer, popular months", text: "These months are generally drier and comfortable, with popular demand in July and August. Book early if you have a particular room or coast in mind.", icon: "sun" },
    { range: "December to February", title: "Warm holiday period", text: "The island is hot and busy around Christmas and New Year. Reserve early and check transfer or activity availability before confirming your flights.", icon: "heart" },
    { range: "March to May", title: "Long rains and greener scenery", text: "Rates may be lower, but rain can affect plans and some small hotels may close. Confirm that your chosen property is operating for the full stay.", icon: "leaf" },
    { range: "November", title: "Short rains and flexible plans", text: "Showers may be brief, but conditions vary. Check current prices, opening dates and the plan for weather-dependent excursions.", icon: "cloud" },
  ],
};

const areaItems = stayAreas.slice(0, 4);

export default function WhereToStayPage() {
  return (
    <>
      <ZanzibarHero
        title="Where to stay in Zanzibar: choose your coast, then your style"
        subtitle="The island's coasts feel completely different, so where you sleep can shape the trip more than the hotel itself. This guide compares each area honestly, explains stay styles and helps you choose."
        image="/images/gallery/zanzibar-coast.avif"
        imageAlt="A Zanzibar coastline with turquoise water and pale sand"
        breadcrumbs={breadcrumbs}
        chips={["Five area moods", "Rates by season", "A practical coast matcher", "Honest tide and access notes"]}
        secondaryLabel="Compare the areas"
        secondaryHref="#areas"
        mood="lagoon"
      />
      <ActivitySectionNav sections={navSections} />

      <ZanzibarSection id="quick-facts" eyebrow="START HERE" title="Five things to know before you choose" tone="foam">
        <FactStrip items={facts} footnote="Rates are modelled starting guides, not confirmed room offers. Exact prices depend on your dates, room and availability." showVerificationMark={false} />
      </ZanzibarSection>

      <ZanzibarSection id="quick-answer" eyebrow="THE SHORT ANSWER" title="Where is the best place to stay in Zanzibar?" tone="sand">
        <Callout variant="tip" title="Choose the coast by the day you want">
          <p>For first-timers who want easier swimming across tide changes and sunsets, compare Nungwi or Kendwa. For a quieter and more secluded coast, look at Matemwe. For kitesurfing, tidal flats and village life, compare Paje and Jambiani. For history and food, spend one to three nights in Stone Town.</p>
          <p className="mt-3">Many first visits work well with Stone Town plus one beach coast. This gives you culture and town meals without moving hotels every night, while leaving time to enjoy the water and your chosen area.</p>
          <p className="mt-3">Planning a couples&apos; stay? Compare the <Link href="/zanzibar/honeymoon" className="font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Zanzibar honeymoon guide</Link> for sample nights, coast choices and practical planning notes.</p>
        </Callout>
      </ZanzibarSection>

      <ZanzibarSection id="map" eyebrow="SEE THE SHAPE OF THE ISLAND" title="Explore Zanzibar's main stay areas on a map" intro="Choose a pin to compare mood, swimming, a starting rate and a guide. This is a schematic orientation map, not a navigation tool." tone="foam">
        <LazyStayIslandMap />
      </ZanzibarSection>

      <ZanzibarSection id="areas" eyebrow="FIVE AREA MOODS" title="The Zanzibar areas compared" intro="The area name is only the beginning. The exact property, beach access, room position and transfer make a big difference to how a stay feels." tone="sand">
        <ComparisonTable
          caption="Comparison of five Zanzibar accommodation areas"
          columns={["Stone Town", "Nungwi and Kendwa", "Matemwe and Kigomani", "Paje and Jambiani", "South and Michamvi"]}
          rows={[
            { label: "Mood", values: ["Historic and lively.", "Social and sunset-facing.", "Quiet and tide-shaped.", "Active and village-led.", "Secluded and slower."] },
            { label: "Best for", values: ["History, architecture and food.", "Swimming, beach time and sunset sailing.", "A quieter base and Mnemba boat trips.", "Kitesurfing, tidal walks and village life.", "Privacy and time at your stay."] },
            { label: "Swimming", values: ["No beach base.", "Often easier to plan across tides.", "Follow the tide and local advice.", "Water can retreat far at low tide.", "Depends on the bay and property."] },
            { label: "Evenings", values: ["Food stalls, cafes and rooftops.", "More dining and social options.", "Often dinner at the property.", "Cafes in Paje, quieter Jambiani.", "Few nearby choices in some locations."] },
            { label: "Getting around", values: ["Close to airport and ferry connections.", "Usually 1 to 1.5 hours from Stone Town.", "A little over an hour from Stone Town.", "Paje is about an hour from Stone Town.", "Confirm the longer route for your property."] },
          ]}
        />
        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {stayAreas.map((area) => <article key={area.name} className="rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--zn-lagoon-deep)]">{area.mood}</p>
            <h3 className="mt-2 text-2xl">{area.name}</h3>
            <p className="mt-3 text-sm leading-6">{area.description}</p>
            <dl className="mt-4 grid gap-3 border-t border-[var(--zn-ocean)]/10 pt-4 text-sm">
              <div><dt className="font-semibold">Best for</dt><dd className="mt-1">{area.bestFor}</dd></div>
              <div><dt className="font-semibold">Swimming</dt><dd className="mt-1">{area.swimming}</dd></div>
              <div><dt className="font-semibold">Evenings and crowds</dt><dd className="mt-1">{area.evenings} {area.crowd}</dd></div>
              <div><dt className="font-semibold">Getting around</dt><dd className="mt-1">{area.transport}</dd></div>
              <div><dt className="font-semibold">Rate guide</dt><dd className="mt-1">{area.rate}</dd></div>
            </dl>
            <Link href={area.href} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read the {area.name} guide</Link>
          </article>)}
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="styles" eyebrow="ROOMS AND SERVICE" title="Stay styles explained, without hotel names" intro="A label such as boutique or luxury does not guarantee a particular room or view. Compare the room itself, facilities, location and what is included." tone="foam">
        <StayTiers
          tiers={stayTiers}
          footnote="The same tier can look different from one area to another. Ask for the exact property, room category, meal plan, access and confirmed price."
          href="/plan-your-safari?destination=zanzibar"
          linkLabel="Ask us to compare stay styles"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <ComparisonTable
            caption="Modelled Zanzibar nightly accommodation rates by location, tier and season"
            columns={["Stone Town", "Beach stay"]}
            rows={[
              { label: "Mid-range, high season", values: [`From US$${STAY_RATES_FROM.stoneTown.midRange.high} per person sharing per night`, `From US$${STAY_RATES_FROM.beach.midRange.high} per person sharing per night`] },
              { label: "Mid-range, low season", values: [`From US$${STAY_RATES_FROM.stoneTown.midRange.low} per person sharing per night`, `From US$${STAY_RATES_FROM.beach.midRange.low} per person sharing per night`] },
              { label: "Luxury, high season", values: [`From US$${STAY_RATES_FROM.stoneTown.luxury.high} per person sharing per night`, `From US$${STAY_RATES_FROM.beach.luxury.high} per person sharing per night`] },
              { label: "Luxury, low season", values: [`From US$${STAY_RATES_FROM.stoneTown.luxury.low} per person sharing per night`, `From US$${STAY_RATES_FROM.beach.luxury.low} per person sharing per night`] },
            ]}
          />
          <div className="space-y-4 leading-7">
            <p>A restored town house in Stone Town can be a special stay style of its own. Rooms may sit around a courtyard, with rooftop space and historic details, but some buildings have steep stairs and no lift. Ask about access, air conditioning and noise before booking.</p>
            <p>As a planning guide, a solo traveller may pay about {STAY_RATES_FROM.singleTravellerMultiplier.toFixed(1)} times the sharing rate because the room is not divided between two people. Luxury beach rates can vary substantially by room and property, so ask us for a specific quote. Rates change with season and availability.</p>
          </div>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="beachfront" eyebrow="READ THE PROPERTY DESCRIPTION" title="Beachfront, garden or village side?" intro="These labels describe different trade-offs. Ask for the room's exact position and the beach directly in front of it." tone="sand">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <svg role="img" aria-labelledby="shoreline-title" viewBox="0 0 360 220" className="w-full rounded-3xl bg-white p-4">
            <title id="shoreline-title">Illustration comparing beachfront, garden and village-side accommodation</title>
            <path d="M0 175c65-16 115-10 176 0 64 11 124 6 184-8v53H0z" fill="#12b5b0" />
            <path d="M0 145h360v30c-60 14-120 19-184 8-61-10-111-16-176 0z" fill="#f1e2c6" />
            <path d="M65 82h76v62H65zm154 16h74v46h-74z" fill="#8c4a2f" />
            <path d="M55 82h96L103 43zM211 98h90l-45-32z" fill="#d9503f" />
            <path d="M0 110h360" stroke="#0a7f86" strokeWidth="2" strokeDasharray="7 7" />
            <text x="100" y="185" textAnchor="middle" fill="#0b3c5d" fontSize="12">Beachfront</text>
            <text x="256" y="185" textAnchor="middle" fill="#0b3c5d" fontSize="12">Garden or village side</text>
          </svg>
          <div className="space-y-4 leading-7">
            <p><strong>Beachfront</strong> usually means close to the shore, not necessarily that every room opens onto sand. Steps, walls, a reef flat or a public path can sit between your room and the water. Confirm which room category is closest and what access looks like at low tide.</p>
            <p><strong>Garden-side</strong> rooms may trade a direct sea view for greenery, shade and a quieter position. That can be a useful choice in the heat, but check the walk to the beach and whether the room is near a restaurant, pool or service area.</p>
            <p><strong>Village-side</strong> accommodation can bring you closer to shops and daily life. It may also mean more street sound or a longer walk to the beach. Ask about lighting, routes after dark, stairs and transport before choosing.</p>
          </div>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="tides-wind" eyebrow="SEA CONDITIONS" title="Tides, wind and swimming" intro="The north-west is often easier to plan for swimming, while north-east and east-coast beaches follow the tide." tone="foam">
        <div className="space-y-4 leading-7">
          <p>On much of the north-west coast, water generally stays nearer the beach through more of the tide cycle. That can make a spontaneous swim easier, but it does not guarantee calm water or safe conditions. Wind, current, reef features, boat traffic and the exact shoreline still matter.</p>
          <p>Matemwe, Paje and Jambiani have tide-shaped shores where the water can retreat across a wide reef flat. At low tide, a beach walk may be more practical than a swim, and exposed coral or sea urchins can make footwear useful. Ask your hotel for tide times and local advice each day rather than treating a chart as a safety forecast.</p>
          <p>Paje is known for seasonal wind sports, which bring energy and lessons but can also mean a breezier beach. If you want to swim at many hours, consider a property with a pool and check the coast carefully. The right area is the one whose normal conditions suit your plans, not a promise that the sea will always look the same.</p>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="matcher" eyebrow="A FIVE-QUESTION TOOL" title="Which Zanzibar coast suits your stay?" intro="Answer each question to get a starting suggestion. Your choices remain in this page and are not saved." tone="sand">
        <LazyStayMatcher />
      </ZanzibarSection>

      <ZanzibarSection id="night-splits" eyebrow="PLAN THE NIGHTS" title="How many nights should I spend in each area?" intro="These three common splits avoid unnecessary hotel moves and leave space to enjoy the coast." tone="foam">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-3xl bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--zn-lagoon-deep)]">4 to 5 nights</p>
            <h3 className="mt-2 text-xl">Beach only</h3>
            <p className="mt-3 text-sm leading-6">A short coast stay can be ideal after a safari or climb, especially if you already know Stone Town. Choose north or north-east based on swimming, quiet and evening preferences.</p>
            <Link href="/zanzibar/packages#zanzibar-beach-break" className="mt-4 inline-flex min-h-11 items-center font-semibold underline">See the Beach Break</Link>
          </article>
          <article className="rounded-3xl bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--zn-lagoon-deep)]">6 to 7 nights</p>
            <h3 className="mt-2 text-xl">Town plus one coast</h3>
            <p className="mt-3 text-sm leading-6">Two Stone Town nights followed by four or five beach nights gives a first visit culture and coast time without moving every day. Pick a north-west or east-coast package around your priorities.</p>
            <Link href="/zanzibar/packages#zanzibar-north-coast-escape" className="mt-4 inline-flex min-h-11 items-center font-semibold underline">Compare 7-day packages</Link>
          </article>
          <article className="rounded-3xl bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--zn-lagoon-deep)]">8 to 10 nights</p>
            <h3 className="mt-2 text-xl">A slower island crossing</h3>
            <p className="mt-3 text-sm leading-6">Two nights in Stone Town, three in the north and three in the east gives you more than one coast. The Grand Tour includes longer transfers, so leave a little breathing room.</p>
            <Link href="/zanzibar/packages#zanzibar-grand-tour" className="mt-4 inline-flex min-h-11 items-center font-semibold underline">Explore the Grand Tour</Link>
          </article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="seasons" eyebrow="WHEN TO BOOK" title="Seasons and accommodation rates" intro="The high season is generally June to October and December to February. The lower season is March to May and November." tone="sand">
        <SeasonGrid data={seasonData} />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <p className="rounded-2xl bg-white p-5 text-sm leading-7">Rates can change with demand, room category and how early you book. Christmas and New Year, plus July and August, are popular periods, so secure a preferred room early. Some small hotels may close during the heavier rains; confirm opening dates for the full stay.</p>
          <p className="rounded-2xl bg-white p-5 text-sm leading-7">Low-season prices can be lower, but weather and sea activities are less predictable. Check whether a boat trip can move to another day and whether your hotel is operating. Our displayed rates are starting estimates, not confirmed room availability.</p>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="mistakes" eyebrow="PLAN WITH CARE" title="Nine mistakes to avoid when booking a Zanzibar stay" tone="foam">
        <TipsGrid items={mistakes} />
      </ZanzibarSection>

      <ZanzibarSection id="accessibility" eyebrow="FAMILIES AND ACCESS" title="Accessibility, children and practical details" intro="Zanzibar accommodation varies widely, and a property's general description may not tell you how easy it is to move around." tone="sand">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">For families</h3>
            <p className="mt-3 text-sm leading-7">Ask about room layout, connecting rooms, shade, pool depth, meal times and how close the nearest suitable beach is. A shallow lagoon or pool may be easier for children than an exposed reef flat, but supervision is always important near water.</p>
          </article>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">For step-free access</h3>
            <p className="mt-3 text-sm leading-7">Sand, stairs, boat transfers and narrow Stone Town lanes can create access barriers. Ask for step-free routes, room access, bathroom details and transfer arrangements before booking. We can request suitable options, but availability must be confirmed by each property.</p>
          </article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="how-we-choose" eyebrow="OUR APPROACH" title="How we help choose a stay" tone="foam">
        <Callout variant="note" title="Details matter more than a broad label">
          <p>We choose accommodation carefully and check practical details with the property. That means asking what the beach in front is like, how the room connects to the water, what the tide changes and whether meals or transport are available nearby.</p>
          <p className="mt-3">We match a room and area to your priorities, then confirm the property, room category, dates and rate in writing. You have one point of contact for the island plan, while the property confirms its own current facilities and services.</p>
        </Callout>
      </ZanzibarSection>

      <ZanzibarSection id="faq" eyebrow="YOUR QUESTIONS" title="Where to stay in Zanzibar, clearly explained" tone="midnight">
        <ZanzibarFAQ items={ZANZIBAR_FAQS.whereToStay} breadcrumbs={breadcrumbs} includeBreadcrumbs={false} />
      </ZanzibarSection>

      <section className="bg-[var(--zn-sunset)] px-5 py-20 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/85">YOUR COAST, YOUR PACE</p>
          <h2 className="mt-3 text-3xl text-white sm:text-4xl">Tell us your priorities and we will choose your stay</h2>
          <p className="mt-4 leading-7 text-white/90">Share your dates, budget, swimming preferences and preferred evening pace. We will compare areas and confirm the exact property, room and rate in a personal quote.</p>
          <Link href="/plan-your-safari?destination=zanzibar" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-[var(--zn-midnight)]">Plan my Zanzibar stay</Link>
        </div>
      </section>

      <ZanzibarSection id="related" eyebrow="KEEP PLANNING" title="Explore the island and its packages" tone="foam">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Stone Town", href: "/zanzibar/stone-town", text: "History, architecture, food and arrival logistics." },
            { title: "Nungwi and Kendwa", href: "/zanzibar/nungwi-and-kendwa", text: "North-west beaches, swimming and sunset sailing." },
            { title: "Matemwe and Kigomani", href: "/zanzibar/matemwe-and-kigomani", text: "A quieter north-east base with a tide-led shore." },
            { title: "Paje and Jambiani", href: "/zanzibar/paje-and-jambiani", text: "East-coast wind sports, village life and tidal flats." },
            { title: "Zanzibar activities", href: "/zanzibar/activities", text: "Compare day trips, walks and boat outings." },
            { title: "Zanzibar packages", href: "/zanzibar/packages", text: "Compare land itineraries, rates and inclusions." },
          ].map((item) => <Link key={item.href} href={item.href} className="rounded-2xl border border-[var(--zn-ocean)]/10 bg-white p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zn-coral)]">
            <h3 className="text-xl">{item.title}</h3><p className="mt-2 text-sm leading-6">{item.text}</p><span className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline">Explore {item.title}</span>
          </Link>)}
        </div>
      </ZanzibarSection>

      <p className="bg-[var(--zn-foam)] px-5 py-6 text-center text-sm text-[var(--zn-ocean)]/75">Reviewed: {ZANZIBAR_LAST_REVIEWED}</p>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Four Zanzibar areas to stay",
        itemListElement: areaItems.map((area, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TouristDestination",
            name: area.name,
            description: area.description,
            url: `${siteConfig.url}${area.href}`,
          },
        })),
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Where to Stay in Zanzibar", url: `${siteConfig.url}${path}` }} />
    </>
  );
}
