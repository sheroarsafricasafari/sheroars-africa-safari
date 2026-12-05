import type { Metadata } from "next";
import Link from "next/link";
import type { SeasonData } from "@/types/destination";
import ActivityPageLayout from "@/components/zanzibar/ActivityPageLayout";
import { ClimateRibbon, BestMonthsRibbon, BookingReadyChecklist, DiveHeroScene, IsItForMe, PairWith, TurtleSilhouette } from "@/components/zanzibar/ZanzibarGuideTools";
import Callout from "@/components/inner/Callout";
import ComparisonTable from "@/components/inner/ComparisonTable";
import { FactStrip, SeasonGrid, TipsGrid } from "@/components/destinations/Editorial";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import { ZanzibarSection } from "@/components/zanzibar/ZanzibarPrimitives";
import { ZANZIBAR_CLIMATE, ACTIVITY_FROM_PRICES } from "@/data/zanzibar";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/activities/snorkeling-mnemba-atoll";
const SEO_KEYWORDS = [
  "Mnemba Atoll snorkelling", "Mnemba snorkelling tour", "Mnemba Island Zanzibar",
  "Mnemba marine conservation area", "snorkelling with turtles Zanzibar", "Mnemba dolphins",
  "Mnemba from Matemwe", "Mnemba from Nungwi", "is Mnemba worth it",
] as const;
export const metadata: Metadata = {
  ...buildMetadata({
    title: "Mnemba Atoll Snorkelling, Zanzibar: Turtles, Reef and Dolphins Explained",
    description: "Snorkel Mnemba Atoll from Matemwe or Nungwi: what you will see, how the trip runs, costs, best months, marine fees, dolphin etiquette and tips for first-timers.",
    path,
    image: "/images/gallery/zanzibar-coast.avif",
    keywords: [...SEO_KEYWORDS],
    absoluteTitle: true,
  }),
  robots: { index: true, follow: true },
};

const quickFacts = [
  { label: "Duration", value: "About 4 to 5 hours door to door", subline: "A longer day with a beach lunch may be possible." },
  { label: "Departs from", value: "Matemwe or Nungwi", subline: "Matemwe is often the closer departure area." },
  { label: "Price", value: `From US$${ACTIVITY_FROM_PRICES.snorkelDay} per person`, subline: "Modelled estimate, fee and equipment included." },
  { label: "Depth and effort", value: "Shallow reef, roughly 1 to 6 metres", subline: "Comfort in open water is important; flotation aids should be available." },
  { label: "Best time", value: "June to October, mornings", subline: "Weather, visibility and sea state still vary." },
  { label: "Suits", value: "Confident swimmers and guided beginners", subline: "Older children may suit; check age and sea comfort with the operator." },
];

// TODO(CONFIRM): verify reef distances, conservation-area zoning and fees, private-island access, departure times, depths, operator inclusions, and wildlife wording with a local marine operator before publication.
const facts = [
  { value: "About 3 km", label: "Off Zanzibar's north-east coast", subline: "A boat trip reaches reef sites around Mnemba Island." },
  { value: "4 to 5 hours", label: "Typical half-day outing", subline: "Transfer, tide and sea conditions affect the schedule." },
  { value: `US$${ACTIVITY_FROM_PRICES.snorkelDay}`, label: "From per person", subline: "Modelled estimate with conservation fee and equipment included." },
  { value: "1 to 6 m", label: "Approximate reef depth", subline: "Depth and visibility differ between snorkel spots." },
  { value: "June to October", label: "Often the drier season", subline: "Morning departures are a common choice." },
  { value: "No island landing", label: "Private island", subline: "Visitors snorkel from a boat in the surrounding waters." },
];

const sections = [
  { id: "facts", label: "At a glance" }, { id: "what-is-mnemba", label: "About Mnemba" },
  { id: "what-you-see", label: "What you may see" }, { id: "trip-run", label: "Trip timeline" },
  { id: "worth-it", label: "Is it worth it?" }, { id: "price", label: "Price" },
  { id: "best-time", label: "Best time" }, { id: "dolphin-etiquette", label: "Dolphin etiquette" },
  { id: "first-timers", label: "First-timer tips" }, { id: "compare", label: "Compare trips" },
  { id: "faq", label: "FAQs" },
];

const months = ZANZIBAR_CLIMATE.map(({ month }) => ["June", "July", "August", "September", "October", "December", "January", "February"].includes(month) ? "peak" as const : ["March", "November"].includes(month) ? "good" as const : "quiet" as const);
const seasonData: SeasonData = {
  caption: "Indicative seasonal conditions for a Mnemba snorkelling trip, not a sea-safety forecast",
  rows: [
    { label: "Often drier and calmer", months },
    { label: "More changeable", months: ZANZIBAR_CLIMATE.map(({ month }) => ["March", "November"].includes(month) ? "good" : ["April", "May"].includes(month) ? "quiet" : "peak") },
    { label: "Busy travel period", months: ZANZIBAR_CLIMATE.map(({ month }) => ["July", "August", "December", "January"].includes(month) ? "peak" : ["June", "September", "February"].includes(month) ? "good" : "quiet") },
  ],
  cards: [
    { range: "June to October", title: "A popular dry-season window", text: "These months are often a practical choice for clearer water and calmer mornings. July and August can be especially busy, so ask about departure time and group size.", icon: "sun" },
    { range: "December to February", title: "Warm water and busy dates", text: "Conditions can be favourable, but heat, holidays and changing wind still shape each outing. Confirm the operator's plan close to travel.", icon: "compass" },
    { range: "March and November", title: "Allow flexibility", text: "These shoulder months can bring variable weather. Keep a second activity available in case wind or visibility affects the boat trip.", icon: "cloud" },
    { range: "April and May", title: "Rainy-season changes", text: "The long rains can mean rougher seas and cancellations. Check hotel openings and the operator's rescheduling terms before you pay.", icon: "leaf" },
  ],
};

const firstTimerTips = [
  { title: "Settle the mask first", text: "Fit it before boarding and ask the guide how to clear a small leak. A calm, dry fit makes the first minutes in the water feel less rushed.", icon: "compass" },
  { title: "Breathe slowly", text: "Keep your face in the water and take gentle breaths through the snorkel. If you feel unsettled, lift your head and tell the guide rather than pushing on.", icon: "sun" },
  { title: "Use flotation if helpful", text: "A correctly fitting life jacket or float belt can reduce effort. Ask what is available and use it if you are unsure about staying relaxed in open water.", icon: "heart" },
  { title: "Protect the reef", text: "Never stand on or touch coral. It is fragile, and contact can harm reef life or cut your skin; let the guide choose a safe place to rest.", icon: "leaf" },
  { title: "Give turtles room", text: "Watch from a respectful distance and do not touch, block or chase them. Animals need space to feed and surface without pressure.", icon: "paw" },
  { title: "Cover your skin", text: "A rash vest or light T-shirt helps protect you from the sun while swimming. Choose reef-conscious sunscreen and follow local guidance on suitable products.", icon: "sun" },
  { title: "Clear fog carefully", text: "Use a small amount of mask defog gel, or ask your guide about their usual method. Rinse the mask before wearing it and avoid getting products in your eyes.", icon: "compass" },
  { title: "Stay near your guide", text: "The guide knows the route, current and boat position. Keep the group in sight and listen for signals before moving between stops.", icon: "compass" },
  { title: "Signal when tired", text: "Roll onto your back, hold your flotation aid and signal the guide or boat. Rest early rather than waiting until you feel exhausted.", icon: "heart" },
];

const itinerary = [
  { day: 1, title: "Hotel pickup, around 7:30 to 8:00 am", description: "A driver collects you from the agreed meeting point and takes you to the departure beach. Confirm the pickup time and what to bring the evening before.", overnight: "Hotel pickup", meals: [], accommodation: "Transfer to the coast" },
  { day: 2, title: "Walk along the beach to the boat", description: "Some boats leave directly from the sand, and the tide may mean a short wade. Wear footwear that can get wet and keep valuables in a dry bag.", overnight: "Departure beach", meals: [], accommodation: "Board with the crew" },
  { day: 3, title: "Boat ride and wildlife watch", description: "The ride may take about 20 to 30 minutes, depending on the departure point and conditions. Watch the water, but remember that dolphins are wild and no sighting is promised.", overnight: "Boat", meals: [], accommodation: "Crew briefing" },
  { day: 4, title: "First snorkel stop, around 45 to 60 minutes", description: "The guide explains entry, signals and reef etiquette, then helps the group find a suitable spot. Turtles may be seen, but the guide will not guarantee wildlife.", overnight: "Reef area", meals: [], accommodation: "Guided snorkel" },
  { day: 5, title: "A second reef stop", description: "If conditions allow, the crew may choose a different part of the reef for another 30 to 45 minutes. The captain can change the route to keep the outing appropriate for the sea.", overnight: "Reef area", meals: [], accommodation: "Second snorkel" },
  { day: 6, title: "Fruit break on the boat", description: "A short break gives you time to drink water, dry off and rest. Confirm food and any allergy needs before departure.", overnight: "On the boat", meals: ["Fruit break"], accommodation: "Rest between swims" },
  { day: 7, title: "Return to the beach and hotel", description: "The boat returns to shore and your driver takes you back, often by late morning or around noon. Times move with tides, weather and the crew's route decisions.", overnight: "Your hotel", meals: [], accommodation: "Return transfer" },
];

export default function MnembaSnorkellingPage() {
  return (
    <ActivityPageLayout
      slug="snorkeling-mnemba-atoll"
      theme="sea"
      heroScene={<DiveHeroScene />}
      hero={{
        title: "Snorkelling Mnemba Atoll: Zanzibar's best-known reef, explained",
        subtitle: "Mnemba Atoll is a coral reef about 3 km off Zanzibar's north-east coast, protected as a marine conservation area around a small private island, and reached by a short boat ride from Matemwe or Nungwi. This guide explains what you will see, how the morning runs, what it costs and how to choose a good trip.",
        image: "/images/gallery/zanzibar-coast.avif",
        imageAlt: "Clear water and a dhow near Zanzibar's north-east coast",
        chips: ["Morning snorkelling", "Matemwe or Nungwi departures", "Wildlife sightings are never guaranteed"],
      }}
      quickFacts={quickFacts}
      sections={sections}
      faqKey="mnemba"
      related={[
        { title: "Sunset dhow cruise", description: "Pair a reef morning with a slower evening on the water.", href: "/zanzibar/activities/sunset-dhow-cruise" },
        { title: "Safari Blue style sea trip", description: "Compare a full day in Menai Bay, with a sandbank and lagoon.", href: "/zanzibar/activities/safari-blue" },
        { title: "Matemwe and Kigomani", description: "Learn about the north-east coast and its tide-shaped shore.", href: "/zanzibar/matemwe-and-kigomani" },
      ]}
      ctaHeading="Snorkel Mnemba with a guide who knows the reef"
      attraction={{
        name: "Mnemba Atoll snorkelling",
        description: "A guided boat trip to snorkel reef sites around Mnemba Island, subject to weather and sea conditions.",
        touristType: ["Snorkelling", "Marine life", "Families with older children"],
        priceUsd: ACTIVITY_FROM_PRICES.snorkelDay,
      }}
    >
      <ZanzibarSection id="facts" eyebrow="QUICK FACTS" title="Mnemba snorkelling, at a glance" tone="foam">
        <BestMonthsRibbon>June to October, with morning departures often preferred for calmer conditions.</BestMonthsRibbon>
        <div className="mt-7"><FactStrip items={facts} footnote="These are planning details. Confirm the route, conditions and written inclusions with the operator before departure." showVerificationMark={false} /></div>
      </ZanzibarSection>

      <ZanzibarSection id="what-is-mnemba" eyebrow="THE PLACE" title="What is Mnemba Atoll?" intro="Mnemba Atoll is a coral reef about 3 km off Zanzibar's north-east coast, surrounding a small private island. Visitors snorkel around the island from a boat and do not land there." tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4 leading-7">
            <p>The word atoll is used locally and by visitors for the reef area. In simple terms, it is a shallow reef platform around an island, not a separate town or a public beach. The island itself is privately owned and has a single lodge, so the usual excursion is about the surrounding water rather than a visit ashore.</p>
            <p>Trips may leave from Matemwe, on the north-east coast, or from Nungwi, at the northern end of Unguja. The boat ride is often shorter from Matemwe, but exact departure points, crossing times and reef stops depend on the operator, tide and sea. Ask which route is planned instead of assuming every trip follows the same track.</p>
            <p>The nearby sea forms part of the Mnemba Island Marine Conservation Area. Marine conservation areas set rules for activities in the water and can use zones with different fee arrangements. A fee applies to visits, and our displayed trip estimate includes it; we confirm the applicable fee and exact zone in writing because amounts and rules may change.</p>
            <p>Protection matters because a reef is a living habitat, not a playground. Coral provides structure for fish and other sea life, while turtles and many reef species depend on healthy feeding and resting areas. Boats, careless anchoring, touching coral and crowding animals can cause harm, so choose a crew that explains safe behaviour and follows local rules.</p>
            <p>Matemwe is often described as the closest departure area, commonly under about 30 minutes by boat, while a Nungwi crossing is often described as roughly 30 to 45 minutes. Treat those as indicative, not a timetable: the crew&apos;s chosen entry point and conditions can change the ride. We ask the operator to confirm the exact timing before your trip.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
            <h3 className="text-xl text-white">Keep the place in perspective</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/85">
              <li><strong className="text-white">The reef is the experience.</strong> The trip is about snorkelling from a boat, not walking around the private island.</li>
              <li><strong className="text-white">The crew chooses the route.</strong> Wind, current, tide and visibility shape where it is sensible to enter the water.</li>
              <li><strong className="text-white">The fee is part of the quote.</strong> Ask which conservation fee is included and whether the route enters a special zone.</li>
              <li><strong className="text-white">A guide makes a difference.</strong> Clear signals and respectful wildlife guidance help beginners feel more prepared.</li>
            </ul>
            <Link href="/zanzibar/matemwe-and-kigomani#mnemba" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[var(--zn-saffron)] underline">Read the Matemwe Mnemba departure guide</Link>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="what-you-see" eyebrow="UNDER THE SURFACE" title="What might I see while snorkelling?" intro="The reef changes between sites and seasons. The descriptions below are possibilities, not a species checklist or promise of a sighting." tone="foam">
        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <TurtleSilhouette />
          {[
            { title: "Corals", likelihood: "Likely", text: "Table corals spread into broad flat plates, while branching corals create smaller thickets. Some formations grow close to the surface, which is why swimmers must keep fins and hands clear." },
            { title: "Reef fish", likelihood: "Very likely", text: "Parrotfish have rounded beaks; angelfish are often disc-shaped and colourful; surgeonfish have compact bodies. Butterflyfish are patterned, snappers move in schools, clownfish shelter near anemones and Moorish idols have long trailing fins." },
            { title: "Sea turtles", likelihood: "Possible", text: "Green turtles are often seen grazing in shallower water, while hawksbills may also occur. Give each animal space to feed and surface, and never touch or chase one." },
            { title: "Dolphins", likelihood: "Possible", text: "Spinner or bottlenose dolphins may be seen during a boat ride, especially in the morning. They are wild animals, and a responsible outing does not approach, circle or promise them." },
            { title: "Rays, eels and octopus", likelihood: "Occasional", text: "These animals can be harder to spot because some rest on the seabed or shelter in reef crevices. Look where the guide points, keep a safe distance and do not reach into holes." },
            { title: "Larger offshore visitors", likelihood: "Occasional reports", text: "Whale sharks, mantas and humpback whales are reported offshore in some seasons, but they are not normal stops on a half-day snorkel. Do not book expecting to see them." },
          ].map((item) => <article key={item.title} className="zanzibar-postcard rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--zn-lagoon-deep)]">{item.likelihood}</p>
            <h3 className="mt-2 text-xl">{item.title}</h3>
            <p className="mt-3 text-sm leading-6">{item.text}</p>
          </article>)}
        </div>
        <p className="mt-5 text-xs leading-5 text-[var(--zn-ocean)]/70">Likelihood words are general guidance only, not a guarantee. A local operator should confirm current conditions and typical sightings for its route.</p>
      </ZanzibarSection>

      <ZanzibarSection id="trip-run" eyebrow="A TYPICAL MORNING" title="How does the Mnemba trip run?" intro="This seven-step outline shows one possible half-day, not a fixed schedule. Your operator confirms pickup, route and conditions." tone="sand">
        <ItineraryTimeline days={itinerary} />
        <Callout className="mt-6" variant="note" title="Times can move">Tides and weather can change the order of the stops. Your guide and captain decide when and where conditions are suitable, so keep the rest of the day flexible.</Callout>
      </ZanzibarSection>

      <ZanzibarSection id="worth-it" eyebrow="A BALANCED VIEW" title="Is Mnemba snorkelling worth it?" intro="It can be worth it if you want a guided reef trip, clear water and the chance to see turtles or reef fish. The experience is still shaped by the day, the guide and the group." tone="foam">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 leading-7">
            <p>The strongest reason to go is the time spent looking below the surface with someone who can point out reef life and explain how to move safely. For a first-timer, a patient guide and flotation support can make the difference between a nervous first swim and a more relaxed one.</p>
            <p>There are trade-offs. July and August can be busy, and other boats may share the reef. Conditions vary with tide, wind and visibility, so a photo from one calm morning does not describe every trip. The quality also depends on group size, clear safety instructions and whether the crew gives wildlife space.</p>
            <p>Our planning preference is to request an early departure and a manageable group, with a guide who explains reef and dolphin etiquette. Please ask us to confirm the actual boat and group size for your date rather than assuming these details are guaranteed.</p>
          </div>
          <IsItForMe
            greatIf={["You enjoy being on the water and want guided snorkelling.", "You can swim comfortably or are happy to use a flotation aid.", "You are interested in reef life and understand sightings vary."]}
            thinkTwiceIf={["You feel unsafe in open water or strongly dislike boat rides.", "You expect to land on the private island or see a specific animal.", "You need a fully step-free activity or have very young children."]}
          />
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="price" eyebrow="COSTS AND INCLUSIONS" title="How much does a Mnemba snorkel trip cost?" intro={`Our modelled estimate starts from US$${ACTIVITY_FROM_PRICES.snorkelDay} per person, including a conservation fee and snorkelling equipment. We confirm the current total and exact inclusions before you book.`} tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 leading-7">
            <p>The price changes with the departure beach, group size and boat arrangement. A private boat gives your party more control over the pace, while a shared boat spreads some costs across more guests. A half-day trip costs differently from a longer outing that includes a beach lunch.</p>
            <p>Ask whether the quote includes transfers, masks and fins, flotation, water, fruit, lunch and the marine conservation fee. Fees can differ between zones, including a higher fee in the special area around the island. Our estimate includes a fee, but the exact fee and route must be confirmed for your trip.</p>
            <p>Prices vary considerably across the island because the boat, group size and included transport are not always the same. A very low price may mean a larger shared boat or fewer included services, so compare the full written list rather than just the starting amount. Never pay until you understand the meeting point, cancellation terms and what happens if the sea is unsuitable.</p>
          </div>
          <aside className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-xl">From-price guide</h3>
            <p className="mt-3 text-3xl font-bold text-[var(--zn-clove)]">From US${ACTIVITY_FROM_PRICES.snorkelDay} per person</p>
            <p className="mt-3 text-sm leading-6">This is a modelled estimate, not a confirmed supplier offer. The written quote should identify the boat, guide, equipment, conservation fee, transfer and any food or drinks.</p>
            <Link href="/plan-your-safari?destination=zanzibar&activity=snorkeling-mnemba-atoll" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[var(--zn-coral)] px-5 font-bold text-white">Ask for a current Mnemba quote</Link>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="best-time" eyebrow="SEASON AND LIGHT" title="When is the best time to snorkel Mnemba?" intro="June to October is often the drier, calmer window, and morning departures are commonly preferred. No month guarantees clear water or a trip that can safely operate." tone="foam">
        <SeasonGrid data={seasonData} />
        <div className="mt-7"><ClimateRibbon months={ZANZIBAR_CLIMATE} /></div>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Morning or afternoon?</h3><p className="mt-2 text-sm leading-6">Morning can bring less wind and a more comfortable start, though the actual visibility depends on recent weather, tide and the reef site. Afternoon can still be enjoyable, but the guide should check the conditions rather than rely on a general rule.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">What does clear water mean?</h3><p className="mt-2 text-sm leading-6">On a good day, the water can look very clear and let you see reef shapes below you. Rain, wind, waves, sunlight and boat traffic affect what you can see, so treat visibility as a condition, not a promise.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="dolphin-etiquette" eyebrow="WILDLIFE RESPECT" title="Dolphin etiquette: how to keep the encounter gentle" tone="midnight">
        <Callout variant="tip" title="Distance is part of a good sighting">
          <p>Dolphins are wild animals, not a scheduled attraction. Keep a respectful distance, do not chase or enter the water with them, and avoid boats that circle, block or crowd a group. We ask operators to follow these principles and to explain the plan before boarding; confirm the current practice when you book.</p>
          <p className="mt-3">If dolphins are not seen, the trip has not failed. The reef, the boat ride and the chance to learn about the marine area are still the experience. Let animals choose whether to pass nearby, and never pressure the captain to pursue them.</p>
        </Callout>
      </ZanzibarSection>

      <ZanzibarSection id="first-timers" eyebrow="PRACTICAL TIPS" title="Snorkelling basics for first-timers" intro="Small preparations help you feel settled before the boat reaches the reef. Tell the guide about swimming confidence, health needs and equipment fit." tone="sand">
        <TipsGrid items={firstTimerTips} />
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <Callout variant="note" title="What to bring">
            <p>Pack swimwear, a rash vest, hat, reef-conscious sunscreen, towel, dry bag, drinking water and a light layer for the ride back. A waterproof camera is useful if you can keep it secure, and small cash may be handy for a tip.</p>
            <p className="mt-3">If you are prone to motion sickness, ask your pharmacist or doctor about options before you travel. Do not take a medicine or dose based on a general travel page.</p>
          </Callout>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Snorkel or dive?</h3>
            <p className="mt-3 text-sm leading-7">Snorkelling keeps you at the surface and focuses on the shallow reef, so it is often a practical first way to explore. Diving reaches deeper water and the outer reef wall, where conditions and training requirements are different.</p>
            <p className="mt-3 text-sm leading-7">A certified dive needs the appropriate qualification and a licensed dive centre. A supervised try-dive may be possible for a beginner, depending on health, age and the centre&apos;s assessment. Ask us about arrangements and current prices; no dive price is included in this snorkelling estimate.</p>
          </article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="compare" eyebrow="CHOOSE YOUR SEA DAY" title="Mnemba or another Zanzibar snorkel option?" intro="These trips offer different lengths and settings. Compare them by the kind of day you want, not just by the word snorkelling." tone="foam">
        <ComparisonTable
          caption="Comparison of Mnemba Atoll, Prison Island and a Safari Blue style Menai Bay trip"
          columns={["Mnemba Atoll", "Prison Island", "Safari Blue style day"]}
          rows={[
            { label: "Reef and water", values: ["A dedicated reef outing, often the strongest choice for snorkelling.", "Shallow, easy snorkelling may be possible, but it is not the Mnemba reef.", "Snorkelling is one part of a longer day with a sandbank and lagoon."] },
            { label: "Time", values: ["Usually a half day, about 4 to 5 hours door to door.", "Often a shorter half-day boat visit from Stone Town.", "A full day, often about 7 to 9 hours with road transfer."] },
            { label: "Good fit", values: ["Confident swimmers and guided beginners who want reef time.", "Visitors wanting island history and an easy boat outing.", "Travellers who want varied stops, lunch and a longer sea day."] },
            { label: "Price feel", values: [`From US$${ACTIVITY_FROM_PRICES.snorkelDay} per person, modelled estimate.`, `From US$${ACTIVITY_FROM_PRICES.prisonIsland} per person, modelled estimate.`, `From US$${ACTIVITY_FROM_PRICES.safariBlue} per person, modelled estimate.`] },
            { label: "Crowds", values: ["Other boats may share the reef, especially in busy months.", "Visitor numbers depend on the boat and island access.", "Group size and boat arrangement vary by operator."] },
          ]}
        />
        <div className="mt-6"><PairWith items={[
          { title: "Prison Island", text: "Add a historic island visit and tortoise sanctuary from Stone Town. Snorkelling there is shallow and should not be mistaken for Mnemba.", href: "/zanzibar/activities/prison-island" },
          { title: "Safari Blue style sea trip", text: "Compare the full-day Menai Bay outing, sandbank and lagoon.", href: "/zanzibar/activities/safari-blue" },
          { title: "Sunset dhow cruise", text: "Keep a relaxed evening on the water after a morning snorkel.", href: "/zanzibar/activities/sunset-dhow-cruise" },
          { title: "Zanzibar packages", text: "See how a reef trip can fit into a beach or island itinerary.", href: "/zanzibar/packages" },
        ]} /></div>
      </ZanzibarSection>

      <ZanzibarSection id="plan" eyebrow="PLAN THE DAY" title="Keep the rest of your Zanzibar plan flexible" intro="A morning trip can pair well with a quiet afternoon, a meal near your stay or an evening sail. Leave transfer time between activities and allow the operator to change the order around the sea." tone="sand">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">A tide and sun note</h3>
            <p className="mt-3 text-sm leading-7">The sun angle changes how coral colours and fish appear, while wind and water movement can change visibility. Morning is a useful starting preference, not a guarantee. Ask the crew which entry time best fits the tide and weather on your date.</p>
          </article>
          <BookingReadyChecklist />
        </div>
        <div className="mt-7"><PairWith items={[
          { title: "Zanzibar activities", text: "Compare other half-day ideas and build a simple schedule.", href: "/zanzibar/activities" },
          { title: "Zanzibar island guide", text: "Choose the coast and understand its tide and evening rhythm.", href: "/zanzibar" },
          { title: "Matemwe and Kigomani", text: "Compare a north-east base close to common Mnemba departures.", href: "/zanzibar/matemwe-and-kigomani" },
          { title: "Nungwi and Kendwa", text: "Read the north-west guide and its Mnemba notes.", href: "/zanzibar/nungwi-and-kendwa#mnemba" },
        ]} /></div>
      </ZanzibarSection>
    </ActivityPageLayout>
  );
}
