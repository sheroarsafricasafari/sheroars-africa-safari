import Link from "next/link";
import AltitudeProfile from "@/components/kilimanjaro/AltitudeProfile";
import DaysChart from "@/components/kilimanjaro/DaysChart";
import ArticleLayout from "./ArticleLayout";
import DayHoursStrip from "./DayHoursStrip";
import DifficultyMeter from "./DifficultyMeter";
import MythCards from "./MythCards";
import ReadinessCheck from "./ReadinessCheck";
import { ROUTES } from "@/data/kilimanjaro";
import { SUCCESS_RATE_GUIDE } from "@/data/kilimanjaro-guide";

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "what-makes-hard", label: "What makes it hard" },
  { id: "altitude", label: "Altitude and acclimatisation" },
  { id: "days-matter", label: "Why days matter" },
  { id: "route-comparison", label: "Compare route difficulty" },
  { id: "a-real-day", label: "A real day on trail" },
  { id: "success-rates", label: "Summit rates" },
  { id: "myths", label: "Common myths" },
  { id: "training-plan", label: "Training plan" },
  { id: "readiness", label: "Readiness check" },
  { id: "red-flags", label: "Questions to ask" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "How hard is Kilimanjaro for a beginner?", answer: "It is a demanding multi-day trek, but technical climbing experience is not required on standard routes. Build walking endurance, choose enough days and discuss health concerns with a qualified clinician." },
  { question: "How many days should I choose?", answer: "Seven or eight days gives more time to adapt than a short itinerary. The best choice depends on route, experience, health and how much time you can allow." },
  { question: "Can I climb Kilimanjaro without training?", answer: "It is unwise to arrive without preparing for consecutive long walks. Build your walking and aerobic base gradually and practice with the footwear and pack you will use." },
  { question: "Does being fit guarantee I will reach the summit?", answer: "No. Fitness can help with physical effort, but it does not guarantee acclimatisation or prevent altitude illness. The summit is never guaranteed." },
];

const lemosho = ROUTES.find((route) => route.slug === "lemosho");
if (!lemosho) throw new Error("The Lemosho route data is missing.");

export default function HowHardArticle() {
  return (
    <ArticleLayout
      title="How hard is Kilimanjaro?"
      path="/kilimanjaro/guide/how-hard-is-kilimanjaro"
      eyebrow="DIFFICULTY, ALTITUDE AND PREPARATION"
      summary="A realistic guide to the long walking days, altitude, summit night and training choices that shape a Kilimanjaro climb."
      readTime="9 min read"
      image="/images/kilimanjaro/zones-summit.jpg"
      imageAlt="Rock and ice in Kilimanjaro's high-altitude summit zone"
      takeaways={[
        "Kilimanjaro is a demanding trek with long walking days, cold and high altitude.",
        "Technical climbing skills are not required on the standard trekking routes.",
        "Fitness helps with effort but does not prevent altitude illness or guarantee a summit.",
        "A gradual itinerary, honest symptom reporting and a safe turnaround plan matter.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Centers for Disease Control and Prevention: High-altitude travel", href: "https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes" },
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
      ]}
    >
      <section id="quick-answer" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">The quick answer</h2>
        <p className="mt-4 text-base leading-8 text-muted">Kilimanjaro is physically demanding, mostly because you walk for several hours on consecutive days, sleep at increasing altitude and finish with a long, cold summit attempt. The standard routes are trekking routes rather than technical climbs; you do not need to use ropes or have mountaineering experience. That does not make the mountain easy. The thinner air, changing weather, uneven terrain and accumulated fatigue affect people differently.</p>
        <p className="mt-4 text-base leading-8 text-muted">Good preparation helps you enjoy the walking and carry your daypack comfortably. It cannot guarantee that you will acclimatise well, prevent altitude illness or reach Uhuru Peak. The right itinerary gives you time to move gradually, and the guide team needs to make health and safety decisions even when that means turning around. Reaching a lower camp safely is more important than a summit photo.</p>
        <p className="mt-4 text-base leading-8 text-muted">If you are choosing between a shorter and longer route, compare the daily profile and acclimatisation opportunities, not only total distance or price. Many climbers find seven or eight days a useful starting point for comparison, but personal needs differ. Ask a qualified clinician about medical history, medication or concerns about high altitude before booking.</p>
      </section>

      <section id="what-makes-hard" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">What makes the climb difficult?</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            ["Altitude", "At high elevation, less oxygen is available with each breath. Acclimatisation varies by person, and fitness does not remove this challenge."],
            ["Time on your feet", "Most days involve sustained walking. A slow pace can still feel tiring when repeated over several days."],
            ["Summit night", "The summit attempt begins in darkness, often around midnight, and combines cold, fatigue and a long ascent and descent."],
            ["Weather and terrain", "The route passes through different climate zones. Trails can be rocky, dusty, muddy or exposed, and weather can change."],
            ["Sleep and appetite", "Some people sleep poorly or feel less hungry at altitude. Tell your guide if symptoms affect your rest, food or ability to walk."],
            ["Emotional effort", "The mountain is a long process with no guarantee of reaching the summit. Support, pacing and a flexible mindset help."],
          ].map(([title, copy]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{copy}</p></article>)}
        </div>
      </section>

      <section id="altitude" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Altitude and acclimatisation</h2>
        <p className="mt-4 text-base leading-8 text-muted">Uhuru Peak reaches 5,895 metres. On the way up, a route can take you higher during the day and then bring you down to sleep lower. This climb-high, sleep-low pattern is one reason the day&apos;s highest point and sleeping altitude are both useful itinerary details. It is not a guarantee of how your body will respond, and the guide&apos;s assessment of your condition remains important.</p>
        <p className="mt-4 text-base leading-8 text-muted">A route profile makes the sequence easier to see. The Lemosho example below shows the sleeping altitude and the daily high point from the listed route data. A steep profile is not automatically wrong for everyone, and a gradual profile does not make altitude risk disappear. Compare it with the number of days available and your personal situation.</p>
        <div className="not-prose mt-6 rounded-2xl border border-sand bg-white p-4 sm:p-6"><AltitudeProfile route={lemosho} /></div>
        <div className="mt-5 rounded-2xl border-l-4 border-terracotta bg-white p-5">
          <h3 className="font-heading text-xl text-earth">When to tell your guide</h3>
          <p className="mt-2 text-sm leading-6 text-muted">Report symptoms promptly, including headache, nausea, dizziness, unusual exhaustion, poor coordination or breathlessness at rest. Do not wait for symptoms to become severe, and do not conceal them to keep the summit attempt on schedule. Follow the guide team&apos;s instructions about rest, descent or additional care.</p>
          <p className="mt-2 text-xs leading-5 text-muted">This is general information, not medical advice. Discuss personal risk, medication and travel fitness with a qualified medical professional.</p>
        </div>
        <p className="mt-4 text-base leading-8 text-muted">For a closer look at warning signs and what to do, read the <Link href="/kilimanjaro/guide/altitude-sickness" className="font-semibold text-terracotta underline underline-offset-4">altitude sickness guide</Link>.</p>
      </section>

      <section id="days-matter" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Why the number of days matters</h2>
        <p className="mt-4 text-base leading-8 text-muted">A shorter itinerary compresses the same mountain into fewer days. That may fit a tight schedule, but leaves less time for gradual ascent and rest. An additional day can make room for an acclimatisation walk, a more measured itinerary or a quieter transition between camps. It also adds cost and time away, so weigh both sides rather than choosing an extra day automatically.</p>
        <p className="mt-4 text-base leading-8 text-muted">The chart shows broad operator-reported summit-success ranges by itinerary length. These are indicative ranges, not independently audited statistics and not a prediction for any individual. Operators can use different group populations, routes and definitions of success. Ask for the source, route, time period and denominator behind any percentage presented to you.</p>
        <p className="mt-4 text-base leading-8 text-muted">For a personal comparison, look at the day-by-day sleeping altitudes, rest or acclimatisation days and the length of summit day. A longer plan is only useful if the route and support fit your needs. Discuss route options with an operator and medical concerns with a clinician.</p>
        <p className="mt-4 text-base leading-8 text-muted">Read the <Link href="/kilimanjaro/guide/success-rates" className="font-semibold text-terracotta underline underline-offset-4">full guide to Kilimanjaro success-rate claims</Link> for common reported ranges and questions to ask an operator.</p>
      </section>

      <section id="route-comparison" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Compare route difficulty</h2>
        <p className="mt-4 text-base leading-8 text-muted">Difficulty ratings are relative summaries from the existing route data. Terrain, crowding and sleeping arrangements are different on each route, and a rating cannot predict your experience. Use the selector to compare the broad route profile, then review the actual itinerary.</p>
        <div className="not-prose mt-6"><DifficultyMeter /></div>
        <p className="mt-4 text-base leading-8 text-muted">If you are new to multi-day trekking, focus on a manageable pace, enough walking days and a route whose daily profile you understand. If you have previous high-altitude experience, still allow time to adapt. Experience is useful context, not immunity.</p>
      </section>

      <section id="a-real-day" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">A real day on the trail</h2>
        <p className="mt-4 text-base leading-8 text-muted">The week is not one continuous sprint. A normal walking day may include a gradual start, breaks, lunch and time at camp to rest. The summit day is the exception: it is longer, starts in darkness and is followed by a substantial descent. The strip below follows the listed Machame 7-day itinerary. Use the arrows or swipe to see the days.</p>
        <div className="not-prose mt-6"><DayHoursStrip /></div>
        <p className="mt-4 text-base leading-8 text-muted">Walking hours are estimates, not deadlines. Weather, trail traffic, group pace, rest breaks and how you feel can change the day. Do not compare your pace with another climber or skip water and food to keep up. Ask how your operator supports different walking speeds and what happens if someone needs to descend.</p>
        <p className="mt-4 text-base leading-8 text-muted">See the <Link href="/kilimanjaro/guide/summit-night-uhuru-peak" className="font-semibold text-terracotta underline underline-offset-4">hour-by-hour summit-night guide</Link> for a closer look at the cold, long ascent and descent.</p>
      </section>

      <section id="success-rates" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Summit success rates need context</h2>
        <p className="mt-4 text-base leading-8 text-muted">Reported summit rates commonly improve with more days, but there is no universal rate for “Kilimanjaro.” Results differ by operator, route, season, participant selection and how the number is calculated. Ask whether the percentage includes everyone who started, whether it is specific to the itinerary and when the data was collected.</p>
        <div className="not-prose mt-6 rounded-2xl border border-sand bg-white p-5 sm:p-7"><DaysChart data={SUCCESS_RATE_GUIDE} /></div>
        <p className="mt-3 text-xs leading-5 text-muted">Indicative operator-reported ranges: 5 days, 30% or less; 6 days, 50 to 70%; 7 days, 80 to 85%; 8 days, 90% or more; 9 days, 90 to 95%. These ranges are not a guarantee and should be checked against the operator&apos;s underlying data.</p>
      </section>

      <section id="myths" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Six common myths about difficulty</h2>
        <p className="mt-4 text-base leading-8 text-muted">Tap each card to reveal a more useful way to think about the climb.</p>
        <div className="not-prose mt-5"><MythCards /></div>
      </section>

      <section id="training-plan" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Prepare gradually for long walking days</h2>
        <p className="mt-4 text-base leading-8 text-muted">Build a comfortable walking routine, practice on varied terrain and give yourself time to recover. Training can help with physical effort, but it does not prevent altitude illness or guarantee a summit. If you are new to exercise or have health concerns, seek qualified advice before changing your activity.</p>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Base · weeks 1 to 3", "Build the habit with regular walks, easy cardio and basic strength."],
            ["Build · weeks 4 to 6", "Add hills, longer walks and gradual pack practice."],
            ["Peak · weeks 7 to 11", "Practice longer days, consecutive hikes and controlled descents."],
            ["Taper · week 12", "Reduce training volume, keep movement easy and prioritize rest."],
          ].map(([phase, description]) => <li key={phase} className="rounded-2xl border border-sand bg-white p-4"><h3 className="font-semibold text-earth">{phase}</h3><p className="mt-2 text-sm leading-6 text-muted">{description}</p></li>)}
        </ol>
        <p className="mt-4 text-base leading-8 text-muted">For a week-by-week plan and flexible plan builder, <Link href="/kilimanjaro/guide/training-and-fitness" className="font-semibold text-terracotta underline underline-offset-4">Get the full plan</Link>.</p>
      </section>

      <section id="readiness" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Check your preparation habits</h2>
        <p className="mt-4 text-base leading-8 text-muted">This short check asks about training routine, walking experience, itinerary length and preparation. It is deliberately not a medical screen and cannot predict a summit. Use the result to identify what you might practice next.</p>
        <div className="not-prose mt-6"><ReadinessCheck /></div>
      </section>

      <section id="red-flags" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Questions to ask before you book</h2>
        <p className="mt-4 text-base leading-8 text-muted">A responsible planning conversation should be specific about the route, crew, daily health checks, emergency decisions, descent arrangements and what is included. Ask who makes the decision to turn around and how the rest of the group is supported if someone becomes unwell. Get the answers in writing where they affect the itinerary or cost.</p>
        <Link href="/kilimanjaro/guides-and-porters#eight-questions" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-forest px-5 font-semibold text-white">Read the eight questions to ask a climb operator</Link>
        <p className="mt-4 text-base leading-8 text-muted">Also confirm that your travel insurance covers trekking at the planned elevation and emergency evacuation. Read exclusions directly with your insurer. Leave enough time for recovery and avoid a schedule that makes it difficult to follow safety advice.</p>
      </section>
    </ArticleLayout>
  );
}
