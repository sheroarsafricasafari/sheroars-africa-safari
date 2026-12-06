import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/inner/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Callout from "@/components/inner/Callout";
import FaqAccordion from "@/components/inner/FaqAccordion";
import RelatedLinks from "@/components/inner/RelatedLinks";
import CtaBanner from "@/components/inner/CtaBanner";
import Button from "@/components/ui/Button";
import SplitReveal from "@/components/motion/SplitReveal";
import DrawPath from "@/components/motion/DrawPath";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import TiltCard from "@/components/motion/TiltCard";
import JsonLd from "@/components/seo/JsonLd";
import ComboTimelineBar from "./ComboTimelineBar";
import ComboDetailTabs from "./ComboDetailTabs";
import { combosByKind, comboDays, comboPrice, type ComboPackage } from "@/data/kilimanjaro-combos";
import { siteConfig } from "@/data/site";
import { buildFaqJsonLd } from "@/lib/seo";

export type ComboPageCopy = {
  path: string;
  title: string;
  description: string;
  heading: string;
  subtitle: string;
  whyCombine: { title: string; text: string }[];
  image: { src: string; alt: string };
  faqItems: { question: string; answer: string; href?: string; linkLabel?: string }[];
  addOnIncluded: string[];
  addOnExcluded: string[];
};

function comboJsonLd(kind: "safari" | "zanzibar", combos: ComboPackage[], copy: ComboPageCopy) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Kilimanjaro", item: `${siteConfig.url}/kilimanjaro` },
          { "@type": "ListItem", position: 3, name: kind === "safari" ? "Climb and Safari" : "Climb and Zanzibar", item: `${siteConfig.url}${copy.path}` },
        ],
      },
      {
        "@type": "ItemList",
        name: kind === "safari" ? "Kilimanjaro climb and safari packages" : "Kilimanjaro climb and Zanzibar packages",
        itemListElement: combos.map((combo, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TouristTrip",
            name: combo.name,
            description: combo.tagline,
            itinerary: comboDays(combo.slug).map((day) => day.title).join(", "),
            offers: { "@type": "Offer", price: combo.fromUsd, priceCurrency: "USD" },
          },
        })),
      },
    ],
  };
}

function ComboCard({ combo, index }: { combo: ComboPackage; index: number }) {
  const days = comboDays(combo.slug);
  return (
    <TiltCard className="h-full">
      <article className="flex h-full flex-col rounded-3xl border border-sand bg-white p-5 shadow-card">
        {combo.recommended ? <span className="mb-3 w-fit rounded-full bg-gold px-3 py-1 text-xs font-semibold text-earth">Recommended</span> : null}
        <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">{index + 1} of 3 trips · {combo.totalDays} days</p>
        <h3 className="mt-2 font-heading text-2xl text-earth">{combo.name}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{combo.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-sand px-3 py-1 text-earth">{combo.climbSlug.split("-").slice(0, -2).join(" ")}</span><span className="rounded-full bg-sand px-3 py-1 text-earth">{combo.addOn}</span></div>
        <div className="mt-5"><ComboTimelineBar days={days} /></div>
        <p className="mt-4 font-heading text-3xl text-earth">From ${combo.fromUsd.toLocaleString("en-US")} <span className="font-body text-xs text-muted">per person</span></p>
        <p className="mt-1 text-xs text-muted">Mid-range, green season, 6 travellers.</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link href={`?combo=${combo.slug}#${combo.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-terracotta px-4 text-sm font-semibold text-terracotta">See the full itinerary</Link>
          <Button href={`/plan-your-safari?type=combo&combo=${combo.slug}&package=${combo.climbSlug}` } size="sm">Request a quote</Button>
        </div>
      </article>
    </TiltCard>
  );
}

export default function ComboPageTemplate({ kind, copy }: { kind: "safari" | "zanzibar"; copy: ComboPageCopy }) {
  const combos = combosByKind(kind);
  const faqJson = buildFaqJsonLd(copy.faqItems);
  return (
    <main className="bg-cream">
      <JsonLd data={comboJsonLd(kind, combos, copy)} />
      <JsonLd data={faqJson} />
      <PageHero
        eyebrow={kind === "safari" ? "KILIMANJARO AND WILDLIFE" : "KILIMANJARO AND ZANZIBAR"}
        title={copy.heading}
        titleContent={<SplitReveal text={copy.heading} />}
        subtitle={copy.subtitle}
        // TODO(REPLACE): replace the current Kilimanjaro combine image with an original combo-page hero.
        image={copy.image}
        breadcrumbs={[{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: kind === "safari" ? "Climb and Safari" : "Climb and Zanzibar", href: copy.path }]}
        primaryCta={{ label: "See the three trips", href: "#trips" }}
        secondaryCta={{ label: "Build my own", href: `/plan-your-safari?type=combo&kind=${kind}` }}
        parallax
        afterSubtitle={
          <div className="mx-auto mt-8 max-w-3xl text-gold" aria-hidden="true">
            <DrawPath d="M20 86 C180 90 250 25 420 55 S670 94 820 28 S930 40 980 34" className="h-20 w-full" duration={2}>
              <path d="M2 106 L18 72 L32 94 L44 62 L60 106 Z" fill="none" stroke="currentColor" strokeWidth="3" />
              {kind === "safari" ? (
                <g fill="currentColor"><circle cx="964" cy="26" r="4" /><circle cx="974" cy="22" r="4" /><circle cx="984" cy="26" r="4" /><circle cx="968" cy="36" r="4" /><circle cx="980" cy="36" r="4" /><ellipse cx="974" cy="32" rx="8" ry="6" /></g>
              ) : <path d="M978 54 L978 20 M978 24 Q960 8 954 18 M978 24 Q995 8 1000 18 M978 24 Q963 28 958 37 M978 24 Q993 28 998 37" fill="none" stroke="currentColor" strokeWidth="3" />}
            </DrawPath>
          </div>
        }
      />

      <Section id="why-combine" background="cream">
        <Container>
          <SectionHeading eyebrow="TWO EXPERIENCES, ONE THOUGHTFUL TRIP" title={`Why combine a Kilimanjaro climb with a ${kind === "safari" ? "safari" : "Zanzibar escape"}?`} />
          <StaggerGroup className="grid gap-4 md:grid-cols-3">
            {copy.whyCombine.map((item) => <StaggerItem key={item.title} className="rounded-3xl border border-sand bg-white p-6 shadow-card"><h3 className="font-heading text-2xl text-earth">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted">{item.text}</p></StaggerItem>)}
          </StaggerGroup>
        </Container>
      </Section>

      {kind === "zanzibar" ? <Section id="zanzibar-seasons" background="sand"><Container><SectionHeading eyebrow="ISLAND SEASONS" title="A note on Zanzibar weather" subtitle="Dry, high season is generally June to October and December to February. The long rains run from March to May, with shorter rains in November. These quieter periods can bring lower prices, and some hotels close." /><Callout variant="tip">Peak and green on our climb pricing and Zanzibar seasons overlap most of the time but not exactly. Your written quote uses the right rate for each.</Callout></Container></Section> : null}

      <Section id="trips" background={kind === "safari" ? "sand" : "cream"} className="scroll-mt-32">
        <Container>
          <SectionHeading eyebrow="THREE WAYS TO COMBINE YOUR TRIP" title="Choose the extension that suits you" subtitle="Each package includes its climb and extension in one itinerary. Use the timeline to see how the days fit together." />
          <div className="grid gap-5 lg:grid-cols-3">{combos.map((combo, index) => <ComboCard key={combo.slug} combo={combo} index={index} />)}</div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-sand bg-white shadow-card">
            <table className="w-full min-w-[700px] text-left text-sm">
              <caption className="p-4 text-left font-heading text-xl text-earth">Reference prices per person (USD)</caption>
              <thead className="bg-forest text-cream"><tr>{["Package", "Mid-range green, 6 people", "Mid-range peak, 2 people", "Luxury peak, 2 people", "From"].map((heading) => <th key={heading} className="p-3 font-semibold">{heading}</th>)}</tr></thead>
              <tbody>{combos.map((combo) => <tr key={combo.slug} className="border-t border-sand"><th scope="row" className="p-3 font-semibold text-earth">{combo.name}</th><td className="p-3">${comboPrice(combo.slug, "midRange", "green", 6).toLocaleString("en-US")}</td><td className="p-3">${comboPrice(combo.slug, "midRange", "peak", 2).toLocaleString("en-US")}</td><td className="p-3">${comboPrice(combo.slug, "luxury", "peak", 2).toLocaleString("en-US")}</td><td className="p-3 font-semibold">${combo.fromUsd.toLocaleString("en-US")}</td></tr>)}</tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section id="combo-details" background="cream">
        <Container>
          <SectionHeading eyebrow="FULL ITINERARIES AND LIVE PRICES" title="Explore every day and compare the price" subtitle="Change tier, season or party size to see the matching price. Every amount is calculated from the package data." />
          <Suspense fallback={<div role="status" className="min-h-96 animate-pulse rounded-3xl bg-sand motion-reduce:animate-none">Loading combo prices and itineraries…</div>}>
            <ComboDetailTabs combos={combos} addOnIncluded={copy.addOnIncluded} addOnExcluded={copy.addOnExcluded} />
          </Suspense>
        </Container>
      </Section>

      <Section id="order" background="forest">
        <Container>
          <SectionHeading eyebrow="OUR RECOMMENDATION" title="Climb first, then safari or beach" subtitle="We recommend the mountain first. You are fresh for the climb, the safari or the beach is your reward, and a spare day at the end protects your flight home from any delay. If you would rather start with the safari, ask us: it is possible." tone="light" />
          <Callout className="border-white/20 bg-white/10 text-cream" variant="note">Tell us your international flight times before confirming your itinerary. We can discuss an extra buffer day when needed.</Callout>
        </Container>
      </Section>

      <Section id="booking" background="sand">
        <Container>
          <SectionHeading eyebrow="ONE TEAM, ONE PLAN" title="How booking works" />
          <div className="grid gap-4 md:grid-cols-3">
            {["Tell us your dates and which experiences you want.", "We send one written quote for the whole trip.", "We confirm the whole trip with one deposit and one point of contact."].map((step, index) => <article key={step} className="rounded-2xl border border-white bg-white p-5 shadow-card"><p className="font-heading text-4xl text-gold">0{index + 1}</p><p className="mt-3 font-semibold leading-6 text-earth">{step}</p></article>)}
          </div>
        </Container>
      </Section>

      <Section id="faqs" background="cream">
        <Container>
          <SectionHeading eyebrow="GOOD TO KNOW" title="Questions about this combination" />
          <FaqAccordion items={copy.faqItems} />
        </Container>
      </Section>

      <CtaBanner
        eyebrow="ONE TAILOR-MADE TANZANIA JOURNEY"
        title={kind === "safari" ? "Summit, then head into the wild." : "From the roof of Africa to the Indian Ocean."}
        description="Tell us your preferred route, dates and comfort level. We will prepare one itinerary and written quote."
        // TODO(REPLACE): replace the current Kilimanjaro combine image with an original combo-page CTA image.
        image={copy.image}
        primaryCta={{ label: "Explore the three trips", href: "#trips" }}
        secondaryCta={{ label: "Plan the whole journey", href: `/plan-your-safari?type=combo&kind=${kind}` }}
        parallax
      />
      <RelatedLinks items={[
        { title: "Group departures", href: "/kilimanjaro/group-departures", description: "See fixed 2027 dates and group prices." },
        { title: "Private climbs", href: "/kilimanjaro/private-climbs", description: "Compare all private routes and itineraries." },
        { title: kind === "safari" ? "Safari packages" : "Zanzibar", href: kind === "safari" ? "/safaris/packages" : "/zanzibar", description: kind === "safari" ? "Browse Tanzania safari journeys." : "Explore Zanzibar stays and activities." },
        ...(kind === "safari" ? [
          { title: "Family safari planning", href: "/experiences/family-safaris", description: "Compare family considerations, routes and package ideas." },
          { title: "Honeymoon safari ideas", href: "/experiences/honeymoon-and-romance", description: "Explore a romantic mainland safari before or after a climb." },
          { title: "Photography safaris", href: "/experiences/photography-safaris", description: "Plan around light, wildlife viewing and photography needs." },
        ] : []),
        { title: "Plan your safari", href: "/plan-your-safari", description: "Tell us what you want to experience." },
      ]} />
      <Container className="pb-10"><Link href="/kilimanjaro" className="inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline">Back to Kilimanjaro <ArrowRight aria-hidden="true" size={16} /></Link></Container>
    </main>
  );
}
