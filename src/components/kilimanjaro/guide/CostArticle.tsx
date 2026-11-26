import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import CostEstimator from "./CostEstimator";
import TipCalculator from "@/components/kilimanjaro/crew/TipCalculator";
import Callout from "@/components/inner/Callout";
import { EXCLUSIONS_COMMON, INCLUSIONS_COMMON, PACKAGES, TIER_ROWS, getPrice } from "@/data/kilimanjaro-packages";
import { VISITOR_INSURANCE_COPY } from "@/data/zanzibar";
import { PARK_FEE_TOTALS } from "@/data/kilimanjaro";
import { calculateCrewTips } from "@/lib/tips";

const toc = [
  { id: "price-estimator", label: "Price estimator" },
  { id: "what-price-covers", label: "What the price covers" },
  { id: "park-fees", label: "Park fees" },
  { id: "price-factors", label: "What changes the price" },
  { id: "tips", label: "Tipping guide" },
  { id: "compare-quotes", label: "Compare quotes" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "How much does a Kilimanjaro climb cost?", answer: "The cost depends on route, length, season, group size, comfort tier and included services. Use the estimator to see listed package prices, then request a written quote for your dates." },
  { question: "Are park fees included in the package price?", answer: "The written quote should identify which park fees and permits are included. Ask the operator to confirm the amount for your exact itinerary and any later government fee changes." },
  { question: "How much should I tip the crew?", answer: "Use the calculator as a planning range based on days and crew counts. It estimates the whole-group amount and divides by climbers. Tips are not a compulsory fixed charge." },
  { question: "Does the package price include flights?", answer: "International flights are not included in the listed package data. Check every inclusion and exclusion in the written quote before booking." },
];

const examples = [
  { climbers: 1, crew: { leadGuides: 1, assistantGuides: 0, cooks: 1, porters: 3 } },
  { climbers: 2, crew: { leadGuides: 1, assistantGuides: 0, cooks: 1, porters: 6 } },
  { climbers: 4, crew: { leadGuides: 1, assistantGuides: 1, cooks: 2, porters: 12 } },
  { climbers: 6, crew: { leadGuides: 1, assistantGuides: 1, cooks: 2, porters: 18 } },
];

const packagesForExamples = ["machame-7-day", "lemosho-8-day"];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function CostArticle() {
  return (
    <ArticleLayout
      title="Cost of climbing Kilimanjaro"
      path="/kilimanjaro/guide/cost-of-climbing-kilimanjaro"
      eyebrow="BUDGET, FEES AND WHAT IS INCLUDED"
      summary="Understand the main parts of a Kilimanjaro quote, compare package prices from the existing data and estimate a crew-tip range without treating it as a fixed fee."
      readTime="10 min read"
      image="/images/kilimanjaro/routes/machame/camp-midrange.webp"
      imageAlt="A mountain camp on the Kilimanjaro climb"
      takeaways={[
        "Route length, group size, season and comfort tier affect the listed package price.",
        "A written quote should clearly state park fees, services, exclusions and supplements.",
        "The tip calculator uses per-crew-member daily guidance for a whole-group estimate.",
        "Compare the itinerary and safety arrangements, not price alone.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
        { label: "Kilimanjaro Porters Assistance Project", href: "https://kiliporters.org/" },
      ]}
    >
      <section id="price-estimator" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Estimate your package price</h2>
        <p className="mt-4 text-base leading-8 text-muted">This estimator reads the route, itinerary, season, tier and group-size price tables already used by the package pages. It helps you compare the same product choices, but it does not replace a date-specific quote. Choose your route and itinerary first, then compare the comfort level and group-size options.</p>
        <div className="not-prose mt-6"><CostEstimator /></div>
      </section>

      <section id="what-price-covers" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">What a climb price needs to explain</h2>
        <p className="mt-4 text-base leading-8 text-muted">A Kilimanjaro climb is a supported, multi-day expedition rather than a simple trail permit. The price may account for park access, guide and crew arrangements, food, camp equipment, transfers, accommodation before or after the mountain and the logistics that move supplies between camps. What is included varies by operator and package, so use the written quote as the source of truth.</p>
        <p className="mt-4 text-base leading-8 text-muted">The shared package data for this site deliberately describes several services as confirmed in your written itinerary. That is more useful than promising a generic list that may not match your route, season or comfort tier. Before paying, ask for a line-by-line confirmation of services and any items supplied by you.</p>
        <Callout className="mt-5" variant="note">{VISITOR_INSURANCE_COPY}</Callout>
        <div className="not-prose mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Included or confirmed in writing</h3><ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">{INCLUSIONS_COMMON.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-forest">+</span>{item}</li>)}</ul></div>
          <div className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Common exclusions to check</h3><ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">{EXCLUSIONS_COMMON.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-terracotta">-</span>{item}</li>)}</ul></div>
        </div>
        <div className="not-prose mt-6 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-forest text-white"><tr><th className="p-3">Package area</th><th className="p-3">Mid-range</th><th className="p-3">Luxury</th></tr></thead>
            <tbody>{TIER_ROWS.map((row) => <tr key={row.area} className="border-t border-sand"><th scope="row" className="p-3 font-semibold text-earth">{row.area}</th><td className="p-3 leading-6 text-muted">{row.mid}</td><td className="p-3 leading-6 text-muted">{row.lux}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">Items can differ by package. If a service is important to you, get its inclusion, level and any extra charge in writing rather than relying on a verbal summary.</p>
      </section>

      <section id="park-fees" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Park fees are one part of the total</h2>
        <p className="mt-4 text-base leading-8 text-muted">Kilimanjaro National Park fees are a significant part of a climb budget, but a fee total is not the same as the full package price. The table shows the route-duration totals maintained in the existing Kilimanjaro data. These are planning references, not a substitute for confirming the current government schedule and the exact fee treatment in your quote.</p>
        <div className="not-prose mt-5 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-forest text-white"><tr><th className="p-3">Itinerary reference</th><th className="p-3">Listed park-fee total</th></tr></thead>
            <tbody>{PARK_FEE_TOTALS.map((item) => <tr key={item.label} className="border-t border-sand"><th scope="row" className="p-3 font-medium text-earth">{item.label}</th><td className="p-3 text-muted">{formatPrice(item.usd)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">The data lists totals for specified route and day combinations. It does not list a separate fee breakdown for every package length.</p>
      </section>

      <section id="price-factors" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">What changes the price?</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            ["Route and days", "Longer itineraries use additional park days, food and logistics. An extra day can also give more time for gradual acclimatisation."],
            ["Group size", "A private group shares some logistics. In the listed pricing table the per-person cost changes with group size; confirm how your actual party is priced."],
            ["Season", "The package data has peak and green price columns. The listed green-season price is not a promise that weather or availability will be favorable."],
            ["Comfort tier", "Mid-range and Luxury are separate price options. The written quote should explain exactly which comfort and service features apply."],
            ["Room or tent arrangements", "A single supplement may apply when you request private accommodation. Ask which nights and facilities the supplement covers."],
            ["Extensions and personal costs", "Flights, visas, insurance, equipment, tips, drinks and optional extensions may sit outside the climb package."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}
        </div>
        <h3 className="mt-8 font-heading text-2xl text-earth">A quick price-table cross-check</h3>
        <p className="mt-3 text-base leading-8 text-muted">For a simple comparison, the current data includes a Machame 7-day package and a Lemosho 8-day package in both comfort tiers and seasons. The figures below come directly from the same package price function as the estimator. They are shown as examples, not as a promised quote for a future date.</p>
        <div className="not-prose mt-4 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-sand text-earth"><tr><th className="p-3">Example</th><th className="p-3">Peak mid-range, 2 climbers</th><th className="p-3">Green mid-range, 2 climbers</th></tr></thead>
            <tbody>{packagesForExamples.map((slug) => {
              const pkg = PACKAGES.find((item) => item.slug === slug);
              if (!pkg) throw new Error(`Missing package data for ${slug}.`);
              return <tr key={slug} className="border-t border-sand"><th scope="row" className="p-3 font-medium text-earth">{pkg.name}</th><td className="p-3 text-muted">{formatPrice(getPrice(pkg, "midRange", "peak", 2))} per person</td><td className="p-3 text-muted">{formatPrice(getPrice(pkg, "midRange", "green", 2))} per person</td></tr>;
            })}</tbody>
          </table>
        </div>
      </section>

      <section id="tips" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Budget for crew tips thoughtfully</h2>
        <p className="mt-4 text-base leading-8 text-muted">Tipping is a personal decision, and these ranges are guidance rather than a compulsory fee. The daily rate is per crew member. Estimate each role&apos;s rate once for each person in that role and each climb day; add the role totals for the whole group, then divide by the number of climbers. Do not multiply every role rate by every climber.</p>
        <p className="mt-4 text-base leading-8 text-muted">The example model uses one lead guide, one cook and three porters per climber for one or two climbers. At four climbers, the model adds an assistant guide and a second cook; at six, it keeps those role counts and increases porters to three per climber. Your actual crew arrangement can differ, so use the editable crew counts in the calculator and ask how tips are shared.</p>
        <div className="not-prose mt-5 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="bg-forest text-white"><tr><th className="p-3">Climbers</th><th className="p-3">Example crew</th><th className="p-3">7-day estimate per climber</th></tr></thead>
            <tbody>{examples.map(({ climbers, crew }) => {
              const estimate = calculateCrewTips(7, climbers, crew);
              return <tr key={climbers} className="border-t border-sand"><th scope="row" className="p-3 font-medium text-earth">{climbers}</th><td className="p-3 text-muted">{crew.leadGuides} lead guide, {crew.assistantGuides} assistant guides, {crew.cooks} cooks, {crew.porters} porters</td><td className="p-3 text-muted">${Math.round(estimate.perClimberLow)} to ${Math.round(estimate.perClimberHigh)}</td></tr>;
            })}</tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">The calculator&apos;s extra staff roles use provisional guideline ranges. Confirm who is included in your crew, and read the complete <Link href="/kilimanjaro/guide/tipping-guide" className="font-semibold text-terracotta underline">Kilimanjaro tipping guide</Link> before planning a distribution.</p>
        <div className="not-prose mt-6"><TipCalculator compact /></div>
      </section>

      <section id="compare-quotes" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Compare quotes line by line</h2>
        <p className="mt-4 text-base leading-8 text-muted">A cheaper headline price can reflect a shorter itinerary, a smaller service scope or different accommodation. A higher price does not automatically mean better safety or service. Compare the same route and number of days where possible, then check the details that matter for your climb.</p>
        <ol className="mt-4 grid gap-3">
          {[
            "The exact route, day count, camps, summit night plan and sleeping altitudes.",
            "Park fees, permits, taxes, transfers, hotel nights, meals and drinking-water arrangements.",
            "Guide and crew arrangements, porter-load policy, health checks and emergency procedures.",
            "Sleeping arrangements, rental equipment, single supplements and any optional services.",
            "Payment schedule, cancellation terms, date changes and what happens if the climb changes.",
            "Whether tips, flights, visa, insurance, personal gear and drinks are outside the quoted total.",
          ].map((item, index) => <li key={item} className="flex gap-4 rounded-2xl border border-sand bg-white p-4 text-sm leading-6 text-muted"><span className="font-heading text-xl text-terracotta">0{index + 1}</span>{item}</li>)}
        </ol>
        <p className="mt-4 text-base leading-8 text-muted">Ask for unclear statements to be rewritten in the quote. Keep a copy of the itinerary and terms you accepted. If you have not decided on a route, compare <Link href="/kilimanjaro/routes" className="font-semibold text-terracotta underline underline-offset-4">route profiles</Link> before you compare only the price.</p>
      </section>
    </ArticleLayout>
  );
}
