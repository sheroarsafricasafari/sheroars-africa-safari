"use client";

import { useState } from "react";

const locations = [
  { id: "sleep", title: "Sleeping tents", who: "The crew puts up and takes down camp.", tip: "Tents are generally shared by two climbers." },
  { id: "mess", title: "Mess tent", who: "The crew prepares the shared dining space.", tip: "Meals are eaten together at the table." },
  { id: "kitchen", title: "Kitchen tent", who: "The cook works in a dedicated cook tent.", tip: "Gas stoves are used rather than wood." },
  { id: "toilet", title: "Toilet tent", who: "The crew sets up the portable toilet tent.", tip: "Ask your guide where it is placed at each camp." },
  { id: "crew", title: "Crew tents", who: "The mountain crew have their own camp area.", tip: "Give crew members space to rest after their work." },
  { id: "park", title: "Park toilets", who: "Park facilities are available at most camps.", tip: "Facilities are basic, so bring your own toilet paper and waste bags." },
  { id: "view", title: "The view", who: "The camp sits within the mountain landscape.", tip: "Stay on marked paths and follow your guide's directions." },
] as const;

const shapes: Record<typeof locations[number]["id"], { x: number; y: number; label: string }> = {
  sleep: { x: 100, y: 80, label: "Sleep" },
  mess: { x: 300, y: 65, label: "Mess" },
  kitchen: { x: 500, y: 80, label: "Kitchen" },
  toilet: { x: 95, y: 195, label: "Toilet tent" },
  crew: { x: 290, y: 200, label: "Crew" },
  park: { x: 500, y: 195, label: "Park toilets" },
  view: { x: 385, y: 130, label: "View" },
};

export default function CampDiagram() {
  const [selected, setSelected] = useState<(typeof locations)[number]["id"]>("sleep");
  const item = locations.find((location) => location.id === selected) ?? locations[0];

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <h3 className="font-heading text-2xl text-earth">A simple camp layout</h3>
      <p className="mt-2 text-sm leading-6 text-muted">Tap a camp marker to learn what it is. Layouts vary by site.</p>
      <div className="mt-4 overflow-x-auto">
        <svg viewBox="0 0 620 280" role="img" aria-labelledby="camp-map-title camp-map-description" className="min-w-[540px] rounded-2xl bg-cream/70">
          <title id="camp-map-title">Illustrative Kilimanjaro camp layout</title>
          <desc id="camp-map-description">An illustrative plan showing sleeping tents, mess and kitchen tents, toilet areas, crew tents and a viewpoint.</desc>
          <path d="M25 242 C120 205 180 250 260 219 S405 246 590 205" fill="none" stroke="#b48735" strokeWidth="3" strokeDasharray="7 7" />
          {locations.map((location) => {
            const point = shapes[location.id];
            const isSelected = selected === location.id;
            return (
              <g key={location.id} role="button" tabIndex={0} aria-label={location.title} aria-pressed={isSelected} onClick={() => setSelected(location.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected(location.id); } }} className="cursor-pointer">
                <rect x={point.x} y={point.y} width="110" height="48" rx="12" fill={isSelected ? "#2f5b49" : "#ffffff"} stroke="#b48735" strokeWidth="2" />
                <text x={point.x + 55} y={point.y + 29} textAnchor="middle" fill={isSelected ? "#ffffff" : "#253b30"} fontSize="13" fontWeight="600">{point.label}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2" role="group" aria-label="Choose a camp area">
        {locations.map((location) => <button key={location.id} type="button" aria-pressed={selected === location.id} onClick={() => setSelected(location.id)} className={`min-h-10 rounded-full px-3 text-sm font-semibold ${selected === location.id ? "bg-forest text-white" : "border border-sand text-earth"}`}>{location.title}</button>)}
      </div>
      <div aria-live="polite" className="mt-4 rounded-2xl bg-cream p-4">
        <h4 className="font-semibold text-earth">{item.title}</h4>
        <p className="mt-1 text-sm leading-6 text-muted">{item.who}</p>
        <p className="mt-1 text-sm leading-6 text-muted"><strong className="text-earth">Tip:</strong> {item.tip}</p>
      </div>
    </div>
  );
}
