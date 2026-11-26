"use client";

import { useState } from "react";

const stops = [
  { name: "Forodhani Gardens", x: 82, y: 76, detail: "A waterfront promenade and evening food market. Opening stalls and dishes vary by day; agree prices before ordering and choose food cooked fresh." },
  { name: "Old Fort", x: 71, y: 61, detail: "A historic fort beside the seafront, now used for cultural events and small shops. Check what is open when you visit." },
  { name: "House of Wonders", x: 57, y: 48, detail: "A landmark palace on the waterfront. Restoration and public access can change, so confirm whether the interior is open before planning a visit." },
  { name: "Old Dispensary", x: 41, y: 39, detail: "An ornate historic building near the harbour, known for its carved balconies and decorative facade. View it respectfully from the public street." },
  { name: "Darajani Market", x: 28, y: 47, detail: "A busy market for produce, spices and everyday goods. Go with a local guide if you want help navigating, and ask before taking photographs." },
  { name: "Former slave market site", x: 35, y: 68, detail: "The memorial and museum interpret the history of enslavement and abolition. It is an emotionally significant visit; allow time to pause and reflect." },
  { name: "Anglican Cathedral", x: 43, y: 77, detail: "A church built on the former slave market site, with an associated memorial. Observe posted guidance and dress respectfully." },
  { name: "Carved-door lanes", x: 54, y: 84, detail: "Residential lanes reveal different carved door styles and daily life. Keep doorways clear, speak quietly and ask permission before photographing residents or homes." },
];

export default function StoneTownWalk() {
  const [selectedStop, setSelectedStop] = useState(0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-3xl border border-[var(--zn-lagoon-deep)]/20 bg-[var(--zn-midnight)] p-4 text-white sm:p-6">
        <p className="mb-3 text-sm text-white/75">A schematic walking route, not a navigation map. Distances and access can change.</p>
        <svg viewBox="0 0 100 100" role="img" aria-labelledby="stone-map-title stone-map-description" className="w-full rounded-2xl bg-[var(--zn-sand)]">
          <title id="stone-map-title">Illustrated Stone Town walking route</title>
          <desc id="stone-map-description">Eight numbered stops link the waterfront, historic buildings, market, memorial and residential lanes.</desc>
          <path d="M82 76 71 61 57 48 41 39 28 47 35 68 43 77 54 84" fill="none" stroke="#d9503f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="zanzibar-route-line" />
          <path d="M10 15h80M10 28h80M10 40h80M10 53h80M10 66h80M10 79h80M10 91h80M16 10v80M30 10v80M45 10v80M60 10v80M75 10v80M88 10v80" stroke="#0b3c5d" strokeOpacity=".12" strokeWidth=".6" />
          <path d="M4 88c17-8 23-3 36-8s18-13 30-12 17 5 26 1v25H4z" fill="#12b5b0" fillOpacity=".42" />
          {stops.map((stop, index) => (
            <g key={stop.name}>
              <circle cx={stop.x} cy={stop.y} r="5.6" fill={selectedStop === index ? "#d9503f" : "#0b3c5d"} stroke="#fff" strokeWidth="1.2" />
              <text x={stop.x} y={stop.y + 1.7} textAnchor="middle" fill="#fff" fontSize="4.3" fontWeight="700">{index + 1}</text>
            </g>
          ))}
        </svg>
        <ol className="mt-4 grid gap-2 sm:grid-cols-2">
          {stops.map((stop, index) => (
            <li key={stop.name}>
              <button type="button" onClick={() => setSelectedStop(index)} aria-pressed={selectedStop === index} className={`min-h-11 w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zn-saffron)] ${selectedStop === index ? "bg-[var(--zn-saffron)] text-[var(--zn-midnight)]" : "bg-white/10 text-white hover:bg-white/20"}`}>
                <span className="mr-2 inline-flex size-6 items-center justify-center rounded-full bg-white/15">{index + 1}</span>{stop.name}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <article aria-live="polite" className="rounded-3xl bg-white p-6 shadow-lg">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--zn-lagoon-deep)]">Stop {selectedStop + 1} of {stops.length}</p>
        <h3 className="mt-3 text-2xl">{stops[selectedStop].name}</h3>
        <p className="mt-4 leading-7 text-[var(--zn-ocean)]/85">{stops[selectedStop].detail}</p>
        <p className="mt-6 rounded-xl bg-[var(--zn-sand)] p-4 text-sm leading-6">The route is only a planning aid. Use a licensed local guide for context and directions, especially if this is your first visit.</p>
      </article>
    </div>
  );
}
