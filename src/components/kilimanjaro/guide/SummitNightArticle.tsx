import Link from "next/link";
import MoonPhase from "@/components/kilimanjaro/group/MoonPhase";
import ArticleLayout from "./ArticleLayout";
import MedicalDisclaimer from "./MedicalDisclaimer";
import NightScrubber from "./NightScrubber";
import RouteSummitTable from "./RouteSummitTable";
import SummitChecklist from "./SummitChecklist";
import SummitLayerPlan from "./SummitLayerPlan";
import SummitProfile from "./SummitProfile";
import { SUMMIT_TIMELINE } from "@/data/kilimanjaro-summit-night";

const path = "/kilimanjaro/guide/summit-night-uhuru-peak";
const toc = [
  { id: "full-picture", label: "The full picture" },
  { id: "scrubber", label: "Explore the night" },
  { id: "hour-by-hour", label: "Hour by hour" },
  { id: "what-to-wear", label: "What to wear" },
  { id: "food-water-warmth", label: "Food, water and warmth" },
  { id: "pace", label: "Pace and mindset" },
  { id: "stella-uhuru", label: "Stella Point and Uhuru Peak" },
  { id: "descent", label: "The descent" },
  { id: "by-route", label: "Summit night by route" },
  { id: "turnaround", label: "When to turn around" },
  { id: "checklist", label: "Summit-night checklist" },
  { id: "full-moon", label: "Full-moon departures" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "What time does summit night start?", answer: "The walk usually begins around midnight, with a wake-up call about 23:30 and tea and biscuits. Your guide confirms the exact time for your route and conditions." },
  { question: "How long does summit night take?", answer: "The climb can take roughly 6 to 8 hours to the crater rim, another 1 to 2 hours to Uhuru Peak and 4 to 6 hours to descend. The whole summit day is about 11 to 15 hours on your feet, then continues to the next camp." },
  { question: "How cold is it?", answer: "It can feel as cold as around minus 20 C with wind chill. Dress in layers and use insulated bottles or an insulated hose to help keep water from freezing." },
  { question: "Is summit night dangerous?", answer: "It is demanding, and altitude is a serious risk. Slow pacing, health checks and a guide who can turn the group around are part of safety planning, but no climb is risk-free.", href: "/kilimanjaro/safety" },
  { question: "Can I take photos?", answer: "Yes. Keep your phone or camera warm inside your jacket because cold drains batteries, then take it out briefly when you want a photo." },
  { question: "What if I get tired?", answer: "Fatigue is common during a long night. Tell your guide how you feel, follow the planned pace and breaks, and do not compare yourself with other climbers." },
  { question: "Should I take a sleeping aid?", answer: "Do not use alcohol or sedatives as sleep aids at altitude. Resting in your sleeping bag still helps if you do not sleep much." },
  { question: "What happens after the summit?", answer: "Descend to high camp for a rest and hot brunch, then continue to the next camp. Follow your guide, eat and drink as able, and report any symptoms." },
];

const stageStories = [
  "The afternoon at high camp is for eating, drinking and resting after the day's walk. Your guide gives a briefing and checks the kit you will need in the dark.",
  "Dinner comes early, followed by an attempt to rest before the night begins. Many climbers do not sleep much, but lying down in your bag still gives you time to recover.",
  "A wake-up around 23:30 brings hot tea and biscuits. Put on your layers in the order you practiced and tell your guide if anything feels wrong.",
  "At midnight the headlamps form a slow line on loose scree switchbacks. Keep your steps short and stay with the guide team rather than trying to pass.",
  "The hours before dawn are often the coldest and hardest. Keep stops short, sip water, eat a little and tell your guide about any symptoms.",
  "Reaching Stella Point means reaching the crater rim. The sky begins to brighten, and many climbers feel a lift as the light returns.",
  "The final walk to Uhuru Peak is still high and exposed. Take a few photographs if conditions allow, follow instructions and keep the summit stop brief.",
  "The descent back to high camp is part of the summit day, not the end of it. Rest, eat a hot brunch and change layers before continuing.",
  "The trail continues lower toward Mweka Camp, and the air gradually feels thicker. Take care on loose ground as tired legs manage the descent.",
  "Arriving at Mweka Camp brings a chance to rest, eat and reflect on a long day. Your itinerary continues with recovery and the next planned descent.",
];

const comfortCards = [
  ["Water", "Plan around 2 to 3 litres for the night, using insulated bottles or an insulated hose. Blow water back into the bladder after each sip and keep one bottle inside your jacket."],
  ["Food", "Carry small snacks you can eat when cold and tired, such as familiar chocolate, nuts or bars. Try to eat a little at each stop even if your appetite fades."],
  ["Warmth", "Bring hand warmers and spare gloves if you use them. Keep headlamp batteries and your phone in an inside pocket so they stay warm."],
];

const kneeCare = [
  "Use trekking poles and adjust them before the descent.",
  "Take short, controlled steps on loose scree.",
  "Stay with your guide and do not run ahead.",
  "Tell your guide if pain, weakness or symptoms affect your walking.",
];

export default function SummitNightArticle() {
  return (
    <ArticleLayout
      title="Kilimanjaro Summit Night: Hour by Hour to Uhuru Peak"
      path={path}
      eyebrow="THE LONG NIGHT, STEP BY STEP"
      summary="What happens from wake-up through the cold, dark ascent to Uhuru Peak and the long descent, with route data, layering and an interactive timeline."
      readTime="11 min read"
      image="/images/kilimanjaro/zones-summit.jpg"
      imageAlt="The high summit landscape of Mount Kilimanjaro"
      takeaways={[
        "The summit attempt usually starts around midnight.",
        "The full summit day can take about 11 to 15 hours on your feet.",
        "The coldest, hardest hours are usually before dawn.",
        "Layers, insulated water and a slow pace make the night more manageable.",
        "Tell your guide how you feel and follow the team's safety decisions.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
        { label: "CDC Yellow Book: High-altitude travel and altitude illness", href: "https://wwwnc.cdc.gov/travel/yellowbook/2024/environmental-hazards-risks/high-altitude-travel-and-altitude-illness" },
      ]}
    >
      <p className="mb-9 text-xl leading-8 text-earth">Summit night is the part of Kilimanjaro everyone asks about. It is cold, dark, steep and slow, and for most people it is also the most memorable night of their lives.</p>

      <section id="full-picture" className="mb-10 scroll-mt-28">
        <h2>The full picture</h2>
        <p>On Machame and Lemosho, the typical summit sequence starts at Barafu Camp at about 4,673 m. The route climbs to the crater rim and Uhuru Peak, then descends past high camp toward Mweka. Actual timings and route details depend on your package and conditions.</p>
        <div className="mt-5"><SummitProfile /></div>
      </section>

      <section id="scrubber" className="mb-10 scroll-mt-28">
        <h2>Explore the night</h2>
        <p>Move through the timeline to see the approximate altitude and oxygen availability at each point. Use the text list if you prefer not to use the slider.</p>
        <div className="mt-5"><NightScrubber /></div>
      </section>

      <section id="hour-by-hour" className="mb-10 scroll-mt-28">
        <h2>Hour by hour to Uhuru Peak</h2>
        <ol className="not-prose grid gap-4">
          {SUMMIT_TIMELINE.map((stage, index) => <li key={`${stage.time}-${stage.title}`} className="relative rounded-2xl border border-sand bg-white p-5"><p className="text-xs font-semibold uppercase tracking-wide text-terracotta">{stage.time} · {stage.place}</p><h3 className="mt-2 font-heading text-xl text-earth">{stage.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{stageStories[index]}</p><p className="mt-2 text-xs leading-5 text-muted">{stage.note}</p></li>)}
        </ol>
        <Link href="/kilimanjaro/group-departures" className="not-prose mt-5 inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">See how we plan summit night</Link>
      </section>

      <section id="what-to-wear" className="mb-10 scroll-mt-28">
        <h2>What to wear on summit night</h2>
        <p>Layer from the skin outward: base layer, fleece, insulation and shell. Lay everything out before your early rest so you are not searching for gloves or batteries in the dark.</p>
        <div className="mt-5"><SummitLayerPlan /></div>
        <p className="mt-4">Use the <Link href="/kilimanjaro/guide/packing-list#checklist" className="font-semibold text-terracotta underline">packing checklist</Link> to make sure every layer is ready.</p>
      </section>

      <section id="food-water-warmth" className="mb-10 scroll-mt-28">
        <h2>Food, water and warmth</h2>
        <div className="not-prose grid gap-4 sm:grid-cols-3">
          {comfortCards.map(([title, detail]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></article>)}
        </div>
      </section>

      <section id="pace" className="mb-10 scroll-mt-28">
        <h2>Pace and mindset</h2>
        <p>Go pole pole, with short, steady steps and calm breathing. Short breaks help you reset without cooling down too much. It can help to break the night into 30-minute blocks, count steps or songs, and tell your guide how you are feeling rather than focusing only on the summit.</p>
        <p>Your guide and crew are there to support the group and make decisions based on the conditions. Many climbers describe sunrise as bringing a lift of energy, but keep listening to your body and your guide.</p>
        <blockquote className="my-7 border-l-4 border-gold pl-5 font-heading text-2xl italic leading-9 text-earth">You do not need to be fast. You need to keep going.</blockquote>
      </section>

      <section id="stella-uhuru" className="mb-10 scroll-mt-28">
        <h2>Stella Point and Uhuru Peak</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Point</th><th scope="col" className="p-4">Altitude</th><th scope="col" className="p-4">What it means</th><th scope="col" className="p-4">Certificate</th></tr></thead>
            <tbody>
              <tr className="border-t border-sand"><th scope="row" className="p-4 text-earth">Stella Point</th><td className="p-4 text-muted">About 5,756 m</td><td className="p-4 text-muted">The crater rim on the southern approach.</td><td className="p-4 text-muted">Crater-rim certificate, subject to park rules.</td></tr>
              <tr className="border-t border-sand"><th scope="row" className="p-4 text-earth">Uhuru Peak</th><td className="p-4 text-muted">5,895 m</td><td className="p-4 text-muted">The summit of Kilimanjaro.</td><td className="p-4 text-muted">Higher-grade summit certificate, subject to park rules.</td></tr>
            </tbody>
          </table>
        </div>
        {/* TODO(CONFIRM): verify the certificate types and names before launch. */}
        <p className="mt-4">Some climbers stop at Stella Point, and reaching the crater rim is a real achievement. Your health and safety come first; no one should continue to Uhuru Peak against a guide&apos;s decision.</p>
      </section>

      <section id="descent" className="mb-10 scroll-mt-28">
        <h2>The descent is still part of summit day</h2>
        <p>After Uhuru Peak, the route descends over scree to Barafu for rest and a hot brunch. Many itineraries then continue toward Mweka Camp. The descent may take 4 to 6 hours, and the full day can total about 11 to 15 hours on your feet.</p>
        <p>Use your poles, take controlled steps and stay with your guide. The air feels thicker as you lose altitude, but tired legs still need care.</p>
        <div className="not-prose mt-4 rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">Knee and descent care</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{kneeCare.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </section>

      <section id="by-route" className="mb-10 scroll-mt-28">
        <h2>Summit night by route</h2>
        <p>High camps and crater-rim approaches differ. The table uses the longest listed package for each route where package data is available.</p>
        <div className="mt-5"><RouteSummitTable /></div>
      </section>

      <section id="turnaround" className="mb-10 scroll-mt-28">
        <h2>When we turn you around</h2>
        <p>Tell your guide about a severe headache, confusion, loss of balance or breathlessness at rest. Your guide&apos;s decision is final. No summit photo is worth ignoring a warning sign or separating from the team.</p>
        <p className="mt-3">Read the <Link href="/kilimanjaro/guide/altitude-sickness" className="font-semibold text-terracotta underline">altitude illness guide</Link> and the <Link href="/kilimanjaro/safety" className="font-semibold text-terracotta underline">Kilimanjaro safety page</Link> before you travel.</p>
      </section>

      <section id="checklist" className="mb-10 scroll-mt-28">
        <h2>Summit-night checklist</h2>
        <p>Tick items as you prepare at high camp. The checks are saved in this browser when storage is available.</p>
        <div className="mt-5"><SummitChecklist /></div>
      </section>

      <section id="full-moon" className="mb-10 scroll-mt-28">
        <h2>Full-moon departures</h2>
        <div className="not-prose flex flex-wrap items-center gap-4 rounded-2xl border border-sand bg-white p-5">
          <MoonPhase phase={1} className="size-12 text-gold" />
          <p className="min-w-0 flex-1 text-sm leading-6 text-muted">The group departure schedule includes 2027 climbs timed so summit sunrise falls on a full moon. Moonlight can brighten the night, but it does not make the climb easier.</p>
          <Link href="/kilimanjaro/group-departures" className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">View 2027 full-moon departures</Link>
        </div>
      </section>

      <MedicalDisclaimer />
      <section className="kili-guide-print-hide mt-10 rounded-3xl bg-forest p-6 text-white sm:p-8">
        <h2 className="font-heading text-2xl text-white">Stand on the roof of Africa</h2>
        <p className="mt-2 text-sm leading-6 text-white/80">Choose an itinerary that gives you time to climb steadily and understand the route-specific plan.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/kilimanjaro/group-departures" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-forest">Group departures</Link>
          <Link href="/kilimanjaro/private-climbs" className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-5 font-semibold text-white">Private climbs</Link>
        </div>
      </section>
    </ArticleLayout>
  );
}
