import Link from "next/link";
import { ArrowRight, Check, HeartPulse, ShieldCheck } from "lucide-react";
import PageHero from "@/components/inner/PageHero";
import RelatedLinks from "@/components/inner/RelatedLinks";
import Callout from "@/components/inner/Callout";
import FaqAccordion from "@/components/inner/FaqAccordion";
import CtaBanner from "@/components/inner/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import SplitReveal from "@/components/motion/SplitReveal";
import DrawPath from "@/components/motion/DrawPath";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import AltitudeProfile from "@/components/kilimanjaro/AltitudeProfile";
import DaysChart from "@/components/kilimanjaro/DaysChart";
import { StickySectionNav } from "@/components/destinations/Interactive";
import JsonLd from "@/components/seo/JsonLd";
import SafetyPrintButton from "./PrintButton";
import SpO2Explainer from "./SpO2Explainer";
import EquipmentCards from "./EquipmentCards";
import { INSURANCE_CHECKLIST } from "@/data/safety";
import { PACKAGES, profileOf } from "@/data/kilimanjaro-packages";
import { siteConfig } from "@/data/site";
import { buildFaqJsonLd } from "@/lib/seo";

const pagePath = "/kilimanjaro/safety";
const recommendedClimb = PACKAGES.find((item) => item.slug === "machame-7-day");
if (!recommendedClimb) throw new Error("Missing Machame seven-day package for the safety page.");
const altitudeProfile = profileOf(recommendedClimb);

const faqItems = [
  { question: "Is Kilimanjaro safe?", answer: "Kilimanjaro is a serious high-altitude trek. Many people who prepare well and choose a longer route complete it, but altitude illness is a risk. Time, pace, monitoring and honest communication help reduce risk. We do not publish death or accident statistics without a dated source." },
  { question: "Can I climb with a medical condition?", answer: "Discuss your plan with your doctor before booking, especially if you have a heart, lung or blood condition, are pregnant, or take regular medicine. Your doctor can advise on your individual situation." },
  { question: "What happens if I get altitude sickness?", answer: "Tell your guide immediately. The team can slow down, rest, reassess symptoms and decide whether descent is needed. Worsening symptoms require descent; emergency oxygen may help symptoms during descent but does not cure altitude illness." },
  { question: "Who decides if I turn back?", answer: "Your guide makes safety decisions based on your symptoms, observations and the conditions. A summit is optional, and the guide may decide that a climber should rest or descend." },
  { question: "Do you carry oxygen?", answer: "Emergency oxygen is part of the equipment list shown here. Its availability for a particular climb must be reconfirmed in your written itinerary. Oxygen can relieve symptoms but descent is the treatment." },
  { question: "What if I need evacuation?", answer: "Ground evacuation by stretcher is a first response from high camps. Helicopter evacuation may be possible when authorised and when weather and daylight allow. Your guide coordinates next steps." },
  { question: "How much does a helicopter evacuation cost?", answer: "Costs can reach several thousand dollars and depend on the circumstances. Confirm that your policy covers the evacuation dispatch itself, not only medical treatment." },
  { question: "What insurance do I need?", answer: "Choose cover for trekking to at least 6,000 m, emergency helicopter evacuation, medical expenses, repatriation, search-and-rescue dispatch, cancellation and curtailment. Declare existing conditions and read exclusions carefully." },
  { question: "Is Kilimanjaro safe for women and solo travellers?", answer: "Climbs are supported by a guide team, and solo travellers can request a private climb or join an available group departure. Discuss your needs and comfort with us before booking." },
  { question: "Is it safe for children?", answer: "The Kilimanjaro park minimum age is 10. Children must be accompanied by a parent or guardian. Discuss the route, altitude and your child's health with a doctor." },
  { question: "What about the cold?", answer: "Temperatures drop sharply at altitude and summit night is especially cold. Pack insulating layers, a warm hat and gloves, and waterproof outer layers." },
  { question: "What about drinking water?", answer: "Mountain drinking water is treated and boiled by the crew. Ask what water treatment and refill arrangements are included in your itinerary." },
  { question: "Can I take Diamox?", answer: "Acetazolamide, often called Diamox, is a prescription medicine some climbers use to help prevent altitude sickness. Ask your doctor whether it is suitable for you. We do not give medical advice or dosing." },
  { question: "What if my symptoms are mild?", answer: "Tell your guide rather than hiding symptoms. Mild symptoms can change, so the guide will assess how you feel, check your overall condition and decide whether to rest, hold the ascent or descend." },
];

const layers = [
  { title: "Before the climb", href: "#before-you-go", text: "Choose enough days, review your health, train and arrange suitable insurance." },
  { title: "On the mountain", href: "#daily-checks", text: "Walk pole pole, hydrate, check health and follow descent decisions." },
  { title: "If something goes wrong", href: "#rescue", text: "Use the crew plan, first response and evacuation cover." },
];

const rescueSteps = [
  ["Recognise", "Your guide notices symptoms or a concerning trend and asks how you feel."],
  ["Treat and descend", "The guide may use oxygen for temporary support while arranging rest and descent. Oxygen does not cure altitude illness."],
  ["Evacuate", "Ground stretcher evacuation is a first-line response from high camps. Helicopter evacuation depends on authorisation, daylight and conditions."],
  ["Hospital care", "Continue to appropriate medical care in Moshi or Arusha. We do not name a specific facility."],
  ["Insurance and repatriation", "Contact your insurer's emergency assistance service and follow its instructions for expenses and repatriation."],
];

export default function SafetyPage() {
  return (
    <main className="bg-cream">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", siteConfig.url).toString() },
          { "@type": "ListItem", position: 2, name: "Kilimanjaro", item: new URL("/kilimanjaro", siteConfig.url).toString() },
          { "@type": "ListItem", position: 3, name: "Kilimanjaro Safety", item: new URL(pagePath, siteConfig.url).toString() },
        ],
      }} />
      <JsonLd data={buildFaqJsonLd(faqItems)} />
      {/* TODO(REPLACE): replace the current Kilimanjaro placeholder with a calm original safety hero image. */}
      <PageHero eyebrow="SAFETY ON KILIMANJARO" title="Safety is the climb." titleContent={<SplitReveal text="Safety is the climb." />} subtitle="The summit is optional. Coming home is not. This is how we plan, monitor and decide, every day on the mountain."
        image={{ src: "/images/kilimanjaro/hero-sky.jpg", alt: "Kilimanjaro's high-altitude landscape beneath a quiet morning sky" }} breadcrumbs={[{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: "Safety", href: pagePath }]} primaryCta={{ label: "Understand altitude", href: "#altitude" }} secondaryCta={{ label: "Ask a safety question", href: siteConfig.whatsappUrlWithMessage("Hello She Roars, I have a question about Kilimanjaro safety.") }} parallax afterSubtitle={<div className="mx-auto mt-8 max-w-3xl text-gold" aria-hidden="true"><DrawPath d="M5 60 H190 L215 60 L230 25 L255 95 L275 45 L295 60 H510 L535 60 L550 25 L575 95 L595 45 L615 60 H995" className="h-20 w-full" duration={3} /></div>} />
      {/* TODO(CONFIRM): verify twice-daily health checks and emergency oxygen provision for every package before publication. */}
      <div className="bg-forest py-7"><Container><dl className="grid gap-3 text-center sm:grid-cols-3"><div className="rounded-2xl border border-white/15 bg-white/5 p-4"><dt className="font-heading text-2xl text-gold">2</dt><dd className="mt-1 text-sm text-cream/85">health checks a day</dd></div><div className="rounded-2xl border border-white/15 bg-white/5 p-4"><dt className="font-heading text-2xl text-gold">Emergency oxygen</dt><dd className="mt-1 text-sm text-cream/85">carried by the crew</dd></div><div className="rounded-2xl border border-white/15 bg-white/5 p-4"><dt className="font-heading text-2xl text-gold">Guide-led</dt><dd className="mt-1 text-sm text-cream/85">descent decisions</dd></div></dl></Container></div>
      <StickySectionNav items={[{ id: "approach", label: "Approach" }, { id: "altitude", label: "Altitude" }, { id: "daily-checks", label: "Daily checks" }, { id: "rescue", label: "If something goes wrong" }, { id: "insurance", label: "Insurance" }, { id: "before-you-go", label: "Before you go" }, { id: "faqs", label: "FAQ" }]} cta={{ label: "See routes", href: "/kilimanjaro/routes" }} />

      <Section id="approach" background="cream">
        <Container><SectionHeading eyebrow="A PLAN FOR EVERY PART OF THE CLIMB" title="Three layers of safety" /><div className="grid gap-4 lg:grid-cols-3">{layers.map((layer, index) => <a key={layer.title} href={layer.href} className="rounded-3xl border border-sand bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift motion-reduce:transform-none"><p className="font-heading text-4xl text-gold">0{index + 1}</p><h3 className="mt-3 font-heading text-2xl text-earth">{layer.title}</h3><p className="mt-2 text-sm leading-6 text-muted">{layer.text}</p><span className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta">Explore <ArrowRight aria-hidden="true" size={16} /></span></a>)}</div></Container>
      </Section>

      <Section id="altitude" background="sand">
        <Container><SectionHeading eyebrow="KNOW THE SIGNS" title="Altitude illness, explained" subtitle="Symptoms can begin above 3,000 m. Mild symptoms are common; serious altitude illness needs prompt action." />
          <div className="overflow-x-auto rounded-2xl border border-sand bg-white shadow-card"><table className="w-full min-w-[820px] text-left text-sm"><thead className="bg-forest text-white"><tr>{["Condition", "Symptoms", "How serious", "What we do"].map((item) => <th key={item} scope="col" className="p-4">{item}</th>)}</tr></thead><tbody>
            <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">AMS, acute mountain sickness</th><td className="p-4 leading-6 text-muted">Headache with nausea, fatigue, dizziness or poor sleep.</td><td className="p-4 leading-6 text-muted">Often mild, but can worsen.</td><td className="p-4 leading-6 text-muted">Slow down and rest. Do not ascend with worsening symptoms. Descend if symptoms worsen.</td></tr>
            <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">HAPE, fluid in the lungs</th><td className="p-4 leading-6 text-muted">Breathlessness at rest, persistent cough, chest tightness; sometimes pink or frothy sputum.</td><td className="p-4 leading-6 text-muted">Can become life-threatening within hours.</td><td className="p-4 leading-6 text-muted">Treat as an emergency. Immediate descent and urgent medical care.</td></tr>
            <tr className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">HACE, swelling of the brain</th><td className="p-4 leading-6 text-muted">Confusion, poor coordination, unusual behaviour or reduced consciousness.</td><td className="p-4 leading-6 text-muted">Medical emergency.</td><td className="p-4 leading-6 text-muted">Immediate descent and urgent medical care. Do not wait and see.</td></tr>
          </tbody></table></div>
          <Callout className="mt-5" variant="safety">Altitude sickness is not about fitness. Fit people get it too. What protects you is time, pace and honesty about how you feel.</Callout>
          <div className="mt-4 flex flex-wrap gap-3"><Link href="/kilimanjaro/guide/altitude-sickness" className="inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline underline-offset-4">Read the altitude sickness guide <ArrowRight aria-hidden="true" size={16} /></Link><Link href="/kilimanjaro/guide/summit-night-uhuru-peak" className="inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline underline-offset-4">Prepare for summit night <ArrowRight aria-hidden="true" size={16} /></Link></div>
          <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_0.7fr]"><div className="rounded-2xl border border-sand bg-white p-4"><AltitudeProfile profile={altitudeProfile} routeName="Machame climb, including a climb-high-sleep-low day" compact /></div><div className="rounded-2xl bg-forest p-5 text-cream"><h3 className="font-heading text-2xl text-white">Climb high, sleep low</h3><p className="mt-3 text-sm leading-6 text-cream/80">On some days, the route reaches a higher point before returning to a lower camp. This is one way itineraries build time for altitude adaptation.</p><p className="mt-4 text-xs leading-5 text-cream/70">The Lake Louise Score is a standard questionnaire for assessing acute mountain sickness. A score of 3 to 5 is commonly described as mild; 6 or more as severe.</p></div></div>
        </Container>
      </Section>

      <Section id="days-matter" background="cream">
        <Container><SectionHeading eyebrow="TIME IS PART OF THE PLAN" title="Why the number of days matters" subtitle="Longer itineraries give your body time to adapt, and that is why most of our itineraries are 7 days or more." /><p className="mb-5 text-sm text-muted">Typical summit success rates shown in the existing route data. They are averages, not a prediction or a guarantee for an individual climber.</p><DaysChart /><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/kilimanjaro/routes" className="inline-flex min-h-11 items-center rounded-full bg-terracotta px-5 font-semibold text-white">Compare routes</Link><Link href="/kilimanjaro/private-climbs" className="inline-flex min-h-11 items-center rounded-full border border-terracotta px-5 font-semibold text-terracotta">Compare private itineraries</Link></div></Container>
      </Section>

      <Section id="daily-checks" background="sand">
        <Container><SectionHeading eyebrow="ASSESS THE WHOLE PICTURE" title="Daily health checks" subtitle="A pulse oximeter is one tool. Guides also pay attention to symptoms and how you are sleeping, eating and drinking." />
          {/* TODO(CONFIRM): confirm timing and checklist against actual guide practice. */}
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"><SpO2Explainer /><div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7"><HeartPulse aria-hidden="true" className="size-7 text-terracotta" /><h3 className="mt-3 font-heading text-2xl text-earth">What is checked</h3><ul className="mt-4 space-y-3">{["Pulse and oxygen saturation", "Lake Louise symptom questionnaire", "Appetite", "Sleep", "Water intake"].map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-muted"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-forest" />{item}</li>)}</ul><p className="mt-4 text-sm leading-6 text-muted">Checks are planned in the morning before breakfast and in the evening after arrival.</p></div></div>
        </Container>
      </Section>

      <Section id="equipment" background="cream">
        <Container><SectionHeading eyebrow="TOOLS, NOT GUARANTEES" title="Emergency equipment" subtitle="Equipment supports the guide team, but it does not replace good decisions and timely descent." /><EquipmentCards /></Container>
      </Section>

      <Section id="rescue" background="forest">
        <Container><SectionHeading eyebrow="A CLEAR RESPONSE" title="If something goes wrong" tone="light" /><StaggerGroup className="mx-auto max-w-3xl space-y-3">{rescueSteps.map(([title, text], index) => <StaggerItem key={title} className="flex gap-4 rounded-2xl border border-white/15 bg-white/5 p-5"><span className="font-heading text-3xl text-gold">0{index + 1}</span><div><h3 className="font-heading text-xl text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-cream/75">{text}</p></div></StaggerItem>)}</StaggerGroup><Callout className="mx-auto mt-6 max-w-3xl border-gold/40 bg-white/10 text-cream" variant="note">Helicopters cannot always fly. At night, in cloud or in strong wind, a stretcher evacuation is the first response. This is why a good crew size and a fast descent matter.</Callout></Container>
      </Section>

      <Section id="insurance" background="sand">
        <Container><SectionHeading eyebrow="READ THE EXCLUSIONS" title="Your insurance must cover" subtitle="Check the policy wording and emergency assistance process before travel. Cover for treatment does not always include rescue dispatch." />
          <div className="insurance-print-area rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden"><p className="font-heading text-2xl text-earth">Insurance checklist</p><SafetyPrintButton /></div>
            <ul className="grid gap-3 sm:grid-cols-2">{INSURANCE_CHECKLIST.map((item) => <li key={item} className="flex gap-3 rounded-xl bg-sand/50 p-4 text-sm leading-6 text-earth"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-forest" />{item}</li>)}</ul>
          </div>
          {/* TODO(CONFIRM): confirm willingness to review policy summaries, otherwise remove this sentence. */}
          <Callout className="mt-5" variant="note">We cannot sell insurance.</Callout>
        </Container>
      </Section>

      <Section id="before-you-go" background="cream">
        <Container><SectionHeading eyebrow="BEFORE YOU TRAVEL" title="A practical pre-climb checklist" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[
            ["Medical check", "See your doctor, mention the plan to climb above 5,000 m, and discuss heart, lung or blood conditions, pregnancy or medicines.", "/travel-guide/health-and-vaccinations", "Health guidance"],
            ["Diamox", "Ask your doctor whether acetazolamide suits you. We do not give medical advice or doses.", "/travel-guide/health-and-vaccinations", "Talk to a travel-health professional"],
            ["Fitness", "Build walking fitness gradually and prepare for consecutive days on uneven ground.", "/kilimanjaro/guide/training-and-fitness", "Training and fitness guide"],
            ["Vaccines and malaria", "Check current guidance with a travel clinic before your trip.", "/travel-guide/health-and-vaccinations", "Health and vaccination guide"],
            ["Gear", "Prepare warm layers, waterproofs, broken-in boots and a comfortable daypack.", "/kilimanjaro/guide/packing-list", "Kilimanjaro packing list"],
          ].map(([title, text, href, label]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5 shadow-card"><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p><Link href={href} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-terracotta underline">{label}<ArrowRight aria-hidden="true" size={15} /></Link></article>)}</div>
          <div className="mt-6 rounded-2xl border border-gold/40 bg-white p-5"><p className="text-sm font-semibold text-earth">Print-friendly checklist</p><p className="mt-1 text-sm text-muted">Print or save the insurance checklist above to review your cover before you travel.</p></div>
        </Container>
      </Section>

      <Section id="your-part" background="forest">
        <Container><div className="mx-auto max-w-4xl rounded-3xl border border-gold/30 bg-white/5 p-6 sm:p-10"><div className="flex items-start gap-4"><ShieldCheck aria-hidden="true" className="mt-1 size-8 shrink-0 text-gold" /><div><p className="text-eyebrow text-gold">A SHARED RESPONSIBILITY</p><h2 className="mt-2 font-heading text-3xl text-white">You are part of the safety team.</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2">{["Tell your guide everything.", "Drink plenty and eat, even if your appetite is low.", "Walk pole pole, slowly.", "Do not hide symptoms.", "Accept your guide's safety decision."].map((item) => <li key={item} className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-6 text-cream/85">{item}</li>)}</ul></div></div></div></Container>
      </Section>

      <Section id="faqs" background="cream"><Container><SectionHeading eyebrow="GOOD TO KNOW" title="Kilimanjaro safety questions" /><FaqAccordion items={faqItems} /></Container></Section>
      <p className="bg-cream px-5 pb-8 text-center text-xs leading-5 text-muted">This page is general information, not medical advice. See your doctor before you climb.</p>
      <CtaBanner eyebrow="PREPARE THOUGHTFULLY" title="Climb well. Come home well." description="Ask us about routes, daily checks and how your climb is organised." image={{ src: "/images/kilimanjaro/cta-bg.jpg", alt: "Kilimanjaro beneath a clear high-altitude sky" }} primaryCta={{ label: "Ask us a safety question", href: siteConfig.whatsappUrlWithMessage("Hello She Roars, I have a question about Kilimanjaro safety.") }} secondaryCta={{ label: "See routes", href: "/kilimanjaro/routes" }} />
      <RelatedLinks items={[
        { title: "Altitude sickness guide", href: "/kilimanjaro/guide/altitude-sickness", description: "Understand warning signs and how to communicate with your guide." },
        { title: "Food and camping", href: "/kilimanjaro/guide/food-and-camping", description: "Review meals, safe water, hygiene and camp facilities." },
        { title: "Women on Kilimanjaro", href: "/kilimanjaro/guide/women-on-kilimanjaro", description: "Plan for privacy, periods, equipment and personal health questions." },
        { title: "Summit night", href: "/kilimanjaro/guide/summit-night-uhuru-peak", description: "Review the typical sequence, kit and safety decisions." },
        { title: "Guides and porters", href: "/kilimanjaro/guides-and-porters", description: "Meet the mountain crew and learn about porter standards." },
        { title: "Kilimanjaro routes", href: "/kilimanjaro/routes", description: "Compare route length, profile and acclimatisation." },
        { title: "Mount Meru", href: "/kilimanjaro/mount-meru", description: "Consider a shorter acclimatisation climb." },
        { title: "Climber experiences", href: "/kilimanjaro/reviews", description: "Read real reviews and share your climb story." },
        { title: "Private climbs", href: "/kilimanjaro/private-climbs", description: "Compare private routes and itineraries." },
      ]} />
    </main>
  );
}
