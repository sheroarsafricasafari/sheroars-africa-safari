"use client";

import { useMemo, useState } from "react";
import { planFor, type TrainingLevel } from "@/lib/training-plan";
import PrintSectionButton from "./PrintSectionButton";

export default function TrainingPlanBuilder() {
  const [weeks, setWeeks] = useState(12);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [level, setLevel] = useState<TrainingLevel>("Active");
  const [copyStatus, setCopyStatus] = useState("");
  const plan = useMemo(() => planFor(weeks, level, daysPerWeek), [daysPerWeek, level, weeks]);
  const planText = plan.map((week) => [
    `Week ${week.week}: ${week.phase}`,
    `Long hike: ${week.longHike}`,
    `Cardio: ${week.cardio}`,
    `Strength: ${week.strength}`,
    `Pack: ${week.pack}`,
    `Rest: ${week.rest}`,
    week.note,
  ].join("\n")).join("\n\n");
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`My Kilimanjaro training plan\n\n${planText}`)}`;

  async function copyPlan() {
    if (!navigator.clipboard?.writeText) {
      setCopyStatus("Copy is not available in this browser. You can still print the plan.");
      return;
    }

    try {
      await navigator.clipboard.writeText(planText);
      setCopyStatus("Plan copied.");
    } catch {
      setCopyStatus("The plan could not be copied. You can still print it.");
    }
  }

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-semibold text-earth">
          Weeks until your climb: {weeks}
          <input
            type="range"
            min="4"
            max="20"
            step="1"
            value={weeks}
            onChange={(event) => setWeeks(Number(event.target.value))}
            className="min-h-11 accent-terracotta"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-earth">
          Current activity level
          <select value={level} onChange={(event) => setLevel(event.target.value as TrainingLevel)} className="min-h-11 rounded-xl border border-sand bg-white px-3">
            <option>Just starting</option>
            <option>Active</option>
            <option>Very active</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-earth">
          Days available each week: {daysPerWeek}
          <input
            type="range"
            min="3"
            max="6"
            step="1"
            value={daysPerWeek}
            onChange={(event) => setDaysPerWeek(Number(event.target.value))}
            className="min-h-11 accent-terracotta"
          />
        </label>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">A general framework, not a medical assessment or an individualized prescription. Use a conversational effort, build gradually and rest when needed.</p>
      {weeks < 12 ? (
        <p className="mt-4 rounded-xl border border-gold/60 bg-gold/15 p-4 text-sm leading-6 text-earth">
          A short runway. Keep the long hikes, build them quickly but sensibly, and choose an itinerary of 8 days or more.
          {weeks < 6 ? <span className="mt-1 block font-semibold">Talk to your doctor and to us before you commit.</span> : null}
        </p>
      ) : null}
      <div data-printable="training-plan" className="printable-training-plan mt-5 grid gap-3 sm:grid-cols-2">
        <h3 className="font-heading text-2xl text-earth sm:col-span-2">Your {weeks}-week plan</h3>
        {plan.map((week) => (
          <section key={week.week} className="rounded-2xl border border-sand bg-cream/60 p-4">
            <h4 className="font-heading text-lg text-earth">Week {week.week}: {week.phase}</h4>
            <dl className="mt-2 grid gap-2 text-sm leading-5 text-muted">
              <div><dt className="inline font-semibold text-earth">Long hike: </dt><dd className="inline">{week.longHike}</dd></div>
              <div><dt className="inline font-semibold text-earth">Cardio: </dt><dd className="inline">{week.cardio}</dd></div>
              <div><dt className="inline font-semibold text-earth">Strength: </dt><dd className="inline">{week.strength}</dd></div>
              <div><dt className="inline font-semibold text-earth">Pack: </dt><dd className="inline">{week.pack}</dd></div>
              <div><dt className="inline font-semibold text-earth">Rest: </dt><dd className="inline">{week.rest}</dd></div>
            </dl>
            <p className="mt-2 text-xs leading-5 text-muted">{week.note}</p>
          </section>
        ))}
      </div>
      <div className="kili-guide-print-hide mt-5 flex flex-wrap items-center gap-3">
        <PrintSectionButton target="training-plan">Print this plan</PrintSectionButton>
        <button type="button" onClick={() => void copyPlan()} className="min-h-11 rounded-full border border-sand px-4 text-sm font-semibold text-earth">Copy as text</button>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-forest px-4 text-sm font-semibold text-white">Share on WhatsApp</a>
        {copyStatus ? <p role="status" className="text-sm text-muted">{copyStatus}</p> : null}
      </div>
    </div>
  );
}
