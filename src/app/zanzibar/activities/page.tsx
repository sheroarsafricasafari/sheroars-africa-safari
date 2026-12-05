import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import ActivityGrid from "@/components/zanzibar/ActivityGrid";
import DayPlanTabs from "@/components/zanzibar/DayPlanTabs";
import ZanzibarDayPlanner from "@/components/zanzibar/ZanzibarDayPlanner";
import ZanzibarFAQ from "@/components/zanzibar/ZanzibarFAQ";
import { ZanzibarHero, ZanzibarSection } from "@/components/zanzibar/ZanzibarPrimitives";
import { ZANZIBAR_ACTIVITIES, ZANZIBAR_FAQS } from "@/data/zanzibar";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/activities";
const activityCatalog = ZANZIBAR_ACTIVITIES.filter((activity) => !["mnemba-snorkel", "sunset-dhow"].includes(activity.slug));
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Zanzibar", href: "/zanzibar" },
  { title: "Activities", href: path },
];

export const metadata: Metadata = buildMetadata({
  title: "Zanzibar Activities: 13 Island Experiences and Day Planning",
  description: "Compare 13 Zanzibar activities by coast, time and effort. Plan spice farms, Stone Town, Mnemba snorkelling, Safari Blue, Jozani Forest and more.",
  path,
  image: "/images/gallery/zanzibar-coast.avif",
  absoluteTitle: true,
});

export default function ZanzibarActivitiesPage() {
  const activityList = activityCatalog.map((activity, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "TouristAttraction",
      name: activity.title,
      description: `${activity.short} ${activity.longWhat}`,
      url: `${siteConfig.url}${activity.href ?? `/plan-your-safari?destination=zanzibar&activity=${activity.slug}`}`,
    },
  }));

  return (
    <>
      <ZanzibarHero
        title="Zanzibar activities: choose a day that feels like yours"
        subtitle="A Stone Town walk, a spice farm, forest trails or a boat on the Indian Ocean can each show you a different side of Unguja. Compare experiences by coast, time and effort, then leave room for tides, weather and the unplanned moments."
        image="/images/gallery/zanzibar-coast.avif"
        imageAlt="Dhow sailing on the turquoise waters around Zanzibar"
        breadcrumbs={breadcrumbs}
        chips={["13 experiences", "Filter by coast and interest", "Build a simple day plan", "Conditions checked locally"]}
        secondaryLabel="Explore all activities"
        secondaryHref="#activity-list"
      />

      <ZanzibarSection id="choose" eyebrow="START WITH YOUR PACE" title="What do you want to remember?" intro="You do not need to fill every hour. Choose one anchor experience, then balance it with rest, meals and time to enjoy the coast you are staying on." tone="foam">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "For couples and honeymoons", text: "Consider a slow sunset dhow cruise, a private Stone Town walk or a beach day with a special meal. Confirm privacy, transport and weather-dependent details before booking." },
            { title: "For families", text: "A gentle spice farm visit, a short town walk or Jozani with a ranger may suit different ages. Check heat, uneven paths, boat boarding and rest stops for your group." },
            { title: "For food and culture", text: "Learn through a local guide, cooking class, market visit or spice farm. Ask before photographing people and choose experiences hosted by willing local partners." },
            { title: "For responsible wildlife", text: "Choose a ranger-led forest visit or a boat operator that keeps distance and does not chase wildlife. Animals move freely; no sighting or interaction should be promised." },
          ].map((item) => <article key={item.title} className="zanzibar-postcard rounded-3xl border border-[var(--zn-ocean)]/10 bg-white p-5 shadow-lg">
            <h3 className="text-xl">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--zn-ocean)]/80">{item.text}</p>
          </article>)}
        </div>
      </ZanzibarSection>

      <ZanzibarSection id="activity-list" eyebrow="COMPARE EXPERIENCES" title="Thirteen ways to explore Zanzibar" intro="Use the filters to bring matching ideas to the front. Durations and prices are planning estimates; weather, tides, access and operator arrangements affect the final plan." tone="sand">
        <ActivityGrid />
        <p className="mt-6 rounded-2xl border border-[var(--zn-coral)]/25 bg-white p-5 text-sm leading-6"><strong>Responsible dolphin viewing:</strong> sightings are not guaranteed. Avoid operators who chase, surround or feed dolphins, and do not enter the water with wild animals unless a qualified local authority has confirmed an appropriate activity and conditions.</p>
      </ZanzibarSection>

      <ZanzibarSection id="planner" eyebrow="BUILD A DAY" title="Choose up to three activities" intro="This lightweight planner adds the published activity-time estimates and displayed starting prices. It is not a live schedule: transfers, tide windows, meal breaks, rest and weather are not calculated." tone="foam">
        <ZanzibarDayPlanner />
      </ZanzibarSection>

      <ZanzibarSection id="sample-days" eyebrow="SAMPLE PLANS" title="A couple of experiences, with room to breathe" intro="These short outlines are examples, not fixed itineraries. Ask us to confirm the order around your coast, dates and current operating conditions." tone="sand">
        <DayPlanTabs />
      </ZanzibarSection>

      <ZanzibarSection id="faq" eyebrow="YOUR QUESTIONS" title="Planning Zanzibar activities" tone="midnight">
        <ZanzibarFAQ items={ZANZIBAR_FAQS.activities} breadcrumbs={breadcrumbs} includeBreadcrumbs={false} />
      </ZanzibarSection>

      <section className="bg-[var(--zn-midnight)] px-5 py-16 text-center text-white sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-saffron)]">A PLAN THAT FITS YOUR TRIP</p>
          <h2 className="mt-3 text-3xl text-white sm:text-4xl">Tell us what you would like your Zanzibar days to feel like</h2>
          <p className="mt-4 leading-7 text-white/85">Share your dates, travel style and preferred coast. We will check the current options, timing and written inclusions with you.</p>
          <Link href="/plan-your-safari?destination=zanzibar" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[var(--zn-coral)] px-6 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Plan my Zanzibar activities</Link>
        </div>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Zanzibar activities and experiences",
        itemListElement: activityList,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Zanzibar Activities",
        url: `${siteConfig.url}${path}`,
      }} />
    </>
  );
}
