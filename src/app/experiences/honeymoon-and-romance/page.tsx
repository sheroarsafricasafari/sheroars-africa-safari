import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import PackagePriceCalculator from "@/components/tarangire/packages/PackagePriceCalculator";
import { ExperiencePackageCards, ExperienceSection, ReviewedLine } from "@/components/experiences/ExperienceComponents";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import { experienceFaqs } from "@/data/faqs";
import { EXPERIENCES_LAST_REVIEWED, getExperienceFromPrice, getExperiencePackageCard } from "@/data/experiences";
import { getPackagePrice, getTarangirePackageBySlug, tarangirePackages } from "@/data/tarangire-packages";
import { lakeManyaraPackages } from "@/data/lake-manyara-packages";
import { ZANZIBAR_PACKAGES } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

const HoneymoonBuilder = dynamic(() => import("@/components/experiences/HoneymoonBuilder"), {
  loading: () => <div className="min-h-72 rounded-3xl bg-white/70" aria-busy="true" aria-label="Loading bush and beach planner" />,
});

const SEO_KEYWORDS = [
  "Tanzania honeymoon safari",
  "honeymoon safari Serengeti",
  "romantic safari Tanzania",
  "bush and beach honeymoon",
  "safari honeymoon packages",
  "Tanzania honeymoon cost",
  "hot air balloon honeymoon",
] as const;

const path = "/experiences/honeymoon-and-romance";
const description = "Plan a Tanzania honeymoon safari: romantic Serengeti stays, private sundowners, when to go, how many nights, bush-and-beach with Zanzibar, packages and prices.";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Experiences", href: "/experiences" },
  { title: "Honeymoon and romance", href: path },
];
const featuredSlugs = [
  "4-day-serengeti-romance-balloon-fly-in",
  "lake-manyara-overnight-escape",
  "zanzibar-honeymoon-escape",
  "manyara-and-ngorongoro-2-day-safari",
] as const;

export const metadata: Metadata = buildMetadata({
  title: "Tanzania Honeymoon Safari: Romantic Packages, Bush and Beach",
  description,
  path,
  image: "/images/Experiences/honeymoon.jpg",
  keywords: [...SEO_KEYWORDS],
});

function safariBuilderChoices() {
  return ["lake-manyara-overnight-escape", "tarangire-manyara-ngorongoro-circuit"].flatMap((slug) => {
    const item = tarangirePackages.find((entry) => entry.slug === slug)
      ?? lakeManyaraPackages.find((entry) => entry.slug === slug);
    if (!item) return [];
    return [{
      slug,
      title: item.name,
      prices: {
        comfort: {
          low: getPackagePrice(item, "comfort", "low", 2),
          high: getPackagePrice(item, "comfort", "high", 2),
          peak: getPackagePrice(item, "comfort", "peak", 2),
        },
        luxury: {
          low: getPackagePrice(item, "luxury", "low", 2),
          high: getPackagePrice(item, "luxury", "high", 2),
          peak: getPackagePrice(item, "luxury", "peak", 2),
        },
      },
    }];
  });
}

function zanzibarBuilderChoices() {
  return ["zanzibar-honeymoon-escape", "zanzibar-beach-break"].flatMap((slug) => {
    const item = ZANZIBAR_PACKAGES.find((entry) => entry.slug === slug);
    if (!item) return [];
    return [{
      slug,
      title: item.title,
      prices: {
        midRange: { low: item.prices.midRange.low[2], high: item.prices.midRange.high[2] },
        luxury: { low: item.prices.luxury.low[2], high: item.prices.luxury.high[2] },
      },
    }];
  });
}

function packageJsonLd() {
  return featuredSlugs.flatMap((slug, index) => {
    const item = getExperiencePackageCard(slug);
    if (!item) return [];
    const from = getExperienceFromPrice(slug);
    return [{
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "TouristTrip",
        name: item.title,
        description: item.summary,
        itinerary: `${item.days}-day starting itinerary`,
        ...(from === null ? {} : { offers: { "@type": "Offer", priceCurrency: "USD", price: from, description: `From US$${from.toLocaleString("en-US")} per person sharing` } }),
      },
    }];
  });
}

const serengetiPackage = getExperiencePackageCard("4-day-serengeti-romance-balloon-fly-in");

export default function HoneymoonAndRomancePage() {
  const calculatorPackage = getTarangirePackageBySlug("tarangire-manyara-ngorongoro-circuit");
  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildFaqJsonLd(experienceFaqs.honeymoonSafari)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Tanzania honeymoon safari packages", itemListElement: packageJsonLd() }} />

      <section className="relative isolate flex min-h-[60svh] items-end overflow-hidden bg-[#2b1d2b] text-white">
        {/* IMAGE BRIEF: Dusk horizon, two small figures seen from behind and warm lantern light, no identifiable faces. */}
        <SmartImage src="/images/Experiences/honeymoon.jpg" alt="Soft evening light over a Tanzania safari landscape" sizes="100vw" fill priority className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#281d2a]/95 via-[#5f3d48]/45 to-[#5f3d48]/10" />
        <Container className="relative w-full pb-14 pt-32 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <p className="mt-8 text-eyebrow text-amber-200">DUSK, CANDLELIGHT AND OPEN SKY</p>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl leading-tight text-white sm:text-6xl">A Tanzania honeymoon safari: wild days, quiet evenings, a table for two</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">A safari honeymoon can blend dawn game drives, slow afternoons and quiet evenings, with a Zanzibar beach stay if you wish. We explain the practical choices, honest trade-offs and package estimates before you plan the details.</p>
          <div className="mt-7 flex flex-wrap gap-2">{["Private vehicle options", "Sundowners by arrangement", "Easy to add Zanzibar", "Tailor-made pace"].map((item) => <span key={item} className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-sm">{item}</span>)}</div>
        </Container>
      </section>

      <ExperienceSection title="At a glance" eyebrow="START WITH YOUR DATES" tone="sand">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Best months", "June to October is a popular dry period; January to March can suit southern Serengeti calving-season plans."],
            ["Ideal length", "Consider five to seven safari nights, then four to six nights on the island if time allows."],
            ["Parks", "Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara offer different routes and travel days."],
            ["From price", `${getExperienceFromPrice("tarangire-manyara-ngorongoro-circuit") === null ? "Ask for current rates" : `From US$${getExperienceFromPrice("tarangire-manyara-ngorongoro-circuit")?.toLocaleString("en-US")} per person sharing`}.`],
            ["Plan ahead", "Check camp availability early for popular months and a specific room. We do not promise a fixed booking lead time."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h2 className="font-semibold text-earth">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection title="What makes a safari honeymoon different?" eyebrow="A TRIP BUILT AROUND TWO PEOPLE">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 leading-7 text-muted">
            <p>A Tanzania honeymoon safari is not only a route through parks. It is a chance to decide how you want to share the days: how early to start, how long to stay out, how much time to leave open and what kind of evening feels restful. Starting with those preferences makes it easier to choose a route than choosing a lodge name first.</p>
            <p>A private vehicle can give a couple more flexibility than a fixed group departure. You can ask your guide to pause at a viewpoint, take time over a landscape or return to camp earlier. The park&apos;s rules, road conditions and the day&apos;s wildlife activity still shape what is possible, and a private vehicle cannot guarantee a sighting.</p>
            <p>Accommodation can add a sense of place, but privacy is not implied by words such as tented camp or lodge. Before choosing, ask about the exact room category, location, neighbouring spaces, meal arrangements and any private outdoor area. Ask whether a plunge pool, view or special dinner is available for your dates, and make sure any extra is listed in the written quote.</p>
            <p>The rhythm is different from a city break. Morning drives can begin before sunrise, and dusty tracks can make the afternoon tiring. A midday rest, a quiet first evening and a recovery day after a long transfer can matter more than filling every hour with an activity.</p>
            <p>For couples who like slower travel, the contrast can be the point: watch the landscape change from the vehicle, return to camp when the day allows, and spend the evening without a timetable. A special moment such as a sundowner, bush meal or balloon flight needs separate confirmation unless the chosen package lists it as included.</p>
            <p>Consider the full trip, not only the safari. A flight or road transfer to Zanzibar adds logistics and cost. Leave enough time between connections, check baggage limits with the airline and keep the island plans separate from the safari price until both are confirmed.</p>
            <p>Finally, leave room for reality. Wildlife is free-moving, weather changes, and a popular park may be busy. A thoughtful itinerary can improve comfort and give you time in the right habitat, but cannot make nature follow a schedule.</p>
          </div>
          <aside className="rounded-3xl bg-[#302331] p-6 text-white sm:p-8">
            <p className="text-eyebrow text-amber-200">AN HONEST NOTE</p>
            <h3 className="mt-2 font-heading text-2xl">The romance and the early alarm can both be true</h3>
            <p className="mt-4 leading-7 text-white/85">Dawn departures, dust and long road transfers are part of some safari routes. Choose a pace with room to rest, and ask about a quiet afternoon or a camp with facilities that suit you.</p>
          </aside>
        </div>
      </ExperienceSection>

      <ExperienceSection id="length" title="How many nights do you need for a honeymoon safari?" eyebrow="CHOOSE A PACE, THEN CHECK THE ROUTE" tone="sand">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["4 to 5 safari days", "A short introduction can work when time is limited. It usually means fewer regions and more transfer pressure, so choose a compact route and keep the first evening light."],
            ["6 to 7 safari days", "This gives more room to combine the Serengeti with the crater area or another northern-circuit stop. It is a useful planning range, not a guarantee of any specific park or sighting."],
            ["10 to 14 bush and beach days", "A longer trip can make space for the mainland safari and Zanzibar. Allow at least two nights in each area where possible, and leave time for transfers and rest."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-2xl text-earth">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></article>)}
        </div>
        <p className="mt-5 max-w-3xl leading-7 text-muted">The itinerary maths depends on arrival time, transfer mode, park fees, the order of the parks and any domestic flight. Two nights in one place can feel very different from arriving late and leaving early. For island flight connections and baggage planning, use the separate <Link href="/zanzibar/safari-and-beach" className="font-semibold text-terracotta underline">safari and Zanzibar guide</Link>.</p>
      </ExperienceSection>

      <ExperienceSection id="parks" title="Where is best for a honeymoon safari?" eyebrow="FOUR DIFFERENT SETTINGS">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["/safaris/serengeti", "Serengeti", "Open plains and a strong sense of scale make the Serengeti a memorable setting. It can involve long drives, and central areas can be busy during migration periods. Route timing and region choice matter."],
            ["/safaris/ngorongoro", "Ngorongoro Crater", "The crater brings several habitats into one day, but popular routes can be busy. Ask about rim accommodation if a slower early start is important, and confirm the exact stay."],
            ["/safaris/tarangire", "Tarangire", "Baobabs, river country and elephants give the park a distinct feel. It can be a gentle first stop on a northern circuit, but wildlife sightings vary by season and day."],
            ["/safaris/lake-manyara", "Lake Manyara", "Forest, lake edge and a shorter transfer from Arusha can suit a brief escape or first stop. The right package depends on the season and the time you have."],
          ].map(([href, title, text]) => <article key={href} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-2xl text-earth">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p><Link href={href} className="mt-4 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Explore {title}</Link></article>)}
        </div>
        <p className="mt-5 rounded-2xl border border-terracotta/20 bg-white p-5 leading-7 text-muted"><strong className="text-earth">Plan around the busy moments:</strong> central Serengeti can have more vehicles in migration months. Your planner can discuss timing and alternative routes, but cannot control crowds or wildlife movement.</p>
      </ExperienceSection>

      <ExperienceSection id="romantic-moments" title="Which romantic safari experiences can we plan?" eyebrow="ASK WHAT IS INCLUDED">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Private sundowner", "A pause for a drink at the end of a game drive can feel special. Ask where it is allowed, what is served and whether the arrangement costs extra."],
            ["Bush breakfast or dinner", "A meal outdoors depends on the camp, location and permissions. Ask about the menu, setting and price; it is not included unless the package says so."],
            ["Hot-air balloon flight", "A balloon flight usually begins before dawn and is followed by a breakfast stop. Confirm the operator, date, transfers and price. Only a package inclusion makes it part of the quoted amount."],
            ["Couples' spa treatment", "Some accommodation may offer spa services. Ask what is operating, where it takes place and whether appointments can be confirmed."],
            ["Private plunge pool or suite", "These room features vary by property and category. Request the exact room details and view rather than relying on a general description."],
            ["A night under the stars", "Some camps offer low-light settings and open skies. Ask about the actual room, lighting, security and facilities before deciding."],
            ["A cultural visit or walk", "A guided activity may add local context, subject to location and availability. Ask permission before photographing people and follow the host's directions."],
            ["A small surprise", "Tell us what you hope to arrange and when. We can ask the provider, but an extra is only confirmed once the provider agrees."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection id="packages" title="Which honeymoon safari packages can we compare?" eyebrow="REAL PACKAGE RECORDS, CLEAR LIMITS" tone="sand">
        <p className="mb-6 max-w-3xl leading-7 text-muted">The six-day Serengeti honeymoon-style package described for this page is not present in the existing package data. We have not invented one. The four-day Serengeti romance record is a shorter alternative, while the other cards use existing package data.</p>
        <div className="grid gap-6">
          {serengetiPackage ? (
            <article className="grid gap-6 overflow-hidden rounded-3xl bg-[#302331] text-white lg:grid-cols-[0.8fr_1fr]">
              <div className="relative min-h-64">
                {/* IMAGE BRIEF: Sunset over the Serengeti with a quiet vehicle silhouette, no identifiable guests. */}
                <SmartImage src={serengetiPackage.image} alt={`${serengetiPackage.title} setting in the Serengeti`} sizes="(max-width: 1024px) 100vw, 40vw" fill className="object-cover" />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-eyebrow text-amber-200">A shorter Serengeti alternative</p>
                <h3 className="mt-2 font-heading text-3xl">{serengetiPackage.title}</h3>
                <p className="mt-3 leading-7 text-white/85">{serengetiPackage.summary} The existing record is four days, not the requested six-day honeymoon itinerary, and its details and pricing are on request.</p>
                <p className="mt-4 text-sm text-white/80">{serengetiPackage.days} days · price and availability to confirm</p>
                <Link href={serengetiPackage.href} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-amber-200 px-5 font-semibold text-earth">See the Serengeti package record</Link>
              </div>
            </article>
          ) : null}
          <ExperiencePackageCards slugs={featuredSlugs.slice(1)} />
          <article className="rounded-3xl border border-dashed border-earth/25 bg-white p-6">
            <p className="text-eyebrow text-terracotta">Ask us</p>
            <h3 className="mt-2 font-heading text-2xl text-earth">Looking for a six-day Serengeti honeymoon safari?</h3>
            <p className="mt-3 max-w-3xl leading-7 text-muted">We did not find an existing six-day honeymoon-style Serengeti itinerary in the package records. Ask us whether a route can be planned for your dates, with the days and inclusions confirmed before pricing.</p>
            <Link href="/book?interest=Honeymoon%20or%20celebration" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-terracotta px-5 font-semibold text-white">Ask about a tailored honeymoon</Link>
          </article>
        </div>
        <div className="mt-8">
          <h3 className="font-heading text-2xl text-earth">Compare a bush-and-beach plan</h3>
          <p className="mb-5 mt-2 max-w-3xl leading-7 text-muted">Choose one existing safari package and one Zanzibar package. The tool shows their separate per-person estimates and never adds them together or estimates a flight.</p>
          <HoneymoonBuilder safariChoices={safariBuilderChoices()} zanzibarChoices={zanzibarBuilderChoices()} />
        </div>
        {calculatorPackage ? <div className="mt-8"><h3 className="mb-4 font-heading text-2xl text-earth">Compare an existing northern-circuit package by tier, season and group size</h3><PackagePriceCalculator item={calculatorPackage} /></div> : null}
      </ExperienceSection>

      <ExperienceSection id="sample-plans" title="What could a honeymoon itinerary look like?" eyebrow="EXAMPLES, NOT FIXED QUOTES">
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            ["A. Four days in the Serengeti", ["Day 1: arrive in the region and settle in after transfers.", "Day 2: spend time on a game drive, with wildlife viewing depending on conditions.", "Day 3: choose a slower morning or an optional activity if confirmed.", "Day 4: take a final drive and connect onward according to the package."], "The existing romance record is four days. Check the package page for current inclusions and confirm any balloon flight before relying on it."],
            ["B. Ten days, bush and beach", ["Day 1: arrive and rest in Arusha.", "Day 2: travel to Tarangire for a game drive.", "Days 3 to 4: continue into the Serengeti with a route chosen around dates.", "Day 5: visit Ngorongoro Crater if the fees and timing suit.", "Day 6: connect to Zanzibar after confirming the flight.", "Day 7: explore Stone Town.", "Days 8 to 9: rest on a north or north-east coast.", "Day 10: depart from the island."], "This outline is not a confirmed itinerary. The route and flight day depend on arrival times, park access and domestic schedules."],
            ["C. Twelve days, with breathing room", ["Use the ten-day outline as a starting point.", "Add another Serengeti night for a less hurried route.", "Keep an additional beach day open for rest or weather.", "Consider a dawn balloon flight only after availability and cost are confirmed."], "A longer trip gives flexibility, but the safari team must check route feasibility and flight connections for your dates."],
          ].map(([title, steps, note]) => (
            <article key={title as string} className="rounded-2xl border border-earth/10 bg-white p-5">
              <h3 className="font-heading text-xl text-earth">{title as string}</h3>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-muted">{(steps as string[]).map((step) => <li key={step}>{step}</li>)}</ol>
              <p className="mt-4 border-t border-earth/10 pt-4 text-sm leading-6 text-muted">{note as string}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 leading-7 text-muted">For flights between mainland parks and Zanzibar, baggage allowances and connection timing, read the dedicated <Link href="/zanzibar/safari-and-beach" className="font-semibold text-terracotta underline">safari and beach logistics guide</Link>.</p>
      </ExperienceSection>

      <ExperienceSection id="cost" title="How much does a Tanzania honeymoon safari cost?" eyebrow="COMPARE LIKE WITH LIKE" tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4 leading-7 text-muted">
            <p>Package estimates are displayed as from prices per person sharing. They vary with accommodation tier, group size, season and route. The written quote is the current reference for your dates and confirms what is included.</p>
            <p>Comfort options generally mean a practical lodge or tented camp. Luxury options may offer more space or service, but details differ by property. Check the exact accommodation and room rather than assuming a private pool, view or special meal.</p>
            <p>Longer routes, peak travel periods, park and conservation fees, a balloon flight and domestic flights can change the total. A bush-and-beach trip has separate mainland and island costs, plus any connection flights. Do not treat the two package prices as a combined quote until the planner confirms the route.</p>
            <p>Shoulder months can be worth comparing, but prices and operating dates vary. Some camps close or change their services in rainy periods. Ask which accommodation is open for every night before you pay.</p>
          </div>
          <aside className="rounded-3xl bg-white p-6">
            <h3 className="font-heading text-2xl text-earth">Check what is not included</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-6 text-muted"><li>International flights and any unlisted domestic flights</li><li>Visa, mandatory visitor insurance and your own travel insurance</li><li>Tips, drinks, laundry and personal items</li><li>Optional activities not stated in the package</li><li>Room upgrades or special arrangements unless confirmed</li></ul>
          </aside>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {featuredSlugs.map((slug) => {
            const item = getExperiencePackageCard(slug);
            const from = getExperienceFromPrice(slug);
            return item ? <article key={slug} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-semibold text-earth">{item.title}</h3><p className="mt-2 leading-6 text-muted">{from === null ? "Ask us for current pricing" : `From US$${from.toLocaleString("en-US")} per person sharing`}</p></article> : null;
          })}
        </div>
      </ExperienceSection>

      <ExperienceSection id="season" title="When is the best time for a honeymoon safari?" eyebrow="WEIGH THE TRADE-OFFS">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["June to October", "A popular dry period with good wildlife viewing opportunities in many areas. It can be busy and more expensive, and no sighting is guaranteed."],
            ["January to March", "The southern plains may suit calving-season travel. Conditions, rainfall and wildlife movement vary, and hot afternoons can make a rest useful."],
            ["November to December", "Short rains can bring green scenery and changing conditions. Keep plans flexible and confirm accommodation operations."],
            ["March to May", "The long rains can mean fewer visitors and some lower rates, but wet weather affects roads and some camps may close. Check exact dates."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
        <p className="mt-5 leading-7 text-muted">Zanzibar is warm through the year. June to October and December to February are generally popular beach periods, while rain changes the feel of the island and can affect activities. See <Link href="/zanzibar/honeymoon" className="font-semibold text-terracotta underline">our Zanzibar honeymoon guide</Link> for island-specific coast and season choices.</p>
      </ExperienceSection>

      <ExperienceSection id="planning-tips" title="How can we plan a honeymoon safari well?" eyebrow="SMALL DECISIONS THAT HELP" tone="sand">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Share the occasion and date", "Mention your travel dates and any milestone when you enquire. A request helps the planner check options, but it does not guarantee an extra."],
            ["Choose the room first", "Confirm the room category, view, location and facilities before adding optional experiences."],
            ["Leave a buffer", "Allow breathing room after a long safari transfer before a long-haul flight. The best connection depends on the actual schedule."],
            ["Pack for changing conditions", "Use neutral layers, a warm layer for dawn, sun protection and a scarf or buff for dust."],
            ["Plan tips and dietary needs", "Carry a practical way to pay tips and share dietary needs early, so the itinerary can be checked."],
            ["Protect the first evening", "Arrive, settle in and keep dinner simple if the day includes a long transfer."],
            ["Ask about camp routines", "Confirm quiet hours, generator schedules and dinner timing with the chosen accommodation."],
            ["Avoid over-planning", "Leave open time for rest, weather and the unexpected. A flexible afternoon can be more valuable than another activity."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
        {/* TODO(CONFIRM): Confirm lodge quiet-hour and generator guidance before making property-specific claims. */}
      </ExperienceSection>

      <ExperienceSection id="practical" title="What practical details should couples know?" eyebrow="THOUGHTFUL TRAVEL">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 leading-7 text-muted">
            <p>Tanzania is welcoming to travellers, and local customs vary between places. Keep public affection low-key outside private accommodation, as a simple way to respect local norms.</p>
            <p>Ask permission before photographing local people. Follow a guide or host&apos;s instructions during cultural visits and do not assume that a photograph is welcome.</p>
            <p>Alcohol is available at some lodges and camps, but what is served varies. If you have a preference, check it with the property before booking.</p>
            <p>You do not need to share personal details you do not want to share. Let the planner know what matters for comfort, accessibility, food or rooming, and ask for the relevant information to be kept private.</p>
          </div>
          <div className="rounded-3xl bg-sand p-6">
            <h3 className="font-heading text-2xl text-earth">A simple packing list</h3>
            <ul className="mt-4 grid gap-2 text-sm leading-6 text-muted sm:grid-cols-2">{["Neutral, breathable layers", "Warm fleece for dawn", "Light scarf for dust", "Comfortable closed shoes", "One dinner outfit", "Swimwear", "Sun protection and hat", "Binoculars to share", "Small journal", "Power bank"].map((item) => <li key={item} className="rounded-xl bg-white px-3 py-2">{item}</li>)}</ul>
          </div>
        </div>
      </ExperienceSection>

      <ExperienceSection id="related" title="Plan the island half and compare safari routes" eyebrow="USE THE RIGHT GUIDE FOR EACH QUESTION" tone="sand">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["/experiences", "Explore safari experiences"],
            ["/zanzibar/honeymoon", "Plan a Zanzibar honeymoon"],
            ["/zanzibar/safari-and-beach", "Plan safari and beach logistics"],
            ["/zanzibar/packages", "Compare Zanzibar packages"],
            ["/safaris/packages?style=Honeymoon", "Filter safari packages for couples"],
            ["/plan-your-safari", "Plan a tailor-made safari"],
            ["/safaris/serengeti", "Explore Serengeti"],
            ["/safaris/ngorongoro", "Explore Ngorongoro"],
          ].map(([href, label]) => <Link key={href} href={href} className="flex min-h-14 items-center rounded-2xl border border-earth/10 bg-white p-4 font-semibold text-earth underline decoration-terracotta underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">{label}</Link>)}
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">You can also compare <Link href="/safaris/tarangire" className="font-semibold text-terracotta underline">Tarangire</Link> and <Link href="/safaris/lake-manyara" className="font-semibold text-terracotta underline">Lake Manyara</Link> routes before asking for a quote.</p>
      </ExperienceSection>

      <ExperienceSection id="faq" title="Tanzania honeymoon safari questions" eyebrow="FREQUENTLY ASKED QUESTIONS" tone="sand">
        <FaqAccordion items={[...experienceFaqs.honeymoonSafari]} />
      </ExperienceSection>

      <section className="bg-[#302331] py-14 text-white md:py-20">
        <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="text-eyebrow text-amber-200">TELL US THE DATE</p><h2 className="mt-2 max-w-3xl font-heading text-3xl text-white sm:text-4xl">We will design the days around you</h2><p className="mt-4 max-w-2xl leading-7 text-white/85">Share what you want to celebrate, your preferred pace and whether Zanzibar is part of the plan. We will confirm package details and availability before you decide.</p><div className="mt-5"><ReviewedLine date={EXPERIENCES_LAST_REVIEWED} /></div></div>
          <div className="flex flex-wrap gap-3"><Link href="/book?type=Safari&interest=Honeymoon%20or%20celebration" className="inline-flex min-h-12 items-center rounded-full bg-amber-200 px-6 font-semibold text-earth">Plan this journey</Link><a href={siteConfig.whatsappUrlWithMessage("Hello, I am planning a Tanzania honeymoon safari.")} className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold text-white">Ask a question</a></div>
        </Container>
      </section>
    </main>
  );
}
