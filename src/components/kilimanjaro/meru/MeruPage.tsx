import { Suspense } from "react";
import { Binoculars, Mountain, Tent, Trees } from "lucide-react";
import PageHero from "@/components/inner/PageHero";
import StatTiles from "@/components/inner/StatTiles";
import RelatedLinks from "@/components/inner/RelatedLinks";
import InclusionsExclusions from "@/components/inner/InclusionsExclusions";
import FaqAccordion from "@/components/inner/FaqAccordion";
import Callout from "@/components/inner/Callout";
import CtaBanner from "@/components/inner/CtaBanner";
import ComparisonTable from "@/components/inner/ComparisonTable";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TiltCard from "@/components/motion/TiltCard";
import SplitReveal from "@/components/motion/SplitReveal";
import JsonLd from "@/components/seo/JsonLd";
import MeruRouteStory from "./MeruRouteStory";
import MeruPackageExplorer from "./MeruPackageExplorer";
import { MERU_DAYS, MERU_FACTS, MERU_PACKAGES, meruPrice } from "@/data/kilimanjaro-meru";
import { PACKAGES, getPrice } from "@/data/kilimanjaro-packages";
import { siteConfig } from "@/data/site";
import { buildFaqJsonLd } from "@/lib/seo";

const pagePath = "/kilimanjaro/mount-meru";
const fromUsd = Math.min(...MERU_PACKAGES.map((pkg) => pkg.fromUsd));
const kiliFromUsd = Math.min(...PACKAGES.map((pkg) => getPrice(pkg, "midRange", "green", 6)));

const faqItems = [
  { question: "Is Mount Meru harder than Kilimanjaro?", answer: "Meru is shorter but steeper. The summit ridge is narrow and exposed in places, and summit night starts around 2 am. For many climbers, Meru feels tougher per day, although it is a shorter trip." },
  { question: "Why is an armed ranger required?", answer: "Wildlife, including buffalo and giraffe, can be present on the lower trail. A park ranger accompanies climbers on the route." },
  { question: "Can I climb in the wet season?", answer: "Climbs are possible, but trails can be slippery and cloud may limit views. The long rains are generally March to May, and short rains often come in November." },
  { question: "Do I need to be fit?", answer: "You should be comfortable walking uphill for several hours on consecutive days. The summit day is long and begins before dawn, so train for sustained walking and discuss your readiness with your doctor." },
  { question: "Can children climb Mount Meru?", answer: "The minimum age rule should be checked with the park before booking. We will confirm the applicable age requirement for your dates.", href: "/plan-your-safari", linkLabel: "Ask us about age requirements" },
  { question: "How cold is it?", answer: "Temperatures drop at altitude, especially before dawn on the summit ridge. Bring warm layers, gloves, a hat and waterproof clothing." },
  { question: "Can I do Meru before Kilimanjaro?", answer: "Yes. Meru is about 70 km from Kilimanjaro and is often chosen as an acclimatisation climb. Plan time to rest between climbs." },
  { question: "What should I pack?", answer: "Bring layered warm clothing, waterproofs, comfortable broken-in boots, a headtorch and personal essentials. You do not need to carry a tent because the route uses huts." },
  { question: "What are the huts like?", answer: "Miriakamba and Saddle huts have dormitory-style bunk rooms, communal facilities, a dining room and tables outside. Private rooms may be available depending on the package and availability." },
  { question: "Can I see Kilimanjaro from the summit?", answer: "On a clear morning, yes. December to February usually offers the clearest skies and best views toward Kilimanjaro." },
  { question: "Is the 3-day climb a good choice?", answer: "It is a fast option for strong, fit walkers, but the summit day is very long and includes more than 3,000 m of descent. We recommend the four-day itinerary for most climbers." },
];

const whyMeru = [
  { title: "Wildlife on the trail", text: "Walk with a park ranger through habitat shared by buffalo, giraffe and monkeys.", Icon: Binoculars },
  { title: "The crater-rim summit", text: "Follow a narrow ridge above the crater to Socialist Peak at sunrise.", Icon: Mountain },
  { title: "A Kilimanjaro warm-up", text: "Experience altitude and mountain walking before tackling a longer climb.", Icon: Trees },
  { title: "Huts, not tents", text: "Sleep in mountain huts with bunk rooms and communal facilities.", Icon: Tent },
];

function meruJsonLd() {
  const absolute = (path: string) => new URL(path, siteConfig.url).toString();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
          { "@type": "ListItem", position: 2, name: "Kilimanjaro", item: absolute("/kilimanjaro") },
          { "@type": "ListItem", position: 3, name: "Mount Meru", item: absolute(pagePath) },
        ],
      },
      {
        "@type": "ItemList",
        name: "Mount Meru climb packages",
        itemListElement: MERU_PACKAGES.map((pkg, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TouristTrip",
            name: pkg.name,
            description: pkg.hook,
            url: absolute(`${pagePath}?package=${pkg.slug}`),
            offers: { "@type": "Offer", price: pkg.fromUsd, priceCurrency: "USD" },
          },
        })),
      },
    ],
  };
}

export default function MeruPage() {
  return (
    <main className="bg-cream">
      <JsonLd data={meruJsonLd()} />
      <JsonLd data={buildFaqJsonLd(faqItems)} />
      {/* TODO(REPLACE): replace the current Kilimanjaro placeholder with an original Mount Meru crater-rim hero. */}
      <PageHero
        eyebrow="MOUNT MERU, 4,562 M"
        title="The mountain that shows you Kilimanjaro."
        titleContent={<SplitReveal text="The mountain that shows you Kilimanjaro." />}
        subtitle="Four days, an armed ranger at your side and a crater-rim summit above the clouds. Meru is a great adventure on its own and the best warm-up for Africa's highest peak."
        image={{ src: "/images/kilimanjaro/hero-sky.jpg", alt: "Mount Meru crater rim at dawn with Kilimanjaro beyond the clouds" }}
        breadcrumbs={[{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: "Mount Meru", href: pagePath }]}
        primaryCta={{ label: "See the packages", href: "#packages" }}
        secondaryCta={{ label: "Add Kilimanjaro", href: "/kilimanjaro/routes" }}
        parallax
      />
      <div className="bg-sand py-8"><Container><StatTiles items={[
        { value: `${MERU_FACTS.heightM.toLocaleString("en-US")} m`, label: "Socialist Peak summit" },
        { value: "4 days", label: "Standard Momella climb" },
        { value: `$${fromUsd.toLocaleString("en-US")}`, label: "from per person" },
      ]} className="lg:grid-cols-3" /></Container></div>
      <nav aria-label="Mount Meru page sections" className="sticky top-[72px] z-20 border-y border-sand bg-cream/95 px-4 py-3 backdrop-blur"><div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto">{[["overview", "Overview"], ["the-climb", "The climb"], ["packages", "Packages"], ["comparison", "Meru or Kilimanjaro"], ["season", "Season"], ["faqs", "FAQ"]].map(([href, label]) => <a key={href} href={`#${href}`} className="inline-flex min-h-10 shrink-0 items-center rounded-full px-3 text-sm font-semibold text-earth hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">{label}</a>)}</div></nav>

      <Section id="overview" background="cream">
        <Container>
          <SectionHeading eyebrow="A MOUNTAIN OF ITS OWN" title="Why climb Mount Meru?" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{whyMeru.map(({ title, text, Icon }) => <TiltCard key={title}><article className="h-full rounded-3xl border border-sand bg-white p-5 shadow-card"><Icon aria-hidden="true" className="size-7 text-terracotta" /><h3 className="mt-4 font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article></TiltCard>)}</div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2"><article className="rounded-3xl bg-forest p-6 text-cream"><p className="text-eyebrow text-gold">ARUSHA NATIONAL PARK</p><h3 className="mt-3 font-heading text-2xl text-white">One route, a remarkable range of landscapes</h3><p className="mt-3 leading-7 text-cream/80">Mount Meru is Tanzania&apos;s second-highest mountain and one of Africa&apos;s highest. The Momella Route starts at about 1,500 m on the east side and follows the north side of the crater rim. An armed park ranger is compulsory.</p></article><article className="rounded-3xl border border-sand bg-white p-6"><p className="text-eyebrow text-terracotta">A WILDERNESS WALK</p><h3 className="mt-3 font-heading text-2xl text-earth">Wildlife below the summit</h3><p className="mt-3 leading-7 text-muted">The park is home to buffalo, giraffe, warthog, bushbuck, red duiker, colobus and blue monkeys. Leopards are rarely seen, elephants are occasional, and more than 400 bird species have been recorded.</p></article></div>
        </Container>
      </Section>

      <MeruRouteStory />

      <Section id="difficulty" background="sand">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><SectionHeading eyebrow="AN HONEST ASSESSMENT" title="Shorter than Kilimanjaro, but steeper" align="left" /><p className="max-w-3xl leading-7 text-muted">The summit ridge is narrow and exposed in places, and summit night starts around 2 am. You need good fitness, comfortable boots and a head for heights. You do not need technical skills.</p><Callout className="mt-5" variant="safety">The ridge can be exposed. Talk with your guide about conditions and follow their instructions. The summit is optional.</Callout></div><div className="rounded-2xl border border-sand bg-white p-5"><p className="text-xs font-semibold uppercase tracking-wide text-terracotta">Relative route profile, 1 to 5</p><dl className="mt-4 space-y-3">{[["Difficulty", 4], ["Scenery", 5], ["Wildlife", 4], ["Crowds", 2], ["Altitude challenge", 4]].map(([label, value]) => <div key={label} className="grid grid-cols-[8rem_1fr] items-center gap-3"><dt className="text-sm text-muted">{label}</dt><dd className="flex gap-1" aria-label={`${label}: ${value} out of 5`}>{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`size-2.5 rounded-full ${n <= Number(value) ? "bg-gold" : "border border-sand"}`} />)}</dd></div>)}</dl>{/* TODO(CONFIRM): confirm relative Mount Meru ratings before publication. */}</div></div>
        </Container>
      </Section>

      <Section id="packages" background="cream" className="scroll-mt-32">
        <Container>
          <SectionHeading eyebrow="THREE WAYS UP" title="Choose your Mount Meru package" subtitle="Compare the express three-day climb, the recommended four-day classic, and a five-day wildlife warm-up." />
          <Suspense fallback={<div role="status" className="min-h-96 animate-pulse rounded-3xl bg-sand motion-reduce:animate-none">Loading Meru package prices…</div>}><MeruPackageExplorer /></Suspense>
        </Container>
      </Section>

      <Section id="comparison" background="sand">
        <Container>
          <SectionHeading eyebrow="TWO MOUNTAINS, TWO DIFFERENT CLIMBS" title="Meru or Kilimanjaro?" subtitle="Both reward preparation. Choose by your time, experience and priorities." />
          <ComparisonTable caption="Compare Mount Meru and Mount Kilimanjaro climbs" columns={["Mount Meru", "Mount Kilimanjaro"]} rows={[
            { label: "Summit", values: ["4,562 m", "5,895 m"] },
            { label: "Days", values: ["3 to 5", "6 to 10"] },
            { label: "Where you sleep", values: ["Mountain huts", "Camping, or huts on Marangu"] },
            { label: "Wildlife", values: ["Walk with an armed ranger among wildlife", "Rainforest to glacier zones"] },
            { label: "Crowds", values: ["Generally quieter", "Busier on popular routes"] },
            { label: "From, green season, 6 climbers", values: [`$${Math.min(...MERU_PACKAGES.map((pkg) => meruPrice(pkg.slug, "midRange", "green", 6))).toLocaleString("en-US")} per person`, `$${kiliFromUsd.toLocaleString("en-US")} per person`] },
            { label: "Best for", values: ["A first big climb or acclimatisation", "The ultimate summit challenge"] },
          ]} />
        </Container>
      </Section>

      <Section id="meru-then-kili" background="forest">
        <Container>
          <SectionHeading eyebrow="A TWO-MOUNTAIN JOURNEY" title="Meru first. Kilimanjaro next." subtitle="Climb Meru first, rest for a couple of days, then take on Kilimanjaro. Meru gives your body a taste of altitude and your legs a proper warm-up. Many climbers find it makes the bigger mountain feel more familiar." tone="light" />
          <p className="mx-auto max-w-2xl text-center text-sm text-cream/80">We price the pair as one trip. Ask for a written quote.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><Button href="/plan-your-safari?type=private&combo=meru-kili">Plan Meru and Kilimanjaro</Button><Button href="/kilimanjaro/routes" variant="outline-light">See Kilimanjaro routes</Button></div>
        </Container>
      </Section>

      <Section id="season" background="cream">
        <Container><SectionHeading eyebrow="WEATHER AND VISIBILITY" title="When to climb Mount Meru" subtitle="The mountain is mostly dry from June to February. December to February usually brings the clearest views of Kilimanjaro. Long rains are generally March to May, with shorter rains around November." /><div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">{["Jan: clear", "Feb: clear", "Mar: rains", "Apr: rains", "May: rains", "Jun: dry", "Jul: dry", "Aug: dry", "Sep: dry", "Oct: dry", "Nov: rains", "Dec: clear"].map((item) => <div key={item} className={`rounded-xl p-3 text-center text-sm font-semibold ${item.includes("clear") ? "bg-gold/25 text-earth" : item.includes("rains") ? "bg-sky-100 text-earth" : "bg-forest/10 text-earth"}`}>{item}</div>)}</div></Container>
      </Section>

      <Section id="included" background="sand">
        <Container>
          <SectionHeading eyebrow="PRACTICAL DETAILS" title="What your climb includes" subtitle="Your written itinerary confirms exact services and arrangements." />
          <InclusionsExclusions included={["Park and conservation fees", "Mountain hut fees", "Armed park ranger", "Mountain guide, porters and cook", "Meals on the mountain as listed", "Transfers from Arusha", "One pre-climb and one post-climb hotel night as listed"]} excluded={["International flights", "Tanzania visa", "Travel and medical insurance", "Tips for the mountain crew", "Personal gear", "Drinks and personal expenses"]} />
          <Callout className="mt-6" variant="tip">Warm layers, waterproofs and good boots matter more than tents. Mount Meru uses mountain huts, so you do not need to carry a tent.</Callout>
        </Container>
      </Section>

      <Section id="faqs" background="cream">
        <Container><SectionHeading eyebrow="GOOD TO KNOW" title="Mount Meru questions" /><FaqAccordion items={faqItems} /></Container>
      </Section>

      {/* TODO(REPLACE): replace this Kilimanjaro image with an original Mount Meru CTA image. */}
      <CtaBanner eyebrow="MOUNT MERU, THEN MORE" title="Warm up for Africa's highest peak." description="Tell us your preferred dates and whether you want to add Kilimanjaro. We will prepare a written quote."
        image={{ src: "/images/kilimanjaro/cta-bg.jpg", alt: "Mount Meru crater rim in the early morning light" }} primaryCta={{ label: "Request a quote", href: "/plan-your-safari?type=private&package=meru-4-day" }} secondaryCta={{ label: "Ask on WhatsApp", href: siteConfig.whatsappUrlWithMessage("Hello She Roars, I would like to ask about climbing Mount Meru.") }} />
      <RelatedLinks title="Keep planning" limit={8} items={[
        { title: "Kilimanjaro routes", href: "/kilimanjaro/routes", description: "Compare the six routes up Africa's highest mountain." },
        { title: "Group departures", href: "/kilimanjaro/group-departures", description: "See fixed Kilimanjaro group dates." },
        { title: "Private climbs", href: "/kilimanjaro/private-climbs", description: "Choose your route, length and comfort level." },
        { title: "Kilimanjaro safety", href: "/kilimanjaro/safety", description: "Understand altitude, health checks and evacuation." },
        { title: "Guides and porters", href: "/kilimanjaro/guides-and-porters", description: "Learn about the mountain crew and porter standards." },
        { title: "Climber reviews", href: "/kilimanjaro/reviews", description: "Read real stories and share your experience." },
        { title: "Safari packages", href: "/safaris/packages", description: "Add wildlife experiences around Arusha." },
        { title: "Plan your trip", href: "/plan-your-safari", description: "Ask for a tailored Tanzania itinerary." },
      ]} />
      <div className="sr-only" aria-hidden="true">{Object.values(MERU_DAYS).map((item) => item.title).join(", ")}</div>
    </main>
  );
}
