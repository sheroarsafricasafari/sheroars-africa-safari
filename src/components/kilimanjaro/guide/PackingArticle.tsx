import Link from "next/link";
import { siteConfig } from "@/data/site";
import { PACKING_CATEGORIES, PROVIDED_ITEMS, PACK_ITEMS } from "@/data/kilimanjaro-packing";
import ArticleLayout from "./ArticleLayout";
import LayerDiagram from "./LayerDiagram";
import PackingChecklist from "./PackingChecklist";
import SummitKit from "./SummitKit";

const path = "/kilimanjaro/guide/packing-list";
const toc = [
  { id: "layering", label: "The layering system" },
  { id: "bags", label: "The three bags" },
  { id: "checklist", label: "Interactive checklist" },
  { id: "provided", label: "What we provide" },
  { id: "summit-kit", label: "Summit-night kit" },
  { id: "rent-or-own", label: "What to rent and own" },
  { id: "tips", label: "Smart packing tips" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "combination", label: "Add a safari or Zanzibar" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "How heavy can my duffel be?", answer: "About 15 kg (33 lb) is a usual limit for the main bag your porters carry. We confirm the exact limit before you travel." },
  { question: "What kind of bag should I bring?", answer: "Use a soft duffel of about 80 to 100 litres without wheels or a rigid frame, plus a 25 to 35 litre daypack." },
  { question: "What sleeping bag do I need?", answer: "Choose a four-season bag comfort-rated to about minus 10 C or colder. A sleeping bag may be available to rent; confirm the current item, size and condition.", href: "/kilimanjaro/guide/gear-rental" },
  { question: "Do I need special boots?", answer: "Yes. Use waterproof hiking boots with ankle support and wear them for at least 80 km before the climb. Do not start in new boots." },
  { question: "What should I wear on summit night?", answer: "Plan a base layer, fleece, insulated jacket and windproof shell on top; thermal leggings, trousers and waterproof over-trousers below; liner gloves inside mittens; and a warm hat, buff, thick socks and gaiters.", href: "/kilimanjaro/guide/summit-night-uhuru-peak", linkLabel: "Read the summit-night guide" },
  { question: "Do you provide sleeping bags and poles?", answer: "Camp equipment and meals are listed in the provided-items section. Sleeping bags, poles and clothing are yours to bring or arrange to rent.", href: "/kilimanjaro/guide/gear-rental", linkLabel: "Compare rental items" },
  { question: "Can I leave things at the hotel?", answer: "A hotel bag can hold your passport, clean clothes and items you will not take on the climb. Confirm storage arrangements with your operator." },
  { question: "Is there laundry or can I wash clothes?", answer: "Laundry is not available on the mountain. Pack enough clothing and use personal hygiene items. Laundry may be available at the hotel after the climb; confirm with your accommodation." },
];

const packingTips = [
  "Pack clothing in dry bags by category.",
  "Keep tomorrow's clothes near the top of your duffel.",
  "Put summit layers in a separate, labelled bag.",
  "Keep batteries and your phone warm in an inside pocket.",
  "Use smaller bags inside the duffel to keep items organized.",
  "Label your equipment and bags.",
  "Leave valuables you do not need in your hotel bag.",
  "Keep a clean change of clothes for the hotel night after the climb.",
];

const packingMistakes = [
  "Packing cotton, which stays wet and cold.",
  "Starting in new or untested boots.",
  "Packing too much clothing for the confirmed duffel limit.",
  "Forgetting spare headlamp batteries.",
  "Leaving out a wide-mouth pee bottle if you use one.",
  "Bringing a daypack that is too small for daily essentials.",
  "Forgetting a warm hat or neck covering.",
  "Leaving out gaiters for loose scree and dust.",
  "Forgetting sun protection.",
];

const itemList = PACKING_CATEGORIES.map((category) => ({
  name: category,
  href: `${path}#packing-category-${category.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
}));

export default function PackingArticle() {
  const shareUrl = siteConfig.whatsappUrlWithMessage(`Hello She Roars, please send me the Kilimanjaro packing list when I book. ${siteConfig.url}${path}`);

  return (
    <ArticleLayout
      title="Kilimanjaro Packing List: Every Item, and What to Rent"
      path={path}
      eyebrow="PACK FOR THE WHOLE ROUTE"
      summary="Use the complete interactive checklist for clothing layers, sleeping gear, health essentials, what is provided and what you can rent."
      readTime="10 min read"
      image="/images/kilimanjaro/routes/machame/camp-midrange.webp"
      imageAlt="A camp tent on the Kilimanjaro route"
      takeaways={[
        "Use layers rather than bulk, and leave cotton at home.",
        "Break boots in before travel and test your daypack.",
        "Ask about renting bulky items you may not use again.",
        "Your duffel is about 15 kg; confirm the exact limit.",
        "We provide the camp; you bring clothing and personal items.",
      ]}
      toc={toc}
      faqs={faqs}
      itemList={itemList}
      sources={[
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
        { label: "CDC Yellow Book: High-altitude travel and altitude illness", href: "https://wwwnc.cdc.gov/travel/yellowbook/2024/environmental-hazards-risks/high-altitude-travel-and-altitude-illness" },
      ]}
    >
      <p className="mb-9 text-xl leading-8 text-earth">Packing for Kilimanjaro is really packing for five climates in one week: warm rainforest, dusty moorland, cold alpine desert, a freezing summit and a hot hotel shower at the end. Summit-night temperatures can feel as low as around minus 20 C with wind chill.</p>

      <section id="layering" className="mb-10 scroll-mt-28">
        <h2>The layering system</h2>
        <p>Layering lets you adjust as the route changes. Start with a moisture-managing base, add fleece mid-layers, bring an insulated jacket for cold stops and finish with a waterproof shell. No cotton.</p>
        <LayerDiagram />
      </section>

      <section id="bags" className="mb-10 scroll-mt-28">
        <h2>The three bags</h2>
        <div className="not-prose grid gap-4 sm:grid-cols-3">
          <article className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Duffel</h3><p className="mt-2 text-sm leading-6 text-muted">A soft bag of about 80 to 100 litres, carried by porters. Operators commonly set a limit of about 15 kg (33 lb); we confirm the exact limit for your climb.</p><div className="mt-4 h-3 rounded-full bg-sand"><div className="h-full w-3/4 rounded-full bg-gold" /></div><p className="mt-2 text-xs text-muted">About 15 kg, subject to your confirmed limit</p></article>
          <article className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Daypack</h3><p className="mt-2 text-sm leading-6 text-muted">A 25 to 35 litre pack you carry. Keep water, snacks, rain gear, sun protection, medication and the items you need during the day&apos;s walk close by.</p></article>
          <article className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Hotel bag</h3><p className="mt-2 text-sm leading-6 text-muted">Keep your passport, clean clothes and safari or beach items you do not need on the climb separate. Confirm hotel storage with your operator.</p></article>
        </div>
      </section>

      <section id="checklist" className="mb-10 scroll-mt-28">
        <h2>Your interactive Kilimanjaro checklist</h2>
        <p>Filter by bag, essentials or items to rent. Your ticks are saved in this browser when storage is available; the checklist remains usable if it is not.</p>
        <div className="mt-5"><PackingChecklist /></div>
        <Link href="/kilimanjaro/guide/gear-rental" className="not-prose mt-4 inline-flex min-h-11 items-center rounded-full border border-terracotta px-5 font-semibold text-terracotta">Need to hire something? See rental</Link>
      </section>

      <section id="provided" className="mb-10 scroll-mt-28">
        <h2>What we provide</h2>
        <div className="not-prose grid gap-3 sm:grid-cols-2">
          {PROVIDED_ITEMS.map((item, index) => <article key={item.name} className="rounded-2xl border border-sand bg-white p-5"><span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-forest/10 text-sm font-bold text-forest">0{index + 1}</span><h3 className="mt-3 font-heading text-xl text-earth">{item.name}</h3><p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p></article>)}
        </div>
        <p className="mt-4 rounded-2xl border border-gold/50 bg-gold/10 p-4 text-sm leading-6 text-earth">You bring the clothes and personal items. We bring the camp.</p>
      </section>

      <section id="summit-kit" className="mb-10 scroll-mt-28">
        <h2>Summit-night kit by body zone</h2>
        <p>Use the controls to review the layers, then follow the full <Link href="/kilimanjaro/guide/summit-night-uhuru-peak" className="font-semibold text-terracotta underline">summit-night guide</Link> for what happens through the night.</p>
        <div className="mt-5"><SummitKit /></div>
      </section>

      <section id="rent-or-own" className="mb-10 scroll-mt-28">
        <h2>What to rent and what to own</h2>
        <div className="not-prose grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Ask about renting</h3><p className="mt-2 text-sm leading-6 text-muted">Sleeping bag, insulated jacket, waterproofs, trekking poles, mittens and gaiters may be available to rent. Confirm stock, fit and condition.</p></article>
          <article className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Bring your own</h3><p className="mt-2 text-sm leading-6 text-muted">Broken-in boots, base layers, socks, headlamp, glasses and personal medication need to fit and work for you.</p></article>
        </div>
        <Link href="/kilimanjaro/guide/gear-rental" className="not-prose mt-4 inline-flex min-h-11 items-center font-semibold text-terracotta underline">Compare rental items</Link>
      </section>

      <section id="tips" className="mb-10 scroll-mt-28">
        <h2>Smart packing tips</h2>
        <ol className="not-prose grid gap-3 sm:grid-cols-2">
          {packingTips.map((tip, index) => <li key={tip} className="rounded-2xl border border-sand bg-white p-4"><span className="font-heading text-xl text-terracotta">0{index + 1}</span><p className="mt-1 text-sm leading-6 text-earth">{tip}</p></li>)}
        </ol>
      </section>

      <section id="mistakes" className="mb-10 scroll-mt-28">
        <h2>Common packing mistakes</h2>
        <ul className="not-prose grid gap-2 sm:grid-cols-2">{packingMistakes.map((item) => <li key={item} className="rounded-xl border border-sand bg-white p-3 text-sm leading-6 text-muted">{item}</li>)}</ul>
      </section>

      <section id="combination" className="mb-10 scroll-mt-28">
        <h2>If you are adding a safari or Zanzibar</h2>
        <p>For a safari, pack neutral-coloured clothing and a light jacket for cool mornings. For Zanzibar, add swimwear and reef-safe sunscreen. Keep those items in your hotel bag so they do not crowd your mountain kit.</p>
        <div className="not-prose mt-4 flex flex-wrap gap-3">
          <Link href="/kilimanjaro/climb-and-safari" className="inline-flex min-h-11 items-center rounded-full border border-sand px-5 font-semibold text-earth">Climb and safari</Link>
          <Link href="/kilimanjaro/climb-and-zanzibar" className="inline-flex min-h-11 items-center rounded-full border border-sand px-5 font-semibold text-earth">Climb and Zanzibar</Link>
        </div>
      </section>

      <section className="kili-guide-print-hide mt-10 rounded-3xl bg-forest p-6 text-white sm:p-8">
        <h2 className="font-heading text-2xl text-white">We will send you this list when you book</h2>
        <p className="mt-2 text-sm leading-6 text-white/80">Keep the checklist handy and confirm your exact route, inclusions and bag limit with the team.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/kilimanjaro/private-climbs" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-forest">Plan a climb</Link>
          <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-5 font-semibold text-white">WhatsApp</a>
        </div>
      </section>
      <p className="sr-only">{PACK_ITEMS.length} checklist items in {PACKING_CATEGORIES.length} categories.</p>
    </ArticleLayout>
  );
}
