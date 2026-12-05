import type { Metadata } from "next";
import Link from "next/link";
import type { SeasonData } from "@/types/destination";
import ActivityPageLayout from "@/components/zanzibar/ActivityPageLayout";
import { BestMonthsRibbon, BookingReadyChecklist, IsItForMe, PairWith, SunsetHeroScene, SwahiliPhrases } from "@/components/zanzibar/ZanzibarGuideTools";
import Callout from "@/components/inner/Callout";
import ComparisonTable from "@/components/inner/ComparisonTable";
import { SeasonGrid, TipsGrid } from "@/components/destinations/Editorial";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import { ZanzibarSection } from "@/components/zanzibar/ZanzibarPrimitives";
import { ACTIVITY_FROM_PRICES, ZANZIBAR_CLIMATE } from "@/data/zanzibar";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/activities/sunset-dhow-cruise";
const SEO_KEYWORDS = [
  "Zanzibar sunset dhow cruise", "sunset cruise Nungwi", "sunset dhow Kendwa",
  "dhow cruise Stone Town", "sunset boat Zanzibar", "what is a dhow",
] as const;
const quickFacts = [
  { label: "Duration", value: "About 2 to 3 hours", subline: "The cruise itself is often around 1.5 to 2 hours." },
  { label: "Where", value: "Nungwi, Kendwa or Stone Town", subline: "Confirm the departure point and transfer for your stay." },
  { label: "Price", value: `From US$${ACTIVITY_FROM_PRICES.sunsetDhow} per person`, subline: "A modelled estimate, not a supplier-confirmed rate." },
  { label: "Often included", value: "Crew, life jackets, soft drinks and snacks", subline: "Inclusions vary by boat and should be confirmed." },
  { label: "Best time", value: "Dry months, late afternoon", subline: "Check sunset time and tide for the date." },
  { label: "Suits", value: "Couples, families and solo travellers", subline: "Boarding and sea conditions still matter." },
];
const sections = [
  { id: "what-is-a-dhow", label: "What is a dhow?" }, { id: "cruise-timeline", label: "The cruise" },
  { id: "best-coast", label: "Best sunset coast" }, { id: "price", label: "Price" },
  { id: "food", label: "Food and drinks" }, { id: "choose-boat", label: "Choose a boat" },
  { id: "best-time", label: "Best time" }, { id: "make-special", label: "Make it special" },
  { id: "alternatives", label: "Other sunset ideas" }, { id: "faq", label: "FAQs" },
];

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Zanzibar Sunset Dhow Cruise: What to Expect, Price and Best Spots",
    description: "A Zanzibar sunset dhow cruise explained: where it departs, how long it lasts, what is served, the best coast for sunsets, costs and how to choose a good boat.",
    path,
    image: "/images/gallery/zanzibar-coast.avif",
    keywords: [...SEO_KEYWORDS],
    absoluteTitle: true,
  }),
  robots: { index: true, follow: true },
};

// TODO(CONFIRM): verify sail and motor use, durations, departure points, refreshments, safety equipment, cancellation practice and sunset times with current operators.
const sunsetRows = ZANZIBAR_CLIMATE.map(({ month }) => ["June", "July", "August", "September", "October", "December", "January", "February"].includes(month) ? "peak" as const : ["March", "November"].includes(month) ? "good" as const : "quiet" as const);
const seasonData: SeasonData = {
  caption: "Indicative seasonal conditions for a Zanzibar sunset cruise, not a weather forecast",
  rows: [
    { label: "Often drier evenings", months: sunsetRows },
    { label: "Cloud and showers possible", months: ZANZIBAR_CLIMATE.map(({ month }) => ["April", "May"].includes(month) ? "quiet" : ["March", "November"].includes(month) ? "good" : "peak") },
    { label: "Popular holiday dates", months: ZANZIBAR_CLIMATE.map(({ month }) => ["July", "August", "December", "January"].includes(month) ? "peak" : ["June", "September", "February"].includes(month) ? "good" : "quiet") },
  ],
  cards: [
    { range: "June to October", title: "A popular dry-season choice", text: "Evenings are often comfortable and the north-west coast is a natural base for sunset views over open water. Confirm wind and departure time on the day.", icon: "sun" },
    { range: "December to February", title: "Hot and often bright", text: "This period is popular for beach stays, so book a preferred boat early and check the meeting point. Cloud can still change the view.", icon: "compass" },
    { range: "March and November", title: "Keep plans flexible", text: "Short showers and cloud can affect the colour of the sky or the boat schedule. Ask the operator how it handles a change of weather.", icon: "leaf" },
    { range: "April and May", title: "Rainy-season adjustments", text: "The long rains can bring unsettled sea conditions and cancellations. Confirm whether your booking can be moved if the crew does not sail.", icon: "sun" },
  ],
};

const cruiseTimeline = [
  { day: 1, title: "Arrive before departure", description: "Reach the beach about 30 to 45 minutes before the planned start. The crew checks the group and tide, so confirm the meeting point and avoid arriving at the last minute.", overnight: "Departure beach", meals: [], accommodation: "Check in with the crew" },
  { day: 2, title: "Board the boat", description: "You may wade through shallow water to reach a boat, depending on the beach and tide. Quick-dry clothes and shoes that can get wet make boarding easier.", overnight: "On the coast", meals: [], accommodation: "Boarding" },
  { day: 3, title: "Sail along the coast", description: "As the boat moves out, the light changes from bright afternoon sun to warmer gold. A traditional sail may be raised, though some boats use a motor as well.", overnight: "Coastal water", meals: [], accommodation: "Sailing or motor-assisted" },
  { day: 4, title: "Share a drink or snack", description: "Some operators serve water, soft drinks or light snacks while the boat is out. Check what is included and tell the crew about allergies or dietary needs before departure.", overnight: "On the water", meals: ["Light snack, if included"], accommodation: "Refreshment stop" },
  { day: 5, title: "Pause for the sunset", description: "The sun often drops quickly near the horizon, so have your camera ready before the sky changes. Colour can linger after the sun disappears, and the crew chooses a safe position for the boat.", overnight: "West-facing water", meals: [], accommodation: "Golden hour" },
  { day: 6, title: "Return in the dusk", description: "The boat heads back as the light fades, sometimes beneath a bright moon or first stars. Follow the crew's directions when stepping ashore and confirm your return transfer before you set out.", overnight: "Return beach", meals: [], accommodation: "Disembark and transfer" },
];

const boatTips = [
  { title: "Ask how many guests", text: "A smaller group often feels quieter and leaves more room to move, but boat sizes differ. Confirm the maximum number rather than relying on a photo.", icon: "heart" },
  { title: "Check the safety briefing", text: "Ask whether life jackets are available for every passenger and how the crew gives instructions. Knowing where equipment is and who to follow makes boarding calmer.", icon: "compass" },
  { title: "Ask about the sail", text: "Some tourist dhows are motor-assisted, especially when wind is light. If sailing is important to you, ask how the boat is powered on the planned route.", icon: "wind" },
  { title: "Check the timing", text: "Ask for the meeting and return times, then compare them with sunset for your date. Leaving too late can mean missing the changing light or rushing the return.", icon: "clock" },
  { title: "Read the inclusions", text: "Confirm water, soft drinks, snacks, transfers and any fees in writing. This helps you compare the whole trip rather than only the starting price.", icon: "check" },
  { title: "Ask about weather changes", text: "Wind and sea state can make a trip unsuitable. Understand whether the operator will reschedule, change the route or refund your payment.", icon: "cloud" },
  { title: "Arrive with a buffer", text: "Boats may time boarding around the tide and the beach can be busy. Arriving early leaves space for a briefing and prevents a rushed start.", icon: "clock" },
];

export default function SunsetDhowCruisePage() {
  return (
    <ActivityPageLayout
      slug="sunset-dhow-cruise"
      theme="sunset"
      heroScene={<SunsetHeroScene />}
      hero={{
        title: "Sunset dhow cruise in Zanzibar: the evening on a traditional sailing boat",
        subtitle: "A dhow is a traditional wooden sailing boat with a triangular sail, and a sunset cruise is an easy way to spend 2 to 3 hours on the water. This guide compares departure areas, what may be served, costs and how to choose a suitable boat.",
        image: "/images/gallery/zanzibar-coast.avif",
        imageAlt: "Traditional dhow sailing along Zanzibar's west-facing coast at sunset",
        chips: ["About 2 to 3 hours", "North-west coast or Stone Town", "Weather and tide dependent"],
      }}
      quickFacts={quickFacts}
      sections={sections}
      faqKey="sunsetDhow"
      related={[
        { title: "Mnemba Atoll snorkelling", description: "Plan a reef morning before a slower sunset evening.", href: "/zanzibar/activities/snorkeling-mnemba-atoll" },
        { title: "Nungwi and Kendwa", description: "Compare west-facing beaches, sailing and evening options.", href: "/zanzibar/nungwi-and-kendwa" },
        { title: "Zanzibar packages", description: "Find an island itinerary with a sunset cruise included.", href: "/zanzibar/packages" },
      ]}
      ctaHeading="Book your sunset on the water"
      attraction={{
        name: "Zanzibar sunset dhow cruise",
        description: "A weather-dependent evening cruise on a traditional wooden sailing boat around Zanzibar's coast.",
        touristType: ["Couples", "Families", "Sailing"],
        priceUsd: ACTIVITY_FROM_PRICES.sunsetDhow,
      }}
    >
      <ZanzibarSection id="best-months" eyebrow="PLAN THE EVENING" title="Start with the season and the sunset" tone="foam">
        <BestMonthsRibbon>June to October is often a practical dry-season window. A late-afternoon departure gives the crew time to board around the tide.</BestMonthsRibbon>
      </ZanzibarSection>

      <ZanzibarSection id="what-is-a-dhow" eyebrow="THE BOAT AND ITS HISTORY" title="What is a dhow?" intro="A dhow is a traditional wooden sailing vessel used across the Indian Ocean and Arabian Sea. Its familiar triangular sail is called a lateen sail." tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4 leading-7">
            <p>For centuries, boats with lateen sails carried trade goods, fish and passengers between ports shaped by monsoon winds. Zanzibar&apos;s history is closely tied to the Indian Ocean trade routes, and the boats remain part of the working and cultural landscape. A walk through <Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/stone-town">Stone Town</Link> adds context to the harbour, old waterfront and trading history.</p>
            <p>Today, some dhows are used for fishing and others for visitor excursions. The shape and movement of a wooden boat can make an evening feel different from a fast motor launch, but a tourist dhow does not always travel under sail alone. Wind may be light, and many boats use a motor for part of the route or to keep a safe schedule.</p>
            <p>That does not make the outing less worthwhile. The appeal can be the slower pace, the outline of a sail against the sky and a view of the coastline from the water. If sailing itself matters to you, ask whether the crew expects to raise the sail on your date and how much of the journey is motor-assisted.</p>
            <p>Boarding is practical rather than formal. Depending on the tide, you may step from the sand into a boat or wade through shallow water. Keep shoes that can get wet and follow the crew&apos;s instructions; a calm boarding brief is more important than a perfect photograph.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
            <h3 className="text-xl text-white">The lateen sail</h3>
            <p className="mt-3 text-sm leading-7 text-white/85">A lateen sail is a triangular sail set on a long diagonal spar. It is a recognisable part of the dhow silhouette, although the exact rig and boat design vary.</p>
            <p className="mt-3 text-sm leading-7 text-white/85">Do not assume the sail will power the whole trip. Evening wind, route, safety and timing all affect how a boat operates.</p>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="cruise-timeline" eyebrow="FROM SHORE TO SHORE" title="What happens on a Zanzibar sunset dhow cruise?" intro="A typical outing combines boarding, a coastal sail, a brief refreshment stop and a return in dusk light. The operator confirms the exact route and schedule." tone="foam">
        <ItineraryTimeline days={cruiseTimeline} />
        <Callout className="mt-6" variant="note" title="A little water may be part of boarding">Some boats leave from a beach where the tide changes how far the water reaches. Choose quick-dry clothing, keep a small dry bag close and ask about accessibility before paying.</Callout>
      </ZanzibarSection>

      <ZanzibarSection id="best-coast" eyebrow="A COASTAL COMPASS" title="Where is best for a Zanzibar sunset?" intro="For a sunset over open water, the north-west coast is usually the clearest choice. Stone Town offers a different view framed by its old waterfront." tone="sand">
        <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl bg-white p-5">
            <svg role="img" aria-labelledby="coast-compass-title" viewBox="0 0 300 230" className="mx-auto max-w-full">
              <title id="coast-compass-title">Simple compass showing Zanzibar&apos;s west-facing sunset side</title>
              <circle cx="150" cy="115" r="85" fill="#f1e2c6" stroke="#0a7f86" strokeWidth="3" />
              <path d="M66 115h168" stroke="#d9503f" strokeWidth="5" strokeDasharray="8 7" />
              <path d="m76 105-18 10 18 10" fill="none" stroke="#d9503f" strokeWidth="5" />
              <text x="150" y="28" textAnchor="middle" fill="#0b3c5d" fontSize="16">N</text>
              <text x="150" y="215" textAnchor="middle" fill="#0b3c5d" fontSize="16">S</text>
              <text x="35" y="120" textAnchor="middle" fill="#0b3c5d" fontSize="14">West</text>
              <text x="266" y="120" textAnchor="middle" fill="#0b3c5d" fontSize="14">East</text>
              <text x="150" y="120" textAnchor="middle" fill="#0b3c5d" fontSize="13">Unguja</text>
            </svg>
            <p className="mt-3 text-center text-xs text-[var(--zn-ocean)]/70">A simple orientation sketch, not to scale.</p>
          </div>
          <div className="space-y-4 leading-7">
            <p><strong>North-west, Nungwi and Kendwa:</strong> the coast faces west over open water, which makes it the classic base for a boat sunset. It is also a practical place to add a beach stay, though the exact boat departure may be at another nearby beach.</p>
            <p><strong>Stone Town harbour:</strong> the evening light falls behind the old waterfront and gives a view of boats, buildings and the harbour. Choose this if you want the city skyline to be part of the scene; confirm the boat&apos;s boarding point and whether transfers are included.</p>
            <p><strong>East coast, Paje, Jambiani and Matemwe:</strong> these areas face the sunrise, so the sun sets behind the island rather than dropping into the sea in front of you. A west-side transfer may be needed for that view. Compare the <Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/nungwi-and-kendwa#sunset">Nungwi and Kendwa sunset guide</Link> with <Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/stone-town">Stone Town</Link> before you choose.</p>
          </div>
        </div>
        <ComparisonTable
          caption="Comparison of sunset dhow departure areas in Zanzibar"
          columns={["Nungwi and Kendwa", "Stone Town", "East coast"]}
          rows={[
            { label: "View", values: ["Sunset over open water.", "Harbour and historic waterfront at golden hour.", "Sunset is generally behind the island, not over the sea."] },
            { label: "Good fit", values: ["Beach evenings and a west-facing horizon.", "Town history and a short harbour cruise.", "A beach stay where the cruise is not the main sunset view."] },
            { label: "What to check", values: ["Exact beach access, tide and return transfer.", "Boarding point, boat route and harbour conditions.", "Transfer time and whether a west-side departure is worthwhile."] },
          ]}
        />
      </ZanzibarSection>

      <ZanzibarSection id="price" eyebrow="COSTS AND DETAILS" title="How much does a Zanzibar sunset dhow cruise cost?" intro={`Our modelled estimate starts from US$${ACTIVITY_FROM_PRICES.sunsetDhow} per person. The final rate depends on the boat, group size, departure point and what is served.`} tone="foam">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 leading-7">
            <p>A shared boat generally costs less per person than a private one, but it can carry more guests and may include fewer snacks. A private boat for two costs more per person, while giving your group more control over the pace and space.</p>
            <p>Price also changes with the departure beach, transfer distance and whether water, soft drinks, snacks or a meal are included. A cake, flowers or music are special requests, not part of the starting estimate. Ask for the group size, boat type, life jackets and return transfer in the written quote.</p>
            <p>Prices should always be read as a starting point, not a promise of a specific boat or menu. Weather can alter the route or cancel an outing, so check the operator&apos;s policy before payment. We confirm current availability, the meeting point and the full price before you decide.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--zn-saffron)]">Modelled estimate</p>
            <p className="mt-3 text-3xl font-bold text-white">From US${ACTIVITY_FROM_PRICES.sunsetDhow} per person</p>
            <p className="mt-3 text-sm leading-6 text-white/85">This does not confirm the boat, refreshments or transfer. Your quote sets out the agreed inclusions and any change policy.</p>
            <Link href="/plan-your-safari?destination=zanzibar&activity=sunset-dhow-cruise" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[var(--zn-coral)] px-5 font-bold text-white">Ask for a sunset cruise quote</Link>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="food" eyebrow="ON-BOARD REFRESHMENTS" title="What food and drinks might be served?" intro="Refreshments vary by operator, boat and price. Ask what is included and mention allergies or preferences before you confirm." tone="sand">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Water and soft drinks</h3><p className="mt-2 text-sm leading-6">Some cruises offer drinking water, juice or soft drinks. Confirm whether these are included, served throughout or available only at one point in the trip.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Light snacks</h3><p className="mt-2 text-sm leading-6">Fruit or a small fried snack may be offered, but it is not standard on every boat. Eat beforehand if you need a proper meal and confirm food allergies in advance.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Alcohol and dietary needs</h3><p className="mt-2 text-sm leading-6">Some boats or resorts may offer beer, wine or cocktails, while others do not. Zanzibar is mostly Muslim, so alcohol is not served everywhere on shore; ask rather than assume. Vegetarian food can often be arranged when requested early.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="choose-boat" eyebrow="COMPARE BEFORE PAYING" title="How do I choose a good sunset cruise?" intro="A good choice is not only about the view. Check the boat, group, safety briefing, inclusions and weather plan before booking." tone="foam">
        <TipsGrid items={boatTips} />
        <div className="mt-7"><BookingReadyChecklist /></div>
      </ZanzibarSection>

      <ZanzibarSection id="best-time" eyebrow="SEASON AND SKY" title="When is the best time for a sunset dhow cruise?" intro="Dry months are often the most reliable for a clear horizon, though clouds can create dramatic colour and weather can change any day's plan." tone="sand">
        <SeasonGrid data={seasonData} />
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Be ready before the sun drops</h3><p className="mt-2 text-sm leading-6">Near the equator, sunset often falls somewhere around 6 pm to 6:45 pm through the year, but exact timing changes by date. Confirm the time and board early so the crew is not rushing to reach the view.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Full moon evenings</h3><p className="mt-2 text-sm leading-6">A full moon can brighten the water after sunset. Kendwa can also be busier around some full-moon events, so ask about local activity and return timing if you prefer a quiet evening.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="make-special" eyebrow="PERSONAL TOUCHES" title="Make the evening personal, without assuming extras" tone="midnight">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-4 leading-7 text-white/85">
            <p>A private dhow for two, a celebration cake, flowers, a photographer or a proposal arrangement may be possible as an extra. None is included in the displayed starting price unless your written quote says so.</p>
            <p>You can also plan a beach dinner after the cruise or keep the evening simple and return to your hotel. Ask whether the timing, transfer and dietary arrangements work before confirming a special occasion.</p>
          </div>
          <SwahiliPhrases />
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="alternatives" eyebrow="ANOTHER WAY TO WATCH THE SKY" title="Other ways to enjoy a Zanzibar sunset" intro="A boat is only one option. Choose a place that fits how much movement, noise and planning you want." tone="foam">
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">A beach terrace</h3><p className="mt-2 text-sm leading-6">A hotel terrace or beach bar can offer a comfortable seat and a drink without boarding a boat. Reserve ahead in busy periods and ask whether the setting is public or for guests.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Stone Town rooftop</h3><p className="mt-2 text-sm leading-6">A rooftop gives you a town view, warm air and the harbour nearby. Ask about access, stairs, food service and whether you need a reservation.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Forodhani Gardens</h3><p className="mt-2 text-sm leading-6">The waterfront is a lively place for an evening walk and local food stalls when they are operating. Keep valuables secure and check opening on your date.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">A quiet beach walk</h3><p className="mt-2 text-sm leading-6">If you would rather avoid a schedule, ask your accommodation about a suitable shoreline and safe route. Follow local tide advice and do not walk alone in isolated areas after dark.</p></article>
        </div>
        <div className="mt-7"><IsItForMe
          greatIf={["You want a gentle evening activity and a view from the water.", "You enjoy boats, warm light and a shared social experience.", "You can board from a beach and remain comfortable at sea."]}
          thinkTwiceIf={["You need a guaranteed clear sunset or a silent private trip.", "You are very prone to motion sickness or anxious on boats.", "You cannot manage a wading entry or the operator cannot meet your access needs."]}
        /></div>
      </ZanzibarSection>

      <ZanzibarSection id="pair-with" eyebrow="PAIR IT WITH" title="Make one evening part of a balanced stay" tone="sand">
        <PairWith items={[
          { title: "Mnemba Atoll snorkelling", text: "Combine an early reef outing with a relaxed evening cruise, leaving time to rest between them.", href: "/zanzibar/activities/snorkeling-mnemba-atoll" },
          { title: "Nungwi and Kendwa", text: "Choose a north-west beach base for sunsets over open water and a choice of evening plans.", href: "/zanzibar/nungwi-and-kendwa" },
          { title: "Zanzibar packages", text: "Compare the north coast and honeymoon itineraries, which include a sunset dhow experience.", href: "/zanzibar/packages" },
          { title: "Zanzibar honeymoon guide", text: "Plan the right balance of Stone Town, a coast stay and a sunset dhow experience.", href: "/zanzibar/honeymoon" },
          { title: "Zanzibar activities", text: "Browse other guided days and plan around your arrival coast.", href: "/zanzibar/activities" },
        ]} />
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <BookingReadyChecklist />
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Before you set out</h3>
            <p className="mt-3 text-sm leading-7">Bring a light layer for the breeze, quick-dry clothes, sunglasses, sunscreen, a phone or camera with a strap, insect repellent for after dark and small cash for a tip. Secure loose items before boarding and keep your hands free when stepping between shore and boat.</p>
          </article>
        </div>
      </ZanzibarSection>
    </ActivityPageLayout>
  );
}
