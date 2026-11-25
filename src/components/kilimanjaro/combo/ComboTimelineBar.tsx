"use client";

import type { ComboDay } from "@/data/kilimanjaro-combos";

const colors: Record<string, string> = {
  arrival: "bg-slate-400",
  climb: "bg-forest",
  rest: "bg-gold",
  safari: "bg-amber-600",
  beach: "bg-teal-600",
  transfer: "bg-slate-300",
};

export default function ComboTimelineBar({ days }: { days: ComboDay[] }) {
  return (
    <div>
      <div role="img" aria-label={`Trip timeline with ${days.length} days. Details follow in the itinerary list.`} className="flex h-5 overflow-hidden rounded-full bg-sand">
        {days.map((day) => {
          const type = "kind" in day ? day.kind : "climb";
          return <span key={day.day} title={`Day ${day.day}: ${day.title}`} className={`${colors[type] ?? "bg-forest"} min-w-0 flex-1 border-r border-white/50 last:border-0`} />;
        })}
      </div>
      <ol className="sr-only">
        {days.map((day) => <li key={day.day}>Day {day.day}: {day.title}</li>)}
      </ol>
    </div>
  );
}
