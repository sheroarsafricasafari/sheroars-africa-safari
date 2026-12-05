import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import ComparisonTable from "@/components/inner/ComparisonTable";
import Callout from "@/components/inner/Callout";
import ItineraryTimeline from "@/components/inner/ItineraryTimeline";
import RelatedLinks from "@/components/inner/RelatedLinks";
import SmartImage from "@/components/ui/SmartImage";
import { ACTIVITY_FROM_PRICES, STAY_RATES_FROM, ZANZIBAR_CLIMATE, ZANZIBAR_FAQS, ZANZIBAR_PACKAGES } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { LazyCoastMatcher, LazyPriceMatrix } from "./InteractivePanels";
import TideScroll from "./TideScroll";
import ZanzibarFAQ from "./ZanzibarFAQ";
import { ZanzibarFactStrip, ZanzibarGettingThere, ZanzibarHero, ZanzibarInfoCards, ZanzibarSection, zanzibarWhatsAppHref } from "./ZanzibarPrimitives";

const path = "/zanzibar";
const breadcrumbs = [{ title: "Home", href: "/" }, { title: "Zanzibar", href: path }];
// TODO(CONFIRM): verify UNESCO listing details before launch.
// TODO(CONFIRM): review coast-comparison wording and local transfer estimates for the selected property and travel date.
const facts = [
  { title: "Indian Ocean island", text: "Zanzibar is a short flight or ferry journey from mainland Tanzania." },
  { title: "Warm sea all year", text: "You can swim in every month, while rain changes the feel and conditions of the day." },
  { title: "Two main beach coasts", text: "The north-west is known for sunsets and more consistent swimming, while the south-east has tidal flats, wind and village life." },
  { title: "Stone Town heritage", text: "Its living old city of coral-stone houses is recognised as a UNESCO World Heritage Site." },
  { title: "Walk, sail and snorkel", text: "Many island excursions take half a day and can be adapted to your pace and interests." },
];

const experiences = [
  { title: "Stone Town walking tour", description: "A local guide helps you read the carved doors, lanes and trading history. It suits first-time visitors and anyone who wants context beyond the waterfront.", note: `From US$${ACTIVITY_FROM_PRICES.stoneTownWalkingTour} per person`, href: "/zanzibar/stone-town" },
  { title: "Spice farm visit", description: "Walk shaded plots, smell fresh leaves and spices, and learn how familiar flavours grow. It suits curious cooks and families who enjoy a hands-on visit.", note: `From US$${ACTIVITY_FROM_PRICES.spiceFarm} per person`, href: "/zanzibar/activities/spice-tour" },
  { title: "Prison Island and tortoises", description: "A short boat ride brings you to Changuu Island, where visitors can see giant Aldabra tortoises in a sanctuary. It is an easy half-day option, subject to boat and site access.", note: `From US$${ACTIVITY_FROM_PRICES.prisonIsland} per person`, href: "/zanzibar/activities/prison-island" },
  { title: "Sunset dhow cruise", description: "Sail on a traditional dhow, a wooden vessel with a triangular sail, as the light changes over the water. It suits couples, families and anyone who wants an unhurried evening.", note: `From US$${ACTIVITY_FROM_PRICES.sunsetDhow} per person`, href: "/zanzibar/activities/sunset-dhow-cruise" },
  { title: "Mnemba snorkelling by boat", description: "A boat trip visits reef areas around Mnemba when weather and sea conditions allow. It suits confident swimmers and snorkellers; ask about flotation support if needed. Matemwe and Nungwi are possible departure areas.", note: `From US$${ACTIVITY_FROM_PRICES.snorkelDay} per person`, href: "/zanzibar/activities/snorkeling-mnemba-atoll" },
  { title: "Safari Blue in Menai Bay", description: "A full-day boat outing can include reef snorkelling, a sandbank stop and time in a lagoon, depending on conditions and the operator. Check the route, lunch, conservation fees, transfers and return time before booking.", note: `From US$${ACTIVITY_FROM_PRICES.safariBlue} per person, modelled estimate`, href: "/zanzibar/activities/safari-blue" },
  { title: "Jozani Forest", description: "Walk with a ranger through forest and mangroves, with a chance to see Zanzibar red colobus monkeys from a respectful distance. It suits nature lovers and is a useful stop between Stone Town and the east coast.", note: `From US$${ACTIVITY_FROM_PRICES.jozaniForest} per person`, href: "/zanzibar/activities/jozani-forest" },
  { title: "Seaweed farm and village visit", description: "A local guide explains how seaweed is grown on the tidal flats and dried for processing. Visitors meet farmers respectfully, ask before taking photographs and can buy local products directly.", href: "/zanzibar/paje-and-jambiani#seaweed" },
  { title: "Swahili cooking class", description: "Visit a market, prepare a meal with a local cook and sit down to eat together. It suits travellers who want to understand ingredients as well as taste the finished dishes.", note: `From US$${ACTIVITY_FROM_PRICES.cookingClass} per person`, href: "/zanzibar/activities" },
  { title: "Kitesurfing or diving", description: "Lessons and dives are arranged through relevant local schools or certified operators, with availability and conditions checked for your dates. Beginners can ask about an introductory lesson or try-dive; prices depend on the provider.", note: "Ask us for current options", href: "/zanzibar/paje-and-jambiani#kitesurf" },
];

const monthTone = (rain: string) => rain === "dry" ? "border-[var(--zn-saffron)] bg-[var(--zn-saffron)]/15" : rain === "long rains" ? "border-[var(--zn-lagoon-deep)] bg-[var(--zn-lagoon)]/15" : "border-[var(--zn-clove)]/30 bg-[var(--zn-sand-deep)]";

export default function ZanzibarHub() {
  const packageItems = ZANZIBAR_PACKAGES.map((item) => ({
    "@type": "TouristTrip",
    name: item.title,
    description: item.summary,
    itinerary: item.itinerary.map((day) => `${day.title}: ${day.description}`).join(" "),
    url: `${siteConfig.url}${path}#${item.slug}`,
  }));
  const faqLinks = ZANZIBAR_FAQS.hub;
  return (
    <>
      <TideScroll />
      <ZanzibarHero
        title="Zanzibar: where the safari ends and the sea begins"
        subtitle="Zanzibar is an Indian Ocean archipelago off Tanzania, shaped by centuries of trade and known for warm water, a historic stone city, spice farms and Swahili culture. We plan the island as carefully as a safari, with local knowledge and clear details before you travel."
        image="/images/home/zanzibar.jpg"
        imageAlt="Warm turquoise water and pale sand on Zanzibar"
        breadcrumbs={breadcrumbs}
        chips={["Spice and history", "Sunsets and snorkelling", "Tides and kites", "Best after a safari"]}
        secondaryLabel="See the three coasts"
        secondaryHref="#coasts"
      />

      <ZanzibarSection id="facts" eyebrow="A FIRST LOOK" title="An island with more than one pace" className="-mt-2">
        <ZanzibarFactStrip facts={facts} />
      </ZanzibarSection>

      <ZanzibarSection id="meet-the-island" eyebrow="MEET THE ISLAND" title="A trading crossroads, and a home" intro="The Zanzibar Archipelago has two main islands, Unguja, usually called Zanzibar, and Pemba. This guide focuses on Unguja, where Stone Town, the north-west beaches and the south-east coast each offer a different way to experience the island." tone="foam">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-5 leading-8 text-[var(--zn-ocean)]">
            <p>The island sits along old Indian Ocean trade routes. For centuries, monsoon winds carried African, Arab, Persian and Indian traders between ports. Cloves and other spices made Zanzibar important to regional trade, while the same history includes the painful East African slave trade. Stone Town&apos;s memorials and museums tell parts of that story, and a thoughtful visit gives it space rather than treating it as a backdrop.</p>
            <p>Swahili describes a coastal culture and language shaped by African roots and centuries of exchange. Kiswahili is widely spoken, and daily life reflects African, Arab, Indian and European influences in food, architecture, craft and music such as taarab. Zanzibar is mostly Muslim, so modest dress in towns and villages is a considerate way to meet people where they are.</p>
            <p>Today, tourism sits alongside fishing, farming, spice growing and seaweed cultivation. A walk through Stone Town is not a visit to a museum alone: people live, work, pray, shop and cook in its narrow lanes. On the coast, tides shape when boats can move and when farmers tend seaweed lines, making the sea part of everyday work as well as a place to rest.</p>
            <p>For visitors, the best plan leaves room for both structure and pause. A local guide can make the history legible, while a few unscheduled hours let you follow the shade, watch the tide or sit over a meal. We can combine those days with a safari or a Kilimanjaro climb, then confirm the transport, hotel style and activities in one written plan.</p>
            <blockquote className="border-l-4 border-[var(--zn-coral)] pl-5 font-heading text-2xl italic leading-9">“The island is not one beach. It is a city, a working coast and a place shaped by the tide.”</blockquote>
          </div>
          <figure className="relative min-h-[360px] overflow-hidden rounded-[48%_48%_1.5rem_1.5rem] bg-[var(--zn-lagoon)]">
            {/* IMAGE BRIEF: An everyday Stone Town lane with carved doors, coral-stone walls and residents at a respectful distance. */}
            <SmartImage src="/images/home/zanzibar.jpg" alt="Traditional dhows sailing beside Zanzibar's turquoise coast at sunset" sizes="(max-width: 1024px) 100vw, 40vw" fill className="object-cover" fallbackClassName="bg-gradient-to-br from-[var(--zn-clove)] via-[var(--zn-sand-deep)] to-[var(--zn-midnight)]" />
            <figcaption className="absolute inset-x-4 bottom-4 rounded-xl bg-[var(--zn-midnight)]/85 p-3 text-sm text-white">Unguja is the main island described throughout this guide.</figcaption>
          </figure>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="coasts" eyebrow="CHOOSE YOUR COAST" title="Three places, three different rhythms" intro="Most first-time stays mix Stone Town with one beach area. Choose based on how you want the water, evenings and daily pace to feel." tone="sand">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: "Stone Town", href: "/zanzibar/stone-town", colors: "var(--zn-midnight),var(--zn-clove)", description: "For history, food and stories. Walk the lanes, learn about carved doors, taste spices and watch the harbour at sunset.", note: "Best for 1 to 3 nights, in any season." },
            { title: "Nungwi and Kendwa", href: "/zanzibar/nungwi-and-kendwa", colors: "var(--zn-coral),var(--zn-midnight)", description: "For west-facing sunsets and water that generally stays swimmable at different tide levels, with boat trips and livelier evenings.", note: "Best for easy swimming, snorkelling and sunset sailing." },
            { title: "Paje and Jambiani", href: "/zanzibar/paje-and-jambiani", colors: "var(--zn-lagoon),var(--zn-sand-deep)", description: "For wind, wide tidal flats, kitesurfing and village life. The sea retreats at low tide and returns to the shore later.", note: "Best for kites, nature and quieter evenings." },
          ].map((coast) => <Link key={coast.href} href={coast.href} className="min-h-72 overflow-hidden rounded-3xl bg-gradient-to-br p-7 text-white shadow-xl transition duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zn-coral)] motion-reduce:transition-none motion-reduce:hover:translate-y-0" style={{ backgroundImage: `linear-gradient(145deg, rgb(6 30 51 / 68%), rgb(6 30 51 / 68%)), linear-gradient(135deg, ${coast.colors})` }}>
            <span className="inline-flex rounded-full border border-white/40 bg-black/20 px-3 py-1 text-xs font-bold uppercase tracking-widest">{coast.title}</span>
            <p className="mt-8 text-lg leading-7 text-white">{coast.description}</p>
            <p className="mt-4 text-sm font-bold text-white">{coast.note}</p>
            <span className="mt-5 inline-block font-semibold underline underline-offset-4">Explore this area</span>
          </Link>)}
        </div>
        <p className="mt-5 rounded-2xl bg-white p-5 text-sm leading-6">Prefer a quieter north-east base? Compare <Link className="font-semibold text-[var(--zn-lagoon-deep)] underline" href="/zanzibar/matemwe-and-kigomani">Matemwe and Kigomani</Link>, where the shoreline follows the tide and boat trips toward Mnemba may be arranged.</p>
        <h3 className="mb-4 mt-12 text-2xl">Which coast suits you?</h3>
        <ComparisonTable
          caption="Comparison of Stone Town, Zanzibar north-west coast and Zanzibar south-east coast"
          columns={["Stone Town", "Nungwi and Kendwa", "Paje and Jambiani"]}
          rows={[
            { label: "Best for", values: ["History, architecture and food.", "West-facing sunsets and easier swimming across tide changes.", "Tidal walks, wind sports and village life."] },
            { label: "Swimming at low tide", values: ["Not a beach base.", "Usually remains more swimmable than the east.", "The water can retreat far across the reef flat."] },
            { label: "Water and beach feel", values: ["Harbourfront and urban lanes.", "Sandy beaches with a more resort-oriented feel.", "Wide flats, lagoons and shifting waterline."] },
            { label: "Evenings", values: ["Food stalls, cafes and rooftop views.", "More dining and social options.", "Generally quieter, with cafes and some nightlife."] },
            { label: "Activities", values: ["Guided walks, markets and spice visits.", "Snorkelling, dhow sailing and beach time.", "Kitesurfing, forest visits and village walks."] },
            { label: "Crowds", values: ["Busy lanes around central sights.", "Often busier and more resort-like.", "Quieter outside popular kite periods."] },
            { label: "Rain months", values: ["Indoor cafes and historic streets remain options.", "Some hotels or boat trips may change plans.", "Rain and wind can affect water activities."] },
            { label: "Getting there", values: ["Near the airport and ferry terminal.", "Usually around 1 to 1.5 hours by road.", "Usually around an hour by road."] },
          ]}
          className="rounded-3xl"
        />
        <Callout className="mt-5" variant="note">These coast comparisons are practical guides, not guarantees.</Callout>
      </ZanzibarSection>

      <ZanzibarSection id="when-to-go" eyebrow="WHEN TO GO" title="Warm water through the year, changing seasons" intro="The sea stays warm throughout the year. Rainfall, wind, hotel availability and boat conditions shape how each month feels." tone="foam">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {ZANZIBAR_CLIMATE.map((month) => <details key={month.month} className={`rounded-2xl border p-3 text-sm ${monthTone(month.rain)}`}>
            <summary className="min-h-11 cursor-pointer font-bold text-[var(--zn-ocean)]">{month.month}</summary>
            <p className="mt-2 leading-5 text-[var(--zn-ocean)]">{month.note} Air is generally {month.air}; rainfall: {month.rain}; sea conditions: {month.sea}.</p>
          </details>)}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-5"><h3 className="text-xl">December to February</h3><p className="mt-2 text-sm leading-6">These months are hot, humid and often sunny, with warm water and higher visitor demand. Christmas and New Year accommodation can book early.</p></article>
          <article className="rounded-3xl bg-white p-5"><h3 className="text-xl">March to May</h3><p className="mt-2 text-sm leading-6">Masika means the long rains, with heavier showers commonly in April and May. The island is greener and quieter, rates can be lower, and some smaller hotels may close.</p></article>
          <article className="rounded-3xl bg-white p-5"><h3 className="text-xl">June to October</h3><p className="mt-2 text-sm leading-6">This is generally the drier and more comfortable season, with cooler evenings and steady breezes. July and August are popular months, while the wind can suit east-coast kite sports.</p></article>
          <article className="rounded-3xl bg-white p-5"><h3 className="text-xl">November</h3><p className="mt-2 text-sm leading-6">The short rains often arrive as brief showers, leaving the island green and warm. It can be a good-value month, but check specific hotel opening dates.</p></article>
        </div>
        <Callout className="mt-5" variant="tip">Rain on Zanzibar often arrives as a short, heavy burst rather than a grey week. Many rainy-season days still have time for the beach, although excursions and hotel openings depend on conditions.</Callout>
        <p className="mt-5 rounded-2xl bg-[var(--zn-sand-deep)] p-5 leading-7">After a Kilimanjaro summit, many travellers choose four to seven nights to rest and enjoy the coast. See the <Link className="font-bold text-[var(--zn-lagoon-deep)] underline" href="/kilimanjaro/climb-and-zanzibar">Kilimanjaro and Zanzibar combinations</Link> for coordinated options.</p>
      </ZanzibarSection>

      <ZanzibarSection id="things-to-do" eyebrow="WHAT TO DO" title="Choose a few experiences, then leave room to breathe" intro="Activity rates are indicative starting prices for mid-range operators. Actual fees, inclusions, group size and weather availability vary, and we confirm options in your quote." tone="sand">
        <ZanzibarInfoCards items={experiences} />
      </ZanzibarSection>

      <ZanzibarSection id="packages" eyebrow="LAND PACKAGES" title="Five ways to experience Zanzibar" intro="Choose from a five-day beach break to a ten-day island tour. Compare every itinerary, season, traveller group and accommodation tier on the package guide." tone="foam">
        <div className="grid gap-4 md:grid-cols-2">
          <p className="rounded-2xl bg-white p-5 text-sm leading-6">A private vehicle means the transfers and excursion transport are for your group, with a driver who knows the island. Activities listed for each package are guided locally, and your plan includes a pre-trip conversation and an island WhatsApp contact.</p>
          <p className="rounded-2xl bg-white p-5 text-sm leading-6">Flights or ferry tickets are excluded because fares change. Visas, mandatory visitor insurance, your own travel insurance, unlisted meals, drinks, tips and optional activities such as diving, kitesurf lessons or a spa visit are also excluded.</p>
        </div>
        <Link href="/zanzibar/packages" className="mt-5 inline-flex min-h-12 items-center rounded-full bg-[var(--zn-coral)] px-6 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-ocean)]">Compare all five Zanzibar packages</Link>
        <div className="mt-6"><LazyPriceMatrix /></div>
        <Callout className="mt-5" variant="note" title="How we price">We add accommodation nights, a share of the private vehicle and the listed activities, then add a service margin. The per-person estimate can fall with four travellers because the vehicle cost is shared. A solo guest may pay about 1.7 times the sharing rate because a room costs nearly the same for one person as for two. Luxury means higher-end boutique or beachfront stays and more refined excursions; low season is quieter and may be cheaper.</Callout>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {ZANZIBAR_PACKAGES.map((item) => <details id={item.slug} key={item.slug} className="scroll-mt-24 rounded-3xl border border-[var(--zn-lagoon-deep)]/20 bg-white p-5">
            <summary className="cursor-pointer text-xl font-bold">{item.title}: {item.days} days</summary>
            <p className="mt-3 text-sm leading-6">{item.bestFor} Coast focus: {item.coastFocus}.</p>
            <h4 className="mt-4 font-bold">What&apos;s included</h4>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">
              <li>Bed and breakfast accommodation gives you breakfast each morning and leaves other meals open for local restaurants.</li>
              <li>A private vehicle covers the listed airport pickup, island transfers and excursion driving for your group.</li>
              <li>Each listed activity is arranged with a local guide, subject to conditions and availability.</li>
              <li>A team member checks your plan before travel, and you receive a WhatsApp contact on the island.</li>
            </ul>
            <h4 className="mt-4 font-bold">Itinerary</h4>
            <ItineraryTimeline days={item.itinerary.map((day) => ({ day: day.day, title: day.title, description: day.description, overnight: day.overnight, meals: ["Breakfast"], accommodation: "Chosen tier, confirmed in writing" }))} />
            <p className="mt-4 text-xs leading-5 text-[var(--zn-ocean)]/80">Flights, ferry, Tanzania e-visa, mandatory visitor insurance, personal travel insurance, meals not listed, drinks, tips and optional activities are excluded because their fees, needs or availability depend on your plans. Your written quote confirms the details.</p>
          </details>)}
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="stays" eyebrow="WHERE TO STAY" title="Choose the kind of place, not a hotel name" intro="We suggest accommodation by location, service style and your budget, then confirm the actual property and room in your quote." tone="sand">
        <ZanzibarInfoCards items={[
          { title: "Guesthouse or small hotel", description: "A simple, friendly stay is often family-run and may put you close to the beach or village. It suits travellers who value a personal welcome and spend much of the day out exploring.", note: `From US$${STAY_RATES_FROM.beach.midRange.low} per person sharing per night in the low season.` },
          { title: "Mid-range hotel", description: "Many properties in this tier include a pool, restaurant, air conditioning and beach access. Stone Town properties may be in historic buildings, while beach hotels range from garden settings to the sand.", note: `From US$${STAY_RATES_FROM.beach.midRange.high} per person sharing per night in the high season.` },
          { title: "Luxury stay", description: "The tier may include a private-pool villa, sea-view suite, spa or more refined dining, depending on the property. Ask us to confirm the exact room and services rather than relying on a generic tier label.", note: `From US$${STAY_RATES_FROM.beach.luxury.low} per person sharing per night in the low season.` },
        ]} />
        <p className="mt-5 rounded-2xl bg-[var(--zn-sand-deep)] p-5 text-sm leading-6">Stone Town rates differ from beach stays. A room inside a restored historic house, often arranged around a courtyard with a rooftop terrace, is part of the old-city experience; some have steep stairs and no lift.</p>
        <Link href="/zanzibar/where-to-stay" className="mt-5 inline-flex min-h-12 items-center rounded-full border border-[var(--zn-lagoon-deep)]/35 bg-white px-6 font-bold text-[var(--zn-lagoon-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-coral)]">Compare Zanzibar areas and stay styles</Link>
      </ZanzibarSection>

      <ZanzibarSection id="combine" eyebrow="MAKE IT A LONGER JOURNEY" title="Finish your safari or climb by the sea" intro="Ending on the coast gives you time to recover after early safari starts or a demanding summit. We can coordinate the island stay and onward connection in one itinerary." tone="foam">
        <ZanzibarInfoCards items={[
          { title: "Safari then beach", description: "Safari days often begin early and involve long, dusty drives, so a beach finish gives you a slower few days. Compare sample routes, flight notes and a practical island finish.", href: "/zanzibar/safari-and-beach" },
          { title: "Kilimanjaro then beach", description: "After the climb, a flight from the Arusha or Kilimanjaro area can connect you with Zanzibar, subject to schedules and luggage rules. Dar es Salaam also has flights and ferry links, so there is no need to retrace a long road route.", href: "/kilimanjaro/climb-and-zanzibar" },
          { title: "A quieter honeymoon", description: "Balance time in Stone Town with a coast that suits your swimming, privacy and preferred pace. Compare a sample plan and practical details before choosing a stay.", href: "/zanzibar/honeymoon" },
        ]} />
      </ZanzibarSection>

      <ZanzibarSection id="getting-there" eyebrow="GETTING THERE AND AROUND" title="A few simple connections, planned ahead" tone="sand">
        <ZanzibarGettingThere />
        {/* TODO(CONFIRM): check current regional and international flight routes, ferry operators, timings and visa fees before publication. */}
        <p className="mt-5 rounded-2xl border border-[var(--zn-lagoon-deep)]/20 bg-white p-5 text-sm leading-6">Flight routes, ferry operators and visa fees change. Check current availability before booking. For Tanzania visa details, see the <Link href="/travel-guide/visas-and-entry" className="font-semibold text-[var(--zn-lagoon-deep)] underline">entry guide</Link> and the official immigration source.</p>
      </ZanzibarSection>

      <ZanzibarSection id="practical" eyebrow="PRACTICAL NEED-TO-KNOWS" title="A little context makes the island easier" intro="These notes help you arrive ready to move comfortably through towns, beaches and villages. Local guidance can change with weather, season and current rules." tone="foam">
        {/* TODO(CONFIRM): check current local dress and Ramadan guidance, cash and card availability, and electrical standards. */}
        <ZanzibarInfoCards items={[
          { title: "Dress and respect", description: "Zanzibar is mostly Muslim, so cover shoulders and knees in Stone Town and villages; swimwear is fine at the beach and hotel pool. During Ramadan, be discreet about eating and drinking in public during daylight, and plan restaurant stops around local opening hours." },
          { title: "Money", description: "The Tanzanian shilling is the local currency, while US dollars are accepted at many hotels and for tours. Cards and ATMs are more common in town than smaller villages, so carry modest amounts of small cash for markets and tips." },
          { title: "Health", description: "Ask a travel clinic about vaccinations and malaria prevention for your own health history. Bring sun protection, insect repellent and reef-conscious sunscreen, and use bottled or filtered drinking water." },
          { title: "Personal safety", description: "Use ordinary city awareness in Stone Town and avoid deserted beaches at night with valuables. If vendors approach, a calm hapana asante means no thank you; arrange tours through a trusted operator or your accommodation." },
          { title: "Sea and tides", description: "Tides change the swim and walk options, especially on the east coast, where low water can expose sea urchins and sharp coral. Wear reef shoes on the flats and follow local swimming advice." },
          { title: "Connectivity", description: "Mobile data is available and hotel Wi-Fi quality varies. If you need a local SIM, buy it through an authorised seller and check the current registration requirements." },
          { title: "Tipping", description: <>A tip is appreciated but should reflect the service and your choice. For mountain-crew tipping, use the per-person-per-day guidance in our <Link className="font-semibold underline" href="/kilimanjaro/guide/tipping-guide">Kilimanjaro tipping guide</Link>.</> },
          { title: "Power plugs", description: "Type D and G sockets and 230V are commonly listed for Tanzania, but confirm your device compatibility before travel." },
        ]} />
      </ZanzibarSection>

      <ZanzibarSection id="responsible" eyebrow="RESPONSIBLE ZANZIBAR" title="Travel gently around people and reefs" tone="midnight">
        <div className="grid gap-4 md:grid-cols-2">
          <p className="rounded-2xl border border-white/15 bg-white/5 p-5 text-sm leading-7 text-white/90">Choose reef-conscious sunscreen, do not stand on coral or feed wildlife, and keep a respectful distance from sea life. Ask before photographing people, pay local guides fairly, and consider buying directly from local women&apos;s cooperatives when you can.</p>
          <p className="rounded-2xl border border-white/15 bg-white/5 p-5 text-sm leading-7 text-white/90">Avoid products made from coral, ivory, shells or turtle shell, and carry a refillable bottle where practical. We favour small local operators where the arrangements suit your trip; we make no certification claim on their behalf.</p>
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="coast-matcher" eyebrow="A QUICK WAY TO CHOOSE" title="Which coast feels like you?" tone="sand">
        <LazyCoastMatcher />
      </ZanzibarSection>

      <ZanzibarSection id="faqs" eyebrow="YOUR QUESTIONS" title="Zanzibar, clearly explained" tone="foam">
        <ZanzibarFAQ items={faqLinks} breadcrumbs={breadcrumbs} />
      </ZanzibarSection>

      <section className="relative overflow-hidden bg-[image:var(--zn-sunset)] px-5 py-20 text-center text-white sm:px-8" style={{ backgroundImage: "var(--zn-sunset)" }}>
        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">YOUR ISLAND, YOUR PACE</p>
          <h2 className="mt-4 text-4xl text-white sm:text-5xl">Tell us your dates and we will design the island around you</h2>
          <p className="mt-4 text-lg leading-7 text-white/90">Share your travel month, preferred coast and whether you are joining a safari or climb. Our team will check practical details and prepare a personal itinerary.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/plan-your-safari?destination=zanzibar" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-[var(--zn-midnight)]">Plan my Zanzibar trip</Link>
            <Link href={zanzibarWhatsAppHref("Hello She Roars Africa Safari, I would like help planning a Zanzibar trip.")} className="inline-flex min-h-12 items-center rounded-full border border-white px-6 font-bold text-white">WhatsApp us</Link>
          </div>
        </div>
      </section>

      <RelatedLinks title="Keep exploring Zanzibar" items={[
        { title: "Stone Town", description: "Explore the old city, its doors, food and history.", href: "/zanzibar/stone-town" },
        { title: "Nungwi and Kendwa", description: "Compare north-west beaches, sunsets and swimming.", href: "/zanzibar/nungwi-and-kendwa" },
        { title: "Paje and Jambiani", description: "Learn about tidal flats, wind sports and village life.", href: "/zanzibar/paje-and-jambiani" },
        { title: "Matemwe and Kigomani", description: "Plan a slower stay on the north-east coast.", href: "/zanzibar/matemwe-and-kigomani" },
        { title: "Zanzibar activities", description: "Compare island experiences and plan a day.", href: "/zanzibar/activities" },
        { title: "Safari and beach", description: "Plan a coast finish after the northern parks.", href: "/zanzibar/safari-and-beach" },
      ]} className="bg-[var(--zn-sand)]" />

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        name: "Zanzibar",
        containedInPlace: { "@type": "Country", name: "Tanzania" },
        touristType: ["Beach holidays", "Honeymoon", "History and culture"],
        description: "Zanzibar brings together Stone Town, north and east coast beaches, spice farms and Swahili culture.",
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Zanzibar land packages",
        itemListElement: packageItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, item })),
      }} />
    </>
  );
}
