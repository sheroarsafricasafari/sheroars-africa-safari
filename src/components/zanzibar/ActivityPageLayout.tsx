import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import RelatedLinks from "@/components/inner/RelatedLinks";
import SmartImage from "@/components/ui/SmartImage";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/seo/JsonLd";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import ActivitySectionNav from "@/components/zanzibar/ActivitySectionNav";
import ActivityMobileBar from "@/components/zanzibar/ActivityMobileBar";
import LatticePattern from "@/components/zanzibar/LatticePattern";
import { ZANZIBAR_FAQS, ZANZIBAR_LAST_REVIEWED } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";

type FAQKey = "spice" | "prisonIsland" | "jozani" | "mnemba" | "sunsetDhow" | "safariBlue";
type ActivityTheme = "spice" | "island" | "forest" | "sea" | "sunset";

type Props = {
  slug: string;
  theme: ActivityTheme;
  hero: { title: string; subtitle: string; image: string; imageAlt: string; chips: string[] };
  heroScene?: ReactNode;
  quickFacts: { label: string; value: string; subline?: string }[];
  sections: { id: string; label: string }[];
  children: ReactNode;
  faqKey: FAQKey;
  related: { title: string; description: string; href: string }[];
  ctaHeading: string;
  attraction: { name: string; description: string; touristType: string[]; priceUsd: number };
};

const themeNames: Record<ActivityTheme, string> = { spice: "spice", island: "island", forest: "forest", sea: "sea", sunset: "sunset" };

export default function ActivityPageLayout({
  slug,
  theme,
  hero,
  heroScene,
  quickFacts,
  sections,
  children,
  faqKey,
  related,
  ctaHeading,
  attraction,
}: Props) {
  const path = `/zanzibar/activities/${slug}`;
  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Zanzibar", href: "/zanzibar" },
    { title: "Activities", href: "/zanzibar/activities" },
    { title: hero.title.split(":")[0], href: path },
  ];
  const faqItems = ZANZIBAR_FAQS[faqKey];
  const quoteHref = `/plan-your-safari?destination=zanzibar&activity=${encodeURIComponent(slug)}`;

  return (
    <div data-activity-theme={themeNames[theme]}>
      <header className="relative isolate flex min-h-[82svh] items-end overflow-hidden bg-[var(--activity-hero)] text-white">
        <SmartImage src={hero.image} alt={hero.imageAlt} sizes="100vw" fill priority className="object-cover" fallbackClassName="bg-gradient-to-br from-[var(--activity-dark)] via-[var(--activity-mid)] to-[var(--activity-light)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--activity-dark)]/95 via-[var(--activity-dark)]/45 to-[var(--activity-dark)]/10" />
        {theme === "forest" ? <div aria-hidden="true" className="zanzibar-dapple absolute inset-0" /> : null}
        {theme === "island" ? <LatticePattern className="absolute inset-0 z-10 opacity-20" /> : null}
        {heroScene ? <div className="absolute inset-0 z-10">{heroScene}</div> : null}
        {theme === "island" ? <div aria-hidden="true" className="absolute inset-x-0 bottom-14 z-10 h-12 overflow-hidden"><div className="zanzibar-tortoise-walk h-full w-14 text-[var(--activity-dark)]"><svg viewBox="0 0 80 40" className="h-full w-full fill-current"><path d="M17 25c0-9 8-16 20-16s20 7 20 16H17zm-6 2h53v4H11zm12 4-3 6h-4l1-6m31 0 2 6h4l-1-6M64 19c6-1 9 2 8 6h-8z" /></svg></div></div> : null}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8">
          <Breadcrumbs items={breadcrumbs} tone="light" className="mb-6" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--activity-accent)]">Zanzibar activity guide</p>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl leading-tight text-white sm:text-5xl md:text-6xl">{hero.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">{hero.subtitle}</p>
          <ul className="mt-6 flex flex-wrap gap-2">{hero.chips.map((chip) => <li key={chip} className="rounded-full border border-white/40 bg-black/20 px-4 py-2 text-sm font-semibold">{chip}</li>)}</ul>
          {theme === "spice" ? <div aria-hidden="true" className="zanzibar-scent absolute bottom-12 right-12 hidden h-36 w-36 md:block"><svg viewBox="0 0 120 120" className="h-full w-full fill-none stroke-white/70" strokeWidth="2"><path d="M40 110c-20-20 25-25 3-44s24-18 7-39M64 110c18-19-20-27 4-43s-15-24 9-44M82 112c-8-16 16-23 5-39s13-20 10-34" /></svg></div> : null}
        </div>
        {theme === "island" ? <div aria-hidden="true" className="zanzibar-wake absolute bottom-10 left-0 right-0 z-10 h-px bg-white/70" /> : null}
      </header>

      <ActivitySectionNav sections={sections} />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <main className="min-w-0">
          {children}
          <section id="faq" className="scroll-mt-32 mt-10 rounded-3xl bg-[var(--activity-soft)] p-5 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--activity-mid)]">Questions and answers</p>
            <h2 className="mt-2 text-3xl">Before you go</h2>
            <div className="mt-5">
              <ZanzibarFAQ items={faqItems} breadcrumbs={breadcrumbs} includeBreadcrumbs={false} />
            </div>
          </section>
          <p className="mt-10 border-t border-[var(--zn-ocean)]/15 pt-5 text-sm text-[var(--zn-ocean)]/70">Reviewed: {ZANZIBAR_LAST_REVIEWED}</p>
        </main>
        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-3xl border border-[var(--activity-mid)]/20 bg-white p-6 shadow-xl">
            <h2 className="text-xl">At a glance</h2>
            <dl className="mt-4 space-y-3">
              {quickFacts.map((fact) => <div key={fact.label}><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--activity-dark)]/70">{fact.label}</dt><dd className="text-sm font-semibold">{fact.value}</dd>{fact.subline ? <p className="text-xs leading-5 text-[var(--activity-dark)]/70">{fact.subline}</p> : null}</div>)}
            </dl>
            <Button href={quoteHref} className="mt-5 w-full bg-[var(--activity-dark)] text-white hover:brightness-110">Ask about this tour</Button>
          </div>
        </aside>
      </div>
      <RelatedLinks title="Also on Zanzibar" items={related} className="bg-[var(--activity-soft)]" />
      <section className="bg-[var(--activity-dark)] px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl text-white sm:text-4xl">{ctaHeading}</h2>
          <p className="mt-4 leading-7 text-white/85">Tell us your dates and group size. We will confirm current access, inclusions and a written price before you decide.</p>
          <Link href={quoteHref} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[var(--activity-accent)] px-6 font-bold text-[var(--activity-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Ask about this tour</Link>
        </div>
      </section>
      <ActivityMobileBar href={quoteHref} price={quickFacts.find((fact) => fact.label === "Price")?.value ?? "Ask us"} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TouristAttraction",
        name: attraction.name,
        description: attraction.description,
        isAccessibleForFree: false,
        touristType: attraction.touristType,
        offers: {
          "@type": "Offer",
          price: attraction.priceUsd,
          priceCurrency: "USD",
          description: `Modelled estimate from US$${attraction.priceUsd} per person. Final inclusions and price are confirmed in a written quote.`,
          url: `${siteConfig.url}${quoteHref}`,
        },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: hero.title,
        url: `${siteConfig.url}${path}`,
      }} />
    </div>
  );
}
