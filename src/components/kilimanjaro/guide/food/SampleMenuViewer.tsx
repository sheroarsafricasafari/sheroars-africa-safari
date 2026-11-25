"use client";

import { useState } from "react";
import { SAMPLE_MENU } from "@/data/kilimanjaro-food";
import PrintSectionButton from "../PrintSectionButton";

const meals = [
  ["Breakfast", "breakfast"],
  ["Lunch", "lunch"],
  ["Afternoon tea", "tea"],
  ["Dinner", "dinner"],
] as const;

export default function SampleMenuViewer() {
  const [selectedDay, setSelectedDay] = useState(1);
  const day = SAMPLE_MENU[selectedDay - 1];

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <div className="kili-guide-print-hide flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-earth">Choose an example day</p>
        <PrintSectionButton target="sample-menu">Print all seven days</PrintSectionButton>
      </div>
      <div className="kili-guide-print-hide mt-3 flex flex-wrap gap-2" role="group" aria-label="Select a menu day">
        {SAMPLE_MENU.map((item) => (
          <button key={item.day} type="button" aria-pressed={selectedDay === item.day} onClick={() => setSelectedDay(item.day)} className={`min-h-10 rounded-full px-4 text-sm font-semibold ${selectedDay === item.day ? "bg-forest text-white" : "border border-sand text-earth"}`}>
            Day {item.day}
          </button>
        ))}
      </div>
      <div data-printable="sample-menu" className="mt-5">
        <div className="menu-selected rounded-2xl border border-gold/40 bg-cream/60 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">Day {day.day} · {day.theme}</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {meals.map(([label, key]) => (
              <div key={key} className="rounded-xl bg-white p-4">
                <dt className="font-semibold text-earth">{label}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted">{day[key]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="menu-print-all mt-5 hidden space-y-4">
          {SAMPLE_MENU.map((item) => (
            <section key={item.day} className="break-inside-avoid rounded-xl border border-sand p-4">
              <h3 className="font-heading text-lg text-earth">Day {item.day}: {item.theme}</h3>
              <dl className="mt-2 grid gap-2 sm:grid-cols-2">
                {meals.map(([label, key]) => <div key={key}><dt className="text-sm font-semibold text-earth">{label}</dt><dd className="text-sm text-muted">{item[key]}</dd></div>)}
              </dl>
            </section>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted">An example only. The menu changes with route, day and what your cook finds fresh.</p>
      </div>
    </div>
  );
}
