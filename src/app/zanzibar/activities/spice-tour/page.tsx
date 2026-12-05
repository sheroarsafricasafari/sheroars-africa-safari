import type { Metadata } from "next";
import SpiceGrid from "@/components/zanzibar/SpiceGrid";
import ActivityPageLayout from "@/components/zanzibar/ActivityPageLayout";
import { ACTIVITY_FROM_PRICES } from "@/data/zanzibar";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/activities/spice-tour";

export const metadata: Metadata = buildMetadata({
  title: "Zanzibar Spice Tour: Farm Visits, Aromas and Seasonal Advice",
  description: "Plan a Zanzibar spice farm visit with a local guide. Learn what grows, how spices are used, what a tour costs and how to visit respectfully.",
  path,
  image: "/images/destinations/zanzibar.jpeg",
  absoluteTitle: true,
});

export default function SpiceTourPage() {
  return (
    <ActivityPageLayout
      slug="spice-tour"
      theme="spice"
      hero={{
        title: "Zanzibar spice tour: follow the scent to its source",
        subtitle: "Walk a working farm with a local guide, notice how leaves, bark, roots and pods differ, and learn how familiar flavours enter Swahili cooking. The plants and harvests change through the year, so a good visit is curious rather than staged.",
        image: "/images/destinations/zanzibar.jpeg",
        imageAlt: "Tropical plants and spice-growing landscape on Zanzibar",
        chips: ["Guided farm walk", "About 3 to 4 hours", `From US$${ACTIVITY_FROM_PRICES.spiceFarm} per person`, "Seasonal plants"],
      }}
      quickFacts={[
        { label: "Time", value: "About 3 to 4 hours, plus transfers" },
        { label: "Effort", value: "Easy; farm paths can be uneven" },
        { label: "Price", value: `Modelled estimate from US$${ACTIVITY_FROM_PRICES.spiceFarm} per person` },
        { label: "Best for", value: "Food lovers, families and curious walkers" },
      ]}
      sections={[
        { id: "farm-visit", label: "The farm visit" },
        { id: "spices", label: "Plants and aromas" },
        { id: "season", label: "Seasonal notes" },
        { id: "practical", label: "Plan your visit" },
        { id: "responsible", label: "Visit respectfully" },
        { id: "faq", label: "FAQs" },
      ]}
      faqKey="spice"
      related={[
        { title: "Stone Town", description: "Add architecture, food and history to your island stay.", href: "/zanzibar/stone-town" },
        { title: "Zanzibar activities", description: "Compare experiences by time, coast and interest.", href: "/zanzibar/activities" },
        { title: "Matemwe and Kigomani", description: "Explore a quieter north-east beach base.", href: "/zanzibar/matemwe-and-kigomani" },
      ]}
      ctaHeading="Make room for a slower, more sensory Zanzibar day"
      attraction={{
        name: "Zanzibar spice farm tour",
        description: "A guided visit to a working spice farm on Unguja, introducing seasonal plants and their use in local cooking.",
        touristType: ["Food lovers", "Families", "Culture seekers"],
        priceUsd: ACTIVITY_FROM_PRICES.spiceFarm,
      }}
    >
      <section id="farm-visit" className="scroll-mt-32 space-y-5 leading-7">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--activity-mid)]">A walk, not a spice museum</p>
        <h2 className="text-3xl sm:text-4xl">Meet the plants where they grow</h2>
        <p>A spice-farm visit is a guided walk through a cultivated landscape. A farm host may point out a familiar scent in a leaf, show how a root grows beneath the soil or explain what part of a tree is used. It is an outdoor experience, not a guaranteed display of every spice on this page.</p>
        <p>Cloves have a special place in Zanzibar’s agricultural history, but the visit can include fruit trees, herbs and other crops as well. What is visible depends on the farm, its current work and the time of year. Ask your guide how plants are grown and used, and leave room for the answers to vary between farms and families.</p>
        <p>Many tours combine the walk with fruit tasting or a simple demonstration. A meal may be available by arrangement, but it is not automatically included. Ask what the visit includes, how long the drive takes and whether the price covers transport before confirming.</p>
      </section>

      <section id="spices" className="scroll-mt-32 mt-12">
        <div className="mb-6 max-w-3xl space-y-4">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--activity-mid)]">Smell, look, then ask</p>
          <h2 className="text-3xl sm:text-4xl">Eleven plants to meet along the way</h2>
          <p className="leading-7">Open a card to learn what part of each plant is used, how it is commonly described and what a visitor may encounter. Harvest windows are indicative; a farm guide is the best person to explain what is ready on the day.</p>
        </div>
        <SpiceGrid />
        <p className="mt-5 rounded-2xl border border-[var(--activity-mid)]/20 bg-[var(--activity-soft)] p-5 text-sm leading-6"><strong>Seasonal harvest note:</strong> cloves are often harvested roughly July to September, and vanilla pods may be visible around September to December. These are broad windows, not a promise of ripe crops. Nutmeg, cinnamon, pepper and other plants vary with the farm, weather and growing cycle.</p>
      </section>

      <section id="season" className="scroll-mt-32 mt-12 grid gap-5 md:grid-cols-2">
        <article className="rounded-3xl bg-[var(--activity-dark)] p-6 text-white">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--activity-accent)]">A seasonal farm</p>
          <h2 className="mt-3 text-2xl text-white">There is no single “spice season”</h2>
          <p className="mt-3 text-sm leading-7 text-white/85">Different plants flower and fruit at different times. A visit outside a particular harvest window can still be worthwhile: leaves, bark, roots and growing habits all tell part of the story. Set expectations around learning rather than seeing every spice in its finished form.</p>
        </article>
        <article className="rounded-3xl border border-[var(--activity-mid)]/20 bg-white p-6">
          <h2 className="text-2xl">What the weather changes</h2>
          <p className="mt-3 text-sm leading-7">Mornings are often more comfortable for a walk. After rain, some paths can be muddy or slippery; in hotter weather, shade and drinking water matter. Confirm the farm is open for your date, wear shoes with grip and ask whether the route has places to pause.</p>
        </article>
      </section>

      <section id="practical" className="scroll-mt-32 mt-12">
        <h2 className="text-3xl sm:text-4xl">Plan a comfortable visit</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl bg-[var(--activity-soft)] p-5"><h3 className="text-xl">Time and transfers</h3><p className="mt-2 text-sm leading-6">Allow about three to four hours including a drive from Stone Town, with more time for a longer transfer, meal or relaxed pace. Travel from beach areas depends on your coast and exact meeting point.</p></article>
          <article className="rounded-2xl bg-[var(--activity-soft)] p-5"><h3 className="text-xl">Clothing and comfort</h3><p className="mt-2 text-sm leading-6">Choose light clothing that covers shoulders and knees, closed shoes or sandals with grip, a hat and drinking water. Tell the organiser about mobility needs, allergies or food requirements in advance.</p></article>
          <article className="rounded-2xl bg-[var(--activity-soft)] p-5"><h3 className="text-xl">Children and mobility</h3><p className="mt-2 text-sm leading-6">Many farm visits are gentle, but paths may be uneven, exposed to sun or difficult after rain. Ask about shade, rest stops, toilets and whether the route suits your group.</p></article>
          <article className="rounded-2xl bg-[var(--activity-soft)] p-5"><h3 className="text-xl">Budget and inclusions</h3><p className="mt-2 text-sm leading-6">Our displayed rate is a modelled estimate from US${ACTIVITY_FROM_PRICES.spiceFarm} per person, not a live supplier offer. Transport, farm contribution, tasting, lunch and group size can affect the final written quote.</p></article>
        </div>
      </section>

      <section id="responsible" className="scroll-mt-32 mt-12 rounded-3xl border border-[var(--activity-mid)]/20 bg-[var(--activity-soft)] p-6 sm:p-8">
        <h2 className="text-3xl">Visit with curiosity and care</h2>
        <ul className="mt-5 grid gap-3 text-sm leading-6 sm:grid-cols-2">
          <li className="rounded-xl bg-white p-4">Ask before picking leaves, flowers or fruit; a plant may be part of a crop or demonstration.</li>
          <li className="rounded-xl bg-white p-4">Buying spices or crafts is optional. Compare products and agree on a price before purchase.</li>
          <li className="rounded-xl bg-white p-4">Ask permission before photographing hosts, workers or private spaces.</li>
          <li className="rounded-xl bg-white p-4">Check your home country’s customs rules before packing plants, seeds or food products.</li>
        </ul>
        <p className="mt-5 text-sm leading-6">A thoughtful visit supports the people who choose to host and gives you more than a shopping stop: it offers a chance to learn how food, farming and seasonal work connect.</p>
      </section>
    </ActivityPageLayout>
  );
}
