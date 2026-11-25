import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import InlineGuideCta from "./InlineGuideCta";
import MedicalDisclaimer from "./MedicalDisclaimer";
import PeriodReadyChecklist from "./women/PeriodReadyChecklist";
import DoctorTimeline from "./women/DoctorTimeline";
import WomenMyths from "./women/WomenMyths";
import Callout from "@/components/inner/Callout";
import { MOUNTAIN_TEAM } from "@/data/team";
import { DEPARTURES, formatDepartureDate } from "@/data/kilimanjaro-group";
import { ROUTES } from "@/data/kilimanjaro";

const toc = [
  { id: "altitude", label: "Women and altitude" },
  { id: "periods", label: "Periods on the mountain" },
  { id: "period-checklist", label: "Period-ready checklist" },
  { id: "doctor", label: "Plan with your doctor" },
  { id: "iron-recovery", label: "Iron, energy and recovery" },
  { id: "toilets", label: "Toilets and privacy" },
  { id: "solo-travel", label: "Safety and solo travel" },
  { id: "team", label: "A women-led team" },
  { id: "departures", label: "Women's departures" },
  { id: "packing", label: "What to pack" },
  { id: "life-stages", label: "Life stages" },
  { id: "crew", label: "Porters and crew" },
];

const faqs = [
  { question: "Can I climb Kilimanjaro on my period?", answer: "Yes. Many women climb while menstruating. Pack your usual products and a few extras, bring waste bags and hand-hygiene supplies, and tell your guide if you want support with privacy." },
  { question: "Is altitude sickness different for women?", answer: "Mountain-medicine guidance finds no established difference in acute mountain sickness between women and men. Your pace, itinerary and previous altitude illness are important considerations." },
  { question: "Should I take contraception to stop my period?", answer: "That is a personal decision to discuss with your doctor. Options exist, but any change should be considered well before travel. We cannot give medical advice or doses." },
  { question: "What about toilets?", answer: "Most camps have park toilets and our climbs use a portable toilet tent; selected luxury packages include a private one. A pee bottle can make cold nights easier. Confirm facilities for your climb.", href: "/kilimanjaro/guide/food-and-camping", linkLabel: "Read about camp toilets" },
  { question: "Is it safe to climb alone as a woman?", answer: "Kilimanjaro climbs are supported by a licensed guide and crew. Ask how group arrangements, tent sharing and communication work, and tell us what would help you feel comfortable." },
  { question: "Are there women guides on your team?", answer: "Our company is women-led and our team includes women and men. Guide assignments depend on availability; ask us about the team for your dates. We do not promise a woman guide unless that arrangement is confirmed." },
  { question: "Can I climb while pregnant?", answer: "We do not recommend climbing Kilimanjaro while pregnant. Evidence is limited, and anyone who is pregnant should speak with a doctor before considering high altitude." },
  { question: "What size gloves and boots can I rent?", answer: "Please tell us your sizes early so we can check availability. Small sizes can be harder to find, and boots should be well fitted and broken in before the climb.", href: "/kilimanjaro/guide/gear-rental", linkLabel: "Read the gear rental guide" },
];

const lifeStages = [
  ["Pregnancy", "We do not recommend climbing while pregnant. Talk to your doctor before any high-altitude trip and tell us before booking."],
  ["Trying to conceive", "If timing or travel may affect your plans, discuss the trip and timing with your doctor."],
  ["Breastfeeding", "Talk with your doctor and plan supplies and logistics for the full travel period."],
  ["Menopause", "Age and menopause do not appear to add altitude illness risk. Discuss any hormone therapy and personal clot-risk questions with your doctor."],
  ["Osteoporosis", "Continue your prescribed care and discuss the climb with your clinician. Weight-bearing hiking may still be appropriate, with care on rough terrain."],
  ["Older climbers", "Health, pace and itinerary matter. Consider an 8- or 9-day route and discuss your plans with a doctor."],
] as const;

const womenDepartures = DEPARTURES.filter((departure) => departure.womenOnly);

export default function WomenArticle() {
  return (
    <ArticleLayout
      title="Women on Kilimanjaro: Periods, Toilets, Safety and Packing"
      path="/kilimanjaro/guide/women-on-kilimanjaro"
      eyebrow="PRACTICAL PLANNING FOR WOMEN CLIMBERS"
      summary="A practical guide for women climbing Kilimanjaro: periods and contraception, toilets and privacy, safety and solo travel, what to pack and how to prepare. Written by a women-led Tanzanian team."
      readTime="11 min read"
      image="/images/kilimanjaro/routes/machame/story.jpg"
      imageAlt="Climbers on a trail through Kilimanjaro's mountain landscape"
      takeaways={[
        "Current guidance finds similar acute mountain sickness risk for women and men.",
        "Periods are manageable with advance planning and familiar supplies.",
        "Discuss contraception options and iron levels with your doctor months ahead.",
        "Toilets are basic, and package privacy arrangements should be confirmed.",
        "Tell the team what would make you comfortable on the climb.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "UIAA: Women and high altitude", href: "https://www.theuiaa.org/high-altitude-medice-faqs/women/" },
        { label: "Kilimanjaro Porters Assistance Project", href: "https://kiliporters.org/" },
      ]}
      ctaTitle="Roar from the summit."
      ctaDescription="Tell us what would help you feel prepared, comfortable and supported on your climb."
      ctaPrimary={{ label: "Plan a climb", href: "/plan-your-safari?type=kilimanjaro" }}
    >
      <p className="mb-7 text-lg leading-8 text-earth">Women climb Kilimanjaro every day, solo, with friends, with partners and with their daughters. Altitude does not discriminate. Here is the practical side nobody puts in the main brochure.</p>
      <MedicalDisclaimer />

      <section id="altitude" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Are women disadvantaged at altitude?</h2>
        <p className="mt-4 text-base leading-8 text-muted">Mountain-medicine guidance does not establish a difference between women and men in the incidence of acute mountain sickness or brain swelling. High-altitude lung swelling appears less common in women, with no known reason. Previous altitude illness is the strongest predictor of acute mountain sickness, regardless of sex or age. Prevention and treatment guidance is the same for everyone.</p>
        <div className="not-prose mt-5 grid gap-3 sm:grid-cols-3">
          {[
            ["Acute mountain sickness", "No established difference in incidence between women and men."],
            ["Brain swelling", "Guidance does not establish a sex-based difference."],
            ["Prior altitude illness", "A stronger predictor than sex or age."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-lg text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}
        </div>
        <blockquote className="not-prose my-7 border-l-4 border-gold bg-white px-5 py-4 font-heading text-2xl text-earth">“The mountain does not check your gender. It checks your pace.”</blockquote>
        <div className="mt-5"><WomenMyths /></div>
        <p className="mt-4 text-base leading-8 text-muted">Recommended ascent rates and rest days apply equally. For more on signs and response, read the <Link href="/kilimanjaro/guide/altitude-sickness" className="font-semibold text-terracotta underline">altitude sickness guide</Link>.</p>
      </section>

      <section id="periods" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Periods on the mountain</h2>
        <p className="mt-4 text-base leading-8 text-muted">Travel, stress and altitude can change when a period arrives or how heavy it is. A normal period carries no medical risk at altitude, but managing it in a remote camp takes preparation. Pack the products you normally use plus extras, opaque waste bags, wipes, hand sanitiser and spare underwear.</p>
        <div className="not-prose my-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Pads", "Familiar and straightforward to change, but pack enough supplies and waste bags."],
            ["Tampons", "Bring your usual type and plan for hand hygiene and discreet disposal."],
            ["Menstrual cups", "Can reduce the number of products to carry, but need clean hands and water for rinsing."],
            ["Period underwear", "May be useful as a backup, but consider washing and drying time in a cold camp."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}
        </div>
        <p className="text-base leading-8 text-muted">Changing in a tent is possible with a little privacy and organization. Ask your guide at the first camp where used products should go, and never leave anything behind. For cramps, use your usual comfort approach, warmth and rest. Tell your guide if symptoms affect how you feel or walk.</p>
        {/* TODO(CONFIRM): confirm the operator's used-product disposal practice and how waste is carried out. */}
        <p className="mt-4 text-base leading-8 text-muted">Some people discuss short-term period suppression or other hormonal options with a doctor. Options are personal and depend on your health. Estrogen-containing methods carry a low but real clot risk; speak with your doctor, allow several months for any change, and note that some options need about six months. Breakthrough bleeding can happen during early cycles. We do not give medical advice or doses.</p>
        <InlineGuideCta title="Tell us what would make you comfortable" description="Share any practical privacy or supply needs while planning so we can discuss the arrangements for your route." href="/plan-your-safari?type=kilimanjaro" label="Talk through your climb" />
      </section>

      <section id="period-checklist" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Your period-ready checklist</h2>
        <p className="mt-3 text-base leading-8 text-muted">Use the printable list to make a plan that suits your routine.</p>
        <div className="mt-5"><PeriodReadyChecklist /></div>
      </section>

      <section id="doctor" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Plan with your doctor</h2>
        <p className="mt-4 text-base leading-8 text-muted">A consultation with a mountain or travel medicine practitioner about three months before departure can give you time to discuss personal questions. An iron blood test may be useful about three months before travel, especially for menstruating women, because iron deficiency can affect performance at altitude.</p>
        <div className="mt-5"><DoctorTimeline /></div>
        <p className="mt-4 text-sm leading-6 text-muted">Read the <a href="https://www.theuiaa.org/high-altitude-medice-faqs/women/" target="_blank" rel="noopener noreferrer" className="font-semibold text-terracotta underline">UIAA women&apos;s health guidance</a> and discuss how it applies to you with a clinician.</p>
        {/* TODO(CONFIRM): verify the current UIAA women's health URL before publication. */}
      </section>

      <section id="iron-recovery" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Iron, energy and recovery</h2>
        <p className="mt-4 text-base leading-8 text-muted">Iron deficiency is more common in menstruating women and can reduce performance at altitude. If a blood test shows low iron, a clinician can advise on treatment; a prescribed course often restores levels over a few months. Do not start supplements based only on this article.</p>
        <p className="mt-4 text-base leading-8 text-muted">On the mountain, eat and drink steadily, rest when the itinerary allows and choose a pace you can sustain. If you feel unwell or notice a change that concerns you, tell your guide and seek medical advice as appropriate.</p>
      </section>

      <section id="toilets" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Toilets, privacy and washing</h2>
        <p className="mt-4 text-base leading-8 text-muted">Most camps have park toilets, and our climbs use a portable toilet tent. A private toilet tent is included only with selected luxury packages; confirm the details in your quote. A wide-mouth bottle and funnel or a female urination device can make night-time bathroom trips easier. Practise at home before relying on one on the mountain.</p>
        <p className="mt-4 text-base leading-8 text-muted">Ask for privacy when changing and take the time you need. Warm washing water, wipes and hand sanitiser keep routines simple. For general comfort, drink regularly, avoid holding urine for long periods and change out of wet clothes. Read more about the <Link href="/kilimanjaro/guide/food-and-camping#toilets" className="font-semibold text-terracotta underline">toilets and washing setup at camp</Link>.</p>
      </section>

      <section id="solo-travel" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Safety and solo travel</h2>
        <p className="mt-4 text-base leading-8 text-muted">A Kilimanjaro climb is supported by a licensed guide and crew. Tell us what makes you feel comfortable, ask how tent sharing works and agree how to raise a concern during the climb. You can consider arriving a day early, arranging a private airport transfer and confirming hotel nights in your itinerary.</p>
        <p className="mt-4 text-base leading-8 text-muted">If something does not feel right, tell your guide or contact us using the details on our <Link href="/contact" className="font-semibold text-terracotta underline">contact page</Link>. On group departures, same-gender tent sharing is described in the current group information; confirm the arrangement for your departure.</p>
        {/* TODO(CONFIRM): confirm same-gender tent-sharing arrangements for all group departures and the conduct policy that applies to all crew. */}
      </section>

      <section id="team" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">A women-led team</h2>
        <p className="mt-4 text-base leading-8 text-muted">She Roars Africa Safari is women-led and welcoming to everyone. Our team includes women and men; every guide and crew member is expected to look after every climber.</p>
        {/* TODO(CONFIRM): confirm the team description and crew training wording before publication. */}
        {MOUNTAIN_TEAM.length > 0 ? <div className="not-prose mt-5 grid gap-4 sm:grid-cols-2">{MOUNTAIN_TEAM.map((member) => <article key={member.name} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-heading text-xl text-earth">{member.name}</h3><p className="text-sm font-semibold text-terracotta">{member.role}</p><p className="mt-2 text-sm leading-6 text-muted">{member.bio}</p></article>)}</div> : null}
      </section>

      {womenDepartures.length > 0 ? <section id="departures" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Women&apos;s departures</h2>
        <p className="mt-3 text-base leading-8 text-muted">These scheduled departures are flagged as women-only. Ask us to confirm the details before booking.</p>
        <ul className="not-prose mt-4 grid gap-3 sm:grid-cols-2">{womenDepartures.map((departure) => <li key={departure.id} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-semibold text-earth">{ROUTES.find((route) => route.slug === departure.route)?.name}, {departure.days} days</h3><p className="mt-2 text-sm text-muted">{formatDepartureDate(departure.start)} · ${departure.priceUsd.toLocaleString("en-US")} per person</p></li>)}</ul>
        <Link href="/kilimanjaro/group-departures?women=1" className="mt-4 inline-flex min-h-11 items-center font-semibold text-terracotta underline">See women-only group departures</Link>
      </section> : null}

      <section id="packing" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">What to pack: the women&apos;s edition</h2>
        <p className="mt-4 text-base leading-8 text-muted">Start with the <Link href="/kilimanjaro/guide/packing-list#checklist" className="font-semibold text-terracotta underline">full packing checklist</Link>. Consider supportive quick-dry sports bras that you have tested on long walks, gloves and boots that fit well, a warm layer for sleeping, period supplies and a pee bottle or device if you prefer one.</p>
        <p className="mt-4 text-base leading-8 text-muted">Small glove and boot sizes can be harder to find for rental. Tell us early if you may need equipment, and read the <Link href="/kilimanjaro/guide/gear-rental" className="font-semibold text-terracotta underline">gear rental guide</Link>. Well-fitted boots should be broken in before the trek.</p>
      </section>

      <section id="life-stages" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Pregnancy, menopause and other life stages</h2>
        <div className="not-prose mt-5 space-y-3">
          {lifeStages.map(([title, text]) => <details key={title} className="rounded-2xl border border-sand bg-white p-5"><summary className="cursor-pointer font-semibold text-earth">{title}</summary><p className="mt-3 text-sm leading-6 text-muted">{text}</p><p className="mt-2 text-sm font-semibold text-terracotta">Talk to your doctor and tell us before you book.</p></details>)}
        </div>
        <MedicalDisclaimer />
      </section>

      <section id="crew" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Porters and crew</h2>
        <p className="mt-4 text-base leading-8 text-muted">Women work across mountain crew roles. Published porter guidance states a lower maximum client-equipment load for female porters, 15 kg compared with 20 kg for male porters. Ask us how load limits are checked on your climb.</p>
        {/* TODO(CONFIRM): confirm the operator's porter load policy and how it is checked. */}
        <Callout className="mt-4" variant="note">Our team includes women and men. We do not claim that every guide is a woman.</Callout>
        <Link href="/kilimanjaro/guides-and-porters" className="mt-4 inline-flex min-h-11 items-center font-semibold text-terracotta underline">Learn about guides and porters</Link>
      </section>
    </ArticleLayout>
  );
}
