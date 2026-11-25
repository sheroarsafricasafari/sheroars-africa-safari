import { Suspense } from "react";
import Link from "next/link";
import { Compass, CalendarDays, Users, SlidersHorizontal, ArrowRight } from "lucide-react";
import PageHero from "@/components/inner/PageHero";
import { StickySectionNav } from "@/components/destinations/Interactive";
import FaqAccordion from "@/components/inner/FaqAccordion";
import InclusionsExclusions from "@/components/inner/InclusionsExclusions";
import Callout from "@/components/inner/Callout";
import CtaBanner from "@/components/inner/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/seo/JsonLd";
import SplitReveal from "@/components/motion/SplitReveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import PrivateClimbsInteractive from "./PrivateClimbsInteractive";
import TierCompare from "@/components/kilimanjaro/route/TierCompare";
import { PACKAGES, getPrice } from "@/data/kilimanjaro-packages";
import { ROUTES } from "@/data/kilimanjaro";
import { COMMON_FAQS } from "@/data/kilimanjaro-route-copy";
import { EXCLUSIONS_COMMON, INCLUSIONS_COMMON } from "@/data/kilimanjaro-packages";
import { siteConfig } from "@/data/site";
import { buildMetadata, buildFaqJsonLd } from "@/lib/seo";

const pagePath = "/kilimanjaro/private-climbs";
const fromPrice = Math.min(...PACKAGES.map((pkg) => getPrice(pkg, "midRange", "green", 6)));

const faqItems = [
  { question: "How private is a private climb?", answer: "Your party has its own climbing group and dedicated crew. We confirm the guide, porter, cook and equipment arrangements in your written quote." },
  { question: "Can we change dates?", answer: "Yes. Private climbs can start on a date that suits your party, subject to park and crew availability." },
  { question: "How far ahead should we book?", answer: "Earlier is better for popular travel periods and hut routes. Contact us with your preferred dates and we will check availability before you make a payment." },
  { question: "How many people share a tent?", answer: "Tent sharing arrangements depend on your party and the package. Marangu and the final Rongai night use shared mountain-hut bunk rooms. Your written itinerary confirms accommodation." },
  { question: "What is the difference between Mid-range and Luxury?", answer: COMMON_FAQS.find((item) => item.question === "What is the difference between Mid-range and Luxury?")?.answer ?? "Comfort and service details vary by package and are confirmed in your written quote." },
  { question: "Can we mix tiers?", answer: "Not within one climb; ask and we will tell you what is possible." },
  { question: "Can children climb Kilimanjaro?", answer: "The park minimum age is 10. Climbers under 18 must be accompanied by a parent or guardian. Please discuss the route and altitude with your doctor before booking." },
  { question: "Can we add acclimatisation days?", answer: "Yes. We can discuss an extra rest or acclimatisation day and include it in a revised itinerary and written quote." },
  { question: "Can we book for a group larger than 6?", answer: "Yes. Prices for larger parties are quoted in writing." },
  { question: "How many days should I choose?", answer: COMMON_FAQS.find((item) => item.question === "How many days should I choose?")?.answer ?? "Seven or eight days gives many climbers more time to adapt. The best route and length depend on your experience and priorities." },
  { question: "How much should I tip the crew?", answer: COMMON_FAQS.find((item) => item.question === "How much should I tip the crew?")?.answer ?? "Tips are not included. We provide guidance before you travel." },
];

export const metadata = buildMetadata({
  title: "Private Kilimanjaro Climbs: 18 Itineraries on 6 Routes, Priced",
  description: "Your own team, your own dates. Private Kilimanjaro climbs on Machame, Lemosho, Marangu, Rongai, Northern Circuit and Umbwe, with day-by-day itineraries and prices for 1, 2, 4 or 6 climbers in mid-range and luxury tiers.",
  path: pagePath,
  image: "/images/kilimanjaro/hero-sky.jpg",
});

export default function PrivateClimbsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Kilimanjaro", item: `${siteConfig.url}/kilimanjaro` },
          { "@type": "ListItem", position: 3, name: "Private Climbs", item: `${siteConfig.url}${pagePath}` },
        ],
      },
      {
        "@type": "ItemList",
        name: "Private Kilimanjaro routes",
        itemListElement: ROUTES.map((route, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@type": "TouristTrip", name: `${route.name} private Kilimanjaro climbs`, url: `${siteConfig.url}/kilimanjaro/routes/${route.slug}`, description: route.hook },
        })),
      },
    ],
  };

  return (
    <main className="bg-cream">
      <JsonLd data={jsonLd} />
      <JsonLd data={buildFaqJsonLd(faqItems)} />
      <PageHero
        eyebrow="PRIVATE KILIMANJARO CLIMBS"
        title="Your mountain. Your dates. Your team."
        titleContent={<SplitReveal text="Your mountain. Your dates. Your team." />}
        subtitle="A private Kilimanjaro climb means a dedicated crew for your party only, a start date that suits you and an itinerary paced to you. Every route and every package is priced openly on this page."
        // TODO(REPLACE): replace the current Kilimanjaro placeholder with an original private-climb image.
        image={{ src: "/images/kilimanjaro/hero-sky.jpg", alt: "Kilimanjaro rising above the clouds in early morning light" }}
        breadcrumbs={[{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: "Private Climbs", href: pagePath }]}
        primaryCta={{ label: "Explore routes", href: "#routes" }}
        secondaryCta={{ label: "Build my estimate", href: "#estimate" }}
        parallax
        afterSubtitle={<div className="mt-7 flex flex-wrap gap-3 text-sm text-white/85"><span className="rounded-full border border-white/25 bg-white/10 px-4 py-2">{ROUTES.length} routes</span><span className="rounded-full border border-white/25 bg-white/10 px-4 py-2">{PACKAGES.length} itineraries</span><span className="rounded-full border border-white/25 bg-white/10 px-4 py-2">From ${fromPrice.toLocaleString("en-US")} per person</span></div>}
      />
      <StickySectionNav items={[
        { id: "why-private", label: "Why private" },
        { id: "routes", label: "Routes and packages" },
        { id: "all-packages", label: "All packages" },
        { id: "estimate", label: "Estimate" },
        { id: "tiers", label: "Tiers" },
        { id: "faqs", label: "FAQ" },
      ]} cta={{ label: "Build my estimate", href: "#estimate" }} />

      <Section id="why-private" background="cream">
        <Container>
          <SectionHeading eyebrow="CLIMB YOUR WAY" title="Why choose a private climb?" />
          <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Any start date", text: "Choose a date that works for your travel plans and request availability.", Icon: CalendarDays },
              { title: "A crew just for you", text: "Guides, porters and a cook support your private party.", Icon: Users },
              { title: "Your own pace", text: "Discuss your itinerary and priorities with the team before travel.", Icon: Compass },
              { title: "Mid-range or luxury", text: "Choose the comfort level and confirm its details in your written quote.", Icon: SlidersHorizontal },
            ].map(({ title, text, Icon }) => <StaggerItem key={title} className="rounded-3xl border border-sand bg-white p-5 shadow-card"><Icon aria-hidden="true" className="size-6 text-terracotta" /><h3 className="mt-4 font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></StaggerItem>)}
          </StaggerGroup>
        </Container>
      </Section>

      <Section id="routes-section" background="sand">
        <Container>
          <SectionHeading eyebrow="COMPARE ALL OPTIONS" title="Routes, itineraries and current prices" subtitle="Select a route, service tier, season and party size. Prices come directly from the existing climb package data." />
          <Suspense fallback={<div role="status" className="min-h-96 animate-pulse rounded-3xl bg-white motion-reduce:animate-none">Loading climb packages…</div>}>
            <PrivateClimbsInteractive />
          </Suspense>
        </Container>
      </Section>

      <Section id="tiers" background="forest">
        <Container>
          <SectionHeading eyebrow="COMFORT ON THE MOUNTAIN" title="Mid-range or Luxury?" subtitle="Both tiers follow the same route. Package-specific accommodation, meals and services are confirmed in the written quote." tone="light" />
          <TierCompare route="machame" />
          <Callout className="mt-7 border-gold/40 bg-white/10 text-cream" variant="tip">If you are unsure, compare a longer route before choosing an upgrade. More time on the mountain can help with acclimatisation.</Callout>
        </Container>
      </Section>

      <Section id="included" background="cream">
        <Container>
          <SectionHeading eyebrow="BEFORE YOU REQUEST A QUOTE" title="What is included?" subtitle="The details vary by itinerary. Your written quote confirms the services, accommodation and meals for your climb." />
          <InclusionsExclusions included={INCLUSIONS_COMMON} excluded={EXCLUSIONS_COMMON} footnote="Prices are per person, based on the group size and season you choose, and are confirmed in your written quote." />
        </Container>
      </Section>

      <Section id="faqs" background="sand">
        <Container>
          <SectionHeading eyebrow="GOOD TO KNOW" title="Private climb questions" />
          <FaqAccordion items={faqItems} />
        </Container>
      </Section>

      <Section id="extensions" background="cream">
        <Container>
          <SectionHeading eyebrow="ADD ANOTHER EXPERIENCE" title="A mountain climb is only the beginning" />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Add a safari", href: "/kilimanjaro/climb-and-safari", description: "Meet Tanzania's wildlife after your climb." },
              { title: "Add Zanzibar", href: "/kilimanjaro/climb-and-zanzibar", description: "Rest by the Indian Ocean after the summit." },
              { title: "Join a group instead", href: "/kilimanjaro/group-departures", description: "Fixed full-moon departures, with group prices that can work well for solo travellers and pairs." },
            ].map((card) => <Link key={card.href} href={card.href} className="rounded-2xl border border-sand bg-white p-5 shadow-card"><h3 className="font-heading text-2xl text-earth">{card.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{card.description}</p><span className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta">Explore <ArrowRight aria-hidden="true" size={16} /></span></Link>)}
          </div>
        </Container>
      </Section>

      <CtaBanner
        eyebrow="PLAN YOUR PRIVATE CLIMB"
        title="Tell us your dates and we will plan the rest."
        description="Choose a route and package, then request a quote. We will confirm availability, services and exact pricing in writing."
        // TODO(REPLACE): replace the current Kilimanjaro placeholder with an original private-climb CTA image.
        image={{ src: "/images/kilimanjaro/cta-bg.jpg", alt: "Kilimanjaro landscape in warm evening light" }}
        primaryCta={{ label: "Build my estimate", href: "#estimate" }}
        secondaryCta={{ label: "Ask on WhatsApp", href: siteConfig.whatsappUrlWithMessage("Hello She Roars, I would like to plan a private Kilimanjaro climb.") }}
        parallax
      />
    </main>
  );
}
