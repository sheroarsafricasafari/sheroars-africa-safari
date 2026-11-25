"use client";

import { useState } from "react";

const MYTHS = [
  { front: "If I am very fit, altitude cannot affect me.", back: "Fitness helps with walking effort but does not prevent altitude illness. Acclimatisation and symptom reporting still matter." },
  { front: "The summit is the only success that counts.", back: "A safe turnaround is a sound decision. The mountain is still a meaningful experience if you descend before the summit." },
  { front: "A shorter itinerary is always better value.", back: "A shorter itinerary may cost less but gives less time on the mountain. Compare the route profile, days and your priorities together." },
  { front: "A full moon guarantees a bright summit night.", back: "Cloud may hide the moon. A headlamp, warm layers and a careful guide-led pace are still essential." },
  { front: "The Barranco Wall requires technical climbing.", back: "It is a hands-and-feet scramble on a steep trail, not a roped technical climb. Take care and follow your guide." },
  { front: "I should hide symptoms so I can keep going.", back: "Tell your guide promptly if you feel unwell. Continuing despite worsening symptoms can be dangerous; health comes before the summit." },
];

export default function MythCards() {
  const [flipped, setFlipped] = useState<number[]>([]);

  function toggle(index: number) {
    setFlipped((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {MYTHS.map((item, index) => {
        const isFlipped = flipped.includes(index);
        return (
          <button key={item.front} type="button" aria-expanded={isFlipped} onClick={() => toggle(index)} className="min-h-36 rounded-2xl border border-sand bg-white p-5 text-left shadow-sm transition hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta motion-reduce:transition-none">
            <span className="text-xs font-semibold uppercase tracking-wide text-terracotta">{isFlipped ? "The reality" : "Common myth"} · Tap to {isFlipped ? "flip back" : "reveal"}</span>
            <span className="mt-2 block font-heading text-xl text-earth">{isFlipped ? item.back : item.front}</span>
          </button>
        );
      })}
    </div>
  );
}
