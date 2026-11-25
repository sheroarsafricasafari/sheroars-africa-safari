import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Check, Moon, Users } from "lucide-react";
import InnerPageLayout from "@/components/inner/InnerPageLayout";
import { StickySectionNav } from "@/components/destinations/Interactive";
import InclusionsExclusions from "@/components/inner/InclusionsExclusions";
import FaqAccordion from "@/components/inner/FaqAccordion";
import RelatedLinks from "@/components/inner/RelatedLinks";
import Callout from "@/components/inner/Callout";
import CtaBanner from "@/components/inner/CtaBanner";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/ui/SmartImage";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import SplitReveal from "@/components/motion/SplitReveal";
import DrawPath from "@/components/motion/DrawPath";
import Marquee from "@/components/motion/Marquee";
import Parallax from "@/components/motion/Parallax";
import CountUp from "@/components/motion/CountUp";
import JsonLd from "@/components/seo/JsonLd";
import DepartureExplorer from "./DepartureExplorer";
import { GroupItineraries, GroupVsPrivate, SingleSupplementCalculator, SoloSaving } from "./GroupInteractions";
import MoonPhase from "./MoonPhase";
import { DEPARTURES, GROUP_POLICY, GROUP_ROUTE_ORDER, formatDepartureDate } from "@/data/kilimanjaro-group";
import { INCLUSIONS_COMMON, EXCLUSIONS_COMMON } from "@/data/kilimanjaro-packages";
import { siteConfig } from "@/data/site";
import { buildFaqJsonLd } from "@/lib/seo";

const sectionNav = [
  { id: "departures", label: "Departures" },
  { id: "how-it-works", label: "How it works" },
  { id: "group-or-private", label: "Group or private" },
  { id: "included", label: "What's included" },
  { id: "itineraries", label: "Itineraries" },
  { id: "solo", label: "Solo travellers" },
  { id: "faqs", label: "FAQ" },
];

const lowestGroupPrice = Math.min(...DEPARTURES.map((item) => item.priceUsd));
const policyFootnote = "Group prices are per person, shared tent (shared hut on Marangu), mid-range service, and include everything in the inclusions list. A single supplement applies if you want your own tent.";
const fullMoonNote = "A full moon does not make the climb easier, warmer or shorter, and cloud can still hide it. What it gives you is light and atmosphere. The altitude, the cold and the effort are the same as ever, which is why we build acclimatisation into every itinerary.";

const faqItems = [
  { question: "Are group climbs shared with strangers?", answer: "Yes. You climb with other travellers who booked the same departure, plus our guides, porters and cook. Many climbers find the group becomes a big part of the experience." },
  { question: "How big are the groups?", answer: `Up to ${GROUP_POLICY.maxClimbers} climbers, usually ${GROUP_POLICY.typicalGroupSize}.` },
  { question: "What if only a few people book?", answer: `Every listed departure runs once ${GROUP_POLICY.minClimbersToRun} climbers have booked. The price does not change if fewer people join.` },
  { question: "Why full-moon dates?", answer: "Our group departures are timed so that you reach Uhuru Peak at sunrise on the full-moon date. Moonlight can make the summit night brighter, but cloud can still hide the moon. A full moon does not make the climb easier, warmer or shorter." },
  { question: "How much is the deposit and when do I pay the rest?", answer: `After we confirm your reservation in writing, the deposit is $${GROUP_POLICY.depositUsd} per person. You have ${GROUP_POLICY.coolingOffDays} days to change your mind for a full deposit refund. The balance is due ${GROUP_POLICY.balanceDueDaysBefore} days before your start date.` },
  { question: "Can I get my own tent?", answer: "Yes, for a single supplement of $200 to $240 depending on the route. On Marangu you sleep in mountain huts, where rooms are shared bunk rooms, and the supplement gives you a private room where available." },
  { question: "What is the minimum age?", answer: `Climbers must be at least ${GROUP_POLICY.minAge}. Climbers under 18 must be accompanied by a parent or guardian.` },
  { question: "Which route should I choose?", answer: "Compare the route profiles and itineraries, or use the route finder to choose a climb that fits your time, experience and priorities.", href: "/kilimanjaro/routes", linkLabel: "Compare Kilimanjaro routes" },
  { question: "Can I hire gear?", answer: "Quality gear can be hired in Moshi. Ask us before you travel, and we will send a rental price list with your packing list." },
  { question: "Can I extend with a safari or Zanzibar?", answer: "Yes. Add a private safari or Zanzibar extension to your group climb, and we will include it in your written quote.", href: "/kilimanjaro/climb-and-safari", linkLabel: "Explore climb and safari" },
  { question: "What about tips?", answer: "Tips for the mountain crew are not included. We provide guidance before you travel so you can plan an appropriate amount for your crew." , href: "/kilimanjaro/guide/tipping-guide", linkLabel: "Read the tipping guide" },
  { question: "What if my dates do not match?", answer: "Choose a private climb. It starts any day you like.", href: "/kilimanjaro/private-climbs", linkLabel: "Explore private climbs" },
];

const routeNames: Record<string, string> = {
  marangu: "Marangu",
  rongai: "Rongai",
  machame: "Machame",
  lemosho: "Lemosho",
  "northern-circuit": "Northern Circuit",
};

function structuredData() {
  const nextDepartures = DEPARTURES.slice(0, 12);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Kilimanjaro", item: `${siteConfig.url}/kilimanjaro` },
          { "@type": "ListItem", position: 3, name: "Group Departures", item: `${siteConfig.url}/kilimanjaro/group-departures` },
        ],
      },
      {
        "@type": "ItemList",
        name: "2027 Kilimanjaro group-climb departures",
        itemListElement: nextDepartures.map((departure, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Event",
            name: `Kilimanjaro ${routeNames[departure.route]} group climb`,
            startDate: departure.start,
            endDate: departure.end,
            eventStatus: "https://schema.org/EventScheduled",
            location: { "@type": "Place", name: "Kilimanjaro National Park" },
            offers: {
              "@type": "Offer",
              price: departure.priceUsd,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url: `${siteConfig.url}/plan-your-safari?type=group&departure=${departure.id}`,
            },
          },
        })),
      },
    ],
  };
}

export default function GroupDeparturesPage() {
  return (
    <InnerPageLayout
      hero={{
        eyebrow: "Small-group climbs, 2027",
        title: "Climb Kilimanjaro with a group. Summit under the full moon.",
        titleContent: <SplitReveal text="Climb Kilimanjaro with a group. Summit under the full moon." />,
        subtitle: "Fixed dates, fixed prices and a friendly team of climbers from around the world. Our group departures are timed so that summit sunrise falls on the full moon.",
        // TODO(REPLACE): replace the current Kilimanjaro placeholder with an original summit-at-dawn group image.
        image: { src: "/images/kilimanjaro/cta-bg.jpg", alt: "Kilimanjaro summit at dawn beneath a moonlit sky" },
        breadcrumbs: [{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: "Group Departures", href: "/kilimanjaro/group-departures" }],
        primaryCta: { label: "See 2027 departures", href: "#departures" },
        secondaryCta: { label: "Prefer private? See private climbs", href: "/kilimanjaro/private-climbs" },
        parallax: true,
        className: "min-h-[76svh] md:min-h-[82svh]",
        afterSubtitle: (
          <dl className="mt-8 grid gap-3 text-center sm:grid-cols-3">
            <div className="rounded-2xl border border-white/20 bg-earth/50 p-4 backdrop-blur"><dt className="sr-only">2027 departures</dt><dd className="font-heading text-3xl text-gold"><CountUp value={DEPARTURES.length} label="2027 group departures" /></dd><p className="text-sm text-white/85">departures in 2027</p></div>
            <div className="rounded-2xl border border-white/20 bg-earth/50 p-4 backdrop-blur"><dt className="sr-only">Routes</dt><dd className="font-heading text-3xl text-gold"><CountUp value={GROUP_ROUTE_ORDER.length} label="Group climb routes" /></dd><p className="text-sm text-white/85">routes</p></div>
            <div className="rounded-2xl border border-white/20 bg-earth/50 p-4 backdrop-blur"><dt className="sr-only">Starting price</dt><dd className="font-heading text-3xl text-gold">${lowestGroupPrice.toLocaleString("en-US")}</dd><p className="text-sm text-white/85">from per person</p></div>
          </dl>
        ),
      }}
      className="bg-cream"
    >
      <JsonLd data={structuredData()} />
      <JsonLd data={buildFaqJsonLd(faqItems)} />
      <StickySectionNav items={sectionNav} cta={{ label: "Reserve a departure", href: "#departures" }} />
      <div className="bg-forest py-5 text-cream">
        <Marquee className="text-xs font-semibold uppercase tracking-[0.12em] text-cream/85" items={[
        "Fixed price per person",
        `Small groups, max ${GROUP_POLICY.maxClimbers}`,
        "Experienced mountain guides",
        "Park fees included",
        "Hot meals and clean camp",
        "Pre- and post-climb hotel nights included",
        "Women-led and welcoming to everyone",
        ]} />
      </div>

      <Section id="departures" background="cream" className="scroll-mt-32">
        <Container>
          <SectionHeading eyebrow="2027 DEPARTURE DATES" title="Choose your full-moon climb" subtitle="Every listed date includes the arrival night, climb, descent and post-climb hotel night. Prices are fixed per person." />
          <Suspense fallback={<div role="status" className="min-h-96 animate-pulse rounded-3xl bg-sand motion-reduce:animate-none">Loading 2027 departures…</div>}>
            <DepartureExplorer />
          </Suspense>
          <p className="mt-5 text-sm leading-6 text-muted">{policyFootnote}</p>
          <Callout className="mt-6" variant="tip">
            Dates do not suit? <Link href="/kilimanjaro/private-climbs" className="font-semibold underline">Private climbs start any day you choose.</Link>
          </Callout>
        </Container>
      </Section>

      <Section id="full-moon" background="forest" className="overflow-hidden">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.7fr]">
            <div>
              <p className="text-eyebrow text-gold">A BRIGHTER SUMMIT NIGHT</p>
              <h2 className="mt-3 font-heading text-h2 text-white">Why we time our climbs to the full moon</h2>
              <p className="mt-5 max-w-[68ch] leading-7 text-cream/85">Summit night starts at midnight. On a full-moon night the whole mountain is silver: the glaciers glow, the route is easier to read and your headtorch becomes a back-up. Every group departure is timed so that you reach Uhuru Peak at sunrise on the full-moon date.</p>
              <Callout className="mt-6 border-gold/40 bg-white/10 text-cream" variant="note">{fullMoonNote}</Callout>
              <div className="mt-6 grid grid-cols-5 gap-2 text-center">
                {[0.2, 0.4, 0.6, 0.8, 1].map((phase, index) => <div key={phase} className="rounded-xl border border-white/10 bg-white/5 p-2">
                  <MoonPhase phase={phase} className="mx-auto size-10 text-gold motion-safe:animate-[moon-drift_5s_ease-in-out_infinite] motion-reduce:animate-none" />
                  <p className="mt-1 text-[10px] leading-4 text-cream/75">{index === 0 ? "Four nights before" : index === 4 ? "Summit night" : `${4 - index} nights before`}</p>
                </div>)}
              </div>
            </div>
            <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gold/5 blur-3xl" />
              <Moon aria-hidden="true" className="relative size-56 text-sand drop-shadow-[0_0_40px_rgba(237,228,196,.35)]" strokeWidth={0.7} />
            </div>
          </div>
        </Container>
      </Section>

      <Section id="how-it-works" background="sand">
        <Container className="relative">
          <SectionHeading eyebrow="FROM DATE TO TRAIL" title="How a group climb works" />
          <div className="absolute inset-x-8 top-36 hidden h-24 text-gold/70 lg:block" aria-hidden="true">
            <DrawPath d="M0 70 C160 70 200 15 350 30 S590 95 760 40 S920 20 1000 50" className="h-full w-full" />
          </div>
          <StaggerGroup className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Choose your departure", text: "Pick a date and route in the explorer. The price you see is the price you pay per person." },
              { title: "Reserve with a deposit", text: `Send your reservation request. We confirm in writing, then you pay a $${GROUP_POLICY.depositUsd} per person deposit to hold your place. You have ${GROUP_POLICY.coolingOffDays} days to change your mind for a full deposit refund.` },
              { title: "We prepare you", text: "You receive a packing list, a training plan, a visa and vaccine checklist and a short call with your guide team." },
              { title: "Pay the balance and climb", text: `The balance is due ${GROUP_POLICY.balanceDueDaysBefore} days before your start date. Arrive the day before, meet your group at the hotel, and the mountain starts the next morning.` },
            ].map((step, index) => <StaggerItem key={step.title} className="rounded-3xl border border-white bg-white p-5 shadow-card">
              <p className="font-heading text-4xl text-gold">0{index + 1}</p>
              <h3 className="mt-3 font-heading text-xl text-earth">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </StaggerItem>)}
          </StaggerGroup>
        </Container>
      </Section>

      <Section id="group-or-private" background="cream">
        <Container>
          <SectionHeading eyebrow="FIND YOUR CLIMBING STYLE" title="Group or private?" subtitle="Both options have the same mountain and the same summit. Choose the dates and level of flexibility that work for you." />
          <GroupVsPrivate />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="#departures">Join a group</Button>
            <Button href="/kilimanjaro/private-climbs" variant="secondary">Plan a private climb</Button>
          </div>
        </Container>
      </Section>

      <Section id="included" background="sand">
        <Container>
          <SectionHeading eyebrow="YOUR GROUP CLIMB" title="What's included" subtitle="Your written itinerary confirms the details of your departure and service." />
          <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Meet your group the evening before", Icon: Users },
              { label: "Small-group safety briefings", Icon: Check },
              { label: "Shared summit-day celebration", Icon: Moon },
              { label: "Park summit certificates for those who reach the summit points", Icon: Check },
            ].map(({ label, Icon }) => <article key={label} className="rounded-2xl border border-white bg-white p-4 shadow-card"><Icon aria-hidden="true" className="size-5 text-terracotta" /><h3 className="mt-3 text-sm font-semibold leading-5 text-earth">{label}</h3></article>)}
          </div>
          <InclusionsExclusions included={INCLUSIONS_COMMON} excluded={EXCLUSIONS_COMMON} footnote={policyFootnote} />
        </Container>
      </Section>

      <Section id="itineraries" background="cream">
        <Container>
          <SectionHeading eyebrow="DAY BY DAY" title="Explore the group itineraries" subtitle="The group departures use the recommended mid-range package for each route. Every day includes meals, altitude notes and camp details." />
          <GroupItineraries />
        </Container>
      </Section>

      <Section id="solo" background="forest">
        <Container>
          <SectionHeading eyebrow="TRAVELLING SOLO?" title="A group is your best price" subtitle="Compare the next listed group departure for a route with a private mid-range climb for one." tone="light" />
          <SoloSaving />
          <h3 className="mt-10 font-heading text-2xl text-white">Calculate a single supplement</h3>
          <p className="mt-2 text-sm leading-6 text-cream/75">Choose your route and see the group price with an optional single supplement.</p>
          <div className="mt-4"><SingleSupplementCalculator /></div>
        </Container>
      </Section>

      <Section id="extensions" background="sand">
        <Container>
          <SectionHeading eyebrow="KEEP EXPLORING" title="Finish with elephants or finish on the beach" subtitle="Add either as a private extension to any group departure. We quote it with your climb." />
          <div className="grid gap-5 md:grid-cols-2">
            {[
              { title: "Finish with elephants", href: "/kilimanjaro/climb-and-safari", image: "/images/kilimanjaro/combine-safari.webp", alt: "Elephants and acacia trees on a Tanzania safari", description: "Rest after the summit, then explore Tanzania's parks with a private safari guide." },
              { title: "Finish on the beach", href: "/kilimanjaro/climb-and-zanzibar", image: "/images/kilimanjaro/combine-zanzibar.jpg", alt: "Zanzibar shoreline and Indian Ocean after a Kilimanjaro climb", description: "Fly to Zanzibar for Stone Town, warm water and time to recover." },
            ].map((card) => <Link key={card.href} href={card.href} className="group relative min-h-72 overflow-hidden rounded-3xl bg-earth text-white">
              {/* TODO(REPLACE): replace this existing combine image with an original image for this extension card. */}
              <Parallax className="absolute inset-0"><SmartImage src={card.image} alt={card.alt} sizes="(max-width: 768px) 100vw, 50vw" fill className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" /></Parallax>
              <div className="absolute inset-0 bg-gradient-to-t from-earth/95 via-earth/35 to-transparent" />
              <div className="relative flex min-h-72 flex-col justify-end p-6"><h3 className="font-heading text-3xl">{card.title}</h3><p className="mt-2 max-w-lg text-sm leading-6 text-white/85">{card.description}</p><span className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-gold">Explore the combo <ArrowRight aria-hidden="true" size={16} /></span></div>
            </Link>)}
          </div>
        </Container>
      </Section>

      <Section id="faqs" background="cream">
        <Container>
          <SectionHeading eyebrow="BEFORE YOU BOOK" title="Group climb questions" />
          <FaqAccordion items={faqItems} />
        </Container>
      </Section>

      <CtaBanner
        eyebrow="2027 FULL-MOON DEPARTURES"
        title="Hold your place on the 2027 summit."
        description="Choose a route and date, then send a reservation request. We confirm the details with you in writing."
        // TODO(REPLACE): replace the current Kilimanjaro placeholder with an original group-departure CTA image.
        image={{ src: "/images/kilimanjaro/cta-bg.jpg", alt: "High-altitude Kilimanjaro landscape in evening light" }}
        primaryCta={{ label: "Reserve a departure", href: "#departures" }}
        secondaryCta={{ label: "Talk to us on WhatsApp", href: siteConfig.whatsappUrlWithMessage("Hello She Roars, I would like to ask about a 2027 Kilimanjaro group departure.") }}
        parallax
      />
      <RelatedLinks items={[
        { title: "Private Kilimanjaro climbs", href: "/kilimanjaro/private-climbs", description: "Choose any start date and a private team for your party." },
        { title: "Kilimanjaro routes", href: "/kilimanjaro/routes", description: "Compare the six routes and find the right pace." },
        { title: "Climb and safari", href: "/kilimanjaro/climb-and-safari", description: "Add a Tanzania safari after your summit." },
        { title: "Climb and Zanzibar", href: "/kilimanjaro/climb-and-zanzibar", description: "Pair the mountain with an Indian Ocean escape." },
        { title: "Plan your safari", href: "/plan-your-safari", description: "Tell us about your preferred dates and group." },
      ]} />
      <div className="sr-only" aria-hidden="true">{DEPARTURES.map((item) => formatDepartureDate(item.start)).join(", ")}</div>
    </InnerPageLayout>
  );
}
