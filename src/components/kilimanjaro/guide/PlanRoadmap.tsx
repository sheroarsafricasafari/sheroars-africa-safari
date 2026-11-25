"use client";

import { useState } from "react";
import { TRAINING_PHASES } from "@/data/kilimanjaro-training";

export default function PlanRoadmap() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = TRAINING_PHASES[selectedIndex];
  if (!selected) return null;

  return (
    <div className="not-prose">
      <div className="flex snap-x gap-3 overflow-x-auto pb-3">
        {TRAINING_PHASES.map((phase, index) => (
          <button
            key={phase.phase}
            type="button"
            aria-pressed={selectedIndex === index}
            onClick={() => setSelectedIndex(index)}
            className={`min-w-52 snap-start rounded-2xl border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
              selectedIndex === index ? "border-forest bg-forest text-white" : "border-sand bg-white text-earth"
            }`}
          >
            <span className={`text-xs font-semibold uppercase tracking-wide ${selectedIndex === index ? "text-gold" : "text-terracotta"}`}>Weeks {phase.weeks}</span>
            <span className="mt-1 block font-heading text-xl">{phase.phase}</span>
            <span className={`mt-2 block text-sm leading-5 ${selectedIndex === index ? "text-white/80" : "text-muted"}`}>{phase.longHike}</span>
          </button>
        ))}
      </div>
      <section aria-live="polite" className="mt-3 rounded-2xl border border-sand bg-white p-5">
        <h3 className="font-heading text-2xl text-earth">{selected.phase}: weeks {selected.weeks}</h3>
        <dl className="mt-3 grid gap-3 text-sm leading-6 sm:grid-cols-2">
          <div><dt className="font-semibold text-earth">Long hike</dt><dd className="text-muted">{selected.longHike}</dd></div>
          <div><dt className="font-semibold text-earth">Cardio</dt><dd className="text-muted">{selected.cardio}</dd></div>
          <div><dt className="font-semibold text-earth">Strength</dt><dd className="text-muted">{selected.strength}</dd></div>
          <div><dt className="font-semibold text-earth">Pack</dt><dd className="text-muted">{selected.pack}</dd></div>
        </dl>
        <p className="mt-3 text-sm leading-6 text-muted">{selected.focus}</p>
      </section>
    </div>
  );
}
