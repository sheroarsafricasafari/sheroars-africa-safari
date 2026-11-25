import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import InlineGuideCta from "./InlineGuideCta";
import FeeTable from "./permits/FeeTable";
import ParkFeeCalculator from "./permits/ParkFeeCalculator";
import VisaTypes from "./permits/VisaTypes";
import VisaRoutePicker from "./permits/VisaRoutePicker";
import PaperworkTimeline from "./permits/PaperworkTimeline";
import DocumentsChecklist from "./permits/DocumentsChecklist";
import { OFFICIAL_IMMIGRATION_URL, PERMITS_LAST_CHECKED } from "@/data/kilimanjaro-permits";
import Callout from "@/components/inner/Callout";

const toc = [
  { id: "permit", label: "Do you need a permit?" },
  { id: "park-fees", label: "Park fees" },
  { id: "calculator", label: "Fee calculator" },
  { id: "who-pays", label: "Who pays what" },
  { id: "fee-changes", label: "Why fees change" },
  { id: "visa", label: "Tanzania visa" },
  { id: "visa-picker", label: "Visa route picker" },
  { id: "entry", label: "Entry requirements" },
  { id: "timeline", label: "Paperwork timeline" },
  { id: "documents", label: "Documents checklist" },
  { id: "arrival-money", label: "Money on arrival" },
];

const faqs = [
  { question: "Do I need a permit to climb Kilimanjaro?", answer: "There is no permit you buy yourself. Every climb goes through a registered operator with a licensed guide, and your operator arranges park registration and fees at the gate." },
  { question: "How much are the park fees?", answer: "For foreign adults, the published rates including VAT include $82.60 a day for conservation, $59 a camping night or $70.80 a hut night on Marangu, and a $23.60 rescue fee per climb. A seven-day camping calculation is $955.80 per climber before any package-specific details.", href: "/kilimanjaro/guide/permits-park-fees-and-visas#calculator", linkLabel: "Use the park fee calculator" },
  { question: "Are park fees included in your price?", answer: "Yes. Our package prices include park and crew fees. Visa fees, insurance and tips are separate, and the written quote confirms your itinerary's inclusions." },
  { question: "Do park fees change?", answer: "Yes, published park fees can be revised. Your written quote should reflect the schedule that applies to your dates; check the current official sources before paying." },
  { question: "How do I get a Tanzania visa?", answer: "Most travellers apply online through the official Tanzania Immigration portal several weeks before travel, or may be eligible for a visa on arrival. Requirements vary by nationality, so confirm the current rule for your passport with the official source.", href: OFFICIAL_IMMIGRATION_URL, linkLabel: "Check Tanzania Immigration" },
  { question: "How much is the visa?", answer: "Typical figures are $50 for many ordinary single-entry visas and $100 for a US citizen's multiple-entry visa. Fees and eligibility can change, so confirm directly with Tanzania Immigration before paying.", href: OFFICIAL_IMMIGRATION_URL, linkLabel: "Check current visa details" },
  { question: "Do I need a yellow fever certificate?", answer: "It may be required if you arrive from or transit through a country with yellow-fever risk. Check the current country list and your itinerary with an official health source before travel.", href: "/kilimanjaro/faq#travel", linkLabel: "Read travel questions" },
  { question: "Is the same visa valid for Zanzibar?", answer: "Zanzibar is part of Tanzania, so the Tanzania visa applies. Zanzibar may also require separate visitor insurance for non-resident visitors; check the current rule before travel." },
];

export default function PermitsArticle() {
  return (
    <ArticleLayout
      title="Kilimanjaro Permits, Park Fees and Tanzania Visas Explained (2026 and 2027)"
      path="/kilimanjaro/guide/permits-park-fees-and-visas"
      eyebrow="PARK FEES AND ENTRY PAPERWORK"
      summary="How Kilimanjaro permits work, what the park charges per day, who pays, how to get a Tanzania visa, entry requirements and a printable documents checklist."
      readTime="11 min read"
      image="/images/kilimanjaro/routes/machame/hero-sky.jpg"
      imageAlt="Mount Kilimanjaro beneath a clear morning sky"
      takeaways={[
        "There is no separate Kilimanjaro permit you buy yourself; your operator arranges park formalities.",
        "Park fees are a significant part of a climb price and depend on route and duration.",
        "Check visa requirements for your passport several weeks before travel.",
        "Your passport needs at least six months of validity and a blank page.",
        "Confirm changing fees and entry rules with official sources.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
        { label: "Tanzania Immigration Department", href: OFFICIAL_IMMIGRATION_URL },
      ]}
      ctaTitle="We handle the permits. You bring the passport."
      ctaDescription="Share your dates and passport nationality when planning, and we will confirm the climb arrangements and what you need to prepare."
      ctaPrimary={{ label: "Plan a climb", href: "/plan-your-safari?type=kilimanjaro" }}
    >
      <p className="mb-8 text-lg leading-8 text-earth">Three things have to be right before you climb: the park fees are paid, your guide and operator are registered, and your visa and passport are in order. We handle the first two. The third is yours.</p>

      <section id="permit" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Do you need a Kilimanjaro permit?</h2>
        <p className="mt-4 text-base leading-8 text-muted">You cannot climb Kilimanjaro independently. Every climber must go through a registered operator and be accompanied by a licensed guide. The operator arranges the park fees, your registration at the gate and the climb logistics. There is no separate permit that you buy yourself.</p>
        <div className="not-prose my-5 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">What we arrange</h3><p className="mt-2 text-sm leading-6 text-muted">Operator registration, park fees and gate formalities are organized through your climb booking.</p></article>
          <article className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">What you provide</h3><p className="mt-2 text-sm leading-6 text-muted">Send the passport details requested at booking and bring your original travel documents. Climbers register at the gate and sign in and out at camps.</p></article>
        </div>
        <p className="text-sm leading-6 text-muted">The minimum climber age is 10. Ask us about route and package suitability for your party.</p>
        <ol className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
          {["Choose your route and dates.", "Share the requested passport details.", "Your operator prepares registration and park arrangements.", "Meet the guide team and complete gate formalities."].map((step, index) => <li key={step} className="flex gap-3 rounded-xl bg-white p-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">{index + 1}</span><span className="text-sm leading-6 text-earth">{step}</span></li>)}
        </ol>
      </section>

      <section id="park-fees" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Park fees, explained</h2>
        <p className="mt-4 text-base leading-8 text-muted">The published foreign-adult schedule includes an 18 percent VAT. Conservation is charged by day, camping and hut fees by night, and rescue once per climb. The fees contribute to park conservation and access, camps and rescue services. A daily fee for each crew member is also charged and is included in our package price.</p>
        <div className="mt-5"><FeeTable /></div>
        <p className="mt-4 text-base leading-8 text-muted">On a camping route, each additional climb day adds about $141.60 to this estimate: one conservation day at $82.60 and one camping night at $59.00. Longer routes may have different accommodation nights.</p>
      </section>

      <section id="calculator" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Estimate fees for an itinerary</h2>
        <p className="mt-3 text-base leading-8 text-muted">Use the calculator to compare the park-fee structure for camping, Marangu huts and the listed Rongai hut-night pattern.</p>
        <div className="mt-5"><ParkFeeCalculator /></div>
        <InlineGuideCta title="Compare the full climb cost" description="Park fees are one part of the total. Explore route, season, group size and service tier in the cost guide." href="/kilimanjaro/guide/cost-of-climbing-kilimanjaro" label="Read the cost guide" />
      </section>

      <section id="who-pays" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Who pays what?</h2>
        <div className="not-prose mt-5 grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl border border-sand bg-white p-5 sm:p-7"><h3 className="font-heading text-xl text-earth">Included in our package price</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{["Park and conservation fees", "Camping or hut fees", "Rescue fee", "Crew park fees", "Summit certificates", "Transfers listed in your written quote"].map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article className="rounded-3xl border border-sand bg-white p-5 sm:p-7"><h3 className="font-heading text-xl text-earth">Not included</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{["Visa fees", "Zanzibar visitor insurance if applicable", "Travel insurance", "Crew tips", "Personal gear"].map((item) => <li key={item}>{item}</li>)}</ul></article>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">Prices are per person, based on the group size and season you choose, and are confirmed in your written quote.</p>
      </section>

      <section id="fee-changes" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Why park fees change</h2>
        <p className="mt-4 text-base leading-8 text-muted">Park authorities can review fees and publish a revised schedule. Operators often publish planning information ahead of a season. Your written quote should use the fee schedule that applies to your dates; compare the full itinerary in the <Link href="/kilimanjaro/guide/cost-of-climbing-kilimanjaro" className="font-semibold text-terracotta underline">Kilimanjaro cost guide</Link>.</p>
        {/* TODO(CONFIRM): verify the effective dates of the current conservation and camping fee changes. */}
      </section>

      <section id="visa" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Your Tanzania visa</h2>
        <p className="mt-4 text-base leading-8 text-muted">Most travellers apply for an e-visa online through Tanzania Immigration. Typical processing information is about 3 to 10 business days, though timing can vary; allow 3 to 4 weeks before travel. Upload your passport details and photo, pay through the official process and print the grant notice when approved.</p>
        <p className="mt-3 text-sm leading-6 text-muted">The fee examples below are typical, not a quote. Visa type and eligibility depend on your nationality and can change. Children need their own visa application where required.</p>
        <div className="mt-5"><VisaTypes /></div>
        <div className="mt-5 rounded-2xl border border-sand bg-white p-5">
          <h3 className="font-heading text-xl text-earth">Visa on arrival</h3>
          <p className="mt-2 text-sm leading-6 text-muted">Visa on arrival is usually available at Kilimanjaro, Dar es Salaam and Zanzibar airports and major borders for eligible nationalities. Queues may take about 15 to 60 minutes. Carry recent, undamaged US dollar notes because card payment may be unreliable. Nationalities on the referral list need advance clearance; apply early and wait for approval before making non-refundable bookings.</p>
        </div>
        <Callout className="mt-5" variant="note">Fees and rules change. Always check the official Tanzania Immigration portal before you pay. <a href={OFFICIAL_IMMIGRATION_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open Tanzania Immigration</a></Callout>
        {/* TODO(CONFIRM): verify the exact official e-visa application URL before linking directly to an application form. */}
      </section>

      <section id="visa-picker" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Which visa route should you check?</h2>
        <p className="mt-3 text-base leading-8 text-muted">This selector gives general starting guidance only. It does not determine eligibility or show an exemption list.</p>
        <div className="mt-5"><VisaRoutePicker /></div>
      </section>

      <section id="entry" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Entry requirements to check</h2>
        <ul className="not-prose mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["Passport", "Valid for at least six months after entry, with a blank page."],
            ["Return or onward ticket", "Have the itinerary details available when requested."],
            ["Arrival card", "Complete the arrival card as directed at entry."],
            ["Visa grant", "Print the visa grant notice and carry it with your passport."],
            ["Yellow fever", "A certificate may be required when arriving from or transiting through a yellow-fever-risk country. Check the current list."],
          ].map(([title, text]) => <li key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></li>)}
        </ul>
        <Callout className="mt-5" variant="tip">Zanzibar has introduced a mandatory insurance requirement for non-resident visitors, bought through an official Zanzibar portal. Please check the current rule before you travel. This does not replace your own travel insurance.</Callout>
        {/* TODO(CONFIRM): verify the current Zanzibar rule, amount and official portal, and whether a combo quote should include it. Do not publish an amount until verified. */}
      </section>

      <section id="timeline" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">A paperwork timeline</h2>
        <p className="mt-3 text-base leading-8 text-muted">Give yourself time to check requirements and collect documents instead of leaving everything until departure week.</p>
        <div className="mt-5"><PaperworkTimeline /></div>
      </section>

      <section id="documents" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Printable entry documents checklist</h2>
        <p className="mt-3 text-base leading-8 text-muted">Use this checklist as a reminder, then confirm the current entry rules for your nationality and travel route.</p>
        <div className="mt-5"><DocumentsChecklist /></div>
      </section>

      <section id="arrival-money" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Money on arrival</h2>
        <p className="mt-4 text-base leading-8 text-muted">Recent, undamaged US dollars are widely accepted for visa-on-arrival payments and tips. ATMs are available in Moshi and Arusha; keep some cash separate for planned expenses. Card acceptance varies, so do not rely on one payment method.</p>
        {/* TODO(CONFIRM): confirm current practical cash, ATM and card-payment guidance before publication. */}
      </section>

      <p className="not-prose mt-8 border-t border-sand pt-5 text-xs leading-5 text-muted">Fees and rules were checked in November {PERMITS_LAST_CHECKED.slice(0, 4)} against published schedules and operator guides. Always confirm on the official Tanzania National Parks and Tanzania Immigration sources.</p>
    </ArticleLayout>
  );
}
