import Link from "next/link";
import type { Metadata } from "next";
import Callout from "@/components/inner/Callout";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import RelatedLinks from "@/components/inner/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import DoorArch from "@/components/zanzibar/DoorArch";
import ShellDivider from "@/components/zanzibar/ShellDivider";
import StoneTownWalk from "@/components/zanzibar/StoneTownWalk";
import StoneTownProgress from "@/components/zanzibar/StoneTownProgress";
import { LazySpiceGrid } from "@/components/zanzibar/InteractivePanels";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import { ZanzibarHero, ZanzibarInfoCards, ZanzibarSection, zanzibarWhatsAppHref } from "@/components/zanzibar/ZanzibarPrimitives";
import { ACTIVITY_FROM_PRICES, STAY_RATES_FROM, STONE_TOWN_FOOD_ESTIMATES, ZANZIBAR_FAQS } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/stone-town";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Stone Town", href: path },
];

export const metadata: Metadata = buildMetadata({
  title: "Stone Town Zanzibar Guide: History, Food and Spice Island",
  description: "Explore Stone Town with a respectful walking route, carved doors, local food, spice farms, historic stays and practical visitor advice.",
  path,
  image: "/images/destinations/zanzibar.jpeg",
  absoluteTitle: true,
});

const attractions = [
  { name: "Forodhani Gardens", description: "A waterfront promenade and evening food market with stalls that vary by day." },
  { name: "Old Fort", description: "A historic fort beside the seafront, now used for cultural events and small shops." },
  { name: "House of Wonders", description: "A landmark palace on the waterfront; restoration and access can change." },
  { name: "Old Dispensary", description: "An ornate historic building near the harbour with carved balconies and a decorative facade." },
  { name: "Darajani Market", description: "A busy market for produce, spices and everyday goods." },
  { name: "Former slave market site", description: "A memorial and museum interpret the history of enslavement and abolition." },
  { name: "Anglican Cathedral", description: "A church and memorial located at the former slave market site." },
  { name: "Carved-door lanes", description: "Residential lanes with carved doors and active everyday life." },
];

// TODO(CONFIRM): validate food, craft and accommodation estimates with current vendors before publication.
const marketReferences = [
  { title: "Street snacks", description: "Urojo, Zanzibar pizza and fresh juice are useful ways to sample local flavours. Ask about ingredients and allergens.", note: `Budget estimate: US$${STONE_TOWN_FOOD_ESTIMATES.streetSnack.low} to US$${STONE_TOWN_FOOD_ESTIMATES.streetSnack.high} per item.` },
  { title: "Casual meal", description: "Small restaurants and cafes offer Swahili dishes, rice, grilled fish and vegetarian options, with menus changing by season.", note: `Budget estimate: US$${STONE_TOWN_FOOD_ESTIMATES.casualMeal.low} to US$${STONE_TOWN_FOOD_ESTIMATES.casualMeal.high} per meal.` },
  { title: "Seafood dinner", description: "Ask what is in season and how the price is calculated, especially when seafood is sold by weight.", note: `Budget estimate: US$${STONE_TOWN_FOOD_ESTIMATES.seafoodDinner.low} to US$${STONE_TOWN_FOOD_ESTIMATES.seafoodDinner.high} per meal.` },
  { title: "Spices and small crafts", description: "Compare quality and packaging, ask before photographing a stall, and buy only products that can be legally taken home.", note: "Prices vary; agree the price before purchase." },
];

const dayPlan = [
  { day: 1, title: "Arrive and settle in", description: "Transfer to your accommodation, take an easy orientation walk and watch the harbour light change. If you have energy, visit the evening food market and choose a freshly prepared snack.", overnight: "Stone Town", meals: ["Breakfast"], accommodation: "Historic guesthouse or hotel" },
  { day: 2, title: "Walk the historic lanes", description: "Join a local guide for the old town, market and heritage sites. Pause for lunch, then take unplanned time in the afternoon to rest or browse the craft shops.", overnight: "Stone Town", meals: ["Breakfast"], accommodation: "Historic guesthouse or hotel" },
  { day: 3, title: "Choose a spice or island visit", description: "Visit a spice farm or take a boat to Changuu Island, subject to availability and sea conditions. Continue to your beach stay or keep a second night in town for a slower pace.", overnight: "Stone Town or beach coast", meals: ["Breakfast"], accommodation: "Confirmed in your itinerary" },
];

export default function StoneTownPage() {
  return (
    <>
      <StoneTownProgress />
      <ZanzibarHero
        title="Stone Town: a living city of carved doors and Swahili stories"
        subtitle="Walk slowly through coral-stone lanes, follow the scent of cloves and hear the island's layered history from a local guide. Stone Town is a working home as well as a heritage destination, so the best visit makes room for both curiosity and respect."
        image="/images/home/zanzibar.jpg"
        imageAlt="Traditional dhows sailing beside Zanzibar's turquoise coast at sunset"
        breadcrumbs={breadcrumbs}
        chips={["UNESCO-listed old city", "Food and architecture", "One to three nights", "Local-led walks"]}
        mood="heritage"
        secondaryLabel="Explore the walking route"
        secondaryHref="#walk"
      />

      <ZanzibarSection id="intro" eyebrow="MEET STONE TOWN" title="More than a beautiful backdrop" intro="Stone Town is the historic heart of Zanzibar City on Unguja. Its narrow lanes, carved doors and coral-stone buildings reflect centuries of exchange across the Indian Ocean, but the old town is also a place where people live, work, shop and pray today." tone="foam">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 leading-8">
            <p>Swahili coastal life has African roots and a long history of contact with traders from Arabia, Persia, India and beyond. That exchange shaped language, architecture, food and music, while Zanzibar&apos;s history also includes the East African slave trade. A visit to its memorials and former market site deserves care: listen, ask questions and allow time to reflect.</p>
            <p>Stone Town rewards walking at a human pace. You might notice a brass-studded door, hear a call to prayer, pass a workshop or find a courtyard hidden behind a narrow entrance. Local guides can help explain what you are seeing and how these streets fit into daily life.</p>
            <p>Plan one full day for the main walk, and add another night if you want to include a spice farm, a cooking class or a boat visit. The town is warm throughout the year; shade, water and a mid-day rest make the narrow lanes more comfortable.</p>
            <p>As you explore, dress modestly in public streets, keep voices low around homes and religious sites, and ask before taking someone&apos;s photograph. Choose locally guided visits where possible, and remember that a doorway or market stall is someone&apos;s workplace or home rather than a set for photographs.</p>
          </div>
          <aside className="rounded-3xl border border-[var(--zn-lagoon-deep)]/20 bg-white p-6 shadow-lg">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-lagoon-deep)]">AT A GLANCE</p>
            <dl className="mt-4 divide-y divide-[var(--zn-lagoon)]/20">
              <div className="py-3"><dt className="font-bold">Suggested stay</dt><dd className="text-sm">1 to 3 nights</dd></div>
              <div className="py-3"><dt className="font-bold">Best explored</dt><dd className="text-sm">On foot, with a local guide</dd></div>
              <div className="py-3"><dt className="font-bold">Easy additions</dt><dd className="text-sm">Spice farm, cooking class or boat trip</dd></div>
              <div className="py-3"><dt className="font-bold">Travel style</dt><dd className="text-sm">History, food, architecture and markets</dd></div>
            </dl>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="doors" eyebrow="LOOK CLOSER" title="Carved doors, made to be read" intro="Stone Town's carved doors are not all alike. Frames, panels and metal studs show craft traditions as well as the tastes and resources of the families who commissioned them." tone="sand">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Brass-studded doors", alt: "An old carved wooden door with brass studs", detail: "Look for the rhythm of the metal studs and the carved frame; do not touch or lean on a historic doorway." },
            { title: "Floral and geometric carving", alt: "A carved wooden panel with geometric details", detail: "Notice how repeating motifs and plant forms create a pattern across the wood." },
            { title: "Arched entrances", alt: "An arched entrance in a coral-stone building", detail: "An arch frames the threshold; keep the entrance clear because homes and businesses remain in use." },
            { title: "Everyday lane details", alt: "A quiet Stone Town lane with a doorway", detail: "A residential lane is part of the living city. Ask before photographing people or private property." },
          ].map((item) => (
            <figure key={item.title} className="group/arch">
              <DoorArch label={item.title} detail={item.detail} className="aspect-[4/5] transition-transform duration-500 group-hover/arch:-translate-y-1 motion-reduce:transition-none">
                <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--zn-clove)] via-[var(--zn-sand-deep)] to-[var(--zn-midnight)] p-5 text-center text-sm text-white">
                  {/* IMAGE BRIEF: Replace this illustrative tile with a consent-respecting Stone Town photo matching the caption. */}
                  <span>{item.alt}</span>
                </span>
              </DoorArch>
              <figcaption className="mt-3 font-semibold">{item.title}</figcaption>
            </figure>
          ))}
        </div>
        <Callout className="mt-6" variant="note">Look, learn and photograph from public space. Please do not touch the doors, block an entrance or photograph residents without permission.</Callout>
      </ZanzibarSection>

      <ZanzibarSection id="walk" eyebrow="WALK THE OLD TOWN" title="A thoughtful route through the historic centre" intro="This illustrated route links key landmarks and everyday streets. It is a planning sketch rather than a live map; openings and access can change." tone="midnight">
        <StoneTownWalk />
      </ZanzibarSection>

      <ZanzibarSection id="history" eyebrow="HISTORY WITH CARE" title="Make room for the harder chapters" intro="Stone Town's history includes trade, migration, architecture, religious life and the enslavement of people. These stories are connected, but they are not interchangeable, and a visit should not flatten them into a single romantic narrative." tone="foam">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">Go with context</h3><p className="mt-3 text-sm leading-7">A knowledgeable local guide can explain the former slave market site, memorials and abolition history with context. Ask what the walk includes and whether it is appropriate for younger children.</p></article>
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">Pause and reflect</h3><p className="mt-3 text-sm leading-7">The museum and memorial may be emotionally difficult. Take the visit at your own pace, read posted information and leave room for questions or a quiet break afterward.</p></article>
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">Respect the living city</h3><p className="mt-3 text-sm leading-7">People still live and work in the old town. Keep doorways clear, avoid intrusive photography and treat religious spaces, homes and work as places with their own routines.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="spice-island" eyebrow="SPICE ISLAND" title="Smell the island, not just the souvenir stall" intro="A guided farm visit makes the spice story tangible: plants, leaves, seeds and bark are part of cooking and livelihoods, not just a list of aromas. Ask how the farm visit supports its hosts and whether transport is included." tone="sand">
        <LazySpiceGrid />
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">What a visit can include</h3><p className="mt-3 text-sm leading-7">A guide may show how familiar spices grow, let you smell or taste small samples and explain how ingredients are used. The exact route and plants depend on the farm and season. Choose a visit that welcomes questions and does not pressure you to buy.</p></article>
          <article className="rounded-3xl bg-white p-6"><h3 className="text-xl">Buy thoughtfully</h3><p className="mt-3 text-sm leading-7">Ask about origin, packaging and customs rules before buying. Avoid wildlife products and anything made from coral, ivory, turtle shell or protected species. Prices and quality vary, so compare politely and agree the cost before purchase.</p></article>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="food" eyebrow="TASTE THE TOWN" title="From market snacks to Swahili cooking" intro="Food is one of the easiest ways to connect with Stone Town. Try a dish that is new to you, ask about ingredients and tell your host about allergies before ordering." tone="foam">
        <ZanzibarInfoCards items={[
          { title: "Urojo", description: "A tangy, spiced soup often served with potatoes and crunchy toppings. Recipes vary between cooks and stalls." },
          { title: "Zanzibar pizza", description: "A griddled street snack with a thin dough wrapper and a filling that may be savoury or sweet. Ask about ingredients before ordering." },
          { title: "Pilau and biryani", description: "Rice dishes layered with spices and aromatics, often served for family gatherings and celebrations." },
          { title: "Grilled seafood", description: "Fish and other seafood are best chosen according to the day's catch. Ask how the price is set and whether it is sold by weight." },
          { title: "Coconut and cassava", description: "Coconut appears in curries, rice and sauces; cassava may be boiled, fried or served as a snack." },
          { title: "Spiced tea and coffee", description: "Take time for a cup and notice the cardamom, ginger or clove notes. Tell the vendor if you prefer a milder brew." },
        ]} />
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {marketReferences.map((item) => <article key={item.title} className="rounded-2xl border border-[var(--zn-lagoon-deep)]/15 bg-white p-5"><h3 className="text-lg">{item.title}</h3><p className="mt-2 text-sm leading-6">{item.description}</p><p className="mt-3 text-sm font-bold text-[var(--zn-clove)]">{item.note}</p></article>)}
        </div>
        <p className="mt-5 text-xs leading-5 text-[var(--zn-ocean)]/75">Food and craft amounts are indicative planning estimates, not live menus or fixed vendor prices. Confirm current prices in person and ask about dietary requirements.</p>
      </ZanzibarSection>

      <ZanzibarSection id="prison-island" eyebrow="A BOAT TRIP FROM TOWN" title="Changuu Island, often called Prison Island" intro="A short boat ride can take you to Changuu Island for its historic buildings and giant Aldabra tortoises. Prison buildings were constructed in the 1890s but never used to hold prisoners; the island later served as a quarantine station." tone="sand">
        <div className="grid gap-7 lg:grid-cols-2">
          <div className="space-y-4 leading-7">
            <p>The crossing usually takes about 20 to 30 minutes each way from the Stone Town waterfront, depending on the boat and sea conditions. Boat trips are weather-dependent, and the site may change its access arrangements. Confirm the route, return time, entrance fees and what is included before setting off. If the sea is rough or you are prone to motion sickness, consider a different activity.</p>
            <p>For more detail about the island&apos;s buildings, crossing and tortoise sanctuary, read our <Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/activities/prison-island">Prison Island planning guide</Link>.</p>
            <p>The tortoises are wildlife in a managed setting. Observe from a respectful distance, follow staff instructions and do not feed or handle them unless a qualified keeper explicitly directs an approved interaction.</p>
            <p>Bring sun protection, drinking water and suitable footwear for the boat landing. Ask whether the boat has life jackets and what support is available for children or anyone with limited mobility.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--zn-midnight)] p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-saffron)]">HALF-DAY PLANNING</p>
            <dl className="mt-4 space-y-3 text-sm leading-6">
              <div><dt className="font-bold">Starting point</dt><dd>Waterfront near Stone Town; confirm the exact meeting point.</dd></div>
              <div><dt className="font-bold">Crossing</dt><dd>About 20 to 30 minutes each way; sea conditions affect the trip.</dd></div>
              <div><dt className="font-bold">Time needed</dt><dd>Allow a half day, including boat transfers and site time.</dd></div>
              <div><dt className="font-bold">Starting estimate</dt><dd>From US${ACTIVITY_FROM_PRICES.prisonIsland} per person; inclusions vary.</dd></div>
              <div><dt className="font-bold">Conditions</dt><dd>Weather, boat operations and site access affect the visit.</dd></div>
            </dl>
          </aside>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="stay" eyebrow="SLEEP IN THE OLD CITY" title="A restored townhouse or a simple guesthouse?" intro="Stone Town accommodation often occupies historic buildings. The setting is atmospheric, but rooms, stairs, sound levels and accessibility vary widely, so confirm the exact property and room before booking." tone="foam">
        <ZanzibarInfoCards items={[
          { title: "Guesthouse or small hotel", description: "A simple base can put you close to lanes, cafes and the waterfront. Ask about air conditioning, stairs, noise, breakfast and luggage handling.", note: `Indicative from US$${STAY_RATES_FROM.stoneTown.midRange.low} per person sharing per night in low season and US$${STAY_RATES_FROM.stoneTown.midRange.high} in high season.` },
          { title: "Boutique historic stay", description: "Restored houses may have courtyards, rooftop terraces and distinctive rooms. Check whether there is a lift, how many stairs lead to your room and what amenities are included.", note: `Indicative from US$${STAY_RATES_FROM.stoneTown.luxury.low} per person sharing per night in low season and US$${STAY_RATES_FROM.stoneTown.luxury.high} in high season.` },
          { title: "Accessibility and comfort", description: "Narrow lanes, uneven paving and staircases can make access difficult. Share mobility needs before we suggest a stay, and ask about room location, quiet hours and reliable cooling.", href: "/plan-your-safari?destination=zanzibar" },
        ]} />
        <Callout className="mt-6" variant="note">Rates are indicative planning estimates, not confirmed accommodation offers. We confirm the property, room category, inclusions and cancellation terms in writing.</Callout>
      </ZanzibarSection>

      <ZanzibarSection id="sample-day" eyebrow="A GENTLE SAMPLE PLAN" title="Three days in Stone Town" intro="This is a pace guide, not a fixed schedule. Openings, prayer times, weather and the group's interests may change the order." tone="sand">
        <ItineraryTimeline days={dayPlan} />
      </ZanzibarSection>

      <ZanzibarSection id="practical" eyebrow="GOOD TO KNOW" title="Make the walk comfortable" tone="foam">
        <ZanzibarInfoCards items={[
          { title: "Getting here", description: "The airport is a short drive from the old town. Ferries arrive at the harbour; check in early and keep your passport accessible." },
          { title: "Getting around", description: "Most central sights are easiest on foot. Arrange a private transfer for the coast or airport and agree taxi costs before travel." },
          { title: "Dress and etiquette", description: "Cover shoulders and knees in public streets and villages. Swimwear belongs at the beach or hotel pool; ask before photographing people." },
          { title: "Heat and hydration", description: "Walk in the cooler morning or late afternoon, take shade breaks and carry water. Wear comfortable shoes for uneven lanes." },
          { title: "Markets and shopping", description: "Ask before taking photographs, check prices and product origins, and avoid goods made from coral, ivory or protected wildlife." },
          { title: "Safety", description: "Keep valuables secure, use well-lit routes after dark and avoid isolated places alone at night. Ask your accommodation about current local advice." },
        ]} />
        <div className="mt-6 rounded-2xl border border-[var(--zn-coral)]/30 bg-white p-5">
          <h3 className="text-lg">Entry and visitor insurance</h3>
          <p className="mt-2 text-sm leading-6">Check current entry requirements for your passport through the official Tanzania immigration source. Visitors should also confirm the current mandatory visitor-insurance requirements before travel; see our <Link className="font-semibold underline" href="/zanzibar#practical">Zanzibar planning notes</Link>.</p>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="faqs" eyebrow="YOUR QUESTIONS" title="Stone Town, clearly explained" tone="midnight">
        <ZanzibarFAQ items={ZANZIBAR_FAQS.stoneTown} breadcrumbs={breadcrumbs} />
      </ZanzibarSection>

      <section className="bg-[var(--zn-sunset)] px-5 py-20 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">TAKE YOUR TIME HERE</p>
          <h2 className="mt-4 text-4xl text-white sm:text-5xl">Let the old town open up at your pace</h2>
          <p className="mt-4 text-lg leading-7 text-white/90">Tell us how many nights you have, what you would like to learn and whether Stone Town is part of a longer island stay.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/plan-your-safari?destination=zanzibar&area=stone-town" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-[var(--zn-midnight)]">Plan a Stone Town stay</Link>
            <Link href={zanzibarWhatsAppHref("Hello She Roars Africa Safari, I would like to plan a Stone Town visit.")} className="inline-flex min-h-12 items-center rounded-full border border-white px-6 font-bold text-white">WhatsApp us</Link>
          </div>
        </div>
      </section>

      <ShellDivider />
      <RelatedLinks title="Continue around the island" items={[
        { title: "Zanzibar island guide", description: "Compare coasts, seasons, stays and island packages.", href: "/zanzibar" },
        { title: "Nungwi and Kendwa", description: "Find north-west coast swimming, sunsets and boat trips.", href: "/zanzibar/nungwi-and-kendwa" },
        { title: "Paje and Jambiani", description: "Plan around east-coast tides, wind and village life.", href: "/zanzibar/paje-and-jambiani" },
      ]} className="bg-[var(--zn-sand)]" />

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        name: "Stone Town, Zanzibar",
        containedInPlace: { "@type": "TouristDestination", name: "Zanzibar", containedInPlace: { "@type": "Country", name: "Tanzania" } },
        description: "Stone Town is Zanzibar's historic old city, with carved doors, markets, heritage sites, local food and a living Swahili community.",
        touristType: ["History and culture", "Food", "Architecture"],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Stone Town walking route landmarks",
        itemListElement: attractions.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@type": "TouristAttraction", name: item.name, description: item.description },
        })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Stone Town Zanzibar Guide",
        url: `${siteConfig.url}${path}`,
        breadcrumb: { "@type": "BreadcrumbList", itemListElement: breadcrumbs.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.title, item: `${siteConfig.url}${item.href}` })) },
      }} />
    </>
  );
}
