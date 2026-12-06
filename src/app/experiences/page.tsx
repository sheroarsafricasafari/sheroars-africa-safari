import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import {
  ExperienceSection,
  ReviewedLine,
} from "@/components/experiences/ExperienceComponents";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import { experienceFaqs } from "@/data/faqs";
import {
  EXPERIENCES,
  EXPERIENCES_LAST_REVIEWED,
  getExperienceFromPrice,
  getExperiencePackageCard,
} from "@/data/experiences";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

const TravellerChooser = dynamic(() => import("@/components/experiences/TravellerChooser"), {
  loading: () => <div className="min-h-72 rounded-3xl bg-white/70" aria-busy="true" aria-label="Loading journey chooser" />,
});

const SEO_KEYWORDS = [
  "Tanzania safari experiences",
  "themed safaris Tanzania",
  "specialist safaris Tanzania",
  "safari for couples families photographers",
  "tailor-made Tanzania safari",
] as const;

const path = "/experiences";
const description = "Choose a Tanzania safari built around who you are: honeymoon and romance, family safaris, photography safaris and more. Packages, prices and honest advice.";
const breadcrumbs = [{ title: "Home", href: "/" }, { title: "Experiences", href: path }];
const publishedExperiences = EXPERIENCES.filter((experience) => experience.published);

export const metadata: Metadata = buildMetadata({
  title: "Tanzania Safari Experiences: Honeymoon, Family and Photography",
  description,
  path,
  image: "/images/home/cta-banner.webp",
  keywords: [...SEO_KEYWORDS],
});

function packageChoices() {
  const slugs = [...new Set(publishedExperiences.flatMap((experience) => experience.featuredPackageSlugs))];
  return slugs.flatMap((slug) => {
    const item = getExperiencePackageCard(slug);
    return item ? [{ slug, title: item.title, href: item.href, from: getExperienceFromPrice(slug) }] : [];
  });
}

export default function ExperiencesPage() {
  const listItems = publishedExperiences.map((experience, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "TouristTrip",
      name: experience.title,
      description: experience.blurb,
      url: `${siteConfig.url}${experience.route}`,
    },
  }));
  const packageSlugs = publishedExperiences.map((experience) => experience.featuredPackageSlugs[0]);
  const fromPrices = packageSlugs.map(getExperienceFromPrice).filter((value): value is number => value !== null);

  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildFaqJsonLd(experienceFaqs.experiencesHub)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Tanzania safari experiences",
        itemListElement: listItems,
      }} />

      <section className="relative isolate overflow-hidden bg-forest text-white">
        <div className="absolute inset-0 grid grid-cols-3 opacity-90" aria-hidden="true">
          <div className="bg-gradient-to-b from-rose-300/70 via-orange-400/20 to-earth/80 transition-[flex] duration-700 motion-reduce:transition-none" />
          <div className="bg-gradient-to-b from-amber-200/70 via-lime-200/10 to-forest/80" />
          <div className="bg-gradient-to-b from-amber-500/60 via-cyan-100/10 to-slate-950/85" />
        </div>
        <Container className="relative pb-14 pt-32 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <p className="mt-8 text-eyebrow text-gold">A SAFARI MADE FOR YOU</p>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl leading-tight text-white sm:text-6xl">Safari experiences: the right journey for who you are</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-cream/90">The best safari depends on who is travelling and what you hope to feel. We shape journeys around couples, families and photographers, with practical advice and modelled package prices shown openly.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {publishedExperiences.map((experience) => <Link key={experience.slug} href={experience.route} className="min-h-11 rounded-full border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{experience.title}</Link>)}
          </div>
        </Container>
      </section>

      <ExperienceSection title="At a glance" eyebrow="START WITH YOUR TRAVELLERS">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Private 4x4", "A pop-up roof and window seats help everyone look out during a game drive."],
            ["Prices shown", "Package estimates are labelled per person sharing and confirmed in a written quote."],
            ["Women-led team", "A women-led planning team welcomes travellers of every background."],
            ["Human replies", "Share your dates and we will respond with practical next steps. No reply time is promised."],
            ["Tailor-made", "Change the route, pace or accommodation after we confirm what is available."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h2 className="font-semibold text-earth">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection id="chooser" title="Which safari experience fits your group?" eyebrow="A TWO-STEP START" tone="sand">
        <p className="mb-6 max-w-3xl leading-7 text-muted">Choose who is travelling and what matters most. This short chooser suggests a page and two package starting points; it does not replace checking route details, dates or availability.</p>
        <TravellerChooser experiences={publishedExperiences.map(({ slug, title, route, blurb, featuredPackageSlugs }) => ({ slug, title, route, blurb, featuredPackageSlugs }))} packages={packageChoices()} />
      </ExperienceSection>

      <ExperienceSection id="ways-to-travel" title="Three ways to travel, with more ideas to come" eyebrow="CHOOSE A STARTING POINT">
        <div className="grid gap-5 lg:grid-cols-3">
          {publishedExperiences.map((experience) => {
            const prices = experience.featuredPackageSlugs.map(getExperienceFromPrice).filter((value): value is number => value !== null);
            const from = prices.length ? Math.min(...prices) : null;
            const image = experience.slug === "honeymoon-and-romance"
              ? "/images/Experiences/honeymoon.jpg"
              : experience.slug === "family-safaris"
                ? "/images/Experiences/family.jpg"
                : "/images/Experiences/photography.jpg";
            return (
              <article key={experience.slug} className="group overflow-hidden rounded-3xl border border-earth/10 bg-white shadow-card">
                {/* IMAGE BRIEF: Romantic horizon, wildlife-viewing family details, or camera gear in a vehicle, no identifiable faces. */}
                <Link href={experience.route} className="relative block h-56 overflow-hidden focus-visible:outline focus-visible:outline-4 focus-visible:outline-terracotta">
                  <SmartImage src={image} alt={`${experience.title} in Tanzania`} sizes="(max-width: 1024px) 100vw, 33vw" fill className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-earth/80 to-transparent" />
                  <span className="absolute bottom-4 left-5 font-heading text-3xl text-white">{experience.title}</span>
                </Link>
                <div className="p-5 sm:p-6">
                  <p className="leading-7 text-muted">{experience.blurb} Tell us what matters most and we will discuss an itinerary that fits.</p>
                  <div className="mt-4 flex flex-wrap gap-2">{experience.forWho.map((tag) => <span key={tag} className="rounded-full bg-sand px-3 py-1.5 text-xs font-semibold text-earth">{tag}</span>)}</div>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">{experience.keyFacts.map((fact) => <li key={fact}>• {fact}</li>)}</ul>
                  <p className="mt-4 font-semibold text-earth">{from === null ? "Ask us for a current package match" : `From US$${from.toLocaleString("en-US")} per person sharing`}</p>
                  <p className="mt-2 text-sm leading-6 text-muted"><strong>May not suit you if:</strong> you want a fixed schedule without flexibility around weather, wildlife or availability.</p>
                  <Link href={experience.route} className="mt-5 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Explore {experience.title}</Link>
                </div>
              </article>
            );
          })}
        </div>
      </ExperienceSection>

      <ExperienceSection id="compare" title="How do the experience styles differ?" eyebrow="COMPARE BEFORE YOU CHOOSE" tone="sand">
        <div className="overflow-x-auto rounded-2xl border border-earth/10 bg-white">
          <table className="w-full min-w-[780px] text-left text-sm">
            <caption className="sr-only">Compare safari experiences by traveller, pace, season, length, vehicle and price</caption>
            <thead className="bg-forest text-white"><tr><th scope="col" className="px-4 py-3">Planning point</th>{publishedExperiences.map((experience) => <th key={experience.slug} scope="col" className="px-4 py-3">{experience.title}</th>)}</tr></thead>
            <tbody>
              {[
                ["Best for", (item: (typeof publishedExperiences)[number]) => item.forWho.join(", ")],
                ["Pace", (item: (typeof publishedExperiences)[number]) => item.slug === "family-safaris" ? "Regular breaks and shorter drives where practical" : item.slug === "photography-safaris" ? "Early starts with patient time in the field" : "Private drives with space for quiet time"],
                ["Best time", (item: (typeof publishedExperiences)[number]) => item.seasonNote],
                ["Typical length", (item: (typeof publishedExperiences)[number]) => item.slug === "honeymoon-and-romance" ? "Several safari nights, with an optional beach stay" : item.slug === "family-safaris" ? "Short outings to multi-day routes" : "Six or seven days for the new Serengeti photo itineraries"],
                ["Vehicle and guide", (item: (typeof publishedExperiences)[number]) => item.slug === "photography-safaris" ? "Photographic 4x4, up to three guests" : "Private 4x4 and driver-guide, confirmed by package"],
                ["Accommodation", (item: (typeof publishedExperiences)[number]) => item.slug === "family-safaris" ? "Family room requests subject to confirmation" : "Comfort or luxury options where listed"],
                ["Wildlife focus", (item: (typeof publishedExperiences)[number]) => item.slug === "photography-safaris" ? "Light, landscapes and seasonal wildlife" : "Choose parks to match your interests, without guaranteed sightings"],
                ["Parks", (item: (typeof publishedExperiences)[number]) => item.slug === "photography-safaris" ? "Serengeti and Tarangire" : "Serengeti, Ngorongoro, Tarangire and Lake Manyara"],
                ["Extras", (item: (typeof publishedExperiences)[number]) => item.slug === "honeymoon-and-romance" ? "Ask about a balloon flight or Zanzibar extension" : item.slug === "family-safaris" ? "Ask about a cultural visit or island rest" : "Ask about a photography-focused guide"],
                ["From price", (item: (typeof publishedExperiences)[number]) => {
                  const amount = item.featuredPackageSlugs.map(getExperienceFromPrice).filter((value): value is number => value !== null);
                  return amount.length ? `From US$${Math.min(...amount).toLocaleString("en-US")} per person sharing` : "Ask us for a current package match";
                }],
              ].map(([label, getValue]) => (
                <tr key={String(label)} className="border-t border-earth/10">
                  <th scope="row" className="px-4 py-3 font-semibold text-earth">{String(label)}</th>
                  {publishedExperiences.map((experience) => <td key={experience.slug} className="px-4 py-3 leading-6 text-muted">{(getValue as (item: (typeof publishedExperiences)[number]) => string)(experience)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl leading-7 text-muted">You can mix these styles: a family reunion can include a relaxed evening, and a photographer can travel with a partner. Tell us what the group needs and we will discuss a practical blend.</p>
      </ExperienceSection>

      <ExperienceSection title="What can a safari package include?" eyebrow="CHECK THE PACKAGE DETAILS">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["A private 4x4", "A pop-up roof gives a clear view while the vehicle is stationary. Window seats depend on the vehicle and confirmed group size."],
            ["A local driver-guide", "Your guide leads park travel and shares information about the places you visit. Ask about guide experience and language before confirming."],
            ["Listed park fees", "Package inclusions name the park and conservation fees that apply. Rules and charges can change, so the written quote is the current reference."],
            ["Accommodation and meals", "The package itinerary states the planned stay and meal basis. Confirm the property, room and availability for your exact dates."],
            ["Water and pick-up", "Many safari packages include drinking water and a stated pick-up point. Check the package for its exact transfer details."],
            ["A human planning contact", "A member of our women-led team can answer questions and help you compare options. Contact us through the details on the site."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection id="planning" title="How do we plan an experience safari?" eyebrow="FOUR PRACTICAL STEPS" tone="sand">
        <ol className="grid gap-4 md:grid-cols-2">
          {[
            ["Tell us who is travelling", "Share dates, group size, interests, ages where relevant and the pace you prefer."],
            ["Compare suitable routes", "We can suggest one or two package options and show the modelled costs that apply to your group."],
            ["Adjust the details", "Discuss vehicle capacity, room requests, activities and rest time. Availability and extras are confirmed before booking."],
            ["Prepare for travel", "We send the confirmed itinerary and practical information for your route. Keep weather and wildlife plans flexible."],
          ].map(([title, text], index) => <li key={title} className="rounded-2xl bg-white p-5 shadow-sm"><p className="font-heading text-3xl text-terracotta">0{index + 1}</p><h3 className="mt-2 font-semibold text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></li>)}
        </ol>
      </ExperienceSection>

      <ExperienceSection id="seasons" title="When should you travel for each experience?" eyebrow="SEASONAL PLANNING">
        <div className="grid gap-4 md:grid-cols-3">
          {publishedExperiences.map((experience) => <article key={experience.slug} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-xl text-earth">{experience.title}</h3><p className="mt-3 leading-7 text-muted">{experience.seasonNote}</p></article>)}
        </div>
        <p className="mt-5 leading-7 text-muted">Season is only one part of planning. For general climate information, read the <Link className="font-semibold text-terracotta underline" href="/travel-guide/best-time-to-visit">best time to visit guide</Link> and <Link className="font-semibold text-terracotta underline" href="/travel-guide/climate-and-seasons">Tanzania climate and seasons</Link>. Weather, wildlife movements and lodge openings vary.</p>
      </ExperienceSection>

      <ExperienceSection title="What should I ask any safari operator before booking?" eyebrow="QUESTIONS THAT MAKE COMPARISONS CLEAR" tone="sand">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Vehicle and group size", "Ask what vehicle is planned, how many guests share it and whether everyone has a window seat."],
            ["Guide and route", "Ask who guides the trip, which parks are included and how long the road transfers may take."],
            ["Price inclusions", "Ask which park fees, meals, accommodation, transfers and activities are included in the written price."],
            ["Age and cancellation rules", "Ask about child policies, room occupancy, payment stages and cancellation terms before paying."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection title="Planning tools for your next step" eyebrow="EXPLORE THE WIDER TRIP" >
        <div className="flex flex-wrap gap-3">
          {[
            ["/plan-your-safari", "Plan a tailor-made safari"],
            ["/safaris/packages", "Compare safari packages"],
            ["/day-trips", "Browse day trips from Arusha"],
            ["/zanzibar", "Plan a Zanzibar stay"],
            ["/kilimanjaro", "Explore Kilimanjaro"],
          ].map(([href, label]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-earth/20 bg-white px-5 font-semibold text-earth hover:border-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">{label}</Link>)}
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">{fromPrices.length ? `Current featured safari estimates start from US$${Math.min(...fromPrices).toLocaleString("en-US")} per person sharing.` : "Ask us for current package estimates."} Prices are modelled and confirmed in your written quote.</p>
      </ExperienceSection>

      <ExperienceSection id="faq" title="Questions about Tanzania safari experiences" eyebrow="FREQUENTLY ASKED QUESTIONS" tone="sand">
        <FaqAccordion items={[...experienceFaqs.experiencesHub]} />
      </ExperienceSection>

      <section className="bg-forest py-14 text-white md:py-20">
        <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="text-eyebrow text-gold">LET&apos;S MAKE A PLAN</p><h2 className="mt-2 max-w-3xl font-heading text-3xl text-white sm:text-4xl">Tell us who is travelling and we will shape the journey</h2><p className="mt-4 max-w-2xl leading-7 text-cream/85">Share what matters most, and we will help you compare routes, pace and package details. Wildlife sightings and special arrangements are never promised.</p><div className="mt-5"><ReviewedLine date={EXPERIENCES_LAST_REVIEWED} /></div></div>
          <div className="flex flex-wrap gap-3"><Link href="/book?type=Safari" className="inline-flex min-h-12 items-center rounded-full bg-gold px-6 font-semibold text-earth">Plan this journey</Link><a href={siteConfig.whatsappUrlWithMessage(siteConfig.defaultWhatsappMessage)} className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold text-white">Ask a question</a></div>
        </Container>
      </section>
    </main>
  );
}
