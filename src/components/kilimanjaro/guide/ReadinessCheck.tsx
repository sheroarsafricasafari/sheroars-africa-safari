"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const QUESTIONS = [
  { id: "weekly", label: "How often do you currently do aerobic or brisk-walking activity?", options: [{ label: "Rarely", score: 0 }, { label: "One or two times a week", score: 2 }, { label: "Three or more times a week", score: 3 }] },
  { id: "hikes", label: "What is your longest recent hike or walk on varied terrain?", options: [{ label: "Less than 2 hours", score: 0 }, { label: "2 to 4 hours", score: 1 }, { label: "4 to 6 hours", score: 2 }, { label: "More than 6 hours", score: 3 }] },
  { id: "backToBack", label: "Have you practiced walking on two consecutive days?", options: [{ label: "Not yet", score: 0 }, { label: "Once or twice", score: 2 }, { label: "Regularly", score: 3 }] },
  { id: "days", label: "How many days can you allow for the climb?", options: [{ label: "5 to 6 days", score: 0 }, { label: "7 days", score: 2 }, { label: "8 or more days", score: 3 }] },
  { id: "layers", label: "Have you practiced with your boots, daypack and layers?", options: [{ label: "Not yet", score: 0 }, { label: "Some of them", score: 2 }, { label: "Yes, on long walks", score: 3 }] },
  { id: "plan", label: "Do you have time to build your training gradually and recover?", options: [{ label: "Not sure", score: 0 }, { label: "Some time", score: 2 }, { label: "Yes", score: 3 }] },
] as const;

type Answers = Record<string, number>;

export default function ReadinessCheck() {
  const [answers, setAnswers] = useState<Answers>({});
  const answered = Object.keys(answers).length === QUESTIONS.length;
  const score = useMemo(() => Object.values(answers).reduce((total, value) => total + value, 0), [answers]);
  const label = score <= 6 ? "Start with a gradual base-building plan" : score <= 12 ? "Build consistency before increasing distance" : "You have a useful foundation to keep developing";
  const description = score <= 6
    ? "Choose modest, regular walking goals first, and allow time to progress. A longer itinerary may give you more time on the mountain."
    : score <= 12
      ? "Continue with steady aerobic work and progressively longer hikes. Practice your full kit and include recovery days."
      : "Keep building gradually and practice back-to-back walking days. A promising fitness base does not remove altitude risk.";

  return (
    <div className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <p className="text-sm leading-6 text-muted">This self-check is a preparation prompt, not a medical test or a prediction of summit success. Answer each item to see a deterministic score from 0 to 18.</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {QUESTIONS.map((question) => (
          <label key={question.id} className="rounded-2xl border border-sand p-4 text-sm font-semibold text-earth">
            {question.label}
            <select value={answers[question.id] ?? ""} onChange={(event) => setAnswers((current) => ({ ...current, [question.id]: Number(event.target.value) }))} className="mt-3 min-h-11 w-full rounded-xl border border-sand bg-white px-3 font-normal">
              <option value="" disabled>Choose an answer</option>
              {question.options.map((option) => <option key={option.label} value={option.score}>{option.label}</option>)}
            </select>
          </label>
        ))}
      </div>
      {answered ? (
        <div className="mt-6 rounded-2xl bg-forest p-5 text-white" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-heading text-2xl">{label}</h3><span className="font-heading text-3xl text-gold">{score}/18</span></div>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-white/80">{description}</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15" role="meter" aria-label="Preparation self-check score" aria-valuemin={0} aria-valuemax={18} aria-valuenow={score}><div className="h-full rounded-full bg-gold transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${(score / 18) * 100}%` }} /></div>
          <Link href="/kilimanjaro/private-climbs?package=lemosho-8-day&tier=midRange&size=2&season=peak" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-gold px-5 font-semibold text-earth">Compare a longer itinerary</Link>
        </div>
      ) : <p className="mt-4 text-sm text-muted" aria-live="polite">{Object.keys(answers).length} of {QUESTIONS.length} answered</p>}
      <p className="mt-4 text-xs leading-5 text-muted">If you have a medical condition or concern about high altitude, discuss the trip with a qualified medical professional.</p>
    </div>
  );
}
