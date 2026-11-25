import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import AltitudeOxygenChart from "./AltitudeOxygenChart";
import AltitudePreventionChecklist from "./AltitudePreventionChecklist";
import AltitudeSleepChart from "./AltitudeSleepChart";
import AltitudeTrafficLight from "./AltitudeTrafficLight";
import MedicalDisclaimer from "./MedicalDisclaimer";

const path = "/kilimanjaro/guide/altitude-sickness";
const toc = [
  { id: "why-altitude-matters", label: "What altitude does" },
  { id: "three-illnesses", label: "Three altitude illnesses" },
  { id: "symptom-check", label: "Symptom prompt" },
  { id: "risk-reduction", label: "How to reduce risk" },
  { id: "sleeping-altitude", label: "Sleeping-altitude profiles" },
  { id: "prevention", label: "Prevention checklist" },
  { id: "medicines", label: "Medicines and your doctor" },
  { id: "extra-care", label: "Who needs extra care" },
  { id: "turnaround", label: "When to turn around" },
  { id: "myths", label: "Six myths" },
  { id: "faqs", label: "FAQs" },
  { id: "sources", label: "Sources" },
];

const faqs = [
  { question: "What are the first signs of altitude sickness?", answer: "A headache with loss of appetite, nausea, dizziness, unusual tiredness or poor sleep can be an early warning. Tell your guide at once rather than waiting to see if it passes." },
  { question: "How common is altitude sickness on Kilimanjaro?", answer: "Mild symptoms are common above about 3,000 metres. Serious illness is less common, which is why daily checks and early action matter." },
  { question: "Can I prevent it completely?", answer: "No. The realistic goal is to manage mild symptoms early and descend when needed. Time, pace and honest communication are important, but no itinerary can guarantee an individual outcome." },
  { question: "Should I take Diamox?", answer: "That is a decision for you and your doctor. We cannot give medical advice or doses. Discuss your health, allergies and other medicines with a qualified clinician." },
  { question: "Does being fit help?", answer: "Fitness helps with endurance but does not change your risk of altitude illness. A gradual itinerary and a slow pace are more relevant to acclimatisation." },
  { question: "What happens if I get sick on the mountain?", answer: "Tell your guide immediately and follow the team's assessment. Worsening or serious symptoms require urgent action, which can include descent and medical support.", href: "/kilimanjaro/safety", linkLabel: "Read the Kilimanjaro safety guide" },
  { question: "Can I climb if I have had altitude sickness before?", answer: "Possibly, but tell your doctor and operator before booking. Your previous experience is most useful when the altitude and ascent rate were similar; a longer itinerary or pre-climb acclimatisation may be discussed." },
  { question: "Does Mount Meru help?", answer: "Spending time at altitude before Kilimanjaro is a common preparation approach. Mount Meru is a popular warm-up, but it does not guarantee that you will acclimatise well on Kilimanjaro.", href: "/kilimanjaro/mount-meru" },
];

const riskCards = [
  ["Itinerary length", "A longer route gives your body more time to adapt. Compare the number of days and sleeping elevations, not just the route name."],
  ["Climb high, sleep low", "Some days climb to a higher point and return to a lower camp. The Lava Tower day on Machame and Lemosho is an example in those itineraries."],
  ["Pole pole", "Walk slowly and steadily. Fitness does not protect against altitude illness, and moving too quickly can make the effort harder."],
  ["Hydration and food", "Drink steadily and keep eating familiar food, even when your appetite is reduced. Do not treat water as a cure for altitude illness."],
  ["Daily checks", "Ask how the guide team checks climbers and responds to symptoms on your package."],
  ["Turn-around culture", "The summit is optional. Your guide's safety decision is final, and symptoms must be reported honestly."],
];

const extraCare = [
  ["Heart or lung disease", "Talk with your doctor about your condition, altitude and the demands of the climb before booking."],
  ["Sleep apnoea", "Discuss altitude, sleep and any equipment or treatment needs with your doctor before travel."],
  ["Sickle cell trait", "Ask a clinician familiar with your health history about altitude exposure and your individual risk."],
  ["Diabetes or epilepsy", "Plan with your doctor for exertion, altitude, medication and the logistics of a multi-day trek."],
  ["Previous altitude illness", "Tell your doctor and operator what happened, at what altitude and how quickly you ascended."],
  ["Pregnancy", "We do not recommend climbing while pregnant. Seek medical advice and follow current high-altitude guidance."],
  ["Children", "Children can be as susceptible to altitude illness as adults. The park minimum age is 10; discuss the climb with a doctor and operator."],
  ["Older climbers", "Age alone does not determine suitability. Discuss your health and consider a longer itinerary with your doctor."],
];

const myths = [
  ["Fit people do not get it", "False. Fitness does not prevent altitude illness."],
  ["Diamox stops it completely", "False. Any medicine decision belongs with you and your doctor, and medication is not a guarantee."],
  ["Drinking loads of water cures it", "False. Drink steadily, but water is not a treatment for altitude illness."],
  ["You can push through a headache", "Do not ascend to sleep while symptomatic. Tell your guide and follow their instructions."],
  ["Young people are safe", "False. Children and young adults can also be affected."],
  ["If you felt fine last time, you will be fine this time", "Not necessarily. Previous experience is most useful when altitude and ascent rate were similar."],
];

export default function AltitudeArticle() {
  return (
    <ArticleLayout
      title="Altitude Sickness on Kilimanjaro: Symptoms, Prevention and What to Do"
      path={path}
      eyebrow="RECOGNIZE, REPORT AND RESPOND"
      summary="Understand acute mountain sickness, HAPE and HACE, how to lower risk and when symptoms mean you must descend."
      readTime="12 min read"
      image="/images/kilimanjaro/zones-summit.jpg"
      imageAlt="The high-altitude summit zone of Kilimanjaro"
      takeaways={[
        "Altitude illness is about speed and time, not fitness.",
        "Mild symptoms can happen and should be reported early.",
        "HAPE and HACE are emergencies. Descent is essential.",
        "Tell your guide everything, even if a symptom seems mild.",
        "A longer itinerary gives your body more time to adapt.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "CDC Yellow Book: High-altitude travel and altitude illness", href: "https://wwwnc.cdc.gov/travel/yellowbook/2024/environmental-hazards-risks/high-altitude-travel-and-altitude-illness" },
        { label: "Wilderness Medical Society: Clinical practice guidelines for acute altitude illness", href: "https://wms.org/magazine/magazine/1252/Acute-Altitude-Illness-Guidelines/default.aspx" },
      ]}
    >
      <p className="mb-9 text-xl leading-8 text-earth">Almost everyone feels the altitude on Kilimanjaro. The goal is not to avoid every symptom. It is to spot problems early, give your body time to adapt and go down when it is needed.</p>

      <section id="why-altitude-matters" className="mb-10 scroll-mt-28">
        <h2>What altitude does to your body</h2>
        <p>At height, air pressure is lower, so each breath provides less oxygen to the body. Uhuru Peak is 5,895 metres above sea level, where the available oxygen is about half of sea-level levels. Over days, the body responds by breathing more deeply, making more red blood cells and shifting fluids. Acclimatisation takes time and does not guarantee that symptoms will not occur.</p>
        <div className="mt-5"><AltitudeOxygenChart /></div>
        <p className="mt-4">The main factors you can influence are the altitude where you start and how quickly you ascend. Training and fitness do not change the risk. Sex plays a small role, and children can be as susceptible as adults. Past experience is the best guide only when the previous altitude and ascent rate were similar.</p>
      </section>

      <section id="three-illnesses" className="mb-10 scroll-mt-28">
        <h2>Three altitude illnesses, one clear response</h2>
        <p>This table describes warning signs, not a way to diagnose yourself. Tell your guide about any symptom, and seek urgent help for severe or worsening signs.</p>
        <div className="not-prose mt-5 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">What to know</th><th scope="col" className="p-4">AMS</th><th scope="col" className="p-4">HACE</th><th scope="col" className="p-4">HAPE</th></tr></thead>
            <tbody>
              <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">Severity</th><td className="p-4"><span className="mb-2 block h-2 rounded-full bg-gold" />Needs attention</td><td className="p-4"><span className="mb-2 block h-2 rounded-full bg-red-700" />Emergency</td><td className="p-4"><span className="mb-2 block h-2 rounded-full bg-red-700" />Emergency</td></tr>
              <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">Looks like</th><td className="p-4 leading-6 text-muted">Headache plus loss of appetite, nausea or vomiting, fatigue or dizziness.</td><td className="p-4 leading-6 text-muted">Confusion, loss of coordination, drowsiness or unusual behaviour.</td><td className="p-4 leading-6 text-muted">Breathlessness beyond expected effort, then at rest; a dry or wet cough, chest tightness or pink, frothy mucus.</td></tr>
              <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">Typical timing</th><td className="p-4 leading-6 text-muted">Often 2 to 12 hours after arriving at a new altitude.</td><td className="p-4 leading-6 text-muted">Can progress quickly at altitude.</td><td className="p-4 leading-6 text-muted">Can develop during ascent at altitude; report breathlessness or cough immediately.</td></tr>
              <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">What to do</th><td className="p-4 leading-6 text-muted">Do not ascend to sleep while symptomatic. If symptoms worsen, descend; a descent of at least about 300 m is a first step.</td><td className="p-4 leading-6 text-muted">Emergency: immediate descent, oxygen and medical help.</td><td className="p-4 leading-6 text-muted">Emergency: immediate descent, oxygen and medical help. Descent and oxygen work better than any tablet.</td></tr>
              <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">What your team should explain</th><td colSpan={3} className="p-4 leading-6 text-muted">Ask your operator how guides assess symptoms, make ascent or descent decisions and access medical support on your specific itinerary.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">Mild AMS symptoms may settle in 12 to 48 hours if you do not go higher. A pulse oximeter can help track acclimatisation, but a reading can be normal or only slightly low with AMS and is just one part of an assessment.</p>
      </section>

      <section id="symptom-check" className="mb-10 scroll-mt-28">
        <h2>Use this symptom prompt to speak up</h2>
        <p>Select any symptoms you are experiencing. This tool does not diagnose or decide whether it is safe to continue.</p>
        <div className="mt-5"><AltitudeTrafficLight /></div>
      </section>

      <section id="risk-reduction" className="mb-10 scroll-mt-28">
        <h2>How to reduce your risk on Kilimanjaro</h2>
        <div className="not-prose grid gap-4 sm:grid-cols-2">
          {riskCards.map(([title, detail]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></article>)}
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">Ask your operator about their <Link href="/kilimanjaro/safety#daily-checks" className="font-semibold text-terracotta underline">daily health checks</Link> and the circumstances in which the guide will turn a climber around.</p>
        <p className="mt-4">Above about 3,000 m, a common guideline is to increase sleeping altitude by no more than about 500 m per day and add a rest day for every 1,000 m of sleeping-altitude gain. Spending 2 to 3 nights around 2,500 to 2,750 m beforehand is strongly protective. Day walks that return lower to sleep are easier on the body than sleeping at the highest point reached.</p>
      </section>

      <section id="sleeping-altitude" className="mb-10 scroll-mt-28">
        <h2>Sleeping altitude: an honest look at the routes</h2>
        <p>Use the route and itinerary controls to see sleeping altitude and the change from the previous night, including a hotel night around 900 m when it is not already in the itinerary data. These figures compare route profiles and do not predict how any one person will respond.</p>
        <div className="mt-5"><AltitudeSleepChart /></div>
      </section>

      <section id="prevention" className="mb-10 scroll-mt-28">
        <h2>A practical prevention checklist</h2>
        <p>The aim is not to promise zero symptoms. It is to choose a thoughtful itinerary, move steadily and speak up early.</p>
        <div className="mt-5"><AltitudePreventionChecklist /></div>
        <p className="mt-4">Avoid alcohol during the first two days at altitude and do not use alcohol or sedatives as sleep aids. Keep exercise gentle on arrival at altitude. If you regularly use caffeine, keeping your usual intake can help avoid withdrawal headaches.</p>
      </section>

      <section id="medicines" className="mb-10 scroll-mt-28">
        <h2>Medicines and your doctor</h2>
        <p>Some climbers discuss prescription medicine with a clinician to help prevent altitude illness. It is not a guarantee and can have side effects. Whether any medicine is appropriate depends on your health, allergies and other medicines. Book a travel-clinic or high-altitude appointment 6 to 8 weeks before your climb.</p>
        <p>Acetazolamide and dexamethasone are medicines discussed in altitude guidance for particular uses. Do not start, stop or change medication based on this article. Emergency medicines and oxygen should only be used under medical direction. No doses are provided here.</p>
        <div className="not-prose mt-5 rounded-2xl border border-sand bg-white p-5">
          <h3 className="font-heading text-xl text-earth">Questions to ask your doctor</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted">
            <li>Is this climb appropriate for my health and current medicines?</li>
            <li>Does my medical history change my altitude or exertion risk?</li>
            <li>Should I discuss any prescription medicine for altitude?</li>
            <li>What symptoms mean I should stop and seek urgent care?</li>
            <li>What should I carry and how should I manage my existing prescriptions?</li>
          </ol>
        </div>
      </section>

      <section id="extra-care" className="mb-10 scroll-mt-28">
        <h2>Who needs extra care before booking?</h2>
        <div className="not-prose grid gap-3">
          {extraCare.map(([title, detail]) => <details key={title} className="rounded-2xl border border-sand bg-white p-4"><summary className="cursor-pointer font-semibold text-earth">{title}</summary><p className="mt-2 text-sm leading-6 text-muted">{detail}</p></details>)}
        </div>
        <p className="mt-4 font-semibold text-earth">Talk to your doctor and tell us before you book.</p>
      </section>

      {/* TODO(CONFIRM): verify that references to oxygen, stretcher support and rescue procedures match the service delivered for each route. */}
      <section id="turnaround" className="mb-10 scroll-mt-28">
        <h2>When we turn you around</h2>
        <p>A guide&apos;s safety decision is final. Worsening symptoms, red-flag signs or concerning oxygen readings that do not recover can mean the climb must stop. No summit is worth ignoring a serious warning sign.</p>
        <p>Depending on the situation and route, a descent plan may involve oxygen, a stretcher plan or other medical support. Ask how the team coordinates care and evacuation, and check that your insurance covers trekking to the planned altitude and emergency evacuation. Read the <Link href="/kilimanjaro/safety#rescue" className="font-semibold text-terracotta underline">rescue information</Link> and <Link href="/kilimanjaro/safety#insurance" className="font-semibold text-terracotta underline">insurance guidance</Link>.</p>
      </section>

      <section id="myths" className="mb-10 scroll-mt-28">
        <h2>Six myths about altitude illness</h2>
        <div className="not-prose grid gap-3 sm:grid-cols-2">
          {myths.map(([title, detail]) => <article key={title} className="rounded-2xl border border-sand bg-white p-4"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-1 text-sm leading-6 text-muted">{detail}</p></article>)}
        </div>
      </section>
      <MedicalDisclaimer />
      <section className="kili-guide-print-hide mt-10 rounded-3xl bg-forest p-6 text-white sm:p-8">
        <h2 className="font-heading text-2xl text-white">Choose enough days</h2>
        <p className="mt-2 text-sm leading-6 text-white/80">Compare the route profiles and read how our guides approach mountain safety before you choose.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/kilimanjaro/routes" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-forest">See routes</Link>
          <Link href="/kilimanjaro/safety" className="inline-flex min-h-11 items-center rounded-full border border-white/50 px-5 font-semibold text-white">Safety page</Link>
        </div>
      </section>
    </ArticleLayout>
  );
}
