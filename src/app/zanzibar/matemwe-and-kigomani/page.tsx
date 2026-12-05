import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import ActivityMobileBar from "@/components/zanzibar/ActivityMobileBar";
import ActivitySectionNav from "@/components/zanzibar/ActivitySectionNav";
import DayPlanTabs from "@/components/zanzibar/DayPlanTabs";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import { ZanzibarHero, ZanzibarSection } from "@/components/zanzibar/ZanzibarPrimitives";
import { ACTIVITY_FROM_PRICES, ZANZIBAR_FAQS } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/matemwe-and-kigomani";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Matemwe and Kigomani", href: path },
];
const sections = [
  { id: "lagoon", label: "The coast" },
  { id: "matemwe-or-kigomani", label: "Choose your base" },
  { id: "mnemba", label: "Mnemba trips" },
  { id: "tides", label: "Tides and swimming" },
  { id: "sample-days", label: "Sample plans" },
  { id: "stay", label: "Where to stay" },
  { id: "practical", label: "Practical notes" },
  { id: "faq", label: "FAQs" },
];

export const metadata: Metadata = buildMetadata({
  title: "Matemwe and Kigomani Zanzibar: Quiet North-East Coast Guide",
  description: "Compare Matemwe and Kigomani for a quieter Zanzibar stay. Plan around tides, Mnemba reef boat trips, village life, accommodation and transfers.",
  path,
  image: "/images/gallery/zanzibar-coast.avif",
  absoluteTitle: true,
});

export default function MatemweAndKigomaniPage() {
  return (
    <>
      <ZanzibarHero
        title="Matemwe and Kigomani: a slower rhythm on Zanzibar’s north-east coast"
        subtitle="These neighbouring villages offer a quieter base, Indian Ocean views and a close connection to the tide. Stay for beach time, local life and boat trips toward reef sites around Mnemba, while keeping expectations flexible for weather and sea conditions."
        image="/images/gallery/zanzibar-coast.avif"
        imageAlt="A dhow on calm turquoise water near Zanzibar's north-east coast"
        breadcrumbs={breadcrumbs}
        chips={["North-east Unguja", "Tide-shaped shoreline", "Common Mnemba departure area", "Quiet evenings"]}
        mood="east"
        secondaryLabel="Explore the north-east coast"
        secondaryHref="#matemwe-or-kigomani"
      />
      <ActivitySectionNav sections={sections} />

      <ZanzibarSection id="lagoon" eyebrow="DAWN TO EVENING" title="Let the waterline set the pace" intro="The north-east coast changes character through the day. Water reaches closer to shore at higher tide, then can retreat across broad reef flats. A flexible plan leaves time to watch the lagoon, follow local guidance and enjoy your accommodation between outings." tone="foam">
        <div className="zanzibar-dawn-transition relative isolate flex min-h-[68svh] items-end overflow-hidden rounded-[2rem] shadow-2xl">
          <div aria-hidden="true" className="zanzibar-dawn-warm" />
          <div aria-hidden="true" className="zanzibar-dawn-cool" />
          <div aria-hidden="true" className="zanzibar-horizon-light absolute inset-x-0 bottom-[34%] h-px bg-white/80 shadow-[0_0_30px_8px_rgb(255_255_255_/_55%)]" />
          <div aria-hidden="true" className="zanzibar-lattice absolute inset-0 opacity-15" />
          <svg aria-hidden="true" viewBox="0 0 1200 240" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-48 w-full text-[var(--zn-ocean)]/45">
            <path fill="currentColor" d="M0 140c120-24 190-7 300 9 115 16 215-16 320-12 103 4 175 31 280 10 104-20 174-38 300-14v107H0z" />
          </svg>
          <svg aria-hidden="true" viewBox="0 0 180 100" className="zanzibar-dawn-boat absolute bottom-[27%] left-[18%] h-16 w-32 fill-[var(--zn-midnight)] sm:h-24 sm:w-44">
            <path d="M20 70h137l-20 18H42zM82 12v54H38zM87 18h54L88 61zM15 92c22-6 34-6 55 0s35 6 55 0 30-6 45 0" />
          </svg>
          <div className="relative z-10 max-w-2xl p-6 text-[var(--zn-midnight)] sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em]">MORNING TO EVENING</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Watch the lagoon change with the light</h2>
            <p className="mt-4 leading-7">A sunrise walk, a tide-aware boat trip and a slow dinner can be enough for a full day. Let the tide and your host guide the order rather than treating a chart as a safety forecast.</p>
          </div>
        </div>
        <p className="mt-5 text-sm leading-6 text-[var(--zn-ocean)]/75">The colour shift follows the section as it scrolls in browsers that support scroll-linked animations. Where that feature is unavailable, the artwork stays in a calm morning palette; reduced-motion settings keep it still.</p>
      </ZanzibarSection>

      <ZanzibarSection id="matemwe-or-kigomani" eyebrow="TWO NEIGHBOURING VILLAGES" title="Matemwe or Kigomani?" intro="Both are on Unguja’s north-east coast, and the precise location of your stay matters more than a broad label. Compare the property, beach access, transfer time and how much you want to be near village services." tone="sand">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="zanzibar-postcard rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-6 shadow-xl" style={{ "--postcard-rotation": "-0.8deg" } as CSSProperties}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-lagoon-deep)]">MATEMWE</p>
            <h3 className="mt-2 text-2xl">A north-east base with room to slow down</h3>
            <p className="mt-3 text-sm leading-7">Matemwe is often chosen for a quiet beach stay and boat access toward the Mnemba reef area. Resorts and guesthouses are spread along the coast, so check the exact shoreline, stairs, pool, dining options and distance from the village before you book.</p>
            <p className="mt-3 text-sm leading-7">It can suit couples, families and travellers who are happy to plan around tides and spend unhurried time at their accommodation. If you want frequent nightlife or an easy swim at every hour, compare it carefully with the north-west coast.</p>
          </article>
          <article className="zanzibar-postcard rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-6 shadow-xl" style={{ "--postcard-rotation": "0.8deg" } as CSSProperties}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-lagoon-deep)]">KIGOMANI</p>
            <h3 className="mt-2 text-2xl">A neighbouring village, not a separate island</h3>
            <p className="mt-3 text-sm leading-7">Kigomani is part of the same north-east coastline and shares the tide-led rhythm. Stays can feel more removed from busy resort areas, though services and restaurants may be farther away depending on your property.</p>
            <p className="mt-3 text-sm leading-7">Ask about transport, meals, beach access and what is available within walking distance. A quiet location can be a benefit when it is what you want, but should not come as a surprise after arrival.</p>
          </article>
        </div>
        <p className="mt-6 rounded-2xl border border-[var(--zn-coral)]/25 bg-white p-5 text-sm leading-6"><strong>Quick comparison:</strong> Matemwe and Kigomani are usually quieter than Nungwi and Kendwa. The north-west is generally easier to plan for swimming across tide changes and has more evening activity. Neither coast guarantees calm water; ask your hotel about the conditions on the day.</p>
      </ZanzibarSection>

      <ZanzibarSection id="mnemba" eyebrow="BOAT TRIPS TOWARD MNEMBA" title="A common departure area for reef trips" intro="Matemwe is a common starting area for boat trips toward reef sites around Mnemba, subject to weather, sea conditions and the operator’s arrangements. The island itself is private, so visitors should not expect to land there." tone="foam">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4 leading-7">
            <p>Trips usually focus on snorkelling or diving in the surrounding marine area, not visiting the private island. Ask which reef sites the operator plans to visit, how long the trip lasts, what equipment is provided and how the crew responds if conditions are unsuitable.</p>
            <p>Choose an operator that gives a clear safety briefing, provides correctly fitting life jackets and flotation support, and avoids touching coral or pursuing wildlife. Tell the crew your swimming ability before departure. If you are not confident in open water, ask whether the trip is appropriate for you.</p>
            <p>The boat crossing from Matemwe is often described as under about 30 minutes, but the departure point, chosen reef site, tide and sea conditions affect the actual time. Ask the crew to confirm the route and timing for your trip.</p>
            <p>The modelled Mnemba snorkelling estimate starts from US${ACTIVITY_FROM_PRICES.snorkelDay} per person and includes a conservation fee and snorkelling equipment. Fees and zones can change, so confirm the exact current fee, boat, transfer and inclusions in writing before you book.</p>
            <p>Conditions and route decisions belong to the local crew. Keep the rest of the day flexible, and do not assume that a scheduled snorkel trip will run in every sea state.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
            <h3 className="text-xl text-white">Before you book</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/85">
              <li>Confirm departure point, duration and return time.</li>
              <li>Ask about life jackets, flotation aids and group size.</li>
              <li>Check what happens if weather cancels the trip.</li>
              <li>Keep a land-based alternative in mind.</li>
            </ul>
            <div className="mt-5 grid justify-items-start gap-2">
              <Link href="/zanzibar/activities/snorkeling-mnemba-atoll" className="inline-flex min-h-11 items-center font-semibold text-[var(--zn-saffron)] underline underline-offset-4">Read the Mnemba snorkelling guide for route and fee details</Link>
              <Link href="/zanzibar/activities" className="inline-flex min-h-11 items-center font-semibold text-[var(--zn-saffron)] underline underline-offset-4">Compare Zanzibar activities</Link>
            </div>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="tides" eyebrow="THE TIDE-SHAPED SHORE" title="Plan swimming around the waterline" intro="Along much of Zanzibar’s east coast, low tide can draw the water far across the reef flat. Higher water brings the shoreline closer, but tides alone do not tell you whether it is safe to swim." tone="sand">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Ask locally each day</h3><p className="mt-2 text-sm leading-6">Your accommodation or local guide can explain the day’s tide, beach access and hazards. Wind, current, reef features and weather also matter.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Protect the reef</h3><p className="mt-2 text-sm leading-6">Wear reef shoes when advised, avoid stepping on living coral and never take shells or marine life. Follow marked access routes across exposed flats.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">Match the stay to you</h3><p className="mt-2 text-sm leading-6">If easy swimming at many hours matters most, consider the north-west. If you value a quieter coast and can adapt, the north-east may be a good fit.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="sample-days" eyebrow="SAMPLE PLANS" title="Build two or three gentle days" intro="Use these outlines as conversation starters. Sea activities depend on the operator and conditions, and your hotel’s location can change transfer times." tone="foam">
        <DayPlanTabs />
      </ZanzibarSection>

      <ZanzibarSection id="stay" eyebrow="WHERE TO STAY" title="Choose the right kind of quiet" intro="Some properties are secluded and self-contained; others are closer to village life. The room and its exact beach access can make a larger difference than the name of the area." tone="sand">
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">For a quiet couple’s stay</h3><p className="mt-2 text-sm leading-6">Ask whether meals are available on site, how far the nearest restaurant is and whether transfers can be arranged after dark. Confirm the room’s sea view and privacy rather than relying on a property-wide description.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">For families</h3><p className="mt-2 text-sm leading-6">Check shade, pool access, room configuration, stairs, child supervision near the water and meal flexibility. Tide changes may affect when a beach walk or swim is comfortable.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">For divers and snorkellers</h3><p className="mt-2 text-sm leading-6">Confirm the boat operator, meeting point and whether transfers to the departure area are included. Ask how the property handles early starts and wet equipment.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-xl">For village connection</h3><p className="mt-2 text-sm leading-6">Ask about respectful, locally guided visits and how to reach shops or cafes. Dress modestly in villages and ask permission before taking photographs.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="practical" eyebrow="GETTING THERE AND AROUND" title="A cross-island transfer needs a little planning" tone="foam">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">From the airport or Stone Town</h3><p className="mt-3 text-sm leading-7">The north-east coast is usually a little over an hour by private transfer from Stone Town or the airport, but route, traffic and exact hotel location affect the journey. Confirm pickup details and whether your accommodation is accessible by vehicle.</p></article>
          <article className="rounded-3xl border border-[var(--zn-coral)]/25 bg-[var(--zn-sand-deep)] p-6"><h3 className="text-xl">Build in a buffer</h3><p className="mt-3 text-sm leading-7">Leave room between a flight, ferry or boat trip and your transfer. Sea conditions, traffic and check-in requirements can affect the day. Confirm Tanzania entry documents and current mandatory visitor-insurance rules using official sources for your passport and dates.</p></article>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/zanzibar/nungwi-and-kendwa" className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-ocean)]/25 bg-white px-5 font-semibold text-[var(--zn-ocean)]">Compare Nungwi and Kendwa</Link>
          <Link href="/zanzibar/paje-and-jambiani" className="inline-flex min-h-11 items-center rounded-full border border-[var(--zn-ocean)]/25 bg-white px-5 font-semibold text-[var(--zn-ocean)]">Explore Paje and Jambiani</Link>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="faq" eyebrow="YOUR QUESTIONS" title="Matemwe and Kigomani, clearly explained" tone="midnight">
        <ZanzibarFAQ items={ZANZIBAR_FAQS.matemwe} breadcrumbs={breadcrumbs} includeBreadcrumbs={false} />
      </ZanzibarSection>

      <section className="bg-[var(--zn-midnight)] px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-saffron)]">A NORTH-EAST COAST STAY</p>
          <h2 className="mt-3 text-3xl text-white sm:text-4xl">Want to make Matemwe your slow-down stop?</h2>
          <p className="mt-4 leading-7 text-white/85">Tell us whether you want a quiet beach stay, a boat trip toward Mnemba or a mix of coast and culture. We will confirm current access and details for your dates.</p>
          <Link href="/plan-your-safari?destination=zanzibar&area=north-east" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[var(--zn-coral)] px-6 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Plan a Matemwe stay</Link>
        </div>
      </section>
      <ActivityMobileBar href="/plan-your-safari?destination=zanzibar&area=north-east" price="Plan Matemwe" />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        name: "Matemwe and Kigomani, Zanzibar",
        containedInPlace: { "@type": "TouristDestination", name: "Zanzibar", containedInPlace: { "@type": "Country", name: "Tanzania" } },
        description: "Matemwe and Kigomani are neighbouring north-east Zanzibar coastal villages known for a quieter stay, tide-shaped shoreline and boat trips toward reef sites around Mnemba.",
        touristType: ["Beach holidays", "Snorkelling", "Couples", "Families"],
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Matemwe and Kigomani Zanzibar Guide", url: `${siteConfig.url}${path}` }} />
    </>
  );
}
