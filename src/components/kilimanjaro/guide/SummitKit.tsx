"use client";

import { useState } from "react";

const zones = [
  { id: "head", label: "Head", layers: "Warm hat that covers your ears, buff or balaclava, and a headlamp. Keep spare batteries warm in an inside pocket.", tip: "Set up your headlamp before leaving camp." },
  { id: "torso", label: "Torso", layers: "Base layer, one or two fleeces, insulated down or synthetic jacket, and a windproof waterproof shell.", tip: "Put layers on before you become cold at a stop." },
  { id: "hands", label: "Hands", layers: "Thin liner gloves inside insulated, waterproof mittens or warm gloves.", tip: "Carry a spare pair if you feel the cold easily." },
  { id: "legs", label: "Legs", layers: "Thermal leggings, trekking trousers and waterproof over-trousers.", tip: "Full side zips make over-trousers easier to put on over boots." },
  { id: "feet", label: "Feet", layers: "Warm wool or synthetic trekking socks in broken-in waterproof boots, plus gaiters.", tip: "Make sure your boots have room for the socks you will wear." },
];

export default function SummitKit() {
  const [activeId, setActiveId] = useState("head");
  const active = zones.find((zone) => zone.id === activeId);
  if (!active) return null;

  return (
    <div className="not-prose grid gap-5 rounded-3xl border border-sand bg-white p-5 shadow-card sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:p-7">
      <div>
        <p className="text-sm leading-6 text-muted">Choose a body zone to see the summit-night layers and a practical tip.</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-1" role="group" aria-label="Summit-night body zones">
          {zones.map((zone) => (
            <button key={zone.id} type="button" aria-pressed={activeId === zone.id} onClick={() => setActiveId(zone.id)} className={`min-h-11 rounded-xl border px-4 text-left text-sm font-semibold ${activeId === zone.id ? "border-forest bg-forest text-white" : "border-sand text-earth"}`}>
              {zone.label}
            </button>
          ))}
        </div>
      </div>
      <section aria-live="polite" className="rounded-2xl bg-cream/70 p-5">
        <h3 className="font-heading text-2xl text-earth">{active.label}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{active.layers}</p>
        <p className="mt-3 border-l-2 border-gold pl-3 text-sm leading-6 text-earth">{active.tip}</p>
      </section>
    </div>
  );
}
