import type { Metadata } from "next";
import Link from "next/link";
import ComparisonTable from "@/components/inner/ComparisonTable";
import { SeasonCards, SeasonGrid, TipsGrid } from "@/components/destinations/Editorial";
import type { SeasonData, SeasonRating, TipData } from "@/types/destination";
import ActivitySectionNav from "@/components/zanzibar/ActivitySectionNav";
import {
  SafariBeachCostBuilder,
  SafariBeachPlanTabs,
} from "@/components/zanzibar/CombinationPlanningTools";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import {
  ZanzibarFactStrip,
  ZanzibarHero,
  ZanzibarSection,
  zanzibarWhatsAppHref,
} from "@/components/zanzibar/ZanzibarPrimitives";
import JsonLd from "@/components/seo/JsonLd";
import {
  DOMESTIC_FLIGHT_NOTE,
  SAFARI_BEACH_PLANS,
  VISITOR_INSURANCE_COPY,
  ZANZIBAR_CLIMATE,
  ZANZIBAR_FAQS,
  ZANZIBAR_PACKAGES,
  ZANZIBAR_PRICE_NOTE,
  ZANZIBAR_SEASON_RULES,
} from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/safari-and-beach";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Tanzania Safari", href: "/tanzania-safari" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Safari and Beach", href: path },
];
const navSections = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "sample-plans", label: "Sample plans" },
  { id: "flights", label: "Flights" },
  { id: "costs", label: "Costs" },
  { id: "seasons", label: "Seasons" },
  { id: "coasts", label: "Choose a coast" },
  { id: "mistakes", label: "Avoid mistakes" },
  { id: "practical", label: "Practical notes" },
  { id: "faq", label: "FAQs" },
];
const seoKeywords = [
  "Tanzania safari and Zanzibar beach",
  "combine safari and Zanzibar",
  "Tanzania safari beach itinerary",
  "safari then Zanzibar",
  "Serengeti to Zanzibar flight",
  "northern circuit and Zanzibar",
  "Zanzibar after safari",
  "Tanzania safari and beach cost",
  "Kilimanjaro and Zanzibar",
  "safari beach holiday Tanzania",
];
const safariBeachPackages = ZANZIBAR_PACKAGES.filter((item) =>
  item.slug === "zanzibar-beach-break" || item.slug === "zanzibar-honeymoon-escape",
);
const climateRatings: SeasonRating[] = ZANZIBAR_CLIMATE.map(({ rain }) =>
  rain === "dry" ? "peak" : rain === "short rains" ? "good" : "quiet",
);
const rainRatings: SeasonRating[] = ZANZIBAR_CLIMATE.map(({ rain }) =>
  rain === "long rains" ? "peak" : rain === "short rains" ? "good" : "quiet",
);
const seasonData: SeasonData = {
  caption: "Indicative planning conditions across the year, not a weather or wildlife forecast",
  rows: [
    { label: "Generally drier island period", months: climateRatings },
    { label: "Rainfall planning context", months: rainRatings },
  ],
  cards: [
    { range: "June to October", title: "A popular combined window", text: "These months are generally drier on Zanzibar and are a common time to travel on the northern safari circuit. Demand can be high, and wildlife movement is never guaranteed.", icon: "sun" },
    { range: "December to February", title: "Hot and busy", text: "This period is generally drier, with warm seas and popular holiday dates. Confirm rooms and domestic connections early, especially around Christmas and New Year.", icon: "heart" },
    { range: "March to May", title: "Long rains", text: "Heavier rain can affect road conditions, outdoor plans and some island accommodation openings. Confirm each property is operating and leave flexibility for weather-dependent activities.", icon: "cloud" },
    { range: "November", title: "Short rains", text: "Showers may be brief, but conditions vary. Check current accommodation openings and keep boat trips and connections flexible.", icon: "leaf" },
  ],
};
const mistakes: TipData[] = [
  { title: "Scheduling a tight flight connection", text: "A park drive, road transfer and domestic flight can each change with weather or operations. Leave a practical buffer and avoid connecting directly to a long-haul flight when a delay would be costly.", icon: "clock" },
  { title: "Assuming every safari airstrip serves Zanzibar", text: "Routes depend on the date, carrier and departure airstrip. Confirm the operating schedule and final transfer in writing before arranging the island stay.", icon: "plane" },
  { title: "Packing a hard-sided suitcase for a small plane", text: "Light-aircraft baggage rules can be strict and differ by carrier. Check the current weight and bag dimensions, including camera gear and hand luggage.", icon: "compass" },
  { title: "Putting too many parks into a short trip", text: "Long drives and park entry procedures reduce time for wildlife viewing. Choose fewer stops if you want a calmer pace and a better chance to enjoy each area.", icon: "route" },
  { title: "Expecting every Zanzibar beach to swim the same way", text: "Tides shape many east-coast shorelines, while the north-west is often easier to plan for swimming across tide changes. Confirm the exact beach and follow local advice.", icon: "sun" },
  { title: "Treating a starting price as a full trip total", text: "Island package estimates, domestic flights, park fees and international flights may be separate. Ask for a written breakdown that names each inclusion and exclusion.", icon: "camera" },
];

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Tanzania Safari and Zanzibar Beach: How to Combine Them Well",
    description: "Plan a Tanzania safari and Zanzibar beach trip with practical routes, flight and luggage advice, sample itineraries, seasonal guidance, cost notes and FAQs.",
    path,
    image: "/images/gallery/serengeti-plains.webp",
    keywords: seoKeywords,
    absoluteTitle: true,
  }),
  robots: { index: true, follow: true },
};

const formatUsd = (amount: number) => `US$${amount.toLocaleString("en-US")}`;

export default function SafariAndBeachPage() {
  const packageList = safariBeachPackages.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "TouristTrip",
      name: item.title,
      description: item.summary,
      url: `${siteConfig.url}/zanzibar/packages#${item.slug}`,
    },
  }));
  const planList = SAFARI_BEACH_PLANS.map((plan, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "TouristTrip",
      name: plan.title,
      description: `${plan.summary} ${plan.bestFor}`,
      itinerary: {
        "@type": "ItemList",
        itemListElement: plan.steps.map((step, stepIndex) => ({
          "@type": "ListItem",
          position: stepIndex + 1,
          item: {
            "@type": "TouristTrip",
            name: `Day ${step.day}: ${step.title}`,
            description: step.text,
          },
        })),
      },
    },
  }));

  return (
    <div data-zanzibar-theme="journey" className="zanzibar-journey-page">
      <div aria-hidden="true" className="zanzibar-journey-scroll-scene">
        <div className="zanzibar-journey-scroll-sky" />
        <div className="zanzibar-journey-scroll-sea" />
      </div>
      {/* IMAGE BRIEF: Serengeti grassland at first light with an acacia silhouette, no identifiable people. */}
      <ZanzibarHero
        title="Tanzania safari and Zanzibar beach: how to combine them well"
        subtitle="A mainland safari followed by Zanzibar can make a satisfying Tanzania trip, but the flights, park route and island pace need to fit together. Compare four sample plans, then confirm the real connections and costs for your dates."
        image="/images/gallery/serengeti-plains.webp"
        imageAlt="Open Serengeti grassland and an acacia tree in warm early light"
        breadcrumbs={breadcrumbs}
        chips={["7 to 14 day outlines", "Mainland safari plus island stay", "Routes and costs explained"]}
        secondaryLabel="Compare sample plans"
        secondaryHref="#sample-plans"
        mood="journey"
      />
      <ActivitySectionNav sections={navSections} />

      <ZanzibarSection id="quick-answer" eyebrow="THE SHORT ANSWER" title="Should I visit Zanzibar before or after a Tanzania safari?" tone="foam">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4 leading-7">
            <p><strong>For most travellers, Zanzibar works best after the safari.</strong> You finish the early starts and long drives first, then use the island for a slower change of pace. The order can change if flight dates, park routing or your preferred arrival time make another sequence more practical.</p>
            <p>There is no single flight pattern that suits every itinerary. A scheduled or light-aircraft service may connect the northern safari circuit or Arusha with Zanzibar, but timetables, baggage rules and operating days change. Confirm the route before paying for the international flight home.</p>
            <p>These examples are planning outlines, not fixed departures. The park sequence, nights, accommodation, domestic connection and transfer time must be checked together. We price the island stay separately from any mainland safari unless your written quote explicitly combines them.</p>
            <p>If your plans leave a free day in Arusha before the island connection, compare the <Link href="/day-trips" className="font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">day trips from Arusha</Link> and confirm how the park visit fits with your flight schedule.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/zanzibar/packages" className="inline-flex min-h-11 items-center rounded-full bg-[var(--zn-ocean)] px-5 font-semibold text-white underline-offset-4 hover:underline">Compare Zanzibar package prices</Link>
              <Link href="/safaris/packages" className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-ocean)]/30 px-5 font-semibold text-[var(--zn-ocean)] underline-offset-4 hover:underline">Browse mainland safari packages</Link>
              <Link href="/experiences/honeymoon-and-romance" className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-ocean)]/30 px-5 font-semibold text-[var(--zn-ocean)] underline-offset-4 hover:underline">Explore a honeymoon safari</Link>
            </div>
          </div>
          <ZanzibarFactStrip facts={[
            { title: "Start with the route", text: "Choose the mainland park order before fixing the flight to the island." },
            { title: "Protect the connection", text: "Build a buffer before your international departure." },
            { title: "Check luggage early", text: "Small aircraft may have strict soft-bag and weight limits." },
            { title: "Keep costs separate", text: "Compare safari, flight and Zanzibar stay as distinct quote lines." },
          ]} />
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="sample-plans" eyebrow="FOUR WAYS TO PACE IT" title="Which safari and beach itinerary fits your time?" intro="Use these day-by-day outlines to compare pace and island nights. The final route depends on flight schedules, park access, arrival time and the areas you want to visit." tone="sand">
        <SafariBeachPlanTabs />
        <p className="mt-5 rounded-2xl border border-[var(--zn-coral)]/25 bg-white p-5 text-sm leading-6">
          Sample days show an order, not a guaranteed driving time or wildlife sighting. We confirm park permits, airstrip transfers, flight details and overnight stops before issuing a final itinerary.
        </p>
      </ZanzibarSection>

      <ZanzibarSection id="flights" eyebrow="CONNECT THE MAINLAND AND ISLAND" title="How do the safari-to-Zanzibar flights work?" intro="A flight can save a long return drive, but the right connection depends on the park route and the operating schedule." tone="foam">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4 leading-7">
            <p>Many routes use a small aircraft from an airstrip near the safari area, while other plans return to Arusha before continuing. Some services may connect with Zanzibar directly; others require a change or an overnight stop. The route and flight time need to be checked against the exact safari finish.</p>
            <p>{DOMESTIC_FLIGHT_NOTE}</p>
            <p>The estimate is not a fare or an included package price. Domestic flight availability, baggage allowance, transfer to the airstrip and the onward connection all need separate confirmation in your written quote.</p>
          </div>
          <figure className="zanzibar-journey-route p-4 sm:p-6">
            <svg role="img" aria-labelledby="journey-map-title journey-map-description" viewBox="0 0 640 220" className="w-full">
              <title id="journey-map-title">Illustrative safari to Zanzibar route</title>
              <desc id="journey-map-description">A dotted route connects a northern safari area with Arusha and Zanzibar. Actual flight routes vary.</desc>
              <path d="M44 162 C130 130 154 52 246 65 S356 174 424 120 S518 44 594 74" fill="none" stroke="#286b70" strokeWidth="5" strokeLinecap="round" strokeDasharray="9 12" className="zanzibar-journey-route-path" />
              <circle cx="48" cy="162" r="13" fill="#75503d" />
              <circle cx="310" cy="112" r="13" fill="#c88449" />
              <circle cx="594" cy="74" r="13" fill="#287c7d" />
              <g className="zanzibar-journey-plane" aria-hidden="true">
                <path d="M80 135l28-10 20-31 8 2-9 31 22 17-3 6-28-10-12 17-5-1 5-23-25 7z" fill="#173a45" />
              </g>
              <text x="48" y="198" textAnchor="middle" fill="#173a45" fontSize="16">Safari area</text>
              <text x="310" y="151" textAnchor="middle" fill="#173a45" fontSize="16">Arusha</text>
              <text x="594" y="111" textAnchor="middle" fill="#173a45" fontSize="16">Zanzibar</text>
            </svg>
            <figcaption className="mt-3 text-xs leading-5 text-[var(--zn-ocean)]/75">Illustrative route only. Airstrips, connections and operating days vary by itinerary.</figcaption>
          </figure>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Leave a connection buffer</h3>
            <p className="mt-3 text-sm leading-7">A game drive, road transfer and flight do not always run to the same clock. Avoid treating a same-day domestic arrival as a guaranteed connection to an international departure, and consider an overnight buffer when the onward flight is important.</p>
          </article>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Ask about the whole transfer</h3>
            <p className="mt-3 text-sm leading-7">Confirm the safari pickup, airstrip transfer, check-in time, baggage allowance, Zanzibar arrival point and island transfer. A flight ticket alone does not explain who handles each part of the journey.</p>
          </article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="luggage" eyebrow="BEFORE YOU PACK" title="What luggage works on a safari flight?" intro="Small aircraft can have different baggage rules from international airlines. Treat the current carrier allowance as the source of truth." tone="sand">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Check before buying a bag</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6">
              <li>Ask for the current total weight and bag dimension limits for your exact flight.</li>
              <li>Confirm whether camera equipment, a daypack and hand luggage count toward the allowance.</li>
              <li>Use a soft-sided bag if the operator requires one, and avoid packing fragile items in checked luggage.</li>
              <li>Ask what happens if a bag exceeds the limit, including whether excess baggage can travel separately.</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Keep essentials with you</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6">
              <li>Keep passports, prescriptions, valuables and one change of clothes in your allowed hand baggage.</li>
              <li>Pack safari layers, sun protection and a light island cover-up where they are easy to reach.</li>
              <li>Leave space for beach items, but check airline rules for liquids and batteries.</li>
              <li>Do not assume a Zanzibar hotel can store extra luggage unless it confirms the service.</li>
            </ul>
          </article>
        </div>
        <p className="mt-5 rounded-2xl bg-[var(--zn-foam)] p-5 text-sm leading-6">Baggage limits are set by the airline or aircraft operator and may change. We reconfirm the current allowance with the carrier for your travel dates instead of publishing a single weight as universal.</p>
      </ZanzibarSection>

      <ZanzibarSection id="costs" eyebrow="UNDERSTAND THE QUOTE" title="What does a safari and Zanzibar trip cost?" intro="There is no dependable combined price until the mainland route, flight and island stay are known. Compare each part separately and check the written inclusions." tone="foam">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Mainland safari", text: "Park fees, vehicle and guide, accommodation, meals and any included activities depend on the parks, season and group size. Ask for each item to be clear in the safari quote.", href: "/safaris/packages" },
            { title: "Domestic connection", text: "The flight, transfer to the airstrip, baggage and any overnight stop depend on the selected route and operating schedule. Treat this as a separate quote line.", href: "#flights" },
            { title: "Zanzibar stay", text: "The island estimate depends on coast, room style, season, nights and listed experiences. Compare current Zanzibar land packages without adding a mainland safari total.", href: "/zanzibar/packages" },
          ].map((item) => (
            <article key={item.title} className="rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-5">
              <h3 className="text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6">{item.text}</p>
              <Link href={item.href} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Review this part</Link>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <h3 className="mb-4 text-2xl">Estimate island accommodation only</h3>
          <SafariBeachCostBuilder />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {safariBeachPackages.map((item) => (
            <article key={item.slug} className="rounded-3xl bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--zn-lagoon-deep)]">Zanzibar land package only</p>
              <h3 className="mt-2 text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6">{item.summary}</p>
              <p className="mt-3 text-lg font-bold">{formatUsd(item.prices.midRange.low[2])} <span className="text-sm font-normal">per person sharing, modelled low-season estimate</span></p>
              <Link href={`/zanzibar/packages#${item.slug}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">See package details and price matrix</Link>
            </article>
          ))}
        </div>
        <p className="mt-5 rounded-2xl border border-[var(--zn-coral)]/25 bg-white p-5 text-sm leading-6">{ZANZIBAR_PRICE_NOTE} The package figures above are Zanzibar land estimates only. They are not a combined safari, flight and beach total.</p>
      </ZanzibarSection>

      <ZanzibarSection id="seasons" eyebrow="CHOOSE DATES FOR YOUR PRIORITIES" title="When is the best time for safari and Zanzibar?" intro="June to October is a common dry-season choice for a combined trip, while December to February is also generally drier on the island. Wildlife movement and weather are not guaranteed." tone="sand">
        <SeasonGrid data={seasonData} />
        <SeasonCards items={seasonData.cards} />
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Dry periods and busy dates</h3>
            <p className="mt-3 text-sm leading-7">{ZANZIBAR_SEASON_RULES.high} On safari, the best region for wildlife changes through the year. Ask about the park route and current wildlife movement for your dates rather than expecting a particular sighting.</p>
          </article>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Rainy periods and flexible plans</h3>
            <p className="mt-3 text-sm leading-7">{ZANZIBAR_SEASON_RULES.low} Confirm that your selected accommodation is operating and allow flexibility for outdoor activities, roads and domestic connections.</p>
          </article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="coasts" eyebrow="CHOOSE THE ISLAND STAY" title="Which Zanzibar coast should follow the safari?" intro="Choose a coast around the kind of beach day you want, then confirm the exact property and transfer." tone="foam">
        <ComparisonTable
          caption="Compare Zanzibar coast options after a Tanzania safari"
          columns={["Stone Town", "North and north-west", "North-east", "East coast"]}
          rows={[
            { label: "Best fit", values: ["History, food and arrival logistics.", "Swimming plans, sunsets and more evening choices.", "A quieter base and boat trips toward Mnemba.", "Tidal scenery, wind sports and village life."] },
            { label: "Swimming", values: ["Not a beach base.", "Often easier to plan across tide changes.", "Check the exact shoreline and tide.", "Water can retreat far across reef flats at low tide."] },
            { label: "After safari", values: ["Useful for a gentle first island night.", "A simple coast stay with room to rest.", "A slower coastal base if you prefer quiet.", "Good for travellers who enjoy tide walks and an active village."] },
            { label: "Transfer planning", values: ["Closest to the airport and ferry port.", "Allow for a cross-island road transfer.", "Confirm the exact village and property route.", "Confirm transfer time and plan swimming around tides."] },
          ]}
        />
        <p className="mt-5 leading-7">A short island stay may work best with one or two town nights followed by one coast. If you have more time, compare the north-west with Paje or Jambiani. The east coast is shaped by tides, so a hotel pool or a flexible beach plan can be useful if you want to swim every day.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link href="/zanzibar/where-to-stay" className="rounded-2xl bg-white p-5 font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Compare all Zanzibar stay areas</Link>
          <Link href="/zanzibar/matemwe-and-kigomani" className="rounded-2xl bg-white p-5 font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read about Matemwe and Kigomani</Link>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="mistakes" eyebrow="KEEP THE ROUTE REALISTIC" title="Common mistakes when combining safari and beach" tone="sand">
        <TipsGrid items={mistakes} />
      </ZanzibarSection>

      <ZanzibarSection id="practical" eyebrow="ENTRY, HEALTH AND PREPARATION" title="What should I arrange before combining Tanzania and Zanzibar?" intro="Check documents, insurance, health advice and the actual transfer details before you travel." tone="foam">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Entry documents and visitor insurance</h3>
            <p className="mt-3 text-sm leading-7">Zanzibar is part of the United Republic of Tanzania, and the same Tanzania e-visa applies. Visa requirements vary by passport, so use the current official immigration information and allow time for processing.</p>
            <p className="mt-3 text-sm leading-7">{VISITOR_INSURANCE_COPY}</p>
            <Link href="/travel-guide/visas-and-entry" className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read the Tanzania entry guide</Link>
          </article>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-xl">Health, comfort and local advice</h3>
            <p className="mt-3 text-sm leading-7">Speak with a travel-health professional about vaccinations, malaria prevention and personal medication. Carry prescriptions in their packaging, use sun and insect protection, and follow your guide&apos;s advice around wildlife and water.</p>
            <p className="mt-3 text-sm leading-7">In towns and villages, choose clothing that covers shoulders and knees. Swimwear is for the beach and pool. Ask before photographing people, and follow local directions at parks, historic sites and places of worship.</p>
          </article>
        </div>
        <div className="mt-7 rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-6">
          <h3 className="text-xl">A practical packing list</h3>
          <ul className="mt-4 grid gap-2 text-sm leading-6 sm:grid-cols-2">
            {[
              "Soft-sided luggage that meets the confirmed flight limits",
              "Neutral, light layers for safari drives and cooler mornings",
              "Sun hat, sunscreen, sunglasses and insect repellent",
              "Lightweight, modest clothing for Stone Town and villages",
              "Swimwear, a cover-up and reef shoes for tidal flats",
              "Prescription medicine and basic personal supplies",
              "Passport, visas, insurance details and flight confirmations",
              "A small day bag with water and a camera strap",
            ].map((item) => <li key={item} className="rounded-xl bg-[var(--zn-foam)] p-3">{item}</li>)}
          </ul>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="kilimanjaro" eyebrow="ADD AN ISLAND FINISH" title="Can I add Zanzibar after climbing Kilimanjaro?" intro="Yes, but the climb exit, recovery time and flight need to fit together." tone="sand">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <p className="leading-7">A Zanzibar stay can follow a Kilimanjaro climb, but summit timing, recovery, airport transfer and luggage rules should be planned together. Do not book a tight same-day connection based on an estimated descent time. Ask us to confirm the route and include a buffer that fits your flight dates.</p>
          <Link href="/kilimanjaro/climb-and-zanzibar" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--zn-ocean)] px-6 font-semibold text-white underline-offset-4 hover:underline">Plan Kilimanjaro and Zanzibar</Link>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="faq" eyebrow="YOUR QUESTIONS" title="Safari and Zanzibar planning FAQs" tone="foam">
        <ZanzibarFAQ items={ZANZIBAR_FAQS.safariBeach} breadcrumbs={breadcrumbs} />
      </ZanzibarSection>

      <section className="bg-[var(--zn-midnight)] px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--zn-saffron)]">A ROUTE THAT FITS YOUR DATES</p>
          <h2 className="mt-3 text-3xl text-white sm:text-4xl">Ready to plan safari first and island time after?</h2>
          <p className="mt-4 leading-7 text-white/85">Share your travel month, park priorities, group size and international flight dates. We will check the connection, luggage and island stay as separate parts of one practical plan.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/plan-your-safari?destination=zanzibar" className="inline-flex min-h-12 items-center rounded-full bg-[var(--zn-saffron)] px-6 font-bold text-[var(--zn-midnight)]">Plan my Tanzania trip</Link>
            <Link href={zanzibarWhatsAppHref("Hello She Roars Africa Safari, I would like to plan a Tanzania safari followed by Zanzibar.")} className="inline-flex min-h-12 items-center rounded-full border border-white/70 px-6 font-bold text-white">Ask us on WhatsApp</Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--zn-sand)] px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Zanzibar packages", href: "/zanzibar/packages", text: "Compare island-only itineraries and modelled prices." },
            { title: "Zanzibar honeymoon", href: "/zanzibar/honeymoon", text: "Plan a couples' stay by coast, season and pace." },
            { title: "Kilimanjaro and Zanzibar", href: "/kilimanjaro/climb-and-zanzibar", text: "Check a post-climb island connection." },
            { title: "Tanzania safari packages", href: "/safaris/packages", text: "Choose the mainland parks and route." },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="rounded-2xl border border-[var(--zn-ocean)]/10 bg-white p-5 hover:border-[var(--zn-lagoon-deep)]/40">
              <span className="font-bold">{item.title}</span>
              <span className="mt-2 block text-sm leading-6">{item.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Tanzania safari and Zanzibar sample itineraries",
        itemListElement: [...planList, ...packageList].map((item, index) => ({
          ...item,
          position: index + 1,
        })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        name: "Tanzania safari and Zanzibar",
        containedInPlace: { "@type": "Country", name: "Tanzania" },
        touristType: ["Safari travellers", "Beach holidays", "Families", "Couples"],
        description: "A Tanzania trip can pair a mainland wildlife safari with a Zanzibar island stay, subject to route and flight schedules.",
        url: `${siteConfig.url}${path}`,
      }} />
    </div>
  );
}
