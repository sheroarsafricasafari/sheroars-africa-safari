import type { Metadata } from "next";
import Link from "next/link";
import ActivitySectionNav from "@/components/zanzibar/ActivitySectionNav";
import { LazyPackageFinder, LazyPriceMatrix } from "@/components/zanzibar/InteractivePanels";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import { ZanzibarHero, ZanzibarSection, zanzibarWhatsAppHref } from "@/components/zanzibar/ZanzibarPrimitives";
import InclusionsExclusions from "@/components/inner/InclusionsExclusions";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import JsonLd from "@/components/seo/JsonLd";
import { ACTIVITY_FROM_PRICES, ZANZIBAR_PACKAGES, ZANZIBAR_PRICE_NOTE, ZANZIBAR_SEASON_RULES, ZANZIBAR_FAQS, VISITOR_INSURANCE_COPY } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/packages";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Packages", href: path },
];
const navSections = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "find-your-trip", label: "Find a trip" },
  { id: "prices", label: "Prices" },
  { id: "included", label: "Inclusions" },
  { id: "itineraries", label: "Itineraries" },
  { id: "extras", label: "Extras" },
  { id: "booking", label: "Booking" },
  { id: "faq", label: "FAQs" },
];
const seoKeywords = [
  "Zanzibar holiday packages",
  "Zanzibar tour packages",
  "Zanzibar beach holiday package",
  "Zanzibar honeymoon package",
  "Zanzibar 7 day itinerary",
  "Zanzibar package prices",
];
const formatUsd = (amount: number) => `US$${amount.toLocaleString("en-US")}`;
type ZanzibarPackage = (typeof ZANZIBAR_PACKAGES)[number];
const beachBreakPackage = (() => {
  const item = ZANZIBAR_PACKAGES.find((entry) => entry.slug === "zanzibar-beach-break");
  if (!item) throw new Error("Missing required Zanzibar Beach Break package data.");
  return item;
})();
const travellers = [1, 2, 4] as const;
const tiers = [
  { key: "midRange", label: "Mid-range" },
  { key: "luxury", label: "Luxury" },
] as const;
const seasons = [
  { key: "high", label: "High season" },
  { key: "low", label: "Low season" },
] as const;

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Zanzibar Holiday Packages and Prices | She Roars Africa Safari",
    description: "Compare five Zanzibar holiday packages from 5 to 10 days, with clear itineraries, mid-range and luxury estimates, inclusions, and private transfers.",
    path,
    image: "/images/gallery/zanzibar-coast.avif",
    keywords: seoKeywords,
    absoluteTitle: true,
  }),
  robots: { index: true, follow: true },
};

function PackagePriceTable({ item }: { item: ZanzibarPackage }) {
  return (
    <div className="mt-6">
      <div className="overflow-x-auto rounded-2xl border border-[var(--zn-ocean)]/15 bg-white">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
          <caption className="px-4 py-3 text-left font-semibold text-[var(--zn-ocean)]">
            Estimated price per person in US dollars for {item.title}
          </caption>
          <thead className="bg-[var(--zn-midnight)] text-white">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Style and season</th>
              {travellers.map((count) => (
                <th scope="col" key={count} className="px-4 py-3 font-semibold">
                  {count === 1 ? "Solo" : `${count} travellers`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tiers.flatMap((tier) => seasons.map((season) => (
              <tr key={`${tier.key}-${season.key}`} className="border-t border-[var(--zn-ocean)]/10">
                <th scope="row" className="px-4 py-3 font-medium">
                  {tier.label}, {season.label.toLowerCase()}
                </th>
                {travellers.map((count) => {
                  const honeymoonGroupSize = item.slug === "zanzibar-honeymoon-escape" && count !== 2;
                  return (
                    <td
                      key={count}
                      aria-label={honeymoonGroupSize ? `${formatUsd(item.prices[tier.key][season.key][count])}, indicative only; package designed for two` : undefined}
                      className={`px-4 py-3 font-semibold tabular-nums ${honeymoonGroupSize ? "bg-slate-100 text-slate-400" : "text-[var(--zn-clove)]"}`}
                    >
                      {formatUsd(item.prices[tier.key][season.key][count])}
                      {honeymoonGroupSize ? <span className="sr-only"> (indicative only; package designed for two)</span> : null}
                    </td>
                  );
                })}
              </tr>
            )))}
          </tbody>
        </table>
      </div>
      {item.slug === "zanzibar-honeymoon-escape" ? (
        <p className="mt-3 rounded-xl bg-slate-100 p-4 text-sm leading-6 text-slate-700">
          This itinerary is designed for two travellers. Solo and four-person figures are shown in grey for comparison only; ask us for a tailored price if your group is a different size.
        </p>
      ) : null}
      <p className="mt-3 rounded-xl border border-[var(--zn-lagoon-deep)]/20 bg-white/80 p-4 text-sm leading-6">
        {ZANZIBAR_PRICE_NOTE}
      </p>
    </div>
  );
}

function PackageQuickLinks({ item }: { item: ZanzibarPackage }) {
  const coastHref = item.slug === "zanzibar-east-coast-slow-days"
    ? "/zanzibar/paje-and-jambiani"
    : item.slug === "zanzibar-grand-tour"
      ? "/zanzibar#coasts"
      : item.slug === "zanzibar-honeymoon-escape" || item.slug === "zanzibar-beach-break"
        ? "/zanzibar/where-to-stay"
      : "/zanzibar/nungwi-and-kendwa";

  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
      <Link href={coastHref} className="min-h-11 inline-flex items-center text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read the coast guide</Link>
      <Link href="/zanzibar/where-to-stay" className="min-h-11 inline-flex items-center text-[var(--zn-lagoon-deep)] underline underline-offset-4">Compare places to stay</Link>
      <Link href="/zanzibar/activities" className="min-h-11 inline-flex items-center text-[var(--zn-lagoon-deep)] underline underline-offset-4">Explore Zanzibar activities</Link>
      <Link href="/zanzibar/safari-and-beach" className="min-h-11 inline-flex items-center text-[var(--zn-lagoon-deep)] underline underline-offset-4">Plan safari and beach together</Link>
      {item.slug === "zanzibar-honeymoon-escape" ? <Link href="/zanzibar/honeymoon" className="min-h-11 inline-flex items-center text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read the honeymoon planning guide</Link> : null}
    </div>
  );
}

const included = [
  "Accommodation for the number of nights shown, in the selected mid-range or luxury category. The exact property, room and location are confirmed in your written quote.",
  "Private vehicle transfers between the airport or ferry port, accommodation and the listed island experiences, following the agreed itinerary.",
  "Breakfast at the accommodation on mornings after an overnight stay, subject to the property's schedule. Other meals are included only when the written itinerary says so.",
  "The guided activities listed in the selected package itinerary, subject to the stated weather, sea conditions and operator availability.",
  "Local coordination for the included services and confirmation of pickup arrangements before travel.",
];
const excluded = [
  "International or domestic flights and ferry tickets to Zanzibar.",
  "Tanzania e-visa, mandatory visitor health insurance and your own travel insurance.",
  "Lunch, dinner, drinks and snacks unless specifically listed in the confirmed itinerary.",
  "Tips, personal purchases, spa treatments, room upgrades and optional activities.",
  "Extra nights, private dinners, diving, kitesurfing lessons and any service not named in your written quote.",
];

const extras = [
  { title: "Safari Blue or a Menai Bay day", price: `From US$${ACTIVITY_FROM_PRICES.safariBlue} per person, modelled estimate`, copy: "A full day on the water can be added to a suitable itinerary. Boat, route, lunch, conservation fees, shared or private arrangements and sea conditions must be confirmed for your dates.", href: "/zanzibar/activities/safari-blue" },
  { title: "Diving and extra snorkel trips", price: "Price on request", copy: "Ask about certified diving, equipment, boat departures and suitable sites. Availability depends on operator, experience level, weather and sea conditions.", href: "/zanzibar/activities/snorkeling-mnemba-atoll" },
  { title: "Kitesurfing or windsurfing", price: "Price on request", copy: "Lessons and equipment hire can be requested on the east coast. Wind, tides, school schedules and your experience determine what is suitable.", href: "/zanzibar/paje-and-jambiani" },
  { title: "Spa, private dining or a special room", price: "Price on request", copy: "These are optional extras and are not included in the package estimates. We will check the property's current offer, location, menu, service charge and availability before adding them to a quote.", href: "/zanzibar/where-to-stay" },
];

export default function ZanzibarPackagesPage() {
  const itemList = ZANZIBAR_PACKAGES.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "TouristTrip",
      name: item.title,
      description: item.summary,
      url: `${siteConfig.url}${path}#${item.slug}`,
      touristType: item.bestFor,
      itinerary: {
        "@type": "ItemList",
        itemListElement: item.itinerary.map((day, dayIndex) => ({
          "@type": "ListItem",
          position: dayIndex + 1,
          item: {
            "@type": "TouristTrip",
            name: `Day ${day.day}: ${day.title}`,
            description: day.description,
          },
        })),
      },
      offers: {
        "@type": "Offer",
        price: item.prices.midRange.low[2],
        priceCurrency: "USD",
        description: `Modelled low-season mid-range estimate from ${formatUsd(item.prices.midRange.low[2])} per person sharing. Final price is confirmed in a written quote.`,
        url: `${siteConfig.url}/plan-your-safari?destination=zanzibar&package=${item.slug}`,
      },
    },
  }));

  return (
    <>
      <ZanzibarHero
        title="Zanzibar holiday packages"
        subtitle="Five flexible island itineraries, from a short beach break to a slower coast-to-coast tour. Compare routes, inclusions and modelled prices, then ask us to confirm the right stay for your dates."
        image="/images/gallery/zanzibar-coast.avif"
        imageAlt="A Zanzibar coastline with turquoise water and a dhow offshore"
        breadcrumbs={breadcrumbs}
        chips={["5 to 10 days", "Private island transfers", "Mid-range or luxury"]}
        secondaryLabel="Find your package"
        secondaryHref="#find-your-trip"
      />
      <ActivitySectionNav sections={navSections} />

      <ZanzibarSection
        id="quick-answer"
        eyebrow="Start with the right pace"
        title="Which Zanzibar package fits your trip?"
        intro="Choose the island experience first, then compare the coast and hotel style. The dates and group size are what turn these starting estimates into a confirmed, usable itinerary."
        tone="foam"
      >
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <p className="leading-7">
              For a short beach stay, the five-day Zanzibar Beach Break keeps four nights on one coast and includes a guided Mnemba-area snorkel and a sunset dhow cruise. The seven-day North Coast Escape combines Stone Town with Nungwi or Kendwa. East Coast Slow Days is also seven days, but turns toward Paje and Jambiani for tidal beaches, Jozani forest and village life. The eight-day Honeymoon Escape is designed for two, while the ten-day Grand Tour has time for both coasts.
            </p>
            <p className="mt-4 leading-7">
              These are land itineraries, not flight-inclusive packages. They begin when you arrive on Zanzibar and include private island transfers and accommodation in the selected category. Each estimate is per person in US dollars and varies with season, room choice, availability and group size. The price tables show our current modelled estimates, not a confirmed offer.
            </p>
            <p className="mt-4 leading-7">
              The north-west is often a practical choice if swimming across tide changes and sunset-facing beaches matter most. The east coast has wide tidal flats, village life and seasonal wind sports. If you have not chosen an area yet, read our <Link href="/zanzibar/where-to-stay" className="font-semibold text-[var(--zn-lagoon-deep)] underline">Zanzibar stay comparison</Link> before selecting a hotel.
            </p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white sm:p-8">
            <h3 className="text-2xl text-white">At a glance</h3>
            <dl className="mt-5 grid gap-4 text-sm leading-6">
              <div><dt className="font-bold text-[var(--zn-saffron)]">Shortest stay</dt><dd>5 days and 4 nights, on a north or north-east coast.</dd></div>
              <div><dt className="font-bold text-[var(--zn-saffron)]">Longest route</dt><dd>10 days and 9 nights, with Stone Town and both coasts.</dd></div>
              <div><dt className="font-bold text-[var(--zn-saffron)]">Starting estimate</dt><dd>From {formatUsd(beachBreakPackage.prices.midRange.low[2])} per person sharing for a mid-range, low-season beach break with 2 travellers.</dd></div>
              <div><dt className="font-bold text-[var(--zn-saffron)]">Need a tailored plan?</dt><dd>Tell us your dates, group size, arrival point and preferred pace.</dd></div>
            </dl>
            <Link href="/plan-your-safari?destination=zanzibar" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[var(--zn-coral)] px-5 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Request a Zanzibar quote</Link>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection
        id="find-your-trip"
        eyebrow="Use the trip finder"
        title="Filter by trip length, travel style and coast"
        intro="Start with the number of days available, then narrow the options by pace and coastline. Open a package below to compare its full route and price table."
        tone="sand"
      >
        <LazyPackageFinder />
      </ZanzibarSection>

      <ZanzibarSection
        id="prices"
        eyebrow="Transparent estimates"
        title="Compare package prices and seasons"
        intro="Choose an accommodation style, season and group size to compare the same option across all five itineraries. The complete per-package tables below retain every traveller and season combination."
        tone="foam"
      >
        <LazyPriceMatrix />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-2xl">High season</h3>
            <p className="mt-3 leading-7">{ZANZIBAR_SEASON_RULES.high}</p>
          </article>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="text-2xl">Low season</h3>
            <p className="mt-3 leading-7">{ZANZIBAR_SEASON_RULES.low}</p>
          </article>
        </div>
        <p className="mt-5 rounded-2xl border border-[var(--zn-coral)]/30 bg-[var(--zn-sand-deep)] p-5 text-sm leading-6">
          Rates are estimates until we check room inventory, transport and activity operators for your dates. A school holiday, festival, room category, single supplement or supplier change can alter the final amount. We will itemise the confirmed services and total in a written quote before you book.
        </p>
      </ZanzibarSection>

      <ZanzibarSection
        id="included"
        eyebrow="Know what you are booking"
        title="What is included in every package?"
        intro="Each itinerary includes the land services described below. An activity appears in a package only when it is listed in its itinerary and confirmed for your travel dates."
        tone="sand"
      >
        <InclusionsExclusions
          included={included}
          excluded={excluded}
          footnote={ZANZIBAR_PRICE_NOTE}
        />
        <div className="mt-6 rounded-3xl border border-[var(--zn-coral)]/30 bg-white p-6">
          <h3 className="text-xl">Entry documents and visitor insurance</h3>
          <p className="mt-3 text-sm leading-7">{VISITOR_INSURANCE_COPY}</p>
          <p className="mt-3 text-sm leading-7">
            Requirements depend on nationality, route and current rules. Verify them with official sources before travel; the insurance amount and any exception are not included in our package prices.
          </p>
        </div>
      </ZanzibarSection>

      <ZanzibarSection
        id="itineraries"
        eyebrow="Five ways to experience the island"
        title="Detailed Zanzibar package itineraries and prices"
        intro="Use the day-by-day plans to compare how much time each trip gives to town, beach and guided experiences. Nights and stops are starting points; we can tailor the route, subject to accommodation and operator availability."
        tone="foam"
      >
        <div className="space-y-10">
          {ZANZIBAR_PACKAGES.map((item) => {
            const quoteHref = `/plan-your-safari?destination=zanzibar&package=${item.slug}`;
            const timeline = item.itinerary.map((day) => ({
              ...day,
              meals: day.day === 1 ? [] : ["Breakfast"],
              accommodation: day.overnight === "Departure" ? "End of package" : "Selected accommodation; exact property confirmed in the quote",
            }));

            return (
              <article
                id={item.slug}
                key={item.slug}
                className="scroll-mt-32 rounded-[2rem] border border-[var(--zn-ocean)]/10 bg-[var(--zn-sand)] p-5 shadow-sm sm:p-8"
              >
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--zn-lagoon-deep)]">{item.days} days · {item.nights} nights</p>
                    <h3 className="mt-2 text-3xl">{item.title}</h3>
                    <p className="mt-3 leading-7">{item.summary}</p>
                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div><dt className="font-bold">Route focus</dt><dd className="mt-1">{item.coastFocus}</dd></div>
                      <div><dt className="font-bold">A good fit for</dt><dd className="mt-1">{item.bestFor}</dd></div>
                    </dl>
                    <p className="mt-4 text-sm leading-6"><strong>Included guided experiences:</strong> {item.includedActivities.join(", ")}.</p>
                  </div>
                  <aside className="rounded-2xl bg-white p-5">
                    <p className="text-sm font-semibold">Mid-range · low season · 2 travellers</p>
                    <p className="mt-2 text-3xl font-bold text-[var(--zn-clove)]">{formatUsd(item.prices.midRange.low[2])}</p>
                    <p className="text-sm">per person sharing</p>
                    <p className="mt-3 text-xs leading-5 text-[var(--zn-ocean)]/75">A modelled estimate only. We confirm current rates and inclusions in a personal quote.</p>
                    <Link href={quoteHref} className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--zn-coral)] px-4 text-center text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-ocean)]">Ask about this package</Link>
                  </aside>
                </div>
                <PackageQuickLinks item={item} />
                <div className="mt-7 border-t border-[var(--zn-ocean)]/10 pt-6">
                  <h4 className="text-2xl">Day-by-day plan</h4>
                  <p className="mt-2 text-sm leading-6">Breakfast is included on mornings after an overnight stay, as shown in the timeline. Accommodation is selected from the chosen category and confirmed with the final quote.</p>
                  <ItineraryTimeline days={timeline} className="mt-6" />
                </div>
                <div className="mt-7 border-t border-[var(--zn-ocean)]/10 pt-6">
                  <h4 className="text-2xl">Price matrix</h4>
                  <p className="mt-2 text-sm leading-6">Estimated price in US dollars per person. The honeymoon package is designed for two; greyed group sizes are indicative only.</p>
                  <PackagePriceTable item={item} />
                </div>
              </article>
            );
          })}
        </div>
      </ZanzibarSection>

      <ZanzibarSection
        id="extras"
        eyebrow="Optional, not assumed"
        title="Add experiences that suit your dates"
        intro="Optional experiences are priced separately and are never silently added to a package. We will check the supplier, route, conditions and full inclusions before you decide."
        tone="sand"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {extras.map((extra) => (
            <article key={extra.title} className="rounded-3xl bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wide text-[var(--zn-lagoon-deep)]">{extra.price}</p>
              <h3 className="mt-2 text-2xl">{extra.title}</h3>
              <p className="mt-3 text-sm leading-7">{extra.copy}</p>
              <Link href={extra.href} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline underline-offset-4">Read the relevant guide</Link>
            </article>
          ))}
        </div>
        <p className="mt-6 rounded-2xl bg-[var(--zn-midnight)] p-5 text-sm leading-7 text-white">
          Boat departures and water activities are weather and sea-state dependent. We will not promise a specific sighting, reef condition or departure until the local operator has reconfirmed it.
        </p>
      </ZanzibarSection>

      <ZanzibarSection
        id="booking"
        eyebrow="From enquiry to confirmed plan"
        title="How to book your Zanzibar holiday"
        intro="A clear quote should let you understand the route, accommodation and cost before you commit."
        tone="midnight"
      >
        <ol className="grid gap-4 md:grid-cols-2">
          {[
            { title: "1. Share your trip details", text: "Send your travel dates or date range, number of adults and children, arrival point, preferred accommodation style and any mobility, dietary or celebration needs." },
            { title: "2. Choose a route and room style", text: "We discuss which coast suits your swimming, activity and evening preferences, then confirm a practical day-by-day plan and available properties." },
            { title: "3. Review the written quotation", text: "The quote lists the accommodation, transfers, included activities, meals, exclusions, payment schedule and cancellation terms. Ask us to clarify anything that is not explicit." },
            { title: "4. Confirm and prepare", text: "Once you accept the terms and make the agreed payment, we reconfirm suppliers and share pickup details and practical arrival information." },
          ].map((step) => (
            <li key={step.title} className="rounded-3xl border border-white/15 bg-white/5 p-6">
              <h3 className="text-xl text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/85">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm leading-7 text-white/85">
          Payment schedules, booking conditions and cancellation terms are provided with your quotation and booking confirmation. Read the current <Link href="/booking-terms" className="font-semibold text-[var(--zn-saffron)] underline">booking terms</Link> before paying. Package prices do not include travel insurance; arrange cover appropriate to your activities and personal needs.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/plan-your-safari?destination=zanzibar" className="inline-flex min-h-12 items-center rounded-full bg-[var(--zn-coral)] px-6 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Request a personal quote</Link>
          <Link href={zanzibarWhatsAppHref("Hello She Roars Africa Safari, I would like a quote for a Zanzibar holiday package.")} className="inline-flex min-h-12 items-center rounded-full border border-white/70 px-6 font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Ask us on WhatsApp</Link>
        </div>
        <div className="mt-8 grid gap-4 border-t border-white/15 pt-7 sm:grid-cols-2">
          <Link href="/kilimanjaro/climb-and-zanzibar" className="rounded-2xl bg-white/5 p-5 text-white hover:bg-white/10">
            <span className="font-bold">Combining Kilimanjaro and Zanzibar</span>
            <span className="mt-2 block text-sm text-white/75">Plan an island stay after your climb, subject to flight and transfer schedules.</span>
          </Link>
          <Link href="/kilimanjaro/climb-and-safari" className="rounded-2xl bg-white/5 p-5 text-white hover:bg-white/10">
            <span className="font-bold">Explore safari and climb combinations</span>
            <span className="mt-2 block text-sm text-white/75">Tell us if you would like to coordinate more than one part of your Tanzania trip.</span>
          </Link>
        </div>
      </ZanzibarSection>

      <ZanzibarSection
        id="faq"
        eyebrow="Common questions"
        title="Zanzibar packages: frequently asked questions"
        intro="Answers to the practical questions that often come up when comparing a package and preparing a quote."
        tone="foam"
      >
        <div className="rounded-3xl bg-white p-5 sm:p-8">
          <ZanzibarFAQ items={ZANZIBAR_FAQS.packages} breadcrumbs={breadcrumbs} />
        </div>
      </ZanzibarSection>

      <div className="bg-[var(--zn-sand)] px-5 py-5 text-center text-sm text-[var(--zn-ocean)]/75">
        <Link href="/zanzibar" className="font-semibold text-[var(--zn-lagoon-deep)] underline">Return to the Zanzibar guide</Link>
      </div>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Zanzibar holiday packages",
        description: "Five Zanzibar land itineraries with day-by-day plans and modelled price estimates.",
        numberOfItems: itemList.length,
        itemListElement: itemList,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Zanzibar holiday packages and prices",
        url: `${siteConfig.url}${path}`,
      }} />
    </>
  );
}
