import type { Metadata } from "next";
import ActivityPageLayout from "@/components/zanzibar/ActivityPageLayout";
import { ACTIVITY_FROM_PRICES } from "@/data/zanzibar";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/activities/prison-island";

export const metadata: Metadata = buildMetadata({
  title: "Prison Island Zanzibar: Changuu Boat Trip and Giant Tortoises",
  description: "Plan a Changuu Island trip from Stone Town. Learn about its 1890s buildings, 20 to 30 minute crossing, tortoise sanctuary and practical costs.",
  path,
  image: "/images/gallery/zanzibar-coast.avif",
  absoluteTitle: true,
});

export default function PrisonIslandPage() {
  return (
    <ActivityPageLayout
      slug="prison-island"
      theme="island"
      hero={{
        title: "Prison Island Zanzibar: a short crossing to Changuu",
        subtitle: "Take a small charter boat from Stone Town for a half-day of island history, sea views and a visit to the Aldabra giant tortoise sanctuary. The popular name can mislead: the prison buildings were never used to hold prisoners.",
        image: "/images/gallery/zanzibar-coast.avif",
        imageAlt: "A boat crossing the clear water off Zanzibar",
        chips: ["About 20 to 30 minutes by boat each way", "Half-day visit", `From US$${ACTIVITY_FROM_PRICES.prisonIsland} per person`, "Weather dependent"],
      }}
      quickFacts={[
        { label: "Crossing", value: "About 20 to 30 minutes each way" },
        { label: "Time", value: "Allow around 3 hours door to door" },
        { label: "Price", value: `Modelled estimate from US$${ACTIVITY_FROM_PRICES.prisonIsland} per person` },
        { label: "Start", value: "Stone Town waterfront; confirm meeting point" },
      ]}
      sections={[
        { id: "the-crossing", label: "The crossing" },
        { id: "history", label: "Island history" },
        { id: "tortoises", label: "Tortoise sanctuary" },
        { id: "practical", label: "Before you go" },
        { id: "faq", label: "FAQs" },
      ]}
      faqKey="prisonIsland"
      related={[
        { title: "Stone Town", description: "Explore the historic lanes and waterfront where boats depart.", href: "/zanzibar/stone-town" },
        { title: "Zanzibar activities", description: "Compare island excursions, forest walks and more.", href: "/zanzibar/activities" },
        { title: "Matemwe and Kigomani", description: "Plan a quieter base for the north-east coast.", href: "/zanzibar/matemwe-and-kigomani" },
      ]}
      ctaHeading="Make a little room for Changuu Island"
      attraction={{
        name: "Changuu Island (Prison Island)",
        description: "A boat excursion from Stone Town to Changuu Island, with historic buildings, coastal scenery and an Aldabra giant tortoise sanctuary.",
        touristType: ["Families", "History seekers", "Island visitors"],
        priceUsd: ACTIVITY_FROM_PRICES.prisonIsland,
      }}
    >
      <section id="the-crossing" className="scroll-mt-32 space-y-5 leading-7">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--activity-mid)]">A boat trip from Stone Town</p>
        <h2 className="text-3xl sm:text-4xl">A small island just offshore</h2>
        <p>Changuu Island lies off the Stone Town waterfront. A charter boat crossing usually takes about 20 to 30 minutes each way, depending on the boat and sea conditions. Allow around three hours door to door for the crossing, a walk on the island and time at the sanctuary; your operator can confirm the actual schedule.</p>
        <p>The ride itself is part of the outing. You may see the old town recede behind you and the island’s shoreline draw closer, but wind, swell and visibility vary. Choose a licensed, appropriately equipped operator, confirm life jackets are available and keep the return time flexible if conditions change.</p>
      </section>

      <section id="history" className="scroll-mt-32 mt-12 rounded-3xl bg-[var(--activity-soft)] p-6 sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--activity-mid)]">History beyond the nickname</p>
        <h2 className="mt-3 text-3xl">The buildings were never used as a prison</h2>
        <p className="mt-4 leading-7">Prison buildings were constructed on Changuu in the 1890s, but they were never used to hold prisoners. The island later served as a quarantine station. That history is often shortened by the name “Prison Island,” so ask your guide about the buildings and the island’s changing role rather than assuming it operated as a working jail.</p>
        <p className="mt-4 leading-7">The island is small, and a visit usually combines the historic structures with the shoreline and sanctuary. Access to buildings or parts of the site can change, so confirm what is open and included on your travel date. A guide can add context without turning a short excursion into a hurried checklist.</p>
      </section>

      <section id="tortoises" className="scroll-mt-32 mt-12">
        <h2 className="text-3xl sm:text-4xl">Meet the Aldabra giant tortoises</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4 leading-7">
            <p>The sanctuary is home to Aldabra giant tortoises. Watching them move at their own pace can be a memorable part of the visit, especially for families. The animals are not props: follow staff instructions, leave space around them and keep voices calm.</p>
            <p>Rules about feeding or touching can change and should never be assumed. Only take part in an interaction if sanctuary staff explicitly permit it and show you how. Never sit on a shell, pull an animal or offer food independently.</p>
            <p>Changuu is a managed island setting, not a wild safari encounter. If you are looking for a more natural wildlife experience, consider a ranger-led visit to Jozani Forest and follow its viewing rules.</p>
          </div>
          <aside className="rounded-3xl bg-[var(--activity-dark)] p-6 text-white">
            <h3 className="text-xl text-white">Give the animals room</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/85">
              <li>Follow sanctuary staff and posted guidance.</li>
              <li>Do not feed, touch or lift a tortoise unless a keeper directs an approved interaction.</li>
              <li>Keep children close and give animals a clear path.</li>
              <li>Do not use flash if it may disturb wildlife.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="practical" className="scroll-mt-32 mt-12">
        <h2 className="text-3xl sm:text-4xl">What to check before you set out</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-[var(--activity-dark)]/10 bg-white p-5"><h3 className="text-xl">Boat and access</h3><p className="mt-2 text-sm leading-6">Confirm the exact departure point, crossing time, return plan, sea conditions and whether entrance fees are included. Ask about life jackets, boarding support and what happens if the boat cannot operate.</p></article>
          <article className="rounded-2xl border border-[var(--activity-dark)]/10 bg-white p-5"><h3 className="text-xl">Sun and sea</h3><p className="mt-2 text-sm leading-6">Bring water, sun protection and footwear suited to the landing and paths. If you are prone to motion sickness, seek personal advice and tell the operator before departure.</p></article>
          <article className="rounded-2xl border border-[var(--activity-dark)]/10 bg-white p-5"><h3 className="text-xl">Mobility and children</h3><p className="mt-2 text-sm leading-6">Boarding and paths may be uneven, and shade can be limited. Explain mobility needs in advance and keep children within reach near the water, boat and tortoise area.</p></article>
          <article className="rounded-2xl border border-[var(--activity-dark)]/10 bg-white p-5"><h3 className="text-xl">Price estimate</h3><p className="mt-2 text-sm leading-6">Our modelled estimate starts from US${ACTIVITY_FROM_PRICES.prisonIsland} per person. Boat type, group size, site entry, food and optional snorkelling can change the total. Ask for written inclusions.</p></article>
        </div>
      </section>
    </ActivityPageLayout>
  );
}
