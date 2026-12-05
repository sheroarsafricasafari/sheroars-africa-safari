import type { Metadata } from "next";
import ActivityPageLayout from "@/components/zanzibar/ActivityPageLayout";
import { ACTIVITY_FROM_PRICES } from "@/data/zanzibar";
import { buildMetadata } from "@/lib/seo";

const path = "/zanzibar/activities/jozani-forest";

export const metadata: Metadata = buildMetadata({
  title: "Jozani Forest Zanzibar: Red Colobus, Mangroves and Visit Tips",
  description: "Plan a ranger-led visit to Jozani Chwaka Bay National Park. Learn about Zanzibar red colobus monkeys, mangroves, trail time, costs and wildlife etiquette.",
  path,
  image: "/images/destinations/zanzibar.jpeg",
  absoluteTitle: true,
});

export default function JozaniForestPage() {
  return (
    <ActivityPageLayout
      slug="jozani-forest"
      theme="forest"
      hero={{
        title: "Jozani Forest: walk gently through Zanzibar’s green heart",
        subtitle: "Follow a ranger through forest and mangrove habitats, listen for birds and look for the island’s red colobus monkeys. This is a protected place with its own rules: wildlife sightings are never guaranteed, and visitors help by keeping a respectful distance.",
        image: "/images/destinations/zanzibar.jpeg",
        imageAlt: "Green forest and coastal vegetation on Zanzibar",
        chips: ["Ranger-led walk", "About 2 to 3 hours on site", `From US$${ACTIVITY_FROM_PRICES.jozaniForest} per person`, "Wildlife at a distance"],
      }}
      quickFacts={[
        { label: "Time", value: "About 2 to 3 hours on site, plus transfers" },
        { label: "Effort", value: "Easy walk; surfaces may be uneven" },
        { label: "Price", value: `Modelled estimate from US$${ACTIVITY_FROM_PRICES.jozaniForest} per person` },
        { label: "Best for", value: "Nature, wildlife and a change of pace" },
      ]}
      sections={[
        { id: "the-walk", label: "The walk" },
        { id: "wildlife", label: "Red colobus" },
        { id: "habitats", label: "Forest and mangroves" },
        { id: "practical", label: "Plan your visit" },
        { id: "faq", label: "FAQs" },
      ]}
      faqKey="jozani"
      related={[
        { title: "Paje and Jambiani", description: "Pair Jozani with the island’s east-coast beaches and villages.", href: "/zanzibar/paje-and-jambiani" },
        { title: "Zanzibar activities", description: "Compare experiences across the island.", href: "/zanzibar/activities" },
        { title: "Matemwe and Kigomani", description: "Explore a quieter north-east beach base.", href: "/zanzibar/matemwe-and-kigomani" },
      ]}
      ctaHeading="Add a forest morning to your island stay"
      attraction={{
        name: "Jozani Chwaka Bay National Park",
        description: "A guided nature visit in Zanzibar's protected forest and mangrove habitats, with opportunities to learn about endemic red colobus monkeys.",
        touristType: ["Nature lovers", "Families", "Wildlife watchers"],
        priceUsd: ACTIVITY_FROM_PRICES.jozaniForest,
      }}
    >
      <section id="the-walk" className="scroll-mt-32 space-y-5 leading-7">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--activity-mid)]">A guided visit in the south-east</p>
        <h2 className="text-3xl sm:text-4xl">A quieter counterpoint to the beach</h2>
        <p>Jozani Chwaka Bay National Park protects a mix of forest and mangrove habitat on Unguja. A visit with a ranger introduces the plants, wildlife and local conservation work, and often includes a forest trail and a boardwalk through mangroves. The route and access can change, so follow current park guidance.</p>
        <p>Most visitors allow about two to three hours on site. Transfers are additional: the journey depends on where you are staying, road conditions and the day’s schedule. Jozani can fit between Stone Town and the east coast, but avoid squeezing it into a tight connection or a day already filled with other activities.</p>
        <p>Take the walk at the pace of your group. Stay on marked paths, listen to your ranger and pause to notice sounds, shade and changes in vegetation. The forest is not a zoo, and a quiet, patient visit is more rewarding than trying to get close to every animal.</p>
      </section>

      <section id="wildlife" className="scroll-mt-32 mt-12 rounded-3xl bg-[var(--activity-dark)] p-6 text-white sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--activity-accent)]">A monkey found only on Unguja</p>
        <h2 className="mt-3 text-3xl text-white">Look for the Zanzibar red colobus</h2>
        <p className="mt-4 leading-7 text-white/85">The Zanzibar red colobus is endemic to Unguja, meaning this population is naturally found on the island. Visitors often see groups in the forest, but sightings are not guaranteed: animals move freely, and their behaviour and visibility change through the day.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl bg-white/10 p-5"><h3 className="text-xl text-white">Keep at least three metres away</h3><p className="mt-2 text-sm leading-6 text-white/80">Follow the ranger’s instructions and maintain a minimum distance of about three metres. If monkeys approach, give them room and do not reach out or surround them.</p></article>
          <article className="rounded-2xl bg-white/10 p-5"><h3 className="text-xl text-white">Let the ranger lead</h3><p className="mt-2 text-sm leading-6 text-white/80">Stay with your guide, speak quietly and do not feed or touch wildlife. Avoid flash photography and never leave food or rubbish on the trail.</p></article>
        </div>
      </section>

      <section id="habitats" className="scroll-mt-32 mt-12">
        <h2 className="text-3xl sm:text-4xl">Forest and mangrove are connected habitats</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl bg-[var(--activity-soft)] p-6">
            <h3 className="text-2xl">Inside the forest</h3>
            <p className="mt-3 text-sm leading-7">The forest supports plants, insects, birds and mammals, with shade and moisture that differ from the open beach. A ranger can help identify what you might otherwise walk past, from leaves and seeds to signs of animal movement.</p>
          </article>
          <article className="rounded-3xl bg-[var(--activity-soft)] p-6">
            <h3 className="text-2xl">Along the mangrove boardwalk</h3>
            <p className="mt-3 text-sm leading-7">Mangroves grow in the meeting place between land and sea. The boardwalk offers a way to observe the habitat without trampling roots or mud. Surfaces can be slippery after rain, so move carefully and stay on the walkway.</p>
          </article>
        </div>
      </section>

      <section id="practical" className="scroll-mt-32 mt-12">
        <h2 className="text-3xl sm:text-4xl">What to know before you go</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-[var(--activity-mid)]/20 bg-white p-5"><h3 className="text-xl">Comfort and clothing</h3><p className="mt-2 text-sm leading-6">Wear closed shoes with grip, light clothing and insect protection. Bring water and sun protection for the open sections; a small rain layer can help in changeable weather.</p></article>
          <article className="rounded-2xl border border-[var(--activity-mid)]/20 bg-white p-5"><h3 className="text-xl">Children and mobility</h3><p className="mt-2 text-sm leading-6">Children should stay beside their adult and follow the ranger’s wildlife guidance. Ask about trail distance, surfaces, steps, rest points and boardwalk access if anyone in your group has mobility needs.</p></article>
          <article className="rounded-2xl border border-[var(--activity-mid)]/20 bg-white p-5"><h3 className="text-xl">Timing and transfers</h3><p className="mt-2 text-sm leading-6">Early morning or late afternoon can feel more comfortable, but park access and animal activity vary. Confirm opening times, the transfer plan and your pickup point before travel.</p></article>
          <article className="rounded-2xl border border-[var(--activity-mid)]/20 bg-white p-5"><h3 className="text-xl">Price estimate</h3><p className="mt-2 text-sm leading-6">Our modelled estimate starts from US${ACTIVITY_FROM_PRICES.jozaniForest} per person. Ask whether the quote includes park fees, a ranger, private transport and any additional stop, and request the confirmed inclusions in writing.</p></article>
        </div>
        <p className="mt-5 rounded-2xl border border-[var(--activity-mid)]/20 bg-[var(--activity-soft)] p-5 text-sm leading-6">The best wildlife photograph is not worth disturbing an animal. Use a zoom lens if you have one, stay on the trail and accept that the forest sets the terms of every sighting.</p>
      </section>
    </ActivityPageLayout>
  );
}
