import type { Metadata } from "next";
import Link from "next/link";
import ComparisonTable from "@/components/inner/ComparisonTable";
import { SeasonCards, SeasonGrid } from "@/components/destinations/Editorial";
import type { SeasonData, SeasonRating } from "@/types/destination";
import ActivitySectionNav from "@/components/zanzibar/ActivitySectionNav";
import {
  HoneymoonPlanTabs,
  HoneymoonScrollThread,
} from "@/components/zanzibar/CombinationPlanningTools";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import {
  ZanzibarFactStrip,
  ZanzibarHero,
  ZanzibarInfoCards,
  ZanzibarSection,
  zanzibarWhatsAppHref,
} from "@/components/zanzibar/ZanzibarPrimitives";
import JsonLd from "@/components/seo/JsonLd";
import {
  HONEYMOON_PLANS,
  VISITOR_INSURANCE_COPY,
  ZANZIBAR_CLIMATE,
  ZANZIBAR_FAQS,
  ZANZIBAR_PACKAGES,
  ZANZIBAR_PRICE_NOTE,
} from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

const path = "/zanzibar/honeymoon";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Honeymoon", href: path },
];
const navSections = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "coasts", label: "Choose a coast" },
  { id: "experiences", label: "Experiences" },
  { id: "sample-plans", label: "Sample plans" },
  { id: "nights", label: "How many nights" },
  { id: "seasons", label: "Seasons" },
  { id: "prices", label: "Prices" },
  { id: "practical", label: "Practical notes" },
  { id: "faq", label: "FAQs" },
];
const seoKeywords = [
  "Zanzibar honeymoon",
  "Zanzibar honeymoon package",
  "romantic Zanzibar itinerary",
  "best Zanzibar coast for couples",
  "Zanzibar honeymoon 7 days",
  "Zanzibar honeymoon 10 days",
  "honeymoon after Tanzania safari",
  "Zanzibar honeymoon cost",
  "Stone Town honeymoon",
  "Zanzibar couples holiday",
];
const honeymoonPackage = (() => {
  const packageData = ZANZIBAR_PACKAGES.find((item) => item.slug === "zanzibar-honeymoon-escape");
  if (!packageData) {
    throw new Error("Missing required Zanzibar Honeymoon Escape package data.");
  }
  return packageData;
})();
const seasonRatings: SeasonRating[] = ZANZIBAR_CLIMATE.map(({ rain }) =>
  rain === "dry" ? "peak" : rain === "short rains" ? "good" : "quiet",
);
const rainRatings: SeasonRating[] = ZANZIBAR_CLIMATE.map(({ rain }) =>
  rain === "long rains" ? "peak" : rain === "short rains" ? "good" : "quiet",
);
const seasonData: SeasonData = {
  caption: "Indicative Zanzibar planning conditions, not a weather forecast",
  rows: [
    { label: "Generally drier island period", months: seasonRatings },
    { label: "Rainfall planning context", months: rainRatings },
  ],
  cards: [
    { range: "June to October", title: "Drier and popular", text: "These months are generally drier and comfortable, with popular demand for particular rooms and coast locations. Confirm property availability for your exact dates.", icon: "sun" },
    { range: "December to February", title: "Hot holiday period", text: "Warm weather and busy holiday dates are common, especially around Christmas and New Year. Book early if a specific room matters to you.", icon: "heart" },
    { range: "March to May", title: "Long rains", text: "Rain can affect outdoor plans and some small properties may close. Ask whether the exact accommodation is open for every night of your stay.", icon: "cloud" },
    { range: "November", title: "Short rains", text: "Showers may be brief, but conditions vary. Keep boat trips flexible and confirm current hotel openings.", icon: "leaf" },
  ],
};
const romanticExperiences = [
  { title: "Sunset dhow cruise", description: "Share an evening on the water when conditions and the operator's schedule allow. Confirm the boarding point, boat, refreshments and any transfer before booking.", href: "/zanzibar/activities/sunset-dhow-cruise", note: "Weather and sea conditions apply." },
  { title: "Stone Town walk", description: "A local guide can add context to carved doors, historic lanes and the waterfront. Choose a pace that leaves room for rest and ask before photographing residents.", href: "/zanzibar/stone-town", note: "A town visit is not a beach day." },
  { title: "Swahili cooking class", description: "Shop for ingredients or prepare a meal with a local cook, subject to the class format and availability. Share dietary requirements before confirming.", href: "/zanzibar/activities", note: "Check what the class includes." },
  { title: "Mnemba-area snorkelling", description: "A guided boat trip can visit reef sites around Mnemba when weather, visibility and sea conditions permit. The private island is not open to visitor landings.", href: "/zanzibar/activities/snorkeling-mnemba-atoll", note: "Wildlife sightings are never guaranteed." },
  { title: "A quiet coast day", description: "Leave time for a slow breakfast, a beach walk and a swim when local conditions are suitable. On the east coast, plan around tides and follow the property's advice.", href: "/zanzibar/where-to-stay", note: "The exact shoreline matters." },
  { title: "A special meal by arrangement", description: "Ask your accommodation whether a private dinner or room arrangement is currently available. Confirm the location, menu, price and service details in writing.", href: "/zanzibar/where-to-stay", note: "Optional extras are not included unless listed." },
];

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Zanzibar Honeymoon Guide: Coast, Experiences and Itinerary",
    description: "Plan a thoughtful Zanzibar honeymoon with coast comparisons, sample 8, 10 and 12 day itineraries, seasonal guidance, current package estimates and practical advice.",
    path,
    image: "/images/gallery/zanzibar-coast.avif",
    keywords: seoKeywords,
    absoluteTitle: true,
  }),
  robots: { index: true, follow: true },
};

const formatUsd = (amount: number) => `US$${amount.toLocaleString("en-US")}`;

export default function ZanzibarHoneymoonPage() {
  const attractions = romanticExperiences.map((experience, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "TouristAttraction",
      name: experience.title,
      description: experience.description,
      url: `${siteConfig.url}${experience.href}`,
    },
  }));
  const plans = HONEYMOON_PLANS.map((plan, index) => ({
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
    <>
    <HoneymoonScrollThread>
      <div data-zanzibar-theme="romance">
        {/* IMAGE BRIEF: Quiet Zanzibar horizon at sunset with a dhow in the distance, no identifiable faces. */}
        <ZanzibarHero
          title="A thoughtful Zanzibar honeymoon"
          subtitle="Choose the coast, pace and experiences that feel right for both of you. This guide compares north, north-east and east-coast stays, shares three sample itineraries and explains the practical details behind a special island trip."
          image="/images/gallery/zanzibar-coast.avif"
          imageAlt="Soft evening light on a Zanzibar shoreline with a dhow near the horizon"
          breadcrumbs={breadcrumbs}
          chips={["8, 10 or 12 day ideas", "Stone Town and coast options", "Current package estimates"]}
          secondaryLabel="Explore sample plans"
          secondaryHref="#sample-plans"
          mood="romance"
        />
        <ActivitySectionNav sections={navSections} />

        <ZanzibarSection id="quick-answer" eyebrow="START WITH YOUR PACE" title="Is Zanzibar a good honeymoon destination?" tone="foam">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4 leading-7">
              <p><strong>Zanzibar can work well for a honeymoon when the coast and accommodation match what you want from the trip.</strong> Many couples enjoy a little time in Stone Town followed by a slower beach stay. It is not automatically private or quiet, so check the exact room position, beach access, dining options and nearby activity before choosing.</p>
              <p>The north and north-west are often easier to plan for swimming across tide changes and have sunset-facing beaches. The north-east can suit couples who prefer a quieter base and boat trips. The east coast has broad tidal flats, wind sports and village life, so plan swimming around the tide.</p>
              <p>Start with how many nights you have, then decide whether you want one coast or two. The eight-day island package below uses two nights in Stone Town and five on the north or north-east coast. A safari combination needs additional time and a confirmed flight plan.</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/zanzibar/packages#zanzibar-honeymoon-escape" className="inline-flex min-h-11 items-center rounded-full bg-[var(--zn-ocean)] px-5 font-semibold text-white underline-offset-4 hover:underline">See the Honeymoon Escape package</Link>
                <Link href="/zanzibar/safari-and-beach" className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-ocean)]/30 px-5 font-semibold text-[var(--zn-ocean)] underline-offset-4 hover:underline">Plan safari and beach together</Link>
                <Link href="/experiences/honeymoon-and-romance" className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-ocean)]/30 px-5 font-semibold text-[var(--zn-ocean)] underline-offset-4 hover:underline">Plan the mainland honeymoon safari</Link>
              </div>
            </div>
            <ZanzibarFactStrip facts={[
              { title: "7 nights", text: "The shared island package starts with two Stone Town nights and five on the coast." },
              { title: "Choose your coast", text: "Swimming, privacy and the evening atmosphere vary by location and property." },
              { title: "Optional means optional", text: "Private meals, room extras and upgrades need separate confirmation." },
              { title: "Build in breathing room", text: "Leave unscheduled time for transfers, tides and simply resting." },
            ]} />
          </div>
        </ZanzibarSection>

        <ZanzibarSection id="coasts" eyebrow="COMPARE THE FEEL" title="Which Zanzibar coast is best for couples?" intro="There is no single best coast for every couple. Match the shoreline and nearby services to your preferred days and evenings." tone="sand">
          <ComparisonTable
            caption="Compare Zanzibar coast options for couples"
            columns={["Stone Town", "North and north-west", "North-east", "East coast"]}
            rows={[
              { label: "Atmosphere", values: ["Historic, busy and rich in food and architecture.", "Livelier, with sunsets and more evening choices.", "Often quieter, with village and reef-trip options.", "Tidal, breezy in season and connected to village life."] },
              { label: "Swimming", values: ["Not a beach base.", "Often easier to plan across tide changes.", "Check the exact beach and tide.", "Plan around the tide and ask locally before swimming."] },
              { label: "Good fit for", values: ["A short cultural start or finish.", "Beach time, sunsets and a choice of restaurants.", "A slower stay and boat trips toward Mnemba.", "Tide walks, wind sports and a quieter rhythm."] },
              { label: "Check before booking", values: ["Stairs, room access, noise and the exact location.", "Beach access, privacy and evening sound.", "Tide, transfer route and nearby services.", "Tide times, reef flat, wind and the room's beach access."] },
            ]}
          />
          <p className="mt-5 leading-7">A coast label does not guarantee a private beach or a particular view. Ask for the exact accommodation, room category, shoreline access and what is available nearby. If you want quiet, check whether public areas, events or boat activity are close to the room.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link href="/zanzibar/nungwi-and-kendwa" className="rounded-2xl bg-white p-5 font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Compare Nungwi and Kendwa</Link>
            <Link href="/zanzibar/matemwe-and-kigomani" className="rounded-2xl bg-white p-5 font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Explore Matemwe and Kigomani</Link>
            <Link href="/zanzibar/paje-and-jambiani" className="rounded-2xl bg-white p-5 font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read about Paje and Jambiani</Link>
            <Link href="/zanzibar/where-to-stay" className="rounded-2xl bg-white p-5 font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Compare all Zanzibar stay areas</Link>
          </div>
        </ZanzibarSection>

        <ZanzibarSection id="experiences" eyebrow="MAKE ROOM FOR MOMENTS" title="Which romantic experiences can we plan in Zanzibar?" intro="Choose a few shared experiences and leave enough open time to enjoy the place without a packed schedule." tone="foam">
          <ZanzibarInfoCards items={romanticExperiences} />
          <p className="mt-6 rounded-2xl bg-white p-5 text-sm leading-6">A private dinner, room decoration, spa treatment or special transfer is not included unless your written quote lists it. Ask the accommodation or operator to confirm current availability, exact location, menu, price and cancellation terms.</p>
        </ZanzibarSection>

        <ZanzibarSection id="sample-plans" eyebrow="THREE WAYS TO SHAPE THE STAY" title="Which honeymoon itinerary suits your time?" intro="Compare an island-only route with two longer ideas that add a mainland safari. The first itinerary uses the existing Zanzibar Honeymoon Escape package data, including its day titles and descriptions." tone="sand">
          <HoneymoonPlanTabs />
          <p className="mt-5 text-sm leading-6">The sample plans are not supplier-confirmed departures. Park access, flight schedules, coast transfers, accommodation and any special requests are checked for your dates before we confirm a quotation.</p>
        </ZanzibarSection>

        <ZanzibarSection id="nights" eyebrow="A GOOD BALANCE" title="How many nights should we spend on a Zanzibar honeymoon?" intro="For many couples, seven nights is a useful starting point. Add time if you want to explore more than one coast or include a safari." tone="foam">
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-3xl bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--zn-lagoon-deep)]">5 to 6 nights</p>
              <h3 className="mt-2 text-xl">One coast, less moving</h3>
              <p className="mt-3 text-sm leading-7">Choose one beach base and keep Stone Town to a short visit if it matters to you. This works best when you already know the island or want a simple rest after a safari.</p>
            </article>
            <article className="rounded-3xl border border-[var(--zn-saffron)]/60 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--zn-lagoon-deep)]">7 nights</p>
              <h3 className="mt-2 text-xl">Town and one coast</h3>
              <p className="mt-3 text-sm leading-7">Two Stone Town nights and five nights on one coast allow time for a guided visit and open beach days. The shared Honeymoon Escape follows this general pattern.</p>
              <Link href="/zanzibar/packages#zanzibar-honeymoon-escape" className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Review the 8-day package</Link>
            </article>
            <article className="rounded-3xl bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--zn-lagoon-deep)]">9 or more nights</p>
              <h3 className="mt-2 text-xl">Add a second coast or safari</h3>
              <p className="mt-3 text-sm leading-7">Extra nights can make room for a mainland safari or a move between the north and east coast. Check that the added transfer does not reduce your time to rest.</p>
              <Link href="/zanzibar/safari-and-beach" className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Compare safari and beach routes</Link>
            </article>
          </div>
        </ZanzibarSection>

        <ZanzibarSection id="seasons" eyebrow="WHEN TO TRAVEL" title="When is the best season for a Zanzibar honeymoon?" intro="June to October and December to February are generally drier and popular. The long rains and short rains can affect outdoor plans and hotel openings." tone="sand">
          <SeasonGrid data={seasonData} />
          <SeasonCards items={seasonData.cards} />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <p className="rounded-2xl bg-white p-5 text-sm leading-7">The best month depends on your preferred coast, room availability, tide and tolerance for heat or rain. Ask about the exact property&apos;s opening dates, the conditions on its beach and what can be moved if a boat trip is disrupted.</p>
            <p className="rounded-2xl bg-white p-5 text-sm leading-7">If you are adding a safari, compare the mainland season with the island season and choose the route around your priorities. Neither wildlife sightings nor a clear sunset can be promised.</p>
          </div>
        </ZanzibarSection>

        <ZanzibarSection id="prices" eyebrow="CLEAR STARTING ESTIMATES" title="How much does a Zanzibar honeymoon package cost?" intro="The current Honeymoon Escape estimates come from shared Zanzibar package data and are for two travellers sharing. Extras and flights are separate unless the written quote says otherwise." tone="foam">
          <div className="overflow-x-auto rounded-3xl border border-[var(--zn-ocean)]/15 bg-white">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <caption className="px-5 py-4 text-left font-semibold">Zanzibar Honeymoon Escape estimate per person sharing for two, in US dollars</caption>
              <thead className="bg-[var(--zn-midnight)] text-white">
                <tr>
                  <th scope="col" className="px-5 py-4">Stay style and season</th>
                  <th scope="col" className="px-5 py-4">Estimate per person sharing</th>
                </tr>
              </thead>
              <tbody>
                {([
                  ["Mid-range, low season", honeymoonPackage.prices.midRange.low[2]],
                  ["Mid-range, high season", honeymoonPackage.prices.midRange.high[2]],
                  ["Luxury, low season", honeymoonPackage.prices.luxury.low[2]],
                  ["Luxury, high season", honeymoonPackage.prices.luxury.high[2]],
                ] as const).map(([label, amount]) => (
                  <tr key={label} className="border-t border-[var(--zn-ocean)]/10">
                    <th scope="row" className="px-5 py-4 font-medium">{label}</th>
                    <td className="px-5 py-4 font-bold tabular-nums">{formatUsd(amount)} per person sharing</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-2xl bg-white p-5 text-sm leading-6">{ZANZIBAR_PRICE_NOTE} The package is designed for two travellers. Room upgrades, private meals, spa treatments, flights and other unlisted extras are not included unless confirmed in writing.</p>
          <Link href="/zanzibar/packages#zanzibar-honeymoon-escape" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">See the complete itinerary and package inclusions</Link>
        </ZanzibarSection>

        <ZanzibarSection id="practical" eyebrow="PRACTICAL DETAILS" title="What should couples know before booking?" intro="Thoughtful planning is about the specific room, services and connections, not a promise of privacy or perfection." tone="sand">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl bg-white p-6">
              <h3 className="text-xl">Confirm the room and extras</h3>
              <p className="mt-3 text-sm leading-7">Ask whether the room is beachfront, garden-side or near public areas, and confirm the exact meal plan, access and facilities. A private pool, sea view, candlelit meal or room decoration is not assumed from a tier label.</p>
              <p className="mt-3 text-sm leading-7">Share dietary needs, mobility requirements and any occasion requests before the quote is prepared. Confirm what is included and any cancellation terms in writing.</p>
            </article>
            <article className="rounded-3xl bg-white p-6">
              <h3 className="text-xl">Respect local customs</h3>
              <p className="mt-3 text-sm leading-7">Zanzibar is mostly Muslim. Cover shoulders and knees in Stone Town and villages, with swimwear kept to the beach and pool. Ask before photographing people and follow local guidance around religious sites.</p>
              <p className="mt-3 text-sm leading-7">At the coast, check tide and swimming advice each day. Avoid standing on coral, feeding wildlife or asking boat crews to chase animals for a photograph.</p>
            </article>
            <article className="rounded-3xl bg-white p-6">
              <h3 className="text-xl">Plan the connection after a safari</h3>
              <p className="mt-3 text-sm leading-7">A mainland safari adds a domestic flight, possible baggage restrictions and a transfer to the island stay. Leave enough time between connections and consider an overnight buffer before an international flight home.</p>
              <Link href="/zanzibar/safari-and-beach" className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read the safari and beach logistics guide</Link>
            </article>
            <article className="rounded-3xl bg-white p-6">
              <h3 className="text-xl">Check entry and visitor insurance</h3>
              <p className="mt-3 text-sm leading-7">Zanzibar is part of the United Republic of Tanzania, and the same Tanzania e-visa applies. Check current visa rules through the official immigration source for your passport.</p>
              <p className="mt-3 text-sm leading-7">{VISITOR_INSURANCE_COPY}</p>
              <Link href="/travel-guide/visas-and-entry" className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read the Tanzania entry guide</Link>
            </article>
          </div>
          <div className="mt-7 rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-6">
            <h3 className="text-xl">A light packing list for two</h3>
            <ul className="mt-4 grid gap-2 text-sm leading-6 sm:grid-cols-2">
              {[
                "Light, modest clothing for Stone Town and village visits",
                "Swimwear, a cover-up and reef shoes for tidal flats",
                "Sun protection, insect repellent and personal medication",
                "A light layer for evening breezes and boat trips",
                "Passport, travel documents and insurance details",
                "A small day bag and reusable water bottle",
                "Any prescribed items in their original packaging",
                "A flexible plan for tide and weather-dependent activities",
              ].map((item) => <li key={item} className="rounded-xl bg-[var(--zn-foam)] p-3">{item}</li>)}
            </ul>
          </div>
        </ZanzibarSection>

        <ZanzibarSection id="faq" eyebrow="YOUR QUESTIONS" title="Zanzibar honeymoon FAQs" tone="foam">
          <ZanzibarFAQ items={ZANZIBAR_FAQS.honeymoon} breadcrumbs={breadcrumbs} includeStructuredData={false} />
        </ZanzibarSection>

        <section className="bg-[var(--zn-midnight)] px-5 py-16 text-center text-white sm:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--zn-saffron)]">YOUR ISLAND, YOUR PACE</p>
            <h2 className="mt-3 text-3xl text-white sm:text-4xl">Plan a honeymoon that feels like the two of you</h2>
            <p className="mt-4 leading-7 text-white/85">Tell us your dates, preferred coast, room style and whether you are adding a safari. We will confirm the property, activities, transfers and any requested extras before you decide.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/plan-your-safari?destination=zanzibar&package=zanzibar-honeymoon-escape" className="inline-flex min-h-12 items-center rounded-full bg-[var(--zn-saffron)] px-6 font-bold text-[var(--zn-midnight)]">Plan our Zanzibar stay</Link>
              <Link href={zanzibarWhatsAppHref("Hello She Roars Africa Safari, we are planning a Zanzibar honeymoon and would like help choosing a coast.")} className="inline-flex min-h-12 items-center rounded-full border border-white/70 px-6 font-bold text-white">Ask us on WhatsApp</Link>
            </div>
          </div>
        </section>

        <section className="bg-[var(--zn-sand)] px-5 py-12 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Zanzibar packages", href: "/zanzibar/packages", text: "See the island itineraries and package inclusions." },
              { title: "Where to stay", href: "/zanzibar/where-to-stay", text: "Compare coast character, access and stay styles." },
              { title: "Sunset dhow cruise", href: "/zanzibar/activities/sunset-dhow-cruise", text: "Check practical details for an evening on the water." },
              { title: "Safari and beach", href: "/zanzibar/safari-and-beach", text: "Plan the mainland route and island connection." },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="rounded-2xl border border-[var(--zn-ocean)]/10 bg-white p-5 hover:border-[var(--zn-lagoon-deep)]/40">
                <span className="font-bold">{item.title}</span>
                <span className="mt-2 block text-sm leading-6">{item.text}</span>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </HoneymoonScrollThread>
      <JsonLd data={buildFaqJsonLd(ZANZIBAR_FAQS.honeymoon.map(({ q, a }) => ({ question: q, answer: a })))} />
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        name: "Zanzibar",
        containedInPlace: { "@type": "Country", name: "Tanzania" },
        touristType: ["Couples", "Honeymoon travellers", "Beach holidays", "History and culture"],
        description: "Zanzibar offers Stone Town, north and east coast stays, guided cultural experiences and tide-shaped beaches for couples to compare.",
        url: `${siteConfig.url}${path}`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Romantic experiences and Zanzibar honeymoon itineraries",
        itemListElement: [...attractions, ...plans].map((item, index) => ({
          ...item,
          position: index + 1,
        })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Offer",
        name: honeymoonPackage.title,
        price: honeymoonPackage.prices.midRange.low[2],
        priceCurrency: "USD",
        description: `Modelled low-season mid-range estimate from ${formatUsd(honeymoonPackage.prices.midRange.low[2])} per person sharing for two. The written quote confirms current availability and inclusions.`,
        url: `${siteConfig.url}/zanzibar/packages#${honeymoonPackage.slug}`,
        itemOffered: {
          "@type": "TouristTrip",
          name: honeymoonPackage.title,
          description: honeymoonPackage.summary,
        },
      }} />
    </>
  );
}
