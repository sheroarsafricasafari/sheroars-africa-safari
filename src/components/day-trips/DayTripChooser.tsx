"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import type { DayTripRecord } from "@/data/day-trips";

type Answers = {
  time: "short" | "full";
  wish: "crater" | "forest" | "elephants" | "walking" | "waterfall" | "canoe" | "culture";
  energy: "easy" | "moderate" | "long";
  group: "family" | "couple" | "friends" | "solo";
};

const questionOptions: {
  key: keyof Answers;
  title: string;
  options: { value: Answers[keyof Answers]; label: string }[];
}[] = [
  {
    key: "time",
    title: "How much time do you have?",
    options: [
      { value: "short", label: "A shorter day, back before dinner" },
      { value: "full", label: "A full day is fine" },
    ],
  },
  {
    key: "wish",
    title: "What would you most like to experience?",
    options: [
      { value: "crater", label: "Big herds and the crater" },
      { value: "forest", label: "Forest, lake and a chance of tree-climbing lions" },
      { value: "elephants", label: "Elephants and baobabs" },
      { value: "walking", label: "A walk, monkeys and mountain views" },
      { value: "waterfall", label: "A walk, a waterfall and coffee" },
      { value: "canoe", label: "A calm paddle and birds" },
      { value: "culture", label: "A cultural visit with a local family" },
    ],
  },
  {
    key: "energy",
    title: "What pace feels right?",
    options: [
      { value: "easy", label: "Easy, with a shorter drive" },
      { value: "moderate", label: "Moderate, with a walk or game drive" },
      { value: "long", label: "I am happy with a long day" },
    ],
  },
  {
    key: "group",
    title: "Who is travelling?",
    options: [
      { value: "family", label: "Family with young children" },
      { value: "couple", label: "A couple" },
      { value: "friends", label: "Friends" },
      { value: "solo", label: "Solo" },
    ],
  },
];

const initialAnswers: Answers = {
  time: "full",
  wish: "walking",
  energy: "moderate",
  group: "couple",
};

function recommendTrip(answers: Answers, trips: readonly DayTripRecord[]) {
  const scores = trips.map((trip) => {
    let score = 0;
    if (answers.wish === "crater" && trip.slug === "ngorongoro-crater") score += 4;
    if (answers.wish === "forest" && trip.slug === "lake-manyara") score += 4;
    if (answers.wish === "elephants" && trip.slug === "tarangire") score += 4;
    if (answers.wish === "walking" && trip.slug === "arusha-national-park") score += 4;
    if (answers.wish === "waterfall" && trip.slug === "materuni-waterfalls-and-coffee") score += 4;
    if (answers.wish === "canoe" && trip.slug === "lake-duluti-canoeing") score += 4;
    if (answers.wish === "culture" && trip.slug === "maasai-boma-cultural-tour") score += 4;
    if (answers.time === "short" && trip.slug === "arusha-national-park") score += 2;
    if (answers.time === "short" && trip.slug === "lake-manyara") score += 1;
    if (answers.time === "full" && ["ngorongoro-crater", "tarangire"].includes(trip.slug)) score += 2;
    if (answers.energy === "easy" && trip.slug === "arusha-national-park") score += 2;
    if (answers.energy === "easy" && trip.slug === "lake-manyara") score += 1;
    if (answers.energy === "long" && ["ngorongoro-crater", "tarangire"].includes(trip.slug)) score += 2;
    if (answers.group === "family" && ["arusha-national-park", "lake-manyara"].includes(trip.slug)) score += 1;
    if (answers.group === "solo" && trip.slug === "arusha-national-park") score += 1;
    return { trip, score };
  });
  return scores.sort((left, right) => right.score - left.score)[0]?.trip;
}

export default function DayTripChooser({ trips }: { trips: readonly DayTripRecord[] }) {
  const [answers, setAnswers] = useState(initialAnswers);
  const recommendation = useMemo(() => recommendTrip(answers, trips), [answers, trips]);

  if (!recommendation) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="grid gap-5">
        {questionOptions.map(({ key, title, options }) => (
          <fieldset key={key} className="rounded-2xl border border-sand bg-white p-5 sm:p-6">
            <legend className="px-1 font-heading text-xl text-earth">{title}</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {options.map((option) => {
                const checked = answers[key] === option.value;
                const id = `day-trip-${key}-${option.value}`;
                return (
                  <label key={option.value} htmlFor={id} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm leading-5 focus-within:ring-2 focus-within:ring-terracotta ${checked ? "border-terracotta bg-terracotta/5 text-earth" : "border-sand text-muted"}`}>
                    <input
                      id={id}
                      type="radio"
                      name={`day-trip-${key}`}
                      value={option.value}
                      checked={checked}
                      onChange={() => setAnswers((current) => ({ ...current, [key]: option.value }))}
                      className="size-4 accent-terracotta"
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <aside aria-live="polite" aria-atomic="true" className="self-start rounded-3xl bg-forest p-6 text-cream shadow-card sm:p-8 lg:sticky lg:top-32">
        <Compass aria-hidden="true" className="size-7 text-gold" />
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold">Your starting point</p>
        <h3 className="mt-2 font-heading text-3xl text-white">{recommendation.title}</h3>
        <p className="mt-4 leading-7 text-cream/85">This choice matches your interest in {answers.wish === "crater" ? "the crater and open wildlife country" : answers.wish === "forest" ? "forest and lakeshore habitats" : answers.wish === "elephants" ? "elephants and baobab country" : answers.wish === "waterfall" ? "a waterfall, village walk and coffee" : answers.wish === "canoe" ? "a calm paddle and birds" : answers.wish === "culture" ? "a respectful visit with a local family" : "walking and mountain scenery"}. It also fits your preferred pace and the group you described.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link href={recommendation.route} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-4 text-sm font-bold text-earth focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream">
            Explore this trip <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <Link href={`/safaris/packages/${recommendation.packageSlug}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-4 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream">
            View the package
          </Link>
        </div>
        <p className="mt-4 text-xs leading-5 text-cream/70">This is a helpful starting point, not a booking or a promise of wildlife sightings.</p>
      </aside>
    </div>
  );
}
