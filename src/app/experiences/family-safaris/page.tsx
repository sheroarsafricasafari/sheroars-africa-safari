import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import PackagePriceCalculator from "@/components/tarangire/packages/PackagePriceCalculator";
import { ExperiencePackageCards, ExperienceSection, ReviewedLine } from "@/components/experiences/ExperienceComponents";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import { experienceFaqs } from "@/data/faqs";
import { EXPERIENCES_LAST_REVIEWED, getExperienceFromPrice, getExperiencePackageCard } from "@/data/experiences";
import { getTarangirePackageBySlug } from "@/data/tarangire-packages";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

const ChooserByAge = dynamic(() => import("@/components/experiences/FamilyTools").then((module) => module.ChooserByAge), {
  loading: () => <div className="min-h-72 rounded-3xl bg-white/70" aria-busy="true" aria-label="Loading age planning tool" />,
});
const SpottersChecklist = dynamic(() => import("@/components/experiences/FamilyTools").then((module) => module.SpottersChecklist), {
  loading: () => <div className="min-h-72 rounded-3xl bg-white/70" aria-busy="true" aria-label="Loading wildlife checklist" />,
});

const SEO_KEYWORDS = [
  "family safari Tanzania",
  "Tanzania safari with kids",
  "best age for safari",
  "family safari packages",
  "Tanzania safari with children",
  "kid friendly safari Tanzania",
  "family safari Serengeti",
] as const;

const path = "/experiences/family-safaris";
const description = "Plan a family safari in Tanzania: best parks by child age, pacing, private vehicles, child fees, health basics, family packages with prices and itineraries.";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Experiences", href: "/experiences" },
  { title: "Family safaris", href: path },
];
const featuredSlugs = [
  "tarangire-family-adventure-safari",
  "lake-manyara-adventure-culture-safari",
  "lake-manyara-overnight-escape",
  "manyara-and-ngorongoro-2-day-safari",
  "6-day-northern-serengeti-mara-river-safari",
] as const;
const leadPackage = getTarangirePackageBySlug("tarangire-family-adventure-safari");

export const metadata: Metadata = buildMetadata({
  title: "Family Safaris in Tanzania: Best Parks, Ages, Packages and Prices",
  description,
  path,
  image: "/images/Experiences/family.jpg",
  keywords: [...SEO_KEYWORDS],
});

function packageJsonLd() {
  return featuredSlugs.flatMap((slug, index) => {
    const packageCard = getExperiencePackageCard(slug);
    if (!packageCard) return [];
    const from = getExperienceFromPrice(slug);
    const item = leadPackage?.slug === slug ? leadPackage : null;
    return [{
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "TouristTrip",
        name: packageCard.title,
        description: packageCard.summary,
        ...(item ? { itinerary: item.itinerary.map((day) => `Day ${day.day}: ${day.title}`).join("; ") } : {}),
        ...(from === null ? {} : { offers: { "@type": "Offer", priceCurrency: "USD", price: from, description: `From US$${from.toLocaleString("en-US")} per person sharing` } }),
      },
    }];
  });
}

export default function FamilySafarisPage() {
  const fourPersonLow = leadPackage ? leadPackage.pricing.tiers?.comfort.low?.[4] : undefined;
  const fourPersonPeak = leadPackage ? leadPackage.pricing.tiers?.comfort.peak?.[4] : undefined;
  const prices = featuredSlugs.map(getExperienceFromPrice).filter((value): value is number => value !== null);
  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildFaqJsonLd(experienceFaqs.familySafari)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Family safari packages in Tanzania", itemListElement: packageJsonLd() }} />

      <section className="relative isolate flex min-h-[60svh] items-end overflow-hidden bg-[#c4a74b] text-white">
        {/* IMAGE BRIEF: Field notebook, binoculars and a small sun hat beside a safari vehicle, no children shown. */}
        <SmartImage src="/images/Experiences/family.jpg" alt="Binoculars and a field notebook ready for a Tanzania family safari" sizes="100vw" fill priority className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#183b31]/95 via-[#416141]/45 to-[#c3a84f]/10" />
        <Container className="relative w-full pb-14 pt-32 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <p className="mt-8 text-eyebrow text-amber-100">SUNNY, PLAYFUL, FIELD-NOTEBOOK</p>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl leading-tight text-white sm:text-6xl">Family safaris in Tanzania: wild days that work for every age</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/90">A good family safari depends on pacing, parks that suit your children&apos;s ages and a vehicle that gives your group flexibility. This guide helps you compare choices without guesswork, from short drives and room requests to package prices.</p>
          <div className="mt-7 flex flex-wrap gap-2">{["Private vehicle options", "Plans by age", "Short game drives", "Pools and space by request"].map((item) => <span key={item} className="rounded-full border border-white/35 bg-black/15 px-4 py-2 text-sm">{item}</span>)}</div>
        </Container>
      </section>

      <ExperienceSection title="At a glance" eyebrow="A FAMILY FIELD GUIDE" tone="sand">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Best ages", "Many families start comparing safari plans from about age five. Younger children may be possible with careful planning."],
            ["Park ideas", "Tarangire, Lake Manyara and Ngorongoro can suit shorter northern routes; Serengeti transfers can take longer."],
            ["Drive length", "Shorter morning drives and a midday rest can help younger travellers manage the day."],
            ["From price", prices.length ? `From US$${Math.min(...prices).toLocaleString("en-US")} per person sharing. Children's rates vary.` : "Ask us for current package estimates."],
            ["Plan ahead", "Check school-holiday dates, room types and child policies early, especially if a particular property matters."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h2 className="font-semibold text-earth">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}
        </div>
        {/* TODO(CONFIRM): Confirm the general starting age guidance and park suitability by age with the safari team. */}
      </ExperienceSection>

      <ExperienceSection id="age" title="What is the best age for a safari with children?" eyebrow="AGE IS ONE PART OF THE PLAN">
        <p className="max-w-3xl leading-7 text-muted">There is no single age that makes a safari right for every child. Many families find that school-age children can enjoy the rhythm, while younger travellers may need a private vehicle, familiar routines and shorter outings. Camp age rules vary, so we check each stay before quoting.</p>
        <div className="mt-6"><ChooserByAge /></div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            ["Tarangire and Ngorongoro", "A northern-circuit plan may work for families who are comfortable with the drive and early start. Ask about the daily schedule, rest time and any age rules for activities."],
            ["Lake Manyara", "Forest and lakeshore habitats can add variety to a shorter route. Confirm the season, access and the time needed to reach the park from your accommodation."],
            ["Ndutu in season", "The southern plains can involve longer transfers and a seasonal itinerary. Discuss whether the route and daily routine suit the children travelling."],
            ["Central and northern Serengeti", "These areas can require more road or flight logistics and time in the vehicle. Check the travel days, camp rules and the children's comfort with longer drives."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
        {/* TODO(CONFIRM): Confirm all age guidance for park activities, Ndutu, central Serengeti and northern Serengeti with the safari team. */}
      </ExperienceSection>

      <ExperienceSection id="vehicle" title="Why does a private vehicle matter for families?" eyebrow="SET YOUR OWN FAMILY PACE" tone="sand">
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-earth/10 bg-white p-6">
            <p className="text-eyebrow text-terracotta">PRIVATE VEHICLE</p>
            <h3 className="mt-2 font-heading text-2xl text-earth">More room to adapt the day</h3>
            <p className="mt-3 leading-7 text-muted">Your group can discuss toilet breaks, snacks, naps and whether to return to camp early. The guide can explain what is happening in a way that suits the children, while following park rules and the confirmed route.</p>
            <p className="mt-3 leading-7 text-muted">A private vehicle can cost more overall than sharing with other travellers. For a family, sharing that vehicle within the group may make the per-person cost more practical, depending on group size and package.</p>
          </article>
          <article className="rounded-3xl border border-earth/10 bg-white p-6">
            <p className="text-eyebrow text-terracotta">SHARED VEHICLE</p>
            <h3 className="mt-2 font-heading text-2xl text-earth">A schedule shared with others</h3>
            <p className="mt-3 leading-7 text-muted">A shared departure may cost less, but the timing and stops need to work for everyone in the vehicle. Ask about group size, seat arrangement, child age rules and whether the itinerary allows flexibility.</p>
            <p className="mt-3 leading-7 text-muted">Neither arrangement guarantees a sighting. Choose based on budget, the children&apos;s needs and the type of day that will feel comfortable for your family.</p>
          </article>
        </div>
      </ExperienceSection>

      <ExperienceSection id="day" title="What does a family safari day look like?" eyebrow="KEEP THE DAY PREDICTABLE">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            ["Ages 5 to 7, a gentle outline", ["Breakfast without a rush gives everyone time to get ready.", "A shorter morning game drive of about two to three hours can leave space for a return to camp.", "A long lunch and rest, perhaps near a pool if the accommodation has one, helps break up the day.", "Choose a short afternoon outing or an activity at camp, subject to availability.", "Eat early and keep the evening calm; a stargazing stop depends on the camp and conditions."]],
            ["Ages 8 to 12, a flexible outline", ["Begin with breakfast and a morning game drive, with breaks as needed.", "Discuss a picnic or lodge lunch and the route before the day begins.", "Rest, swim where facilities and supervision allow, or use time for a notebook activity.", "Choose an afternoon drive if the group still has energy.", "Return in time for dinner and follow the guide's advice about moving around after dark."]],
          ].map(([title, steps]) => <article key={title as string} className="rounded-3xl border border-earth/10 bg-white p-6"><h3 className="font-heading text-2xl text-earth">{title as string}</h3><ol className="mt-4 space-y-3 text-sm leading-6 text-muted">{(steps as string[]).map((step) => <li key={step}>{step}</li>)}</ol></article>)}
        </div>
        <div className="mt-5 rounded-2xl border border-earth/10 bg-white p-5 leading-7 text-muted"><strong className="text-earth">Why consider two nights in one place?</strong> Staying at least two nights can reduce packing and check-in time, helping children settle into a familiar room and routine. It is not a rule; the best number of nights depends on the route and your available days.</div>
      </ExperienceSection>

      <ExperienceSection id="packages" title="Which family safari packages can we compare?" eyebrow="ROUTES AND PRICES FROM PACKAGE DATA" tone="sand">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          {leadPackage ? (
            <article className="overflow-hidden rounded-3xl border border-earth/10 bg-white shadow-card">
              <div className="relative h-64 bg-sand">
                {/* IMAGE BRIEF: A vehicle, binoculars or a landscape detail that suggests family travel, no children shown. */}
                <SmartImage src={leadPackage.cardImage} alt={leadPackage.cardAlt} sizes="(max-width: 1024px) 100vw, 60vw" fill className="object-cover" />
              </div>
              <div className="p-5 sm:p-7">
                <p className="text-eyebrow text-terracotta">{leadPackage.duration} · {leadPackage.pace} pace</p>
                <h3 className="mt-2 font-heading text-3xl text-earth">{leadPackage.name}</h3>
                <p className="mt-3 leading-7 text-muted">{leadPackage.hook}</p>
                <p className="mt-4 font-semibold text-earth">From US${leadPackage.pricing.priceFrom.toLocaleString("en-US")} per person sharing. Children&apos;s rates vary and are quoted separately.</p>
                <h4 className="mt-6 font-semibold text-earth">Included in this package record</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">{leadPackage.inclusions.map((item) => <li key={item}>{item}</li>)}</ul>
                <h4 className="mt-5 font-semibold text-earth">Not included</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">{leadPackage.exclusions.map((item) => <li key={item}>{item}</li>)}</ul>
                <details className="mt-6 rounded-2xl border border-earth/10 bg-cream p-4">
                  <summary className="min-h-11 cursor-pointer py-2 font-semibold text-earth">See the complete day-by-day outline</summary>
                  <ol className="mt-3 space-y-4">{leadPackage.itinerary.map((day) => <li key={day.day} className="border-t border-earth/10 pt-4"><h5 className="font-semibold text-earth">Day {day.day}: {day.title}</h5><ul className="mt-2 space-y-2 text-sm leading-6 text-muted">{day.activities.map((activity) => <li key={`${activity.time}-${activity.text}`}><strong>{activity.time}:</strong> {activity.text}</li>)}</ul><p className="mt-2 text-sm text-muted">Overnight: {day.overnight}.</p></li>)}</ol>
                </details>
                <div className="mt-6"><PackagePriceCalculator item={leadPackage} /></div>
              </div>
            </article>
          ) : null}
        </div>
        <div className="mt-8"><ExperiencePackageCards slugs={featuredSlugs.slice(1, 4)} /></div>
        <article className="mt-6 rounded-3xl border border-dashed border-earth/25 bg-white p-6">
          <p className="text-eyebrow text-terracotta">OLDER CHILDREN, DETAILS TO CONFIRM</p>
          <h3 className="mt-2 font-heading text-2xl text-earth">A Serengeti option with more time on the route</h3>
          <p className="mt-3 leading-7 text-muted">The existing northern Serengeti package is six days, but age suitability and detailed family arrangements are not confirmed in its record. Ask us to check current camp rules, travel times and whether the route fits your children.</p>
          <Link href="/safaris/serengeti/packages/6-day-northern-serengeti-mara-river-safari" className="mt-4 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Review the six-day Serengeti package record</Link>
          {/* TODO(CONFIRM): Confirm the suggested minimum age for long Serengeti drives with the safari team. */}
        </article>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6">
            <h3 className="font-heading text-2xl text-earth">Short outings if you are based in Arusha</h3>
            <p className="mt-3 leading-7 text-muted">A day trip can be a lower-commitment way to add a nature or cultural activity before or after a safari. Check driving time, walking requirements and age suitability before choosing.</p>
            <div className="mt-4 flex flex-col gap-2">{[
              ["/day-trips/arusha-national-park", "Explore Arusha National Park"],
              ["/day-trips/lake-duluti-canoeing", "See Lake Duluti canoeing"],
              ["/day-trips/materuni-waterfalls-and-coffee", "Plan Materuni waterfalls and coffee"],
            ].map(([href, label]) => <Link key={href} href={href} className="min-h-11 font-semibold text-terracotta underline underline-offset-4">{label}</Link>)}</div>
          </article>
          <article className="rounded-3xl bg-white p-6">
            <h3 className="font-heading text-2xl text-earth">Add a beach stay</h3>
            <p className="mt-3 leading-7 text-muted">Zanzibar can give the family time to slow down after mainland travel. Beach access, tide, water conditions and room facilities vary, so check the exact property and follow local swimming advice.</p>
            <div className="mt-4 flex flex-wrap gap-3"><Link href="/zanzibar/packages#zanzibar-beach-break" className="min-h-11 rounded-full border border-earth/20 px-4 py-2 font-semibold text-earth">Compare the Beach Break</Link><Link href="/zanzibar/packages#zanzibar-north-coast-escape" className="min-h-11 rounded-full border border-earth/20 px-4 py-2 font-semibold text-earth">Compare the North Coast Escape</Link><Link href="/zanzibar/where-to-stay" className="min-h-11 rounded-full border border-earth/20 px-4 py-2 font-semibold text-earth">Choose where to stay</Link></div>
            {/* TODO(CONFIRM): Verify family swimming guidance by coast and current tide conditions. */}
          </article>
        </div>
      </ExperienceSection>

      <ExperienceSection id="fees-rooms" title="What should families ask about child fees and rooms?" eyebrow="CONFIRM THE DETAILS BEFORE YOU PAY">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4 leading-7 text-muted">
            <p>Park fees for children may be lower than adult fees, but the amount depends on age bands and current rules. We do not print a child price without checking the rules for the trip dates. Share every child&apos;s age so the quote can show the correct amount.</p>
            <p>Lodges set their own room-sharing, child meal and minimum-age policies. A family room or interconnecting room is not guaranteed until the exact property confirms it. Ask whether meals can be served early and whether a pool has supervision or fencing.</p>
            <p>Walking safaris, night drives and balloon flights can have age or safety limits. Ask the activity provider for its current rules before adding an activity. If something is not included in the written package, treat it as an optional extra.</p>
          </div>
          <aside className="rounded-3xl bg-sand p-6">
            <h3 className="font-heading text-2xl text-earth">Questions to ask the lodge</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-6 text-muted">{["What is the minimum age for each room and activity?", "Are family rooms or connecting rooms available?", "Is the pool fenced and supervised?", "Is babysitting offered, and what are the arrangements?", "Can meals be served around the children's routine?", "What medical support is available nearby?"].map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Two rooms", "Separate rooms can offer quiet and privacy, if the layout and connecting access suit the family."],
            ["Family tent", "A tent may have separate sleeping spaces, but check capacity, bathroom layout and safety details."],
            ["Family suite", "A suite may keep everyone together. Confirm exact beds, occupancy and whether the property can provide it."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
        {/* TODO(CONFIRM): Confirm child park-fee wording, activity age limits, room policies and health-support claims before publication. */}
      </ExperienceSection>

      <ExperienceSection id="safety" title="What health and safety basics should families plan for?" eyebrow="CALM, PRACTICAL PREPARATION" tone="sand">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Ask a clinician early", "Malaria risk exists in many safari areas. Speak with your doctor or a travel clinic well before travel about prevention and routine immunisations for each family member."],
            ["Sun, water and food", "Bring hats and sun protection, drink safe bottled water and choose freshly prepared hot meals. Ask about suitable insect repellent for children."],
            ["Follow vehicle rules", "Stay seated and follow the guide's instructions while the vehicle is moving. The guide will explain where it is safe to stand or use the roof opening."],
            ["Evenings at camp", "Some lodges are unfenced or have wildlife nearby. Follow escort rules after dark and keep children with an adult."],
            ["Pack for small needs", "Bring a basic first-aid kit, personal essentials and travel insurance with medical cover. Ask your insurer what is covered in remote areas."],
            ["Travel documents", "A child travelling with one parent or without both parents may need a signed consent letter. Confirm requirements with your airline and the relevant Tanzanian embassy."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
        {/* TODO(CONFIRM): Confirm current entry-document requirements for minors before publication. */}
      </ExperienceSection>

      <ExperienceSection id="engagement" title="How can we keep children engaged on safari?" eyebrow="SMALL ROLES MAKE THE DRIVE THEIR OWN">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Choose a role", "One child can be a spotter, another a mapmaker or bird counter. Switch roles when attention fades."],
            ["Use a checklist", "A shared list gives children something to look for between sightings. Every animal is a possibility, never a promise."],
            ["Bring binoculars", "A child-sized or shared pair can help everyone look from a safe, seated position."],
            ["Keep a notebook", "Draw tracks, write a question or record a favourite landscape during the quiet parts of the day."],
            ["Ask for a story", "Invite the guide to explain animal behaviour or the park landscape in age-appropriate language."],
            ["Pack quiet games", "Small games and familiar snacks help during longer transfers. Follow the guide's advice about eating in wildlife areas."],
            ["Build early interest", "Begin with a short drive and a simple wildlife goal, rather than expecting a long first outing."],
            ["Balance screens and rest", "Agree on screen time before the trip and keep evenings flexible for sleep after early starts."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection id="checklist" title="What wildlife might the family look for?" eyebrow="A CHECKLIST FOR THE DRIVE" tone="sand">
        <p className="mb-5 max-w-3xl leading-7 text-muted">Use the checklist as a playful prompt, not a promise. Animals and birds vary by location and season, and no sighting is guaranteed.</p>
        <SpottersChecklist />
      </ExperienceSection>

      <ExperienceSection id="cost" title="How much does a family safari cost?" eyebrow="CHILD RATES ARE QUOTED SEPARATELY">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4 leading-7 text-muted">
            <p>Family safari prices depend on nights, the vehicle size, accommodation tier, child policies and season. A private vehicle shared within one family can be good value per person compared with separate arrangements, but the total depends on the group and route.</p>
            <p>The package prices below are from prices per person sharing from the existing package data. They are adult sharing estimates, not children&apos;s prices. We quote your family after checking ages, room occupancy and fees for the exact travel dates.</p>
            <p>Ask what is included before comparing totals. Park fees, transfers, meals, optional activities and room types can differ. The written quote should identify each included service and any extra.</p>
          </div>
          <aside className="rounded-3xl bg-forest p-6 text-white">
            <h3 className="font-heading text-2xl text-white">Lead package, four travellers</h3>
            {fourPersonLow !== undefined ? <p className="mt-4 leading-7 text-white/85">Comfort, low season: US${fourPersonLow.toLocaleString("en-US")} per person sharing for four travellers.</p> : null}
            {fourPersonPeak !== undefined ? <p className="mt-2 leading-7 text-white/85">Comfort, peak season: US${fourPersonPeak.toLocaleString("en-US")} per person sharing for four travellers.</p> : null}
            <p className="mt-4 text-sm leading-6 text-white/75">These rates are for adult sharing. Children&apos;s rates differ; we quote your family exactly.</p>
          </aside>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{featuredSlugs.slice(0, 3).map((slug) => <article key={slug} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-semibold text-earth">{slug.replaceAll("-", " ")}</h3><p className="mt-2 text-sm leading-6 text-muted">{getExperienceFromPrice(slug) === null ? "Ask us for current package details." : `From US$${getExperienceFromPrice(slug)?.toLocaleString("en-US")} per person sharing. Children's rates vary.`}</p></article>)}</div>
      </ExperienceSection>

      <ExperienceSection id="season" title="When is the best time for a family safari?" eyebrow="MATCH THE WEATHER TO YOUR ROUTE" tone="sand">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["June to October", "Dryer conditions can make some roads easier and wildlife viewing rewarding, but the period can be busy and afternoons warm."],
            ["School holidays", "Christmas and July to August are popular travel periods. Check accommodation early if you need particular room arrangements."],
            ["Green periods", "November and March to May can be quieter and greener, with rain affecting tracks and some accommodation availability."],
            ["January to March", "The calving season may interest older children, but animal events and predator sightings are never guaranteed."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-earth/10 bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></article>)}
        </div>
        <p className="mt-5 leading-7 text-muted">Zanzibar is warm through the year, but tide, weather, swimming conditions and activities vary. Check the beach and accommodation details for the exact dates.</p>
      </ExperienceSection>

      <ExperienceSection id="links" title="Compare parks and practical family trip guides" eyebrow="CONTINUE PLANNING">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["/experiences", "Compare all safari experiences"],
            ["/safaris/tarangire", "Plan Tarangire"],
            ["/safaris/lake-manyara", "Plan Lake Manyara"],
            ["/safaris/ngorongoro", "Plan Ngorongoro"],
            ["/safaris/serengeti", "Plan the Serengeti"],
            ["/day-trips", "Compare day trips"],
            ["/zanzibar/packages", "Compare Zanzibar packages"],
            ["/plan-your-safari", "Build a family itinerary"],
          ].map(([href, label]) => <Link key={href} href={href} className="flex min-h-14 items-center rounded-2xl border border-earth/10 bg-white p-4 font-semibold text-earth underline decoration-terracotta underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">{label}</Link>)}
        </div>
        <div className="mt-5 flex flex-wrap gap-3"><Link href="/safaris/packages?style=Family" className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">Filter safari packages for families</Link><Link href="/book?type=Safari" className="inline-flex min-h-11 items-center rounded-full border border-earth/20 px-5 font-semibold text-earth">Ask for a family quote</Link></div>
      </ExperienceSection>

      <ExperienceSection id="faq" title="Family safari questions" eyebrow="FREQUENTLY ASKED QUESTIONS" tone="sand">
        <FaqAccordion items={[...experienceFaqs.familySafari]} />
      </ExperienceSection>

      <section className="bg-[#183b31] py-14 text-white md:py-20">
        <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="text-eyebrow text-amber-100">TELL US THE AGES</p><h2 className="mt-2 max-w-3xl font-heading text-3xl text-white sm:text-4xl">We will plan the pace around your family</h2><p className="mt-4 max-w-2xl leading-7 text-white/85">Share the ages, travel dates, room preferences and what the children enjoy. We will help compare routes and confirm current accommodation and activity rules.</p><div className="mt-5"><ReviewedLine date={EXPERIENCES_LAST_REVIEWED} /></div></div>
          <div className="flex flex-wrap gap-3"><Link href="/book?type=Safari&interest=Family" className="inline-flex min-h-12 items-center rounded-full bg-amber-100 px-6 font-semibold text-earth">Plan a family safari</Link><a href={siteConfig.whatsappUrlWithMessage("Hello, I am planning a family safari in Tanzania.")} className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold text-white">Ask a question</a></div>
        </Container>
      </section>
    </main>
  );
}
