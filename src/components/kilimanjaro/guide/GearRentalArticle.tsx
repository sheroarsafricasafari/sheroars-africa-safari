import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import RentalComparison from "./RentalComparison";
import RentalPlanner from "./RentalPlanner";
import { NEVER_RENT, RENTAL_DEFAULT_TOTAL, RENTAL_ITEMS } from "@/data/kilimanjaro-rental";

const path = "/kilimanjaro/guide/gear-rental";
const toc = [
  { id: "rent-or-buy", label: "Rent or buy?" },
  { id: "estimator", label: "Rental estimator" },
  { id: "size-fit", label: "Size and fit" },
  { id: "how-it-works", label: "How renting works" },
  { id: "never-rent", label: "Never rent these" },
  { id: "request", label: "Send a rental request" },
  { id: "save-money", label: "Save money safely" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "Can I rent everything I need?", answer: "Most bulky items may be available, including a sleeping bag, insulated jacket, waterproofs, poles, gaiters and mittens. Boots, base layers, socks and personal items should be your own." },
  { question: "How much does rental cost?", answer: "The indicative prices on this page show a main-kit estimate of about $90 to $120, depending on the exact items. Your current price and item list must be confirmed when you book." },
  { question: "Should I rent boots?", answer: "We do not recommend it. Boots must fit and be broken in. Rent only as a last resort and do not start a climb in footwear you have not tested." },
  { question: "Is rental gear clean?", answer: "Rented gear is cleaned between climbers. Please do not wash it yourself. A sleeping bag liner can add comfort and a layer between you and the bag." },
  { question: "When should I tell you what I need?", answer: "Tell us as early as you can, ideally at least a week before the climb, especially in peak season. This is a request, not a guarantee of stock or size." },
  { question: "Can I pay by card?", answer: "We confirm how to pay when you book your rental." },
  { question: "What if something does not fit?", answer: "Try everything on before the climb and tell the team promptly if an item does not fit. Any exchange depends on the item and availability." },
  { question: "What should I buy before I fly?", answer: "Bring your broken-in boots, base layers, socks, a headlamp, sunglasses and your personal medication. Review your full kit before travel.", href: "/kilimanjaro/guide/packing-list", linkLabel: "See the packing list" },
];

const moneyTips = [
  "Rent bulky items you are unlikely to use again.",
  "Look for base layers on sale before your trip.",
  "Borrow suitable gear from friends and test it first.",
  "Check your insulated jacket and waterproof shell before you fly.",
  "Do not economize on boots, socks or a headlamp.",
];

const fitChecks = [
  "Inspect the item for damage and check that zips work.",
  "Check the sleeping bag loft and its comfort rating.",
  "Try clothing on over the layers you will wear underneath.",
  "Walk in boots and make sure there is room for warm socks.",
  "Ask when and where the rental must be returned.",
];

export default function GearRentalArticle() {
  return (
    <ArticleLayout
      title="Kilimanjaro Gear Rental: What to Rent, What to Buy"
      path={path}
      eyebrow="PLAN THE BULKY ITEMS"
      summary="See indicative rental prices, compare rent-versus-buy options, build a gear request and learn what to check for size and fit."
      readTime="7 min read"
      image="/images/kilimanjaro/routes/machame/camp-luxury.webp"
      imageAlt="A mountain camp on Kilimanjaro"
      takeaways={[
        "Consider renting a sleeping bag, insulated jacket, waterproofs and poles.",
        "Use your own boots, base layers and socks.",
        "A typical main-kit rental estimate is about $90 to $120 for the trip.",
        "Reserve early, inspect each item and try it on before the climb.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
        { label: "Kilimanjaro packing checklist", href: "/kilimanjaro/guide/packing-list" },
      ]}
    >
      <p className="mb-9 text-xl leading-8 text-earth">You do not have to buy $1,000 of gear for one week on a mountain. Rent bulky items you will rarely use again, buy the personal items that must fit, and you can be fully kitted for a fraction of the cost.</p>

      <section id="rent-or-buy" className="mb-10 scroll-mt-28">
        <h2>Rent or buy?</h2>
        <p>Sleeping bags, insulated jackets, waterproofs, poles, gaiters, mittens, glove liners and sleeping-bag liners are commonly rented for a trip. Footwear, base layers, socks, glasses and medication are personal items that should fit and work for you.</p>
        <div className="mt-5"><RentalComparison /></div>
      </section>

      <section id="estimator" className="mb-10 scroll-mt-28">
        <h2>Estimate your rental list</h2>
        <p>The six preselected items total ${RENTAL_DEFAULT_TOTAL} per person using the indicative figures on this page. Adjust the list and party size to compare the rental total with typical retail ranges.</p>
        <div className="mt-5"><RentalPlanner /></div>
      </section>

      <section id="size-fit" className="mb-10 scroll-mt-28">
        <h2>Size and fit</h2>
        <p>Clothing rental sizes are commonly listed from S to XL, but the available sizes and cut depend on the item. Give the supplier your usual size and describe the layers you will wear underneath. Try each item before setting out.</p>
        {/* TODO(CONFIRM): verify a footwear size conversion table with the rental supplier before publishing conversions. */}
        <div className="not-prose mt-4 rounded-2xl border border-sand bg-white p-5">
          <h3 className="font-heading text-xl text-earth">Boot sizing</h3>
          <p className="mt-2 text-sm leading-6 text-muted">Share your usual EU size and, if useful, your UK or US size as an additional reference. Conversions vary by manufacturer and fit; check the size printed in a boot and try it with your hiking socks. We do not recommend renting boots.</p>
          {/* TODO(CONFIRM): verify these indicative women's shoe-size conversions with the rental supplier before launch. */}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-xs">
              <thead className="bg-cream text-earth"><tr><th scope="col" className="p-2">EU</th><th scope="col" className="p-2">UK</th><th scope="col" className="p-2">US women&apos;s</th></tr></thead>
              <tbody>{[["38", "5", "7"], ["40", "6.5", "8.5"], ["42", "8", "10"], ["44", "9.5", "11.5"], ["46", "11", "13"]].map(([eu, uk, us]) => <tr key={eu} className="border-t border-sand"><td className="p-2">{eu}</td><td className="p-2">{uk}</td><td className="p-2">{us}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-5 text-muted">Approximate women&apos;s conversions only. Brands and boot lasts vary; use these as a starting reference, not a fit guarantee.</p>
        </div>
        <h3 className="mt-5">Try it on before you leave</h3>
        <ul className="not-prose mt-3 grid gap-2 sm:grid-cols-2">{fitChecks.map((item) => <li key={item} className="rounded-xl border border-sand bg-white p-3 text-sm leading-6 text-muted">{item}</li>)}</ul>
      </section>

      {/* TODO(CONFIRM): confirm reservation, pickup location, exchange and cleaning procedures for each rental partner. */}
      <section id="how-it-works" className="mb-10 scroll-mt-28">
        <h2>How renting works with us</h2>
        <ol className="not-prose grid gap-3 sm:grid-cols-2">
          {[
            ["Tell us your list and sizes", "Use the request form below and share your climb start date."],
            ["We check what is available", "The team confirms the item, fit and current price with you in writing."],
            ["Collect the agreed items", "The collection location and timing are confirmed for your itinerary before travel."],
            ["Return after the climb", "Confirm the return location and time when the rental is arranged."],
          ].map(([title, detail], index) => <li key={title} className="rounded-2xl border border-sand bg-white p-5"><span className="font-heading text-2xl text-terracotta">0{index + 1}</span><h3 className="mt-2 font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></li>)}
        </ol>
        <p className="mt-4 text-sm leading-6 text-muted">Rented gear is cleaned between climbers. Please do not wash it yourself.</p>
      </section>

      <section id="never-rent" className="mb-10 scroll-mt-28">
        <h2>Never rent these</h2>
        <p>Some gear needs to fit perfectly, be broken in or be personal to you. Bring these items rather than relying on a rental:</p>
        <ul className="not-prose mt-4 grid gap-2 sm:grid-cols-2">{NEVER_RENT.map((item) => <li key={item} className="rounded-xl border border-terracotta/20 bg-terracotta/5 p-3 text-sm leading-6 text-earth">{item}</li>)}</ul>
      </section>

      <section id="request" className="mb-10 scroll-mt-28">
        <h2>Send a rental request</h2>
        <p>Share your item list, sizes and climb date using the request form above. No payment is collected, and availability is confirmed separately.</p>
        <a href="#rental-request-form" className="not-prose mt-3 inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">Go to rental request form</a>
      </section>

      <section id="save-money" className="mb-10 scroll-mt-28">
        <h2>Save money without skipping safety</h2>
        <ul className="not-prose grid gap-3 sm:grid-cols-2">{moneyTips.map((tip) => <li key={tip} className="rounded-xl border border-sand bg-white p-4 text-sm leading-6 text-earth">{tip}</li>)}</ul>
        <p className="mt-4">Use the <Link href="/kilimanjaro/guide/packing-list" className="font-semibold text-terracotta underline">packing checklist</Link> to separate what you own, what you may rent and what your operator provides.</p>
      </section>

      <section className="kili-guide-print-hide mt-10 rounded-3xl bg-forest p-6 text-white sm:p-8">
        <h2 className="font-heading text-2xl text-white">Tell us your sizes so we can check what is available</h2>
        <p className="mt-2 text-sm leading-6 text-white/80">Send a request with your item list, then compare it with the packing checklist.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="#request" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-forest">Send rental list</a>
          <Link href="/kilimanjaro/guide/packing-list" className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-5 font-semibold text-white">Packing list</Link>
        </div>
      </section>
      <p className="sr-only">The estimator includes {RENTAL_ITEMS.length} equipment items.</p>
    </ArticleLayout>
  );
}
