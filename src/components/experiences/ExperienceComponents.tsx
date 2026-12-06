import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import { getExperiencePackageCard } from "@/data/experiences";

type Breadcrumb = { title: string; href: string };

export function ExperienceHero({
  title,
  subtitle,
  image,
  imageAlt,
  chips,
  breadcrumbs,
  mood = "safari",
}: {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  chips: string[];
  breadcrumbs: Breadcrumb[];
  mood?: "safari" | "romance" | "family" | "photography";
}) {
  const tint = mood === "romance"
    ? "from-[#261824]/90 via-[#5f3d48]/40"
    : mood === "family"
      ? "from-[#183c31]/90 via-[#68743c]/35"
      : mood === "photography"
        ? "from-[#111d22]/95 via-[#213e43]/40"
        : "from-earth/90 via-earth/35";
  return (
    <section className="relative isolate flex min-h-[58svh] items-end overflow-hidden bg-forest text-white">
      {/* IMAGE BRIEF: A wide Tanzania landscape with a calm horizon and no identifiable people. */}
      <SmartImage src={image} alt={imageAlt} sizes="100vw" fill priority className="object-cover" />
      <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t ${tint} to-transparent`} />
      <Container className="relative w-full pb-12 pt-32 md:pb-20">
        <Breadcrumbs items={breadcrumbs} tone="light" />
        <p className="mt-7 text-eyebrow uppercase tracking-[0.2em] text-gold">Safari experiences, planned around you</p>
        <h1 className="mt-3 max-w-4xl font-heading text-4xl leading-tight text-white sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-cream/90 sm:text-lg sm:leading-8">{subtitle}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {chips.map((chip) => <span key={chip} className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">{chip}</span>)}
        </div>
      </Container>
    </section>
  );
}

export function ExperienceSection({
  id,
  eyebrow,
  title,
  children,
  tone = "cream",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  tone?: "cream" | "sand" | "forest";
}) {
  const background = tone === "sand" ? "bg-sand" : tone === "forest" ? "bg-forest text-cream" : "bg-cream";
  const heading = tone === "forest" ? "text-white" : "text-earth";
  const eyebrowColor = tone === "forest" ? "text-gold" : "text-terracotta";
  return (
    <section id={id} className={`${background} scroll-mt-28 py-14 md:py-20`}>
      <Container>
        {eyebrow ? <p className={`text-eyebrow ${eyebrowColor}`}>{eyebrow}</p> : null}
        <h2 className={`mt-2 max-w-4xl font-heading text-3xl leading-tight sm:text-4xl ${heading}`}>{title}</h2>
        <div className="mt-7">{children}</div>
      </Container>
    </section>
  );
}

export function ExperiencePackageCards({ slugs }: { slugs: readonly string[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {slugs.map((slug) => {
        const item = getExperiencePackageCard(slug);
        if (!item) {
          return (
            <article key={slug} className="flex flex-col rounded-3xl border border-dashed border-earth/25 bg-white p-6">
              <p className="text-eyebrow text-terracotta">Ask us</p>
              <h3 className="mt-2 font-heading text-2xl text-earth">A tailored option for your dates</h3>
              <p className="mt-3 flex-1 leading-7 text-muted">We do not have a matching published package for this role yet. Tell us your dates and priorities and we will check what can be planned.</p>
              <Link href="/book?interest=Safari" className="mt-5 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Ask about this journey</Link>
            </article>
          );
        }

        return (
          <article key={slug} className="group flex flex-col overflow-hidden rounded-3xl border border-earth/10 bg-white shadow-card">
            {/* IMAGE BRIEF: A landscape or vehicle detail that represents the package, without identifiable guests. */}
            <div className="relative h-52 overflow-hidden bg-sand">
              <SmartImage src={item.image} alt={item.imageAlt} sizes="(max-width: 768px) 100vw, 33vw" fill className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">{item.days} days · {item.places.join(", ")}</p>
              <h3 className="mt-2 font-heading text-2xl text-earth">{item.title}</h3>
              <p className="mt-3 flex-1 leading-7 text-muted">{item.summary}</p>
              <p className="mt-4 font-semibold text-earth">{item.from === null ? "Ask us for the current package details" : `From US$${item.from.toLocaleString("en-US")} per person sharing`}</p>
              <Link href={item.href} className="mt-5 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">View {item.title}</Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function ReviewedLine({ date }: { date: string }) {
  return <p className="text-sm text-muted">Reviewed: {date}. Package rates are modelled estimates and are confirmed in a written quote.</p>;
}

export function RelatedExperienceLinks() {
  return (
    <section className="bg-sand py-10">
      <Container>
        <h2 className="font-heading text-2xl text-earth">Choose a safari by who is travelling</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {[
            ["/experiences", "Explore safari experiences"],
            ["/experiences/honeymoon-and-romance", "Plan a honeymoon safari"],
            ["/experiences/family-safaris", "Plan a family safari"],
            ["/experiences/photography-safaris", "Plan a photography safari"],
          ].map(([href, label]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-earth/20 bg-white px-5 font-semibold text-earth underline decoration-terracotta underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">{label}</Link>)}
        </div>
      </Container>
    </section>
  );
}
