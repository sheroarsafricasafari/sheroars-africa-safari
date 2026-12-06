import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/inner/Breadcrumbs";
import FaqAccordion from "@/components/inner/FaqAccordion";
import JsonLd from "@/components/seo/JsonLd";
import PackagePriceCalculator from "@/components/tarangire/packages/PackagePriceCalculator";
import { ExperiencePackageCards, ExperienceSection, ReviewedLine } from "@/components/experiences/ExperienceComponents";
import GoldenHourSlider from "@/components/experiences/GoldenHourSlider";
import Container from "@/components/ui/Container";
import SmartImage from "@/components/ui/SmartImage";
import { experienceFaqs } from "@/data/faqs";
import { EXPERIENCES, EXPERIENCES_LAST_REVIEWED, getExperienceFromPrice } from "@/data/experiences";
import { getTarangirePackageBySlug } from "@/data/tarangire-packages";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";

const SEO_KEYWORDS = [
  "photography safari Tanzania",
  "Tanzania photographic safari",
  "wildlife photography Serengeti",
  "safari photography tips",
  "Great Migration photography",
  "Ngorongoro photography",
  "best time for safari photography",
] as const;

const path = "/experiences/photography-safaris";
const description = "Plan a Tanzania photography safari: private photographic vehicles, golden-hour planning, best months and parks, gear tips, and packages with prices by group size.";
const breadcrumbs = [
  { title: "Home", href: "/" },
  { title: "Experiences", href: "/experiences" },
  { title: "Photography safaris", href: path },
];
const photoExperience = EXPERIENCES.find((item) => item.slug === "photography-safaris");
const featuredSlugs = [
  "serengeti-ndutu-calving-photography-safari",
  "serengeti-migration-photography-safari",
  "tarangire-silale-baobab-photography-safari",
] as const;
const packageItems = featuredSlugs.map((slug) => getTarangirePackageBySlug(slug)).filter((item) => item !== undefined);

export const metadata: Metadata = buildMetadata({
  title: "Tanzania Photography Safaris: Vehicles, Light and Packages",
  description,
  path,
  image: "/images/destinations/serengeti/hero.webp",
  keywords: [...SEO_KEYWORDS],
});

function packageJsonLd() {
  return packageItems.map((item, index) => {
    const from = getExperienceFromPrice(item.slug);
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "TouristTrip",
        name: item.name,
        description: item.hook,
        itinerary: item.itinerary.map((day) => `Day ${day.day}: ${day.title}`).join("; "),
        ...(from === null ? {} : {
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: from,
            description: `From US$${from.toLocaleString("en-US")} per person sharing`,
          },
        }),
      },
    };
  });
}

export default function PhotographySafarisPage() {
  return (
    <main className="bg-[#111d22] text-white">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildFaqJsonLd(experienceFaqs.photoSafari)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Tanzania photography safari packages", itemListElement: packageJsonLd() }} />

      <section className="relative isolate flex min-h-[60svh] items-end overflow-hidden bg-[#111d22]">
        {/* IMAGE BRIEF: Long lens and bean bag at a vehicle window looking toward an open Serengeti horizon, no identifiable person. */}
        <SmartImage src="/images/destinations/serengeti/hero.webp" alt="Open Serengeti plains in low morning light" sizes="100vw" fill priority className="object-cover opacity-70" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#111d22] via-[#111d22]/60 to-[#111d22]/10" />
        <Container className="relative w-full pb-14 pt-32 md:pb-20">
          <Breadcrumbs items={breadcrumbs} tone="light" />
          <p className="mt-8 text-eyebrow text-amber-200">LIGHT, SPACE AND PATIENCE</p>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl leading-tight text-white sm:text-6xl">Tanzania photography safaris: vehicles, light and packages</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/85">A Tanzania photographic safari makes room for changing light, time in the field and responsible wildlife viewing. Compare the vehicle setup, seasonal routes, practical camera advice and modelled package prices before choosing.</p>
          <div className="mt-7 flex flex-wrap gap-2">{["Photographic 4x4", "Dawn and dusk drives", "Prices by group size", "No guaranteed sightings"].map((item) => <span key={item} className="rounded-full border border-white/30 bg-black/20 px-4 py-2 text-sm text-white">{item}</span>)}</div>
        </Container>
      </section>

      <ExperienceSection title="At a glance" eyebrow="PLAN THE SUBJECT AND THE SEASON" tone="forest">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Vehicle", "A maximum of three guests per photographic vehicle, with two recommended."],
            ["Larger groups", "Groups of four or six travel in two vehicles, so the per-person price does not fall as it does in a single vehicle."],
            ["Ndutu", "The listed calving-season trip is available in high and peak periods around January to March."],
            ["Northern Serengeti", "The migration photography trip is peak season only, July to October. Crossings are never guaranteed."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5"><h2 className="font-semibold text-white">{title}</h2><p className="mt-2 text-sm leading-6 text-white/80">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection id="vehicle" title="What makes a photographic vehicle different?" eyebrow="SPACE FOR A CAMERA, NOT A GUARANTEED SIGHTING" tone="forest">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 leading-7 text-white/85">
            <p>A photographic vehicle gives a small group more room to work with camera equipment and choose a viewing position. These new Serengeti packages limit each vehicle to three guests, and two guests are the recommended fit for more elbow room.</p>
            <p>The vehicle is planned with window seats, a pop-up roof for an open view and bean bags. A bean bag is a soft support that rests on a window frame or roof opening and steadies a long lens. It is usually more practical than setting up a tripod inside a moving vehicle.</p>
            <p>Your driver-guide is briefed to discuss photography priorities, position the vehicle with the light in mind where safe and appropriate, and turn the engine off at sightings when conditions allow. The plan follows park rules and animal welfare, not a request to crowd or disturb wildlife.</p>
            <p>Groups of four or six travel in two vehicles. This is important to understand before comparing prices: a larger group does not share one photographic vehicle, so the per-person price does not reduce in the same way as an ordinary private safari.</p>
            <p>A charging point may be available depending on the assigned vehicle. Confirm power outlets, charging arrangements, seat configuration and equipment storage for your exact dates.</p>
            {/* TODO(CONFIRM): Confirm availability and specification of charging points for the photographic vehicles. */}
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6">
            <h3 className="font-heading text-2xl text-white">Standard 4x4 or photographic 4x4?</h3>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[400px] text-left text-sm">
                <caption className="sr-only">Compare a standard safari vehicle with a photographic vehicle</caption>
                <thead><tr className="border-b border-white/20"><th scope="col" className="py-3 pr-4">Feature</th><th scope="col" className="py-3 pr-4">Standard private</th><th scope="col" className="py-3">Photography</th></tr></thead>
                <tbody className="text-white/80">
                  {[
                    ["Guest plan", "Package capacity", "Up to 3, 2 recommended"],
                    ["Gear space", "General day bags", "More camera space"],
                    ["Lens support", "Ask about the vehicle", "Bean bags included"],
                    ["Larger groups", "One vehicle if suitable", "Two vehicles for 4 or 6"],
                  ].map(([feature, standard, photography]) => <tr key={feature} className="border-b border-white/10"><th scope="row" className="py-3 pr-4 font-semibold text-white">{feature}</th><td className="py-3 pr-4">{standard}</td><td className="py-3">{photography}</td></tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </ExperienceSection>

      <ExperienceSection id="light" title="When is the best light for safari photography?" eyebrow="A DAY IN THE FIELD" tone="forest">
        <p className="mb-6 max-w-3xl leading-7 text-white/85">Golden hour means the softer light near sunrise and sunset. It can add warmth and shape, but cloud, dust, season and the direction of the animal all affect the result. The slider is an illustration, not a promised schedule.</p>
        <GoldenHourSlider />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            ["05:30, wake", "Get ready before the vehicle leaves. Early mornings can be cold, so keep a warm layer within reach."],
            ["06:00, depart", "Set out while the light is low. Your guide chooses the route around park conditions and current information."],
            ["09:30, breakfast", "Pause for breakfast or a confirmed bush breakfast. Use the break to drink water and check camera batteries."],
            ["Midday, rest and edit", "Strong overhead light is often a useful time to rest, back up images and charge equipment at camp."],
            ["15:30, depart", "Return to the field for late-afternoon light. Exact times vary with location and the confirmed itinerary."],
            ["18:30, back for dinner", "Return according to park rules and the day's route. A late drive may be possible only where permitted and confirmed."],
          ].map(([time, text]) => <article key={time} className="rounded-2xl border border-white/15 bg-white/10 p-5"><h3 className="font-semibold text-amber-200">{time}</h3><p className="mt-2 leading-7 text-white/85">{text}</p></article>)}
        </div>
      </ExperienceSection>

      <ExperienceSection id="where-when" title="Where and when can I photograph Tanzania?" eyebrow="SEASONAL PLANNING, NOT A WILDLIFE PROMISE" tone="forest">
        <p className="mb-5 max-w-3xl leading-7 text-white/85">The grid gives broad planning context only. Wildlife moves in response to natural conditions, park rules apply throughout the year, and no crossing or sighting is guaranteed.</p>
        <div className="overflow-x-auto rounded-2xl border border-white/15">
          <table className="w-full min-w-[980px] text-center text-xs">
            <caption className="sr-only">Broad month-by-month photography planning notes for five Tanzania locations and seasons</caption>
            <thead className="bg-white/10"><tr><th scope="col" className="sticky left-0 bg-[#192b2e] px-3 py-3 text-left">Place or season</th>{"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").map((month) => <th key={month} scope="col" className="px-2 py-3">{month}</th>)}</tr></thead>
            <tbody className="text-white/80">
              {[
                { place: "Serengeti", months: ["Ndutu", "Ndutu", "Ndutu", "Variable", "Variable", "Dry", "North", "North", "North", "North", "Variable", "Variable"] },
                { place: "Ngorongoro Crater", months: Array.from({ length: 12 }, () => "All year") },
                { place: "Tarangire", months: ["All year", "All year", "All year", "All year", "All year", "Dry", "Dry", "Dry", "Dry", "Dry", "All year", "All year"] },
                { place: "Lake Manyara", months: ["Forest", "Forest", "Forest", "Variable", "Variable", "Birdlife", "Birdlife", "Birdlife", "Birdlife", "Birdlife", "Variable", "Forest"] },
                { place: "Green season", months: ["Green", "Green", "Green", "Green", "Green", "Drier", "Drier", "Drier", "Drier", "Drier", "Green", "Green"] },
              ].map(({ place, months }) => <tr key={place} className="border-t border-white/10"><th scope="row" className="sticky left-0 bg-[#192b2e] px-3 py-4 text-left font-semibold text-white">{place}</th>{months.map((label, index) => <td key={`${place}-${index}`} className="px-2 py-4 leading-5">{label}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        {/* TODO(CONFIRM): Verify the month-by-month timing of wildlife events and seasonal conditions with local safari planners. */}
        <p className="mt-5 leading-7 text-white/85">The Great Migration moves. We plan around the herds' reported location for your month and are honest that no date can guarantee a river crossing. Read the <Link className="font-semibold text-amber-200 underline" href="/safaris/serengeti/great-migration">Great Migration guide</Link> for more seasonal context.</p>
      </ExperienceSection>

      <ExperienceSection id="gear" title="What camera gear should I bring?" eyebrow="A PRACTICAL, BRAND-FREE GUIDE" tone="forest">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Telephoto zoom", "A telephoto zoom gives reach for distant wildlife. A range around 100 to 400 mm or 150 to 600 mm can cover many situations, depending on your camera."],
            ["A second option", "A second body or a wide-to-standard zoom reduces lens changes and helps with landscapes or close encounters from a safe position."],
            ["Wide-angle lens", "A wide lens can show the setting, sky and landscape around an animal rather than only a close crop."],
            ["Power and memory", "Bring spare batteries, a power bank and more than one memory card. Remote camps may have limited power, so confirm charging before travel."],
            ["Dust protection", "Pack a blower, microfibre cloth and zip bags. Change lenses inside the vehicle with windows closed when practical."],
            ["Rain protection", "A rain cover protects equipment in wet weather. It is particularly useful in the green season."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5"><h3 className="font-heading text-xl text-white">{title}</h3><p className="mt-2 leading-7 text-white/80">{text}</p></article>)}
        </div>
        <div className="mt-5 rounded-2xl border border-amber-200/30 bg-amber-100/10 p-5">
          <h3 className="font-semibold text-amber-100">What can stay at home?</h3>
          <p className="mt-2 leading-7 text-white/85">Tripods are often awkward inside a vehicle. A bean bag is a simpler support for a long lens. Drones are generally not allowed in national parks without specific permission, so do not plan to fly one. Confirm rules with the relevant authorities before travel.</p>
          {/* TODO(CONFIRM): Confirm current drone restrictions and permit guidance with park authorities. */}
        </div>
      </ExperienceSection>

      <ExperienceSection id="settings" title="What camera settings should I start with?" eyebrow="SIMPLE STARTING POINTS" tone="forest">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Choose a high-quality file setting", "Use a high-quality image format your camera offers. This gives you more room to edit, but uses more storage."],
            ["Use continuous focus", "Continuous autofocus can help follow a moving animal. Practice before the trip so you know how it behaves."],
            ["Try burst mode", "A short burst can help capture a sequence of movement. Review images and delete carefully when you have a backup."],
            ["Use a suitable shutter speed", "A faster shutter helps freeze movement. A resting animal can tolerate a slower speed than a running animal or bird in flight."],
            ["Set an ISO limit you accept", "Higher ISO can help in low light but may add visible grain. Test a level you are comfortable with before you travel."],
            ["Learn back-button focus", "Separating focus from the shutter can help some photographers. It is optional, so practise with your own camera first."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-white/15 bg-white/10 p-5"><h3 className="font-semibold text-white">{title}</h3><p className="mt-2 leading-7 text-white/80">{text}</p></article>)}
        </div>
        <p className="mt-5 leading-7 text-white/85">These are starting points, not fixed settings. Your guide can help you adapt to the light and position, while you remain responsible for your equipment and safe movement in the vehicle.</p>
      </ExperienceSection>

      <ExperienceSection id="ethics" title="How do I photograph wildlife and people responsibly?" eyebrow="ETHICS COME FIRST" tone="forest">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-4 leading-7 text-white/85">
            <p>Never ask a driver to approach wildlife closer than is safe or permitted. Do not call, bait or use flash at animals. Keep voices low and do not stand in a way that blocks another vehicle's view.</p>
            <p>Follow your guide's directions, leave space for other visitors and accept that an animal may move away. A photograph is never more important than the animal's welfare or a safe, lawful viewing distance.</p>
            <p>Ask permission before photographing people, including during cultural visits. Respect a no, do not photograph children without a parent's permission and follow the host's guidance about cameras and payment.</p>
            <p>Tip fairly according to your budget and the service, and ask us for responsible-travel information while planning. Drones should not be flown in national parks without the required permissions.</p>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6">
            <h3 className="font-heading text-2xl text-white">Photography and cultural visits</h3>
            <p className="mt-3 leading-7 text-white/85">Read our practical pages before including a visit in your itinerary. Ask before every portrait and follow the host's photo rules.</p>
            <div className="mt-5 flex flex-col gap-3">
              <Link href="/day-trips/maasai-boma-cultural-tour" className="min-h-11 font-semibold text-amber-200 underline underline-offset-4">Read about the Maasai boma cultural tour</Link>
              <Link href="/day-trips/materuni-waterfalls-and-coffee" className="min-h-11 font-semibold text-amber-200 underline underline-offset-4">Explore Materuni waterfalls and coffee</Link>
              <p className="text-sm leading-6 text-white/80">Ask your planner for responsible-travel guidance for the specific visit and local host.</p>
            </div>
          </div>
        </div>
      </ExperienceSection>

      <ExperienceSection id="packages" title="Which photography safari should I choose?" eyebrow="FEATURED PHOTOGRAPHY PACKAGES" tone="forest">
        <p className="mb-6 max-w-3xl leading-7 text-white/85">These package records include day-by-day outlines, inclusions, exclusions and tiered estimates. Prices are modelled estimates from the package data, per person sharing in US dollars. The final quote confirms dates, suppliers and availability.</p>
        <div className="grid gap-6">
          {packageItems.map((item) => {
            const from = getExperienceFromPrice(item.slug);
            return (
              <article key={item.slug} id={item.slug} className="scroll-mt-28 rounded-3xl border border-white/15 bg-white p-5 text-earth shadow-card sm:p-8">
                <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
                  <div>
                    <p className="text-eyebrow text-terracotta">{item.duration} · {item.bestMonths}</p>
                    <h3 className="mt-2 font-heading text-3xl">{item.name}</h3>
                    <p className="mt-3 leading-7 text-muted">{item.hook}</p>
                    <p className="mt-4 font-semibold">{from === null ? "Ask us for current rates" : `From US$${from.toLocaleString("en-US")} per person sharing`}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.seasonsNote} Groups of four or six travel in two vehicles.</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div><h4 className="font-semibold">Included</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">{item.inclusions.map((entry) => <li key={entry}>{entry}</li>)}</ul></div>
                      <div><h4 className="font-semibold">Not included</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted">{item.exclusions.map((entry) => <li key={entry}>{entry}</li>)}</ul></div>
                    </div>
                  </div>
                  <div className="relative min-h-56 overflow-hidden rounded-2xl bg-sand">
                    {/* IMAGE BRIEF: Empty photographic vehicle window, bean bag and broad plains at sunrise. */}
                    <SmartImage src={item.cardImage} alt={item.cardAlt} sizes="(max-width: 1024px) 100vw, 40vw" fill className="object-cover" />
                  </div>
                </div>
                <details className="mt-6 rounded-2xl border border-earth/10 bg-cream p-4">
                  <summary className="min-h-11 cursor-pointer py-2 font-semibold text-earth">See the {item.days}-day itinerary</summary>
                  <ol className="mt-3 space-y-4">
                    {item.itinerary.map((day) => <li key={day.day} className="border-t border-earth/10 pt-4"><h4 className="font-semibold text-earth">Day {day.day}: {day.title}</h4><ul className="mt-2 space-y-2 text-sm leading-6 text-muted">{day.activities.map((activity) => <li key={`${activity.time}-${activity.text}`}><strong>{activity.time}:</strong> {activity.text}</li>)}</ul><p className="mt-2 text-sm text-muted">Overnight: {day.overnight}. Meals listed: {day.meals.join(", ") || "Confirm in the itinerary"}.</p></li>)}
                  </ol>
                </details>
                <div className="mt-6"><PackagePriceCalculator item={item} /></div>
              </article>
            );
          })}
        </div>
        <div className="mt-6 rounded-3xl border border-dashed border-white/40 bg-white/10 p-6">
          <p className="text-eyebrow text-amber-200">ASK US</p>
          <h3 className="mt-2 font-heading text-2xl text-white">Looking for a six-day Serengeti big cat photography safari?</h3>
          <p className="mt-3 max-w-3xl leading-7 text-white/85">The existing central Serengeti big cat record is four days and does not specify a photographic vehicle. We have not presented it as the six-day option. Ask us whether a route can be planned for your dates.</p>
          <Link href="/book?interest=Photography" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-amber-200 px-5 font-semibold text-[#111d22]">Ask about a big cat itinerary</Link>
        </div>
        <div className="mt-6"><ExperiencePackageCards slugs={["tarangire-silale-baobab-photography-safari"]} /></div>
      </ExperienceSection>

      <ExperienceSection id="compare" title="How do the photography packages compare?" eyebrow="CHOOSE BY SUBJECT" tone="forest">
        <div className="overflow-x-auto rounded-2xl border border-white/15">
          <table className="w-full min-w-[680px] text-left text-sm">
            <caption className="sr-only">Compare featured photographic safaris by subject, timing, duration and starting price</caption>
            <thead className="bg-white/10"><tr><th scope="col" className="px-4 py-3">Package</th><th scope="col" className="px-4 py-3">Subject</th><th scope="col" className="px-4 py-3">Best listed window</th><th scope="col" className="px-4 py-3">Length</th><th scope="col" className="px-4 py-3">From price</th></tr></thead>
            <tbody>
              {packageItems.map((item) => <tr key={item.slug} className="border-t border-white/10"><th scope="row" className="px-4 py-3 font-semibold">{item.name}</th><td className="px-4 py-3 text-white/80">{item.slug.includes("ndutu") ? "Ndutu and seasonal plains" : item.slug.includes("migration") ? "Northern Serengeti and river areas" : "Silale, baobabs and Tarangire"}</td><td className="px-4 py-3 text-white/80">{item.bestMonths}</td><td className="px-4 py-3 text-white/80">{item.days} days</td><td className="px-4 py-3 text-white/80">{getExperienceFromPrice(item.slug) === null ? "Ask us" : `US$${getExperienceFromPrice(item.slug)?.toLocaleString("en-US")} per person sharing`}</td></tr>)}
              <tr className="border-t border-white/10"><th scope="row" className="px-4 py-3 font-semibold">Serengeti big cats, requested role</th><td className="px-4 py-3 text-white/80">Central Serengeti</td><td className="px-4 py-3 text-white/80">Ask us</td><td className="px-4 py-3 text-white/80">Six days, not found</td><td className="px-4 py-3 text-white/80">Ask us</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-7 text-white/85">A photographic vehicle costs more per person than a full vehicle because fewer guests share it. Two guests are the recommended balance; groups of four or six require two vehicles. Compare the accommodation tier, travel season and transfer details alongside the price.</p>
      </ExperienceSection>

      <ExperienceSection id="cost" title="How much does a photography safari cost?" eyebrow="FROM PRICES ARE FROM THE PACKAGE DATA" tone="forest">
        <p className="max-w-3xl leading-7 text-white/85">The Ndutu package starts from the lowest available high-season group estimate, while the northern Serengeti package is peak season only. The package calculators show how the modelled per-person rate varies by tier, season and group size. Exact dates and supplier availability determine the written quote.</p>
        <p className="mt-4 max-w-3xl leading-7 text-white/85">Cost reflects trip length, accommodation, park and conservation fees, transfers or flights, and the smaller photographic vehicle. Groups of four or six use two vehicles. The price is per person sharing, not a guarantee of a particular sighting or crossing.</p>
        <Link href="/safaris/packages?style=Photography&park=Serengeti" className="mt-5 inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 font-semibold text-white">Browse photography packages</Link>
      </ExperienceSection>

      <ExperienceSection id="people" title="Can I photograph people and culture?" eyebrow="ASK FIRST, EVERY TIME" tone="forest">
        <p className="max-w-3xl leading-7 text-white/85">Yes, when people want to be photographed and the host agrees. Ask before every image, respect a refusal and follow the rules at cultural visits. Learn about the <Link href="/day-trips/maasai-boma-cultural-tour" className="font-semibold text-amber-200 underline">Maasai boma cultural tour</Link> and <Link href="/day-trips/materuni-waterfalls-and-coffee" className="font-semibold text-amber-200 underline">Materuni coffee visit</Link> before adding either to your route.</p>
        <p className="mt-4 leading-7 text-white/85">For ethical wildlife viewing, never call, bait or flash at animals. Do not block other vehicles, pressure a driver to approach closely or fly a drone without required permission. Read the site's <Link href="/travel-guide/responsible-tourism" className="font-semibold text-amber-200 underline">responsible travel guidance</Link>.</p>
      </ExperienceSection>

      <ExperienceSection id="faq" title="Photography safari questions" eyebrow="FREQUENTLY ASKED QUESTIONS" tone="forest">
        <FaqAccordion items={[...experienceFaqs.photoSafari]} />
      </ExperienceSection>

      <section className="bg-[#0a1418] py-14 md:py-20">
        <Container className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="text-eyebrow text-amber-200">PLAN YOUR LIGHT, THEN YOUR LENS</p><h2 className="mt-2 max-w-3xl font-heading text-3xl text-white sm:text-4xl">Choose the subject, then shape your days around it</h2><p className="mt-4 max-w-2xl leading-7 text-white/80">Tell us your month, group size, camera priorities and preferred accommodation tier. We will confirm route details and package availability before you book.</p><div className="mt-5"><ReviewedLine date={EXPERIENCES_LAST_REVIEWED} /></div></div>
          <div className="flex flex-wrap gap-3"><Link href="/book?interest=Photography" className="inline-flex min-h-12 items-center rounded-full bg-amber-200 px-6 font-semibold text-[#111d22]">Plan this journey</Link><a href={siteConfig.whatsappUrlWithMessage("Hello, I am interested in a Tanzania photography safari.")} className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold text-white">Ask a question</a></div>
        </Container>
      </section>
    </main>
  );
}
