"use client";

import { useMemo, useState } from "react";
import { SUMMIT_TIMELINE, SUMMIT_TIMELINE_MINUTES } from "@/data/kilimanjaro-summit-night";
import { oxygenPercent } from "@/lib/altitude";

const startMinute = SUMMIT_TIMELINE_MINUTES[0] ?? 900;
const endMinute = SUMMIT_TIMELINE_MINUTES[SUMMIT_TIMELINE_MINUTES.length - 1] ?? 2340;

function formatTime(totalMinutes: number) {
  const minutesInDay = ((totalMinutes % 1440) + 1440) % 1440;
  const hour = Math.floor(minutesInDay / 60).toString().padStart(2, "0");
  const minute = (minutesInDay % 60).toString().padStart(2, "0");
  return `${hour}:${minute}${totalMinutes >= 1440 ? " next day" : ""}`;
}

function skyFor(totalMinutes: number) {
  const time = ((totalMinutes % 1440) + 1440) % 1440;
  if (time >= 1020 && time < 1140) return { label: "Dusk", style: "from-orange-200 via-purple-300 to-indigo-700" };
  if (time >= 1140 || time < 300) return { label: "Night", style: "from-indigo-950 via-slate-800 to-slate-600" };
  if (time >= 300 && time < 420) return { label: "Dawn", style: "from-indigo-700 via-orange-200 to-yellow-100" };
  return { label: "Day", style: "from-sky-300 via-sky-100 to-amber-50" };
}

function getMoment(minute: number) {
  let nextIndex = SUMMIT_TIMELINE_MINUTES.findIndex((entryMinute) => entryMinute > minute);
  if (nextIndex < 0) nextIndex = SUMMIT_TIMELINE.length - 1;
  const currentIndex = Math.max(0, nextIndex - (SUMMIT_TIMELINE_MINUTES[nextIndex] === minute ? 0 : 1));
  const current = SUMMIT_TIMELINE[currentIndex];
  if (!current) throw new Error("Summit timeline data is required.");
  const next = SUMMIT_TIMELINE[Math.min(currentIndex + 1, SUMMIT_TIMELINE.length - 1)] ?? current;
  const currentMinute = SUMMIT_TIMELINE_MINUTES[currentIndex] ?? startMinute;
  const nextMinute = SUMMIT_TIMELINE_MINUTES[Math.min(currentIndex + 1, SUMMIT_TIMELINE.length - 1)] ?? currentMinute;
  const fraction = nextMinute === currentMinute ? 0 : Math.max(0, Math.min(1, (minute - currentMinute) / (nextMinute - currentMinute)));
  const altitudeM = Math.round(current.altitudeM + (next.altitudeM - current.altitudeM) * fraction);
  const inBetween = minute > currentMinute && minute < nextMinute;
  return {
    title: inBetween ? `On the way to ${next.title.toLocaleLowerCase()}` : current.title,
    place: inBetween ? `${current.place} to ${next.place}` : current.place,
    note: current.note,
    altitudeM,
    icon: currentIndex < 3 ? "☕" : currentIndex < 7 ? "↑" : "↓",
  };
}

export default function NightScrubber() {
  const [minute, setMinute] = useState(startMinute);
  const moment = useMemo(() => getMoment(minute), [minute]);
  const sky = skyFor(minute);
  const oxygen = oxygenPercent(moment.altitudeM);

  return (
    <div className="not-prose rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-7">
      <h3 className="font-heading text-xl text-earth">Explore summit night from 15:00 to 15:00 the next day</h3>
      <p className="mt-2 text-sm leading-6 text-muted">Use the slider with arrow keys or drag it to move through a typical Machame and Lemosho timeline. Altitude between points is interpolated from the timeline data.</p>
      <div className={`mt-5 rounded-2xl bg-gradient-to-b ${sky.style} p-5 text-earth sm:p-7`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-semibold uppercase tracking-wide">{sky.label}</p><p className="mt-1 font-heading text-3xl">{formatTime(minute)}</p></div>
          <span aria-hidden="true" className="text-4xl">{moment.icon}</span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <p className="rounded-xl bg-white/70 p-3 text-sm"><span className="block text-xs text-muted">Approximate altitude</span><strong>{moment.altitudeM.toLocaleString()} m</strong></p>
          <p className="rounded-xl bg-white/70 p-3 text-sm"><span className="block text-xs text-muted">Approximate oxygen available</span><strong>{oxygen}% of sea level</strong></p>
          <p className="rounded-xl bg-white/70 p-3 text-sm"><span className="block text-xs text-muted">Current moment</span><strong>{moment.title}</strong></p>
        </div>
        <p className="mt-3 text-sm leading-6">{moment.place}. {moment.note}</p>
      </div>
      <label htmlFor="summit-night-time" className="mt-5 block text-sm font-semibold text-earth">Time: {formatTime(minute)}</label>
      <input id="summit-night-time" type="range" min={startMinute} max={endMinute} step="30" value={minute} onChange={(event) => setMinute(Number(event.target.value))} aria-valuetext={`${formatTime(minute)}, ${moment.altitudeM} metres, ${moment.title}`} className="mt-2 min-h-11 w-full accent-terracotta" />
      <div className="flex justify-between text-xs text-muted"><span>15:00</span><span>Midnight</span><span>06:00</span><span>15:00 next day</span></div>
      <details className="mt-5 rounded-xl border border-sand p-4">
        <summary className="cursor-pointer font-semibold text-earth">View the full timeline as text</summary>
        <ol className="mt-3 grid gap-3">
          {SUMMIT_TIMELINE.map((entry) => <li key={`${entry.time}-${entry.title}`} className="border-l-2 border-gold pl-3"><p className="text-xs font-semibold text-terracotta">{entry.time} · {entry.place}</p><h4 className="mt-1 font-semibold text-earth">{entry.title}</h4><p className="mt-1 text-sm leading-6 text-muted">{entry.note}</p></li>)}
        </ol>
      </details>
      <p className="mt-4 text-xs leading-5 text-muted">Times, altitude values and oxygen estimates are approximate. They are not a live forecast, medical measurement or promise of a summit.</p>
    </div>
  );
}
