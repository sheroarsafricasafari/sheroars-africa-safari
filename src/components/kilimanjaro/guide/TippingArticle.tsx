import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import InlineGuideCta from "./InlineGuideCta";
import TipTable from "./tipping/TipTable";
import TippingCeremony from "./tipping/TippingCeremony";
import TippingTools from "./tipping/TippingTools";
import { calculateCrewTips, rolesFor } from "@/lib/tips";

const toc = [
  { id: "guidelines", label: "Guideline amounts" },
  { id: "how-to-calculate", label: "How to calculate" },
  { id: "examples", label: "Worked examples" },
  { id: "calculator", label: "Tip calculator" },
  { id: "ceremony", label: "Giving tips" },
  { id: "fairness", label: "Fairness and transparency" },
];

const faqs = [
  { question: "How much should I tip on Kilimanjaro?", answer: "Guideline amounts vary by crew role and are per crew member, per day, for the group to share. Use the calculator with your actual crew counts, then divide the group estimate among climbers. Tips are not compulsory." },
  { question: "Are Kilimanjaro tips compulsory?", answer: "No. Tips are voluntary and should reflect your choice and experience. Ask how the crew is organized and how tips are distributed." },
  { question: "Do I tip each porter separately?", answer: "The method varies by operator. Ask whether tips are collected and distributed through the guide or given individually, and request a clear record of the distribution." },
  { question: "How do I tip the crew fairly?", answer: "Estimate each role separately using the number of crew members and climb days. Share the total among the climbers, and ask the operator how the amount is recorded and communicated to the team." },
];

const exampleClimbers = [1, 2, 4, 6] as const;

export default function TippingArticle() {
  return (
    <ArticleLayout
      title="Kilimanjaro Tipping Guide: How Much, Who Gets What and How to Give It"
      path="/kilimanjaro/guide/tipping-guide"
      eyebrow="A CLEAR, RESPECTFUL CREW TIP PLAN"
      summary="Understand common daily tip ranges by crew role, estimate a group total from actual crew counts and climb days, and plan a transparent way to thank the Kilimanjaro team."
      readTime="9 min read"
      image="/images/kilimanjaro/routes/machame/camp-luxury.webp"
      imageAlt="Mountain crew preparing camp on Kilimanjaro"
      takeaways={[
        "Guideline amounts are per crew member per day, shared by the whole climbing group.",
        "Crew counts vary, so use your operator's actual team where possible.",
        "Tips are voluntary, not a compulsory fixed charge.",
        "Clear communication and a written distribution can help keep the process transparent.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Kilimanjaro Porters Assistance Project", href: "https://kiliporters.org/" },
      ]}
      ctaTitle="Thank the team in a way that feels right."
      ctaDescription="Ask about your crew roles and how any tip is distributed before your climb."
      ctaPrimary={{ label: "Ask about a climb", href: "/plan-your-safari?type=kilimanjaro" }}
    >
      <p className="mb-7 text-lg leading-8 text-earth">Your mountain crew carries food and equipment, prepares meals, supports climbers and helps manage the camp routine. These guidelines can help you plan, while leaving the decision about whether and how much to tip with you.</p>

      <section id="guidelines" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Common guideline amounts</h2>
        <p className="mt-3 text-base leading-8 text-muted">Amounts below are commonly used USD planning ranges per crew member, per day, for the whole group to share. They are not compulsory amounts. Extra-service roles should be discussed separately with your operator.</p>
        <div className="mt-5"><TipTable /></div>
        {/* TODO(CONFIRM): verify daily tip ranges and any additional-role premium against current local guidance before publication. */}
      </section>

      <section id="how-to-calculate" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">How to calculate a group tip</h2>
        <ol className="not-prose mt-4 grid gap-3 sm:grid-cols-2">{[
          "Count the crew members in each role.",
          "Choose a daily amount within the guideline range for each role.",
          "Multiply each role amount by its crew count and climb days.",
          "Add the role totals for the whole crew.",
          "Divide that group total by the number of climbers to estimate each climber's share.",
        ].map((item, index) => <li key={item} className="flex gap-3 rounded-xl border border-sand bg-white p-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">{index + 1}</span><span className="text-sm leading-6 text-earth">{item}</span></li>)}</ol>
        <p className="mt-4 text-base leading-8 text-muted">Do not multiply every role&apos;s daily rate by every climber. Calculate each role based on the number of people actually in that role. The calculator includes a sample crew model, but your operator should confirm the real crew for your departure.</p>
      </section>

      <section id="examples" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Worked seven-day examples</h2>
        <p className="mt-3 text-base leading-8 text-muted">These examples use the mid-range crew model in the calculator: one lead guide, one cook, three porters per climber for smaller groups, with an assistant guide and an additional cook for groups of four or more.</p>
        <div className="not-prose mt-5 overflow-x-auto rounded-2xl border border-sand bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <caption className="p-4 text-left text-xs leading-5 text-muted">Illustrative ranges only. Actual team size and tip amounts may differ.</caption>
            <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Climbers</th><th scope="col" className="p-4">Sample crew</th><th scope="col" className="p-4">Range per climber</th><th scope="col" className="p-4">Group total range</th></tr></thead>
            <tbody>{exampleClimbers.map((climbers) => {
              const estimate = calculateCrewTips(7, climbers, rolesFor("midRange", climbers));
              return <tr key={climbers} className="border-t border-sand"><th scope="row" className="p-4 font-semibold text-earth">{climbers}</th><td className="p-4 text-muted">{estimate.roles.filter((role) => role.people > 0).map((role) => `${role.people} ${role.label.toLowerCase()}`).join(", ")}</td><td className="p-4 text-muted">${Math.round(estimate.perClimberLow)} to ${Math.round(estimate.perClimberHigh)}</td><td className="p-4 text-muted">${estimate.lowTotal.toLocaleString("en-US")} to ${estimate.highTotal.toLocaleString("en-US")}</td></tr>;
            })}</tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">At one climber, this model gives $350 to $490; at two climbers, $238 to $350 per climber.</p>
      </section>

      <section id="calculator" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Estimate your crew tip range</h2>
        <p className="mt-3 text-base leading-8 text-muted">Adjust the number of climbers, route and itinerary reference, service tier, season and crew counts. The trip-price percentage is only a rough comparison, not a required tipping amount.</p>
        <div className="mt-5"><TippingTools /></div>
        <InlineGuideCta title="Understand your climb costs" description="Compare package details and the fees included in your written quote." href="/kilimanjaro/guide/cost-of-climbing-kilimanjaro" label="Read the cost guide" />
      </section>

      <section id="ceremony" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">How to give the tip</h2>
        <p className="mt-3 text-base leading-8 text-muted">Ask your operator what process the crew uses. Some groups gather the team at the end of the climb, while others may prefer envelopes or another agreed approach. Confirm the recipient, timing and method in advance.</p>
        <div className="mt-5"><TippingCeremony /></div>
        <p className="mt-4 text-base leading-8 text-muted">Use the printable sheet to record names, roles and amounts if that is part of the arrangement your operator confirms. Keep the process respectful and do not assume there is one standard ceremony for every climb.</p>
      </section>

      <section id="fairness" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Fairness, transparency and crew welfare</h2>
        <p className="mt-3 text-base leading-8 text-muted">Ask whether tips are voluntary, how the distribution is decided and whether a record is shared with the crew. Never treat a suggested range as a substitute for fair wages or lawful working conditions. The <Link href="/kilimanjaro/guides-and-porters" className="font-semibold text-terracotta underline">guides and porters page</Link> has more on mountain roles and porter support.</p>
        <p className="mt-4 text-base leading-8 text-muted">Carry small, clean US-dollar notes if you plan to tip in cash, and confirm which currency the operator recommends. A sincere thank-you is welcome regardless of your tipping decision.</p>
      </section>
    </ArticleLayout>
  );
}
