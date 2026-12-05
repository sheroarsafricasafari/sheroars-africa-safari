import Link from "next/link";
import type { Metadata } from "next";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import RelatedLinks from "@/components/inner/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import ShellDivider from "@/components/zanzibar/ShellDivider";
import { LazySunPath, LazyTideFlat } from "@/components/zanzibar/InteractivePanels";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import { ZanzibarHero, ZanzibarInfoCards, ZanzibarSection, zanzibarWhatsAppHref } from "@/components/zanzibar/ZanzibarPrimitives";
import { ACTIVITY_FROM_PRICES, ZANZIBAR_FAQS } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/paje-and-jambiani";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Paje and Jambiani", href: path },
];

export const metadata: Metadata = buildMetadata({
  title: "Paje and Jambiani Zanzibar: Tides, Kites and Village Life",
  description: "Plan an east-coast Zanzibar stay with tide-aware beach days, kitesurfing, Jozani forest, seaweed farming visits and practical local advice.",
  path,
  image: "/images/home/zanzibar.jpg",
  absoluteTitle: true,
});

const itinerary = [
  { day: 1, title: "Arrive and learn the tide", description: "Travel to Paje or Jambiani and settle in. Ask your accommodation about the day's tide, safe routes over the flats and where swimming is suitable.", overnight: "Paje or Jambiani", meals: ["Breakfast"], accommodation: "Chosen east-coast stay" },
  { day: 2, title: "Beach and village time", description: "Take an unhurried walk with a local guide, noticing the changing shoreline and daily work. Ask before photographing residents, seaweed lines or boats.", overnight: "Paje or Jambiani", meals: ["Breakfast"], accommodation: "Chosen east-coast stay" },
  { day: 3, title: "Forest and mangroves", description: "Visit Jozani Chwaka Bay National Park with a ranger and learn about the forest and mangrove ecosystem. Return for a rest during the warmer part of the day.", overnight: "Paje or Jambiani", meals: ["Breakfast"], accommodation: "Chosen east-coast stay" },
  { day: 4, title: "Choose your water day", description: "Try a kitesurf lesson, a suitable snorkel trip or a relaxed beach day. Wind, tide, weather and operator availability guide the final choice.", overnight: "Paje or Jambiani", meals: ["Breakfast"], accommodation: "Chosen east-coast stay" },
  { day: 5, title: "A slow morning and departure", description: "Enjoy breakfast and a final shoreline walk, then transfer to the airport or ferry port with travel timing reconfirmed for your date.", overnight: "Departure", meals: ["Breakfast"], accommodation: "Onward journey" },
];

// TODO(CONFIRM): verify seasonal wind windows, tide advice and local seaweed-visit arrangements with current operators.
const eastActivities = [
  { title: "Kitesurfing in Paje", description: "Paje is a popular base for kitesurfing and beginner lessons. Wind, tide and school availability vary; use qualified instructors, suitable safety equipment and a lesson matched to your experience.", note: "Ask for current lesson rates and seasonal conditions." },
  { title: "Jozani forest and mangroves", description: "Walk with a ranger through forest and mangroves and learn about Zanzibar red colobus monkeys. Keep a respectful distance, stay on marked paths and follow park guidance.", note: `Indicative from US$${ACTIVITY_FROM_PRICES.jozaniForest} per person.` },
  { title: "Seaweed farming visit", description: "With a local guide, learn how seaweed is grown, harvested and dried on the tidal flats. Ask permission before photographing farmers and buy products only if you choose.", href: "/plan-your-safari?destination=zanzibar&area=east-coast" },
  { title: "Dhow or snorkel outing", description: "A local boat trip may be possible when tide, sea and weather conditions allow. Confirm safety equipment, route, departure time and any wildlife-viewing practices.", note: `Snorkel trips are indicative from US$${ACTIVITY_FROM_PRICES.snorkelDay} per person.` },
  { title: "Village walk", description: "A guided walk can introduce local architecture, small shops and everyday work. Dress respectfully, ask before taking photographs and keep doorways and work areas clear." },
];

export default function PajeAndJambianiPage() {
  const attractions = [
    { name: "Paje", description: "An east-coast beach village known for tidal flats, wind sports, cafes and a range of stays." },
    { name: "Jambiani", description: "A long east-coast village where daily life includes fishing, tourism and seaweed farming." },
    { name: "Jozani Chwaka Bay National Park", description: "A protected forest and mangrove area visited with park guidance and a ranger." },
    { name: "East-coast tidal flats", description: "Shallow reef flats where the waterline shifts with the tide and local advice matters." },
  ];

  return (
    <>
      <ZanzibarHero
        title="Paje and Jambiani: follow the tide, wind and village rhythm"
        subtitle="On Zanzibar's east coast, the sea can draw far back across the reef flat before returning. That changing shoreline shapes beach walks, seaweed farming and kitesurfing, while Paje and Jambiani offer two nearby bases with different energy."
        image="/images/home/zanzibar.jpg"
        imageAlt="Palm-lined beach and turquoise water on Zanzibar"
        breadcrumbs={breadcrumbs}
        chips={["Tidal flats", "Kitesurfing", "Forest and mangroves", "Village-led visits"]}
        mood="east"
        secondaryLabel="Explore the tide"
        secondaryHref="#tide"
      />

      <ZanzibarSection id="intro" eyebrow="THE EAST COAST" title="A shoreline that changes through the day" intro="Paje and Jambiani are not places to expect the same sea view at every hour. The tide reshapes the shallow flats, and local advice helps you decide when to swim, walk, sail or simply watch." tone="foam">
        <div className="grid gap-7 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-5 leading-7">
            <p>At low tide, the water may retreat far from shore and expose sand, seagrass and reef areas. Local seaweed farmers use the tidal rhythm in their work, and visitors can learn about it respectfully with a guide. Wear reef shoes when advised, avoid stepping on coral and do not handle sea life.</p>
            <p>Paje has a more social feel, with cafes and a visible kitesurf scene. Jambiani stretches along a quieter village coastline where seaweed farming and fishing remain part of daily life. Exact character depends on your property and dates, so tell us whether you want a kite school nearby or a calmer base.</p>
            <p>Wind and tide make this coast rewarding for active travellers, but they also mean plans need flexibility. A kitesurf lesson, snorkel trip or dhow outing should be confirmed for the day&apos;s conditions rather than promised in advance.</p>
            <p>Walk with respect: ask before taking photographs, buy directly only when you want to, and treat farms, homes and boats as working spaces. A local guide can explain what you are seeing without interrupting the people who live there.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-saffron)]">CHOOSE YOUR BASE</p>
            <h3 className="mt-4 text-2xl text-white">Paje</h3>
            <p className="mt-2 text-sm leading-6 text-white/85">More social, with a larger choice of kite schools and cafes. Ask about wind, noise and the room&apos;s distance from evening activity.</p>
            <h3 className="mt-5 text-2xl text-white">Jambiani</h3>
            <p className="mt-2 text-sm leading-6 text-white/85">A longer village and often a quieter base, with visible seaweed farming and a slower evening pace. Check exact beach access and transport.</p>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="tide" eyebrow="THE DAILY TIDE" title="The waterline is part of the plan" intro="Use the tide as a guide to when you swim and walk, not as a guarantee of conditions. Local advice, weather, reef features and currents still matter." tone="sand">
        <LazyTideFlat />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl bg-white p-5"><h3 className="text-lg">At low water</h3><p className="mt-2 text-sm leading-6">The sea can recede across broad flats. Wear reef shoes where recommended, watch for sea urchins and sharp coral, and do not walk over living reef.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-lg">At higher water</h3><p className="mt-2 text-sm leading-6">Swimming may be easier to plan, but check for currents, boat routes and local hazards. Stay within your swimming ability and follow hotel guidance.</p></article>
          <article className="rounded-2xl bg-white p-5"><h3 className="text-lg">For boat trips</h3><p className="mt-2 text-sm leading-6">Departure times may depend on the tide and sea state. Confirm the plan with the operator and keep an alternative activity in mind.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="activities" eyebrow="WIND, FOREST AND VILLAGE" title="Choose one active day and one slow one" tone="foam">
        <ZanzibarInfoCards items={eastActivities} />
      </ZanzibarSection>

      <ZanzibarSection id="kitesurf" eyebrow="KITESURFING" title="Learn with a school that puts safety first" intro="Paje's lagoon and seasonal winds draw kitesurfers, from first lessons to experienced riders. Wind patterns and suitable lesson windows vary, so confirm conditions with a local school for your travel dates." tone="sand">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">New to the sport</h3><p className="mt-3 text-sm leading-7">Choose a lesson with qualified instructors, a clear safety briefing and equipment that fits your size and conditions. Ask how the school handles changing wind and what is included in the quoted duration.</p></article>
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">Experienced riders</h3><p className="mt-3 text-sm leading-7">Confirm launch rules, rescue coverage, equipment rental and any required proof of ability. Respect marked areas and give other water users room.</p></article>
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">Non-kiters</h3><p className="mt-3 text-sm leading-7">Wind can bring a lively beach atmosphere and drifting sand. If you prefer calm lounging, look for a sheltered pool or choose a less exposed period.</p></article>
        </div>
        <p className="mt-5 text-xs leading-5 text-[var(--zn-ocean)]/75">Seasonal wind windows are indicative, not a forecast. Check local conditions and lesson availability shortly before arrival.</p>
      </ZanzibarSection>

      <ZanzibarSection id="jozani" eyebrow="FOREST AND MANGROVES" title="A quieter change of scene at Jozani" intro="Jozani Chwaka Bay National Park protects forest and mangrove habitats. A ranger-led visit can add natural history to a beach stay and is often combined with a cross-island transfer." tone="foam">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-4 leading-7">
            <p>Visitors may see Zanzibar red colobus monkeys from the trail, but wildlife sightings are never guaranteed. Keep a respectful distance, do not feed animals and follow the ranger&apos;s instructions.</p>
            <p>Stay on marked paths and take care on boardwalks, especially after rain. Bring water, sun protection and comfortable footwear, and ask about accessibility or the walking distance before booking.</p>
            <p>Indicative guided visit: from US${ACTIVITY_FROM_PRICES.jozaniForest} per person. Confirm park fees, transfers and what the price includes.</p>
            <p><Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/activities/jozani-forest">Read the Jozani Forest guide</Link> for wildlife distance, trail advice and what to confirm with your ranger.</p>
          </div>
          <aside className="rounded-3xl border border-[var(--zn-lagoon-deep)]/20 bg-white p-6">
            <h3 className="text-xl">Keep wildlife wild</h3>
            <p className="mt-3 text-sm leading-7">Choose responsible wildlife viewing that does not feed, touch or crowd animals. A guide can help identify plants and explain the forest without disturbing it.</p>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="seaweed" eyebrow="LIFE WITH THE TIDE" title="Meet seaweed farmers on their terms" intro="Seaweed farming is part of the east coast&apos;s working landscape. A thoughtful visit is arranged through a local guide and follows the rhythm and preferences of the people who choose to host." tone="sand">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">What you may learn</h3><p className="mt-3 text-sm leading-7">A farmer or guide may explain how seaweed is planted, tended, harvested and dried, and how the work fits around the tides. Methods, products and schedules vary between communities and seasons.</p></article>
          <article className="rounded-3xl border border-[var(--zn-coral)]/25 bg-white p-6"><h3 className="text-xl">How to visit respectfully</h3><p className="mt-3 text-sm leading-7">Ask before taking photographs, do not interrupt work or touch equipment, and follow your host&apos;s direction. If you want to buy a product, ask what it is and how the purchase supports its maker.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="sunrise-to-sunset" eyebrow="A DAY AT YOUR PACE" title="Follow the light, then follow the tide" tone="midnight">
        <LazySunPath>
          <h3 className="max-w-xl text-3xl text-white sm:text-4xl">A flexible east-coast day</h3>
          <p className="mt-4 max-w-xl leading-7 text-white/90">Start with a cool shoreline walk, plan water activities around the tide and wind, rest during the warmest hours, then enjoy an unhurried dinner. The tide chart and local conditions should guide the exact timing.</p>
          <p className="mt-4 text-sm text-white/85">A tide is not a safety forecast. Confirm currents, weather and access locally.</p>
        </LazySunPath>
      </ZanzibarSection>

      <ZanzibarSection id="stay" eyebrow="WHERE TO STAY" title="Choose a village and a room that fit your pace" intro="Properties range from simple guesthouses to beachfront hotels. Ask about stairs, direct beach access, wind exposure, pool shelter, noise and how far the nearest restaurants are." tone="foam">
        <ZanzibarInfoCards items={[
          { title: "Paje guesthouse", description: "A convenient base near cafes and kite schools. Check how close the room is to evening activity and whether it has cooling and quiet hours." },
          { title: "Jambiani village stay", description: "A slower village setting may suit travellers interested in daily life and long shoreline walks. Confirm transfers, meals and exact beach access." },
          { title: "Beachfront retreat", description: "A resort or boutique stay can make it easy to rest between activities. Check the waterline at different tides, beach access, shade and accessibility." },
        ]} />
      </ZanzibarSection>

      <ZanzibarSection id="sample-itinerary" eyebrow="FIVE-DAY SAMPLE" title="Balance active plans with open time" intro="The order is flexible. Excursions depend on tide, weather, availability and the wishes of local hosts." tone="sand">
        <ItineraryTimeline days={itinerary} />
      </ZanzibarSection>

      <ZanzibarSection id="practical" eyebrow="PRACTICAL NOTES" title="Be ready for sun, wind and changing water" tone="foam">
        <ZanzibarInfoCards items={[
          { title: "Swimming", description: "Ask your accommodation about that day's tide and local hazards. Avoid walking over coral, wear reef shoes when advised and swim within your ability." },
          { title: "Sun and wind", description: "Bring reef-conscious sun protection, a hat and drinking water. Wind can make the beach feel cooler while increasing sun exposure." },
          { title: "Getting around", description: "Arrange cross-island transfers in advance. The east coast is often around an hour from Stone Town, but the exact journey depends on village, route and traffic." },
          { title: "Dress and village visits", description: "Cover shoulders and knees in villages, ask before taking photographs and follow a local host's guidance during visits." },
          { title: "Entry and visitor insurance", description: "Check current Tanzania entry requirements and mandatory visitor-insurance rules for your passport and dates using official sources." },
          { title: "Health and comfort", description: "Ask a travel clinic about your personal health needs, use insect repellent and confirm whether your room has a mosquito net or air conditioning." },
        ]} />
        <p className="mt-5 rounded-2xl bg-white p-5 text-sm leading-6">For current entry and insurance details, see the <Link className="font-semibold underline" href="/zanzibar#getting-there">Zanzibar island guide</Link> before you travel.</p>
      </ZanzibarSection>

      <ZanzibarSection id="faq" eyebrow="YOUR QUESTIONS" title="Paje and Jambiani, clearly explained" tone="midnight">
        <ZanzibarFAQ items={ZANZIBAR_FAQS.east} breadcrumbs={breadcrumbs} />
      </ZanzibarSection>

      <section className="bg-[var(--zn-sunset)] px-5 py-20 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">FIND YOUR EAST-COAST RHYTHM</p>
          <h2 className="mt-4 text-4xl text-white sm:text-5xl">Tell us whether you want wind, quiet or a bit of both</h2>
          <p className="mt-4 text-lg leading-7 text-white/90">We can shape a stay around kitesurfing, forest time, village visits and the tide, with space to change plans when the weather does.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/plan-your-safari?destination=zanzibar&area=east-coast" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-[var(--zn-midnight)]">Plan my east-coast stay</Link>
            <Link href={zanzibarWhatsAppHref("Hello She Roars Africa Safari, I would like to plan a Paje or Jambiani stay.")} className="inline-flex min-h-12 items-center rounded-full border border-white px-6 font-bold text-white">WhatsApp us</Link>
          </div>
        </div>
      </section>

      <ShellDivider />
      <RelatedLinks title="Keep exploring Zanzibar" items={[
        { title: "Zanzibar island guide", description: "Compare coasts, seasons, stays and island packages.", href: "/zanzibar" },
        { title: "Stone Town", description: "Add history, architecture and food to your beach stay.", href: "/zanzibar/stone-town" },
        { title: "Nungwi and Kendwa", description: "Compare north-west swimming, sunsets and boat trips.", href: "/zanzibar/nungwi-and-kendwa" },
      ]} className="bg-[var(--zn-sand)]" />

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        name: "Paje and Jambiani, Zanzibar",
        containedInPlace: { "@type": "TouristDestination", name: "Zanzibar", containedInPlace: { "@type": "Country", name: "Tanzania" } },
        description: "Paje and Jambiani are east-coast Zanzibar beach villages known for tidal flats, wind sports, seaweed farming and nearby forest.",
        touristType: ["Kitesurfing", "Nature", "Village visits"],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "East-coast Zanzibar places",
        itemListElement: attractions.map((item, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "TouristAttraction", name: item.name, description: item.description } })),
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Paje and Jambiani Zanzibar Guide", url: `${siteConfig.url}${path}` }} />
    </>
  );
}
