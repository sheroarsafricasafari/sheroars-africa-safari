import Link from "next/link";
import BestMonthPicker from "./BestMonthPicker";
import ArticleLayout from "./ArticleLayout";
import { MONTH_LEVELS } from "@/data/kilimanjaro";
import { DEPARTURES } from "@/data/kilimanjaro-group";
import { GUIDE_UPDATED } from "@/data/kilimanjaro-guide";

const toc = [
  { id: "quick-answer", label: "Quick answer" },
  { id: "month-by-month", label: "Month by month" },
  { id: "dry-seasons", label: "The drier windows" },
  { id: "rainy-season", label: "Rainy months" },
  { id: "route-choice", label: "Choosing a route" },
  { id: "full-moon", label: "Full-moon dates" },
  { id: "month-planner", label: "Interactive month planner" },
  { id: "booking-checklist", label: "Booking checklist" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "What are the best months to climb Kilimanjaro?", answer: "January to mid-March and June to October are the more established drier windows. June to October is popular, while January to mid-March is often quieter. Conditions vary from year to year." },
  { question: "Can I climb Kilimanjaro in April or May?", answer: "Yes, climbs operate during the long rains, but trails can be wet and cloud can limit views. Ask about route choice, daily conditions and any changes before confirming." },
  { question: "Is a full-moon climb better?", answer: "A full moon can add light and atmosphere to summit night, but it does not make the climb easier or guarantee clear skies. Your route length, preparation, acclimatisation and health matter more." },
  { question: "Which route is best in the rainy season?", answer: "Rongai approaches from the northern side and is often considered for wetter months. Rainfall is not guaranteed to stay on one side, so review current seasonal advice and the route itinerary." },
];

function monthSeasonLabel(monthIndex: number) {
  const item = DEPARTURES.find((departure) => Number(departure.start.slice(5, 7)) === monthIndex + 1);
  return item?.season === "green" ? "Green-season pricing" : "Peak-season pricing";
}

export default function BestTimeArticle() {
  const published = GUIDE_UPDATED;
  return (
    <ArticleLayout
      title="Best time to climb Kilimanjaro"
      path="/kilimanjaro/guide/best-time-to-climb"
      eyebrow="SEASONS, WEATHER AND DATES"
      summary="A practical month-by-month guide to Kilimanjaro's drier windows, rainy seasons, trail crowds and 2027 full-moon group departures."
      readTime="8 min read"
      image="/images/kilimanjaro/hero-sky.jpg"
      imageAlt="Clouds and high slopes on Mount Kilimanjaro"
      takeaways={[
        "January to mid-March and June to October are the more established drier windows.",
        "April and May bring the long rains; November has shorter showers and clearer spells.",
        "The busiest period is not automatically the best choice for every climber.",
        "The 2027 full-moon dates below come from the listed group departures and are not weather guarantees.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
        { label: "She Roars Africa Safari: 2027 group departures", href: "https://sheroarsafricasafari.com/kilimanjaro/group-departures" },
      ]}
    >
      <section id="quick-answer" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">The quick answer</h2>
        <p className="mt-4 text-base leading-8 text-muted">For a first planning pass, look at January to mid-March or June to October. The first is a warm, relatively quiet dry-season window; the second is the main dry period and attracts more climbers, especially from July to September. Neither window promises cloud-free skies or a successful summit. Kilimanjaro creates its own weather, and rain, wind, cold and visibility can change quickly with altitude.</p>
        <p className="mt-4 text-base leading-8 text-muted">The long rains usually fall from mid-March through May. November brings shorter rains, while December often has clear spells between showers. These months can mean quieter trails and greener lower slopes, but they require more tolerance for wet gear and uncertain views. A month is only one part of the decision: route, itinerary length, acclimatisation, preparation and your own comfort with changing conditions deserve equal attention.</p>
        <p className="mt-4 text-base leading-8 text-muted">If your dates are fixed, do not treat a season label as a reason to postpone automatically. Ask about recent trail conditions, the route&apos;s exposure, the operator&apos;s wet-weather plan and the exact cancellation or date-change terms. If your dates are flexible, compare the trade-offs in the month table before you decide.</p>
      </section>

      <section id="month-by-month" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Kilimanjaro month by month</h2>
        <p className="mt-4 text-base leading-8 text-muted">The summaries below are planning notes, not a forecast. Conditions on the lower slopes differ from the cold, exposed summit zone, and one season can include both clear days and heavy showers.</p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[690px] text-left text-sm">
            <thead className="bg-forest text-white"><tr><th className="p-3">Month</th><th className="p-3">Season signal</th><th className="p-3">Trail and view note</th><th className="p-3">Price season in listed 2027 departures</th></tr></thead>
            <tbody>{MONTH_LEVELS.map((item, index) => <tr key={item.m} className="border-t border-sand"><th scope="row" className="p-3 font-semibold text-earth">{item.m}</th><td className="p-3 text-muted">{item.level === "best" ? "Generally drier" : item.level === "wet" ? "Rain more likely" : "Mixed conditions"}</td><td className="p-3 text-muted">{item.notes}</td><td className="p-3 text-muted">{monthSeasonLabel(index)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">Peak and green price labels follow the existing 2027 departure and package data. Confirm the price for your actual route, date and group size in a written quote.</p>
      </section>

      <section id="dry-seasons" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">The drier climbing windows</h2>
        <h3 className="mt-6 font-heading text-2xl text-earth">January to mid-March</h3>
        <p className="mt-3 text-base leading-8 text-muted">The months after the short rains are commonly chosen for warmer lower slopes, generally drier walking and a less crowded feel than the mid-year peak. Fresh snow can appear near the summit, and summit-night temperatures remain cold. This window can suit climbers who want a good balance between trail conditions and a little more space, but the first half of March transitions toward the long rains. Ask your operator how the chosen route is affected by the exact travel dates.</p>
        <h3 className="mt-6 font-heading text-2xl text-earth">June to October</h3>
        <p className="mt-3 text-base leading-8 text-muted">This is the principal dry-season period and the busiest time on several routes. June can feel colder after the rains; July through September are popular months, with more people at trailheads and camps. October can bring shifting conditions as the short rains approach. If you choose this window, book around your preferred itinerary and allow time for travel delays rather than selecting a shorter route simply to fit a crowded calendar.</p>
        <p className="mt-4 text-base leading-8 text-muted">A dry-season climb is still a mountain climb. Wind, cold, cloud and brief rain are possible in every season. Pack for the full range of conditions and ask what the operator supplies, what you must carry and what happens if weather changes the plan.</p>
      </section>

      <section id="rainy-season" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Climbing during the rainy months</h2>
        <p className="mt-4 text-base leading-8 text-muted">The long rains are generally associated with mid-March to May, while November has a shorter rainy period. Wet trails can be muddy, clothing and tents need to dry between showers, and cloud may obscure views. The trade-off can be fewer climbers and a greener forest. Rain is not evenly distributed, and a dry spell is possible even in a rainy month. The right question is not simply “Will it rain?” but “How will the team manage wet, cold or low-visibility conditions on my route?”</p>
        <p className="mt-4 text-base leading-8 text-muted">Rongai approaches from the north and is often considered for wetter periods because the northern side can be drier. That is a tendency, not a guarantee. A route&apos;s surface, camp exposure and descent plan matter. If you are considering the long rains, request a packing plan for wet weather and ask about tent setup, drying arrangements, route alternatives and what is covered if conditions force a change.</p>
        <p className="mt-4 text-base leading-8 text-muted">A lower price in a green-season package should never be the only reason to choose it. Compare the total written cost, cancellation policy, the specific services included and your own tolerance for uncertain weather. Keep your schedule flexible around international flights and avoid placing a high-stakes event immediately after the climb.</p>
      </section>

      <section id="route-choice" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Choose a route for the season and for you</h2>
        <p className="mt-4 text-base leading-8 text-muted">If you have eight days, Lemosho gives a gradual western approach and a longer itinerary. Machame is a popular camping route with a climb-high, sleep-low day. Marangu uses huts and follows a different ascent and descent pattern. Rongai may be worth discussing for wetter months, and the Northern Circuit adds a longer, quieter northern traverse. No route removes altitude risk, and the number of days should be considered alongside the season.</p>
        <p className="mt-4 text-base leading-8 text-muted">Think about the experience you want as well as weather: do you prefer a busier social trail or a quieter approach? Are you comfortable camping? Can you take an extra day? How much time do you need to recover before onward travel? A route comparison gives more useful answers than a single “best month” list.</p>
        <Link href="/kilimanjaro/routes" className="mt-3 inline-flex min-h-11 items-center font-semibold text-terracotta underline underline-offset-4">Compare Kilimanjaro routes</Link>
      </section>

      <section id="full-moon" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Full-moon summit dates: light, not a guarantee</h2>
        <p className="mt-4 text-base leading-8 text-muted">A full moon can make the summit approach feel brighter and add atmosphere to the night. It does not shorten the climb, reduce the cold or change how altitude affects your body. Cloud can hide the moon, and the moonlight is not a substitute for a headlamp. If you want a full-moon date, match your start date to the actual summit date in the itinerary rather than assuming that a departure during a full-moon month will reach the summit on that night.</p>
        <p className="mt-4 text-base leading-8 text-muted">The 2027 group departures are scheduled so the listed summit date aligns with the full-moon date used in the departure data. Dates are shown to help you compare, not as a statement that weather or visibility is guaranteed. Custom private trips can use different dates.</p>
      </section>

      <section id="month-planner" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Find a month that fits your priorities</h2>
        <p className="mt-4 text-base leading-8 text-muted">The planner compares route, season, package prices and available 2027 group departures. Choose whether you care most about drier conditions, quieter trails, price or a full-moon summit. Its scores are a transparent planning aid based on the season notes and listed data; they are not a forecast, promise or recommendation about medical suitability.</p>
        <div className="not-prose mt-6"><BestMonthPicker /></div>
      </section>

      <section id="booking-checklist" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">A short booking checklist</h2>
        <ol className="mt-4 grid gap-3">
          {[
            "Ask for the complete itinerary with daily walking time, sleeping altitude and the summit plan.",
            "Check the total written price, park fees, inclusions, exclusions and any single supplement.",
            "Confirm how the operator handles rain, route changes, illness and a decision not to continue.",
            "Review your insurance policy for trekking at the planned altitude and emergency evacuation.",
            "Allow a recovery buffer after the climb and confirm transfers against your flight times.",
          ].map((item, index) => <li key={item} className="flex gap-4 rounded-2xl border border-sand bg-white p-4 text-sm leading-6 text-muted"><span className="font-heading text-xl text-terracotta">0{index + 1}</span>{item}</li>)}
        </ol>
        <p className="mt-4 text-base leading-8 text-muted">If you want help comparing a season with a particular route, send your date range and priorities. The team can explain the available options without treating one month as universally right for every climber.</p>
      </section>

      <p className="text-xs text-muted">Last reviewed {published}.</p>
    </ArticleLayout>
  );
}
