"use client";

import { useState } from "react";

const myths = [
  { myth: "Women are weaker at altitude", fact: "Mountain-medicine guidance finds no established difference in acute mountain sickness between women and men." },
  { myth: "Periods make altitude sickness more likely", fact: "A difference in risk has not been established. Prior altitude illness is a more useful risk indicator, regardless of sex or age." },
  { myth: "You cannot climb on your period", fact: "Periods are manageable with planning. Carry familiar supplies, waste bags and a plan for hand hygiene." },
  { myth: "Solo women are not welcome", fact: "She Roars is women-led and welcoming to everyone. Ask about group format, tent arrangements and the support that would help you feel comfortable." },
  { myth: "You will have no privacy", fact: "Ask about the toilet and tent arrangements for your package, and tell the team what would make changing and night-time routines more comfortable." },
] as const;

export default function WomenMyths() {
  const [open, setOpen] = useState<string[]>([]);

  return (
    <div className="not-prose grid gap-3 sm:grid-cols-2">
      {myths.map(({ myth, fact }) => {
        const expanded = open.includes(myth);
        return (
          <button key={myth} type="button" aria-expanded={expanded} onClick={() => setOpen((current) => expanded ? current.filter((value) => value !== myth) : [...current, myth])} className="min-h-32 rounded-2xl border border-sand bg-white p-5 text-left shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta">
            <span className="block text-xs font-semibold uppercase tracking-wide text-terracotta">{expanded ? "A clearer view" : "Common question"}</span>
            <span className="mt-2 block font-heading text-lg text-earth">{myth}</span>
            {expanded ? <span className="mt-2 block text-sm leading-6 text-muted">{fact}</span> : <span className="mt-2 block text-sm text-muted">Select to read the practical answer.</span>}
          </button>
        );
      })}
    </div>
  );
}
