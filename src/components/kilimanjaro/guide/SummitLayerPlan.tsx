"use client";

import { useState } from "react";

const zones = [
  { id: "head", label: "Head", layers: "Warm hat that covers your ears and a headlamp. Keep spare batteries warm in an inside pocket.", tip: "Set up and test your headlamp before leaving camp." },
  { id: "neck-face", label: "Neck and face", layers: "A buff or balaclava to cover your neck and face against wind and dust.", tip: "Keep it easy to reach so you can adjust it at a stop." },
  { id: "torso", label: "Torso", layers: "Base layer, one or two fleeces, an insulated down jacket and a windproof waterproof shell.", tip: "Put layers on before a break if you are starting to feel cold." },
  { id: "hands", label: "Hands", layers: "Thin liner gloves inside insulated mittens.", tip: "Bring spare hand protection if you feel the cold easily." },
  { id: "legs", label: "Legs", layers: "Thermal leggings, trekking trousers and waterproof over-trousers.", tip: "Check that the layers allow comfortable movement." },
  { id: "feet", label: "Feet", layers: "Warm wool or synthetic socks in broken-in boots, plus gaiters.", tip: "Use socks and boots you have already tested together." },
];

export default function SummitLayerPlan() {
  const [activeId, setActiveId] = useState("head");
  const active = zones.find((zone) => zone.id === activeId);
  if (!active) return null;

  return (
    <div className="not-prose grid gap-5 rounded-3xl border border-sand bg-white p-5 shadow-card sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:p-7">
      <div>
        <p className="text-sm leading-6 text-muted">Layer from the skin outward: base, fleece, insulation, then shell. Start slightly cool; you will warm up within 15 minutes.</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-1" role="group" aria-label="Summit-night clothing zones">
          {zones.map((zone) => <button key={zone.id} type="button" aria-pressed={activeId === zone.id} onClick={() => setActiveId(zone.id)} className={`min-h-11 rounded-xl border px-4 text-left text-sm font-semibold ${activeId === zone.id ? "border-forest bg-forest text-white" : "border-sand text-earth"}`}>{zone.label}</button>)}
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
