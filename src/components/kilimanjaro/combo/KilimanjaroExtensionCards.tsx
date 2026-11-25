import Link from "next/link";
import { ArrowRight, Mountain } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function KilimanjaroExtensionCards() {
  return (
    <Section id="kilimanjaro-extensions" background="forest">
      <Container>
        <SectionHeading eyebrow="EXTEND YOUR TANZANIA JOURNEY" title="Add a Kilimanjaro climb" subtitle="Pair a safari with the mountain, then compare combined itineraries and prices." tone="light" />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "Climb Kilimanjaro and go on safari", href: "/kilimanjaro/climb-and-safari", description: "Compare three private climb and wildlife combinations." },
            { title: "Climb Kilimanjaro and unwind in Zanzibar", href: "/kilimanjaro/climb-and-zanzibar", description: "Compare three mountain and island itineraries." },
          ].map((item) => <Link key={item.href} href={item.href} className="group rounded-3xl border border-white/15 bg-white/5 p-6 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            <Mountain aria-hidden="true" className="size-6 text-gold" />
            <h3 className="mt-4 font-heading text-2xl text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-cream/75">{item.description}</p>
            <span className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-gold">Explore the combinations <ArrowRight aria-hidden="true" size={16} /></span>
          </Link>)}
        </div>
      </Container>
    </Section>
  );
}
