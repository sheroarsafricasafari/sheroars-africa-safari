import type { Metadata } from "next";
import Link from "next/link";
import type { SeasonData } from "@/types/destination";
import ActivityPageLayout from "@/components/zanzibar/ActivityPageLayout";
import { BestMonthsRibbon, BookingReadyChecklist, IsItForMe, PairWith, SandbankHeroScene, SwahiliPhrases } from "@/components/zanzibar/ZanzibarGuideTools";
import Callout from "@/components/inner/Callout";
import ComparisonTable from "@/components/inner/ComparisonTable";
import { FactStrip, SeasonGrid } from "@/components/destinations/Editorial";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import { ZanzibarSection } from "@/components/zanzibar/ZanzibarPrimitives";
import { ACTIVITY_FROM_PRICES, ZANZIBAR_CLIMATE } from "@/data/zanzibar";
import { buildMetadata } from "@/lib/seo";

// TODO(CONFIRM): decide with the owner whether we resell the branded trip or run our own equivalent; adjust wording to "our Menai Bay sea day, often searched as Safari Blue" accordingly.
const path = "/zanzibar/activities/safari-blue";
const SEO_KEYWORDS = [
  "Safari Blue Zanzibar", "Safari Blue tour", "Menai Bay Zanzibar", "Fumba Zanzibar day trip",
  "Kwale Island baobab lagoon", "Zanzibar sandbank trip", "Zanzibar full day boat trip",
] as const;
const quickFacts = [
  { label: "Duration", value: "A full day, about 7 to 9 hours", subline: "Includes road transfer; the schedule varies." },
  { label: "Where", value: "Menai Bay, usually from Fumba", subline: "The drive from Stone Town is around an hour or more." },
  { label: "Price", value: `From US$${ACTIVITY_FROM_PRICES.safariBlue} per person`, subline: "Modelled estimate, not a supplier-confirmed rate." },
  { label: "Often included", value: "Vehicle, boat, snorkel gear and lunch", subline: "Confirm the guide, drinks, fees and exact inclusions." },
  { label: "Best time", value: "Drier months, with tide checks", subline: "The sandbank and lagoon depend on the tide." },
  { label: "Suits", value: "A relaxed full day on the water", subline: "Long duration, boat access and mobility needs matter." },
];
const sections = [
  { id: "facts", label: "At a glance" }, { id: "what-is-safari-blue", label: "The sea day" },
  { id: "day-timeline", label: "Day timeline" }, { id: "menai-bay", label: "Menai Bay" },
  { id: "dolphins", label: "Dolphins" }, { id: "price", label: "Price" },
  { id: "worth-it", label: "Is it worth it?" }, { id: "best-time", label: "Best time" },
  { id: "bring", label: "What to bring" }, { id: "suits", label: "Who it suits" },
  { id: "faq", label: "FAQs" },
];

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Safari Blue Zanzibar: Full-Day Sandbank, Lagoon and Seafood Sea Trip",
    description: "Safari Blue style day trip in Menai Bay, Zanzibar: sandbank, snorkelling, island walk, baobab lagoon and seafood lunch. Duration, price, best time and who it suits.",
    path,
    image: "/images/gallery/zanzibar-coast.avif",
    keywords: [...SEO_KEYWORDS],
    absoluteTitle: true,
  }),
  robots: { index: true, follow: true },
};

// TODO(CONFIRM): verify departure locations, drive and boat timings, itinerary stops, dolphin viewing practice, lagoon access, meal options, fees, inclusions, and accessibility with an operator.
const facts = [
  { value: "7 to 9 hours", label: "Full-day plan", subline: "Road transfers and sea time make this a long outing." },
  { value: `US$${ACTIVITY_FROM_PRICES.safariBlue}`, label: "From per person", subline: "Modelled estimate, subject to a written quote." },
  { value: "Menai Bay", label: "South-west Unguja", subline: "Usually reached from the Fumba area." },
  { value: "Sandbank and lagoon", label: "Tide-led stops", subline: "The order and timing depend on the water." },
  { value: "Lunch may be included", label: "Check the menu", subline: "Ask about seafood, vegetarian options and allergies." },
];

const months = ZANZIBAR_CLIMATE.map(({ month }) => ["June", "July", "August", "September", "October", "December", "January", "February"].includes(month) ? "peak" as const : ["March", "November"].includes(month) ? "good" as const : "quiet" as const);
const seasonData: SeasonData = {
  caption: "Indicative seasonal conditions for a Menai Bay sea trip, not a sea-safety forecast",
  rows: [
    { label: "Often drier conditions", months },
    { label: "More variable weather", months: ZANZIBAR_CLIMATE.map(({ month }) => ["April", "May"].includes(month) ? "quiet" : ["March", "November"].includes(month) ? "good" : "peak") },
    { label: "Busy travel period", months: ZANZIBAR_CLIMATE.map(({ month }) => ["July", "August", "December", "January"].includes(month) ? "peak" : ["June", "September", "February"].includes(month) ? "good" : "quiet") },
  ],
  cards: [
    { range: "June to October", title: "A popular dry-season window", text: "Calmer weather is more likely, although wind and tide still shape the route. Start early and confirm the boat's plan before you leave.", icon: "sun" },
    { range: "December to March", title: "Warm water and changing conditions", text: "The days can be hot, and sea conditions vary. Check the operator's call on the morning and keep the cancellation terms accessible.", icon: "compass" },
    { range: "November", title: "Short rains may pass through", text: "Showers can affect visibility and the boat schedule. Ask whether the trip is running before travelling to the departure point.", icon: "leaf" },
    { range: "April and May", title: "More weather flexibility needed", text: "The long rains can bring rougher seas and cancellations. Keep an alternative plan and check rescheduling terms before paying.", icon: "sun" },
  ],
};

const dayPlan = [
  { day: 1, title: "Pickup and drive to the south-west", description: "A driver collects you and heads toward the Fumba area. The road journey from Stone Town is about an hour or more, depending on the starting point and traffic; confirm the pickup time and return plan.", overnight: "Your accommodation", meals: [], accommodation: "Road transfer" },
  { day: 2, title: "Board at the beach", description: "The crew gives a briefing and helps the group board. The tide can change how far you walk or wade, so wear footwear that can get wet and follow local instructions.", overnight: "Fumba area", meals: [], accommodation: "Meet the boat crew" },
  { day: 3, title: "Reach a sandbank and snorkel", description: "The boat may stop near shallow water for snorkelling and time on a sandbank. Swim only where the crew says it is suitable, and remember that the sandbank changes size with the tide.", overnight: "Menai Bay", meals: [], accommodation: "Water and sandbank time" },
  { day: 4, title: "Watch for wildlife without chasing", description: "Dolphins may sometimes appear in the bay, but no sighting is guaranteed. Stay aboard unless the crew gives a safe instruction, and do not pressure the captain to approach animals.", overnight: "Menai Bay", meals: [], accommodation: "Wildlife at a distance" },
  { day: 5, title: "Walk on an island stop", description: "Some itineraries include a quiet island visit and a walk among low coastal forest. Coral rag is fossil coral limestone that forms a rough ground surface, so watch your footing and follow the guide.", overnight: "Island stop", meals: [], accommodation: "Guided walk" },
  { day: 6, title: "Lunch and a swim break", description: "Lunch may be served on the beach or boat, often with seafood, while vegetarian food may be available by request. Confirm the menu, water, drinks and allergy plan before departure.", overnight: "Menai Bay", meals: ["Lunch, if included"], accommodation: "Meal and rest stop" },
  { day: 7, title: "Visit the lagoon", description: "A tidal lagoon associated with the Kwale area may be part of the route, with baobab trees nearby. Conditions and access change with the tide, so the operator sets the stop and swimming plan.", overnight: "Kwale area", meals: [], accommodation: "Lagoon stop" },
  { day: 8, title: "Return by boat and road", description: "The boat heads back to the beach and the driver returns you to your accommodation. Allow for a full day and avoid scheduling a flight, ferry or another timed activity immediately afterward.", overnight: "Your accommodation", meals: [], accommodation: "Return transfer" },
];

const comparisons = [
  { label: "Main focus", values: ["Dedicated reef snorkelling around Mnemba.", "Historic island, tortoises and a short crossing.", "A varied full day with sandbank, snorkelling, island stop and lagoon."] },
  { label: "Typical time", values: ["About 4 to 5 hours door to door.", "A shorter half-day from Stone Town.", "About 7 to 9 hours including road transfer."] },
  { label: "Best fit", values: ["People who want the strongest snorkelling focus.", "Visitors interested in an easy town-side boat outing.", "People with time for a long, relaxed sea day and lunch."] },
  { label: "Price guide", values: [`From US$${ACTIVITY_FROM_PRICES.snorkelDay} per person, modelled estimate.`, `From US$${ACTIVITY_FROM_PRICES.prisonIsland} per person, modelled estimate.`, `From US$${ACTIVITY_FROM_PRICES.safariBlue} per person, modelled estimate.`] },
];

export default function SafariBluePage() {
  return (
    <ActivityPageLayout
      slug="safari-blue"
      theme="sea"
      heroScene={<SandbankHeroScene />}
      hero={{
        title: "Safari Blue in Zanzibar: a full day of sandbank, lagoon and seafood lunch",
        subtitle: "This is a full-day boat trip in Menai Bay on Zanzibar's south-west, often described through a sandbank, snorkelling, an island walk, a baobab-ringed lagoon and a seafood lunch. The route and inclusions vary, so this guide explains what to check before you choose a trip.",
        image: "/images/gallery/zanzibar-coast.avif",
        imageAlt: "Shallow turquoise water and a dhow near Zanzibar's south-west coast",
        chips: ["Menai Bay", "Sandbank and lagoon stops", "Full day, conditions dependent"],
      }}
      quickFacts={quickFacts}
      sections={sections}
      faqKey="safariBlue"
      related={[
        { title: "Mnemba Atoll snorkelling", description: "Compare a shorter trip with a stronger reef focus.", href: "/zanzibar/activities/snorkeling-mnemba-atoll" },
        { title: "Prison Island", description: "Explore a half-day boat trip from Stone Town.", href: "/zanzibar/activities/prison-island" },
        { title: "Zanzibar packages", description: "See how a full-day boat trip could fit your island stay.", href: "/zanzibar/packages" },
      ]}
      ctaHeading="Spend a day on the bay"
      attraction={{
        name: "Menai Bay full-day sea trip",
        description: "A full-day boat outing in Menai Bay, with possible sandbank, snorkelling, island and lagoon stops, subject to conditions.",
        touristType: ["Boat trips", "Snorkelling", "Beach holidays"],
        priceUsd: ACTIVITY_FROM_PRICES.safariBlue,
      }}
    >
      <ZanzibarSection id="facts" eyebrow="QUICK FACTS" title="A Menai Bay sea day, at a glance" tone="foam">
        <BestMonthsRibbon>June to October is often a practical dry-season window. The operator plans around tide and weather, so keep the day flexible.</BestMonthsRibbon>
        <div className="mt-7"><FactStrip items={facts} footnote="Route, timing, access, fees and inclusions need confirmation for your date." showVerificationMark={false} /></div>
      </ZanzibarSection>

      <ZanzibarSection id="what-is-safari-blue" eyebrow="A DAY AT SEA" title="What is Safari Blue in Zanzibar?" intro="It is a full-day sea trip, usually by traditional wooden sailing or motor-assisted boat, around Menai Bay in the south-west of Unguja. It is not a land wildlife safari." tone="sand">
        <div className="space-y-4 leading-7">
          <p>In this context, safari means a journey. The name can confuse visitors who expect a game drive, but this outing is about time on the water, a sandbank, snorkelling, a possible island walk, a lagoon and a meal. The order and exact stops change with the operator, weather and tide.</p>
          <p>Many day plans begin with a road transfer toward Fumba, followed by a boat ride into Menai Bay. Some trips use a traditional wooden dhow, while others may use a motor boat or a combination. Ask which kind of boat is planned, how many people will be aboard and whether the trip is shared or private.</p>
          <p>A sandbank is a low area of sand that is exposed or easier to stand on when the tide allows. It can change shape and disappear under higher water, so it is not a fixed island beach. The crew times the visit around the tide and chooses where swimming is appropriate.</p>
          <p>Possible stops include shallow snorkelling, time on the sand, a walk on a small island and a tidal lagoon with baobab trees nearby. Some itineraries describe Kwale lagoon, but neither a specific stop nor a swim is guaranteed. The captain can adjust the plan when wind, current, water level or safety calls for a different route.</p>
          <p>Think of the day as a sequence of sea and shore moments rather than a checklist. A relaxed plan has time for boarding, rest, lunch and the drive back. It is a better fit if you are comfortable with a long day on the water and can adapt when the bay changes.</p>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="day-timeline" eyebrow="INDICATIVE ITINERARY" title="What happens through the day?" intro="This eight-step outline shows a possible sequence. It is not a promise of specific wildlife, stops, times or food." tone="foam">
        <ItineraryTimeline days={dayPlan} />
        <Callout className="mt-6" variant="note" title="The tide changes the plan">The sandbank appears and shrinks with the tide, and lagoon access can change too. The operator should time the route around those conditions and tell you which stops are practical on your date.</Callout>
      </ZanzibarSection>

      <ZanzibarSection id="menai-bay" eyebrow="THE SETTING" title="What is Menai Bay?" intro="Menai Bay is a coastal area in south-west Zanzibar with islands, reefs and shallow water. A conservation area is a place where rules are used to manage activities and protect marine habitat." tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 leading-7">
            <p>Boat crews use local knowledge to navigate shallow water, reefs and tide changes. Following their route, avoiding contact with coral and taking rubbish back to shore are practical ways to travel more gently. Ask how conservation fees are handled and which areas the trip enters.</p>
            <p>People live and work around the bay, and local transport, guiding, food preparation and boat services may form part of a visitor&apos;s day. We do not make a blanket claim about how a particular payment benefits a community. Ask who provides each service and how the trip is organised if that matters to you.</p>
            <p>A quiet island stop may pass through coral rag forest. Coral rag is old fossil coral limestone that has weathered into rough ground and supports low coastal vegetation. Stay with the guide, watch where you step and do not collect shells, coral or plants.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
            <h3 className="text-xl text-white">Respect the bay</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/85">
              <li>Use flotation if you need it and follow the crew&apos;s water instructions.</li>
              <li>Do not stand on coral, take shells or leave rubbish on a sandbank.</li>
              <li>Ask before photographing local people or boat workers.</li>
              <li>Let the captain decide whether conditions are safe for each stop.</li>
            </ul>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="dolphins" eyebrow="WILDLIFE AT A DISTANCE" title="Dolphins, the honest version" intro="Dolphins live in these waters and are sometimes seen, but the day and route determine whether they appear." tone="foam">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-4 leading-7">
            <p>Keep a respectful distance and do not chase, circle, feed or enter the water with dolphins. A responsible boat lets animals move on their own path and does not promise that you will see them.</p>
            <p>There are also dolphin-focused outings near Kizimkazi in the south. These are a separate activity, not a guaranteed add-on to a Menai Bay day. If you ask us to arrange one, we will confirm the operator&apos;s approach and current practices before proceeding.</p>
          </div>
          <Callout variant="tip" title="A sighting is not the goal">If dolphins do not appear, the outing can still be a worthwhile day on the bay. Avoid pressuring a captain to pursue a group, and follow the crew&apos;s instructions around wildlife.</Callout>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="price" eyebrow="MODELLED ESTIMATE" title="How much does a Safari Blue style trip cost?" intro={`The current planning estimate starts from US$${ACTIVITY_FROM_PRICES.safariBlue} per person. It is a modelled figure, not a supplier-confirmed offer.`} tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 leading-7">
            <p>The estimate reflects a longer boat day and road transfer, and assumes a guided experience with lunch. The final amount changes with shared or private boat arrangements, group size, the departure point, transfer distance and the exact meal and equipment included.</p>
            <p>Ask whether a conservation fee is included, which stops are planned, whether snorkelling gear is provided and what drinks are available. Lunch may be seafood, and vegetarian choices may be possible by request. Confirm allergies and the menu before the day.</p>
            <p>A lower starting rate can describe a different group size or fewer inclusions, so compare the written details rather than assuming every boat day is the same. Ask about weather cancellations, tide changes and refund or rescheduling terms before paying.</p>
          </div>
          <aside className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-xl">From-price guide</h3>
            <p className="mt-3 text-3xl font-bold text-[var(--zn-clove)]">From US${ACTIVITY_FROM_PRICES.safariBlue} per person</p>
            <p className="mt-3 text-sm leading-6">Confirm the boat, transfers, conservation fee, guide, snorkel equipment, lunch, water and any extras in the written quote.</p>
            <Link href="/plan-your-safari?destination=zanzibar&activity=safari-blue" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[var(--zn-coral)] px-5 font-bold text-white">Ask for a Menai Bay quote</Link>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="worth-it" eyebrow="COMPARE THE DAY" title="Is Safari Blue worth it?" intro="It can be a good fit if you want a full, relaxed day on the water with sandbank time and a meal. It is less suitable if you have little time or want a short reef-focused snorkel." tone="foam">
        <div className="space-y-4 leading-7">
          <p>The combination of boat travel, shallow water, an island stop and lunch gives the outing variety. It can work well for visitors staying near Stone Town, the south-west or east coast who are happy to start early and spend much of a day outdoors.</p>
          <p>The trade-off is time. A long drive and several sea stops can feel tiring, especially for very young children or anyone who gets uncomfortable on a boat. If snorkelling is your priority, Mnemba is more directly focused on reef time. Prison Island is shorter and adds historic context near Stone Town.</p>
        </div>
        <div className="mt-6">
          <ComparisonTable caption="Compare a Menai Bay boat day with Mnemba snorkelling and Prison Island" columns={["Menai Bay day", "Mnemba", "Prison Island"]} rows={comparisons} />
        </div>
        <div className="mt-7"><IsItForMe
          greatIf={["You have a full day available and like unhurried boat outings.", "You want to combine a sandbank, possible snorkelling and a meal.", "You can manage beach boarding and a long day outside."]}
          thinkTwiceIf={["You have a short stay and need a half-day activity.", "You want a dedicated reef snorkel rather than varied stops.", "You have access or mobility needs the operator cannot safely accommodate."]}
        /></div>
      </ZanzibarSection>

      <ZanzibarSection id="best-time" eyebrow="WEATHER AND TIDES" title="When is the best time for the Menai Bay trip?" intro="Drier months are often a practical choice for calmer seas, but the operator still needs to check the weather and tide." tone="sand">
        <SeasonGrid data={seasonData} />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Tide and sandbank</h3><p className="mt-2 text-sm leading-6">A sandbank can be exposed at one part of the tide and partly covered later. The lagoon&apos;s depth and access also change, so the crew times the route rather than promising a fixed hour at each stop.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Start early and keep a backup</h3><p className="mt-2 text-sm leading-6">An early pickup leaves room for the road transfer and tide schedule. In rainy or windy weather, ask whether the trip can move or whether you should choose a land-based alternative.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="bring" eyebrow="PACK LIGHTLY" title="What should I bring on the boat?" tone="foam">
        <div className="grid gap-5 md:grid-cols-2">
          <ul className="grid gap-3 rounded-3xl bg-white p-6 text-sm leading-6 sm:grid-cols-2">
            {["Swimwear and a rash vest", "Hat and reef-conscious sunscreen", "Towel and dry bag", "Drinking water", "Light layer for the ride back", "Reef shoes for sand and lagoon stops", "Small cash for tips", "Camera or phone secured with a strap"].map((item) => <li key={item} className="border-l-2 border-[var(--zn-coral)] pl-3">{item}</li>)}
          </ul>
          <Callout variant="note" title="If you get motion sickness">
            If you are prone to motion sickness, ask your pharmacist or doctor about options before you travel. There is no single option that suits everyone, and a long boat day can involve movement in changing conditions.
          </Callout>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="suits" eyebrow="FIT AND ACCESS" title="Who is this full-day boat trip for?" intro="Families with older children, couples and groups may enjoy a varied day at sea when they are comfortable with the boat and the schedule." tone="sand">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4 leading-7">
            <p>Older children may enjoy the changing stops, but parents should ask about life jackets, shade, toilet access, boat boarding and minimum ages. The trip can be long for infants and restless toddlers, so choose it only if the family is comfortable with a full day outdoors.</p>
            <p>People with mobility limitations should ask about the sand, steps, wading, boat ladder and island walk before booking. The outing may not be wheelchair accessible. Anyone with a serious health concern should check with their own clinician and ask the operator about the demands of the route.</p>
          </div>
          <div className="space-y-5">
            <BookingReadyChecklist />
            <SwahiliPhrases />
          </div>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="pair-with" eyebrow="PLAN THE REST OF YOUR STAY" title="Pair the bay with time on land" tone="foam">
        <PairWith items={[
          { title: "Prison Island", text: "Choose a shorter outing with an island walk and tortoise sanctuary near Stone Town.", href: "/zanzibar/activities/prison-island" },
          { title: "Stone Town", text: "Add time for its waterfront, history, food and guided lanes.", href: "/zanzibar/stone-town" },
          { title: "Paje and Jambiani", text: "Compare an east-coast base and read about south-coast dolphin outings near Kizimkazi.", href: "/zanzibar/paje-and-jambiani" },
          { title: "Zanzibar packages", text: "Explore island itineraries and ask whether a Menai Bay day fits your dates.", href: "/zanzibar/packages" },
        ]} />
        <p className="mt-6 rounded-2xl bg-[var(--zn-sand-deep)] p-5 text-sm leading-6">For a shorter, reef-focused trip, compare the <Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/activities/snorkeling-mnemba-atoll">Mnemba Atoll snorkelling guide</Link>. See the <Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/activities">Zanzibar activity overview</Link> for more options.</p>
      </ZanzibarSection>
    </ActivityPageLayout>
  );
}
