import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import InlineGuideCta from "./InlineGuideCta";
import { FAILURE_CAUSES, ODDS_LEVERS, OUR_SUMMIT_RECORD, SUCCESS_BY_DAYS_RANGES, SUCCESS_BY_ROUTE_RANGES, SUCCESS_NOTICE } from "@/data/kilimanjaro-success";

const toc = [
  { id: "what-rate-means", label: "What a success rate means" },
  { id: "days", label: "Reported rates by days" },
  { id: "routes", label: "Reported rates by route" },
  { id: "why-people-turn-back", label: "Why climbers turn back" },
  { id: "what-helps", label: "What helps" },
  { id: "operator-claims", label: "Questions to ask" },
];

const faqs = [
  { question: "What is the success rate for Kilimanjaro?", answer: "There is no audited public figure. Operators quote different ranges using different definitions and time periods. Treat reported rates as context, not a prediction of your own result." },
  { question: "Which route has the highest summit success rate?", answer: "Longer itineraries often report higher rates, but the data is not independently audited and routes are not directly comparable. Prioritize a suitable itinerary and safe operator practices." },
  { question: "Does being fit guarantee reaching Uhuru Peak?", answer: "No. Fitness can help with sustained walking, but it does not prevent altitude illness or guarantee a summit. Your guide may make a descent decision for safety." },
  { question: "How can I improve my chances?", answer: "Consider a longer itinerary, walk slowly, follow your guide's advice, eat and drink steadily, and report symptoms honestly. These steps do not guarantee a summit." },
];

function rangeLabel(low: number, high: number) {
  if (low === 0) return `Up to ${high}%`;
  if (low === high) return `About ${high}%`;
  return `${low} to ${high}%`;
}

export default function SuccessRatesArticle() {
  return (
    <ArticleLayout
      title="Kilimanjaro Success Rates: What the Numbers Really Mean"
      path="/kilimanjaro/guide/success-rates"
      eyebrow="UNDERSTAND THE CLAIM, NOT JUST THE PERCENTAGE"
      summary="Why Kilimanjaro summit rates are difficult to compare, what operators commonly report by route and itinerary length, and how to ask better questions without treating a statistic as a prediction."
      readTime="10 min read"
      image="/images/kilimanjaro/zones-summit.jpg"
      imageAlt="The upper slopes and summit of Kilimanjaro"
      takeaways={[
        "There is no independently audited public success-rate figure for all Kilimanjaro climbs.",
        "Operators use different time periods, samples and definitions of reaching the summit.",
        "Longer itineraries are commonly reported with higher summit rates, but the figures are unverified.",
        "No checklist or calculator can predict an individual climber's outcome.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Kilimanjaro Porters Assistance Project", href: "https://kiliporters.org/" },
        { label: "UIAA: Medical advice for climbers", href: "https://www.theuiaa.org/mountain-medicine/" },
      ]}
      ctaTitle="Choose a climb for the whole journey."
      ctaDescription="Compare route length, acclimatisation time and the operator's safety plan before choosing an itinerary."
      ctaPrimary={{ label: "Compare Kilimanjaro routes", href: "/kilimanjaro/routes" }}
    >
      <p className="mb-7 text-lg leading-8 text-earth">“What are my chances of reaching the summit?” is a fair question. The honest answer is that there is no single verified number that can predict how one climber will do.</p>

      <section id="what-rate-means" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">What does a Kilimanjaro success rate mean?</h2>
        <p className="mt-4 text-base leading-8 text-muted">A reported rate is a proportion of climbers counted by a particular operator, over a particular period, using that operator&apos;s definition of success. Some count reaching the crater rim, while others mean Uhuru Peak. Reports may omit climbers who changed plans, descended early or never began the route. Without consistent definitions and independent audits, figures cannot be compared as if they were measured the same way.</p>
        <div className="not-prose mt-5 rounded-2xl border border-gold/50 bg-gold/10 p-5"><p className="font-semibold text-earth">{SUCCESS_NOTICE}</p><p className="mt-2 text-sm leading-6 text-muted">These ranges describe what is commonly quoted by operators. They are not verified outcome data and do not estimate your personal chance.</p></div>
        <p className="mt-4 text-base leading-8 text-muted">A useful discussion should specify the dates covered, number of climbers, route and day count, what counted as a summit, and whether every departure was included.</p>
      </section>

      <section id="days" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Commonly reported ranges by itinerary length</h2>
        <p className="mt-3 text-base leading-8 text-muted">Operators generally report higher rates for longer itineraries, which allow more time for gradual ascent. The following figures are unverified reported ranges, not independently measured results.</p>
        <div className="not-prose mt-5 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="p-4 text-left text-sm text-muted">{SUCCESS_NOTICE}</caption>
            <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Climb days</th><th scope="col" className="p-4">Commonly quoted range</th><th scope="col" className="p-4">Visual reference only</th></tr></thead>
            <tbody>{SUCCESS_BY_DAYS_RANGES.map((item) => <tr key={item.days} className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">{item.days} days</th><td className="p-4 text-muted">{item.label}</td><td className="p-4"><div role="img" aria-label={`${item.label}, operator-reported and unverified`} className="h-3 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-terracotta" style={{ width: `${item.high}%` }} /></div><span className="sr-only">{rangeLabel(item.low, item.high)}</span></td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">The bars simply visualize the upper end of each quoted range. They are not a forecast or a personalized probability.</p>
      </section>

      <section id="routes" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Commonly quoted figures by route</h2>
        <p className="mt-3 text-base leading-8 text-muted">Route labels alone do not describe the full itinerary. Compare the number of days, sleeping-altitude profile, acclimatisation walks and the operator&apos;s safety procedures.</p>
        <ul className="not-prose mt-5 grid gap-3 sm:grid-cols-2">{SUCCESS_BY_ROUTE_RANGES.map((item) => <li key={item.route} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{item.route}</h3><p className="mt-2 text-sm leading-6 text-muted">{item.label}</p><p className="mt-2 text-xs font-semibold uppercase tracking-wide text-terracotta">Operator-reported, unverified</p></li>)}</ul>
        <p className="mt-4 text-sm leading-6 text-muted">See the <Link href="/kilimanjaro/routes" className="font-semibold text-terracotta underline">route comparison</Link> and compare the actual climb durations before deciding.</p>
      </section>

      <section id="why-people-turn-back" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Why climbers may not reach Uhuru Peak</h2>
        <p className="mt-3 text-base leading-8 text-muted">Not reaching the summit is not a personal failure. A climber may turn back because continuing is unsafe or because their body, conditions or circumstances call for a different decision.</p>
        <ul className="not-prose mt-4 grid gap-3 sm:grid-cols-2">{FAILURE_CAUSES.map((cause) => <li key={cause} className="rounded-xl border border-sand bg-white p-4 text-sm leading-6 text-earth">{cause}</li>)}</ul>
        <p className="mt-4 text-base leading-8 text-muted">Altitude illness can affect fit and experienced people. A guide&apos;s decision to descend takes priority over reaching a landmark. Read the <Link href="/kilimanjaro/guide/altitude-sickness" className="font-semibold text-terracotta underline">altitude sickness guide</Link> and ask how symptoms are monitored.</p>
      </section>

      <section id="what-helps" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">What can support a safer climb?</h2>
        <p className="mt-3 text-base leading-8 text-muted">These habits support preparation and communication. None guarantees a summit, and a checklist cannot replace your guide&apos;s decisions or personal medical advice.</p>
        <ul className="not-prose mt-4 grid gap-3 sm:grid-cols-2">{ODDS_LEVERS.map((lever) => <li key={lever.id} className="rounded-xl border border-sand bg-white p-4 text-sm leading-6 text-earth">{lever.label}</li>)}</ul>
        <div className="mt-5 grid gap-3 sm:grid-cols-2"><Link href="/kilimanjaro/guide/training-and-fitness" className="rounded-xl border border-sand bg-white p-4 font-semibold text-terracotta underline">Build a gradual training plan</Link><Link href="/kilimanjaro/guide/how-hard-is-kilimanjaro" className="rounded-xl border border-sand bg-white p-4 font-semibold text-terracotta underline">Understand how hard the climb is</Link></div>
      </section>

      <section id="operator-claims" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Questions to ask an operator</h2>
        <ol className="mt-4 grid gap-3">{[
          "What period and number of climbers does this figure cover?",
          "Does “success” mean reaching the crater rim or Uhuru Peak?",
          "Are all departures and all climbers included in the calculation?",
          "How many days does the quoted rate refer to, and what is the sleeping-altitude profile?",
          "What happens if I have symptoms or need to descend?",
          "Can you explain your health checks, guide-to-climber arrangements and evacuation plan?",
        ].map((question, index) => <li key={question} className="flex gap-4 rounded-2xl border border-sand bg-white p-4 text-sm leading-6 text-muted"><span className="font-heading text-xl text-terracotta">{index + 1}.</span>{question}</li>)}</ol>
        {OUR_SUMMIT_RECORD ? <p className="mt-5 text-sm leading-6 text-muted">Our recorded period: {OUR_SUMMIT_RECORD.period}; {OUR_SUMMIT_RECORD.reachedUhuru} reached Uhuru Peak and {OUR_SUMMIT_RECORD.reachedRim} reached the crater rim out of {OUR_SUMMIT_RECORD.climbers}. Method: {OUR_SUMMIT_RECORD.method}.</p> : <p className="mt-5 text-sm leading-6 text-muted">We do not publish an in-house summit-rate claim without a verified, countable record and a clear method.</p>}
        <InlineGuideCta title="Compare the itinerary, not only the statistic" description="Ask us about route length, acclimatisation days and the safety plan for your climb." href="/plan-your-safari?type=kilimanjaro" label="Plan a climb" />
      </section>
    </ArticleLayout>
  );
}
