import { ChefHat, Compass, HeartPulse, Luggage, Shield, Tent, Users, Utensils } from "lucide-react";
import PageHero from "@/components/inner/PageHero";
import StatTiles from "@/components/inner/StatTiles";
import RelatedLinks from "@/components/inner/RelatedLinks";
import FaqAccordion from "@/components/inner/FaqAccordion";
import Callout from "@/components/inner/Callout";
import CtaBanner from "@/components/inner/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import SplitReveal from "@/components/motion/SplitReveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import JsonLd from "@/components/seo/JsonLd";
import CrewCalculator from "./CrewCalculator";
import EightQuestions from "./EightQuestions";
import TipCalculator from "./TipCalculator";
import TipTable from "@/components/kilimanjaro/guide/tipping/TipTable";
import { MOUNTAIN_TEAM } from "@/data/team";
import { siteConfig } from "@/data/site";
import { buildFaqJsonLd } from "@/lib/seo";

const roles = [
  { title: "Lead guide", Icon: Compass, description: "Leads the route, sets a steady pace and oversees health and safety decisions. The guide coordinates the team and helps climbers understand the days ahead." },
  { title: "Assistant guide", Icon: Users, description: "Supports the lead guide, monitors climbers and helps with route logistics. Assistant guides can help the team respond to different paces and needs." },
  { title: "Cook", Icon: ChefHat, description: "Prepares meals for the climb and helps keep the daily routine running at camp. Food and hot drinks matter after a long day on the trail." },
  { title: "Waiter or camp crew", Icon: Utensils, description: "Helps set up and maintain camp and serves meals. The exact crew roles vary by package and are confirmed in the written quote." },
  { title: "Porter", Icon: Luggage, description: "Carries group equipment, food and water between camps. Porters also help establish the camp before climbers arrive." },
  { title: "Summit porter", Icon: Shield, description: "Stays with the climbing group toward the summit, carrying safety and emergency equipment." },
  { title: "Toilet porter", Icon: Tent, description: "Carries, sets up and cleans the private toilet tent where that service is part of the package." },
];

// TODO(CONFIRM): verify current porter load, pay, food, shelter and welfare processes before publishing these operator-specific claims.
const standards = [
  ["Loads", "No porter carries more than 20 kg of your equipment, and loads are weighed at the park gate."],
  ["Pay", "Porters are paid at or above the legal minimum wage, on time."],
  ["Food", "Three proper meals a day, and the same hot water and tea as you."],
  ["Shelter", "Real tents, mats and sleeping bags, not a spot on the floor."],
  ["Clothing and care", "Warm clothing and rain gear if needed, and medical care if anyone is hurt or sick."],
  ["Fair tipping", "A written tip distribution that every crew member can see and sign."],
];

const faqItems = [
  { question: "Do porters really carry all that?", answer: "Porters carry equipment, food and water. Published porter guidance sets a maximum of 20 kg of client equipment per porter, excluding the porter's own kit. Loads are weighed at the park gate and checked during the climb." },
  { question: "What if a porter falls ill?", answer: "Crew welfare includes care for sick or injured porters. Ask your operator how the crew's medical needs and evacuation are handled on the mountain." },
  { question: "Can I carry my own bag?", answer: "You should carry your own daypack with water, layers and personal essentials. Porters carry the group equipment and other loads." },
  { question: "Why do I need so many porters?", answer: "Porters move the group's shared equipment, food and water between camps. The crew size depends on the route, group size and service tier." },
  { question: "Are porters weighed and paid fairly?", answer: "The published standards include gate weighing, a limit on client-equipment loads, at least the legal minimum wage and prompt payment. Ask your operator for current wage and load-check details." },
  { question: "Is tipping compulsory?", answer: "Tips are not compulsory, but they are an important part of a crew member's income. Use the calculator as a planning guide, not a fixed rule." },
  { question: "Can I tip in Tanzanian shillings?", answer: "Cash tips are customary and US dollars are widely used. Ask your operator about current practical arrangements and ensure the distribution is clear." },
  { question: "How much should I tip for an 8-day climb?", answer: "Use the per-crew-member daily ranges as a guide. The calculator estimates a whole-group total from your crew counts and climb length, then divides the amount by climbers. Tips are not a fixed fee." },
  { question: "Can I donate gear?", answer: "Ask your operator or a porter-welfare organisation about current gear needs and accepted donation arrangements before bringing equipment." },
];

const pagePath = "/kilimanjaro/guides-and-porters";

export default function CrewPage() {
  const faqJsonLd = buildFaqJsonLd(faqItems);
  return (
    <main className="bg-cream">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", siteConfig.url).toString() },
          { "@type": "ListItem", position: 2, name: "Kilimanjaro", item: new URL("/kilimanjaro", siteConfig.url).toString() },
          { "@type": "ListItem", position: 3, name: "Guides and Porters", item: new URL(pagePath, siteConfig.url).toString() },
        ],
      }} />
      <JsonLd data={faqJsonLd} />
      {/* TODO(REPLACE): replace the current Kilimanjaro placeholder with an original mountain crew-at-camp image. */}
      <PageHero eyebrow="THE PEOPLE BEHIND THE CLIMB" title="The people who get you to the top." titleContent={<SplitReveal text="The people who get you to the top." />} subtitle="No one climbs Kilimanjaro alone. Behind every summit is a team of guides, cooks and porters. Here is who they are, how we look after them, and how to thank them."
        image={{ src: "/images/kilimanjaro/cta-bg.jpg", alt: "Mountain crew gathered at a Kilimanjaro camp" }} breadcrumbs={[{ title: "Home", href: "/" }, { title: "Kilimanjaro", href: "/kilimanjaro" }, { title: "Guides and Porters", href: pagePath }]} primaryCta={{ label: "Meet the crew roles", href: "#roles" }} secondaryCta={{ label: "Plan a climb", href: "/kilimanjaro/private-climbs" }} parallax />
      <div className="bg-sand py-8"><Container><StatTiles items={[{ value: "3", label: "porters per climber, mid-range" }, { value: "20 kg", label: "maximum client-equipment load" }, { value: "1", label: "transparent tipping process" }]} className="lg:grid-cols-3" /></Container></div>
      <nav aria-label="Guides and porters sections" className="sticky top-[72px] z-20 border-y border-sand bg-cream/95 px-4 py-3 backdrop-blur"><div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto">{[["roles", "Crew roles"], ["calculator", "Crew calculator"], ["porters", "Porter standards"], ["eight-questions", "Questions to ask"], ["guides", "Our guides"], ["tipping", "Tipping"], ["faqs", "FAQ"]].map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-10 shrink-0 items-center rounded-full px-3 text-sm font-semibold text-earth hover:bg-white">{label}</a>)}</div></nav>

      <Section id="roles" background="cream">
        <Container><SectionHeading eyebrow="MEET THE MOUNTAIN CREW" title="Seven roles, one team" subtitle="Crew responsibilities overlap at times. Ask us which roles are included in your package." /><StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{roles.map(({ title, Icon, description }) => <StaggerItem key={title} className="rounded-3xl border border-sand bg-white p-5 shadow-card"><Icon aria-hidden="true" className="size-7 text-terracotta" /><h3 className="mt-4 font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{description}</p><p className="mt-3 border-t border-sand pt-3 text-xs leading-5 text-muted"><strong className="text-earth">Typical on a mid-range climb:</strong> {title === "Porter" ? "Three porters per climber in our model." : title === "Lead guide" ? "One guide, with a second for groups of four or more." : "The exact crew arrangement is confirmed in your written quote."}</p></StaggerItem>)}</StaggerGroup></Container>
      </Section>

      <Section id="calculator" background="sand">
        <Container><SectionHeading eyebrow="SEE THE TEAM SIZE" title="Crew calculator" subtitle="Estimate the crew counts from group size and service tier. Your written quote confirms exact arrangements." /><CrewCalculator /></Container>
      </Section>

      <Section id="porters" background="cream">
        <Container><SectionHeading eyebrow="CREW WELFARE" title="Our porter standards" /><StaggerGroup className="grid gap-3 md:grid-cols-2">{standards.map(([title, text], index) => <StaggerItem key={title} className="flex gap-4 rounded-2xl border border-sand bg-white p-5 shadow-card"><span className="font-heading text-3xl text-gold">0{index + 1}</span><div><h3 className="font-heading text-xl text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></div></StaggerItem>)}</StaggerGroup><Callout className="mt-6" variant="note">These standards follow the published guidelines of the Kilimanjaro Porters Assistance Project (KPAP), which has promoted porter welfare on the mountain since 2003.</Callout></Container>
      </Section>

      <Section id="eight-questions" background="sand"><Container><SectionHeading eyebrow="A CHECKLIST TO TAKE WITH YOU" title="Ask any company these eight questions" /><EightQuestions /></Container></Section>

      <Section id="guides" background="forest">
        <Container><SectionHeading eyebrow="LEADERSHIP ON THE MOUNTAIN" title="Guides you can trust with your life." subtitle="Every guide on Kilimanjaro must be licensed through the national park system. Beyond that, we choose guides for judgement as much as fitness: how they read a tired climber, how they pace a group, and how calmly they make decisions at altitude." tone="light" />
          {/* TODO(CONFIRM): confirm licensing issuer and names, health-check schedule, and first-aid certification details before publication. */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Licensed", "Guides must hold the applicable national-park licence."], ["Health checks", "Health checks are part of the mountain safety plan."], ["First aid", "Ask us for current first-aid qualification details."], ["Calm decisions", "Guides adjust pace and make decisions based on the climber and conditions."]].map(([title, text]) => <article key={title} className="rounded-2xl border border-white/15 bg-white/5 p-5"><HeartPulse aria-hidden="true" className="size-6 text-gold" /><h3 className="mt-3 font-heading text-xl text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-cream/75">{text}</p></article>)}</div>
          {MOUNTAIN_TEAM.length > 0 ? <div className="mt-10"><h3 className="mb-5 text-center font-heading text-3xl text-white">Meet the mountain team</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{MOUNTAIN_TEAM.map((member) => <article key={member.name} className="rounded-2xl bg-white p-5"><h4 className="font-heading text-xl text-earth">{member.name}</h4><p className="text-sm font-semibold text-terracotta">{member.role}</p><p className="mt-2 text-sm leading-6 text-muted">{member.bio}</p></article>)}</div></div> : null}
        </Container>
      </Section>

      <Section id="tipping" background="cream">
        <Container><SectionHeading eyebrow="A CLEAR GUIDELINE" title="Tipping guide" subtitle="Commonly used guidance in US dollars, per crew member, per day. Share the total among your climbing group. Waiter, summit and toilet porters should receive extra." />
          <TipTable />
          <div className="mt-5 grid gap-3 md:grid-cols-2"><Callout variant="tip">A 10 to 15 percent share of trip cost is only a rough sanity check. The calculator estimates a whole-group tip range from the crew counts and days.</Callout><Callout variant="note">Tips are not compulsory, but they are an important part of a crew member&apos;s income.</Callout></div>
          <div className="mt-8"><TipCalculator /></div>
          <Callout className="mt-5" variant="note">Ask us how tips are collected and distributed for your specific climb. Crew arrangements and the end-of-climb process should be confirmed before departure.</Callout>
        </Container>
      </Section>

      <Section id="faqs" background="sand"><Container><SectionHeading eyebrow="GOOD TO KNOW" title="Guides and porters questions" /><FaqAccordion items={faqItems} /></Container></Section>
      <CtaBanner eyebrow="A TEAM THAT WORKS TOGETHER" title="Climb with a team that is proud of its team." description="Ask us about crew roles, porters and the arrangements for your route." image={{ src: "/images/kilimanjaro/cta-bg.jpg", alt: "Mountain camp at sunset" }} primaryCta={{ label: "Plan a climb", href: "/kilimanjaro/private-climbs" }} secondaryCta={{ label: "WhatsApp us", href: siteConfig.whatsappUrlWithMessage("Hello She Roars, I have a question about the Kilimanjaro mountain crew.") }} />
      <RelatedLinks items={[
        { title: "Kilimanjaro safety", href: "/kilimanjaro/safety", description: "Learn about altitude, health checks and evacuation." },
        { title: "Climber experiences", href: "/kilimanjaro/reviews", description: "Read real reviews and share your climb story." },
        { title: "Mount Meru", href: "/kilimanjaro/mount-meru", description: "Explore a shorter climb with a crater-rim summit." },
        { title: "Kilimanjaro routes", href: "/kilimanjaro/routes", description: "Compare routes and climb lengths." },
        { title: "Private climbs", href: "/kilimanjaro/private-climbs", description: "Compare private itineraries and prices." },
      ]} limit={5} />
    </main>
  );
}
