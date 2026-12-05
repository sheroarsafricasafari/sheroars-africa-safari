"use client";

import { useState } from "react";
import ItineraryTimeline, { type ItineraryDay } from "@/components/inner/ItineraryTimeline";

const plans: { label: string; days: ItineraryDay[] }[] = [
  { label: "Town and island", days: [
    { day: 1, title: "Morning in Stone Town", description: "Walk with a local guide while the lanes are cooler, then pause for lunch and a rest.", overnight: "Stone Town", meals: ["Lunch"], accommodation: "Town stay" },
    { day: 2, title: "Changuu Island", description: "Take a morning charter boat to the island, then return for an afternoon walk or a relaxed waterfront evening.", overnight: "Stone Town", meals: ["Breakfast"], accommodation: "Town stay" },
  ] },
  { label: "Spice and forest", days: [
    { day: 1, title: "Spice farm visit", description: "Start early for a guided farm walk, then have lunch and a rest before continuing toward the east coast.", overnight: "East coast", meals: ["Lunch"], accommodation: "Coast stay" },
    { day: 2, title: "Jozani Forest", description: "Meet a ranger for a forest walk and mangrove boardwalk, then continue to your beach stay.", overnight: "East coast", meals: ["Breakfast"], accommodation: "Coast stay" },
  ] },
  { label: "Sea and sunset", days: [
    { day: 1, title: "Morning snorkelling", description: "Set out by boat when conditions suit, and keep the afternoon free to rest.", overnight: "North coast", meals: ["Breakfast"], accommodation: "Coast stay" },
    { day: 2, title: "Slow beach day", description: "Enjoy an unhurried day and consider a sunset dhow cruise if weather and operator arrangements allow.", overnight: "North coast", meals: ["Breakfast"], accommodation: "Coast stay" },
  ] },
];

export default function DayPlanTabs() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label="Sample Zanzibar day plans" className="flex flex-wrap gap-2">
        {plans.map((plan, index) => <button key={plan.label} type="button" role="tab" id={`day-plan-tab-${index}`} aria-selected={active === index} aria-controls={`day-plan-panel-${index}`} onClick={() => setActive(index)} className={`min-h-11 rounded-full border px-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zn-coral)] ${active === index ? "border-[var(--zn-ocean)] bg-[var(--zn-ocean)] text-white" : "border-[var(--zn-ocean)]/20 bg-white text-[var(--zn-ocean)]"}`}>{plan.label}</button>)}
      </div>
      {plans.map((plan, index) => active === index ? <div key={plan.label} role="tabpanel" id={`day-plan-panel-${index}`} aria-labelledby={`day-plan-tab-${index}`} className="mt-6"><ItineraryTimeline days={plan.days} /></div> : null)}
    </div>
  );
}
