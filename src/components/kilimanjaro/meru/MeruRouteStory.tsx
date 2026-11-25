"use client";

import { useRef } from "react";
import AltitudeProfile from "@/components/kilimanjaro/AltitudeProfile";
import DrawPath from "@/components/motion/DrawPath";
import ScrollProgressLine from "@/components/motion/ScrollProgressLine";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { meruDays, meruProfile } from "@/data/kilimanjaro-meru";

const stages = [
  { place: "Momella Gate", note: "Meet your armed ranger and enter the forest." },
  { place: "Miriakamba Hut", note: "Climb through grassland and montane forest." },
  { place: "Saddle Hut", note: "Leave the forest behind and rest beneath the summit ridge." },
  { place: "Rhino Point", note: "Begin the narrow, exposed crater rim before dawn." },
  { place: "Socialist Peak", note: "Reach 4,562 m as the sun rises." },
];

export default function MeruRouteStory() {
  const storyRef = useRef<HTMLDivElement>(null);
  const days = meruDays("meru-4-day");
  return (
    <Section id="the-climb" background="cream">
      <Container>
        <SectionHeading eyebrow="THE MOMELLA ROUTE" title="Four days from forest to crater rim" subtitle="The standard climb stays in mountain huts and follows one route up the north side of the crater rim." />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative" ref={storyRef}>
            <ScrollProgressLine target={storyRef} className="left-3" />
            <ol className="space-y-4 pl-9">
              {days.map((item) => <li key={item.id} className="relative rounded-2xl border border-sand bg-white p-5 shadow-card">
                <span className="absolute -left-[2.4rem] top-5 flex size-7 items-center justify-center rounded-full border-2 border-gold bg-cream font-semibold text-earth">{item.day}</span>
                <h3 className="font-heading text-xl text-earth">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.story}</p>
                <p className="mt-3 text-xs font-semibold text-terracotta">{item.hours} · Sleeps at {item.sleepM.toLocaleString("en-US")} m</p>
              </li>)}
            </ol>
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-sand bg-white p-5 shadow-card"><AltitudeProfile profile={meruProfile("meru-4-day")} routeName="Mount Meru four-day Momella route" /></div>
            <div className="rounded-3xl bg-forest p-5 text-cream">
              <h3 className="font-heading text-xl text-white">The route ribbon</h3>
              <DrawPath d="M25 86 C170 88 150 42 310 54 S440 96 560 48 S760 28 970 20" className="mt-3 h-24 w-full" duration={2}>
                <circle cx="25" cy="86" r="7" fill="currentColor" />
                <circle cx="310" cy="54" r="7" fill="currentColor" />
                <circle cx="560" cy="48" r="7" fill="currentColor" />
                <circle cx="760" cy="28" r="7" fill="currentColor" />
                <circle cx="970" cy="20" r="7" fill="currentColor" />
              </DrawPath>
              <ol className="grid gap-3 text-xs sm:grid-cols-2">
                {stages.map((stage, index) => <li key={stage.place} className="rounded-xl border border-white/15 bg-white/5 p-3"><strong className="text-gold">{index + 1}. {stage.place}</strong><p className="mt-1 leading-5 text-cream/75">{stage.note}</p></li>)}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
