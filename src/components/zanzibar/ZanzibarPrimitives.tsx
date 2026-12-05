import Link from "next/link";
import type { ReactNode } from "react";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import HeroSignal from "@/components/layout/HeroSignal";
import CausticsLayer from "./CausticsLayer";
import DhowSail from "./DhowSail";
import BubbleField from "./BubbleField";
import WaveDivider from "./WaveDivider";
import { VISITOR_INSURANCE_COPY } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";

type Crumb = { title: string; href: string };

export function ZanzibarHero({
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
  chips,
  children,
  mood = "lagoon",
  secondaryLabel = "Explore the island",
  secondaryHref = "#coasts",
}: {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  breadcrumbs: Crumb[];
  chips: string[];
  children?: ReactNode;
  mood?: "lagoon" | "heritage" | "sunset" | "east" | "journey" | "romance";
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const isHeritage = mood === "heritage";
  const isJourney = mood === "journey";
  const isRomance = mood === "romance";
  const isThemed = isJourney || isRomance;
  return (
    <header data-zanzibar-hero-mood={mood} className={`relative isolate flex min-h-[88svh] items-end overflow-hidden ${isHeritage || isThemed ? "bg-[var(--zn-midnight)]" : "bg-[var(--zn-ocean)]"} text-white`}>
      <div className="absolute inset-0">
        {/* IMAGE BRIEF: Use a wide savannah-to-coast landscape for the journey mood, a quiet Zanzibar horizon for romance, or the relevant destination scene. */}
        <SmartImage src={image} alt={imageAlt} sizes="100vw" fill priority className="object-cover" fallbackClassName={isJourney ? "bg-gradient-to-br from-[var(--journey-dust)] via-[var(--zn-sand-deep)] to-[var(--journey-sea)]" : isRomance ? "bg-gradient-to-br from-[var(--romance-rose)] via-[var(--romance-lantern)] to-[var(--zn-midnight)]" : isHeritage ? "bg-gradient-to-br from-[var(--zn-clove)] via-[var(--zn-midnight)] to-[var(--zn-sand-deep)]" : "bg-gradient-to-br from-[var(--zn-lagoon)] via-[var(--zn-sand-deep)] to-[var(--zn-ocean)]"} />
      </div>
      <div aria-hidden="true" className={`absolute inset-0 ${isJourney ? "zanzibar-journey-hero-overlay" : isRomance ? "zanzibar-romance-hero-overlay" : isHeritage ? "bg-gradient-to-t from-[var(--zn-midnight)]/95 via-[var(--zn-midnight)]/55 to-black/20" : "bg-gradient-to-t from-[var(--zn-midnight)]/90 via-[var(--zn-ocean)]/35 to-[var(--zn-lagoon)]/10"}`} />
      {isJourney ? <div aria-hidden="true" className="zanzibar-journey-particles">{Array.from({ length: 14 }, (_, index) => <span key={index} />)}</div> : null}
      {isJourney ? <div aria-hidden="true" className="zanzibar-journey-bubbles">{Array.from({ length: 8 }, (_, index) => <span key={index} />)}</div> : null}
      {isRomance ? <div aria-hidden="true" className="zanzibar-romance-petals">{Array.from({ length: 10 }, (_, index) => <span key={index} />)}</div> : null}
      {isRomance ? (
        <svg aria-hidden="true" viewBox="0 0 1200 240" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-[14%] z-10 h-40 w-full sm:h-52">
          <path d="M0 150 C170 140 350 70 590 112" fill="none" stroke="#e4b675" strokeWidth="2" className="zanzibar-romance-line" />
          <path d="M1200 150 C1030 140 850 70 610 112" fill="none" stroke="#e4b675" strokeWidth="2" className="zanzibar-romance-line" />
          <circle cx="600" cy="112" r="13" fill="#f3ce91" className="zanzibar-romance-sun" />
          <circle cx="600" cy="112" r="34" fill="#f3ce91" className="zanzibar-romance-glow" />
        </svg>
      ) : null}
      {isHeritage ? <div aria-hidden="true" className="zanzibar-lattice absolute inset-0 opacity-30" /> : null}
      {!isHeritage && !isThemed ? <CausticsLayer className="zanzibar-caustic-animated max-[639px]:animate-none motion-reduce:animate-none" /> : null}
      {!isHeritage && !isThemed ? <DhowSail /> : null}
      {!isHeritage && !isThemed ? <BubbleField /> : null}
      <HeroSignal />
      <Container className="relative z-20 w-full pb-28 pt-36 md:pb-32">
        <div className="max-w-4xl">
          <Breadcrumbs items={breadcrumbs} tone="light" className="mb-7" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--zn-saffron)]">She Roars Africa Safari · Zanzibar</p>
          <h1 className={`mt-4 max-w-4xl font-heading text-5xl leading-[1.03] text-white sm:text-6xl md:text-7xl ${isRomance ? "zanzibar-romance-title" : ""}`}>{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90 md:text-xl">{subtitle}</p>
          {chips.length ? <ul className="mt-6 flex flex-wrap gap-2">{chips.map((chip) => <li key={chip} className="rounded-full border border-white/35 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm">{chip}</li>)}</ul> : null}
          {children ? <div className="mt-8">{children}</div> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/plan-your-safari?destination=zanzibar" className="inline-flex min-h-12 items-center rounded-full bg-[var(--zn-coral)] px-6 py-3 font-bold text-white shadow-lg transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Plan my Zanzibar trip</Link>
            <Link href={secondaryHref} className="inline-flex min-h-12 items-center rounded-full border border-white/70 px-6 py-3 font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{secondaryLabel}</Link>
          </div>
        </div>
      </Container>
      <WaveDivider from="var(--zn-lagoon)" to="var(--zn-sand)" variant={isHeritage ? "double" : "foam"} />
    </header>
  );
}

export function ZanzibarSection({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "sand",
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "sand" | "foam" | "ocean" | "midnight" | "clove";
  className?: string;
}) {
  const tones = {
    sand: "bg-[var(--zn-sand)] text-[var(--zn-ocean)]",
    foam: "bg-[var(--zn-foam)] text-[var(--zn-ocean)]",
    ocean: "bg-[var(--zn-ocean)] text-white",
    midnight: "bg-[var(--zn-midnight)] text-white",
    clove: "bg-[var(--zn-clove)] text-white",
  };
  const isDark = tone === "ocean" || tone === "midnight" || tone === "clove";
  return (
    <section id={id} className={`relative py-16 sm:py-20 lg:py-24 ${tones[tone]} ${className}`}>
      <Container>
        <div className="mb-9 max-w-3xl">
          <p className={`text-xs font-bold uppercase tracking-[0.2em] ${isDark ? "text-[var(--zn-saffron)]" : "text-[var(--zn-lagoon-deep)]"}`}>{eyebrow}</p>
          <h2 className={`mt-3 text-3xl sm:text-4xl md:text-5xl ${isDark ? "text-white" : "text-[var(--zn-ocean)]"}`}>{title}</h2>
          {intro ? <p className={`mt-4 max-w-3xl text-base leading-7 md:text-lg ${isDark ? "text-white/85" : "text-[var(--zn-ocean)]/85"}`}>{intro}</p> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function ZanzibarFactStrip({ facts }: { facts: { title: string; text: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {facts.map((fact) => <article key={fact.title} className="rounded-2xl border border-[var(--zn-lagoon-deep)]/15 bg-white/80 p-4 shadow-sm">
        <h3 className="text-lg">{fact.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--zn-ocean)]/80">{fact.text}</p>
      </article>)}
    </div>
  );
}

export function ZanzibarInfoCards({ items }: { items: { title: string; description: ReactNode; href?: string; note?: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => <article key={item.title} className="zanzibar-card bg-[var(--zn-foam)] p-5 sm:p-6">
        <h3 className="text-xl">{item.title}</h3>
        <p className="mt-3 text-sm leading-6 text-[var(--zn-ocean)]/85">{item.description}</p>
        {item.note ? <p className="mt-3 border-t border-[var(--zn-lagoon)]/20 pt-3 text-sm font-semibold text-[var(--zn-clove)]">{item.note}</p> : null}
        {item.href ? <Link href={item.href} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[var(--zn-lagoon-deep)] underline">{`Explore ${item.title}`}</Link> : null}
      </article>)}
    </div>
  );
}

export function ZanzibarGettingThere() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <article className="rounded-3xl bg-white p-5">
        <h3 className="text-xl">By air</h3>
        <p className="mt-3 text-sm leading-6">Abeid Amani Karume International Airport is a short drive from Stone Town. Flights connect Zanzibar with mainland cities and regional destinations, but routes and schedules change, so we check the options for your dates.</p>
      </article>
      <article className="rounded-3xl bg-white p-5">
        <h3 className="text-xl">By sea</h3>
        <p className="mt-3 text-sm leading-6">Fast ferries connect Dar es Salaam with Zanzibar, and slower services may also be available. Bring your passport, allow time for check-in and remember that the sea can be rough; travellers prone to seasickness may prefer to fly.</p>
      </article>
      <article className="rounded-3xl bg-white p-5">
        <h3 className="text-xl">Getting around</h3>
        <p className="mt-3 text-sm leading-6">We arrange private transfers between the airport, Stone Town and the coast. Local minibuses called dala-dalas are inexpensive but crowded with luggage; agree taxi fares in advance and consider avoiding motorbike hire if you are unfamiliar with local road conditions.</p>
      </article>
      <article className="rounded-3xl border border-[var(--zn-coral)]/35 bg-[var(--zn-sand-deep)] p-5">
        <h3 className="text-xl">Entry documents and visitor insurance</h3>
        <p className="mt-3 text-sm leading-6">Bring a passport valid for at least six months and check whether your nationality needs a Tanzania e-visa. Visa requirements and fees vary by passport, so use the official immigration source for current details.</p>
        <p className="mt-3 text-sm leading-6">{VISITOR_INSURANCE_COPY}</p>
        <p className="mt-3 text-sm leading-6">We do not sell visitor insurance; we can help you find the official information and check what applies to your itinerary.</p>
      </article>
    </div>
  );
}

export function zanzibarWhatsAppHref(message: string) {
  return siteConfig.whatsappUrlWithMessage(message);
}
