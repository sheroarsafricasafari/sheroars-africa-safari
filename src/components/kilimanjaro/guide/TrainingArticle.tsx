import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import MedicalDisclaimer from "./MedicalDisclaimer";
import PlanRoadmap from "./PlanRoadmap";
import TrainingPlanBuilder from "./TrainingPlanBuilder";
import { STRENGTH_MOVES } from "@/data/kilimanjaro-training";

const path = "/kilimanjaro/guide/training-and-fitness";
const toc = [
  { id: "fitness", label: "What fitness can and cannot do" },
  { id: "roadmap", label: "The 12-week roadmap" },
  { id: "sessions", label: "Five kinds of session" },
  { id: "long-hike", label: "The long hike" },
  { id: "strength", label: "Strength that helps" },
  { id: "boots-pack", label: "Boots, socks and pack" },
  { id: "plan-builder", label: "Build your plan" },
  { id: "fuel", label: "Fuel, sleep and hydration" },
  { id: "situations", label: "Special situations" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "readiness", label: "Check your readiness" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "How long should I train for Kilimanjaro?", answer: "About 12 weeks is a practical target for gradual preparation. If you are already active, a shorter runway may be possible, but it does not replace a suitable itinerary or medical advice. Use the plan builder as a general framework." },
  { question: "Do I need a gym?", answer: "No. Walking on hills, stairs and varied terrain is useful practice, and strength exercises can be done without a gym. A gym can be convenient for strength work, but it is not essential." },
  { question: "How heavy should my training pack be?", answer: "Build from about 2 to 4 kg toward about 7 to 9 kg for your last longer hikes. Your daypack on the mountain is usually lighter because porters carry the main duffel; confirm the details for your climb." },
  { question: "Will training stop me getting altitude sickness?", answer: "No. Fitness can help with endurance but does not prevent altitude sickness. A slow pace, enough days and honest communication with your guide matter.", href: "/kilimanjaro/guide/altitude-sickness", linkLabel: "Read the altitude guide" },
  { question: "What if I cannot hike long distances where I live?", answer: "Use stairs, an incline treadmill or a loaded pack to build time on your feet. Include the longest, hilliest walk you can manage each week and increase gradually." },
  { question: "How do I know my boots are ready?", answer: "Wear them for about 80 km of walking before the climb, including longer outings. They should not create hot spots or pressure points, and your toes should have room on descents." },
  { question: "Should I train for the cold?", answer: "You cannot reproduce mountain conditions at home, but early-morning or evening walks can help you practice using layers. Ask your guide how to layer on the mountain.", href: "/kilimanjaro/guide/packing-list", linkLabel: "See the packing list" },
  { question: "I am over 60. Can I still climb?", answer: "Age alone does not determine readiness. Talk with your doctor, train steadily and consider a longer itinerary that gives more time on the mountain." },
];

const sessionCards = [
  ["Long hike", "The key weekly session. Increase time gradually and use the shoes, socks and pack you intend to climb with."],
  ["Cardio", "Brisk walking, cycling or swimming at a steady effort. You should still be able to speak in full sentences."],
  ["Strength", "Practice step-ups, squats, lunges, calf raises and controlled step-downs. Keep each movement within a comfortable range."],
  ["Stairs and hills", "Use inclines to practice climbing and descending. Begin with a manageable effort and build time gradually."],
  ["Rest and recovery", "Keep at least one full rest day each week. Reduce effort or take an easier week if you feel run down."],
];

const mistakes = [
  ["Thinking fitness prevents altitude sickness", "Training supports endurance, but does not remove altitude risk."],
  ["Skipping long hikes", "Short sessions do not replace time on your feet over several hours."],
  ["Not training in your boots", "Try footwear and socks before travel, not on the first day of the climb."],
  ["Ignoring downhill practice", "Controlled step-downs prepare you for long descents."],
  ["Starting too late", "A gradual routine is more useful than last-minute hard sessions."],
  ["Overtraining", "Rest is part of preparation. Do not arrive exhausted from a final push."],
];

const situations = [
  ["Over 50", "Allow time to build gradually, consider an 8- or 9-day itinerary and discuss your plans with your doctor."],
  ["Under 30", "Do not rush because you feel fit. People who are very active can still ascend too quickly."],
  ["Returning from an injury", "Discuss your return to longer walks with a physiotherapist or other qualified professional."],
  ["Living at sea level", "That is normal. Itinerary length and a slow pace are more relevant to acclimatisation than trying to simulate altitude."],
  ["Busy schedule", "Use the three-day option in the plan builder and protect one long hike, one cardio session and one strength session."],
  ["Women", "There are no special training rules. Plan around your cycle if useful and bring the personal supplies you prefer."],
  ["A fitter partner", "Agree to walk at the slower person's pace. Keep the group together and follow the guide."],
];

export default function TrainingArticle() {
  return (
    <ArticleLayout
      title="How to Train for Kilimanjaro: A 12-Week Plan"
      path={path}
      eyebrow="PREPARE GRADUALLY"
      summary="A practical Kilimanjaro training plan with long hikes, cardio, strength, pack practice and a taper, plus a builder for your timeline."
      readTime="13 min read"
      image="/images/kilimanjaro/routes/machame/story.jpg"
      imageAlt="A trekking trail on the slopes of Kilimanjaro"
      takeaways={[
        "Train for endurance, not speed.",
        "The long hike is the most important weekly session.",
        "Train in the boots, socks and pack you will wear.",
        "Fitness does not prevent altitude sickness. Pace and days do.",
        "Start about 12 weeks out and speak with your doctor first.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "CDC Yellow Book: High-altitude travel and altitude illness", href: "https://wwwnc.cdc.gov/travel/yellowbook/2024/environmental-hazards-risks/high-altitude-travel-and-altitude-illness" },
        { label: "Wilderness Medical Society: Clinical practice guidelines for acute altitude illness", href: "https://wms.org/magazine/magazine/1252/Acute-Altitude-Illness-Guidelines/default.aspx" },
      ]}
    >
      <p className="mb-9 text-xl leading-8 text-earth">You do not need to be an athlete to climb Kilimanjaro, but you do need to be ready to walk for many hours, day after day, and to keep your legs strong on a long descent.</p>

      <section id="fitness" className="mb-10 scroll-mt-28">
        <h2>What fitness can and cannot do</h2>
        <p>Training can improve endurance over several days, strengthen your legs for the descent, build confidence and help you recover between walks. It cannot prevent altitude sickness, make cold or poor sleep disappear, or compensate for an itinerary that ascends too quickly. Fit people sometimes struggle because they move too fast.</p>
        <figure className="not-prose my-6 grid gap-4 sm:grid-cols-2">
          <figcaption className="rounded-2xl border border-forest/20 bg-forest/5 p-5"><h3 className="font-heading text-xl text-earth">Fitness helps with</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted"><li>Stamina over many days</li><li>Strong legs for the descent</li><li>Confidence and recovery</li></ul></figcaption>
          <figcaption className="rounded-2xl border border-terracotta/20 bg-terracotta/5 p-5"><h3 className="font-heading text-xl text-earth">Fitness cannot fix</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted"><li>Altitude sickness</li><li>Cold or disrupted sleep</li><li>A short itinerary</li></ul></figcaption>
        </figure>
        <blockquote className="my-7 border-l-4 border-gold pl-5 font-heading text-2xl italic leading-9 text-earth">Slow beats strong. Pole pole is a training goal too.</blockquote>
      </section>

      <section id="roadmap" className="mb-10 scroll-mt-28">
        <h2>The 12-week roadmap</h2>
        <p>A typical preparation period is about 12 weeks. Select a phase to see its long hike, cardio, strength, pack and focus. This is a general guide, not a medical prescription.</p>
        <div className="mt-5"><PlanRoadmap /></div>
      </section>

      <section id="sessions" className="mb-10 scroll-mt-28">
        <h2>The five kinds of session</h2>
        <div className="not-prose grid gap-4 sm:grid-cols-2">
          {sessionCards.map(([title, detail]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></article>)}
        </div>
        <p className="mt-4">High-intensity workouts are not required. Keep steady cardio at a pace where you can talk, and ease off if you feel unusually tired. Altitude masks and tents are not necessary for training.</p>
      </section>

      <section id="long-hike" className="mb-10 scroll-mt-28">
        <h2>Make the long hike count</h2>
        <p>Choose a trail with safe footing and some hills if available. Build time before pace: about 2 to 3 hours in weeks 1 to 3, 3 to 4 hours in weeks 4 to 6, 5 to 6 hours in weeks 7 to 9, then 6 to 7 hours on consecutive days in weeks 10 and 11. In week 12, make the long walk an easy 2 to 3 hours.</p>
        <p>Work toward walking comfortably for 6 to 8 hours on consecutive days. As a benchmark, build toward a hilly 16 to 19 km day hike. Summit night itself can involve about 6 to 8 hours up, 1 to 2 hours near the top and 4 to 6 hours down, for roughly 11 to 15 hours on your feet.</p>
        <p>Increase pack weight gradually from about 2 to 4 kg to about 7 to 9 kg on your final bigger hikes. Eat and drink while moving as you expect to on the mountain, and practice with trekking poles if you will use them. If you live somewhere flat, use stairs, an incline treadmill or a stadium, and carry a gradually loaded pack.</p>
        <p>Try one back-to-back weekend during the build. To practice starting when tired or in cooler conditions, walk early in the morning or after work, without trying to recreate dangerous cold.</p>
        <div className="not-prose my-5 overflow-x-auto rounded-2xl border border-sand bg-white p-4">
          <h3 className="font-heading text-lg text-earth">A simple week</h3>
          <div className="mt-3 grid min-w-[560px] grid-cols-7 gap-2 text-center text-xs">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => <div key={day} className="rounded-xl bg-cream p-3"><strong className="block text-earth">{day}</strong><span className="mt-2 block text-muted">{["Rest", "Cardio", "Strength", "Cardio", "Rest", "Long hike", "Easy walk or rest"][index]}</span></div>)}
          </div>
        </div>
        <Link href="/kilimanjaro/private-climbs" className="not-prose inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">Choose an itinerary that matches your fitness</Link>
      </section>

      <section id="strength" className="mb-10 scroll-mt-28">
        <h2>Strength that helps</h2>
        <p>Use a comfortable range of movement and keep the repetitions controlled. If you are new to strength work, ask a trainer to check your form.</p>
        <div className="not-prose mt-5 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Exercise</th><th scope="col" className="p-4">Sets and repetitions</th><th scope="col" className="p-4">How to</th></tr></thead>
            <tbody>{STRENGTH_MOVES.map((move) => <tr key={move.name} className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">{move.name}</th><td className="p-4 text-muted">{move.dose}</td><td className="p-4 text-muted">{move.howTo}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section id="boots-pack" className="mb-10 scroll-mt-28">
        <h2>Boots, socks and pack</h2>
        <p>Break in your boots over at least 80 km before the climb. Test them with the socks you plan to wear, and look for hot spots or pressure early. Use tape or another blister-care method you already know before a small irritation becomes a bigger problem.</p>
        <p>Practice carrying the daypack you will climb with. Try the water, snacks, waterproof layer and personal items you expect to need during the day. The full <Link href="/kilimanjaro/guide/packing-list" className="font-semibold text-terracotta underline">Kilimanjaro packing list</Link> helps you check the rest of your kit.</p>
      </section>

      <section id="plan-builder" className="mb-10 scroll-mt-28">
        <h2>Build a plan for your timeline</h2>
        <p>Choose weeks, current activity and days available. The same inputs always produce the same general plan. A shorter runway is not a reason to rush or ignore health concerns.</p>
        <div className="mt-5"><TrainingPlanBuilder /></div>
      </section>

      <section id="fuel" className="mb-10 scroll-mt-28">
        <h2>Fuel, sleep and hydration</h2>
        <p>Practice eating little and often on longer walks so you know which familiar snacks work for you. On the mountain, follow your guide&apos;s advice about drinking steadily; the route guidance commonly plans around 3 to 4 litres a day, adjusted for conditions and individual needs. Keep sleep consistent in the last week and avoid arriving depleted from last-minute training.</p>
      </section>

      <section id="situations" className="mb-10 scroll-mt-28">
        <h2>Special situations</h2>
        <div className="not-prose grid gap-3">
          {situations.map(([title, detail]) => <details key={title} className="rounded-2xl border border-sand bg-white p-4"><summary className="cursor-pointer font-semibold text-earth">{title}</summary><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></details>)}
        </div>
      </section>

      <section id="mistakes" className="mb-10 scroll-mt-28">
        <h2>Common training mistakes</h2>
        <div className="not-prose grid gap-3 sm:grid-cols-2">
          {mistakes.map(([title, detail]) => <article key={title} className="rounded-2xl border border-sand bg-white p-4"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-1 text-sm leading-6 text-muted">{detail}</p></article>)}
        </div>
      </section>

      <section id="readiness" className="mb-10 scroll-mt-28">
        <h2>Not sure how ready you are?</h2>
        <div className="not-prose rounded-2xl border border-gold/50 bg-gold/10 p-5">
          <p className="text-sm leading-6 text-earth">Use the <Link href="/kilimanjaro/guide/how-hard-is-kilimanjaro#readiness" className="font-semibold text-terracotta underline">readiness check in our how hard is Kilimanjaro guide</Link> to think through walking experience, time and itinerary options.</p>
        </div>
      </section>
      <MedicalDisclaimer />
      <section className="kili-guide-print-hide mt-10 rounded-3xl bg-forest p-6 text-white sm:p-8">
        <h2 className="font-heading text-2xl text-white">Train with a summit date in your diary</h2>
        <p className="mt-2 text-sm leading-6 text-white/80">Compare a scheduled group departure with a private climb, then choose an itinerary with enough time for your plans.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/kilimanjaro/group-departures" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-forest">Group departures</Link>
          <Link href="/kilimanjaro/private-climbs" className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-5 font-semibold text-white">Private climbs</Link>
        </div>
      </section>
    </ArticleLayout>
  );
}
