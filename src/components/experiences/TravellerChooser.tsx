"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Choice = {
  slug: string;
  title: string;
  route: string;
  blurb: string;
  featuredPackageSlugs: readonly string[];
};

type PackageChoice = { slug: string; title: string; href: string; from: number | null };

const travellers = [
  { value: "couple", label: "A couple or partners" },
  { value: "family", label: "A family with children" },
  { value: "photographer", label: "A photographer or wildlife enthusiast" },
  { value: "friends", label: "A group of friends" },
] as const;

const priorities = [
  { value: "romance", label: "Romance and privacy" },
  { value: "pacing", label: "Comfortable pacing" },
  { value: "light", label: "Light and wildlife photography" },
  { value: "value", label: "Value and practical planning" },
] as const;

export default function TravellerChooser({
  experiences,
  packages,
}: {
  experiences: Choice[];
  packages: PackageChoice[];
}) {
  const [traveller, setTraveller] = useState<(typeof travellers)[number]["value"]>("couple");
  const [priority, setPriority] = useState<(typeof priorities)[number]["value"]>("romance");
  const selected = useMemo(() => {
    if (traveller === "family" || priority === "pacing") return experiences.find((item) => item.slug === "family-safaris");
    if (traveller === "photographer" || priority === "light") return experiences.find((item) => item.slug === "photography-safaris");
    return experiences.find((item) => item.slug === "honeymoon-and-romance");
  }, [experiences, priority, traveller]);
  const recommendations = selected?.featuredPackageSlugs
    .map((slug) => packages.find((item) => item.slug === slug))
    .filter((item): item is PackageChoice => Boolean(item))
    .slice(0, 2) ?? [];

  return (
    <div className="grid gap-8 rounded-3xl border border-earth/10 bg-white p-5 shadow-card sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-7">
        <fieldset>
          <legend className="font-heading text-2xl text-earth">Who is travelling?</legend>
          <div className="mt-4 grid gap-2">
            {travellers.map((option) => (
              <label key={option.value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-earth/10 px-4 py-3 text-sm text-earth hover:bg-sand">
                <input type="radio" name="experience-traveller" value={option.value} checked={traveller === option.value} onChange={() => setTraveller(option.value)} className="size-4 accent-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta" />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-heading text-2xl text-earth">What matters most?</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {priorities.map((option) => (
              <label key={option.value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-earth/10 px-4 py-3 text-sm text-earth hover:bg-sand">
                <input type="radio" name="experience-priority" value={option.value} checked={priority === option.value} onChange={() => setPriority(option.value)} className="size-4 accent-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta" />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="rounded-2xl bg-forest p-5 text-cream sm:p-7">
        {traveller === "friends" ? (
          <>
            <p className="text-eyebrow text-gold">A flexible group plan</p>
            <h3 className="mt-2 font-heading text-3xl text-white">Friends can travel together</h3>
            <p className="mt-4 leading-7 text-cream/85">Group departures and friends&apos; trips are being developed. Ask us for a tailor-made quote and we will confirm what can be arranged for your dates.</p>
            <Link href="/book?interest=Safari" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-gold px-5 font-semibold text-earth">Ask for a group plan</Link>
          </>
        ) : selected ? (
          <>
            <p className="text-eyebrow text-gold">A starting point for your plans</p>
            <h3 className="mt-2 font-heading text-3xl text-white">{selected.title}</h3>
            <p className="mt-4 leading-7 text-cream/85">{selected.blurb} Tell us your dates and we can adapt the pace and route.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {recommendations.map((item) => (
                <article key={item.slug} className="rounded-xl bg-white/10 p-4">
                  <h4 className="font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm text-cream/80">{item.from === null ? "Ask us for current details" : `From US$${item.from.toLocaleString("en-US")} per person sharing`}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={selected.route} className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 font-semibold text-earth">See this experience</Link>
              <Link href={`/book?experience=${selected.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 font-semibold text-white">Plan this journey</Link>
            </div>
          </>
        ) : (
          <>
            <h3 className="font-heading text-2xl text-white">Let us shape a starting point</h3>
            <p className="mt-3 leading-7 text-cream/80">Choose an available experience or ask us to discuss a journey that fits your group.</p>
          </>
        )}
      </div>
    </div>
  );
}
