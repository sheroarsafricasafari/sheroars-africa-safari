import Link from "next/link";
import type { Metadata } from "next";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import RelatedLinks from "@/components/inner/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import { LazySunPath } from "@/components/zanzibar/InteractivePanels";
import ShellDivider from "@/components/zanzibar/ShellDivider";
import { ZanzibarHero, ZanzibarInfoCards, ZanzibarSection, zanzibarWhatsAppHref } from "@/components/zanzibar/ZanzibarPrimitives";
import { ACTIVITY_FROM_PRICES, ZANZIBAR_FAQS } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/nungwi-and-kendwa";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Nungwi and Kendwa", href: path },
];

export const metadata: Metadata = buildMetadata({
  title: "Nungwi and Kendwa Zanzibar: North Coast Beaches and Sunsets",
  description: "Compare Nungwi and Kendwa, plan north-coast swimming and sunset sailing, and get practical advice on Mnemba trips, stays and transport.",
  path,
  image: "/images/home/zanzibar.jpg",
  absoluteTitle: true,
});

const itinerary = [
  { day: 1, title: "Arrive and settle by the water", description: "Meet your driver and travel north from the airport or Stone Town. Take the rest of the day slowly, check local swimming guidance and watch the sun set over the water.", overnight: "Nungwi or Kendwa", meals: ["Breakfast"], accommodation: "Chosen beach stay" },
  { day: 2, title: "A free beach day", description: "Leave space for swimming, reading and a walk through the village. Ask your accommodation about beach access, tides, boat traffic and any local conditions before entering the water.", overnight: "Nungwi or Kendwa", meals: ["Breakfast"], accommodation: "Chosen beach stay" },
  { day: 3, title: "Choose a boat trip", description: "Consider a snorkelling excursion around the Mnemba reef area if the sea is suitable. Confirm the operator, route, safety equipment and return time before departure.", overnight: "Nungwi or Kendwa", meals: ["Breakfast"], accommodation: "Chosen beach stay" },
  { day: 4, title: "Slow morning and sunset sail", description: "Spend the morning at your own pace, then take a traditional dhow cruise at sunset if weather and operator schedules allow. Ask what refreshments and safety arrangements are included.", overnight: "Nungwi or Kendwa", meals: ["Breakfast"], accommodation: "Chosen beach stay" },
];

// TODO(CONFIRM): verify current beach access, boat-trip operations and full-moon event schedules before publication.
const activities = [
  { title: "Mnemba-area snorkelling", description: "A boat trip may visit reef sites around Mnemba when weather, sea conditions and operator permits allow. The island itself is private; follow the captain's route and do not expect to land there.", note: `Indicative from US$${ACTIVITY_FROM_PRICES.snorkelDay} per person.` },
  { title: "Sunset dhow cruise", description: "Sail on a traditional wooden dhow as the sun lowers over the west-facing coast. Confirm the boat, group size, safety equipment and any included food or drinks.", note: `Indicative from US$${ACTIVITY_FROM_PRICES.sunsetDhow} per person.` },
  { title: "Village and dhow-building walk", description: "With a local guide, learn about fishing, boat building and daily life in the village. Ask before taking photographs and keep clear of active work areas.", href: "/plan-your-safari?destination=zanzibar&area=north-coast" },
  { title: "Beach time", description: "Choose a beach stretch and a pace that suits you. Beach access can vary by hotel and tide, so confirm access and swimming conditions locally." },
  { title: "Evening events", description: "Nungwi and Kendwa have different dining and nightlife options. Events can change by season; ask about dates, music and noise before booking a nearby room.", href: "/plan-your-safari?destination=zanzibar&area=north-coast" },
];

export default function NungwiAndKendwaPage() {
  const attractions = [
    { name: "Nungwi", description: "A north-west fishing and tourism village with beaches, dining and boat-trip options." },
    { name: "Kendwa", description: "A north-west beach area known for west-facing sunsets and a broad sandy shore." },
    { name: "Mnemba reef area", description: "A nearby marine area where snorkelling trips may operate when conditions and local rules allow." },
  ];

  return (
    <>
      <ZanzibarHero
        title="Nungwi and Kendwa: easy swims, open skies and west-facing sunsets"
        subtitle="The north-west coast pairs sandy beaches with more consistent swimming across tide changes than much of Zanzibar's east coast. Nungwi and Kendwa each have their own pace, from a working village and varied dining to broad beach views and sunset sailing."
        image="/images/home/zanzibar.jpg"
        imageAlt="Traditional dhows sailing beside Zanzibar's turquoise coast at sunset"
        breadcrumbs={breadcrumbs}
        chips={["Sunset-facing beaches", "Boat trips", "Swimming varies by conditions", "One to five nights"]}
        mood="sunset"
        secondaryLabel="See a day by the sea"
        secondaryHref="#sunset"
      />

      <ZanzibarSection id="intro" eyebrow="THE NORTH-WEST COAST" title="Two nearby bases with different energy" intro="Nungwi and Kendwa sit at Zanzibar's northern end. The coastline is often a practical choice for swimming and sunset views, but beach access, crowds and the feel of each stay depend on the exact property and season." tone="foam">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="text-2xl">Nungwi</h3><p className="mt-3 leading-7">Nungwi has a village at its heart, with boat building, fishing, restaurants and a range of stays. Some areas feel lively, especially in the evening, while quieter properties sit away from the busiest shoreline. Ask us to confirm the exact beach access, nearby construction and likely noise for your dates.</p><p className="mt-4 text-sm font-semibold">A good fit if you want choices, activity and local life nearby.</p></article>
          <article className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="text-2xl">Kendwa</h3><p className="mt-3 leading-7">Kendwa is known for a broad sandy beach and west-facing sunsets. The atmosphere can be more resort-oriented, with social events at some properties and quieter corners elsewhere. Check whether a hotel sits directly on the beach, how public access works and how far it is from dining options.</p><p className="mt-4 text-sm font-semibold">A good fit if sunset beach time is central to your stay.</p></article>
        </div>
        <p className="mt-5 rounded-2xl border border-[var(--zn-coral)]/25 bg-white p-5 text-sm leading-6">Neither coast guarantees calm water or an empty beach. Wind, tides, boats, weather and the specific shoreline matter; follow local swimming guidance every day.</p>
      </ZanzibarSection>

      <ZanzibarSection id="swimming" eyebrow="WATER AND TIDES" title="More time in the water, with local checks" intro="The north-west is generally less affected by extreme low-tide exposure than the east coast, making swimming easier to plan. Conditions still change, and boats, rocks, currents and wind can affect safety." tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 leading-7">
            <p>Check with your hotel or a local guide before swimming, especially after weather changes or when the sea is rough. Use marked swimming areas if provided, stay clear of boat routes and avoid swimming alone or after drinking alcohol.</p>
            <p>For snorkelling, choose an operator that explains the route, provides suitable flotation and life jackets, and does not encourage touching coral or feeding fish. If you are not a confident swimmer, say so before booking and ask about a guided option that fits your ability.</p>
            <p>At low tide, the northern beaches can still have exposed rocks and shallow patches. Wear reef shoes where advised and avoid walking over living coral or disturbing marine life.</p>
          </div>
          <aside className="rounded-3xl border border-[var(--zn-lagoon-deep)]/20 bg-white p-6">
            <h3 className="text-xl">A quick choice</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6">
              <li><strong>Prefer village life:</strong> compare stays in Nungwi, checking distance from evening activity.</li>
              <li><strong>Prefer broad beach views:</strong> compare Kendwa properties and confirm access to the shoreline.</li>
              <li><strong>Want quieter evenings:</strong> tell us your noise preference before choosing a room.</li>
              <li><strong>Planning a boat trip:</strong> keep a flexible day in case weather changes the schedule.</li>
            </ul>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="activities" eyebrow="BOAT, BEACH AND VILLAGE" title="A few memorable days, not a packed schedule" tone="foam">
        <ZanzibarInfoCards items={activities} />
      </ZanzibarSection>

      <ZanzibarSection id="mnemba" eyebrow="SNORKELLING NEAR MNEMBA" title="The reef trip depends on the sea" intro="Mnemba is a private island surrounded by a marine area that attracts snorkelling and dive trips. Visitors generally experience the reef from a boat; do not assume island landing is permitted." tone="sand">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-lg">Before booking</h3><p className="mt-2 text-sm leading-6">Confirm the trip duration, departure point, group size, life jackets, flotation aids and what happens if conditions are unsuitable.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-lg">On the water</h3><p className="mt-2 text-sm leading-6">Follow the crew&apos;s safety briefing, stay with your guide and never stand on, touch or collect coral or marine life.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-lg">Wildlife respect</h3><p className="mt-2 text-sm leading-6">Choose an operator that keeps distance from marine animals, does not chase dolphins and leaves wildlife undisturbed.</p></article>
        </div>
        <p className="mt-5 text-sm font-semibold">Indicative snorkelling trip rate: from US${ACTIVITY_FROM_PRICES.snorkelDay} per person, including a modelled conservation fee and snorkelling equipment. The operator must confirm the current fee, route, transfer and inclusions before booking.</p>
        <p className="mt-4 text-sm leading-6">A Nungwi boat crossing is often described as roughly 30 to 45 minutes, but the departure point, reef stop, tide and sea conditions affect the actual time. Keep the outing flexible and ask the crew to confirm its plan.</p>
        <p className="mt-4 text-sm leading-6">For a detailed look at trip timing, reef etiquette and costs, read our <Link className="font-semibold text-[var(--zn-saffron)] underline" href="/zanzibar/activities/snorkeling-mnemba-atoll">Mnemba snorkelling guide</Link>. Matemwe is another common departure area; compare the <Link className="font-semibold text-[var(--zn-saffron)] underline" href="/zanzibar/matemwe-and-kigomani#mnemba">north-east coast notes</Link> if you are choosing where to stay.</p>
      </ZanzibarSection>

      <ZanzibarSection id="sunset" eyebrow="GOLDEN HOUR" title="A dhow at sunset, if the weather agrees" tone="midnight">
        <LazySunPath>
          <h3 className="max-w-lg text-3xl text-white sm:text-4xl">Let the afternoon open into evening</h3>
          <p className="mt-4 max-w-xl leading-7 text-white/90">Keep a late afternoon free for the beach, then consider a dhow cruise if the sea and operator schedule allow. Check the boat&apos;s safety equipment, meeting point and what is included before you set out.</p>
          <p className="mt-4 text-sm font-semibold text-white">Indicative sunset cruise: from US${ACTIVITY_FROM_PRICES.sunsetDhow} per person.</p>
        </LazySunPath>
        <p className="mt-5 text-sm leading-6 text-white/85">Full-moon events may take place at some beach venues, but dates, access and sound levels can change. If quiet matters, ask about event calendars and distance from the room before confirming accommodation.</p>
      </ZanzibarSection>

      <ZanzibarSection id="stay" eyebrow="WHERE TO STAY" title="Match the property to your evenings" intro="A room's exact position often matters more than a broad area label. Ask about direct beach access, stairs, air conditioning, construction, music and transport before booking." tone="foam">
        <ZanzibarInfoCards items={[
          { title: "Village guesthouse", description: "A locally run stay can bring you close to everyday Nungwi and its dining options. Confirm walking routes after dark, room facilities and how far the shoreline is." },
          { title: "Beachfront hotel", description: "Some properties sit directly beside the sand, while others are set back or have steps to the beach. Ask about tide access, shade, pool facilities and mobility needs." },
          { title: "Quieter retreat", description: "A property outside the busiest areas may suit an early night or honeymoon. Check transfer costs, restaurant choices nearby and whether evening events can be heard." },
        ]} />
      </ZanzibarSection>

      <ZanzibarSection id="sample-stay" eyebrow="A FOUR-NIGHT SAMPLE" title="Space for the beach and one boat day" intro="Adapt this outline to the season, tide and your preferred pace. Boat activities are never guaranteed before the operator checks conditions." tone="sand">
        <ItineraryTimeline days={itinerary} />
      </ZanzibarSection>

      <ZanzibarSection id="getting-there" eyebrow="GETTING THERE" title="Plan the cross-island drive" tone="foam">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">From the airport or Stone Town</h3><p className="mt-3 text-sm leading-7">The north coast is usually around one to one and a half hours by road from Stone Town or the airport, depending on traffic, route and the exact hotel. Arrange a transfer in advance and confirm the meeting point after your arrival.</p></article>
          <article className="rounded-3xl border border-[var(--zn-coral)]/30 bg-[var(--zn-sand-deep)] p-6"><h3 className="text-xl">Entry and visitor insurance</h3><p className="mt-3 text-sm leading-7">Check Tanzania entry requirements and the current mandatory visitor-insurance rules for your passport and dates using official sources. The island guide explains what to verify before travel.</p><Link className="mt-3 inline-flex min-h-11 items-center font-semibold underline" href="/zanzibar#getting-there">Read Zanzibar arrival notes</Link></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="faq" eyebrow="YOUR QUESTIONS" title="Nungwi and Kendwa, clearly explained" tone="midnight">
        <ZanzibarFAQ items={ZANZIBAR_FAQS.north} breadcrumbs={breadcrumbs} />
      </ZanzibarSection>

      <section className="bg-[var(--zn-sunset)] px-5 py-20 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">A NORTH-COAST STAY</p>
          <h2 className="mt-4 text-4xl text-white sm:text-5xl">Find your version of the north coast</h2>
          <p className="mt-4 text-lg leading-7 text-white/90">Tell us whether you want a lively village base, a quieter beach stay or a mix of both with time for a boat trip.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/plan-your-safari?destination=zanzibar&area=north-coast" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-[var(--zn-midnight)]">Plan my north-coast stay</Link>
            <Link href={zanzibarWhatsAppHref("Hello She Roars Africa Safari, I would like to compare Nungwi and Kendwa.")} className="inline-flex min-h-12 items-center rounded-full border border-white px-6 font-bold text-white">WhatsApp us</Link>
          </div>
        </div>
      </section>

      <ShellDivider />
      <RelatedLinks title="Keep exploring Zanzibar" items={[
        { title: "Zanzibar island guide", description: "Compare beaches, seasons and island packages.", href: "/zanzibar" },
        { title: "Stone Town", description: "Add old-town history, food and spice to your stay.", href: "/zanzibar/stone-town" },
        { title: "Paje and Jambiani", description: "Explore east-coast tides, wind sports and village life.", href: "/zanzibar/paje-and-jambiani" },
      ]} className="bg-[var(--zn-sand)]" />

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        name: "Nungwi and Kendwa, Zanzibar",
        containedInPlace: { "@type": "TouristDestination", name: "Zanzibar", containedInPlace: { "@type": "Country", name: "Tanzania" } },
        description: "Nungwi and Kendwa are north-west Zanzibar beach areas known for sunsets, swimming, boat trips and village or resort stays.",
        touristType: ["Beach holidays", "Snorkelling", "Sailing"],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "North-west Zanzibar places and experiences",
        itemListElement: attractions.map((item, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "TouristAttraction", name: item.name, description: item.description } })),
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Nungwi and Kendwa Zanzibar Guide", url: `${siteConfig.url}${path}` }} />
    </>
  );
}
