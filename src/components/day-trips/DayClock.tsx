"use client";

import { useState } from "react";
import { Clock3, MapPin } from "lucide-react";
import Link from "next/link";

export type DayClockStop = {
  time: string;
  title: string;
  description: string;
  href?: string;
};

export default function DayClock({
  stops,
  label = "A day on safari",
  compact = false,
}: {
  stops: DayClockStop[];
  label?: string;
  compact?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStop = stops[activeIndex];

  if (!activeStop) return null;

  return (
    <div className={`rounded-3xl border border-sand bg-white ${compact ? "p-4 sm:p-5" : "p-5 sm:p-8"}`}>
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
        <Clock3 aria-hidden="true" className="size-4" />
        <p>{label}</p>
      </div>
      <ol className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <span aria-hidden="true" className="absolute left-4 right-4 top-5 hidden h-px bg-sand sm:block" />
        {stops.map((stop, index) => {
          const isActive = index === activeIndex;
          const controlClass = `relative z-10 flex min-h-11 w-full items-start gap-3 rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta sm:flex-col sm:items-center sm:text-center ${compact ? "px-2 py-2" : "px-3 py-2"}`;
          const content = (
            <>
              <span className={`mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border ${isActive ? "border-terracotta bg-terracotta text-white" : "border-gold bg-cream text-earth"} motion-reduce:transition-none`}>
                <MapPin aria-hidden="true" className="size-3.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-terracotta">{stop.time}</span>
                <span className="mt-1 block text-sm font-semibold leading-5 text-earth">{stop.title}</span>
              </span>
            </>
          );
          return (
            <li key={`${stop.time}-${stop.title}`}>
              {stop.href ? (
                <Link href={stop.href} aria-current={isActive ? "step" : undefined} onFocus={() => setActiveIndex(index)} onMouseEnter={() => setActiveIndex(index)} className={controlClass}>{content}</Link>
              ) : (
                <button type="button" onMouseEnter={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)} onClick={() => setActiveIndex(index)} aria-current={isActive ? "step" : undefined} className={controlClass}>{content}</button>
              )}
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" aria-atomic="true" className="mt-5 min-h-20 rounded-2xl bg-cream p-4">
        <p className="text-sm font-bold text-earth">{activeStop.time} · {activeStop.title}</p>
        <p className="mt-1 text-sm leading-6 text-muted">{activeStop.description}</p>
      </div>
      <p className="sr-only">Use Tab to focus each stop and read its description.</p>
    </div>
  );
}
