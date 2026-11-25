import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import Container from "@/components/ui/Container";
import ArticleActions from "./ArticleActions";
import ReadingProgress from "./ReadingProgress";
import HeroSignal from "@/components/layout/HeroSignal";
import { GUIDE_ARTICLES, GUIDE_CATEGORY_LABELS, GUIDE_UPDATED } from "@/data/kilimanjaro-guide";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import CtaBanner from "@/components/inner/CtaBanner";

type Props = {
  title: string;
  path: string;
  eyebrow: string;
  summary: string;
  readTime: string;
  image: string;
  imageAlt: string;
  takeaways: string[];
  toc: { id: string; label: string }[];
  faqs: { question: string; answer: string; href?: string; linkLabel?: string }[];
  sources: { label: string; href: string }[];
  itemList?: { name: string; href: string }[];
  ctaTitle?: string;
  ctaDescription?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  children: ReactNode;
};

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatGuideDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return `${MONTH_NAMES[month - 1]} ${day}, ${year}`;
}

export default function ArticleLayout({
  title,
  path,
  eyebrow,
  summary,
  readTime,
  image,
  imageAlt,
  takeaways,
  toc,
  faqs,
  sources,
  itemList,
  ctaTitle = "Plan your Kilimanjaro climb",
  ctaDescription = "Tell us your dates and priorities, and we will help you compare a route and itinerary.",
  ctaPrimary = { label: "Plan a climb", href: "/plan-your-safari?type=kilimanjaro" },
  ctaSecondary = { label: "WhatsApp us", href: siteConfig.whatsappUrlWithMessage("Hello She Roars, I have a question about Kilimanjaro.") },
  children,
}: Props) {
  const article = GUIDE_ARTICLES.find((item) => item.href === path);
  const updated = article?.updated ?? GUIDE_UPDATED;
  const date = formatGuideDate(updated);
  const breadcrumbs = [
    { title: "Home", href: "/" },
    { title: "Kilimanjaro", href: "/kilimanjaro" },
    { title: "Guide", href: "/kilimanjaro/guide" },
    { title, href: path },
  ];
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: summary,
    mainEntityOfPage: new URL(path, siteConfig.url).toString(),
    image: new URL(image, siteConfig.url).toString(),
    datePublished: updated,
    dateModified: updated,
    author: { "@type": "Organization", name: siteConfig.shortName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.shortName, url: siteConfig.url },
  };
  const itemListJsonLd = itemList ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    itemListElement: itemList.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: new URL(item.href, siteConfig.url).toString(),
    })),
  } : null;

  return (
    <main className="bg-cream">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {itemListJsonLd ? <JsonLd data={itemListJsonLd} /> : null}
      <ReadingProgress />
      <header className="kili-guide-print-area relative isolate overflow-hidden bg-forest text-white">
        <HeroSignal />
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-earth/90 via-earth/65 to-earth/20" />
        <Container className="relative pb-14 pt-32 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <p className="mt-9 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/85">{summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/80">
            <span>{readTime}</span><span aria-hidden="true">·</span><span>Updated {date}</span><span aria-hidden="true">·</span><span>By the She Roars Africa Safari team</span>
          </div>
          <div className="mt-6"><ArticleActions title={title} /></div>
        </Container>
      </header>

      <Container className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:py-14">
        <div className="min-w-0">
          <section aria-labelledby="key-takeaways" className="mb-9 rounded-3xl border border-gold/50 bg-gold/10 p-5 sm:p-7">
            <h2 id="key-takeaways" className="font-heading text-2xl text-earth">Key takeaways</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {takeaways.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-earth"><span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-terracotta" />{item}</li>)}
            </ul>
          </section>
          <article className="kili-guide-article kili-guide-print-area">
            {children}
            <section id="faqs" className="not-prose mt-12 border-t border-sand pt-9">
              <h2 className="font-heading text-3xl text-earth">Frequently asked questions</h2>
              <div className="mt-5"><FaqAccordion items={faqs} jsonLd /></div>
            </section>
            <section id="sources" className="not-prose mt-12 border-t border-sand pt-9">
              <h2 className="font-heading text-2xl text-earth">Sources and further reading</h2>
              <ul className="mt-4 grid gap-2 text-sm leading-6">
                {sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-terracotta underline underline-offset-4">{source.label}</a></li>)}
              </ul>
              <p className="mt-4 text-xs leading-5 text-muted">Guidance is general and can change. Confirm current conditions, fees and itinerary details with your operator and relevant authorities.</p>
            </section>
          </article>
        </div>

        <aside className="kili-guide-print-hide lg:sticky lg:top-28 lg:self-start">
          <details className="rounded-2xl border border-sand bg-white p-4 lg:hidden">
            <summary className="cursor-pointer font-semibold text-earth">On this page</summary>
            <nav aria-label="Article sections" className="mt-3 grid gap-2 text-sm">
              {toc.map((item) => <a key={item.id} href={`#${item.id}`} className="min-h-9 py-1 text-muted underline underline-offset-4">{item.label}</a>)}
            </nav>
          </details>
          <nav aria-label="Article sections" className="hidden rounded-2xl border border-sand bg-white p-4 lg:block">
            <h2 className="font-semibold text-earth">On this page</h2>
            <ul className="mt-3 grid gap-1">
              {toc.map((item) => <li key={item.id}><a href={`#${item.id}`} className="inline-flex min-h-9 items-center text-sm text-muted underline-offset-4 hover:text-terracotta hover:underline">{item.label}</a></li>)}
            </ul>
          </nav>
          <div className="mt-4 rounded-2xl bg-forest p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">Plan your climb</p>
            <p className="mt-2 font-heading text-xl">Ready to compare your options?</p>
            <Link href="/kilimanjaro/private-climbs" className="mt-3 inline-flex min-h-10 items-center font-semibold text-white underline underline-offset-4">Explore climb packages</Link>
          </div>
        </aside>
      </Container>

      <section className="kili-guide-print-hide border-t border-sand bg-sand py-12">
        <Container>
          <h2 className="font-heading text-3xl text-earth">Next reads</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {GUIDE_ARTICLES.filter((item) => item.published && item.href !== path).slice(0, 3).map((item) => (
              <Link key={item.href} href={item.href} className="rounded-2xl border border-white bg-white p-5 hover:border-gold">
                <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">{GUIDE_CATEGORY_LABELS[item.category]}</p>
                <h3 className="mt-2 font-heading text-xl text-earth">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.short}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <div className="kili-guide-print-hide">
        <CtaBanner
          eyebrow="YOUR NEXT STEP"
          title={ctaTitle}
          description={ctaDescription}
          image={{ src: "/images/kilimanjaro/cta-bg.jpg", alt: "Evening light over a Kilimanjaro mountain camp" }}
          primaryCta={ctaPrimary}
          secondaryCta={ctaSecondary}
        />
      </div>
    </main>
  );
}
