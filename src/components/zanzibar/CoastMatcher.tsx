"use client";

import Link from "next/link";
import { useState } from "react";

const questions = [
  { label: "Do you want to swim without planning around tides?", north: 2, east: 0 },
  { label: "Would you enjoy lively evenings and sunset views?", north: 2, east: 0 },
  { label: "Are kitesurfing or wind sports a priority?", north: 0, east: 2 },
  { label: "Do you want a quieter village feel and tidal walks?", north: 0, east: 2 },
  { label: "Would you rather have a resort choice or a slower coast?", north: 1, east: 1 },
];

export default function CoastMatcher() {
  const [answers, setAnswers] = useState<Record<number, "yes" | "no">>({});
  const [result, setResult] = useState<"north" | "east" | null>(null);

  const answerQuestion = (index: number, answer: "yes" | "no") => {
    const updated = { ...answers, [index]: answer };
    setAnswers(updated);
  };

  const findResult = () => {
    const totals = questions.reduce((scores, question, index) => {
      if (answers[index] === "yes") {
        scores.north += question.north;
        scores.east += question.east;
      }
      return scores;
    }, { north: 0, east: 0 });
    setResult(totals.north >= totals.east ? "north" : "east");
  };
  const resultTitle = result === "north" ? "Nungwi and Kendwa may suit you" : "Paje and Jambiani may suit you";
  const resultHref = result === "north" ? "/zanzibar/nungwi-and-kendwa" : "/zanzibar/paje-and-jambiani";
  const resultArea = result === "north" ? "north-coast" : "east-coast";

  return (
    <div className="rounded-[2rem] bg-[var(--zn-midnight)] p-5 text-white sm:p-8">
      <h3 className="text-2xl text-white">Find your coast</h3>
      <p className="mt-2 text-sm leading-6 text-white/85">Choose yes or no for each preference. This quick guide suggests a starting point, not a rule.</p>
      <ol className="mt-5 grid gap-3">
        {questions.map((question, index) => (
          <li key={question.label} className="flex flex-col justify-between gap-3 rounded-2xl border border-white/20 p-4 sm:flex-row sm:items-center">
            <span>{question.label}</span>
            <div role="group" aria-label={question.label} className="flex gap-2">
              {(["yes", "no"] as const).map((answer) => <button key={answer} type="button" aria-pressed={answers[index] === answer} onClick={() => answerQuestion(index, answer)} className={`min-h-11 rounded-full border px-4 capitalize ${answers[index] === answer ? "border-[var(--zn-saffron)] bg-[var(--zn-saffron)] text-[var(--zn-midnight)]" : "border-white/40 text-white"}`}>{answer}</button>)}
            </div>
          </li>
        ))}
      </ol>
      <button type="button" onClick={findResult} className="mt-5 min-h-11 rounded-full bg-[var(--zn-coral)] px-6 font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Show my coast</button>
      {result ? <div className="mt-5 rounded-2xl bg-white p-5 text-[var(--zn-ocean)]" aria-live="polite">
        <h4 className="text-xl">{resultTitle}</h4>
        <p className="mt-2 text-sm leading-6">Use this recommendation as a starting point, then compare the coast descriptions and check tide, wind and accommodation details for your dates.</p>
        <Link href={`${resultHref}?destination=zanzibar&area=${resultArea}`} className="mt-3 inline-flex min-h-11 items-center font-semibold underline">Explore this coast and plan a trip</Link>
      </div> : null}
    </div>
  );
}
