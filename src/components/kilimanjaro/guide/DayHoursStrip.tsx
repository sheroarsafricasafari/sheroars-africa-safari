"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PACKAGES, resolveDays } from "@/data/kilimanjaro-packages";

const moods = ["Green start", "Open views", "Quiet plateau", "Climb high, sleep low", "Wall and valleys", "Cold summit camp", "Summit push", "Descent and relief"];

export default function DayHoursStrip() {
  const listRef = useRef<HTMLUListElement>(null);
  const pkg = PACKAGES.find((item) => item.slug === "machame-7-day");
  if (!pkg) throw new Error("The Machame 7-day itinerary is missing.");
  const days = resolveDays(pkg);

  function move(direction: -1 | 1) {
    listRef.current?.scrollBy({ left: direction * Math.max(280, listRef.current.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <div>
      <div className="mb-3 flex justify-end gap-2">
        <button type="button" aria-label="Scroll itinerary left" onClick={() => move(-1)} className="inline-flex size-11 items-center justify-center rounded-full border border-sand bg-white text-earth"><ArrowLeft aria-hidden="true" size={18} /></button>
        <button type="button" aria-label="Scroll itinerary right" onClick={() => move(1)} className="inline-flex size-11 items-center justify-center rounded-full border border-sand bg-white text-earth"><ArrowRight aria-hidden="true" size={18} /></button>
      </div>
      <ul ref={listRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4">
        {days.map((day, index) => {
          const previous = days[index - 1];
          const altitudeChange = previous ? day.sleepM - previous.sleepM : day.sleepM;
          return (
            <li key={day.id} className="w-[min(82vw,19rem)] shrink-0 snap-start rounded-2xl border border-sand bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-terracotta">Day {day.day}</p>
              <h3 className="mt-2 font-heading text-xl text-earth">{day.label}</h3>
              <p className="mt-3 text-sm text-muted">{day.hours} walking</p>
              <p className="mt-1 text-sm text-muted">{!previous ? `Sleep at about ${day.sleepM.toLocaleString("en-US")} m` : altitudeChange > 0 ? `Sleep altitude rises about ${altitudeChange.toLocaleString("en-US")} m` : altitudeChange < 0 ? `Sleep altitude drops about ${Math.abs(altitudeChange).toLocaleString("en-US")} m` : "Sleep altitude stays similar"}</p>
              <p className="mt-4 rounded-xl bg-sand/60 p-3 text-sm font-semibold text-earth">{moods[index] ?? "Steady effort"}</p>
            </li>
          );
        })}
      </ul>
      <p className="text-xs leading-5 text-muted">Hours and sleeping altitudes follow the listed Machame 7-day itinerary. Walking times vary with conditions, pace and individual needs.</p>
    </div>
  );
}
